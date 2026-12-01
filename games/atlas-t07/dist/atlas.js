(()=>{var pp=0,Kh=1,mp=2;var Df=1,Jl=2,Mi=3,Wi=0,xn=1,le=2;var ki=0,Vi=1,rr=2,jh=3,Qh=4,gp=5,os=100,xp=101,_p=102,tu=103,eu=104,yp=200,vp=201,Mp=202,bp=203,ol=204,al=205,Sp=206,wp=207,Tp=208,Ep=209,Ap=210,Cp=211,Rp=212,Pp=213,Ip=214,Lp=0,Up=1,Dp=2,fa=3,Np=4,zp=5,Fp=6,Op=7,Nf=0,Bp=1,kp=2,Gi=0,Vp=1,Gp=2,Hp=3,Wp=4,Xp=5,qp=6;var zf=300,or=301,ar=302,cl=303,ll=304,$a=306,Yr=1e3,qn=1001,hl=1002,un=1003,nu=1004;var wc=1005;var Ln=1006,Yp=1007;var Zr=1008;var Hi=1009,Zp=1010,Jp=1011,$l=1012,Ff=1013,Fi=1014,Oi=1015,Jr=1016,Of=1017,Bf=1018,cs=1020,$p=1021,Yn=1023,Kp=1024,jp=1025,ls=1026,cr=1027,Qp=1028,kf=1029,tm=1030,Vf=1031,Gf=1033,Tc=33776,Ec=33777,Ac=33778,Cc=33779,iu=35840,su=35841,ru=35842,ou=35843,Hf=36196,au=37492,cu=37496,lu=37808,hu=37809,uu=37810,fu=37811,du=37812,pu=37813,mu=37814,gu=37815,xu=37816,_u=37817,yu=37818,vu=37819,Mu=37820,bu=37821,Rc=36492,Su=36494,wu=36495,em=36283,Tu=36284,Eu=36285,Au=36286;var da=2300,pa=2301,Pc=2302,Cu=2400,Ru=2401,Pu=2402;var Wf=3e3,hs=3001,nm=3200,im=3201,Xf=0,sm=1,Un="",ge="srgb",wi="srgb-linear",Kl="display-p3",Ka="display-p3-linear",ma="linear",ve="srgb",ga="rec709",xa="p3";var Ls=7680;var Iu=519,rm=512,om=513,am=514,qf=515,cm=516,lm=517,hm=518,um=519,ul=35044;var Lu="300 es",fl=1035,Si=2e3,_a=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,nr=Math.PI/180,lr=180/Math.PI;function oi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function je(n,t,e){return Math.max(t,Math.min(e,n))}function jl(n,t){return(n%t+t)%t}function fm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function dm(n,t,e){return n!==t?(e-n)/(t-n):0}function Vr(n,t,e){return(1-e)*n+e*t}function pm(n,t,e,i){return Vr(n,t,1-Math.exp(-e*i))}function mm(n,t=1){return t-Math.abs(jl(n,t*2)-t)}function gm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function _m(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ym(n,t){return n+Math.random()*(t-n)}function vm(n){return n*(.5-Math.random())}function Mm(n){n!==void 0&&(Uu=n);let t=Uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(n){return n*nr}function Sm(n){return n*lr}function dl(n){return(n&n-1)===0&&n!==0}function wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ya(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*d,a*h);break;case"YZY":n.set(l*d,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*d,a*c,a*h);break;case"XZX":n.set(a*c,l*m,l*f,a*h);break;case"YXY":n.set(l*f,a*c,l*m,a*h);break;case"ZYZ":n.set(l*m,l*f,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ue={DEG2RAD:nr,RAD2DEG:lr,generateUUID:oi,clamp:je,euclideanModulo:jl,mapLinear:fm,inverseLerp:dm,lerp:Vr,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:xm,randInt:_m,randFloat:ym,randFloatSpread:vm,seededRandom:Mm,degToRad:bm,radToDeg:Sm,isPowerOfTwo:dl,ceilPowerOfTwo:wm,floorPowerOfTwo:ya,setQuaternionFromProperEuler:Tm,normalize:ae,denormalize:ri},mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],_=s[4],v=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*g+a*_+l*S,r[6]=o*p+a*v+l*T,r[1]=h*x+c*y+u*w,r[4]=h*g+c*_+u*S,r[7]=h*p+c*v+u*T,r[2]=d*x+f*y+m*w,r[5]=d*g+f*_+m*S,r[8]=d*p+f*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,d=a*l-c*r,f=h*r-o*l,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*h-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new Wt;function Yf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Em(){let n=va("canvas");return n.style.display="block",n}var Du={};function Gr(n){n in Du||(Du[n]=!0,console.warn(n))}var Nu=new Wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zu=new Wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Lo={[wi]:{transfer:ma,primaries:ga,toReference:n=>n,fromReference:n=>n},[ge]:{transfer:ve,primaries:ga,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ka]:{transfer:ma,primaries:xa,toReference:n=>n.applyMatrix3(zu),fromReference:n=>n.applyMatrix3(Nu)},[Kl]:{transfer:ve,primaries:xa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(zu),fromReference:n=>n.applyMatrix3(Nu).convertLinearToSRGB()}},Am=new Set([wi,Ka]),ce={enabled:!0,_workingColorSpace:wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Am.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Lo[t].toReference,s=Lo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Lo[n].primaries},getTransfer:function(n){return n===Un?ma:Lo[n].transfer}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Ma=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=va("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ir(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ir(e[i]/255)*255):e[i]=ir(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cm=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=oi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,Dn=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qn,s=qn,r=Ln,o=Zr,a=Yn,l=Hi,h=n.DEFAULT_ANISOTROPY,c=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=oi(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===hs?ge:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ge?hs:Wf}set encoding(t){Gr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===hs?ge:Un}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=zf;Dn.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(f+1)/2,w=(p+1)/2,S=(c+d)/4,T=(u+x)/4,P=(m+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=P/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(d-c)/y,this.w=Math.acos((h+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Gr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===hs?ge:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sa=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ml=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||h!==f||c!==m){let g=1-a,p=l*d+h*f+c*m+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),S=Math.atan2(w,p*y);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let v=a*y;if(l=l*g+d*v,h=h*g+f*v,c=c*g+m*v,u=u*g+x*v,g===1-a){let w=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=w,h*=w,c*=w,u*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+c*u+l*f-h*d,t[e+1]=l*m+c*d+h*u-a*f,t[e+2]=h*m+c*f+a*d-l*u,t[e+3]=c*m-a*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"YXZ":this._x=d*c*u+h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"ZXY":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u-d*f*m;break;case"ZYX":this._x=d*c*u-h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u+d*f*m;break;case"YZX":this._x=d*c*u+h*f*m,this._y=h*f*u+d*c*m,this._z=h*c*m-d*f*u,this._w=h*c*u-d*f*m;break;case"XZY":this._x=d*c*u-h*f*m,this._y=h*f*u-d*c*m,this._z=h*c*m+d*f*u,this._w=h*c*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(je(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new L,Fu=new wn,Nn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Do.subVectors(this.max,Lr),Ds.subVectors(t.a,Lr),Ns.subVectors(t.b,Lr),zs.subVectors(t.c,Lr),Li.subVectors(Ns,Ds),Ui.subVectors(zs,Ns),es.subVectors(Ds,zs);let e=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-es.z,es.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,es.z,0,-es.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-es.y,es.x,0];return!Nc(e,Ds,Ns,zs,Do)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Ds,Ns,zs,Do))?!1:(No.crossVectors(Li,Ui),e=[No.x,No.y,No.z],Nc(e,Ds,Ns,zs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},gi=[new L,new L,new L,new L,new L,new L,new L,new L],Hn=new L,Uo=new Nn,Ds=new L,Ns=new L,zs=new L,Li=new L,Ui=new L,es=new L,Lr=new L,Do=new L,No=new L,ns=new L;function Nc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ns.fromArray(n,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),h=e.dot(ns),c=i.dot(ns);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Pm=new Nn,Ur=new L,zc=new L,ai=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Pm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(zc)),this.expandByPoint(Ur.copy(t.center).sub(zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new L,Fc=new L,zo=new L,Di=new L,Oc=new L,Fo=new L,Bc=new L,Ei=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fc.copy(t).add(e).multiplyScalar(.5),zo.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zo),a=Di.dot(this.direction),l=-Di.dot(zo),h=Di.lengthSq(),c=Math.abs(1-o*o),u,d,f,m;if(c>0)if(u=o*l-a,d=o*a-l,m=r*c,u>=0)if(d>=-m)if(d<=m){let x=1/c;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fc).addScaledVector(zo,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,o=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,o=(t.min.y-d.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,s,r){Oc.subVectors(e,t),Fo.subVectors(i,t),Bc.crossVectors(Oc,Fo);let o=this.direction.dot(Bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(Fo.crossVectors(Di,Fo));if(l<0)return null;let h=a*this.direction.dot(Oc.cross(Di));if(h<0||l+h>o)return null;let c=-a*Di.dot(Bc);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class n{constructor(t,e,i,s,r,o,a,l,h,c,u,d,f,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,d,f,m,x,g)}set(t,e,i,s,r,o,a,l,h,c,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*c,f=o*u,m=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+m*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=m+f*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,m=h*c,x=h*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,m=h*c,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*c,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*c,f=o*u,m=a*c,x=a*u;e[0]=l*c,e[4]=m*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-m,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*h,m=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=o*c,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Lm)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(i,bn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(i,bn)),Ni.normalize(),Oo.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=Oo.x,s[8]=bn.x,s[1]=Ni.y,s[5]=Oo.y,s[9]=bn.y,s[2]=Ni.z,s[6]=Oo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],_=i[7],v=i[11],w=i[15],S=s[0],T=s[4],P=s[8],M=s[12],b=s[1],D=s[5],F=s[9],$=s[13],E=s[2],N=s[6],W=s[10],J=s[14],k=s[3],U=s[7],z=s[11],O=s[15];return r[0]=o*S+a*b+l*E+h*k,r[4]=o*T+a*D+l*N+h*U,r[8]=o*P+a*F+l*W+h*z,r[12]=o*M+a*$+l*J+h*O,r[1]=c*S+u*b+d*E+f*k,r[5]=c*T+u*D+d*N+f*U,r[9]=c*P+u*F+d*W+f*z,r[13]=c*M+u*$+d*J+f*O,r[2]=m*S+x*b+g*E+p*k,r[6]=m*T+x*D+g*N+p*U,r[10]=m*P+x*F+g*W+p*z,r[14]=m*M+x*$+g*J+p*O,r[3]=y*S+_*b+v*E+w*k,r[7]=y*T+_*D+v*N+w*U,r[11]=y*P+_*F+v*W+w*z,r[15]=y*M+_*$+v*J+w*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*h*u-r*a*d+i*h*d+s*a*f-i*l*f)+x*(+e*l*f-e*h*d+r*o*d-s*o*f+s*h*c-r*l*c)+g*(+e*h*u-e*a*f-r*o*u+i*o*f+r*a*c-i*h*c)+p*(-s*a*c-e*l*u+e*a*d+s*o*u-i*o*d+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=u*g*h-x*d*h+x*l*f-a*g*f-u*l*p+a*d*p,_=m*d*h-c*g*h-m*l*f+o*g*f+c*l*p-o*d*p,v=c*x*h-m*u*h+m*a*f-o*x*f-c*a*p+o*u*p,w=m*u*l-c*x*l-m*a*d+o*x*d+c*a*g-o*u*g,S=e*y+i*_+s*v+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*p-i*d*p)*T,t[2]=(a*g*r-x*l*r+x*s*h-i*g*h-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*d*r-u*s*h+i*d*h+a*s*f-i*l*f)*T,t[4]=_*T,t[5]=(c*g*r-m*d*r+m*s*f-e*g*f-c*s*p+e*d*p)*T,t[6]=(m*l*r-o*g*r-m*s*h+e*g*h+o*s*p-e*l*p)*T,t[7]=(o*d*r-c*l*r+c*s*h-e*d*h-o*s*f+e*l*f)*T,t[8]=v*T,t[9]=(m*u*r-c*x*r-m*i*f+e*x*f+c*i*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*i*h-e*x*h-o*i*p+e*a*p)*T,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*f-e*a*f)*T,t[12]=w*T,t[13]=(c*x*s-m*u*s+m*i*d-e*x*d-c*i*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,d=r*h,f=r*c,m=r*u,x=o*c,g=o*u,p=a*u,y=l*h,_=l*c,v=l*u,w=i.x,S=i.y,T=i.z;return s[0]=(1-(x+p))*w,s[1]=(f+v)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(m+_)*T,s[9]=(g-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);let h=1/r,c=1/o,u=1/a;return Wn.elements[0]*=h,Wn.elements[1]*=h,Wn.elements[2]*=h,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,e.setFromRotationMatrix(Wn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Si){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(a===Si)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===_a)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Si){let l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),d=(e+t)*h,f=(i+s)*c,m,x;if(a===Si)m=(o+r)*u,x=-2*u;else if(a===_a)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new L,Wn=new ie,Im=new L(0,0,0),Lm=new L(1,1,1),Ni=new L,Oo=new L,bn=new L,Ou=new ie,Bu=new wn,wa=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wa.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,ku=new L,Os=new wn,_i=new ie,Bo=new L,Dr=new L,Dm=new L,Nm=new wn,Vu=new L(1,0,0),Gu=new L(0,1,0),Hu=new L(0,0,1),zm={type:"added"},Fm={type:"removed"},he=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new wa,i=new wn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Wt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bo.copy(t):Bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Dr,Bo,this.up):_i.lookAt(Bo,Dr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(_i),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(zm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fm)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};he.DEFAULT_UP=new L(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new L,yi=new L,kc=new L,vi=new L,Bs=new L,ks=new L,Wu=new L,Vc=new L,Gc=new L,Hc=new L,ko=!1,Bi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),yi.subVectors(i,e),kc.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(yi),l=Xn.dot(kc),h=yi.dot(yi),c=yi.dot(kc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-a*c)*d,m=(o*c-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getUV(t,e,i,s,r,o,a,l){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),yi.subVectors(t,e),Xn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Xn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return ko===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ko=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,i),ks.subVectors(r,i),Vc.subVectors(t,i);let l=Bs.dot(Vc),h=ks.dot(Vc);if(l<=0&&h<=0)return e.copy(i);Gc.subVectors(t,s);let c=Bs.dot(Gc),u=ks.dot(Gc);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Bs,o);Hc.subVectors(t,r);let f=Bs.dot(Hc),m=ks.dot(Hc);if(m>=0&&f<=m)return e.copy(r);let x=f*h-l*m;if(x<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(i).addScaledVector(ks,a);let g=c*m-f*u;if(g<=0&&u-c>=0&&f-m>=0)return Wu.subVectors(r,s),a=(u-c)/(u-c+(f-m)),e.copy(s).addScaledVector(Wu,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Wc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=jl(t,1),e=je(e,0,1),i=je(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wc(o,r,t+1/3),this.g=Wc(o,r,t),this.b=Wc(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=Lc(t.r),this.g=Lc(t.g),this.b=Lc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return ce.fromWorkingColorSpace(nn.copy(this),t),Math.round(je(nn.r*255,0,255))*65536+Math.round(je(nn.g*255,0,255))*256+Math.round(je(nn.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=ge){ce.fromWorkingColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Vo);let i=Vr(zi.h,Vo.h,e),s=Vr(zi.s,Vo.s,e),r=Vr(zi.l,Vo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Ut;Ut.NAMES=Zf;var Om=0,ci=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Vi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ol,this.blendDst=al,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ol&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xe=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new L,Go=new mt,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}};var Ta=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ea=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Bm=0,In=new ie,Xc=new he,Vs=new L,Sn=new Nn,Nr=new Nn,Je=new L,ne=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?Ea:Ta)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Je.addVectors(Sn.min,Nr.min),Sn.expandByPoint(Je),Je.addVectors(Sn.max,Nr.max),Sn.expandByPoint(Je)):(Sn.expandByPoint(Nr.min),Sn.expandByPoint(Nr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Je.fromBufferAttribute(a,h),l&&(Vs.fromBufferAttribute(t,h),Je.add(Vs)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let b=0;b<a;b++)h[b]=new L,c[b]=new L;let u=new L,d=new L,f=new L,m=new mt,x=new mt,g=new mt,p=new L,y=new L;function _(b,D,F){u.fromArray(s,b*3),d.fromArray(s,D*3),f.fromArray(s,F*3),m.fromArray(o,b*2),x.fromArray(o,D*2),g.fromArray(o,F*2),d.sub(u),f.sub(u),x.sub(m),g.sub(m);let $=1/(x.x*g.y-g.x*x.y);isFinite($)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar($),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-g.x).multiplyScalar($),h[b].add(p),h[D].add(p),h[F].add(p),c[b].add(y),c[D].add(y),c[F].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let b=0,D=v.length;b<D;++b){let F=v[b],$=F.start,E=F.count;for(let N=$,W=$+E;N<W;N+=3)_(i[N+0],i[N+1],i[N+2])}let w=new L,S=new L,T=new L,P=new L;function M(b){T.fromArray(r,b*3),P.copy(T);let D=h[b];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),S.crossVectors(P,D);let $=S.dot(c[b])<0?-1:1;l[b*4]=w.x,l[b*4+1]=w.y,l[b*4+2]=w.z,l[b*4+3]=$}for(let b=0,D=v.length;b<D;++b){let F=v[b],$=F.start,E=F.count;for(let N=$,W=$+E;N<W;N+=3)M(i[N+0]),M(i[N+1]),M(i[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,d=new h.constructor(l.length*c),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*c;for(let p=0;p<c;p++)d[m++]=h[f++]}return new Me(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new ie,is=new Ei,Ho=new ai,qu=new L,Gs=new L,Hs=new L,Ws=new L,qc=new L,Wo=new L,Xo=new mt,qo=new mt,Yo=new mt,Yu=new L,Zu=new L,Ju=new L,Zo=new L,Jo=new L,Rt=class extends he{constructor(t=new ne,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(qc.fromBufferAttribute(u,t),o?Wo.addScaledVector(qc,c):Wo.addScaledVector(qc.sub(e),c))}e.add(Wo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Ho.containsPoint(is.origin)===!1&&(is.intersectSphere(Ho,qu)===null||is.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),is.copy(t.ray).applyMatrix4(Xu),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let S=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=$o(this,p,t,i,h,c,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=$o(this,o,t,i,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,w=_;v<w;v+=3){let S=v,T=v+1,P=v+2;s=$o(this,p,t,i,h,c,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;s=$o(this,o,t,i,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function km(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Jo);return h<e.near||h>e.far?null:{distance:h,point:Jo.clone(),object:n}}function $o(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Gs),n.getVertexPosition(l,Hs),n.getVertexPosition(h,Ws);let c=km(n,t,e,i,Gs,Hs,Ws,Zo);if(c){s&&(Xo.fromBufferAttribute(s,a),qo.fromBufferAttribute(s,l),Yo.fromBufferAttribute(s,h),c.uv=Bi.getInterpolation(Zo,Gs,Hs,Ws,Xo,qo,Yo,new mt)),r&&(Xo.fromBufferAttribute(r,a),qo.fromBufferAttribute(r,l),Yo.fromBufferAttribute(r,h),c.uv1=Bi.getInterpolation(Zo,Gs,Hs,Ws,Xo,qo,Yo,new mt),c.uv2=c.uv1),o&&(Yu.fromBufferAttribute(o,a),Zu.fromBufferAttribute(o,l),Ju.fromBufferAttribute(o,h),c.normal=Bi.getInterpolation(Zo,Gs,Hs,Ws,Yu,Zu,Ju,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new L,materialIndex:0};Bi.getNormal(Gs,Hs,Ws,u.normal),c.face=u}return c}var Ve=class n extends ne{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2));function m(x,g,p,y,_,v,w,S,T,P,M){let b=v/T,D=w/P,F=v/2,$=w/2,E=S/2,N=T+1,W=P+1,J=0,k=0,U=new L;for(let z=0;z<W;z++){let O=z*D-$;for(let B=0;B<N;B++){let C=B*b-F;U[x]=C*y,U[g]=O*_,U[p]=E,h.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[p]=S>0?1:-1,c.push(U.x,U.y,U.z),u.push(B/T),u.push(1-z/P),J+=1}}for(let z=0;z<P;z++)for(let O=0;O<T;O++){let B=d+O+N*z,C=d+O+N*(z+1),V=d+(O+1)+N*(z+1),Y=d+(O+1)+N*z;l.push(B,C,Y),l.push(C,V,Y),k+=6}a.addGroup(f,k,M),f+=k,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Vm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jf(n){return n.getRenderTarget()===null?n.outputColorSpace:ce.workingColorSpace}var Gm={clone:hr,merge:hn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ai=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Aa=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qe=class extends Aa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,qs=1,gl=class extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Xs,qs,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Xs,qs,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Xs,qs,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Xs,qs,t,e);l.layers=this.layers,this.add(l);let h=new Qe(Xs,qs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ca=class extends Dn{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xl=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Gr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===hs?ge:Un),this.texture=new Ca(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:ki});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),a=e.minFilter;return e.minFilter===Zr&&(e.minFilter=Ln),new gl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Yc=new L,Xm=new L,qm=new Wt,bi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yc.subVectors(i,e).cross(Xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new ai,Ko=new L,Kr=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,d-h,g-f,v-p).normalize(),i[1].setComponents(l+r,d+h,g+f,v+p).normalize(),i[2].setComponents(l+o,d+c,g+m,v+y).normalize(),i[3].setComponents(l-o,d-c,g-m,v-y).normalize(),i[4].setComponents(l-a,d-u,g-x,v-_).normalize(),e===Si)i[5].setComponents(l+a,d+u,g+x,v+_).normalize();else if(e===_a)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $f(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ym(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,c){let u=h.array,d=h.usage,f=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,d),h.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:f}}function r(h,c,u){let d=c.array,f=c._updateRange,m=c.updateRanges;if(n.bindBuffer(u,h),f.count===-1&&m.length===0&&n.bufferSubData(u,0,d),m.length!==0){for(let x=0,g=m.length;x<g;x++){let p=m[x];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let d=i.get(h);(!d||d.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);if(u===void 0)i.set(h,s(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:o,remove:a,update:l}}var fn=class n extends ne{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<c;p++){let y=p*d-o;for(let _=0;_<h;_++){let v=_*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+h*p,v=y+h*(p+1),w=y+1+h*(p+1),S=y+1+h*p;f.push(_,v,S),f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,c0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,x0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,_0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,E0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,z0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,F0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,V0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q0=`PhysicalMaterial material;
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
#endif`,Y0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Z0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,tg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,lg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,xx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yx=`#define TOON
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
}`,vx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,wx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ex=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zt={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:$m,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:c0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,cube_uv_reflection_fragment:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:M0,emissivemap_fragment:b0,emissivemap_pars_fragment:S0,colorspace_fragment:w0,colorspace_pars_fragment:T0,envmap_fragment:E0,envmap_common_pars_fragment:A0,envmap_pars_fragment:C0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:V0,envmap_vertex:P0,fog_vertex:I0,fog_pars_vertex:L0,fog_fragment:U0,fog_pars_fragment:D0,gradientmap_pars_fragment:N0,lightmap_fragment:z0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:k0,lights_toon_fragment:G0,lights_toon_pars_fragment:H0,lights_phong_fragment:W0,lights_phong_pars_fragment:X0,lights_physical_fragment:q0,lights_physical_pars_fragment:Y0,lights_fragment_begin:Z0,lights_fragment_maps:J0,lights_fragment_end:$0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:yg,iridescence_pars_fragment:vg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Eg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Ug,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:zg,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Vg,transmission_pars_fragment:Gg,uv_pars_fragment:Hg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:$g,cube_vert:Kg,cube_frag:jg,depth_vert:Qg,depth_frag:tx,distanceRGBA_vert:ex,distanceRGBA_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:cx,meshlambert_vert:lx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:_x,meshtoon_vert:yx,meshtoon_frag:vx,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ex},pt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},si={basic:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:hn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:hn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:hn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:hn([pt.points,pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:hn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:hn([pt.common,pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:hn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:hn([pt.sprite,pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:hn([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:hn([pt.lights,pt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};si.physical={uniforms:hn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var jo={r:0,b:0,g:0};function Ax(n,t,e,i,s,r,o){let a=new Ut(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function m(g,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===$a)?(c===void 0&&(c=new Rt(new Ve(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:hr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==ve,(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Rt(new fn(2,2),new Ai({name:"BackgroundMaterial",uniforms:hr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ce.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,p){g.getRGB(jo,Jf(n)),i.buffers.color.setClear(jo.r,jo.g,jo.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(g,p=1){a.set(g),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(a,l)},render:m}}function Cx(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),h=l,c=!1;function u(E,N,W,J,k){let U=!1;if(o){let z=x(J,W,N);h!==z&&(h=z,f(h.object)),U=p(E,J,W,k),U&&y(E,J,W,k)}else{let z=N.wireframe===!0;(h.geometry!==J.id||h.program!==W.id||h.wireframe!==z)&&(h.geometry=J.id,h.program=W.id,h.wireframe=z,U=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||c)&&(c=!1,P(E,N,W,J),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(E){return i.isWebGL2?n.bindVertexArray(E):r.bindVertexArrayOES(E)}function m(E){return i.isWebGL2?n.deleteVertexArray(E):r.deleteVertexArrayOES(E)}function x(E,N,W){let J=W.wireframe===!0,k=a[E.id];k===void 0&&(k={},a[E.id]=k);let U=k[N.id];U===void 0&&(U={},k[N.id]=U);let z=U[J];return z===void 0&&(z=g(d()),U[J]=z),z}function g(E){let N=[],W=[],J=[];for(let k=0;k<s;k++)N[k]=0,W[k]=0,J[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:J,object:E,attributes:{},index:null}}function p(E,N,W,J){let k=h.attributes,U=N.attributes,z=0,O=W.getAttributes();for(let B in O)if(O[B].location>=0){let V=k[B],Y=U[B];if(Y===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;z++}return h.attributesNum!==z||h.index!==J}function y(E,N,W,J){let k={},U=N.attributes,z=0,O=W.getAttributes();for(let B in O)if(O[B].location>=0){let V=U[B];V===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(V=E.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),k[B]=Y,z++}h.attributes=k,h.attributesNum=z,h.index=J}function _(){let E=h.newAttributes;for(let N=0,W=E.length;N<W;N++)E[N]=0}function v(E){w(E,0)}function w(E,N){let W=h.newAttributes,J=h.enabledAttributes,k=h.attributeDivisors;W[E]=1,J[E]===0&&(n.enableVertexAttribArray(E),J[E]=1),k[E]!==N&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,N),k[E]=N)}function S(){let E=h.newAttributes,N=h.enabledAttributes;for(let W=0,J=N.length;W<J;W++)N[W]!==E[W]&&(n.disableVertexAttribArray(W),N[W]=0)}function T(E,N,W,J,k,U,z){z===!0?n.vertexAttribIPointer(E,N,W,k,U):n.vertexAttribPointer(E,N,W,J,k,U)}function P(E,N,W,J){if(i.isWebGL2===!1&&(E.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let k=J.attributes,U=W.getAttributes(),z=N.defaultAttributeValues;for(let O in U){let B=U[O];if(B.location>=0){let C=k[O];if(C===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(C=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(C=E.instanceColor)),C!==void 0){let V=C.normalized,Y=C.itemSize,j=e.get(C);if(j===void 0)continue;let q=j.buffer,Q=j.type,X=j.bytesPerElement,it=i.isWebGL2===!0&&(Q===n.INT||Q===n.UNSIGNED_INT||C.gpuType===Ff);if(C.isInterleavedBufferAttribute){let st=C.data,H=st.stride,It=C.offset;if(st.isInstancedInterleavedBuffer){for(let ht=0;ht<B.locationSize;ht++)w(B.location+ht,st.meshPerAttribute);E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ht=0;ht<B.locationSize;ht++)v(B.location+ht);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ht=0;ht<B.locationSize;ht++)T(B.location+ht,Y/B.locationSize,Q,V,H*X,(It+Y/B.locationSize*ht)*X,it)}else{if(C.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)w(B.location+st,C.meshPerAttribute);E.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let st=0;st<B.locationSize;st++)v(B.location+st);n.bindBuffer(n.ARRAY_BUFFER,q);for(let st=0;st<B.locationSize;st++)T(B.location+st,Y/B.locationSize,Q,V,Y*X,Y/B.locationSize*st*X,it)}}else if(z!==void 0){let V=z[O];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(B.location,V);break;case 3:n.vertexAttrib3fv(B.location,V);break;case 4:n.vertexAttrib4fv(B.location,V);break;default:n.vertexAttrib1fv(B.location,V)}}}}S()}function M(){F();for(let E in a){let N=a[E];for(let W in N){let J=N[W];for(let k in J)m(J[k].object),delete J[k];delete N[W]}delete a[E]}}function b(E){if(a[E.id]===void 0)return;let N=a[E.id];for(let W in N){let J=N[W];for(let k in J)m(J[k].object),delete J[k];delete N[W]}delete a[E.id]}function D(E){for(let N in a){let W=a[N];if(W[E.id]===void 0)continue;let J=W[E.id];for(let k in J)m(J[k].object),delete J[k];delete W[E.id]}}function F(){$(),c=!0,h!==l&&(h=l,f(h.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:F,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function Rx(n,t,e,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,u){n.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,d){if(d===0)return;let f,m;if(s)f=n,m="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,c,u,d),e.update(u,r,d)}function h(c,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d;m++)this.render(c[m],u[m]);else{f.multiDrawArraysWEBGL(r,c,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=u[x];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Px(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,v=o||t.has("OES_texture_float"),w=_&&v,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:w,maxSamples:S}}function Ix(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let y=r?0:i,_=y*4,v=p.clippingState||null;l.value=v,v=c(m,d,_,f);for(let w=0;w!==_;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Lx(n){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=or:a===ll&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===ll)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new xl(l.height/2);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var li=class extends Aa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,$u=[.125,.215,.35,.446,.526,.582],as=20,Zc=new li,Ku=new Ut,Jc=null,$c=0,Kc=0,rs=(1+Math.sqrt(5))/2,Ys=1/rs,ju=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,rs,Ys),new L(0,rs,-Ys),new L(Ys,0,rs),new L(-Ys,0,rs),new L(rs,Ys,0),new L(-rs,Ys,0)],Ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Jc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jc,$c,Kc),t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Kc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Jr,format:Yn,colorSpace:wi,depthBuffer:!1},s=Qu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(r)),this._blurMaterial=Dx(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Zc)}_sceneToCubeUV(t,e,i,s){let a=new Qe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Ku),c.toneMapping=Gi,c.autoClear=!1;let f=new xe({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new Rt(new Ve,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Ku),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let _=this._cubeSize;Qo(s,y*_,p>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Qo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Zc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ju[(s-1)%ju.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Rt(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*as-1),x=r/m,g=isFinite(r)?1+Math.floor(c*x):as;g>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);let p=[],y=0;for(let T=0;T<as;++T){let P=T/x,M=Math.exp(-P*P/2);p.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-Qs?s-_+Qs:0),S=4*(this._cubeSize-v);Qo(e,w,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Zc)}};function Ux(n){let t=[],e=[],i=[],s=n,r=n-Qs+1+$u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Qs?l=$u[o-n+Qs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*f),_=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,P=S>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(M,x*m*S),_.set(d,g*m*S);let b=[S,S,S,S,S,S];v.set(b,p*m*S)}let w=new ne;w.setAttribute("position",new Me(y,x)),w.setAttribute("uv",new Me(_,g)),w.setAttribute("faceIndex",new Me(v,p)),t.push(w),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qu(n,t,e){let i=new Ti(n,t,e);return i.texture.mapping=$a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dx(n,t,e){let i=new Float32Array(as),s=new L(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tf(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function ef(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Nx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===cl||l===ll,c=l===or||l===ar;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ra(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||c&&u&&s(u)){e===null&&(e=new Ra(n));let d=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function zx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fx(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],S=y[_+1],T=y[_+2];d.push(w,S,S,T,T,w)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,S=_+1,T=_+2;d.push(w,S,S,T,T,w)}}else return;let g=new(Yf(d)?Ea:Ta)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Ox(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function h(f){a=f.type,l=f.bytesPerElement}function c(f,m){n.drawElements(r,m,a,f*l),e.update(m,r,1)}function u(f,m,x){if(x===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,m,a,f*l,x),e.update(m,r,x)}function d(f,m,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<x;p++)this.render(f[p]/l,m[p]);else{g.multiDrawElementsWEBGL(r,m,0,a,f,0,x);let p=0;for(let y=0;y<x;y++)p+=m[y];e.update(p,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function Bx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function kx(n,t){return n[0]-t[0]}function Vx(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Gx(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new $e,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,m=f!==void 0?f.length:0,x=r.get(c);if(x===void 0||x.count!==m){let E=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],P=0;y===!0&&(P=1),_===!0&&(P=2),v===!0&&(P=3);let M=c.attributes.position.count*P,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*b*4*m),F=new Sa(D,M,b,m);F.type=Oi,F.needsUpdate=!0;let $=P*4;for(let N=0;N<m;N++){let W=w[N],J=S[N],k=T[N],U=M*b*4*N;for(let z=0;z<W.count;z++){let O=z*$;y===!0&&(o.fromBufferAttribute(W,z),D[U+O+0]=o.x,D[U+O+1]=o.y,D[U+O+2]=o.z,D[U+O+3]=0),_===!0&&(o.fromBufferAttribute(J,z),D[U+O+4]=o.x,D[U+O+5]=o.y,D[U+O+6]=o.z,D[U+O+7]=0),v===!0&&(o.fromBufferAttribute(k,z),D[U+O+8]=o.x,D[U+O+9]=o.y,D[U+O+10]=o.z,D[U+O+11]=k.itemSize===4?o.w:1)}}x={count:m,texture:F,size:new mt(M,b)},r.set(c,x),c.addEventListener("dispose",E)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let p=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,m=i[c.id];if(m===void 0||m.length!==f){m=[];for(let _=0;_<f;_++)m[_]=[_,0];i[c.id]=m}for(let _=0;_<f;_++){let v=m[_];v[0]=_,v[1]=d[_]}m.sort(Vx);for(let _=0;_<8;_++)_<f&&m[_][1]?(a[_][0]=m[_][0],a[_][1]=m[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(kx);let x=c.morphAttributes.position,g=c.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let v=a[_],w=v[0],S=v[1];w!==Number.MAX_SAFE_INTEGER&&S?(x&&c.getAttribute("morphTarget"+_)!==x[w]&&c.setAttribute("morphTarget"+_,x[w]),g&&c.getAttribute("morphNormal"+_)!==g[w]&&c.setAttribute("morphNormal"+_,g[w]),s[_]=S,p+=S):(x&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),g&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let y=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Hx(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Pa=class extends Dn{constructor(t,e,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:ls,c!==ls&&c!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===ls&&(i=Fi),i===void 0&&c===cr&&(i=cs),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Kf=new Dn,jf=new Pa(1,1);jf.compareFunction=qf;var Qf=new Sa,td=new ml,ed=new Ca,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=nf[s];if(r===void 0&&(r=new Float32Array(s),nf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ja(n,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;af.set(i),n.uniformMatrix2fv(this.addr,!1,af),He(e,i)}}function Jx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;of.set(i),n.uniformMatrix3fv(this.addr,!1,of),He(e,i)}}function $x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ge(e,i))return;rf.set(i),n.uniformMatrix4fv(this.addr,!1,rf),He(e,i)}}function Kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function e_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function r_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?jf:Kf;e.setTexture2D(t||r,s)}function o_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||td,s)}function a_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ed,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qf,s)}function l_(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return c_}}function h_(n,t){n.uniform1fv(this.addr,t)}function u_(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function f_(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function d_(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function p_(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function m_(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function g_(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function x_(n,t){n.uniform1iv(this.addr,t)}function __(n,t){n.uniform2iv(this.addr,t)}function y_(n,t){n.uniform3iv(this.addr,t)}function v_(n,t){n.uniform4iv(this.addr,t)}function M_(n,t){n.uniform1uiv(this.addr,t)}function b_(n,t){n.uniform2uiv(this.addr,t)}function S_(n,t){n.uniform3uiv(this.addr,t)}function w_(n,t){n.uniform4uiv(this.addr,t)}function T_(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kf,r[o])}function E_(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||td,r[o])}function A_(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ed,r[o])}function C_(n,t,e){let i=this.cache,s=t.length,r=ja(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function R_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return f_;case 35666:return d_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return __;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return C_}}var _l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l_(e.type)}},yl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R_(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},jc=/(\w+)(\])?(\[|\.)?/g;function cf(n,t){n.seq.push(t),n.map[t.id]=t}function P_(n,t,e){let i=n.name,s=i.length;for(jc.lastIndex=0;;){let r=jc.exec(i),o=jc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){cf(e,h===void 0?new _l(a,n,t):new yl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new vl(a),cf(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function lf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var I_=37297,L_=0;function U_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function D_(n){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(n),i;switch(t===e?i="":t===xa&&e===ga?i="LinearDisplayP3ToLinearSRGB":t===ga&&e===xa&&(i="LinearSRGBToLinearDisplayP3"),n){case wi:case Ka:return[i,"LinearTransferOETF"];case ge:case Kl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function hf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+U_(n.getShaderSource(t),o)}else return s}function N_(n,t){let e=D_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function z_(n,t){let e;switch(t){case Vp:e="Linear";break;case Gp:e="Reinhard";break;case Hp:e="OptimizedCineon";break;case Wp:e="ACESFilmic";break;case qp:e="AgX";break;case Xp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function F_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(tr).join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(tr).join(`
`)}function B_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function tr(n){return n!==""}function uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var V_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(V_,H_)}var G_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function H_(n,t){let e=Zt[t];if(e===void 0){let i=G_.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var W_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(W_,X_)}function X_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function q_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Y_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function J_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nf:t="ENVMAP_BLENDING_MULTIPLY";break;case Bp:t="ENVMAP_BLENDING_MIX";break;case kp:t="ENVMAP_BLENDING_ADD";break}return t}function $_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function K_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=q_(e),h=Y_(e),c=Z_(e),u=J_(e),d=$_(e),f=e.isWebGL2?"":F_(e),m=O_(e),x=B_(r),g=s.createProgram(),p,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tr).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tr).join(`
`),y.length>0&&(y+=`
`)):(p=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),y=[f,pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,N_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=Ml(o),o=uf(o,e),o=ff(o,e),a=Ml(a),a=uf(a,e),a=ff(a,e),o=df(o),a=df(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+p+o,w=_+y+a,S=lf(s,s.VERTEX_SHADER,v),T=lf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(F){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(g).trim(),E=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(T).trim(),W=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,T);else{let k=hf(s,S,"vertex"),U=hf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+k+`
`+U)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(E===""||N==="")&&(J=!1);J&&(F.diagnostics={runnable:W,programLog:$,vertexShader:{log:E,prefix:p},fragmentShader:{log:N,prefix:y}})}s.deleteShader(S),s.deleteShader(T),M=new sr(s,g),b=k_(s,g)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,I_)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var j_=0,bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sl(t),e.set(t,i)),i}},Sl=class{constructor(t){this.id=j_++,this.code=t,this.usedTimes=0}};function Q_(n,t,e,i,s,r,o){let a=new $r,l=new bl,h=[],c=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function g(M,b,D,F,$){let E=F.fog,N=$.geometry,W=M.isMeshStandardMaterial?F.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),k=J&&J.mapping===$a?J.image.height:null,U=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=z!==void 0?z.length:0,B=0;N.morphAttributes.position!==void 0&&(B=1),N.morphAttributes.normal!==void 0&&(B=2),N.morphAttributes.color!==void 0&&(B=3);let C,V,Y,j;if(U){let an=si[U];C=an.vertexShader,V=an.fragmentShader}else C=M.vertexShader,V=M.fragmentShader,l.update(M),Y=l.getVertexShaderID(M),j=l.getFragmentShaderID(M);let q=n.getRenderTarget(),Q=$.isInstancedMesh===!0,X=$.isBatchedMesh===!0,it=!!M.map,st=!!M.matcap,H=!!J,It=!!M.aoMap,ht=!!M.lightMap,ut=!!M.bumpMap,ft=!!M.normalMap,qt=!!M.displacementMap,kt=!!M.emissiveMap,I=!!M.metalnessMap,A=!!M.roughnessMap,K=M.anisotropy>0,at=M.clearcoat>0,ot=M.iridescence>0,lt=M.sheen>0,Ct=M.transmission>0,xt=K&&!!M.anisotropyMap,St=at&&!!M.clearcoatMap,Ft=at&&!!M.clearcoatNormalMap,$t=at&&!!M.clearcoatRoughnessMap,ct=ot&&!!M.iridescenceMap,oe=ot&&!!M.iridescenceThicknessMap,ee=lt&&!!M.sheenColorMap,Vt=lt&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,Et=!!M.specularColorMap,Yt=!!M.specularIntensityMap,re=Ct&&!!M.transmissionMap,Re=Ct&&!!M.thicknessMap,Qt=!!M.gradientMap,dt=!!M.alphaMap,G=M.alphaTest>0,_t=!!M.alphaHash,yt=!!M.extensions,Ot=!!N.attributes.uv1,Dt=!!N.attributes.uv2,de=!!N.attributes.uv3,pe=Gi;return M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(pe=n.toneMapping),{isWebGL2:c,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:C,fragmentShader:V,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:X,instancing:Q,instancingColor:Q&&$.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:wi,map:it,matcap:st,envMap:H,envMapMode:H&&J.mapping,envMapCubeUVHeight:k,aoMap:It,lightMap:ht,bumpMap:ut,normalMap:ft,displacementMap:d&&qt,emissiveMap:kt,normalMapObjectSpace:ft&&M.normalMapType===sm,normalMapTangentSpace:ft&&M.normalMapType===Xf,metalnessMap:I,roughnessMap:A,anisotropy:K,anisotropyMap:xt,clearcoat:at,clearcoatMap:St,clearcoatNormalMap:Ft,clearcoatRoughnessMap:$t,iridescence:ot,iridescenceMap:ct,iridescenceThicknessMap:oe,sheen:lt,sheenColorMap:ee,sheenRoughnessMap:Vt,specularMap:Lt,specularColorMap:Et,specularIntensityMap:Yt,transmission:Ct,transmissionMap:re,thicknessMap:Re,gradientMap:Qt,opaque:M.transparent===!1&&M.blending===Vi,alphaMap:dt,alphaTest:G,alphaHash:_t,combine:M.combine,mapUv:it&&x(M.map.channel),aoMapUv:It&&x(M.aoMap.channel),lightMapUv:ht&&x(M.lightMap.channel),bumpMapUv:ut&&x(M.bumpMap.channel),normalMapUv:ft&&x(M.normalMap.channel),displacementMapUv:qt&&x(M.displacementMap.channel),emissiveMapUv:kt&&x(M.emissiveMap.channel),metalnessMapUv:I&&x(M.metalnessMap.channel),roughnessMapUv:A&&x(M.roughnessMap.channel),anisotropyMapUv:xt&&x(M.anisotropyMap.channel),clearcoatMapUv:St&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(M.sheenRoughnessMap.channel),specularMapUv:Lt&&x(M.specularMap.channel),specularColorMapUv:Et&&x(M.specularColorMap.channel),specularIntensityMapUv:Yt&&x(M.specularIntensityMap.channel),transmissionMapUv:re&&x(M.transmissionMap.channel),thicknessMapUv:Re&&x(M.thicknessMap.channel),alphaMapUv:dt&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ft||K),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Dt,vertexUv3s:de,pointsUvs:$.isPoints===!0&&!!N.attributes.uv&&(it||dt),fog:!!E,useFog:M.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:$.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:B,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===le,flipSided:M.side===xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:yt&&M.extensions.derivatives===!0,extensionFragDepth:yt&&M.extensions.fragDepth===!0,extensionDrawBuffers:yt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let b=m[M.type],D;if(b){let F=si[b];D=Gm.clone(F.uniforms)}else D=M.uniforms;return D}function w(M,b){let D;for(let F=0,$=h.length;F<$;F++){let E=h[F];if(E.cacheKey===b){D=E,++D.usedTimes;break}}return D===void 0&&(D=new K_(n,b,M,r),h.push(D)),D}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function ty(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function ey(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function mf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||ey),i.length>1&&i.sort(d||mf),s.length>1&&s.sort(d||mf)}function c(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function ny(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new gf,n.set(i,[o])):s>=r.length?(o=new gf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function iy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ry=0;function oy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ay(n,t){let e=new iy,i=sy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new L);let r=new L,o=new ie,a=new ie;function l(c,u){let d=0,f=0,m=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,g=0,p=0,y=0,_=0,v=0,w=0,S=0,T=0,P=0,M=0;c.sort(oy);let b=u===!0?Math.PI:1;for(let F=0,$=c.length;F<$;F++){let E=c[F],N=E.color,W=E.intensity,J=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=N.r*W*b,f+=N.g*W*b,m+=N.b*W*b;else if(E.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(E.sh.coefficients[U],W);M++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity*b),E.castShadow){let z=E.shadow,O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,s.directionalShadow[x]=O,s.directionalShadowMap[x]=k,s.directionalShadowMatrix[x]=E.shadow.matrix,v++}s.directional[x]=U,x++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(N).multiplyScalar(W*b),U.distance=J,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,s.spot[p]=U;let z=E.shadow;if(E.map&&(s.spotLightMap[T]=E.map,T++,z.updateMatrices(E),E.castShadow&&P++),s.spotLightMatrix[p]=z.matrix,E.castShadow){let O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,s.spotShadow[p]=O,s.spotShadowMap[p]=k,S++}p++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(N).multiplyScalar(W),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),s.rectArea[y]=U,y++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity*b),U.distance=E.distance,U.decay=E.decay,E.castShadow){let z=E.shadow,O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,s.pointShadow[g]=O,s.pointShadowMap[g]=k,s.pointShadowMatrix[g]=E.shadow.matrix,w++}s.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(W*b),U.groundColor.copy(E.groundColor).multiplyScalar(W*b),s.hemi[_]=U,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=m;let D=s.hash;(D.directionalLength!==x||D.pointLength!==g||D.spotLength!==p||D.rectAreaLength!==y||D.hemiLength!==_||D.numDirectionalShadows!==v||D.numPointShadows!==w||D.numSpotShadows!==S||D.numSpotMaps!==T||D.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=y,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=S+T-P,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=M,D.directionalLength=x,D.pointLength=g,D.spotLength=p,D.rectAreaLength=y,D.hemiLength=_,D.numDirectionalShadows=v,D.numPointShadows=w,D.numSpotShadows=S,D.numSpotMaps=T,D.numLightProbes=M,s.version=ry++)}function h(c,u){let d=0,f=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isDirectionalLight){let w=s.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(v.isSpotLight){let w=s.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let w=s.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(v.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=s.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=s.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:l,setupView:h,state:s}}function xf(n,t){let e=new ay(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function h(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function cy(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new xf(n,t),e.set(r,[l])):o>=a.length?(l=new xf(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var wl=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hy=`uniform sampler2D shadow_pass;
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
}`;function uy(n,t,e){let i=new Kr,s=new mt,r=new mt,o=new $e,a=new wl({depthPacking:im}),l=new Tl,h={},c=e.maxTextureSize,u={[Wi]:xn,[xn]:Wi,[le]:le},d=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:ly,fragmentShader:hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ne;m.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let p=this.type;this.render=function(S,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let $=p!==Mi&&this.type===Mi,E=p===Mi&&this.type!==Mi;for(let N=0,W=S.length;N<W;N++){let J=S[N],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let U=k.getFrameExtents();if(s.multiply(U),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/U.x),s.x=r.x*U.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/U.y),s.y=r.y*U.y,k.mapSize.y=r.y)),k.map===null||$===!0||E===!0){let O=this.type!==Mi?{minFilter:un,magFilter:un}:{};k.map!==null&&k.map.dispose(),k.map=new Ti(s.x,s.y,O),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let z=k.getViewportCount();for(let O=0;O<z;O++){let B=k.getViewport(O);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o),k.updateMatrices(J,O),i=k.getFrustum(),v(T,P,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===Mi&&y(k,P),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,D)};function y(S,T){let P=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,P,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,P,f,x,null)}function _(S,T,P,M){let b=null,D=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=b.uuid,$=T.uuid,E=h[F];E===void 0&&(E={},h[F]=E);let N=E[$];N===void 0&&(N=b.clone(),E[$]=N,T.addEventListener("dispose",w)),b=N}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Mi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=n.properties.get(b);F.light=P}return b}function v(S,T,P,M,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Mi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let $=t.update(S),E=S.material;if(Array.isArray(E)){let N=$.groups;for(let W=0,J=N.length;W<J;W++){let k=N[W],U=E[k.materialIndex];if(U&&U.visible){let z=_(S,U,M,b);S.onBeforeShadow(n,S,T,P,$,z,k),n.renderBufferDirect(P,null,$,z,S,k),S.onAfterShadow(n,S,T,P,$,z,k)}}}else if(E.visible){let N=_(S,E,M,b);S.onBeforeShadow(n,S,T,P,$,N,null),n.renderBufferDirect(P,null,$,N,S,null),S.onAfterShadow(n,S,T,P,$,N,null)}}let F=S.children;for(let $=0,E=F.length;$<E;$++)v(F[$],T,P,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(let P in h){let M=h[P],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function fy(n,t,e){let i=e.isWebGL2;function s(){let G=!1,_t=new $e,yt=null,Ot=new $e(0,0,0,0);return{setMask:function(Dt){yt!==Dt&&!G&&(n.colorMask(Dt,Dt,Dt,Dt),yt=Dt)},setLocked:function(Dt){G=Dt},setClear:function(Dt,de,pe,Ye,an){an===!0&&(Dt*=Ye,de*=Ye,pe*=Ye),_t.set(Dt,de,pe,Ye),Ot.equals(_t)===!1&&(n.clearColor(Dt,de,pe,Ye),Ot.copy(_t))},reset:function(){G=!1,yt=null,Ot.set(-1,0,0,0)}}}function r(){let G=!1,_t=null,yt=null,Ot=null;return{setTest:function(Dt){Dt?X(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Dt){_t!==Dt&&!G&&(n.depthMask(Dt),_t=Dt)},setFunc:function(Dt){if(yt!==Dt){switch(Dt){case Lp:n.depthFunc(n.NEVER);break;case Up:n.depthFunc(n.ALWAYS);break;case Dp:n.depthFunc(n.LESS);break;case fa:n.depthFunc(n.LEQUAL);break;case Np:n.depthFunc(n.EQUAL);break;case zp:n.depthFunc(n.GEQUAL);break;case Fp:n.depthFunc(n.GREATER);break;case Op:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Dt}},setLocked:function(Dt){G=Dt},setClear:function(Dt){Ot!==Dt&&(n.clearDepth(Dt),Ot=Dt)},reset:function(){G=!1,_t=null,yt=null,Ot=null}}}function o(){let G=!1,_t=null,yt=null,Ot=null,Dt=null,de=null,pe=null,Ye=null,an=null;return{setTest:function(me){G||(me?X(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(me){_t!==me&&!G&&(n.stencilMask(me),_t=me)},setFunc:function(me,cn,ii){(yt!==me||Ot!==cn||Dt!==ii)&&(n.stencilFunc(me,cn,ii),yt=me,Ot=cn,Dt=ii)},setOp:function(me,cn,ii){(de!==me||pe!==cn||Ye!==ii)&&(n.stencilOp(me,cn,ii),de=me,pe=cn,Ye=ii)},setLocked:function(me){G=me},setClear:function(me){an!==me&&(n.clearStencil(me),an=me)},reset:function(){G=!1,_t=null,yt=null,Ot=null,Dt=null,de=null,pe=null,Ye=null,an=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,u=new WeakMap,d={},f={},m=new WeakMap,x=[],g=null,p=!1,y=null,_=null,v=null,w=null,S=null,T=null,P=null,M=new Ut(0,0,0),b=0,D=!1,F=null,$=null,E=null,N=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,U=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=U>=2);let O=null,B={},C=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),Y=new $e().fromArray(C),j=new $e().fromArray(V);function q(G,_t,yt,Ot){let Dt=new Uint8Array(4),de=n.createTexture();n.bindTexture(G,de),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let pe=0;pe<yt;pe++)i&&(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)?n.texImage3D(_t,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(_t+pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return de}let Q={};Q[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Q[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),X(n.DEPTH_TEST),l.setFunc(fa),kt(!1),I(Kh),X(n.CULL_FACE),ft(ki);function X(G){d[G]!==!0&&(n.enable(G),d[G]=!0)}function it(G){d[G]!==!1&&(n.disable(G),d[G]=!1)}function st(G,_t){return f[G]!==_t?(n.bindFramebuffer(G,_t),f[G]=_t,i&&(G===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),G===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t)),!0):!1}function H(G,_t){let yt=x,Ot=!1;if(G)if(yt=m.get(_t),yt===void 0&&(yt=[],m.set(_t,yt)),G.isWebGLMultipleRenderTargets){let Dt=G.texture;if(yt.length!==Dt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let de=0,pe=Dt.length;de<pe;de++)yt[de]=n.COLOR_ATTACHMENT0+de;yt.length=Dt.length,Ot=!0}}else yt[0]!==n.COLOR_ATTACHMENT0&&(yt[0]=n.COLOR_ATTACHMENT0,Ot=!0);else yt[0]!==n.BACK&&(yt[0]=n.BACK,Ot=!0);Ot&&(e.isWebGL2?n.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function It(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let ht={[os]:n.FUNC_ADD,[xp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};if(i)ht[tu]=n.MIN,ht[eu]=n.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(ht[tu]=G.MIN_EXT,ht[eu]=G.MAX_EXT)}let ut={[yp]:n.ZERO,[vp]:n.ONE,[Mp]:n.SRC_COLOR,[ol]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[Tp]:n.DST_COLOR,[Sp]:n.DST_ALPHA,[bp]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[Ep]:n.ONE_MINUS_DST_COLOR,[wp]:n.ONE_MINUS_DST_ALPHA,[Cp]:n.CONSTANT_COLOR,[Rp]:n.ONE_MINUS_CONSTANT_COLOR,[Pp]:n.CONSTANT_ALPHA,[Ip]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(G,_t,yt,Ot,Dt,de,pe,Ye,an,me){if(G===ki){p===!0&&(it(n.BLEND),p=!1);return}if(p===!1&&(X(n.BLEND),p=!0),G!==gp){if(G!==y||me!==D){if((_!==os||S!==os)&&(n.blendEquation(n.FUNC_ADD),_=os,S=os),me)switch(G){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,w=null,T=null,P=null,M.set(0,0,0),b=0,y=G,D=me}return}Dt=Dt||_t,de=de||yt,pe=pe||Ot,(_t!==_||Dt!==S)&&(n.blendEquationSeparate(ht[_t],ht[Dt]),_=_t,S=Dt),(yt!==v||Ot!==w||de!==T||pe!==P)&&(n.blendFuncSeparate(ut[yt],ut[Ot],ut[de],ut[pe]),v=yt,w=Ot,T=de,P=pe),(Ye.equals(M)===!1||an!==b)&&(n.blendColor(Ye.r,Ye.g,Ye.b,an),M.copy(Ye),b=an),y=G,D=!1}function qt(G,_t){G.side===le?it(n.CULL_FACE):X(n.CULL_FACE);let yt=G.side===xn;_t&&(yt=!yt),kt(yt),G.blending===Vi&&G.transparent===!1?ft(ki):ft(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);let Ot=G.stencilWrite;h.setTest(Ot),Ot&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(G){F!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),F=G)}function I(G){G!==pp?(X(n.CULL_FACE),G!==$&&(G===Kh?n.cullFace(n.BACK):G===mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),$=G}function A(G){G!==E&&(k&&n.lineWidth(G),E=G)}function K(G,_t,yt){G?(X(n.POLYGON_OFFSET_FILL),(N!==_t||W!==yt)&&(n.polygonOffset(_t,yt),N=_t,W=yt)):it(n.POLYGON_OFFSET_FILL)}function at(G){G?X(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function ot(G){G===void 0&&(G=n.TEXTURE0+J-1),O!==G&&(n.activeTexture(G),O=G)}function lt(G,_t,yt){yt===void 0&&(O===null?yt=n.TEXTURE0+J-1:yt=O);let Ot=B[yt];Ot===void 0&&(Ot={type:void 0,texture:void 0},B[yt]=Ot),(Ot.type!==G||Ot.texture!==_t)&&(O!==yt&&(n.activeTexture(yt),O=yt),n.bindTexture(G,_t||Q[G]),Ot.type=G,Ot.texture=_t)}function Ct(){let G=B[O];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $t(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(G){Y.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function re(G){j.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),j.copy(G))}function Re(G,_t){let yt=u.get(_t);yt===void 0&&(yt=new WeakMap,u.set(_t,yt));let Ot=yt.get(G);Ot===void 0&&(Ot=n.getUniformBlockIndex(_t,G.name),yt.set(G,Ot))}function Qt(G,_t){let Ot=u.get(_t).get(G);c.get(_t)!==Ot&&(n.uniformBlockBinding(_t,Ot,G.__bindingPointIndex),c.set(_t,Ot))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},O=null,B={},f={},m=new WeakMap,x=[],g=null,p=!1,y=null,_=null,v=null,w=null,S=null,T=null,P=null,M=new Ut(0,0,0),b=0,D=!1,F=null,$=null,E=null,N=null,W=null,Y.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:X,disable:it,bindFramebuffer:st,drawBuffers:H,useProgram:It,setBlending:ft,setMaterial:qt,setFlipSided:kt,setCullFace:I,setLineWidth:A,setPolygonOffset:K,setScissorTest:at,activeTexture:ot,bindTexture:lt,unbindTexture:Ct,compressedTexImage2D:xt,compressedTexImage3D:St,texImage2D:Lt,texImage3D:Et,updateUBOMapping:Re,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:Vt,texSubImage2D:Ft,texSubImage3D:$t,compressedTexSubImage2D:ct,compressedTexSubImage3D:oe,scissor:Yt,viewport:re,reset:dt}}function dy(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):va("canvas")}function x(I,A,K,at){let ot=1;if((I.width>at||I.height>at)&&(ot=at/Math.max(I.width,I.height)),ot<1||A===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let lt=A?ya:Math.floor,Ct=lt(ot*I.width),xt=lt(ot*I.height);u===void 0&&(u=m(Ct,xt));let St=K?m(Ct,xt):u;return St.width=Ct,St.height=xt,St.getContext("2d").drawImage(I,0,0,Ct,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Ct+"x"+xt+")."),St}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function g(I){return dl(I.width)&&dl(I.height)}function p(I){return a?!1:I.wrapS!==qn||I.wrapT!==qn||I.minFilter!==un&&I.minFilter!==Ln}function y(I,A){return I.generateMipmaps&&A&&I.minFilter!==un&&I.minFilter!==Ln}function _(I){n.generateMipmap(I)}function v(I,A,K,at,ot=!1){if(a===!1)return A;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt=A;if(A===n.RED&&(K===n.FLOAT&&(lt=n.R32F),K===n.HALF_FLOAT&&(lt=n.R16F),K===n.UNSIGNED_BYTE&&(lt=n.R8)),A===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(lt=n.R8UI),K===n.UNSIGNED_SHORT&&(lt=n.R16UI),K===n.UNSIGNED_INT&&(lt=n.R32UI),K===n.BYTE&&(lt=n.R8I),K===n.SHORT&&(lt=n.R16I),K===n.INT&&(lt=n.R32I)),A===n.RG&&(K===n.FLOAT&&(lt=n.RG32F),K===n.HALF_FLOAT&&(lt=n.RG16F),K===n.UNSIGNED_BYTE&&(lt=n.RG8)),A===n.RGBA){let Ct=ot?ma:ce.getTransfer(at);K===n.FLOAT&&(lt=n.RGBA32F),K===n.HALF_FLOAT&&(lt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(lt=Ct===ve?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(I,A,K){return y(I,K)===!0||I.isFramebufferTexture&&I.minFilter!==un&&I.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function S(I){return I===un||I===nu||I===wc?n.NEAREST:n.LINEAR}function T(I){let A=I.target;A.removeEventListener("dispose",T),M(A),A.isVideoTexture&&c.delete(A)}function P(I){let A=I.target;A.removeEventListener("dispose",P),D(A)}function M(I){let A=i.get(I);if(A.__webglInit===void 0)return;let K=I.source,at=d.get(K);if(at){let ot=at[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(I),Object.keys(at).length===0&&d.delete(K)}i.remove(I)}function b(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let K=I.source,at=d.get(K);delete at[A.__cacheKey],o.memory.textures--}function D(I){let A=I.texture,K=i.get(I),at=i.get(A);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(K.__webglFramebuffer[ot]))for(let lt=0;lt<K.__webglFramebuffer[ot].length;lt++)n.deleteFramebuffer(K.__webglFramebuffer[ot][lt]);else n.deleteFramebuffer(K.__webglFramebuffer[ot]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[ot])}else{if(Array.isArray(K.__webglFramebuffer))for(let ot=0;ot<K.__webglFramebuffer.length;ot++)n.deleteFramebuffer(K.__webglFramebuffer[ot]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ot=0;ot<K.__webglColorRenderbuffer.length;ot++)K.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[ot]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let ot=0,lt=A.length;ot<lt;ot++){let Ct=i.get(A[ot]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),o.memory.textures--),i.remove(A[ot])}i.remove(A),i.remove(I)}let F=0;function $(){F=0}function E(){let I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function W(I,A){let K=i.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(K,I,A);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+A)}function J(I,A){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Y(K,I,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+A)}function k(I,A){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Y(K,I,A);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+A)}function U(I,A){let K=i.get(I);if(I.version>0&&K.__version!==I.version){j(K,I,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+A)}let z={[Yr]:n.REPEAT,[qn]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},O={[un]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[wc]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Yp]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},B={[rm]:n.NEVER,[um]:n.ALWAYS,[om]:n.LESS,[qf]:n.LEQUAL,[am]:n.EQUAL,[hm]:n.GEQUAL,[cm]:n.GREATER,[lm]:n.NOTEQUAL};function C(I,A,K){if(K?(n.texParameteri(I,n.TEXTURE_WRAP_S,z[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,z[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,z[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,O[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,O[A.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(A.wrapS!==qn||A.wrapT!==qn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,S(A.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,S(A.minFilter)),A.minFilter!==un&&A.minFilter!==Ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===un||A.minFilter!==wc&&A.minFilter!==Zr||A.type===Oi&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===Jr&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||i.get(A).__currentAnisotropy)&&(n.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy)}}function V(I,A){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",T));let at=A.source,ot=d.get(at);ot===void 0&&(ot={},d.set(at,ot));let lt=N(A);if(lt!==I.__cacheKey){ot[lt]===void 0&&(ot[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ot[lt].usedTimes++;let Ct=ot[I.__cacheKey];Ct!==void 0&&(ot[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(A)),I.__cacheKey=lt,I.__webglTexture=ot[lt].texture}return K}function Y(I,A,K){let at=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=n.TEXTURE_3D);let ot=V(I,A),lt=A.source;e.bindTexture(at,I.__webglTexture,n.TEXTURE0+K);let Ct=i.get(lt);if(lt.version!==Ct.__version||ot===!0){e.activeTexture(n.TEXTURE0+K);let xt=ce.getPrimaries(ce.workingColorSpace),St=A.colorSpace===Un?null:ce.getPrimaries(A.colorSpace),Ft=A.colorSpace===Un||xt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let $t=p(A)&&g(A.image)===!1,ct=x(A.image,$t,!1,s.maxTextureSize);ct=kt(A,ct);let oe=g(ct)||a,ee=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),Lt=v(A.internalFormat,ee,Vt,A.colorSpace,A.isVideoTexture);C(at,A,oe);let Et,Yt=A.mipmaps,re=a&&A.isVideoTexture!==!0&&Lt!==Hf,Re=Ct.__version===void 0||ot===!0,Qt=w(A,ct,oe);if(A.isDepthTexture)Lt=n.DEPTH_COMPONENT,a?A.type===Oi?Lt=n.DEPTH_COMPONENT32F:A.type===Fi?Lt=n.DEPTH_COMPONENT24:A.type===cs?Lt=n.DEPTH24_STENCIL8:Lt=n.DEPTH_COMPONENT16:A.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===ls&&Lt===n.DEPTH_COMPONENT&&A.type!==$l&&A.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Fi,Vt=r.convert(A.type)),A.format===cr&&Lt===n.DEPTH_COMPONENT&&(Lt=n.DEPTH_STENCIL,A.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=cs,Vt=r.convert(A.type))),Re&&(re?e.texStorage2D(n.TEXTURE_2D,1,Lt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,ee,Vt,null));else if(A.isDataTexture)if(Yt.length>0&&oe){re&&Re&&e.texStorage2D(n.TEXTURE_2D,Qt,Lt,Yt[0].width,Yt[0].height);for(let dt=0,G=Yt.length;dt<G;dt++)Et=Yt[dt],re?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Et.width,Et.height,ee,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,dt,Lt,Et.width,Et.height,0,ee,Vt,Et.data);A.generateMipmaps=!1}else re?(Re&&e.texStorage2D(n.TEXTURE_2D,Qt,Lt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,ee,Vt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,ee,Vt,ct.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Lt,Yt[0].width,Yt[0].height,ct.depth);for(let dt=0,G=Yt.length;dt<G;dt++)Et=Yt[dt],A.format!==Yn?ee!==null?re?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,ct.depth,ee,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Lt,Et.width,Et.height,ct.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,Et.width,Et.height,ct.depth,ee,Vt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Lt,Et.width,Et.height,ct.depth,0,ee,Vt,Et.data)}else{re&&Re&&e.texStorage2D(n.TEXTURE_2D,Qt,Lt,Yt[0].width,Yt[0].height);for(let dt=0,G=Yt.length;dt<G;dt++)Et=Yt[dt],A.format!==Yn?ee!==null?re?e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,Et.width,Et.height,ee,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Lt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Et.width,Et.height,ee,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,dt,Lt,Et.width,Et.height,0,ee,Vt,Et.data)}else if(A.isDataArrayTexture)re?(Re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Lt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,ee,Vt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ct.width,ct.height,ct.depth,0,ee,Vt,ct.data);else if(A.isData3DTexture)re?(Re&&e.texStorage3D(n.TEXTURE_3D,Qt,Lt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,ee,Vt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ct.width,ct.height,ct.depth,0,ee,Vt,ct.data);else if(A.isFramebufferTexture){if(Re)if(re)e.texStorage2D(n.TEXTURE_2D,Qt,Lt,ct.width,ct.height);else{let dt=ct.width,G=ct.height;for(let _t=0;_t<Qt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Lt,dt,G,0,ee,Vt,null),dt>>=1,G>>=1}}else if(Yt.length>0&&oe){re&&Re&&e.texStorage2D(n.TEXTURE_2D,Qt,Lt,Yt[0].width,Yt[0].height);for(let dt=0,G=Yt.length;dt<G;dt++)Et=Yt[dt],re?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ee,Vt,Et):e.texImage2D(n.TEXTURE_2D,dt,Lt,ee,Vt,Et);A.generateMipmaps=!1}else re?(Re&&e.texStorage2D(n.TEXTURE_2D,Qt,Lt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,Vt,ct)):e.texImage2D(n.TEXTURE_2D,0,Lt,ee,Vt,ct);y(A,oe)&&_(at),Ct.__version=lt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function j(I,A,K){if(A.image.length!==6)return;let at=V(I,A),ot=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let lt=i.get(ot);if(ot.version!==lt.__version||at===!0){e.activeTexture(n.TEXTURE0+K);let Ct=ce.getPrimaries(ce.workingColorSpace),xt=A.colorSpace===Un?null:ce.getPrimaries(A.colorSpace),St=A.colorSpace===Un||Ct===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=A.isCompressedTexture||A.image[0].isCompressedTexture,$t=A.image[0]&&A.image[0].isDataTexture,ct=[];for(let dt=0;dt<6;dt++)!Ft&&!$t?ct[dt]=x(A.image[dt],!1,!0,s.maxCubemapSize):ct[dt]=$t?A.image[dt].image:A.image[dt],ct[dt]=kt(A,ct[dt]);let oe=ct[0],ee=g(oe)||a,Vt=r.convert(A.format,A.colorSpace),Lt=r.convert(A.type),Et=v(A.internalFormat,Vt,Lt,A.colorSpace),Yt=a&&A.isVideoTexture!==!0,re=lt.__version===void 0||at===!0,Re=w(A,oe,ee);C(n.TEXTURE_CUBE_MAP,A,ee);let Qt;if(Ft){Yt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Et,oe.width,oe.height);for(let dt=0;dt<6;dt++){Qt=ct[dt].mipmaps;for(let G=0;G<Qt.length;G++){let _t=Qt[G];A.format!==Yn?Vt!==null?Yt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G,Et,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G,0,0,_t.width,_t.height,Vt,Lt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G,Et,_t.width,_t.height,0,Vt,Lt,_t.data)}}}else{Qt=A.mipmaps,Yt&&re&&(Qt.length>0&&Re++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Et,ct[0].width,ct[0].height));for(let dt=0;dt<6;dt++)if($t){Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ct[dt].width,ct[dt].height,Vt,Lt,ct[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Et,ct[dt].width,ct[dt].height,0,Vt,Lt,ct[dt].data);for(let G=0;G<Qt.length;G++){let yt=Qt[G].image[dt].image;Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G+1,0,0,yt.width,yt.height,Vt,Lt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G+1,Et,yt.width,yt.height,0,Vt,Lt,yt.data)}}else{Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Vt,Lt,ct[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Et,Vt,Lt,ct[dt]);for(let G=0;G<Qt.length;G++){let _t=Qt[G];Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G+1,0,0,Vt,Lt,_t.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,G+1,Et,Vt,Lt,_t.image[dt])}}}y(A,ee)&&_(n.TEXTURE_CUBE_MAP),lt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function q(I,A,K,at,ot,lt){let Ct=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),St=v(K.internalFormat,Ct,xt,K.colorSpace);if(!i.get(A).__hasExternalTextures){let $t=Math.max(1,A.width>>lt),ct=Math.max(1,A.height>>lt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,lt,St,$t,ct,A.depth,0,Ct,xt,null):e.texImage2D(ot,lt,St,$t,ct,0,Ct,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ot,i.get(K).__webglTexture,0,ut(A)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ot,i.get(K).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(I,A,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer&&!A.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||ft(A)){let ot=A.depthTexture;ot&&ot.isDepthTexture&&(ot.type===Oi?at=n.DEPTH_COMPONENT32F:ot.type===Fi&&(at=n.DEPTH_COMPONENT24));let lt=ut(A);ft(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,at,A.width,A.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,at,A.width,A.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,A.width,A.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(A.depthBuffer&&A.stencilBuffer){let at=ut(A);K&&ft(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,A.width,A.height):ft(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let at=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ot=0;ot<at.length;ot++){let lt=at[ot],Ct=r.convert(lt.format,lt.colorSpace),xt=r.convert(lt.type),St=v(lt.internalFormat,Ct,xt,lt.colorSpace),Ft=ut(A);K&&ft(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,St,A.width,A.height):ft(A)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,St,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,St,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let at=i.get(A.depthTexture).__webglTexture,ot=ut(A);if(A.depthTexture.format===ls)ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(A.depthTexture.format===cr)ft(A)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function it(I){let A=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");X(A.__webglFramebuffer,I)}else if(K){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]=n.createRenderbuffer(),Q(A.__webglDepthbuffer[at],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=n.createRenderbuffer(),Q(A.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(I,A,K){let at=i.get(I);A!==void 0&&q(at.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&it(I)}function H(I){let A=I.texture,K=i.get(I),at=i.get(A);I.addEventListener("dispose",P),I.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=A.version,o.memory.textures++);let ot=I.isWebGLCubeRenderTarget===!0,lt=I.isWebGLMultipleRenderTargets===!0,Ct=g(I)||a;if(ot){K.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer[xt]=[];for(let St=0;St<A.mipmaps.length;St++)K.__webglFramebuffer[xt][St]=n.createFramebuffer()}else K.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){K.__webglFramebuffer=[];for(let xt=0;xt<A.mipmaps.length;xt++)K.__webglFramebuffer[xt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(lt)if(s.drawBuffers){let xt=I.texture;for(let St=0,Ft=xt.length;St<Ft;St++){let $t=i.get(xt[St]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&ft(I)===!1){let xt=lt?A:[A];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let St=0;St<xt.length;St++){let Ft=xt[St];K.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[St]);let $t=r.convert(Ft.format,Ft.colorSpace),ct=r.convert(Ft.type),oe=v(Ft.internalFormat,$t,ct,Ft.colorSpace,I.isXRRenderTarget===!0),ee=ut(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,K.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),C(n.TEXTURE_CUBE_MAP,A,Ct);for(let xt=0;xt<6;xt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)q(K.__webglFramebuffer[xt][St],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else q(K.__webglFramebuffer[xt],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);y(A,Ct)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let xt=I.texture;for(let St=0,Ft=xt.length;St<Ft;St++){let $t=xt[St],ct=i.get($t);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),C(n.TEXTURE_2D,$t,Ct),q(K.__webglFramebuffer,I,$t,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),y($t,Ct)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?xt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,at.__webglTexture),C(xt,A,Ct),a&&A.mipmaps&&A.mipmaps.length>0)for(let St=0;St<A.mipmaps.length;St++)q(K.__webglFramebuffer[St],I,A,n.COLOR_ATTACHMENT0,xt,St);else q(K.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,xt,0);y(A,Ct)&&_(xt),e.unbindTexture()}I.depthBuffer&&it(I)}function It(I){let A=g(I)||a,K=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let at=0,ot=K.length;at<ot;at++){let lt=K[at];if(y(lt,A)){let Ct=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xt=i.get(lt).__webglTexture;e.bindTexture(Ct,xt),_(Ct),e.unbindTexture()}}}function ht(I){if(a&&I.samples>0&&ft(I)===!1){let A=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],K=I.width,at=I.height,ot=n.COLOR_BUFFER_BIT,lt=[],Ct=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(I),St=I.isWebGLMultipleRenderTargets===!0;if(St)for(let Ft=0;Ft<A.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ft=0;Ft<A.length;Ft++){lt.push(n.COLOR_ATTACHMENT0+Ft),I.depthBuffer&&lt.push(Ct);let $t=xt.__ignoreDepthValues!==void 0?xt.__ignoreDepthValues:!1;if($t===!1&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),St&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ft]),$t===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ct]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ct])),St){let ct=i.get(A[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,K,at,0,0,K,at,ot,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Ft=0;Ft<A.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ft]);let $t=i.get(A[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}}function ut(I){return Math.min(s.maxSamples,I.samples)}function ft(I){let A=i.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qt(I){let A=o.render.frame;c.get(I)!==A&&(c.set(I,A),I.update())}function kt(I,A){let K=I.colorSpace,at=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===fl||K!==wi&&K!==Un&&(ce.getTransfer(K)===ve?a===!1?t.has("EXT_sRGB")===!0&&at===Yn?(I.format=fl,I.minFilter=Ln,I.generateMipmaps=!1):A=Ma.sRGBToLinear(A):(at!==Yn||ot!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),A}this.allocateTextureUnit=E,this.resetTextureUnits=$,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=st,this.setupRenderTarget=H,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=q,this.useMultisampledRTT=ft}function py(n,t,e){let i=e.isWebGL2;function s(r,o=Un){let a,l=ce.getTransfer(o);if(r===Hi)return n.UNSIGNED_BYTE;if(r===Of)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Bf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Zp)return n.BYTE;if(r===Jp)return n.SHORT;if(r===$l)return n.UNSIGNED_SHORT;if(r===Ff)return n.INT;if(r===Fi)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Jr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===$p)return n.ALPHA;if(r===Yn)return n.RGBA;if(r===Kp)return n.LUMINANCE;if(r===jp)return n.LUMINANCE_ALPHA;if(r===ls)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===fl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Qp)return n.RED;if(r===kf)return n.RED_INTEGER;if(r===tm)return n.RG;if(r===Vf)return n.RG_INTEGER;if(r===Gf)return n.RGBA_INTEGER;if(r===Tc||r===Ec||r===Ac||r===Cc)if(l===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Tc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Tc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ac)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===iu||r===su||r===ru||r===ou)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===iu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===su)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ru)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ou)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===au||r===cu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===au)return l===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===cu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===xu||r===_u||r===yu||r===vu||r===Mu||r===bu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===lu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===du)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_u)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Mu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rc||r===Su||r===wu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Rc)return l===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Su)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===em||r===Tu||r===Eu||r===Au)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Rc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Tu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Eu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Au)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cs?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var El=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wt=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},my={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(h,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,m=.005;h.inputState.pinching&&d>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(my)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Al=class extends Xi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,m=null,x=e.getContextAttributes(),g=null,p=null,y=[],_=[],v=new mt,w=null,S=new Qe;S.layers.enable(1),S.viewport=new $e;let T=new Qe;T.layers.enable(2),T.viewport=new $e;let P=[S,T],M=new El;M.layers.enable(1),M.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let V=y[C];return V===void 0&&(V=new Hr,y[C]=V),V.getTargetRaySpace()},this.getControllerGrip=function(C){let V=y[C];return V===void 0&&(V=new Hr,y[C]=V),V.getGripSpace()},this.getHand=function(C){let V=y[C];return V===void 0&&(V=new Hr,y[C]=V),V.getHandSpace()};function F(C){let V=_.indexOf(C.inputSource);if(V===-1)return;let Y=y[V];Y!==void 0&&(Y.update(C.inputSource,C.frame,h||o),Y.dispatchEvent({type:C.type,data:C.inputSource}))}function $(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",E);for(let C=0;C<y.length;C++){let V=_[C];V!==null&&(_[C]=null,y[C].disconnect(V))}b=null,D=null,t.setRenderTarget(g),f=null,d=null,u=null,s=null,p=null,B.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(C){h=C},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",$),s.addEventListener("inputsourceschange",E),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,Y=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=x.stencil?cr:ls,Y=x.stencil?cs:Fi);let q={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(q),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Ti(d.textureWidth,d.textureHeight,{format:Yn,type:Hi,depthTexture:new Pa(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Q=t.properties.get(p);Q.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function E(C){for(let V=0;V<C.removed.length;V++){let Y=C.removed[V],j=_.indexOf(Y);j>=0&&(_[j]=null,y[j].disconnect(Y))}for(let V=0;V<C.added.length;V++){let Y=C.added[V],j=_.indexOf(Y);if(j===-1){for(let Q=0;Q<y.length;Q++)if(Q>=_.length){_.push(Y),j=Q;break}else if(_[Q]===null){_[Q]=Y,j=Q;break}if(j===-1)break}let q=y[j];q&&q.connect(Y)}}let N=new L,W=new L;function J(C,V,Y){N.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(Y.matrixWorld);let j=N.distanceTo(W),q=V.projectionMatrix.elements,Q=Y.projectionMatrix.elements,X=q[14]/(q[10]-1),it=q[14]/(q[10]+1),st=(q[9]+1)/q[5],H=(q[9]-1)/q[5],It=(q[8]-1)/q[0],ht=(Q[8]+1)/Q[0],ut=X*It,ft=X*ht,qt=j/(-It+ht),kt=qt*-It;V.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(kt),C.translateZ(qt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let I=X+qt,A=it+qt,K=ut-kt,at=ft+(j-kt),ot=st*it/A*I,lt=H*it/A*I;C.projectionMatrix.makePerspective(K,at,ot,lt,I,A),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}function k(C,V){V===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(V.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;M.near=T.near=S.near=C.near,M.far=T.far=S.far=C.far,(b!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,D=M.far);let V=C.parent,Y=M.cameras;k(M,V);for(let j=0;j<Y.length;j++)k(Y[j],V);Y.length===2?J(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),U(C,M,V)};function U(C,V,Y){Y===null?C.matrix.copy(V.matrixWorld):(C.matrix.copy(Y.matrixWorld),C.matrix.invert(),C.matrix.multiply(V.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(V.projectionMatrix),C.projectionMatrixInverse.copy(V.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=lr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(C){l=C,d!==null&&(d.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)};let z=null;function O(C,V){if(c=V.getViewerPose(h||o),m=V,c!==null){let Y=c.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let j=!1;Y.length!==M.cameras.length&&(M.cameras.length=0,j=!0);for(let q=0;q<Y.length;q++){let Q=Y[q],X=null;if(f!==null)X=f.getViewport(Q);else{let st=u.getViewSubImage(d,Q);X=st.viewport,q===0&&(t.setRenderTargetTextures(p,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(p))}let it=P[q];it===void 0&&(it=new Qe,it.layers.enable(q),it.viewport=new $e,P[q]=it),it.matrix.fromArray(Q.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Q.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(X.x,X.y,X.width,X.height),q===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),j===!0&&M.cameras.push(it)}}for(let Y=0;Y<y.length;Y++){let j=_[Y],q=y[Y];j!==null&&q!==void 0&&q.update(j,V,h||o)}z&&z(C,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}let B=new $f;B.setAnimationLoop(O),this.setAnimationLoop=function(C){z=C},this.dispose=function(){}}};function gy(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Jf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===xn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===xn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xy(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(m(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function c(y){let _=u();y.__bindingPointIndex=_;let v=n.createBuffer(),w=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=P.length;M<b;M++){let D=P[M];if(f(D,S,M,w)===!0){let F=D.__offset,$=Array.isArray(D.value)?D.value:[D.value],E=0;for(let N=0;N<$.length;N++){let W=$[N],J=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+E,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,E),E+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,_,v,w){let S=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let P=w[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(y){let _=y.uniforms,v=0,w=16;for(let T=0,P=_.length;T<P;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,D=M.length;b<D;b++){let F=M[b],$=Array.isArray(F.value)?F.value:[F.value];for(let E=0,N=$.length;E<N;E++){let W=$[E],J=x(W),k=v%w;k!==0&&w-k<J.boundary&&(v+=w-k),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=J.storage}}}let S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var jr=class{constructor(t={}){let{canvas:e=Em(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,g=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;let _=this,v=!1,w=0,S=0,T=null,P=-1,M=null,b=new $e,D=new $e,F=null,$=new Ut(0),E=0,N=e.width,W=e.height,J=1,k=null,U=null,z=new $e(0,0,N,W),O=new $e(0,0,N,W),B=!1,C=new Kr,V=!1,Y=!1,j=null,q=new ie,Q=new mt,X=new L,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function st(){return T===null?J:1}let H=i;function It(R,Z){for(let et=0;et<R.length;et++){let nt=R[et],tt=e.getContext(nt,Z);if(tt!==null)return tt}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",_t,!1),H===null){let Z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Z.shift(),H=It(Z,R),H===null)throw It(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ht,ut,ft,qt,kt,I,A,K,at,ot,lt,Ct,xt,St,Ft,$t,ct,oe,ee,Vt,Lt,Et,Yt,re;function Re(){ht=new zx(H),ut=new Px(H,ht,t),ht.init(ut),Et=new py(H,ht,ut),ft=new fy(H,ht,ut),qt=new Bx(H),kt=new ty,I=new dy(H,ht,ft,kt,ut,Et,qt),A=new Lx(_),K=new Nx(_),at=new Ym(H,ut),Yt=new Cx(H,ht,at,ut),ot=new Fx(H,at,qt,Yt),lt=new Hx(H,ot,at,qt),ee=new Gx(H,ut,I),$t=new Ix(kt),Ct=new Q_(_,A,K,ht,ut,Yt,$t),xt=new gy(_,kt),St=new ny,Ft=new cy(ht,ut),oe=new Ax(_,A,K,ft,lt,d,l),ct=new uy(_,lt,ut),re=new xy(H,qt,ut,ft),Vt=new Rx(H,ht,qt,ut),Lt=new Ox(H,ht,qt,ut),qt.programs=Ct.programs,_.capabilities=ut,_.extensions=ht,_.properties=kt,_.renderLists=St,_.shadowMap=ct,_.state=ft,_.info=qt}Re();let Qt=new Al(_,H);this.xr=Qt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,Z,et=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,W=Z,e.width=Math.floor(R*J),e.height=Math.floor(Z*J),et===!0&&(e.style.width=R+"px",e.style.height=Z+"px"),this.setViewport(0,0,R,Z)},this.getDrawingBufferSize=function(R){return R.set(N*J,W*J).floor()},this.setDrawingBufferSize=function(R,Z,et){N=R,W=Z,J=et,e.width=Math.floor(R*et),e.height=Math.floor(Z*et),this.setViewport(0,0,R,Z)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,Z,et,nt){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,Z,et,nt),ft.viewport(b.copy(z).multiplyScalar(J).floor())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,Z,et,nt){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,Z,et,nt),ft.scissor(D.copy(O).multiplyScalar(J).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){ft.setScissorTest(B=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){U=R},this.getClearColor=function(R){return R.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(R=!0,Z=!0,et=!0){let nt=0;if(R){let tt=!1;if(T!==null){let bt=T.texture.format;tt=bt===Gf||bt===Vf||bt===kf}if(tt){let bt=T.texture.type,Pt=bt===Hi||bt===Fi||bt===$l||bt===cs||bt===Of||bt===Bf,Nt=oe.getClearColor(),Bt=oe.getClearAlpha(),Kt=Nt.r,Ht=Nt.g,Xt=Nt.b;Pt?(f[0]=Kt,f[1]=Ht,f[2]=Xt,f[3]=Bt,H.clearBufferuiv(H.COLOR,0,f)):(m[0]=Kt,m[1]=Ht,m[2]=Xt,m[3]=Bt,H.clearBufferiv(H.COLOR,0,m))}else nt|=H.COLOR_BUFFER_BIT}Z&&(nt|=H.DEPTH_BUFFER_BIT),et&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),Ft.dispose(),kt.dispose(),A.dispose(),K.dispose(),lt.dispose(),Yt.dispose(),re.dispose(),Ct.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",an),Qt.removeEventListener("sessionend",me),j&&(j.dispose(),j=null),cn.stop()};function dt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=qt.autoReset,Z=ct.enabled,et=ct.autoUpdate,nt=ct.needsUpdate,tt=ct.type;Re(),qt.autoReset=R,ct.enabled=Z,ct.autoUpdate=et,ct.needsUpdate=nt,ct.type=tt}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){let Z=R.target;Z.removeEventListener("dispose",yt),Ot(Z)}function Ot(R){Dt(R),kt.remove(R)}function Dt(R){let Z=kt.get(R).programs;Z!==void 0&&(Z.forEach(function(et){Ct.releaseProgram(et)}),R.isShaderMaterial&&Ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,Z,et,nt,tt,bt){Z===null&&(Z=it);let Pt=tt.isMesh&&tt.matrixWorld.determinant()<0,Nt=hp(R,Z,et,nt,tt);ft.setMaterial(nt,Pt);let Bt=et.index,Kt=1;if(nt.wireframe===!0){if(Bt=ot.getWireframeAttribute(et),Bt===void 0)return;Kt=2}let Ht=et.drawRange,Xt=et.attributes.position,Ue=Ht.start*Kt,Mn=(Ht.start+Ht.count)*Kt;bt!==null&&(Ue=Math.max(Ue,bt.start*Kt),Mn=Math.min(Mn,(bt.start+bt.count)*Kt)),Bt!==null?(Ue=Math.max(Ue,0),Mn=Math.min(Mn,Bt.count)):Xt!=null&&(Ue=Math.max(Ue,0),Mn=Math.min(Mn,Xt.count));let Ze=Mn-Ue;if(Ze<0||Ze===1/0)return;Yt.setup(tt,nt,Nt,et,Bt);let mi,Te=Vt;if(Bt!==null&&(mi=at.get(Bt),Te=Lt,Te.setIndex(mi)),tt.isMesh)nt.wireframe===!0?(ft.setLineWidth(nt.wireframeLinewidth*st()),Te.setMode(H.LINES)):Te.setMode(H.TRIANGLES);else if(tt.isLine){let te=nt.linewidth;te===void 0&&(te=1),ft.setLineWidth(te*st()),tt.isLineSegments?Te.setMode(H.LINES):tt.isLineLoop?Te.setMode(H.LINE_LOOP):Te.setMode(H.LINE_STRIP)}else tt.isPoints?Te.setMode(H.POINTS):tt.isSprite&&Te.setMode(H.TRIANGLES);if(tt.isBatchedMesh)Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)Te.renderInstances(Ue,Ze,tt.count);else if(et.isInstancedBufferGeometry){let te=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,vc=Math.min(et.instanceCount,te);Te.renderInstances(Ue,Ze,vc)}else Te.render(Ue,Ze)};function de(R,Z,et){R.transparent===!0&&R.side===le&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,Io(R,Z,et),R.side=Wi,R.needsUpdate=!0,Io(R,Z,et),R.side=le):Io(R,Z,et)}this.compile=function(R,Z,et=null){et===null&&(et=R),g=Ft.get(et),g.init(),y.push(g),et.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),R!==et&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(Z.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights(_._useLegacyLights);let nt=new Set;return R.traverse(function(tt){let bt=tt.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Nt=bt[Pt];de(Nt,et,tt),nt.add(Nt)}else de(bt,et,tt),nt.add(bt)}),y.pop(),g=null,nt},this.compileAsync=function(R,Z,et=null){let nt=this.compile(R,Z,et);return new Promise(tt=>{function bt(){if(nt.forEach(function(Pt){kt.get(Pt).currentProgram.isReady()&&nt.delete(Pt)}),nt.size===0){tt(R);return}setTimeout(bt,10)}ht.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let pe=null;function Ye(R){pe&&pe(R)}function an(){cn.stop()}function me(){cn.start()}let cn=new $f;cn.setAnimationLoop(Ye),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(R){pe=R,Qt.setAnimationLoop(R),R===null?cn.stop():cn.start()},Qt.addEventListener("sessionstart",an),Qt.addEventListener("sessionend",me),this.render=function(R,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(Z),Z=Qt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Z,T),g=Ft.get(R,y.length),g.init(),y.push(g),q.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C.setFromProjectionMatrix(q),Y=this.localClippingEnabled,V=$t.init(this.clippingPlanes,Y),x=St.get(R,p.length),x.init(),p.push(x),ii(R,Z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(k,U),this.info.render.frame++,V===!0&&$t.beginShadows();let et=g.state.shadowsArray;if(ct.render(et,R,Z),V===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(x,R),g.setupLights(_._useLegacyLights),Z.isArrayCamera){let nt=Z.cameras;for(let tt=0,bt=nt.length;tt<bt;tt++){let Pt=nt[tt];Xh(x,R,Pt,Pt.viewport)}}else Xh(x,R,Z);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,Z),Yt.resetDefaultState(),P=-1,M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function ii(R,Z,et,nt){if(R.visible===!1)return;if(R.layers.test(Z.layers)){if(R.isGroup)et=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Z);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||C.intersectsSprite(R)){nt&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Pt=lt.update(R),Nt=R.material;Nt.visible&&x.push(R,Pt,Nt,et,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||C.intersectsObject(R))){let Pt=lt.update(R),Nt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),X.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),X.copy(Pt.boundingSphere.center)),X.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(Nt)){let Bt=Pt.groups;for(let Kt=0,Ht=Bt.length;Kt<Ht;Kt++){let Xt=Bt[Kt],Ue=Nt[Xt.materialIndex];Ue&&Ue.visible&&x.push(R,Pt,Ue,et,X.z,Xt)}}else Nt.visible&&x.push(R,Pt,Nt,et,X.z,null)}}let bt=R.children;for(let Pt=0,Nt=bt.length;Pt<Nt;Pt++)ii(bt[Pt],Z,et,nt)}function Xh(R,Z,et,nt){let tt=R.opaque,bt=R.transmissive,Pt=R.transparent;g.setupLightsView(et),V===!0&&$t.setGlobalState(_.clippingPlanes,et),bt.length>0&&lp(tt,bt,Z,et),nt&&ft.viewport(b.copy(nt)),tt.length>0&&Po(tt,Z,et),bt.length>0&&Po(bt,Z,et),Pt.length>0&&Po(Pt,Z,et),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function lp(R,Z,et,nt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;let bt=ut.isWebGL2;j===null&&(j=new Ti(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?Jr:Hi,minFilter:Zr,samples:bt?4:0})),_.getDrawingBufferSize(Q),bt?j.setSize(Q.x,Q.y):j.setSize(ya(Q.x),ya(Q.y));let Pt=_.getRenderTarget();_.setRenderTarget(j),_.getClearColor($),E=_.getClearAlpha(),E<1&&_.setClearColor(16777215,.5),_.clear();let Nt=_.toneMapping;_.toneMapping=Gi,Po(R,et,nt),I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j);let Bt=!1;for(let Kt=0,Ht=Z.length;Kt<Ht;Kt++){let Xt=Z[Kt],Ue=Xt.object,Mn=Xt.geometry,Ze=Xt.material,mi=Xt.group;if(Ze.side===le&&Ue.layers.test(nt.layers)){let Te=Ze.side;Ze.side=xn,Ze.needsUpdate=!0,qh(Ue,et,nt,Mn,Ze,mi),Ze.side=Te,Ze.needsUpdate=!0,Bt=!0}}Bt===!0&&(I.updateMultisampleRenderTarget(j),I.updateRenderTargetMipmap(j)),_.setRenderTarget(Pt),_.setClearColor($,E),_.toneMapping=Nt}function Po(R,Z,et){let nt=Z.isScene===!0?Z.overrideMaterial:null;for(let tt=0,bt=R.length;tt<bt;tt++){let Pt=R[tt],Nt=Pt.object,Bt=Pt.geometry,Kt=nt===null?Pt.material:nt,Ht=Pt.group;Nt.layers.test(et.layers)&&qh(Nt,Z,et,Bt,Kt,Ht)}}function qh(R,Z,et,nt,tt,bt){R.onBeforeRender(_,Z,et,nt,tt,bt),R.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(_,Z,et,nt,R,bt),tt.transparent===!0&&tt.side===le&&tt.forceSinglePass===!1?(tt.side=xn,tt.needsUpdate=!0,_.renderBufferDirect(et,Z,nt,tt,R,bt),tt.side=Wi,tt.needsUpdate=!0,_.renderBufferDirect(et,Z,nt,tt,R,bt),tt.side=le):_.renderBufferDirect(et,Z,nt,tt,R,bt),R.onAfterRender(_,Z,et,nt,tt,bt)}function Io(R,Z,et){Z.isScene!==!0&&(Z=it);let nt=kt.get(R),tt=g.state.lights,bt=g.state.shadowsArray,Pt=tt.state.version,Nt=Ct.getParameters(R,tt.state,bt,Z,et),Bt=Ct.getProgramCacheKey(Nt),Kt=nt.programs;nt.environment=R.isMeshStandardMaterial?Z.environment:null,nt.fog=Z.fog,nt.envMap=(R.isMeshStandardMaterial?K:A).get(R.envMap||nt.environment),Kt===void 0&&(R.addEventListener("dispose",yt),Kt=new Map,nt.programs=Kt);let Ht=Kt.get(Bt);if(Ht!==void 0){if(nt.currentProgram===Ht&&nt.lightsStateVersion===Pt)return Zh(R,Nt),Ht}else Nt.uniforms=Ct.getUniforms(R),R.onBuild(et,Nt,_),R.onBeforeCompile(Nt,_),Ht=Ct.acquireProgram(Nt,Bt),Kt.set(Bt,Ht),nt.uniforms=Nt.uniforms;let Xt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=$t.uniform),Zh(R,Nt),nt.needsLights=fp(R),nt.lightsStateVersion=Pt,nt.needsLights&&(Xt.ambientLightColor.value=tt.state.ambient,Xt.lightProbe.value=tt.state.probe,Xt.directionalLights.value=tt.state.directional,Xt.directionalLightShadows.value=tt.state.directionalShadow,Xt.spotLights.value=tt.state.spot,Xt.spotLightShadows.value=tt.state.spotShadow,Xt.rectAreaLights.value=tt.state.rectArea,Xt.ltc_1.value=tt.state.rectAreaLTC1,Xt.ltc_2.value=tt.state.rectAreaLTC2,Xt.pointLights.value=tt.state.point,Xt.pointLightShadows.value=tt.state.pointShadow,Xt.hemisphereLights.value=tt.state.hemi,Xt.directionalShadowMap.value=tt.state.directionalShadowMap,Xt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Xt.spotShadowMap.value=tt.state.spotShadowMap,Xt.spotLightMatrix.value=tt.state.spotLightMatrix,Xt.spotLightMap.value=tt.state.spotLightMap,Xt.pointShadowMap.value=tt.state.pointShadowMap,Xt.pointShadowMatrix.value=tt.state.pointShadowMatrix),nt.currentProgram=Ht,nt.uniformsList=null,Ht}function Yh(R){if(R.uniformsList===null){let Z=R.currentProgram.getUniforms();R.uniformsList=sr.seqWithValue(Z.seq,R.uniforms)}return R.uniformsList}function Zh(R,Z){let et=kt.get(R);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function hp(R,Z,et,nt,tt){Z.isScene!==!0&&(Z=it),I.resetTextureUnits();let bt=Z.fog,Pt=nt.isMeshStandardMaterial?Z.environment:null,Nt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:wi,Bt=(nt.isMeshStandardMaterial?K:A).get(nt.envMap||Pt),Kt=nt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Ht=!!et.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!et.morphAttributes.position,Ue=!!et.morphAttributes.normal,Mn=!!et.morphAttributes.color,Ze=Gi;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ze=_.toneMapping);let mi=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Te=mi!==void 0?mi.length:0,te=kt.get(nt),vc=g.state.lights;if(V===!0&&(Y===!0||R!==M)){let Pn=R===M&&nt.id===P;$t.setState(nt,R,Pn)}let Pe=!1;nt.version===te.__version?(te.needsLights&&te.lightsStateVersion!==vc.state.version||te.outputColorSpace!==Nt||tt.isBatchedMesh&&te.batching===!1||!tt.isBatchedMesh&&te.batching===!0||tt.isInstancedMesh&&te.instancing===!1||!tt.isInstancedMesh&&te.instancing===!0||tt.isSkinnedMesh&&te.skinning===!1||!tt.isSkinnedMesh&&te.skinning===!0||tt.isInstancedMesh&&te.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&te.instancingColor===!1&&tt.instanceColor!==null||te.envMap!==Bt||nt.fog===!0&&te.fog!==bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==$t.numPlanes||te.numIntersection!==$t.numIntersection)||te.vertexAlphas!==Kt||te.vertexTangents!==Ht||te.morphTargets!==Xt||te.morphNormals!==Ue||te.morphColors!==Mn||te.toneMapping!==Ze||ut.isWebGL2===!0&&te.morphTargetsCount!==Te)&&(Pe=!0):(Pe=!0,te.__version=nt.version);let Qi=te.currentProgram;Pe===!0&&(Qi=Io(nt,Z,tt));let Jh=!1,Ir=!1,Mc=!1,tn=Qi.getUniforms(),ts=te.uniforms;if(ft.useProgram(Qi.program)&&(Jh=!0,Ir=!0,Mc=!0),nt.id!==P&&(P=nt.id,Ir=!0),Jh||M!==R){tn.setValue(H,"projectionMatrix",R.projectionMatrix),tn.setValue(H,"viewMatrix",R.matrixWorldInverse);let Pn=tn.map.cameraPosition;Pn!==void 0&&Pn.setValue(H,X.setFromMatrixPosition(R.matrixWorld)),ut.logarithmicDepthBuffer&&tn.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&tn.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ir=!0,Mc=!0)}if(tt.isSkinnedMesh){tn.setOptional(H,tt,"bindMatrix"),tn.setOptional(H,tt,"bindMatrixInverse");let Pn=tt.skeleton;Pn&&(ut.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),tn.setValue(H,"boneTexture",Pn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(tn.setOptional(H,tt,"batchingTexture"),tn.setValue(H,"batchingTexture",tt._matricesTexture,I));let bc=et.morphAttributes;if((bc.position!==void 0||bc.normal!==void 0||bc.color!==void 0&&ut.isWebGL2===!0)&&ee.update(tt,et,Qi),(Ir||te.receiveShadow!==tt.receiveShadow)&&(te.receiveShadow=tt.receiveShadow,tn.setValue(H,"receiveShadow",tt.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ts.envMap.value=Bt,ts.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Ir&&(tn.setValue(H,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&up(ts,Mc),bt&&nt.fog===!0&&xt.refreshFogUniforms(ts,bt),xt.refreshMaterialUniforms(ts,nt,J,W,j),sr.upload(H,Yh(te),ts,I)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(sr.upload(H,Yh(te),ts,I),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&tn.setValue(H,"center",tt.center),tn.setValue(H,"modelViewMatrix",tt.modelViewMatrix),tn.setValue(H,"normalMatrix",tt.normalMatrix),tn.setValue(H,"modelMatrix",tt.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Pn=nt.uniformsGroups;for(let Sc=0,dp=Pn.length;Sc<dp;Sc++)if(ut.isWebGL2){let $h=Pn[Sc];re.update($h,Qi),re.bind($h,Qi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qi}function up(R,Z){R.ambientLightColor.needsUpdate=Z,R.lightProbe.needsUpdate=Z,R.directionalLights.needsUpdate=Z,R.directionalLightShadows.needsUpdate=Z,R.pointLights.needsUpdate=Z,R.pointLightShadows.needsUpdate=Z,R.spotLights.needsUpdate=Z,R.spotLightShadows.needsUpdate=Z,R.rectAreaLights.needsUpdate=Z,R.hemisphereLights.needsUpdate=Z}function fp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Z,et){kt.get(R.texture).__webglTexture=Z,kt.get(R.depthTexture).__webglTexture=et;let nt=kt.get(R);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=et===void 0,nt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Z){let et=kt.get(R);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(R,Z=0,et=0){T=R,w=Z,S=et;let nt=!0,tt=null,bt=!1,Pt=!1;if(R){let Bt=kt.get(R);Bt.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(H.FRAMEBUFFER,null),nt=!1):Bt.__webglFramebuffer===void 0?I.setupRenderTarget(R):Bt.__hasExternalTextures&&I.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);let Kt=R.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Pt=!0);let Ht=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[Z])?tt=Ht[Z][et]:tt=Ht[Z],bt=!0):ut.isWebGL2&&R.samples>0&&I.useMultisampledRTT(R)===!1?tt=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[et]:tt=Ht,b.copy(R.viewport),D.copy(R.scissor),F=R.scissorTest}else b.copy(z).multiplyScalar(J).floor(),D.copy(O).multiplyScalar(J).floor(),F=B;if(ft.bindFramebuffer(H.FRAMEBUFFER,tt)&&ut.drawBuffers&&nt&&ft.drawBuffers(R,tt),ft.viewport(b),ft.scissor(D),ft.setScissorTest(F),bt){let Bt=kt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Bt.__webglTexture,et)}else if(Pt){let Bt=kt.get(R.texture),Kt=Z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.__webglTexture,et||0,Kt)}P=-1},this.readRenderTargetPixels=function(R,Z,et,nt,tt,bt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){ft.bindFramebuffer(H.FRAMEBUFFER,Nt);try{let Bt=R.texture,Kt=Bt.format,Ht=Bt.type;if(Kt!==Yn&&Et.convert(Kt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xt=Ht===Jr&&(ht.has("EXT_color_buffer_half_float")||ut.isWebGL2&&ht.has("EXT_color_buffer_float"));if(Ht!==Hi&&Et.convert(Ht)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ht===Oi&&(ut.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=R.width-nt&&et>=0&&et<=R.height-tt&&H.readPixels(Z,et,nt,tt,Et.convert(Kt),Et.convert(Ht),bt)}finally{let Bt=T!==null?kt.get(T).__webglFramebuffer:null;ft.bindFramebuffer(H.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(R,Z,et=0){let nt=Math.pow(2,-et),tt=Math.floor(Z.image.width*nt),bt=Math.floor(Z.image.height*nt);I.setTexture2D(Z,0),H.copyTexSubImage2D(H.TEXTURE_2D,et,0,0,R.x,R.y,tt,bt),ft.unbindTexture()},this.copyTextureToTexture=function(R,Z,et,nt=0){let tt=Z.image.width,bt=Z.image.height,Pt=Et.convert(et.format),Nt=Et.convert(et.type);I.setTexture2D(et,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,et.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,et.unpackAlignment),Z.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,tt,bt,Pt,Nt,Z.image.data):Z.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,Z.mipmaps[0].width,Z.mipmaps[0].height,Pt,Z.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,Pt,Nt,Z.image),nt===0&&et.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(R,Z,et,nt,tt=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let bt=R.max.x-R.min.x+1,Pt=R.max.y-R.min.y+1,Nt=R.max.z-R.min.z+1,Bt=Et.convert(nt.format),Kt=Et.convert(nt.type),Ht;if(nt.isData3DTexture)I.setTexture3D(nt,0),Ht=H.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)I.setTexture2DArray(nt,0),Ht=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,nt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,nt.unpackAlignment);let Xt=H.getParameter(H.UNPACK_ROW_LENGTH),Ue=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Mn=H.getParameter(H.UNPACK_SKIP_PIXELS),Ze=H.getParameter(H.UNPACK_SKIP_ROWS),mi=H.getParameter(H.UNPACK_SKIP_IMAGES),Te=et.isCompressedTexture?et.mipmaps[tt]:et.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,Te.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Te.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,R.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,R.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,R.min.z),et.isDataTexture||et.isData3DTexture?H.texSubImage3D(Ht,tt,Z.x,Z.y,Z.z,bt,Pt,Nt,Bt,Kt,Te.data):et.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Ht,tt,Z.x,Z.y,Z.z,bt,Pt,Nt,Bt,Te.data)):H.texSubImage3D(Ht,tt,Z.x,Z.y,Z.z,bt,Pt,Nt,Bt,Kt,Te),H.pixelStorei(H.UNPACK_ROW_LENGTH,Xt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ue),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Mn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ze),H.pixelStorei(H.UNPACK_SKIP_IMAGES,mi),tt===0&&nt.generateMipmaps&&H.generateMipmap(Ht),ft.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),ft.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,ft.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Kl?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Ka?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ge?hs:Wf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===hs?ge:wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Cl=class extends jr{};Cl.prototype.isWebGL1Renderer=!0;var Ia=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qi=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},La=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ln=new L,Qr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},to=class extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,zr=new L,Js=new L,$s=new L,Ks=new mt,Fr=new mt,nd=new ie,ta=new L,Or=new L,ea=new L,_f=new mt,Qc=new mt,yf=new mt,Ua=class extends he{constructor(t=new to){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new La(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Qr(i,3,0,!1)),Zs.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;na(ta.set(-.5,-.5,0),$s,o,Js,s,r),na(Or.set(.5,-.5,0),$s,o,Js,s,r),na(ea.set(.5,.5,0),$s,o,Js,s,r),_f.set(0,0),Qc.set(1,0),yf.set(1,1);let a=t.ray.intersectTriangle(ta,Or,ea,!1,zr);if(a===null&&(na(Or.set(-.5,.5,0),$s,o,Js,s,r),Qc.set(0,1),a=t.ray.intersectTriangle(ta,ea,Or,!1,zr),a===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Bi.getInterpolation(zr,ta,Or,ea,_f,Qc,yf,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function na(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*Ks.x-s*Ks.y,Fr.y=s*Ks.x+r*Ks.y):Fr.copy(Ks),n.copy(t),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(nd)}var eo=class extends Me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new ie,vf=new ie,ia=[],Mf=new Nn,_y=new ie,Br=new Rt,kr=new ai,us=class extends Rt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_y)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Mf.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),kr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(i),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),vf.multiplyMatrices(i,js),Br.matrixWorld=vf,Br.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new eo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zn=class extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bf=new L,Sf=new L,wf=new ie,tl=new Ei,sa=new ai,ur=class extends he{constructor(t=new ne,e=new zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)bf.fromBufferAttribute(e,s-1),Sf.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=bf.distanceTo(Sf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;wf.copy(s).invert(),tl.copy(t.ray).applyMatrix4(wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=new L,c=new L,u=new L,d=new L,f=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null){let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let _=p,v=y-1;_<v;_+=f){let w=m.getX(_),S=m.getX(_+1);if(h.fromBufferAttribute(g,w),c.fromBufferAttribute(g,S),tl.distanceSqToSegment(h,c,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(d);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=p,v=y-1;_<v;_+=f){if(h.fromBufferAttribute(g,_),c.fromBufferAttribute(g,_+1),tl.distanceSqToSegment(h,c,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Tf=new L,Ef=new L,hi=class extends ur{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Tf.fromBufferAttribute(e,s),Ef.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tf.distanceTo(Ef);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fn=class extends Dn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],d=i[s+1]-c,f=(o-c)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,l=new ie;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(je(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let i=e||new mt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rl=class extends no{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let d=(o-r)/h-(a-r)/(h+c)+(a-o)/c,f=(a-o)/c-(l-o)/(c+u)+(l-a)/u;d*=c,f*=c,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ra=new L,el=new th,nl=new th,il=new th,io=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),h=ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),el.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,m,x,g),nl.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,m,x,g),il.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,m,x,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),nl.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),il.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(el.calc(l),nl.calc(l),il.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Af(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function yy(n,t){let e=1-n;return e*e*t}function vy(n,t){return 2*(1-n)*n*t}function My(n,t){return n*n*t}function Wr(n,t,e,i){return yy(n,t)+vy(n,e)+My(n,i)}function by(n,t){let e=1-n;return e*e*e*t}function Sy(n,t){let e=1-n;return 3*e*e*n*t}function wy(n,t){return 3*(1-n)*n*n*t}function Ty(n,t){return n*n*n*t}function Xr(n,t,e,i,s){return by(n,t)+Sy(n,e)+wy(n,i)+Ty(n,s)}var Da=class extends On{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends On{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends On{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends On{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends On{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends On{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Wr(t,s.x,r.x,o.x),Wr(t,s.y,r.y,o.y),Wr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Af(a,l.x,h.x,c.x,u.x),Af(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:io,CubicBezierCurve:Da,CubicBezierCurve3:Pl,EllipseCurve:no,LineCurve:Na,LineCurve3:Il,QuadraticBezierCurve:za,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),Ul=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this}},Ba=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Na(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new za(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Da(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Oa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new no(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var sn=class n extends ne{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function y(){let v=new L,w=new L,S=0,T=(e-t)/i;for(let P=0;P<=r;P++){let M=[],b=P/r,D=b*(e-t)+t;for(let F=0;F<=s;F++){let $=F/s,E=$*l+a,N=Math.sin(E),W=Math.cos(E);w.x=D*N,w.y=-b*i+g,w.z=D*W,u.push(w.x,w.y,w.z),v.set(N,T,W).normalize(),d.push(v.x,v.y,v.z),f.push($,1-b),M.push(m++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let b=x[M][P],D=x[M+1][P],F=x[M+1][P+1],$=x[M][P+1];c.push(b,D,$),c.push(D,F,$),S+=6}h.addGroup(p,S,0),p+=S}function _(v){let w=m,S=new mt,T=new L,P=0,M=v===!0?t:e,b=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let E=F/s*l+a,N=Math.cos(E),W=Math.sin(E);T.x=M*W,T.y=g*b,T.z=M*N,u.push(T.x,T.y,T.z),d.push(0,b,0),S.x=N*.5+.5,S.y=W*.5*b+.5,f.push(S.x,S.y),m++}for(let F=0;F<s;F++){let $=w+F,E=D+F;v===!0?c.push(E,E+1,$):c.push(E+1,E,$),P+=3}h.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class n extends sn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Va=class n extends ne{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new L,v=new L,w=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],v),f(e[S+2],w),l(_,v,w,y)}function l(y,_,v,w){let S=w+1,T=[];for(let P=0;P<=S;P++){T[P]=[];let M=y.clone().lerp(v,P/S),b=_.clone().lerp(v,P/S),D=S-P;for(let F=0;F<=D;F++)F===0&&P===S?T[P][F]=M:T[P][F]=M.clone().lerp(b,F/D)}for(let P=0;P<S;P++)for(let M=0;M<2*(S-P)-1;M++){let b=Math.floor(M/2);M%2===0?(d(T[P][b+1]),d(T[P+1][b]),d(T[P][b])):(d(T[P][b+1]),d(T[P+1][b+1]),d(T[P+1][b]))}}function h(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(v,1-w)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],S=Math.max(_,v,w),T=Math.min(_,v,w);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){let y=new L,_=new L,v=new L,w=new L,S=new mt,T=new mt,P=new mt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),w.copy(y).add(_).add(v).divideScalar(3);let D=g(w);x(S,b+0,y,D),x(T,b+2,_,D),x(P,b+4,v,D)}}function x(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var oa=new L,aa=new L,sl=new L,ca=new Bi,Ga=class extends ne{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(nr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(h[0]=o.getX(m),h[1]=o.getX(m+1),h[2]=o.getX(m+2)):(h[0]=m,h[1]=m+1,h[2]=m+2);let{a:x,b:g,c:p}=ca;if(x.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),ca.getNormal(sl),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],w=u[_],S=ca[c[y]],T=ca[c[_]],P=`${v}_${w}`,M=`${w}_${v}`;M in d&&d[M]?(sl.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[M]=null):P in d||(d[P]={index0:h[y],index1:h[_],normal:sl.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];oa.fromBufferAttribute(a,x),aa.fromBufferAttribute(a,g),f.push(oa.x,oa.y,oa.z),f.push(aa.x,aa.y,aa.z)}this.setAttribute("position",new zt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},fs=class extends Ba{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ba().fromJSON(s))}return this}},Ey={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=id(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,d,f;if(i&&(r=Iy(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let m=e;m<s;m+=e)u=n[m],d=n[m+1],u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>c&&(c=d);f=Math.max(h-a,c-l),f=f!==0?32767/f:0}return so(r,o,e,a,l,f,0),o}};function id(n,t,e,i,s){let r,o;if(s===Gy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Cf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Cf(r,n[r],n[r+1],o);return o&&Qa(o,o.next)&&(oo(o),o=o.next),o}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Qa(e,e.next)||Ee(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function so(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zy(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?Cy(n,i,s,r):Ay(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),oo(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Ry(ds(n),t,e),so(n,t,e,i,s,r,2)):o===2&&Py(n,t,e,i,s,r):so(ds(n),t,e,i,s,r,1);break}}}function Ay(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>h?a:h:l>h?l:h,m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=d&&m.y>=u&&m.y<=f&&er(s,a,r,l,o,h,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,d=o.y,f=a<l?a<h?a:h:l<h?l:h,m=c<u?c<d?c:d:u<d?u:d,x=a>l?a>h?a:h:l>h?l:h,g=c>u?c>d?c:d:u>d?u:d,p=Dl(f,m,t,e,i),y=Dl(x,g,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=p&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&er(a,c,l,u,h,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&er(a,c,l,u,h,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&er(a,c,l,u,h,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&er(a,c,l,u,h,d,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ry(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Qa(s,r)&&sd(s,i,i.next,r)&&ro(s,r)&&ro(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),oo(i),oo(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function Py(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&By(o,a)){let l=rd(o,a);o=ds(o,o.next),l=ds(l,l.next),so(o,t,e,i,s,r,0),so(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Iy(n,t,e,i){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=id(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(Oy(h));for(s.sort(Ly),r=0;r<s.length;r++)e=Uy(s[r],e);return e}function Ly(n,t){return n.x-t.x}function Uy(n,t){let e=Dy(n,t);if(!e)return t;let i=rd(e,n);return ds(i,i.next),ds(e,e.next)}function Dy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&er(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ro(e,n)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&Ny(s,e)))&&(s=e,c=u)),e=e.next;while(e!==a);return s}function Ny(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function zy(n,t,e,i){let s=n;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fy(s)}function Fy(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Dl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Oy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function er(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function By(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ky(n,t)&&(ro(n,t)&&ro(t,n)&&Vy(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Qa(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Qa(n,t){return n.x===t.x&&n.y===t.y}function sd(n,t,e,i){let s=ha(Ee(n,t,e)),r=ha(Ee(n,t,i)),o=ha(Ee(e,i,n)),a=ha(Ee(e,i,t));return!!(s!==r&&o!==a||s===0&&la(n,e,t)||r===0&&la(n,i,t)||o===0&&la(e,n,i)||a===0&&la(e,t,i))}function la(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ha(n){return n>0?1:n<0?-1:0}function ky(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&sd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ro(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function Vy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function rd(n,t){let e=new Nl(n.i,n.x,n.y),i=new Nl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Cf(n,t,e,i){let s=new Nl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Rf(t),Pf(i,t);let o=t.length;e.forEach(Rf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Pf(i,e[l]);let a=Ey.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Pf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fr=class n extends Va{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ha=class n extends Va{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Wa=class n extends ne{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,d=(e-t)/s,f=new L,m=new mt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,c.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,_=y,v=y+i+1,w=y+i+2,S=y+1;a.push(_,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dr=class n extends ne{constructor(t=new fs([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function h(c){let u=s.length/3,d=c.extractPoints(e),f=d.shape,m=d.holes;qr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];qr.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=qr.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];f=f.concat(y)}for(let g=0,p=f.length;g<p;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],_=y[0]+u,v=y[1]+u,w=y[2]+u;i.push(_,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Hy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Hy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var pr=class n extends ne{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new L,d=new L,f=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],_=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+v,1-_),y.push(h++)}c.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let _=c[p][y+1],v=c[p][y],w=c[p+1][y],S=c[p+1][y+1];(p!==0||o>0)&&f.push(_,v,S),(p!==i-1||l<Math.PI)&&f.push(v,w,S)}this.setIndex(f),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yi=class n extends ne{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(m/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,y=(s+1)*f+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Xa=class n extends ne{constructor(t=new Fa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,h=new mt,c=new L,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),p()}function g(_){c=t.getPointAt(_/e,c);let v=o.normals[_],w=o.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+P*w.x,l.y=M*v.y+P*w.y,l.z=M*v.z+P*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),T=(s+1)*_+v,P=(s+1)*(_-1)+v;m.push(w,S,P),m.push(S,T,P)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qa=class extends ci{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ie=class extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xf,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mr=class extends zn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ua(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=t,a=2*e-i;break;case Pu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=t,l=2*i-e;break;case Pu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let w=0;w!==a;++w)r[w]=p*o[c+w]+y*o[h+w]+_*o[l+w]+v*o[u+w];return r}},Fl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),u=1-c;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*c;return r}},Ol=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case pa:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=pa;var ps=class extends Zn{};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=da;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Zn{};Bl.prototype.ValueTypeName="color";var kl=class extends Zn{};kl.prototype.ValueTypeName="number";var Vl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)wn.slerpFlat(r,0,o,h-a,o,h,l);return r}},ao=class extends Zn{InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.DefaultInterpolation=pa;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Zn{};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=da;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Zn{};Gl.prototype.ValueTypeName="vector";var Hl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],m=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return m}return null}}},Xy=new Hl,Wl=class{constructor(t){this.manager=t!==void 0?t:Xy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Zi=class extends co{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rl=new ie,If=new L,Lf=new L,Ya=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;If.setFromMatrixPosition(t.matrixWorld),e.position.copy(If),Lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lf),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xl=class extends Ya{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=lr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Za=class extends co{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ql=class extends Ya{constructor(){super(new li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var eh="\\[\\]\\.:\\/",qy=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",Yy="[^"+eh.replace("\\.","")+"]",Zy=/((?:WC+[\/:])*)/.source.replace("WC",nh),Jy=/(WCOD+)?/.source.replace("WCOD",Yy),$y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Ky=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),jy=new RegExp("^"+Zy+Jy+$y+Ky+"$"),Qy=["material","materials","bones","map"],Yl=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(t){let e=jy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Yl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qv=new Float32Array(1);var Ja=class{constructor(t,e,i=0,s=1/0){this.ray=new Ei(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Zl(t,this,i,e),i.sort(Uf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zl(t[s],this,i,e);return i.sort(Uf),i}};function Uf(n,t){return n.distance-t.distance}function Zl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Zl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function od(n,t){let e=n.querySelector(".command-nav"),i=[...e.querySelectorAll(".category")],s=[...e.querySelectorAll('[role="tab"]')],r=null;function o(h=!1){if(!r)return;let c=r;r=null,document.getElementById(c.getAttribute("aria-controls")).hidden=!0,c.setAttribute("aria-expanded","false"),h&&c.focus({preventScroll:!0})}function a(h){let c=r===h;o(),!c&&(r=h,h.setAttribute("aria-expanded","true"),document.getElementById(h.getAttribute("aria-controls")).hidden=!1,t())}i.forEach(h=>h.onclick=()=>a(h)),e.addEventListener("click",h=>{h.target.closest("[data-dismiss]")&&o(!0)},!0),document.addEventListener("pointerdown",h=>{e.contains(h.target)||o()}),document.addEventListener("focusin",h=>{e.contains(h.target)||o()}),document.addEventListener("keydown",h=>{r&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),o(!0))},!0);function l(h){for(let c of s){let u=c===h;c.setAttribute("aria-selected",String(u)),c.tabIndex=u?0:-1,document.getElementById(c.getAttribute("aria-controls")).hidden=!u}t()}return s.forEach((h,c)=>{h.onclick=()=>l(h),h.onkeydown=u=>{let d={ArrowLeft:(c+s.length-1)%s.length,ArrowRight:(c+1)%s.length,Home:0,End:s.length-1}[u.key];d!==void 0&&(u.preventDefault(),l(s[d]),s[d].focus())}}),{close:o,get isOpen(){return!!r}}}var We={x:0,z:1.13,rx:1.25,rz:.91,height:.36};function _r(n,t){let e=(n-We.x)/We.rx,i=(t-We.z)/We.rz;return Math.abs(e)<1&&Math.abs(i)<1?We.height*(1-e*e)**2*(1-i*i)**2:0}function ih(n,t,e){let i=Math.cos(t.a),s=Math.sin(t.a),r=(c,u)=>e(t.x+i*c-s*u,t.z+s*c+i*u),o=Math.atan2((r(1.8,-1)+r(1.8,1)-r(-1.8,-1)-r(-1.8,1))*.5,3.6),a=-Math.atan2((r(-1.5,1.18)+r(1.5,1.18)-r(-1.5,-1.18)-r(1.5,-1.18))*.5,2.36),l=(r(-1.6,-1)+r(1.6,-1)+r(-1.6,1)+r(1.6,1)+2*r(0,0))/6,h=n.tracks.map(c=>c.xs.map(u=>{let d=c.side*c.offset;return Math.max(-.2,Math.min(.2,r(u,d)-l-u*Math.sin(o)+d*Math.sin(a)))}));return{base:l,pitch:o,roll:a,offsets:h}}function ad(n,t){return Math.max(...n.offsets[t].map(Math.abs))}function cd(){let n=[],t=[],e=0,i=0,s=0,r=0,o=0,a=1;function l(){n=[],t=[],e=i=s=r=o=0}function h(c,u,d,f,m,x){if(!c||Math.abs(m.speed)<.06||(i+=c,i<s))return;let g=s?i-s+.045:c;s=i+.045;let p={t:i,x:m.x,z:m.z,a:m.a,base:x.base,pitch:x.pitch,roll:x.roll,offsets:x.offsets,travel:u.tracks.map(w=>w.travel),speed:m.speed},y=Math.cos(m.a),_=Math.sin(m.a),v=u.tracks.map(w=>w.xs.some(S=>{let T=w.side*w.offset;return _r(m.x+S*y-T*_,m.z+S*_+T*y)>.032}));if(v.some(Boolean)){t.length||(t=n.slice(),r=0,o=0),r+=g,e=i;for(let w=0;w<2;w++)v[w]&&ad(p,w)>o&&(a=w,o=ad(p,w))}for(n.push(p);n.length&&n[0].t<i-.6;)n.shift();if(t.length&&(t.push(p),t.length>=400||i-e>.48)){let w=t;if(t=[],n=[],o<.055||r<.2||w.length<5)return;let S=w[0].t,T=w[0].travel;return{id:d,name:f,side:a,frames:w.map(P=>({...P,t:P.t-S,travel:P.travel.map((M,b)=>M-T[b])}))}}}return{sample:h,reset:l}}function ld(n,t,e){let i=[];for(let s=0;s<=120;s++){let r=s/20,o=-4.6+r*1.53,a=ih(n,{x:o,z:0,a:0},_r);i.push({t:r,x:o,z:0,a:0,base:a.base,offsets:a.offsets,pitch:a.pitch,roll:a.roll,travel:[o+4.6,o+4.6],speed:1.53})}return{id:t,name:e,side:1,frames:i}}function hd(n,t){let e=0,i=n.length-1;for(;e+1<i;){let l=e+i>>1;n[l].t<=t?e=l:i=l}let s=n[e],r=n[i],o=Math.min(1,Math.max(0,(t-s.t)/(r.t-s.t||1))),a=(l,h)=>l+(h-l)*o;return{x:a(s.x,r.x),z:a(s.z,r.z),a:s.a+Math.atan2(Math.sin(r.a-s.a),Math.cos(r.a-s.a))*o,base:a(s.base,r.base),offsets:s.offsets.map((l,h)=>l.map((c,u)=>a(c,r.offsets[h][u]))),travel:s.travel.map((l,h)=>a(l,r.travel[h])),pitch:a(s.pitch,r.pitch),roll:a(s.roll,r.roll),speed:a(s.speed,r.speed)}}var Le=32,_n=48,Jn=_n*2,tv=(n,t,e)=>Math.max(t,Math.min(e,n)),ud={city:{seed:7,colors:[186,188,174],line:"#7d877c",stone:[],rocks:0},ridge:{seed:24,amplitude:.91,colors:[224,221,205],line:"#81866d",stone:[10264205,11644053,9540224],rocks:136},dune:{seed:69,amplitude:1.23,colors:[228,216,190],line:"#9e8965",stone:[11837825,12627084,11115910],rocks:48},basalt:{seed:91,amplitude:.61,colors:[216,217,202],line:"#7c8476",stone:[8554366,10658969,9606794],rocks:270}};function fd(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function tc(n,t,e){let i=Math.sin,s=Math.cos;if(n==="city")return _r(t,e);let r=(o,a,l,h)=>{let c=(t-o)**2/(l*l)+(e-a)**2/(h*h);return Math.max(0,1-c)**2};return n==="dune"?3.8*r(12,16,15,9)+2.4*r(-19,-19,11,14)+.94*i(t*.3+e*.12+.68*i(e*.16))+.31*i(t*.57+e*.24+.85*i(e*.15))+.32*s(e*.17):n==="basalt"?3.2*r(-17,15,12,13)+2*r(22,-18,12,10)+.44*i(t*.31+e*.1)*s(e*.27)+.29*i(t*.53-e*.28)+.12*s(t*.81+e*.39)+.43*i(e*.095):4.3*r(-14,-18,14,12)+2.8*r(18,18,14,10)+.93*i(t*.19+.85*i(e*.17))+.6*s(e*.22-t*.13)+.26*i(t*.41+e*.18)+.12*s(e*.59+t*.14)}function ev(n,t){n.save(),n.scale(t,t),n.translate(_n,_n);let e=(i,s,r,o,a)=>{n.fillStyle=a,n.fillRect(i,s,r,o)};for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16)e(i+3.1,s+3.1,9.8,9.8,"#b9baa9"),e(i+3.32,s+3.32,9.36,9.36,"#d9d6c4"),e(i+4.25,s+4.25,7.5,7.5,"#c0c3ac");for(let i=-48;i<=48;i+=16)e(i-3.1,-48,6.2,96,"#969e96"),e(-48,i-3.1,96,6.2,"#969e96");for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16){for(let r of[5.3,8.5])e(i+r,s-.055,1.55,.11,"#e6dbab"),e(i-.055,s+r,.11,1.55,"#e6dbab");for(let r=0;r<6;r++)for(let o of[-1,1])e(i+o*3.65-.36,s-2.36+r*.87,.72,.3,"#eee8d3"),e(i-2.36+r*.87,s+o*3.65-.36,.3,.72,"#eee8d3")}e(We.x-We.rx,We.z-We.rz,2*We.rx,2*We.rz,"#b7a890");for(let i=0;i<5;i++)e(-1.1+i*.5,.3,.075,1.66,"#877b69");for(let i of[-3.4,3.1])e(i,.33,.23,1.64,"#ead9ab");e(3.15,3.15,9.7,9.7,"#ccc5ac"),n.restore()}function nv(n){let t=ud[n],e=fd(t.seed),i=240,s=1536,r=document.createElement("canvas");r.width=r.height=s;let o=document.createElement("canvas");o.width=o.height=i+1;let a=o.getContext("2d"),l=a.createImageData(i+1,i+1),h=new Float32Array((i+1)*(i+1));for(let y=0;y<=i;y++)for(let _=0;_<=i;_++){let v=_/i*Jn-_n,w=y/i*Jn-_n,S=tc(n,v,w),T=y*(i+1)+_;h[T]=S;let P=S*3+(S-tc(n,v-.4,w-.35))*12+(e()-.5)*2;for(let M=0;M<3;M++)l.data[T*4+M]=t.colors[M]+P;l.data[T*4+3]=255}a.putImageData(l,0,0);let c=r.getContext("2d");c.drawImage(o,0,0,s,s);let u=o;n==="city"&&(ev(c,s/Jn),u=document.createElement("canvas"),u.width=u.height=s,u.getContext("2d").drawImage(r,0,0));let d=[[],[]],f=s/Jn;c.strokeStyle="rgba(90,101,79,.14)",c.lineWidth=.85,c.beginPath();for(let y=0;y<=s;y+=2*f)c.moveTo(y,0),c.lineTo(y,s),c.moveTo(0,y),c.lineTo(s,y);c.stroke(),c.strokeStyle="rgba(83,90,73,.29)",c.lineWidth=1,c.beginPath();for(let y=4;y<Jn;y+=8)for(let _=4;_<Jn;_+=8){let v=y*f,w=_*f;c.moveTo(v-3,w),c.lineTo(v+3,w),c.moveTo(v,w-3),c.lineTo(v,w+3)}c.stroke();for(let y=0;y<16500;y++){let _=e()*s,v=e()*s,w=e()*1.25+.2;c.fillStyle=e()>.5?"#5f67501f":"#fffbe239",c.fillRect(_,v,w,w*.6)}let m=document.createElement("canvas");m.width=m.height=s,m.getContext("2d").drawImage(r,0,0);let x=s/i,g=new Map,p=n==="basalt"?.085:.13;for(let y=0;y<i&&n!=="city";y++)for(let _=0;_<i;_++){let v=y*(i+1)+_,w=[h[v],h[v+1],h[v+i+2],h[v+i+1]],S=[_,_+1,_+1,_],T=[y,y,y+1,y+1],P=Math.ceil(Math.min(...w)/p),M=Math.floor(Math.max(...w)/p);for(let b=P;b<=M;b++){let D=b*p,F=[];for(let E=0;E<4;E++){let N=(E+1)%4;if(w[E]<D==w[N]<D)continue;let W=(D-w[E])/(w[N]-w[E]);F.push([(S[E]+W*(S[N]-S[E]))*x,(T[E]+W*(T[N]-T[E]))*x])}g.has(b)||g.set(b,new Path2D);let $=g.get(b);for(let E=1;E<F.length;E+=2){$.moveTo(...F[E-1]),$.lineTo(...F[E]);for(let N of[F[E-1],F[E]]){let W=N[0]/f-_n,J=N[1]/f-_n;d[b%4===0?1:0].push(W,tc(n,W,J)+.022,J)}}}}c.strokeStyle=t.line;for(let[y,_]of g)c.globalAlpha=y%4===0?.65:.4,c.lineWidth=y%4===0?1.65:.88,c.stroke(_);return c.globalAlpha=1,{chart:r,plain:m,surface:u,vectorLines:d}}function iv(n){let t=new Fn(n);return t.colorSpace=ge,t.anisotropy=4,t}function sh(n){let t=ud[n],e=fd(t.seed+18),i=(_,v)=>tc(n,_,v),s=new wt,r=nv(n),o=new fn(Jn,Jn,192,192);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=o.attributes.uv;for(let _=0;_<a.count;_++){let v=a.getX(_),w=a.getZ(_);a.setY(_,i(v,w)),l.setXY(_,(v+_n)/Jn,1-(w+_n)/Jn)}o.computeVertexNormals();let h=[iv(r.surface)],c=new Rt(o,new Ie({map:h[0],roughness:1}));c.receiveShadow=!0,s.add(c);let u=new wt;s.add(u);for(let _=0;_<2;_++){let v=new ne;v.setAttribute("position",new zt(r.vectorLines[_],3)),u.add(new hi(v,new zn({color:_?9077866:10788224,transparent:!0,opacity:_?.66:.4,depthWrite:!1})))}let d=[];for(let _=-_n;_<=_n&&n!=="city";_+=4)for(let v=-_n;v<_n;v+=.5)d.push(_,i(_,v)+.016,v,_,i(_,v+.5)+.016,v+.5,v,i(v,_)+.016,_,v+.5,i(v+.5,_)+.016,_);let f=new ne;f.setAttribute("position",new zt(d,3)),s.add(new hi(f,new zn({color:9213052,transparent:!0,opacity:.19,depthWrite:!1})));let m=[],x=new he,g=new fr(1,0),p=new us(g,new Ie({color:16777215,roughness:1,flatShading:!0}),t.rocks*4),y=0;for(let _=0;_<t.rocks;_++){let v=(e()-.5)*78,w=(e()-.5)*78;for(let S=0;S<4;S++){let T=v+(e()-.5)*2.7,P=w+(e()-.5)*2.7;if(Math.hypot(T,P)<4.3)continue;let M=(S===0?.28+e()*.4:.07+e()*.19)*(n==="dune"?.75:1);x.position.set(T,i(T,P)+M*.14,P),x.rotation.set(e()*.45,e()*6,e()*.35),x.scale.set(M*(1.1+e()*.7),M*(.5+e()*.45),M*.86),x.updateMatrix(),p.setMatrixAt(y,x.matrix),p.setColorAt(y,new Ut(t.stone[Math.floor(e()*3)])),y++,M>.5&&m.push({x:T,z:P,r:M*1.4})}}return p.count=y,p.castShadow=!0,p.receiveShadow=!0,s.add(p),{group:s,ground:c,charts:{chart:r.chart,plain:r.plain},stones:m,he:i,extent:_n,span:Jn,setContours(_){u.visible=_},dispose(){s.traverse(_=>{_.geometry?.dispose(),_.material?.dispose()}),h.forEach(_=>_.dispose())}}}function ho(n,t,e){if(!n.hx)return Math.hypot(t-n.x,e-n.z)-n.r;let i=Math.abs(t-n.x)-n.hx,s=Math.abs(e-n.z)-n.hz;return Math.hypot(Math.max(i,0),Math.max(s,0))+Math.min(Math.max(i,s),0)}function sv(n,t,e,i){let s=0,r=1;for(let[o,a]of[["x",n.hx],["z",n.hz]]){let l=e[o]-t[o],h=t[o]-n[o],c=a+i;if(Math.abs(l)<1e-8){if(Math.abs(h)>=c)return!1;continue}let u=(-c-h)/l,d=(c-h)/l;if(s=Math.max(s,Math.min(u,d)),r=Math.min(r,Math.max(u,d)),s>r)return!1}return!0}var yr=2,lo=2*Le/yr+1;function ec(n,t,e,i=!1){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r;for(let a of n){if(a.hx){if(sv(a,t,e,1.85))return!1;continue}let l=a.r+1.5,h=t.x-a.x,c=t.z-a.z,u=o?tv(-(h*s+c*r)/o,0,1):0;if(!(i&&u===0&&o&&(e.x-a.x)**2+(e.z-a.z)**2>h*h+c*c)&&(h+u*s)**2+(c+u*r)**2<l*l)return!1}return!0}function rh(n,t){let e=Array.from({length:lo*lo},(i,s)=>{let r=s%lo*yr-Le,o=Math.floor(s/lo)*yr-Le,a={x:r,z:o,id:s,height:n.he(r,o),neighbors:[]};return a.open=ec(t,a,a),a.rough=n.stones.some(l=>Math.hypot(l.x-r,l.z-o)<l.r+1.3),a});for(let i of e)if(i.open)for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){if(!s&&!r||Math.abs(i.x+s*yr)>Le||Math.abs(i.z+r*yr)>Le)continue;let o=e[i.id+r*lo+s];if(!o.open||!ec(t,i,o))continue;let a=Math.hypot(s,r)*yr,l=(o.height-i.height)/a;i.neighbors.push({id:o.id,cost:a*(1+l*l*5)+(o.rough?13:0)})}return{cells:e,obstacles:t}}function oh(n,t,e){let{cells:i,obstacles:s}=n;function r(p,y){let _=null,v=1/0;for(let w of i){let S=(w.x-p.x)**2+(w.z-p.z)**2;S>=v||!w.open||y&&!ec(s,p,w,!0)||(_=w,v=S)}return _}let o=r(t,!0),a=ec(s,e,e),l=r(e,a),h={x:t.x,z:t.z};if(!o||!l)return[h];let c=new Set([o.id]),u=new Int16Array(i.length).fill(-1),d=new Float64Array(i.length).fill(1/0);d[o.id]=0;let f=p=>Math.hypot(i[p].x-l.x,i[p].z-l.z),m=o;for(;c.size;){let p=-1,y=1/0;for(let v of c){let w=d[v]+f(v);w<y&&(p=v,y=w)}let _=i[p];if(c.delete(p),f(p)<f(m.id)&&(m=_),p===l.id)break;for(let v of _.neighbors){let w=d[p]+v.cost;w>=d[v.id]||(d[v.id]=w,u[v.id]=p,c.add(v.id))}}let x=[];for(let p=m.id;p!==-1;p=u[p])x.push({x:i[p].x,z:i[p].z});let g=[h,...x.reverse()];return m===l&&a&&g.push(e),g.filter((p,y,_)=>!y||Math.hypot(p.x-_[y-1].x,p.z-_[y-1].z)>.001)}function dd(n,t,e,i,s,r,o,a){let l=n.clientWidth,h=n.clientHeight;if(!l||!h)return;let c=Math.min(devicePixelRatio||1,2),u=Math.round(l*c),d=Math.round(h*c);(n.width!==u||n.height!==d)&&(n.width=u,n.height=d);let f=n.getContext("2d");f.setTransform(c,0,0,c,0,0),f.clearRect(0,0,l,h);let m=h/t,x=p=>l*.5+p*m,g=p=>h*.5+p*m;if(f.strokeStyle="#56695488",f.lineWidth=1,f.setLineDash([4,5]),f.strokeRect(x(-Le),g(-Le),2*Le*m,2*Le*m),o){f.beginPath(),f.moveTo(x(e.x),g(e.z));for(let p=r;p<s.length;p++)f.lineTo(x(s[p].x),g(s[p].z));f.lineWidth=2.4,f.strokeStyle="#a44a26",f.stroke(),f.setLineDash([]),f.save(),f.translate(x(i.x),g(i.z)),f.rotate(Math.PI/4),f.fillStyle="#b2502a",f.fillRect(-4,-4,8,8),f.strokeStyle="#fff5db",f.lineWidth=1.4,f.strokeRect(-4,-4,8,8),f.restore()}f.setLineDash([]),a&&(f.beginPath(),f.arc(x(a.x),g(a.z),7,0,Math.PI*2),f.strokeStyle="#218a80",f.lineWidth=2,f.stroke()),f.save(),f.translate(x(e.x),g(e.z)),f.rotate(e.a),f.beginPath(),f.arc(0,0,9,0,Math.PI*2),f.fillStyle="#265440",f.fill(),f.lineWidth=1.8,f.strokeStyle="#fff8e9",f.stroke(),f.beginPath(),f.moveTo(6,0),f.lineTo(-4,4),f.lineTo(-2,0),f.lineTo(-4,-4),f.closePath(),f.fillStyle="#fff8e9",f.fill(),f.restore()}var gs=[{id:"atlas",title:["ATLAS","T-07"],name:"ATLAS T-07",origin:"\u5730\u5F62\u7814\u7A76\u6240",era:"\u539F\u521B",subtitle:"\u5168\u5730\u5F62\u52D8\u6D4B\u5766\u514B",story:"T-07 \u662F\u8BD5\u9A8C\u573A\u7684\u539F\u521B\u52D8\u6D4B\u8F66\u3002\u8F66\u8EAB\u4E24\u4FA7\u7684\u6A59\u8272\u8BC6\u522B\u6761\u3001\u70AE\u5854\u4E0A\u7684\u5168\u666F\u89C2\u6D4B\u4EEA\u548C\u5916\u9732\u7684\u72EC\u7ACB\u60AC\u6302\uFF0C\u90FD\u662F\u8FD9\u8F86\u8F66\u7684\u8FA8\u8BC6\u70B9\u3002"},{id:"ft",title:["Renault","FT"],name:"\u96F7\u8BFA FT",origin:"\u6CD5\u56FD",era:"\u4E00\u6218",subtitle:"\u96F7\u8BFA FT \u8F7B\u578B\u5766\u514B",story:"1917 \u5E74\uFF0C\u6CD5\u56FD\u96F7\u8BFA\u7814\u5236\u51FA FT\u3002\u9A7E\u9A76\u5458\u5728\u524D\uFF0C\u53D1\u52A8\u673A\u5728\u540E\uFF0C\u4E2D\u95F4\u662F\u4E00\u5EA7\u53EF\u65CB\u8F6C\u7684\u5355\u4EBA\u70AE\u5854\u3002\u7ED5\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u9AD8\u9AD8\u7FD8\u8D77\u7684\u5C65\u5E26\u524D\u7AEF\u548C\u8F66\u5C3E\u4F38\u51FA\u7684\u77ED\u67B6\u3002",source:["\u6FB3\u5927\u5229\u4E9A\u6218\u4E89\u7EAA\u5FF5\u9986","https://www.awm.gov.au/collection/C954821"]},{id:"sherman",title:["M4","Sherman"],name:"M4 \u8C22\u5C14\u66FC",origin:"\u7F8E\u56FD",era:"\u4E8C\u6218",subtitle:"M4 \u8C22\u5C14\u66FC\u4E2D\u578B\u5766\u514B",story:"\u7F8E\u56FD M4 \u4E8E 1942 \u5E74\u6295\u5165\u751F\u4EA7\u3002\u6E38\u620F\u6A21\u578B\u9009\u53D6\u710A\u63A5\u8F66\u4F53\u7684\u5916\u5F62\uFF0C\u8F66\u8EAB\u9AD8\uFF0C\u70AE\u5854\u8F6E\u5ED3\u5706\u6DA6\u3002\u5207\u5230\u4FA7\u89C6\uFF0C\u516D\u4E2A\u8D1F\u91CD\u8F6E\u5206\u6210\u4E09\u5BF9\uFF0C\u4E00\u773C\u5C31\u80FD\u8BA4\u51FA\u6765\u3002",source:["\u82F1\u56FD\u5766\u514B\u535A\u7269\u9986","https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman"]},{id:"type59",title:["Type","59"],name:"59 \u5F0F",origin:"\u4E2D\u56FD",era:"1950 \u5E74\u4EE3",subtitle:"59 \u5F0F\u4E2D\u578B\u5766\u514B",story:"1959 \u5E74\uFF0C\u56FD\u4EA7 59 \u5F0F\u5766\u514B\u9996\u6B21\u53C2\u52A0\u56FD\u5E86\u9605\u5175\u3002\u4F4E\u77EE\u7684\u5706\u5F62\u94F8\u9020\u70AE\u5854\u662F\u5B83\u7684\u5916\u89C2\u6807\u5FD7\u3002\u6A21\u578B\u4FDD\u7559\u4E86\u4E94\u4E2A\u5927\u8D1F\u91CD\u8F6E\uFF0C\u4EE5\u53CA\u8F66\u5C3E\u6A2A\u7F6E\u7684\u5706\u7B52\u5F62\u6CB9\u6876\u3002",source:["\u56FD\u9632\u90E8 \xB7 \u9605\u5175\u5F71\u50CF\u6863\u6848","https://www.mod.gov.cn/gfbw/tp_214132/jskj/4827567_3.html"]},{id:"abrams",title:["M1","Abrams"],name:"M1 \u827E\u5E03\u62C9\u59C6\u65AF",origin:"\u7F8E\u56FD",era:"1980 \u5E74\u4EE3",subtitle:"M1 \u827E\u5E03\u62C9\u59C6\u65AF\u4E3B\u6218\u5766\u514B",story:"\u7F8E\u56FD\u9646\u519B\u4ECE 1980 \u5E74\u5F00\u59CB\u63A5\u6536 M1\u3002\u5B83\u7684\u526A\u5F71\u7531\u5BBD\u9614\u7684\u6954\u5F62\u70AE\u5854\u548C\u4F4E\u5E73\u8F66\u4F53\u6784\u6210\u3002\u6A21\u578B\u7528\u4E86\u6C99\u8272\u6D82\u88C5\uFF0C\u4ECE\u4E0A\u65B9\u8FD8\u80FD\u770B\u5230\u70AE\u5854\u540E\u90E8\u7684\u50A8\u7269\u67B6\u3002",source:["\u7F8E\u56FD\u56FD\u9632\u90E8 \xB7 M1 \u9879\u76EE\u8BB0\u5F55\uFF08PDF\uFF09","https://media.defense.gov/1992/Jun/16/2001714609/-1/-1/1/92-104.pdf#page=9"]}];function pd(n,t,e,i){let s=c=>document.getElementById(c),r=s("garage"),o=s("garage-list"),a=gs[0],l=a;function h(c){l=c;for(let d of o.children)d.setAttribute("aria-pressed",String(d.dataset.model===c.id));s("garage-art").src="./vehicles/"+c.id+".webp",s("garage-art").alt=c.name+" \u6E38\u620F\u6A21\u578B",s("garage-era").textContent=c.origin+" / "+c.era,s("garage-name").textContent=c.name,s("garage-story").textContent=c.story,s("garage-drive").textContent=c===a?"\u8FD4\u56DE\u9A7E\u9A76":"\u9A7E\u9A76\u8FD9\u8F86\u8F66",s("garage-drive").disabled=i()&&c!==a,s("garage-drive").disabled&&(s("garage-drive").textContent="\u7ED3\u675F\u672C\u6B21\u8DEF\u7EBF\u540E\u53EF\u6362\u8F66");let u=s("garage-source");u.hidden=!c.source,c.source?(u.textContent=c.source[0]+" \u2197",u.href=c.source[1]):u.removeAttribute("href")}for(let c of gs){let u=document.createElement("button"),d=document.createElement("b"),f=document.createElement("small");u.type="button",u.dataset.model=c.id,d.textContent=c.name,f.textContent=c.origin+" \xB7 "+c.era,u.append(d,f),o.append(u),u.onclick=()=>h(c)}return s("open-garage").onclick=()=>{h(a),r.showModal(),o.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})},s("garage-compare").onclick=()=>{r.close(),e(l.id)},s("close-garage").onclick=()=>r.close(),s("garage-drive").onclick=()=>{a!==l&&(n(l.id),a=l,s("model-title").firstElementChild.textContent=a.title[0],s("model-title").lastElementChild.textContent=a.title[1],s("model-subtitle").textContent=a.subtitle,s("visor-model").textContent=a.title.join(" ")),r.close()},r.addEventListener("close",t),r}var uo=new L;function Bn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;uo.copy(t),uo[i]=0,uo.normalize();let h=.5*o/(o+a),c=1-uo.angleTo(n)/l;return Math.sign(uo[e])===1?c*h:a/(o+a)+h+h*(1-c)}var vr=class extends Ve{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=c.length/6,m=new L,x=.5/s;for(let g=0,p=0;g<c.length;g+=3,p+=2)switch(a.fromArray(c,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[g+0]=h.x*Math.sign(a.x)+l.x*r,c[g+1]=h.y*Math.sign(a.y)+l.y*r,c[g+2]=h.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Bn(m,l,"z","y",r,i),d[p+1]=1-Bn(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[p+0]=1-Bn(m,l,"z","y",r,i),d[p+1]=1-Bn(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[p+0]=1-Bn(m,l,"x","z",r,t),d[p+1]=Bn(m,l,"z","x",r,i);break;case 3:m.set(0,-1,0),d[p+0]=1-Bn(m,l,"x","z",r,t),d[p+1]=1-Bn(m,l,"z","x",r,i);break;case 4:m.set(0,0,1),d[p+0]=1-Bn(m,l,"x","y",r,t),d[p+1]=1-Bn(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[p+0]=Bn(m,l,"x","y",r,t),d[p+1]=1-Bn(m,l,"y","x",r,e);break}}};function xs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ne,h=0;for(let c=0;c<n.length;++c){let u=n[c],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+c);c+=n[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=md(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[c].length;++x)f.push(o[c][x][d]);let m=md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function md(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new t(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Me(o,e,i);return s!==void 0&&(l.gpuType=s),l}function rv(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256),i=137,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);for(let o=0;o<e.data.length;o+=4){let a=230+s()*25;e.data.set([a,a,a-2,255],o)}t.putImageData(e,0,0);for(let o=0;o<350;o++){let a=s()*256,l=s()*256;t.fillStyle=o%4?"#685f4930":"#f8f0d76a",t.fillRect(a,l,.6+s()*4,.5+s())}let r=new Fn(n);return r.wrapS=r.wrapT=Yr,r.colorSpace=ge,r.anisotropy=4,r}var ov=rv(),gd=!1;function mo(n){let t=new Map,e=[];for(let i of[...n.children]){if(i.isGroup){mo(i);continue}if(!i.isMesh||i.isInstancedMesh||i.userData.articulated||i.material.map)continue;i.updateMatrix();for(let c of i.children)c.isLineSegments&&e.push(c.geometry.clone().applyMatrix4(i.matrix));let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix);let r=s.attributes.position,o=s.attributes.normal,a=new Float32Array(r.count*2);for(let c=0;c<r.count;c++){let u=Math.abs(o.getX(c)),d=Math.abs(o.getY(c)),f=Math.abs(o.getZ(c));a[c*2]=(u>d&&u>f?r.getZ(c):r.getX(c))*1.2,a[c*2+1]=(d>f&&d>u?r.getZ(c):r.getY(c))*1.2}s.setAttribute("uv",new Me(a,2));let l=new Float32Array(s.attributes.position.count*3);for(let c=0;c<l.length;c+=3)i.material.color.toArray(l,c);s.setAttribute("color",new Me(l,3));let h=i.material.side;t.has(h)||t.set(h,[]),t.get(h).push(s),n.remove(i)}for(let[i,s]of t){let r=new Rt(xs(s),new Ie({vertexColors:!0,side:i,map:ov,roughness:.72,metalness:.14}));r.castShadow=r.receiveShadow=!0,n.add(r),s.forEach(o=>o.dispose())}e.length&&(n.add(new hi(xs(e),new zn({color:3423282,transparent:!0,opacity:.49}))),e.forEach(i=>i.dispose()))}var Xe=3423282,_s=8488806,Ri=11974816;var Ne=5134919,ah=3291446,_e=6712925,fo=13857851,ui=14802375,ch=new Map,lh=new Map;function uh(n){return ch.has(n)||ch.set(n,new Ie({color:n,roughness:.86,metalness:.08})),ch.get(n)}function sc(n,t){return lh.has(n)||lh.set(n,t()),lh.get(n)}function Mr(n,t,e,i=0,s=0,r=0,o=!1){let a=new Rt(t,uh(e));if(a.position.set(i,s,r),a.castShadow=!0,a.receiveShadow=!0,n.add(a),o){let l=new hi(sc("edge"+t.uuid,()=>new Ga(t,25)),new zn({color:Xe,transparent:!0,opacity:.49}));a.add(l)}return a}function vt(n,t,e,i,s,r,o,a,l=!1){return Mr(n,sc([s,r,o].join("/"),()=>!gd&&Math.min(s,r,o)>.035?new vr(s,r,o,1,Math.min(.043,s*.12,r*.14,o*.12)):new Ve(s,r,o)),a,t,e,i,l)}function Mt(n,t,e,i,s,r,o,a,l="y",h=16){let c=Mr(n,sc([s,r,o,h].join(":"),()=>new sn(s,r,o,h)),a,t,e,i);return l==="x"&&(c.rotation.z=-Math.PI/2),l==="z"&&(c.rotation.x=Math.PI/2),c}function fi(n,t,e,i,s){let r=new L(...t),o=new L(...e),a=o.clone().sub(r),l=Mt(n,0,0,0,i,i,a.length(),s,"y",8);return l.position.copy(r).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),l}function $n(n,t,e){n.userData.plateProfile??=t;let i=t[0].length,s=[],r=[];for(let h of t)for(let c of h)s.push(...c);for(let h=0;h<t.length-1;h++)for(let c=0;c<i;c++){let u=(c+1)%i,d=h*i+c,f=h*i+u;r.push(d,f,f+i,d,f+i,d+i)}for(let h=1;h<i-1;h++){r.push(0,h+1,h);let c=(t.length-1)*i;r.push(c,c+h,c+h+1)}let o=new ne;o.setAttribute("position",new zt(s,3)),o.setIndex(r);let a=o.toNonIndexed();a.computeVertexNormals();let l=Mr(n,a,e,0,0,0,!0);return l.material=uh(e).clone(),l.material.side=le,l}function Ae(n,t,e,i,s){return[[n-s,i,-e],[t+s,i,-e],[t,i,-e+s],[t,i,e-s],[t+s,i,e],[n-s,i,e],[n,i,e-s],[n,i,-e+s]]}function hh(n,t,e,i,s,r,o){let a=document.createElement("canvas");a.width=384,a.height=112;let l=a.getContext("2d");l.fillStyle="#e8e7cf",l.font="bold 78px monospace",l.fillText(t,4,83);let h=new Fn(a);h.colorSpace=ge;let c=new Rt(new fn(r,r*112/384),new xe({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return c.position.set(e,i,s),o<0&&(c.rotation.y=Math.PI),n.add(c),c}function ys(n,t,e){for(let i=1;i<t.length;i++)fi(n,t[i-1],t[i],.023,e)}function po(n,t,e,i){let s=new io(t.map(r=>new L(...r)));return Mr(n,new Xa(s,Math.max(8,t.length*3),e,6,!1),i)}function En(n,t,e,i,s,r,o,a="z"){let l=Mr(n,sc(["hoop",s,r].join("/"),()=>new Yi(s,r,6,32)),o,t,e,i);return a==="x"&&(l.rotation.y=Math.PI/2),a==="y"&&(l.rotation.x=Math.PI/2),l}function nc(n,t,e={}){let i=e.offset??1.22,s=t*i,r=new wt;n.add(r),r.position.z=s;let o=[],a=e.wheels??[-1.91,-1.15,-.39,.39,1.15,1.91],l=[],h=e.radius??.43,c=h+.08,u=e.frontLift??0;r.scale.set(e.length??1,1,e.width??1);function d(b,D,F,$=!1){let E=new wt;E.position.set(b,D,0),r.add(E),Mt(E,0,0,0,F,F,.35,ah,"z",24),Mt(E,0,0,t*.19,F*.85,F*.85,.06,Ne,"z",20),Mt(E,0,0,t*.23,F*.66,F*.66,.055,e.paint??_s,"z",20),Mt(E,0,0,t*.272,F*.29,F*.34,.07,_e,"z",12);for(let N=0;N<($?9:6);N++){let W=N*2*Math.PI/($?9:6);Mt(E,Math.cos(W)*F*.51,Math.sin(W)*F*.51,t*.268,$?.058:.029,$?.058:.029,.014,$?ah:ui,"z",6)}En(E,0,0,t*.236,F*.78,.013,10658698),En(E,0,0,t*.281,F*.31,.016,Xe),Mt(E,0,0,t*.302,F*.16,F*.22,.051,9344125,"z",8);for(let N=0;N<($?14:6);N++){let W=2*Math.PI*N/($?14:6);if($){let J=vt(E,F*.95*Math.cos(W),F*.95*Math.sin(W),0,F*.22,F*.22,.29,_e);J.rotation.z=W}else{let J=F*.46,k=vt(E,J*Math.cos(W),J*Math.sin(W),t*.255,F*.31,.035,.035,10264967);k.rotation.z=W;let U=W+.51;Mt(E,F*.46*Math.cos(U),F*.46*Math.sin(U),t*.263,.043,.043,.014,Ne,"z",10)}}return mo(E),E}function f(b,D){return D.map((F,$)=>{let E=$?b.clone():b;return E.position.x=F,$&&r.add(E),E})}o.push(...f(d(a[0],c,h),a));let m=f(d(-2.52,.84,.37,!0),[-2.52,2.52]);m[1].position.y+=u;for(let b=0;b<a.length;b++)l.push(fi(r,[a[b]-.27,.96,-t*.04],[a[b],c,-t*.04],.075,_e));l.forEach(b=>b.userData.articulated=!0);let x=80,g=new us(new Ve(.152,.12,.52),uh(ah),x),p=new wt;vt(p,0,-.04,0,.118,.06,.34,3751224);for(let b of[-1,1]){let D=vt(p,0,-.06,b*.165,.038,.043,.19,9539966);D.rotation.y=b*.27,Mt(p,.042,.013,b*.25,.043,.043,.046,7830896,"z",8),Mt(p,.042,.013,b*.279,.021,.021,.014,11184018,"z",6)}mo(p);let y=p.children.find(b=>b.isMesh),_=new us(y.geometry,y.material,x);_.userData.fineTrackDetails=!0,vt(r,-.05,1.075,0,4.75,.1,.23,Xe);for(let b of[-1.45,-.48,.48,1.45])Mt(r,b,.99,t*.04,.13,.13,.27,_e,"z",18);g.castShadow=!0,g.receiveShadow=!0,r.add(g,_);let v=new he,w=0;function S(b,D,F){let{links:$,pads:E,wheels:N,suspension:W,sprockets:J}=F,k=[];function U(C,V){k.push(new mt(C,V))}U(-2.52-.39,.84),U(-2.8,.52),U(a[0],.09+D[0]);for(let C=1;C<a.length;C++)U(a[C],.09+D[C]);U(2.8,.52+u),U(2.91,.84+u),U(2.86,1.06+u),U(2.69,1.2+u),U(2.49,1.24+u),U(1.2,1.18),U(0,1.16),U(-1.2,1.18),U(-2.52,1.24),U(-2.75,1.15),U(-2.88,1.02),k.push(k[0]);let z=[0];for(let C=1;C<k.length;C++)z.push(z[C-1]+k[C].distanceTo(k[C-1]));let O=z.at(-1),B=(-b%O+O)%O;for(let C=0;C<x;C++){let V=(B+C*O/x)%O,Y=1;for(;z[Y]<V;)Y++;let j=k[Y-1],q=k[Y],Q=(V-z[Y-1])/(z[Y]-z[Y-1]),X=Math.atan2(q.y-j.y,q.x-j.x),it=j.x+(q.x-j.x)*Q,st=j.y+(q.y-j.y)*Q;v.position.set(it,st,0),v.rotation.set(0,0,X),v.updateMatrix(),$.setMatrixAt(C,v.matrix),v.position.set(it+Math.sin(X)*.05,st-Math.cos(X)*.05,0),v.updateMatrix(),E.setMatrixAt(C,v.matrix)}$.instanceMatrix.needsUpdate=E.instanceMatrix.needsUpdate=!0,N.forEach((C,V)=>{C.position.y=c+D[V],C.rotation.z=-b/h,W[V].position.y=(.96+c+D[V])/2}),J.forEach(C=>C.rotation.z=-b/.37)}let T={links:g,pads:_,wheels:o,suspension:l,sprockets:m};function P(b,D,F){w+=b*D,S(w,F,T)}function M(b){let D=$=>b.children[r.children.indexOf($)],F={links:D(g),pads:D(_),wheels:o.map(D),suspension:l.map(D),sprockets:m.map(D)};return($,E)=>S($,E,F)}return{group:r,xs:a.map(b=>b*r.scale.x),side:t,offset:i,update:P,bindCopy:M,get travel(){return w}}}function br(n=!1,t="atlas"){if(gd=n,t!=="atlas")return dv(t);let e=new wt,i=[nc(e,-1),nc(e,1)];$n(e,[Ae(2.62,-2.38,.91,.64,.27),Ae(2.91,-2.67,1.12,1.28,.19),Ae(2.25,-2.49,1.06,1.68,.24)],_s);for(let m of[-1,1]){vt(e,-.06,1.35,m*1.24,5.3,.13,.58,Ne,!0);for(let[x,g]of[-1.92,-1.17,-.42,.33,1.08,1.83].entries()){vt(e,g,1.46,m*1.27,.71,.11,.51,x%3===1?Ri:_s,!0),vt(e,g,1.3,m*1.52,.71,.25,.08,x<2?Ne:_s,!0);for(let p of[-.24,.24])Mt(e,g+p,1.36,m*1.57,.024,.024,.021,ui,"z",6)}for(let x of[2.55,-2.44]){let g=vt(e,x,1.16,m*1.24,.37,.1,.56,Ne,!0);g.rotation.z=x>0?-.3:.3}for(let x of[1.68,-2.11])vt(e,x,1.68,m*.88,.21,.16,.17,Ne),vt(e,x+.11,1.69,m*.88,.018,.105,.125,ui);for(let x of[-1.83,-1.4])vt(e,x,1.74,m*1.16,.37,.38,.44,Ri,!0),vt(e,x,1.95,m*1.16,.41,.06,.48,Ne,!0),vt(e,x,1.74,m*1.4,.06,.24,.025,_e)}for(let m of[-1,1]){for(let[x,g]of[-1.89,-1.16,-.42,.33,1.08,1.84].entries()){vt(e,g,1.528,m*1.26,.59,.022,.36,x%2?8620402:10133378);for(let p of[1.14,1.37])Mt(e,g-.23,1.546,m*p,.027,.027,.024,_e,"y",6);for(let p of[-.17,.17])vt(e,g+p,1.42,m*1.565,.09,.1,.035,_e),Mt(e,g+p,1.46,m*1.585,.028,.028,.1,Ri,"x",8)}En(e,2.67,1.3,m*.76,.107,.034,5593676,"x"),po(e,[[2.45,1.54,m*.7],[2.14,1.7,m*.69],[1.71,1.73,m*.8],[1.48,1.73,m*.87]],.024,6054225),Mt(e,2.14,1.72,m*.9,.13,.14,.18,Xe,"x",20),Mt(e,2.241,1.72,m*.9,.096,.102,.035,14863500,"x",20),En(e,2.26,1.72,m*.9,.106,.015,_e,"x"),po(e,[[2.17,1.62,m*1.03],[2.22,1.86,m*1.02],[2.22,1.91,m*.88],[2.22,1.84,m*.78],[2.16,1.64,m*.78]],.018,Ne),po(e,[[-2.37,1.57,m*1.47],[-1.84,1.59,m*1.53],[-.94,1.62,m*1.51],[.12,1.63,m*1.49],[.83,1.6,m*1.48]],.034,5791570);for(let x of[-1.73,-.72,.42])vt(e,x,1.61,m*1.51,.062,.095,.086,11118479);for(let x of[2.19,2.37,2.55])Mt(e,x,1.61-(x-2.19)*.62,m*.96,.035,.035,.032,11645597,"y",6)}for(let m of[-1,1]){let x=vt(e,2.43,1.57,m*.6,.92,.054,.35,9607034,!0);x.rotation.z=-.53;let g=vt(e,2.45,1.597,m*.59,.72,.017,.082,14273968);g.rotation.z=-.53;for(let y of[2.22,2.56]){let _=vt(e,y,1.64-(y-2.22)*.55,m*.67,.1,.037,.12,_e);_.rotation.z=-.5}let p=hh(e,"FIELDWORKS",.4,1.32,m*1.57,.68,m);p.position.z+=m*.008}vt(e,1.53,1.76,.64,.4,.2,.32,Ne,!0),vt(e,1.74,1.8,.64,.03,.065,.23,5732217);let s=vt(e,2.2,1.58,0,.76,.052,1.57,9738878,!0);s.rotation.z=-.47,hh(e,"FW  /  07",2.48,1.56,-.07,.83,1).rotation.set(-Math.PI/2+.47,0,-Math.PI/2,"ZXY");for(let m of[-.49,.48]){let x=vt(e,-2.33,1.72,m,.29,.032,.52,Xe);for(let g=0;g<6;g++)vt(e,-2.45+g*.046,1.75,m,.018,.03,.47,Ri)}vt(e,-1.88,1.704,0,1.02,.055,1.32,Xe,!0);for(let m=0;m<12;m++)vt(e,-2.32+m*.079,1.755,0,.033,.047,1.22,_e);Mt(e,1.8,1.735,-.12,.36,.36,.09,Ne),Mt(e,1.8,1.8,-.12,.32,.34,.045,Ri);for(let m of[-1,1])ys(e,[[2.25,1.64,m*.69],[2.43,1.56,m*.58],[2.64,1.44,m*.68]],ui),Mt(e,-2.45,1.62,m*.77,.15,.15,.46,_e,"z",12);let o=new wt;o.position.set(.16,1.7,0),e.add(o),Mt(o,0,.06,0,.91,.9,.17,Xe,"y",32),$n(o,[Ae(1.21,-1.3,.84,.13,.36),Ae(1.27,-1.36,1.01,.31,.29),Ae(.95,-1.18,.78,.93,.29)],_s);let a=new wt;a.position.set(1.04,.54,0),o.add(a),Mt(o,1.08,.54,0,.27,.27,.69,_e,"z",30);let l=new wt;a.add(l),vt(a,.05,0,0,.53,.48,.59,Ne,!0),Mt(l,.43,0,0,.178,.2,.58,Ne,"x",12),Mt(l,1.3,0,0,.103,.155,1.5,Ri,"x",12),Mt(l,2.34,0,0,.079,.104,.82,_s,"x",12);for(let[m,x,g,p]of[[.53,.19,.15,_e],[.66,.185,.065,fo],[1.36,.145,.21,Ne],[2.65,.114,.22,Ne],[2.7,.116,.06,fo],[2.86,.145,.24,_e]])Mt(l,m,0,0,x,x,g,p,"x",12);Mt(l,2.984,0,0,.106,.106,.012,Xe,"x",24),En(l,2.991,0,0,.11,.014,10067596,"x");for(let m of[.34,.41,.48,.75,1.08,1.5,1.59,2.16,2.32])En(l,m,0,0,m<.54?.183:m<1.6?.14:.103,.012,5331274,"x");for(let m of[-1,1])Mt(a,.05,0,m*.31,.17,.17,.042,_s,"z",24),Mt(a,.05,0,m*.34,.073,.073,.04,_e,"z",8);let h=new he;h.position.set(3.03,0,0),l.add(h);let c=new he;c.position.set(-.71,.83,-1.01),o.add(c);let u=new wt;u.position.copy(c.position),o.add(u),vt(u,0,0,0,.41,.19,.04,Xe,!0);let d=new wt;d.position.y=.1,u.add(d),vt(d,0,-.09,-.035,.44,.19,.055,_e,!0);for(let m of[-1,1]){vt(o,-.24,.53,m*.933,1.09,.26,.09,Ne,!0);for(let g of[0,.1]){let p=vt(o,-.68+g,.53,m*.983,.046,.225,.015,fo);p.rotation.z=-.22}vt(o,-.91,.63,m*.9,.4,.25,.15,Ri,!0);for(let g of[-.12,.12])vt(o,-.91+g,.63,m*.982,.029,.24,.027,_e);for(let g of[.53,.69,.85])Mt(o,g,.46,m*.976,.035,.035,.034,ui,"z",6);let x=hh(o,"T-07",-.25,.54,m*.982,.7,m);x.rotation.z=0;for(let g of[-.92,-.65,.44]){let p=m*(.85-(g>.4?.04:0));ys(o,[[g,.67,p],[g,.77,p+m*.1],[g+.19,.77,p+m*.1],[g+.19,.67,p]],_e)}}Mt(o,-.38,.98,-.29,.44,.47,.1,Ne,"y",24),Mt(o,-.38,1.05,-.29,.395,.4,.09,Ri,"y",24);for(let m=0;m<8;m++){let x=m*Math.PI/4;Mt(o,-.38+Math.cos(x)*.34,1.107,-.29+Math.sin(x)*.34,.026,.026,.02,Xe,"y",6)}ys(o,[[-.48,1.1,-.29],[-.48,1.19,-.29],[-.24,1.19,-.29],[-.24,1.1,-.29]],Xe),Mt(o,.34,.99,.32,.23,.26,.12,Ne),vt(o,.36,1.15,.32,.41,.2,.34,Ri,!0),vt(o,.573,1.15,.32,.025,.11,.26,2636343),Mt(o,-.85,1.03,.39,.13,.16,.17,Xe),Mt(o,-.85,1.18,.39,.11,.12,.18,fo),Mt(o,-.85,1.28,.39,.09,.115,.036,ui);for(let[m,x,g]of[[-.97,-.48,1.19],[-1.07,.53,.82]])Mt(o,m,.98,x,.075,.1,.13,Ne),fi(o,[m,1.02,x],[m-.14,1.02+g,x],.012,Xe),fi(o,[m-.134,.98+g,x],[m-.143,1.05+g,x],.019,fo);for(let m of[-1,1]){let x=vt(o,.3,.62,m*.914,.59,.3,.055,10659210,!0);x.rotation.x=-m*.31;for(let p of[.1,.5])Mt(o,p,.64,m*.95,.031,.031,.025,_e,"z",6);let g=vt(o,.3,.62,m*.952,.073,.23,.011,14735286);g.rotation.x=-m*.31}vt(o,-.83,.976,.03,.32,.055,.39,_e,!0);for(let m=0;m<7;m++)vt(o,-.94+m*.036,1.008,.03,.012,.018,.3,Xe);En(o,-.38,1.095,-.29,.387,.016,7962217,"y");for(let m of[-.52,-.28])Mt(o,m,1.092,.091,.043,.043,.15,_e,"x",10);for(let m of[-1,1]){po(o,[[.84,.94,m*.53],[.57,.953,m*.68],[-.38,.956,m*.72],[-.96,.95,m*.62]],.015,10790795);for(let x=0;x<7;x++)Mt(o,-.84+x*.24,.953,m*.66,.026,.026,.025,_e,"y",6);for(let x=0;x<2;x++){let g=.05+x*.32;vt(o,g,.999,m*.58,.21,.13,.12,Ne,!0),vt(o,g+.11,1.018,m*.58,.017,.065,.095,4813425)}}Mt(o,.59,1.16,.32,.087,.1,.06,Xe,"x",20),Mt(o,.624,1.16,.32,.066,.071,.018,4815739,"x",20),Mt(o,.638,1.182,.338,.016,.018,.008,12704201,"x",10);for(let m of[-.42,.29]){Mt(o,-1.37,.73,m,.235,.23,.64,10326385,"z",24);for(let x of[-.21,.18])Mt(o,-1.37,.73,m+x,.246,.244,.059,5461831,"z",24),vt(o,-1.38,.965,m+x,.09,.04,.075,_e);for(let x of[.16,.11,.065])En(o,-1.37,.73,m-.322,x,.011,8156254)}for(let m of[.37,.67])ys(o,[[-1.17,m,-.71],[-1.63,m,-.71],[-1.63,m,.71],[-1.17,m,.71]],_e);for(let m of[-.7,-.24,.24,.7])fi(o,[-1.63,.37,m],[-1.63,.67,m],.018,_e);vt(o,-1.44,.46,0,.27,.29,1.18,Ne,!0);let f=[{node:o,p:new L(.36,1.22,.32),cn:"\u5168\u666F\u89C2\u6D4B\u4EEA",id:"01"},{node:i[0].group,p:new L(-1.14,.61,-.3),cn:"\u72EC\u7ACB\u60AC\u6302\u5C65\u5E26",id:"02"}];return mo(e),{root:e,turret:o,boom:a,slide:l,mouth:h,ejection:c,portLid:d,tracks:i,anchors:f,turretY:1.7,eye:new L(.44,1.2,-.16)}}var av={ft:{paint:7831649,trim:5398093,offset:.77,length:.77,width:.78,radius:.25,frontLift:.64,wheels:[-1.93,-1.45,-.97,-.49,-.01,.47,.95,1.43,1.91],turretX:.26,turretY:1.57,gunX:.5,gunY:.48,barrel:.72,roof:1.02,portZ:.53},sherman:{paint:7435855,trim:5199423,offset:1.08,length:.91,width:.86,radius:.35,wheels:[-1.98,-1.32,-.33,.33,1.32,1.98],turretX:.19,turretY:1.93,gunX:.88,gunY:.61,barrel:1.95,roof:1.04,portZ:.85},type59:{paint:6649420,trim:4807232,offset:1.2,length:1,width:1,radius:.5,wheels:[-1.98,-1.02,-.06,.9,2.06],turretX:.17,turretY:1.5,gunX:1.02,gunY:.44,barrel:3,roof:.9,portZ:.95},abrams:{paint:11706490,trim:8616279,offset:1.32,length:1.1,width:1.1,radius:.36,wheels:[-2.1,-1.4,-.7,0,.7,1.4,2.1],turretX:.1,turretY:1.55,gunX:1.32,gunY:.54,barrel:2.95,roof:.93,portZ:1.06}};function kn(n,t,e,i,s=20){return Array.from({length:s},(r,o)=>{let a=o*2*Math.PI/s;return[n+t*Math.cos(a),i,e*Math.sin(a)]})}function ic(n,t,e,i,s,r){Mt(n,t,e+.045,i,s,s*1.05,.09,r.trim,"y",20),Mt(n,t,e+.105,i,s*.9,s*.92,.042,r.paint,"y",20),ys(n,[[t-.09,e+.12,i],[t-.09,e+.18,i],[t+.09,e+.18,i],[t+.09,e+.12,i]],Xe)}function rc(n,t,e,i,s){vt(n,t,e,0,.78,.045,i,s.trim);for(let r=0;r<8;r++)vt(n,t-.32+r*.09,e+.035,0,.035,.032,i*.9,s.paint)}function xd(n,t,e,i,s,r,o){let a=new fs;for(let h=0;h<10;h++){let c=Math.PI/2+h*Math.PI/5,u=h%2?s*.42:s,d=Math.cos(c)*u,f=Math.sin(c)*u;h?a.lineTo(d,f):a.moveTo(d,f)}a.closePath();let l=Mr(n,new dr(a),o,t,e,i);r<0&&(l.rotation.y=Math.PI)}function cv(n,t,e,i){$n(n,[Ae(1.64,-1.88,.55,.48,.19),Ae(1.76,-1.87,.63,1.07,.14),Ae(.94,-1.52,.56,1.56,.14)],i.paint);for(let s of e){let r=s.group,o=s.side;$n(r,[Ae(2.48,-2.4,.13,.58,.07),Ae(2.48,-2.5,.13,1.04,.07)],i.trim);for(let a=0;a<12;a++)Mt(r,-2.28+a*.39,.93,o*.15,.034,.034,.039,ui,"z",8);for(let a of[-1.65,-.4,.85])fi(r,[a,.97,o*.18],[a+.38,.59,o*.18],.058,i.paint);En(r,2.51,1.47,o*.24,.32,.038,i.paint),fi(n,[-1.44,.65,o*.45],[-2.51,.74,o*.36],.065,i.trim),fi(n,[-2.51,.74,o*.36],[-2.86,1.03,o*.3],.059,i.trim)}vt(n,-2.7,.9,0,.5,.1,.68,i.trim).rotation.z=-.5,$n(t,[kn(0,.61,.55,.01,8),kn(0,.62,.55,.22,8),kn(-.03,.51,.45,.85,8)],i.paint),Mt(t,0,.9,0,.28,.34,.19,i.trim,"y",12),Mt(t,0,1.04,0,.2,.28,.11,i.paint,"y",12);for(let s=0;s<8;s++){let r=s*Math.PI/4;for(let o of[.27,.65])Mt(t,.56*Math.cos(r),o,.5*Math.sin(r),.032,.032,.04,11642502)}vt(n,1.14,1.38,0,.32,.36,.72,i.paint,!0),vt(n,1.315,1.44,0,.035,.065,.42,Xe);for(let s of[-1,1]){let r=s*.54;vt(t,-.01,.48,r,.39,.32,.035,i.trim,!0),vt(t,-.01,.55,r+s*.025,.23,.042,.02,Xe);for(let o of[-.16,.14])for(let a of[.35,.63])Mt(t,o,a,r+s*.029,.021,.021,.018,12628365,"z",8);for(let o of[-1.4,-.92,-.45])vt(n,o,1.34,s*.58,.29,.08,.035,i.trim)}rc(n,-1.1,1.54,.63,i)}function lv(n,t,e,i){$n(n,[Ae(2.17,-2.2,.87,.6,.22),Ae(2.49,-2.31,1.05,1.18,.16),Ae(1.5,-2.08,.84,1.92,.17)],i.paint);for(let s of e){let r=s.group,o=s.side;for(let a of[-1.65,0,1.65]){Mt(r,a,.89,o*.28,.23,.23,.13,i.trim,"z",12),vt(r,a,.94,o*.27,.45,.27,.17,i.paint,!0);for(let l of[-1,1])fi(r,[a,.94,o*.32],[a+.34*l,.47,o*.32],.067,i.paint)}Mt(n,1.57,1.83,o*.66,.24,.32,.19,i.paint),vt(n,1.72,1.93,o*.66,.15,.08,.16,i.trim),Mt(n,2.24,1.42,o*.83,.115,.12,.15,i.trim,"x"),Mt(n,2.325,1.42,o*.83,.093,.093,.025,ui,"x")}$n(t,[kn(-.16,1.11,.89,.04),kn(-.14,1.13,.92,.43),kn(-.18,.95,.78,.85),kn(-.22,.73,.58,1.01)],i.paint);for(let s of[-1,1]){vt(t,-.15,.48,s*.9,.6,.45,.032,i.paint),xd(t,-.15,.49,s*.925,.2,s,15328461);for(let o of[-.78,.27])En(t,o,.82,s*.62,.065,.018,i.trim);En(n,2.06,1.6,s*.84,.13,.023,i.trim,"x");let r=vt(n,-1.58,1.43,s*1.02,.71,.29,.22,8484954,!0);r.rotation.z=.04;for(let o of[-1.8,-1.36])vt(n,o,1.44,s*1.14,.043,.28,.025,i.trim)}vt(t,-1.06,.47,0,.52,.48,.98,i.paint,!0),Mt(t,.9,.59,0,.33,.33,.82,i.trim,"z",20),ic(t,-.27,1.01,.2,.31,i),rc(n,-1.54,1.93,1.18,i)}function hv(n,t,e,i){$n(n,[Ae(2.5,-2.46,.95,.55,.18),Ae(2.77,-2.57,1.15,1.09,.15),Ae(1.98,-2.48,1.06,1.49,.16)],i.paint),$n(t,[kn(-.06,1.24,1.05,.01,28),kn(-.08,1.29,1.08,.24,28),kn(-.12,1.13,.95,.58,28),kn(-.16,.83,.69,.82,28),kn(-.2,.43,.38,.9,28)],i.paint);for(let s of[-1,1]){vt(n,0,1.31,s*1.19,5.43,.09,.52,i.trim,!0);for(let r of[-1.7,-.98])vt(n,r,1.48,s*1.22,.61,.25,.43,i.paint,!0),vt(n,r,1.62,s*1.22,.63,.035,.45,i.trim);Mt(n,-2.76,1.24,s*.67,.24,.24,.84,5792580,"z",18);for(let r of[-.27,.27])En(n,-2.76,1.24,s*.67+r,.245,.021,i.trim);po(t,[[-.8,.43,s*.8],[-.79,.48,s*.95],[-.13,.49,s*1.1],[.39,.45,s*1.02]],.023,4279356),vt(t,-.09,.4,s*1.043,.46,.3,.032,i.paint),xd(t,-.09,.4,s*1.073,.145,s,10699826);for(let r of[.52,1.28])vt(n,r,1.4,s*1.21,.59,.075,.43,i.paint,!0);Mt(n,2.03,1.51,s*.82,.115,.12,.15,i.trim,"x",16),Mt(n,2.11,1.51,s*.82,.091,.091,.024,ui,"x",16),ic(t,-.29,.83,s*.43,.27,i)}rc(n,-1.87,1.5,1.45,i)}function uv(n,t,e,i){$n(n,[Ae(2.96,-2.89,1,.54,.26),Ae(3.04,-2.87,1.32,1.13,.21),Ae(1.96,-2.73,1.25,1.54,.16)],i.paint),$n(t,[Ae(1.55,-1.91,.91,.07,.43),Ae(1.48,-2.02,1.19,.34,.47),Ae(.91,-1.86,1.01,.92,.39)],i.paint);for(let s of[-1,1]){for(let r=0;r<7;r++){let o=-2.45+r*.78;vt(n,o,1.13,s*1.55,.75,.62,.115,r%3===0?i.trim:i.paint,!0);for(let a of[-.24,.24])Mt(n,o+a,1.38,s*1.62,.032,.032,.024,_e,"z",6)}vt(n,2.51,1.41,s*1.12,.36,.14,.26,i.trim,!0),vt(n,2.7,1.42,s*1.12,.024,.085,.19,ui),ys(t,[[-.89,.51,s*1.17],[-1.02,.54,s*1.4],[-2.19,.54,s*1.4],[-2.19,.54,s*.7]],i.trim),ys(t,[[-1,.76,s*1.12],[-1.03,.78,s*1.4],[-2.19,.78,s*1.4],[-2.19,.78,s*.7]],i.trim);for(let r of[-1.86,-1.38])vt(t,r,.65,s*1.19,.39,.26,.31,9536612,!0),vt(t,r,.67,s*1.35,.055,.24,.024,i.trim);for(let r of[-.6,-.3,0])vt(t,r,.65,s*1.1,.14,.19,.085,i.trim,!0);for(let r of[-2.18,-1.63,-1.04])fi(t,[r,.5,s*1.4],[r,.8,s*1.4],.025,i.trim)}ic(t,-.28,.94,.43,.34,i),ic(t,-.61,.94,-.41,.26,i),vt(t,.42,1.06,-.48,.45,.3,.37,i.paint,!0),vt(t,.653,1.08,-.48,.018,.12,.25,3755600),rc(n,-2.15,1.55,1.88,i)}var fv={ft:cv,sherman:lv,type59:hv,abrams:uv};function dv(n){let t=av[n],e=new wt,i=new wt,s=new wt,r=new wt,o=[nc(e,-1,t),nc(e,1,t)];i.position.set(t.turretX,t.turretY,0),e.add(i),i.add(s),s.position.set(t.gunX,t.gunY,0),s.add(r),Mt(i,0,.05,0,t.portZ*.89,t.portZ*.85,.15,t.trim,"y",24),fv[n](e,i,o,t);let a=t.barrel;vt(s,.035,0,0,.35,.32,n==="ft"?.3:.49,t.trim,!0),Mt(r,a*.51,0,0,.077,.13,a,t.paint,"x",18),Mt(r,a*.13,0,0,.155,.178,a*.25,t.trim,"x",16),n==="abrams"&&Mt(r,a*.58,0,0,.135,.155,.65,t.paint,"x",16),n==="type59"&&Mt(r,a*.89,0,0,.119,.119,.4,t.paint,"x",18),Mt(r,a+.02,0,0,.079,.079,.028,Xe,"x",18),En(r,a+.038,0,0,.08,.012,t.trim,"x");let l=new he;r.add(l),l.position.x=a+.06;let h=new he,c=new wt;i.add(h),h.position.set(-.35,t.gunY,-t.portZ),h.add(c),vt(c,0,0,-.028,.28,.13,.05,t.trim,!0);let u={ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u76F4\u5F84\u8D1F\u91CD\u8F6E"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F"]},d=[{node:i,p:new L(.17,t.roof*.8,-t.portZ*.46),cn:u[n][0],id:"01"},{node:o[0].group,p:new L(n==="ft"?2.5:-1.25,n==="ft"?1.47:.65,-.3),cn:u[n][1],id:"02"}];return mo(e),{root:e,turret:i,boom:s,slide:r,mouth:l,ejection:h,portLid:c,tracks:o,anchors:d,turretY:t.turretY,eye:new L(.48,t.roof+.35,-.11)}}function _d(n){let t=new Map;return e=>{if(!t.has(e)){let i=br(n,e);for(let s of i.tracks)s.update(0,0,s.xs.map(()=>0));i.root.updateMatrixWorld(!0),t.set(e,i)}return t.get(e)}}function yd(n,t,e){let i=w=>document.getElementById(w),s=i("comparison"),r=[i("compare-left"),i("compare-right")],o=[i("compare-a"),i("compare-b")],a=new qi,l=new li(-5,5,4,-4,.1,60);a.add(new Zi(16775911,9018259,2));let h=new Ci(16774879,2.3);h.position.set(-4,7,5),a.add(h);let c=["ft","abrams"],u=1.14,d=.31,f=0,m,x={iso:[1.14,.31],side:[Math.PI/2,.015],top:[Math.PI/2,Math.PI/2-.001]};function g(){s.open&&!f&&(f=requestAnimationFrame(p))}function p(){if(f=0,!!s.open)for(let[w,S]of r.entries()){let T=Math.round(S.clientWidth),P=Math.round(S.clientHeight);if(T<1||P<1)continue;let M=Math.max(4.6,9*P/T)/Number(i("compare-zoom").value),b=t(c[w]).root;l.left=-M*T/P/2,l.right=-l.left,l.top=M/2,l.bottom=-M/2,l.position.set(.3+15*Math.cos(u)*Math.cos(d),1.16+15*Math.sin(d),15*Math.sin(u)*Math.cos(d)),l.lookAt(.3,1.16,0),l.updateProjectionMatrix(),l.updateMatrixWorld(),n.setSize(T,P,!1),a.add(b),n.isPaper?n.drawModel(l,b):n.render(a,l);let D=n.domElement;(S.width!==D.width||S.height!==D.height)&&(S.width=D.width,S.height=D.height);let F=S.getContext("2d");F.clearRect(0,0,S.width,S.height),F.drawImage(D,0,0),a.remove(b)}}function y(){c.forEach((w,S)=>{let T=gs.find(M=>M.id===w);o[S].value=w;let P=t(w);i("compare-detail-"+S).textContent=[T.origin,T.era,"\u6BCF\u4FA7 "+P.tracks[0].xs.length+" \u4E2A\u8D1F\u91CD\u8F6E"].join(" \xB7 "),r[S].setAttribute("aria-label",T.name+" \u540C\u6B65\u4E09\u7EF4\u89C6\u56FE")}),g()}function _(w){[u,d]=x[w];for(let S of s.querySelectorAll("[data-compare-view]"))S.setAttribute("aria-pressed",String(S.dataset.compareView===w));g()}for(let[w,S]of o.entries()){for(let T of gs)S.add(new Option(T.name,T.id));S.onchange=()=>{let T=S.value;T===c[1-w]&&(c[1-w]=c[w]),c[w]=T,y()}}for(let w of s.querySelectorAll("[data-compare-view]"))w.onclick=()=>_(w.dataset.compareView);for(let w of r)w.onpointerdown=S=>{m={id:S.pointerId,x:S.clientX,y:S.clientY},w.setPointerCapture(S.pointerId)},w.onpointermove=S=>{if(!(!m||m.id!==S.pointerId)){u-=(S.clientX-m.x)*.01,d=ue.clamp(d+(S.clientY-m.y)*.009,.015,1.569),m.x=S.clientX,m.y=S.clientY;for(let T of s.querySelectorAll("[data-compare-view]"))T.setAttribute("aria-pressed","false");g()}},w.onlostpointercapture=()=>m=null;i("compare-zoom").oninput=g,i("compare-close").onclick=()=>s.close(),s.addEventListener("close",()=>{cancelAnimationFrame(f),f=0,e()}),new ResizeObserver(g).observe(r[0]);function v(w){w&&(c[0]=w,c[1]===w&&(c[1]=w==="ft"?"abrams":"ft")),s.showModal(),y(),_("iso")}return{open:v,get active(){return s.open}}}var Kn=[{name:"\u62F1\u6865",clue:"\u6CBF\u5317\u8857\u5411\u4E1C\uFF0C\u5728\u5341\u5B57\u8DEF\u53E3\u5BFB\u627E\u62F1\u6865\u56FE\u6848\u3002",x:-16,z:-16,sx:-11.9,sz:-14.35},{name:"\u6708\u7259",clue:"\u6CBF\u949F\u697C\u897F\u8857\u5411\u5357\uFF0C\u5BFB\u627E\u8DEF\u8FB9\u7684\u6708\u7259\u3002",x:-16,z:0,sx:-17.65,sz:4.2},{name:"\u98CE\u8F66",clue:"\u5411\u4E1C\u56DE\u5230\u4E2D\u592E\u8DEF\u53E3\uFF0C\u627E\u5230\u6700\u540E\u4E00\u5757\u98CE\u8F66\u724C\u3002",x:0,z:0,sx:4.3,sz:1.65}];function dh(n,t){if(n.save(),n.strokeStyle=n.fillStyle="#f3ce8d",n.lineWidth=5,n.lineCap="round",n.lineJoin="round",n.beginPath(),t===0){n.moveTo(-42,7),n.quadraticCurveTo(0,-35,42,7),n.moveTo(-42,13),n.lineTo(-29,13),n.bezierCurveTo(-18,-16,18,-16,29,13),n.lineTo(42,13);for(let e of[-34,-17,0,17,34]){let i=-15+21*e*e/1764;n.moveTo(e,i),n.lineTo(e,i-8)}for(let e of[-29,-8,13])n.moveTo(e,26),n.quadraticCurveTo(e+5,21,e+11,26)}else if(t===1)n.moveTo(15,-31),n.bezierCurveTo(-35,-33,-33,32,9,32),n.quadraticCurveTo(27,32,34,17),n.bezierCurveTo(1,25,-11,-9,15,-31),n.closePath(),n.moveTo(34,-22),n.lineTo(34,-8),n.moveTo(27,-15),n.lineTo(41,-15);else{n.moveTo(-11,12),n.lineTo(-15,33),n.lineTo(14,33),n.lineTo(9,12),n.stroke();for(let e=0;e<4;e++)n.save(),n.rotate(e*Math.PI/2+.45),n.beginPath(),n.moveTo(0,-3),n.lineTo(0,-35),n.lineTo(11,-33),n.lineTo(9,-11),n.closePath(),n.stroke(),n.restore();n.beginPath(),n.arc(0,0,3,0,Math.PI*2)}n.stroke(),n.restore()}var fh={x:-28,z:-16,a:0},vd="fieldworks.night.stamps.v1",ze=n=>document.getElementById(n);function pv(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,1,48,48,48);return e.addColorStop(0,"#fff"),e.addColorStop(.36,"rgba(255,255,255,.56)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),new Fn(n)}function mv(n){let t=document.createElement("canvas");t.width=192,t.height=208;let e=t.getContext("2d");e.fillStyle="#244447",e.fillRect(0,0,192,208),e.strokeStyle=e.fillStyle="#f5d394",e.lineWidth=6,e.strokeRect(8,8,176,192),e.save(),e.translate(96,86),e.scale(1.54,1.54),dh(e,n),e.restore(),e.textAlign="center",e.font="bold 30px sans-serif",e.fillText(Kn[n].name,96,175);let i=new Fn(t);return i.colorSpace=ge,i}function Md(n,t,e,i,s){let r=ze("night-book"),o=new wt,a=[],l=[],h=[],c=pv(),u=new fn(1,1);o.visible=!1,n.add(o);function d(q,Q,X,it,st,H,It){let ht=new xe({map:c,color:H,transparent:!0,opacity:It,depthWrite:!1,blending:rr,polygonOffset:!0,polygonOffsetFactor:-2}),ut=new Rt(u,ht);return ut.rotation.x=-Math.PI/2,ut.position.set(Q,.048,X),ut.scale.set(it,st,1),q.add(ut),ut}let f=new wt;o.add(f),d(f,5.2,0,9,3.9,16768689,.7);let m=new Za(16770745,54,15,.46,.68,1.2);m.position.set(1.85,1.04,0),m.target.position.set(9,0,0),f.add(m,m.target);let x=new pr(.11,8,5),g=new xe({color:16772029});for(let q of[-.68,.68]){let Q=new Rt(x,g);Q.position.set(1.97,1.05,q),f.add(Q)}for(let[q,Q]of Kn.entries()){let X=new wt;X.position.set(Q.sx,0,Q.sz),X.rotation.y=Math.atan2(Q.x-Q.sx,Q.z-Q.sz),o.add(X);let it=new Rt(new Ve(.085,1.45,.085),new Ie({color:7767946}));it.position.y=.72,X.add(it);let st=new xe({map:mv(q),color:3360580,side:le}),H=new Rt(u,st);H.position.y=1.62,H.scale.set(.91,1,1),X.add(H),l.push(H)}let p=null,y=null,_=fh;function v(q){if(y!==q){y=q,p&&(o.remove(p),p.traverse(Q=>{Q.isMesh&&(Q.material.dispose(),Q.geometry!==u&&Q.geometry.dispose())})),p=new wt,o.add(p),a.length=h.length=0;for(let Q of q.buildings.filter(X=>X.hx)){let X=(Q.hx-.16)*2,it=(Q.hz-.3)*2,st=Q.x+X*.5+.93,H=Q.z+it*.26,It=new Rt(new Ve(.32,.13,.22),new xe({color:16768929}));It.position.set(st,2.43,H),p.add(It);let ht=d(p,st+.3,H,2.2,6.4,16761984,.58);a.push({x:st,z:H,bulb:It,reflection:ht});for(let ut of[-1,1]){let ft=new Rt(u,new xe({color:16762502,transparent:!0,opacity:.72,side:le}));ft.position.set(Q.x-X*.31,1.08,Q.z+ut*(it/2+.23)),ft.scale.set(.72,.48,1),p.add(ft);let qt=d(p,ft.position.x,ft.position.z+ut*1.3,.82,3.7,15247211,.44);h.push({window:ft,streak:qt})}}}}let w=!1,S=!1,T=!1,P=0,M=0,b=!1,D=!1;try{D=localStorage.getItem(vd)==="complete"}catch{}let F=new Ut(10074084),$=new Ut(1518652),E=new Ut(10256768),N=e.color.clone(),W=e.groundColor.clone(),J=t.color.clone();function k(){ze("night-stamps").replaceChildren(...Kn.map((q,Q)=>{let X=document.createElement("li"),it=document.createElement("canvas"),st=document.createElement("span"),H=T?Q<P:D;it.width=112,it.height=85,it.setAttribute("aria-hidden","true");let It=it.getContext("2d");return It.translate(56,42),dh(It,Q),st.textContent=q.name,X.dataset.marked=String(H),X.append(it,st),X})),ze("night-status").textContent=T?Kn[P].clue:D?"\u4E09\u679A\u591C\u5DE1\u5370\u8BB0\u5DF2\u6536\u9F50\u3002":"\u70B9\u4EAE\u8F66\u706F\uFF0C\u5728\u65E7\u57CE\u7684\u4E09\u5757\u53CD\u5149\u724C\u4E0A\u6536\u96C6\u5370\u8BB0\u3002",ze("night-start").textContent=T?"\u7EE7\u7EED\u5BFB\u6807":D?"\u518D\u5DE1\u4E00\u6B21":"\u5F00\u59CB\u5BFB\u6807"}function U(){ze("night-hud").hidden=ze("night-end").hidden=!w,ze("night-lamp").setAttribute("aria-pressed",String(S)),ze("night-lamp").textContent=S?"\u5173\u95ED\u8F66\u706F":"\u6253\u5F00\u8F66\u706F",ze("night-read").hidden=!T||!b,ze("night-read").disabled=!b,ze("night-hint").textContent=T?P+1+"/3 \xB7 "+Kn[P].name+"\u724C"+(b?" \xB7 \u5DF2\u7167\u4EAE":""):D?"\u591C\u5DE1\u5B8C\u6210":"\u65E7\u57CE\u591C\u666F"}function z(q){S=q,f.visible=S,C(0,_),U(),s.invalidate()}function O(){if(!w)return;w=T=b=!1,o.visible=!1,n.background=null,n.fog.color.setHex(15657694),t.intensity=2,t.color.copy(J),e.intensity=1.8,e.color.copy(N),e.groundColor.copy(W);let{land:q,horizon:Q}=i();q.ground.material.roughness=1,Q.children.forEach((X,it)=>X.material.color.setHex(it?12040097:13224118)),document.querySelector(".drawing").classList.remove("after-dark"),ze("night-hud").hidden=ze("night-end").hidden=!0,s.exitView(),s.invalidate()}function B(q){if(T&&q){r.close();return}s.prepare();let{field:Q,land:X}=i();v(Q),X.ground.material.roughness=.31,i().horizon.children.forEach((it,st)=>it.material.color.setHex(st?2505798:3492184)),w=!0,T=q,P=0,b=!1,M=0,n.background=E.clone(),o.visible=!0,document.querySelector(".drawing").classList.add("after-dark"),r.close(),z(!1),s.enterView(),s.place(fh),s.navigate(q?Kn[0]:{x:8,z:-16},"auto"),C(0,fh),k(),U()}function C(q,Q){if(!w)return;_=Q,M+=q;let X=Math.min(1,M/4);n.background.copy(E).lerp($,X),n.fog.color.copy(n.background),e.intensity=1.15-.4*X,e.color.setHex(11979243),e.groundColor.setHex(5400957),t.color.setHex(15779241).lerp(F,X),t.intensity=.95-.57*X,a.forEach(({bulb:st,reflection:H},It)=>{let ht=X>=It/(a.length+2);st.visible=H.visible=ht}),h.forEach(({window:st,streak:H},It)=>{st.visible=H.visible=X>=It%9/12}),f.position.set(Q.x,i().land.he(Q.x,Q.z)+.022,Q.z),f.rotation.y=-Q.a;let it=!1;for(let[st,H]of Kn.entries()){let It=H.sx-Q.x,ht=H.sz-Q.z,ut=Math.hypot(It,ht),ft=S&&ut>.15&&ut<9&&(It*Math.cos(Q.a)+ht*Math.sin(Q.a))/ut>.81;l[st].material.color.setHex(ft?16772817:3426896),T&&st===P&&ft&&Math.hypot(H.x-Q.x,H.z-Q.z)<2.7&&(it=!0)}b!==it&&(b=it,U())}function V(){if(!(!b||!T)){if(b=!1,P++,P===Kn.length){T=!1,D=!0;try{localStorage.setItem(vd,"complete")}catch{}s.park(),Y()}else s.navigate(Kn[P]);U(),k()}}function Y(){k(),r.showModal(),s.invalidate()}function j(q,Q,X,it,st){if(!w)return;q.fillStyle="rgba(12,29,54,"+(.38+.18*Math.min(1,M/4))+")",q.fillRect(0,0,X,it);let H=(ht,ut,ft)=>{let qt=new L(ht,ut,ft).project(Q);return qt.z>-1&&qt.z<1?[(qt.x+1)*X/2,(1-qt.y)*it/2]:null},It=(ht,ut,ft)=>{if(!ht||ut<.1)return;let qt=q.createRadialGradient(...ht,0,...ht,ut);qt.addColorStop(0,"rgba(255,213,140,"+ft+")"),qt.addColorStop(1,"transparent"),q.fillStyle=qt,q.fillRect(ht[0]-ut,ht[1]-ut,2*ut,2*ut)};for(let{x:ht,z:ut,bulb:ft}of a)ft.visible&&Math.hypot(ht-st.x,ut-st.z)<22&&It(H(ht,2.46,ut),10,.8);if(S&&It(H(st.x+5*Math.cos(st.a),.15,st.z+5*Math.sin(st.a)),Math.max(20,it*.12),.48),T){let ht=Kn[P],ut=H(ht.sx,1.6,ht.sz);if(ut&&Math.hypot(ht.sx-st.x,ht.sz-st.z)<12){q.save(),q.translate(...ut);let ft=H(ht.sx,2.12,ht.sz),qt=Math.max(.11,Math.min(.65,ft?Math.abs(ft[1]-ut[1])/48:.16));q.scale(qt,qt),q.fillStyle=b?"#29423f":"#303d42",q.fillRect(-49,-46,98,92),q.globalAlpha=b?1:.32,dh(q,P),q.restore()}}}return ze("night-enter").onclick=Y,ze("night-close").onclick=()=>r.close(),ze("night-start").onclick=()=>B(!0),ze("night-roam").onclick=()=>B(!1),ze("night-lamp").onclick=()=>z(!S),ze("night-read").onclick=V,ze("night-end").onclick=()=>{O(),s.free()},r.addEventListener("close",s.invalidate),{open:Y,leave:O,update:C,paper:j,get group(){return o},get enabled(){return w},get active(){return T},get modal(){return r.open},get goal(){return T?Kn[P]:null}}}var ph=["ridge","dune","basalt","city"],mh=["atlas","ft","sherman","type59","abrams"],oc=n=>Math.atan2(Math.sin(n),Math.cos(n));function gh(n,t,e){let i=Math.max(0,Math.min(1,(e-n.t)/(t.t-n.t||1)));return{x:n.x+(t.x-n.x)*i,z:n.z+(t.z-n.z)*i,a:oc(n.a+oc(t.a-n.a)*i)}}function ac(n,t=.14){if(n.length<3)return n.slice();let e=new Set([0,n.length-1]),i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),o=n[s],a=n[r],l=t,h=-1;for(let c=s+1;c<r;c++){let u=n[c],d=gh(o,a,u.t),f=Math.hypot(u.x-d.x,u.z-d.z)+Math.abs(oc(u.a-d.a))*.9;f>l&&(l=f,h=c)}h!==-1&&(e.add(h),i.push([s,h],[h,r]))}return Array.from(e).sort((s,r)=>s-r).map(s=>n[s])}function cc({terrain:n,points:t,model:e="atlas",samples:i=[]}){let s=.13,r=ac(i,s);for(;r.length>300;)s*=1.6,r=ac(i,s);let o=new Uint8Array(4+t.length*2+r.length*8),a=new DataView(o.buffer);o.set([1,ph.indexOf(n),mh.indexOf(e),t.length]);let l=4;for(let h of t)a.setInt8(l++,Math.round(h.x*2)),a.setInt8(l++,Math.round(h.z*2));for(let h of r){let c=Math.round(h.t*10);o[l++]=c>>>16,o[l++]=c>>>8,o[l++]=c,a.setInt16(l,Math.round(h.x*20)),l+=2,a.setInt16(l,Math.round(h.z*20)),l+=2,o[l++]=Math.round((oc(h.a)+Math.PI)/(2*Math.PI)*255)}return btoa(String.fromCharCode(...o)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function lc(n){if(typeof n!="string"||n.length>3300||!/^[A-Za-z0-9_-]+$/.test(n))return null;try{let t=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0)),e=new DataView(t.buffer),[i,s,r,o]=t,a=4;if(i!==1||!ph[s]||!mh[r]||o<2||o>8||t.length<4+o*2||(t.length-4-o*2)%8)return null;let l=[],h=[];for(let c=0;c<o;c++){let u={x:e.getInt8(a++)/2,z:e.getInt8(a++)/2};if(Math.max(Math.abs(u.x),Math.abs(u.z))>32||c&&Math.hypot(u.x-l[c-1].x,u.z-l[c-1].z)<2.5)return null;l.push(u)}for(;a<t.length;){let c=((t[a]<<16)+(t[a+1]<<8)+t[a+2])/10;a+=3;let u=e.getInt16(a)/20,d=e.getInt16(a+2)/20,f=t[a+4]/255*2*Math.PI-Math.PI;if(a+=5,Math.max(Math.abs(u),Math.abs(d))>32.1||(h.length?c<=h.at(-1).t:c!==0))return null;h.push({t:c,x:u,z:d,a:f})}return h.length===1||h.length>300?null:{terrain:ph[s],model:mh[r],points:l,samples:h}}catch{return null}}var gv={ridge:"\u4E18\u9675",dune:"\u6C99\u4E18",basalt:"\u783E\u539F",city:"\u57CE\u5E02"},_h="fieldworks.course.v1",Jt=n=>document.getElementById(n),xh=n=>{let t=Math.round(n*10);return Math.floor(t/600)+":"+(t%600/10).toFixed(1).padStart(4,"0")},hc=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function xv(){try{return lc(localStorage.getItem(_h))}catch{return null}}function bd(n,t,e){let i=Jt("course-book"),s=Jt("course-map"),r=s.getContext("2d"),o=new xe({color:5753019,transparent:!0,opacity:.26,depthWrite:!1}),a=new wt;n.add(a),a.visible=!1;let l=null,h=1,c=0,u=[],d=0,f=0,m=!1,x=!1,g=null,p=null,y=null,_=null,v=null,w={x:0,z:0};function S(){if(p.points.length<2){try{localStorage.removeItem(_h)}catch{}return}try{localStorage.setItem(_h,cc(p))}catch{}}function T(U){return{terrain:U,model:e.model(),points:[],samples:[]}}function P(U){a.traverse(O=>{O.isInstancedMesh&&O.dispose()}),a.clear(),l=U;let z=t(U).root.clone(!0);z.traverse(O=>{O.isMesh?(O.material=o,O.castShadow=O.receiveShadow=!1,O.userData.fineTrackDetails&&(O.visible=!1)):(O.isLine||O.isSprite)&&(O.visible=!1)}),a.add(z)}function M(){if(!i.open||!y)return;let U=s.width,z=C=>(C/68+.5)*U;r.fillStyle="#d8dfca",r.fillRect(0,0,U,U);let O=y.span/68*U;r.drawImage(y.chart,(U-O)/2,(U-O)/2,O,O);for(let C of y.buildings){let V=(C.hx??C.r*.7)*U/68,Y=(C.hz??C.r*.65)*U/68;r.fillStyle="#839384",r.fillRect(z(C.x)-V,z(C.z)-Y,2*V,2*Y)}let B=(C,V,Y,j=[])=>{C.length&&(r.beginPath(),C.forEach((q,Q)=>Q?r.lineTo(z(q.x),z(q.z)):r.moveTo(z(q.x),z(q.z))),r.lineWidth=Y,r.lineJoin="round",r.strokeStyle=V,r.setLineDash(j),r.stroke(),r.setLineDash([]))};B(p.points,"#975729",3,[8,6]),B(p.samples,"#217b77",3.5);for(let[C,V]of p.points.entries())r.beginPath(),r.arc(z(V.x),z(V.z),12,0,2*Math.PI),r.fillStyle=C===0?"#335a48":"#b65d32",r.fill(),r.lineWidth=2,r.strokeStyle="#fff7de",r.stroke(),r.fillStyle="#fff8e6",r.font="bold 14px monospace",r.textAlign="center",r.fillText(C===0?"S":String(C),z(V.x),z(V.z)+5);if(document.activeElement===s){let C=z(w.x),V=z(w.z);r.strokeStyle="#274637",r.lineWidth=2,r.strokeRect(C-7,V-7,14,14)}}function b(){if(!p)return;let U=p.points.length,z=p.samples;Jt("course-terrain").textContent=gv[p.terrain],Jt("course-count").textContent=U+" / 8 \u70B9",Jt("course-points").textContent=U?"\u8D77\u70B9"+(U>1?" \u2192 "+Array.from({length:U-1},(O,B)=>B===U-2?"\u7EC8\u70B9":String(B+1)).join(" \u2192 "):""):"\u5C1A\u672A\u843D\u70B9",Jt("course-result").textContent=z.length?"\u5F71\u5B50\u8F66 \xB7 "+gs.find(O=>O.id===p.model).name+" \xB7 "+xh(z.at(-1).t):"\u5B8C\u6210\u4E00\u6B21\u9A7E\u9A76\u5373\u53EF\u7559\u4E0B\u5F71\u5B50\u8F66",g!==null&&(Jt("course-result").textContent+=" \xB7 \u672C\u6B21"+(g<=0?"\u5FEB ":"\u6162 ")+Math.abs(g).toFixed(1)+" \u79D2"),Jt("course-undo").disabled=!U||m,Jt("course-new").disabled=m,Jt("course-start").disabled=U<2,Jt("course-start").textContent=m?"\u7EE7\u7EED\u9A7E\u9A76":x?"\u518D\u8DD1\u4E00\u6B21":"\u53D1\u8F66",Jt("course-share").disabled=U<2,Jt("course-abort").hidden=!m,Jt("course-driver").disabled=m,Jt("course-hud").hidden=!m,Jt("course-ghost-key").hidden=!m||!z.length,m&&(Jt("course-next").textContent="\u68C0\u67E5\u70B9 "+h+" / "+(U-1),Jt("course-clock").textContent=xh(c)),M()}function D(U){let z="";if(typeof U=="string"){let O=lc(U);O?(m&&(E(),e.park()),p=O,x=!1,g=null,z=O.samples.length?"\u5DF2\u8F7D\u5165\u670B\u53CB\u7684\u8DEF\u7EBF\u548C\u5F71\u5B50\u8F66\u3002":"\u5DF2\u8F7D\u5165\u5206\u4EAB\u7684\u8DEF\u7EBF\u3002"):z="\u6B64\u94FE\u63A5\u7684\u8DEF\u7EBF\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u53EF\u91CD\u65B0\u7ED8\u5236\u3002"}p||(p=xv()||T(e.terrain())),!m&&v!==e.terrain()&&!p.points.length&&(p=T(e.terrain())),v=e.terrain(),y=e.preview(p.terrain),Jt("course-message").textContent=z||(m?"\u8BA1\u65F6\u5DF2\u6682\u505C\u3002":x?"\u5DF2\u5230\u7EC8\u70B9\uFF0C\u9A7E\u9A76\u8BB0\u5F55\u5DF2\u4FDD\u5B58\u3002":"\u4F9D\u6B21\u70B9\u51FB\u5730\u56FE\u6DFB\u52A0\u8D77\u70B9\u548C\u68C0\u67E5\u70B9\uFF0C\u6700\u540E\u4E00\u70B9\u662F\u7EC8\u70B9\u3002"),Jt("course-url").hidden=!0,i.showModal(),e.invalidate(),b()}function F(){p.samples=[],p.model=e.model(),x=!1,g=null,Jt("course-url").hidden=!0,S(),b()}function $(U){if(m)return;if(p.points.length===8){Jt("course-message").textContent="\u5DF2\u653E\u6EE1 8 \u4E2A\u70B9\uFF0C\u53EF\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002";return}let z=Y=>Math.max(-32,Math.min(32,Math.round(Y*2)/2)),O={x:z(U.x),z:z(U.z)},B=p.points.at(-1),C=y.snap(B||y.start,O),V={x:z(C.x),z:z(C.z)};if(B&&hc(B,V)<2.5){Jt("course-message").textContent="\u76F8\u90BB\u4E24\u70B9\u81F3\u5C11\u76F8\u9694 2.5 \u7C73\u3002";return}p.points.push(V),Jt("course-message").textContent=hc(O,V)>.5?"\u5DF2\u5C06\u6807\u8BB0\u79FB\u5230\u9644\u8FD1\u53EF\u901A\u884C\u8DEF\u9762\u3002":"\u5DF2\u6807\u8BB0\uFF0C\u53EF\u7EE7\u7EED\u843D\u70B9\u3002",F()}s.onclick=U=>{let z=s.getBoundingClientRect();$({x:((U.clientX-z.left)/z.width-.5)*68,z:((U.clientY-z.top)/z.height-.5)*68})},s.onfocus=s.onblur=M,s.onkeydown=U=>{let z={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};if(z[U.key]){U.preventDefault();let[O,B]=z[U.key];w={x:ue.clamp(w.x+O,-32,32),z:ue.clamp(w.z+B,-32,32)},M()}(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),$(w))};function E(){m=!1,a.visible=!1,_=null,Jt("course-hud").hidden=!0}function N(){if(m){i.close();return}if(p.points.length<2)return;let U=y.start;for(let C of p.points){if(hc(y.snap(U,C),C)>.8){Jt("course-message").textContent="\u6B64\u8DEF\u7EBF\u6709\u6807\u8BB0\u4F4D\u4E8E\u969C\u788D\u7269\u5185\uFF0C\u8BF7\u64A4\u9500\u8BE5\u70B9\u540E\u91CD\u753B\u3002";return}U=C}let[z,O]=p.points,B=Math.atan2(O.z-z.z,O.x-z.x);e.prepare(p.terrain),e.place({...z,a:B}),m=!0,x=!1,g=null,h=1,c=0,f=.4,d=0,u=[{...z,a:B,t:0}],p.samples.length&&(l!==p.model&&P(p.model),a.visible=!0,W(0)),i.close(),e.navigate(O,Jt("course-driver").value),b()}function W(U){let z=p.samples;if(!z.length)return;for(;d<z.length-2&&z[d+1].t<U;)d++;let O=gh(z[d],z[d+1],U);_=O;let B=e.height,C=Math.cos(O.a),V=Math.sin(O.a),Y=Math.atan2(B(O.x+C,O.z+V)-B(O.x-C,O.z-V),2),j=Math.atan2(B(O.x+V,O.z-C)-B(O.x-V,O.z+C),2);a.position.set(O.x,B(O.x,O.z)+.06,O.z),a.rotation.set(j,-O.a,Y,"YZX")}function J(U,z){if(!(!m||!U)){if(c+=U,W(c),c>=f&&(u.push({t:c,x:z.x,z:z.z,a:z.a}),f=c+.4,u.length>=1100)){let O=.2;for(;u.length>800;)u=ac(u,O),O*=1.6}if(Jt("course-clock").textContent=xh(c),!(hc(z,p.points[h])>1.15)){if(h<p.points.length-1){h++,e.navigate(p.points[h]),b();return}c-u.at(-1).t<.16&&u.length>1&&u.pop(),u.push({x:z.x,z:z.z,a:z.a,t:c}),g=p.samples.length?c-p.samples.at(-1).t:null,p.samples=lc(cc({...p,samples:u})).samples,p.model=e.model(),E(),x=!0,S(),e.park(),D()}}}Jt("course-enter").onclick=()=>D(),Jt("course-close").onclick=()=>i.close(),Jt("course-start").onclick=N,Jt("course-abort").onclick=()=>{E(),e.park(),k("\u672C\u6B21\u8BA1\u65F6\u5DF2\u7ED3\u675F\uFF0C\u8DEF\u7EBF\u4ECD\u4FDD\u5B58\u5728\u56FE\u4E0A\u3002")};function k(U){Jt("course-message").textContent=U,b()}return Jt("course-menu").onclick=()=>D(),Jt("course-new").onclick=()=>{p=T(e.terrain()),y=e.preview(p.terrain),F(),k("\u70B9\u51FB\u5730\u56FE\u653E\u4E0B\u65B0\u8DEF\u7EBF\u7684\u8D77\u70B9\u3002")},Jt("course-undo").onclick=()=>{p.points.pop(),F(),k("\u5DF2\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002")},Jt("course-share").onclick=async()=>{let U=new URL(location.href);U.hash="course="+cc(p);let z=Jt("course-url");z.value=U.href,z.hidden=!1,z.select();try{await navigator.clipboard.writeText(U.href),Jt("course-message").textContent="\u6311\u6218\u94FE\u63A5\u5DF2\u590D\u5236\u3002"}catch{Jt("course-message").textContent="\u5DF2\u9009\u4E2D\u6311\u6218\u94FE\u63A5\uFF0C\u53EF\u76F4\u63A5\u590D\u5236\u3002"}},i.addEventListener("close",e.invalidate),{open:D,stop:E,tick:J,get modal(){return i.open},get active(){return m},get goal(){return m?p.points[h]:null},get ghost(){return _},get ghostRoot(){return a}}}var xo=[{x:-8,z:0,name:"\u949F\u697C\u7ACB\u9762",action:"\u62CD\u6444\u949F\u697C",hint:"\u5728\u949F\u697C\u524D\u7684\u8857\u53E3\u505C\u8F66\uFF0C\u6536\u5F55\u4E00\u5F20\u7ACB\u9762\u7167\u3002"},{x:6,z:0,mapX:0,name:"\u77F3\u677F\u5DF7\u51F8\u53F0",action:"\u91C7\u96C6\u8F6E\u8FF9",hint:"\u6CBF\u8857\u5411\u4E1C\u9A76\u8FC7\u6D45\u8272\u77F3\u677F\uFF0C\u8BA9\u4E00\u4FA7\u5C65\u5E26\u538B\u4E0A\u51F8\u53F0\u3002"},{x:8,z:15.5,name:"\u55B7\u6CC9\u5E7F\u573A",action:"\u5F00\u59CB\u73AF\u89C6",hint:"\u5728\u5E7F\u573A\u5357\u4FA7\u505C\u4E0B\uFF0C\u4F9D\u6B21\u91C7\u96C6\u4E09\u4E2A\u65B9\u5411\u7684\u666F\u89C2\u3002"}],_o={x:-26,z:0,a:0},go={x:-6,z:0},yh="fieldworks.survey.active.v1",Sd="fieldworks.survey.sheet.v1",wd=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0");function Td(n,t){try{let e=JSON.parse(window[t].getItem(n));if(!e||!Number.isInteger(e.step)||e.step<0||e.step>3||!Array.isArray(e.trace)||!e.trace.length||!e.last||!Array.isArray(e.photos)||!Array.isArray(e.models)||!e.models.every(i=>typeof i=="string")||!Number.isFinite(e.distance)||!Number.isFinite(e.elapsed)||![e.last.x,e.last.z,e.last.a].every(Number.isFinite)||e.photos.some(i=>typeof i?.src!="string"||!i.src.startsWith("data:image/jpeg;base64,")))return null;if(e.clip){let i={atlas:6,ft:9,sherman:6,type59:5,abrams:7}[e.clip.id];if(!i||![0,1].includes(e.clip.side)||!Array.isArray(e.clip.frames)||e.clip.frames.length<2||e.clip.frames.length>400||e.clip.frames.some(s=>![s.t,s.pitch,s.roll,s.x,s.z,s.a,s.base,s.speed].every(Number.isFinite)||s.travel?.length!==2||s.offsets?.length!==2||s.offsets.some(r=>r.length!==i)))return null}return e}catch{return null}}function vh(n,t,e){try{t?window[e].setItem(n,JSON.stringify(t)):window[e].removeItem(n)}catch{}}var _v=[[-15,-15,14,12],[-4,-2.7,9,5.4],[3,3,10,10]];function Mh(n,t,e,i){_v.forEach(([s,r,o,a],l)=>{if(l<i)return;let h=t(s),c=e(r),u=t(s+o)-h,d=e(r+a)-c;n.save(),n.beginPath(),n.rect(h,c,u,d),n.clip(),n.fillStyle="#dedac7",n.fill(),n.strokeStyle="#b3b49f",n.lineWidth=.9,n.beginPath();for(let f=-d;f<u;f+=7)n.moveTo(h+f,c+d),n.lineTo(h+f+d,c);n.stroke(),n.restore()})}function Ed(n,t){let e=n.getContext("2d"),i=n.width,s=n.height,r=Math.min((i-60)/64,(s-38)/37),o=h=>i/2+(h+2)*r,a=h=>s/2+(h-1)*r,l=(h,c,u,d,f)=>{e.fillStyle=f,e.fillRect(o(h),a(c),u*r,d*r)};e.fillStyle="#e5e3d2",e.fillRect(0,0,i,s),e.save();for(let h=-48;h<=48;h+=16)l(h-2.8,-48,5.6,96,"#f6f3e8"),l(-48,h-2.8,96,5.6,"#f6f3e8");for(let h=-40;h<=40;h+=16)for(let c=-40;c<=40;c+=16){if(h===8&&c===8){l(3.1,3.1,9.8,9.8,"#bcc9ad"),e.fillStyle="#829b88",e.beginPath(),e.arc(o(8),a(8),r*1.6,0,Math.PI*2),e.fill();continue}l(h-3.1,c-2.9,6.2,5.8,"#a9b4a0"),e.strokeStyle="#82917f",e.lineWidth=.8,e.strokeRect(o(h-3.1),a(c-2.9),6.2*r,5.8*r),l(h-2.5,c-2.1,1.6,.8,"#92a08d")}e.lineWidth=1;for(let h=-32;h<=32;h+=16)for(let c=-32;c<=32;c+=16){for(let u of[5.2,8.6])l(h+u,c-.07,1.7,.14,"#c8b58b"),l(h-.07,c+u,.14,1.7,"#c8b58b");for(let u=0;u<5;u++)l(h+3.2,c-2.1+u*.85,.66,.29,"#d1cdb9"),l(h-2.1+u*.85,c+3.2,.29,.66,"#d1cdb9");for(let u of[0,1]){let d=h+4.35,f=c+5.4+u*2.1;e.fillStyle="#91a38c",e.beginPath(),e.arc(o(d),a(f),r*.48,0,Math.PI*2),e.fill()}}e.strokeStyle="#80917a2e",e.beginPath();for(let h=-32;h<36;h+=4)for(let c=-24;c<24;c+=4){let u=o(h),d=a(c);e.moveTo(u-1.8,d),e.lineTo(u+1.8,d),e.moveTo(u,d-1.8),e.lineTo(u,d+1.8)}e.stroke(),Mh(e,o,a,t?.step??0),e.setLineDash([4,6]),e.lineWidth=2,e.strokeStyle="#8d9686",e.beginPath(),e.moveTo(o(_o.x),a(0));for(let h of xo)e.lineTo(o(h.mapX??h.x),a(h.z));e.stroke(),e.setLineDash([]),t?.trace.length&&(e.strokeStyle="#b75d34",e.lineWidth=3.5,e.lineJoin="round",e.beginPath(),t.trace.forEach(([h,c],u)=>u?e.lineTo(o(h),a(c)):e.moveTo(o(h),a(c))),e.stroke());for(let[h,c]of xo.entries()){let u=h<(t?.step??0),d=o(c.mapX??c.x),f=a(c.z);e.fillStyle=u?"#385e4e":"#f8f4e6",e.strokeStyle=u?"#385e4e":"#a86840",e.lineWidth=2,e.beginPath(),e.arc(d,f,11,0,Math.PI*2),e.fill(),e.stroke(),e.font="bold 12px monospace",e.textAlign="center",e.fillStyle=u?"#fff8e5":"#865233",e.fillText(String(h+1),d,f+4)}e.textAlign="left",e.font="bold 13px sans-serif",e.fillStyle="#394e41",e.fillText("\u949F\u697C",o(-12),a(-4)),e.fillText("\u77F3\u677F\u5DF7",o(-3),a(-4)),e.fillText("\u55B7\u6CC9\u5E7F\u573A",o(6),a(5)),e.fillStyle="#566858",e.font="12px monospace",e.fillText("N \u2191",i-35,19),e.fillRect(14,s-21,8*r,2),e.fillText("8 m",14,s-6),e.restore()}function yv(n){return{step:0,last:{..._o},trace:[[_o.x,_o.z]],distance:0,elapsed:0,models:[n],photos:[],clip:null,date:new Date().toLocaleDateString("zh-CN")}}function Ad({navigate:n,place:t,modelName:e,driveMode:i,inCity:s,photograph:r,replay:o,freeDrive:a,park:l,onDialog:h}){let c=B=>document.getElementById(B),u=c("field-book"),d=c("field-camera"),f=Td(yh,"sessionStorage")||Td(Sd,"localStorage"),m=!1,x=!1,g=!1,p=!1,y=0,_=[],v=null,w=!1,S=()=>!!f&&f.step<3,T=()=>xo[f?.step]||xo[0];function P(){S()&&vh(yh,f,"sessionStorage")}function M(){let B=f?.step??0,C=S(),V=C&&m;c("field-progress").textContent=f?B===3?"\u5DF2\u5F52\u6863":B+" / 3 \u5DF2\u6D4B":"\u4E09\u7AD9",c("field-hud").hidden=!V,c("field-hud-title").textContent=B+1+" / 3 \xB7 "+T().name,c("field-hud-action").textContent=x?T().action:"\u6D4B\u7ED8\u624B\u518C",c("field-hud-replay").hidden=!V||!f?.clip,c("field-start-drive").hidden=!!f&&B!==3,c("field-book-title").textContent=B===3?"\u65E7\u57CE\u6D4B\u7ED8\u56FE":"\u65E7\u57CE\u6D4B\u7ED8\u7EBF",c("field-book-status").textContent=B===3?"\u4E09\u7AD9\u5DF2\u5F52\u6863":C?"\u5DF2\u91C7\u96C6 "+B+" / 3 \u7AD9":"\u5F85\u9886\u53D6",c("field-primary").textContent=f?B===3?"\u4FDD\u5B58\u6D4B\u7ED8\u56FE":m?x?T().action:"\u5BFC\u822A\u81F3\u6D4B\u70B9":"\u8FD4\u56DE\u65E7\u57CE":"\u9886\u53D6\u5E76\u51FA\u53D1",c("field-suspend").hidden=!V,c("field-restart").hidden=B!==3,c("field-book-replay").hidden=!f?.clip,c("field-metrics").textContent=f?f.models.join(" / ")+" \xB7 "+f.distance.toFixed(1)+" m \xB7 "+wd(f.elapsed):"\u949F\u697C\u7559\u5F71 \u2192 \u5355\u4FA7\u5C65\u5E26\u91C7\u6837 \u2192 \u5E7F\u573A\u73AF\u89C6";for(let[Y,j]of[...c("field-stops").children].entries())j.dataset.status=Y<B?"done":Y===B?"next":"later",j.querySelector("small").textContent=Y<B?"\u5DF2\u91C7\u96C6":Y===B?"\u5F53\u524D\u6D4B\u70B9":"\u5F85\u6D4B";u.open&&b()}function b(){Ed(c("field-map"),f);let B=c("field-album");B.replaceChildren();for(let C of f?.photos??[]){let V=document.createElement("figure"),Y=document.createElement("img"),j=document.createElement("figcaption");Y.src=C.src,Y.alt=j.textContent=C.label,V.append(Y,j),B.append(V)}}function D(){u.showModal(),M(),h()}function F(){f=yv(e()),f.driver=document.querySelector('[name="field-drive"]:checked').value,m=!1,x=!1,p=!1,y=0,u.close(),t(_o),m=!0,n(T(),f.driver),P(),M()}function $(){u.close();let B=!m;B&&(t(f.last),m=!0),p=f.step===1&&f.last.x>-4.5,n(p?go:T(),B&&f.driver||"auto"),M()}let E=["\u5E7F\u573A\u6B63\u9762","\u4E1C\u8857\u8857\u666F","\u897F\u8857\u8857\u666F"];function N(){let B=f.step===2,C=_.length;v=r(B?C:-1),c("field-photo").src=v,c("field-photo").alt=B?E[C]:"\u949F\u697C\u7ACB\u9762",c("field-photo-title").textContent=B?E[C]:"\u949F\u697C\u7ACB\u9762",c("field-photo-count").textContent=B?C+1+" / 3 \u4E2A\u65B9\u5411":"\u7ACB\u9762\u91C7\u96C6",c("field-shutter").textContent=B?"\u8BB0\u5F55\u6B64\u65B9\u5411":"\u6309\u4E0B\u5FEB\u95E8"}function W(){!S()||!x||!m||f.step===1||(w=u.open,u.open&&u.close(),_=[],d.showModal(),N(),h())}function J(){f.step++,x=!1,p=!1,g=!1,f.step===3?(vh(Sd,f,"localStorage"),vh(yh,null,"sessionStorage"),m=!1,D()):(n(T()),P()),M()}c("field-shutter").onclick=()=>{if(_.push({label:f.step===0?"\u949F\u697C\u7ACB\u9762":E[_.length],src:v}),f.step===2&&_.length<3){N();return}f.photos.push(..._),w=!1,d.close(),J()},c("field-camera-close").onclick=()=>d.close(),d.addEventListener("close",()=>{w&&!u.open&&(w=!1,D()),h()}),c("field-book-close").onclick=()=>u.close(),u.addEventListener("close",h),c("field-enter").onclick=D,c("field-hud-action").onclick=()=>x?W():D();function k(){f?.clip&&(u.open&&u.close(),o(f.clip))}c("field-book-replay").onclick=c("field-hud-replay").onclick=k,c("field-suspend").onclick=()=>{O(),u.close(),a()},c("field-restart").onclick=F,c("field-primary").onclick=()=>{f?f.step===3?U():m&&x?W():$():F()};async function U(){let B=c("field-primary");B.disabled=!0;try{let C=document.createElement("canvas");C.width=1e3,C.height=815;let V=C.getContext("2d");V.fillStyle="#f3f0e3",V.fillRect(0,0,1e3,815),V.fillStyle="#a3512e",V.font="bold 17px monospace",V.fillText("FIELDWORKS / CITY SURVEY",38,43),V.fillStyle="#314b3b",V.font="bold 38px sans-serif",V.fillText("\u65E7\u57CE\u6D4B\u7ED8\u56FE",36,96),V.font="18px sans-serif",V.fillText(f.models.join(" / ")+"     "+f.distance.toFixed(1)+" m     "+wd(f.elapsed)+"     "+f.date,38,132);let Y=document.createElement("canvas");Y.width=924,Y.height=396,Ed(Y,f),V.drawImage(Y,38,156);let j=await Promise.all(f.photos.map(async Q=>{let X=new Image;return X.src=Q.src,await X.decode(),X}));for(let[Q,X]of j.entries()){let it=38+Q*233;V.drawImage(X,it,578,223,133),V.fillText(f.photos[Q].label,it,743)}V.font="15px sans-serif",V.fillText("\u949F\u697C\u7ACB\u9762   \u2713      \u77F3\u677F\u5DF7\u51F8\u53F0   \u2713      \u55B7\u6CC9\u5E7F\u573A   \u2713",38,788);let q=document.createElement("a");q.href=C.toDataURL("image/png"),q.download="\u65E7\u57CE\u6D4B\u7ED8\u56FE.png",q.click()}finally{B.disabled=!1}}function z(B,C,V){if(!S()||!m||!s()||!B)return;f.driver=i();let Y=f.last;f.distance+=Math.hypot(C.x-Y.x,C.z-Y.z),f.elapsed+=B,f.last={x:C.x,z:C.z,a:C.a};let j=f.trace.at(-1);Math.hypot(C.x-j[0],C.z-j[1])>.38&&f.trace.push([C.x,C.z]),f.trace.length>2400&&(f.trace=f.trace.filter((X,it)=>!(it%2)||it===f.trace.length-1));let q=e();if(f.models.includes(q)||f.models.push(q),V&&f.step===1){f.clip=V,J();return}f.step===1&&f.driver==="auto"&&(p&&Math.hypot(C.x-go.x,C.z-go.z)<.8?(p=!1,n(T())):!p&&Math.hypot(C.x-T().x,C.z-T().z)<.7&&(p=!0,n(go)));let Q=f.step!==1&&Math.hypot(C.x-T().x,C.z-T().z)<2.2;Q||(g=!1),Q&&!g&&f.driver==="auto"&&Math.hypot(C.x-T().x,C.z-T().z)<.7&&Math.abs(C.speed)<.55&&(g=!0,l(),P()),Q!==x&&(x=Q,M()),f.elapsed-y>5&&(y=f.elapsed,P())}function O(){S()&&m&&(m=!1,x=!1,g=!1,P(),M())}return window.addEventListener("pagehide",P),M(),{showBook:D,update:z,leave:O,goal:()=>p?go:T(),get running(){return S()&&m},get dialogOpen(){return u.open||d.open},get record(){return f?.clip},get step(){return f?.step},get trace(){return f?.trace},get stops(){return xo}}}var vv={atlas:["\u5168\u666F\u89C2\u6D4B\u4EEA","\u72EC\u7ACB\u60AC\u6302","\u524D\u7167\u706F","\u8F66\u9876\u8231\u76D6"],ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E","\u89C2\u5BDF\u7A97","\u9876\u76D6"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u8D1F\u91CD\u8F6E","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"]};function yo(n,t){let e=vv[t],i=n.tracks[0],s=n.root.userData.plateProfile.at(-1),r=(l,h,c,u,d)=>({num:l,title:h,body:c,node:u,p:new L(...d)}),o={ft:[0,1.02,0],atlas:[-.38,1.08,-.29],sherman:[-.27,1.14,.2],type59:[-.29,.95,-.43],abrams:[-.28,1.06,.43]}[t],a={atlas:[2.2,1.73,-.9],ft:[1.32,1.44,0],sherman:[2.3,1.42,-.83],type59:[2.1,1.51,-.82],abrams:[2.68,1.42,-1.12]}[t];return[r("01",e[0],t==="atlas"?"\u8F66\u9876\u7684\u5C0F\u7A97\u7528\u4E86\u84DD\u7EFF\u8272\u73BB\u7483\uFF0C\u8F6C\u52A8\u6A21\u578B\u53EF\u4EE5\u770B\u5230\u5916\u5708\u652F\u67B6\u3002":"\u4ECE\u4FA7\u89C6\u8F6C\u5230\u4FEF\u89C6\uFF0C\u53EF\u4EE5\u6CBF\u7740\u70AE\u5854\u9876\u9762\u8FA8\u8BA4\u8FD9\u8F86\u8F66\u7279\u6709\u7684\u8F6E\u5ED3\u3002",n.turret,n.anchors[0].p.toArray()),r("02",e[1],t==="abrams"?"\u957F\u6761\u88D9\u677F\u5206\u6210\u6570\u6BB5\uFF0C\u6CBF\u5C65\u5E26\u4E0A\u7F18\u6392\u5217\u3002":"\u5207\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u6E05\u8F6E\u7EC4\u7684\u4F4D\u7F6E\u548C\u8F6E\u7F18\u8F6E\u5ED3\u3002",t==="abrams"?n.root:i.group,t==="abrams"?[.3,1.16,-1.6]:n.anchors[1].p.toArray()),r("03","\u5C65\u5E26\u677F","\u4E00\u7247\u7247\u5C65\u5E26\u677F\u6CBF\u8F6E\u7EC4\u9996\u5C3E\u76F8\u63A5\uFF0C\u5728\u9A7E\u9A76\u65F6\u968F\u8F66\u8F6E\u8F6C\u52A8\u3002",i.group,[-2.55,1.15,-.25]),r("04",e[2],t==="ft"?"\u524D\u8231\u51F8\u8D77\u9762\u677F\u4E0A\u7684\u7A84\u7A97\uFF0C\u662F\u8FA8\u8BA4\u8F66\u5934\u65B9\u5411\u7684\u7EBF\u7D22\u3002":"\u8F66\u5934\u4E24\u4FA7\u7684\u5C0F\u706F\u7531\u706F\u7F69\u4E0E\u652F\u67B6\u7EC4\u6210\u3002",n.root,a),r("05",e[3],"\u9876\u76D6\u5728\u70AE\u5854\u8F6E\u5ED3\u4E0A\u65B9\u7565\u5FAE\u51F8\u8D77\uFF0C\u4FEF\u89C6\u65F6\u6700\u5BB9\u6613\u8FA8\u8BA4\u3002",n.turret,o),r("06","\u540E\u90E8\u683C\u6805","\u6210\u6392\u7684\u683C\u6805\u5728\u8F66\u8EAB\u540E\u90E8\u5F62\u6210\u4E00\u5757\u5E26\u6761\u7EB9\u7684\u76D6\u677F\u3002",n.root,[{ft:-1.1,atlas:-1.9,sherman:-1.54,type59:-1.87,abrams:-2.15}[t],s[0][1]+.05,0]),r("07","\u70AE\u7BA1\u5916\u7B52","\u89C2\u5BDF\u5916\u7B52\u7684\u957F\u77ED\u3001\u8F6E\u5ED3\u4E0E\u8272\u5E26\uFF0C\u53EF\u4EE5\u6BD4\u8F83\u4E0D\u540C\u8F66\u578B\u7684\u5916\u89C2\u3002",n.slide,[n.mouth.position.x*.73,0,0])]}var Tt=(n,t,e)=>new L(n,t,e),bh=(n,t={})=>new Ie({color:n,roughness:.79,...t}),Fe=5466214,vo=14210751,vs=3426116,Mv=5540483,dn=12875848;function jt(n,t,e,i,s,r,o,a){let l=new Rt(new Ve(s,r,o),new xe({color:a}));return l.position.set(t,e,i),n.add(l),l}function Cd(n,t,e,i,s,r,o,a){let l=new Rt(new vr(s,r,o,2,Math.min(s,r,o)*.29),new xe({color:a}));return l.position.set(t,e,i),n.add(l),l}function Vn(n,t,e,i,s,r,o,a="z",l=16){let h=new Rt(new sn(s,s,r,l),new xe({color:o}));return a==="z"&&(h.rotation.x=Math.PI/2),a==="x"&&(h.rotation.z=Math.PI/2),h.position.set(t,e,i),n.add(h),h}function pn(n,t,e,i,s){let r=e.clone().sub(t),o=Vn(n,0,0,0,i,r.length(),s,"y",8);return o.position.copy(t).lerp(e,.5),o.quaternion.setFromUnitVectors(Tt(0,1,0),r.normalize()),o}function Pd(n){let t=[],e=[];for(let s of[...n.children]){s.updateMatrix();let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrix),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)s.material.color.toArray(o,a);r.setAttribute("color",new Me(o,3)),e.push(r),t.push(s.material),s.geometry.dispose(),n.remove(s)}let i=new Rt(xs(e),bh(16777215,{vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.add(i),i}function bv(n){let t=new wt,e=.46,i=n.root.userData.plateProfile,s=i.at(-1),r=s.map(h=>h[0]),o=Math.max(...s.map(h=>h[2]));t.scale.set((Math.max(...r)-Math.min(...r))/4.85,(n.turretY-e)/1.22,o/1.06),t.position.set((Math.max(...r)+Math.min(...r))/2,e,0);let a=[];function l(h,c,u,d,f,m,x){let g=new wt;g.position.copy(d),t.add(g),x(g);let p=Pd(g);a.push({num:h,title:c,body:u,node:g,p:f,origin:d,travel:m,mesh:p})}return l("08","\u9A7E\u9A76\u5EA7\u6905","\u76AE\u9762\u9760\u80CC\u548C\u5750\u57AB\u4E4B\u95F4\u7559\u7740\u4E00\u9053\u6298\u7F1D\u3002\u4FA7\u9762\u80FD\u770B\u5230\u5EA7\u6905\u4E0B\u65B9\u7684\u4E24\u6761\u6ED1\u8F68\u3002",Tt(.65,.08,.22),Tt(-.13,.52,.23),Tt(.35,.58,1.06),h=>{for(let u of[-.22,.22])jt(h,0,.04,u,.68,.07,.065,Fe),jt(h,-.03,.15,u,.41,.21,.055,vo);Cd(h,0,.29,0,.61,.14,.58,9392956);let c=Cd(h,-.28,.57,0,.12,.56,.58,10444866);c.rotation.z=.13;for(let u of[-.18,0,.18])jt(h,.03,.367,u,.45,.015,.013,13142882),pn(h,Tt(-.18,.39,u),Tt(-.246,.77,u),.009,12683366);for(let u of[-.33,.33])pn(h,Tt(-.12,.19,u),Tt(-.12,.48,u),.027,Fe),jt(h,-.05,.5,u,.28,.055,.07,vs)}),l("09","\u4EEA\u8868\u53F0","\u6D45\u8272\u8868\u76D8\u914D\u6709\u72EC\u7ACB\u6307\u9488\u3002\u65CB\u8F6C\u5230\u5EA7\u6905\u4E00\u4FA7\uFF0C\u53EF\u4EE5\u770B\u5230\u4EEA\u8868\u9762\u677F\u671D\u5411\u9A7E\u9A76\u4F4D\u3002",Tt(1.48,.12,.16),Tt(0,.7,.1),Tt(.94,.46,.24),h=>{for(let u of[-.34,.34])pn(h,Tt(.24,.03,u),Tt(-.03,.66,u),.045,Fe);let c=new wt;c.position.set(0,.64,0),c.rotation.z=-.45,jt(c,0,0,0,.12,.36,.9,Fe);for(let[u,d]of[[-.28,.078],[-.065,.116],[.2,.087]]){Vn(c,-.072,.025,u,d,.035,vs,"x",24),Vn(c,-.096,.025,u,d*.83,.025,15196872,"x",24);for(let f=0;f<9;f++){let m=(-.8+f*.2)*Math.PI,x=.025+Math.cos(m)*d*.65,g=u+Math.sin(m)*d*.65,p=jt(c,-.112,x,g,.007,d*.22,.01,f===8?dn:vs);p.rotation.x=m}Vn(c,-.118,.025,u,.012,.014,vs,"x",10),pn(c,Tt(-.115,.025,u),Tt(-.115,.025+d*.51,u+d*.36),.009,dn)}for(let u of[-.25,-.09,.07,.23])Vn(c,-.085,-.115,u,.025,.035,dn,"x",8);c.updateMatrix();for(let u of[...c.children])u.applyMatrix4(c.matrix),h.add(u)}),l("10","\u52A8\u529B\u6A21\u5757","\u9752\u7EFF\u8272\u5916\u7F69\u628A\u52A8\u529B\u5355\u5143\u6807\u6210\u4E00\u4E2A\u6574\u4F53\uFF0C\u9876\u9762\u80FD\u770B\u5230\u4E24\u6392\u6563\u70ED\u7B4B\u548C\u63D0\u73AF\u3002",Tt(-1.23,.13,.13),Tt(0,.62,.2),Tt(-.88,.54,.43),h=>{jt(h,0,.09,0,1.04,.17,.74,vs),jt(h,0,.31,0,.99,.4,.7,Mv);for(let c of[-.21,.21]){jt(h,0,.55,c,1.05,.15,.27,3701621);for(let u=0;u<9;u++)jt(h,-.43+u*.106,.65,c,.042,.083,.32,10006946)}for(let c of[-.42,.39]){for(let u of[-.2,.2])Vn(h,c,.721,u,.035,.027,12828326,"y",8);pn(h,Tt(c,.65,-.07),Tt(c,.79,-.07),.022,dn),pn(h,Tt(c,.79,-.07),Tt(c,.79,.07),.022,dn),pn(h,Tt(c,.79,.07),Tt(c,.65,.07),.022,dn)}Vn(h,.08,.34,.39,.16,.11,Fe),Vn(h,.08,.34,.46,.1,.05,dn)}),l("11","\u51B7\u5374\u98CE\u6247","\u53F6\u7247\u3001\u5916\u5708\u548C\u8F90\u6761\u5206\u6210\u4E09\u5C42\u3002\u8F6C\u5230\u8F66\u4FA7\uFF0C\u53EF\u4EE5\u900F\u8FC7\u62A4\u5708\u770B\u5230\u6247\u53F6\u3002",Tt(-1.84,.15,.45),Tt(0,.36,.13),Tt(-1.05,.15,1.25),h=>{jt(h,0,.05,0,.7,.09,.25,Fe);let c=Tt(0,.38,.055),u=new Rt(new Yi(.31,.038,6,36),new xe({color:Fe}));u.position.copy(c),h.add(u);for(let d=0;d<7;d++){let f=d*Math.PI*2/7,m=jt(h,.17*Math.cos(f),.38+.17*Math.sin(f),.06,.245,.082,.065,11172177);m.rotation.z=f+.4}Vn(h,0,.38,.12,.086,.1,vo);for(let d=0;d<3;d++){let f=d*Math.PI/3;pn(h,Tt(-.29*Math.cos(f),.38-.29*Math.sin(f),.15),Tt(.29*Math.cos(f),.38+.29*Math.sin(f),.15),.012,Fe)}}),l("12","\u68C0\u4FEE\u5730\u677F","\u6D45\u8272\u5E95\u677F\u628A\u5404\u4E2A\u6A21\u5757\u8FDE\u5728\u4E00\u8D77\u3002\u6A59\u8272\u5207\u8FB9\u6807\u51FA\u6A21\u578B\u6253\u5F00\u7684\u4E00\u4FA7\u3002",Tt(0,0,0),Tt(0,.09,.69),Tt(0,0,0),h=>{jt(h,0,0,0,4.22,.1,1.46,Fe),jt(h,0,.072,0,4.16,.06,1.43,vo),jt(h,0,.095,.72,4.18,.055,.046,dn),jt(h,0,.27,-.69,4.15,.41,.055,12239534);for(let c=0;c<15;c++){let u=-1.93+c*.274;jt(h,u,.115,.51,.16,.018,.053,10988185)}for(let c of[-.65,.68]){let u=c>0?.15:.49;jt(h,0,u/2,c,4.28,u,.06,Fe),jt(h,0,u+.025,c,4.28,.045,.074,c>0?dn:vo);for(let d of[-1.72,-.82,.18,.96,1.74])jt(h,d,u/2,c+.039,.052,u,.036,10792859);for(let d of[-1,1])pn(h,Tt(d*2.05,.095,c),Tt(d*2.26,.33,c*.8),.045,dn),pn(h,Tt(d*2.26,.33,c*.8),Tt(d*2.1,.59,c*.6),.035,vo)}for(let c of[-.58,.1])jt(h,c,.26,-.12,.055,.32,.96,12042410),jt(h,c,.44,-.12,.068,.038,.99,dn);for(let c of[.31,.38]){pn(h,Tt(-1.87,c,-.57),Tt(.79,c,-.57),.021,9729626);for(let u of[-1.65,-.96,-.08,.65])jt(h,u,c,-.55,.044,.09,.047,Fe)}for(let c of[-1.96,-.59,.17,1.89])jt(h,c,.109,0,.025,.02,1.26,Fe),Vn(h,c,.12,.61,.026,.022,vs,"y",8)}),l("13","\u8231\u5185\u7167\u660E","\u4E73\u767D\u8272\u706F\u7F69\u7531\u4E24\u4E2A\u5C0F\u652F\u67B6\u6258\u8D77\uFF0C\u80CC\u540E\u80FD\u770B\u5230\u6CBF\u58C1\u5EF6\u4F38\u7684\u7EBF\u675F\u3002",Tt(-.05,.16,-.51),Tt(.02,.75,0),Tt(-.03,.76,-.32),h=>{for(let c of[-.31,.31])jt(h,c,.4,0,.05,.8,.058,Fe);jt(h,0,.75,0,.87,.13,.15,vs),jt(h,0,.74,.092,.73,.078,.051,16770215);for(let c of[-.27,.27])jt(h,c,.75,.1,.025,.12,.06,dn);pn(h,Tt(-.31,.61,.015),Tt(-.31,.31,.015),.019,dn),pn(h,Tt(-.31,.31,.015),Tt(-.67,.31,.015),.019,dn)}),l("14","\u968F\u8F66\u5DE5\u5177\u7BB1","\u5E26\u6263\u56FA\u5B9A\u7740\u7BB1\u76D6\uFF0C\u9876\u9762\u7559\u6709\u6298\u53E0\u63D0\u624B\u3002\u5C55\u5F00\u5206\u89E3\u56FE\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7BB1\u5B50\u4E0E\u5E95\u677F\u4E4B\u95F4\u7684\u95F4\u9694\u3002",Tt(-.29,.12,.32),Tt(0,.28,.2),Tt(.05,.47,1.48),h=>{jt(h,0,.15,0,.49,.29,.34,10717523),jt(h,0,.32,0,.52,.065,.37,12691057);for(let c of[-.16,.16])jt(h,c,.24,.19,.045,.13,.034,Fe);for(let c of[-.09,.09])jt(h,c,.38,0,.03,.07,.035,Fe);jt(h,0,.41,0,.2,.03,.035,Fe)}),{base:t,list:a}}function Rd(n,t){let e=new wt,i=[],s=[],r=[],o=[],a=new Wt,l=new L,h=new L,c=new Ut,u=new ie,d=new L,f=new L;function m(y,_){y.updateMatrix();let v=new ie().multiplyMatrices(_,y.matrix);if(y.isMesh&&(!y.material.map||y.material.vertexColors)){let{position:w,normal:S,color:T}=y.geometry.attributes,P=y.geometry.index;a.getNormalMatrix(v);for(let M=0,b=P?P.count:w.count;M<b;M+=3){let D=[];for(let E=0;E<3;E++){let N=P?P.getX(M+E):M+E;l.fromBufferAttribute(w,N).applyMatrix4(v),h.fromBufferAttribute(S,N).applyNormalMatrix(a),T?c.fromBufferAttribute(T,N):c.copy(y.material.color),D.push([...l.toArray(),...h.toArray(),...c.toArray()])}let F=[],$=[];for(let E=0;E<3;E++){let N=D[E],W=D[(E+1)%3],J=N[2]<=t,k=W[2]<=t;if(J&&F.push(N),J!==k){let U=(t-N[2])/(W[2]-N[2]),z=N.map((O,B)=>O+(W[B]-O)*U);F.push(z),$.push(z)}}for(let E=1;E+1<F.length;E++)for(let N of[F[0],F[E],F[E+1]])i.push(...N.slice(0,3)),s.push(...N.slice(3,6)),r.push(...N.slice(6,9));if($.length===2){let E=Tt(...$[0].slice(0,3)),N=Tt(...$[1].slice(0,3));d.fromArray($[0],3),f.set(d.x,d.y,0).normalize().multiplyScalar(-.038),E.z=N.z=t+.002;let W=E.clone().add(f),J=N.clone().add(f);for(let k of[E,N,J,E,J,W])o.push(...k.toArray())}}}if(!y.isLine)for(let w of y.children)m(w,v)}for(let y of n.children)m(y,u);let x=new ne;x.setAttribute("position",new zt(i,3)),x.setAttribute("normal",new zt(s,3)),x.setAttribute("color",new zt(r,3));let g=new Rt(x,bh(16777215,{vertexColors:!0,side:le}));g.castShadow=g.receiveShadow=!0,e.add(g);let p=new ne;return p.setAttribute("position",new zt(o,3)),p.computeVertexNormals(),e.add(new Rt(p,bh(14122565,{side:le}))),e}function Id(n,t){let e=new wt,i=new wt,s=new wt,r=new wt,o=new wt;e.add(i,s),i.add(r),s.add(o);let a=n.tracks.map(E=>{let N=E.group.clone();return N.position.set(0,0,E.side*E.offset),e.add(N),N});for(let E of n.root.children)E!==n.turret&&!n.tracks.some(N=>N.group===E)&&r.add(E.clone());for(let E of n.turret.children)E!==n.boom&&o.add(E.clone());let l=n.boom.clone();l.rotation.set(0,0,.035),l.children[n.boom.children.indexOf(n.slide)].position.x=0,s.add(l);let h=Rd(r,-.22*n.tracks[0].offset),c=Rd(o,-.12*n.tracks[0].offset);i.add(h),s.add(c);let u=bv(n);e.add(u.base);let d=a.map((E,N)=>n.tracks[N].bindCopy(E)),f=yo(n,t).map(E=>{let N=E.node===n.turret?s:E.node===n.slide?l:E.node===n.tracks[0].group?a[1]:i,W=E.p.clone();return N===a[1]&&(W.z=-W.z),{...E,node:N,p:W}}),m=new wt,x=n.turret.userData.plateProfile[0],g=Math.max(...x.map(E=>E[2]));m.scale.setScalar(Math.min(1,g/.83)),s.add(m),jt(m,-.12,.16,.03,.83,.09,.46,Fe),Vn(m,-.32,.31,.09,.093,.25,Fe,"y"),Vn(m,-.32,.47,.09,.2,.08,10775625,"y",24),jt(m,-.5,.59,.09,.059,.22,.34,10250315),jt(m,.15,.44,-.055,.075,.47,.07,Fe);let p=jt(m,.16,.67,0,.36,.042,.45,11112813);p.rotation.z=.13,jt(m,.15,.699,.04,.25,.011,.31,15261631).rotation.z=.13;for(let E=0;E<4;E++)jt(m,.11+E*.035,.71+E*.004,.04,.008,.013,.22,9671810);for(let E of[-.56,.32])pn(m,Tt(E,.15,-.16),Tt(E,.78,-.16),.025,Fe);pn(m,Tt(-.56,.78,-.16),Tt(.32,.78,-.16),.03,dn);let y=Pd(m),_={num:"15",title:"\u89C2\u5BDF\u53F0",body:"\u4E0A\u5C42\u7684\u5C0F\u5750\u57AB\u65C1\u6709\u4E00\u5F20\u8BB0\u5F55\u53F0\u3002\u653E\u5927\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7EB8\u9875\u3001\u538B\u6761\u548C\u6CBF\u53F0\u8FB9\u7ED5\u8FC7\u7684\u6276\u624B\u3002",node:m,p:Tt(.15,.7,.04),mesh:y},v=[...u.list,_],w=[f[0],f[2],f[5],...v.filter(E=>["08","09","10","11","12","14","15"].includes(E.num))],S=new hi(new ne,new mr({color:9731428,dashSize:.1,gapSize:.09,transparent:!0,opacity:.72})),T=new Float32Array((5+u.list.length)*2),P=new Float32Array((5+u.list.length)*6);S.geometry.setAttribute("lineDistance",new Me(T,1)),S.geometry.setAttribute("position",new Me(P,3)),e.add(S);let M,b;function D(E,N){if(E===M&&N===b)return;M==="motion"&&(e.rotation.set(0,0,0),d.forEach((O,B)=>O(0,n.tracks[B].xs.map(()=>0)))),M=E,b=N;let W=E==="exploded",J=E==="cut"||E==="motion",k=W?N:0;r.visible=!J,h.visible=J,o.visible=!J,c.visible=J,a[1].visible=!J||E==="motion",u.base.visible=E!=="outside",S.visible=k>.03,i.position.set(-2.4*k,1.95*k,-.72*k),s.position.set(n.turret.position.x+2.1*k,n.turretY+3.85*k,-.2*k),m.visible=E!=="outside",m.position.set(.08+.44*k,-.72*k,.03+1.02*k),a.forEach((O,B)=>{O.position.z=n.tracks[B].side*(n.tracks[B].offset+1.8*k),O.position.x=(B?.3:-.84)*k});let U=0,z=(O,B)=>{O.toArray(P,U*3),B.toArray(P,(U+1)*3),T[U]=0,T[U+1]=O.distanceTo(B),U+=2};z(Tt(0,.82,0),Tt(i.position.x,.82+i.position.y,i.position.z)),z(Tt(s.position.x,n.turretY,0),s.position),z(Tt(s.position.x,s.position.y,0),m.position.clone().add(s.position)),a.forEach((O,B)=>z(Tt(0,.52,n.tracks[B].side*n.tracks[B].offset),Tt(O.position.x,.52,O.position.z)));for(let O of u.list){O.node.position.copy(O.origin).addScaledVector(O.travel,k);let B=O.origin.clone().multiply(u.base.scale).add(u.base.position),C=O.node.position.clone().multiply(u.base.scale).add(u.base.position);z(B,C)}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.lineDistance.needsUpdate=!0,S.geometry.computeBoundingSphere(),e.updateMatrixWorld(!0)}function F(E){for(let N of v)N.mesh.material.emissive.setHex(N.num===E?5125659:0)}function $(E){e.rotation.set(E.roll,0,E.pitch,"YZX"),d.forEach((N,W)=>N(E.travel[W],E.offsets[W])),e.updateMatrixWorld(!0)}return{root:e,pose:D,highlight:F,playback:$,parts:{outside:f,cut:v,exploded:w}}}function Sv(){let n=We.rx*2,t=We.rz*2,e=new fn(n,t,24,16);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=[],r=new Ut;for(let l=0;l<i.count;l++){let h=i.getX(l),c=i.getZ(l);i.setY(l,_r(h+We.x,c+We.z)+.009),r.setHex(l%25%5===0?9995628:11837570),s.push(r.r,r.g,r.b)}e.setAttribute("color",new zt(s,3)),e.computeVertexNormals();let o=new Rt(e,new Ie({vertexColors:!0,roughness:.92,side:le}));o.receiveShadow=!0;let a=new wt;a.add(o);for(let l of[-1.55,1.55]){let h=new Rt(new Ve(.1,.018,t),new Ie({color:11434311}));h.position.x=l,a.add(h)}return a}function Ld(n,t){let e=Sv(),i=P=>document.getElementById(P),s=i("motion-time"),r=i("motion-play"),o=i("motion-graph"),a=o.getContext("2d"),l,h,c,u=1,d=0,f=!1,m=.5,x=1,g=[],p,y=P=>P.toFixed(1)+" s";function _(P){l=P,d=0,u=P.side,x=P.frames.at(-1).t,s.max=x,s.value=0,f=!matchMedia("(prefers-reduced-motion: reduce)").matches,i("clip-type").textContent=P===h?"\u5B9E\u8F66\u8BB0\u5F55":"\u51F8\u53F0\u6F14\u793A",i("motion-source").value=P===h?"record":"demo",w(u),v()}function v(){r.textContent=f?"\u6682\u505C":d>=x?"\u91CD\u64AD":"\u64AD\u653E",r.setAttribute("aria-pressed",String(f))}function w(P){u=P,t(P);for(let F of document.querySelectorAll("[data-wheel-side]"))F.setAttribute("aria-pressed",String(+F.dataset.wheelSide===P));i("wheel-readings").replaceChildren(),g=l.frames[0].offsets[u].map((F,$)=>{let E=document.createElement("div"),N=document.createElement("i"),W=document.createElement("small");return W.textContent=String($+1).padStart(2,"0"),E.append(N,W),i("wheel-readings").append(E),N}),p=document.createElement("canvas"),p.width=o.width,p.height=o.height;let M=p.getContext("2d"),b=o.width,D=o.height;M.fillStyle="#eeeee2",M.fillRect(0,0,b,D),M.strokeStyle="#bdc4af",M.lineWidth=1,M.beginPath();for(let F=0;F<=8;F++)M.moveTo(F*b/8,0),M.lineTo(F*b/8,D);M.moveTo(0,D-5),M.lineTo(b,D-5),M.stroke(),M.beginPath(),l.frames.forEach((F,$)=>{let E=Math.max(...F.offsets[u].map(Math.abs)),N=F.t/x*b,W=D-5-E/.2*(D-10);$?M.lineTo(N,W):M.moveTo(N,W)}),M.strokeStyle="#37685a",M.lineWidth=2,M.stroke(),n()}function S(P,M,b,D,F){h=D?.id===M?D:null,c=ld(P,M,b),i("motion-record-option").disabled=!h,_(F&&h?h:c)}i("motion-source").onchange=P=>_(P.target.value==="record"&&h?h:c);for(let P of document.querySelectorAll("[data-wheel-side]"))P.onclick=()=>w(+P.dataset.wheelSide);r.onclick=()=>{d>=x&&(d=0),f=!f,v(),n()},s.oninput=P=>{d=+P.target.value,f=!1,v(),n()},i("motion-rate").oninput=P=>{m=+P.target.value,i("motion-rate-value").textContent=m+"\xD7",n()};function T(P,M){f&&(d=Math.min(x,d+P*m),d>=x&&(f=!1,v()));let b=hd(l.frames,d);if(M.playback(b),e.visible=Number.isFinite(b.x)&&Number.isFinite(b.z),e.visible){let F=We.x-b.x,$=We.z-b.z,E=Math.cos(b.a),N=Math.sin(b.a);e.position.set(F*E+$*N,-(b.base||0),$*E-F*N),e.rotation.y=b.a}let D=Math.abs(b.speed)*3.6;i("motion-speed").textContent=D.toFixed(1)+" km/h",i("speed-needle").style.transform="rotate("+(-65+Math.min(1,D/10)*130)+"deg)",s.value=d,i("motion-clock").textContent=y(d)+" / "+y(x),a.drawImage(p,0,0),a.fillStyle="#ad572d",a.fillRect(d/x*(o.width-3),0,3,o.height),b.offsets[u].forEach((F,$)=>{g[$].style.height=3+Math.abs(F)*110+"px",g[$].style.background=F<0?"#63908b":"#b36743"})}return{init:S,draw:T,road:e,get side(){return u},get playing(){return f}}}function uc(n,t){let e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("aria-hidden","true"),n.append(i);let s=new L,r=[];function o(h){for(let{button:c,group:u}of r)c.remove(),u.remove();r=h.map(c=>{let u=document.createElementNS(e,"g"),d=document.createElementNS(e,"path"),f=document.createElementNS(e,"circle"),m=document.createElementNS(e,"circle");m.setAttribute("r","6.5"),m.classList.add("pin-halo"),f.setAttribute("r","2.5"),u.append(d,m,f),i.append(u);let x=document.createElement("button");x.type="button",x.className="part-pin";let g=document.createElement("b"),p=document.createElement("span");return g.textContent=c.num,p.textContent=c.title,x.append(g,p),x.setAttribute("aria-label",c.num+" "+c.title),x.title=c.title,x.onclick=()=>t(c.num),n.append(x),{part:c,group:u,line:d,dot:f,halo:m,button:x}})}function a(h){for(let c of r)c.button.setAttribute("aria-pressed",String(c.part.num===h)),c.group.classList.toggle("picked",c.part.num===h)}function l(h,c,u,d){let f=c<(d?610:640);n.classList.toggle("compact-pins",f);let m=[];for(let p of r){s.copy(p.part.p).applyMatrix4(p.part.node.matrixWorld).project(h),p.x=(s.x+1)*c/2,p.y=(1-s.y)*u/2;let y=Math.abs(s.x)>1||Math.abs(s.y)>1||Math.abs(s.z)>1;p.button.hidden=y,p.group.style.display=y?"none":"",y||m.push(p)}m.sort((p,y)=>p.x-y.x);let x=Math.ceil(m.length/2),g=f?7:15;for(let[p,y]of[m.slice(0,x),m.slice(x)].entries()){y.sort((T,P)=>T.y-P.y);let _=d?24:Math.min(u*.34,136),v=u-(d?22:Math.min(u*.25,83)),w=Math.min(f?34:32,(v-_)/Math.max(1,y.length-1)),S=_-w;for(let T=0;T<y.length;T++){let P=y[T],M=f?29:P.button.offsetWidth,b=ue.clamp(P.y,Math.max(_,S+w),v-(y.length-1-T)*w);S=b;let D=p?c-g-M:g,F=d?D:ue.clamp(p?Math.max(c*.66,P.x+32):Math.min(c*.26-M,P.x-M-32),g,c-M-g);P.button.style.transform="translate("+Math.round(F)+"px,"+Math.round(b-P.button.offsetHeight/2)+"px)";let $=p?F:F+M,E=$+(p?-1:1)*9;P.line.setAttribute("d","M"+P.x.toFixed(1)+" "+P.y.toFixed(1)+" L"+E.toFixed(1)+" "+b.toFixed(1)+" H"+$.toFixed(1));for(let N of[P.dot,P.halo])N.setAttribute("cx",P.x),N.setAttribute("cy",P.y)}}}return{set:o,select:a,draw:l}}function Ud(n,t,e){let i=X=>document.getElementById(X),s=i("inspection"),r=i("section-stage"),o=i("part-index"),a=new qi,l=new li(-5,5,4,-4,.1,60);a.add(new Zi(16775390,11646381,1.9));let h=new Ci(16774367,2.1);h.position.set(3,9,5),a.add(h);let c=new Ci(15989759,.95);c.position.set(-4,3,5),a.add(c);let u=new Rt(new fn(80,80),new qa({opacity:.11}));u.rotation.x=-Math.PI/2,u.position.y=-.16,u.receiveShadow=!0,a.add(u),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-8,right:8,bottom:-8,top:8}),h.shadow.normalBias=.035;let d=new WeakMap,f=new Map,m=new L,x=new ie,g,p,y="cut",_="08",v=!1,w=1.31,S=.31,T=1,P=.82,M=.82,b=0,D=0,F=[0,0],$=matchMedia("(prefers-reduced-motion: reduce)"),E,N,W,J,k=Ld(O,X=>{w=X?1.55:-1.55,S=.18,T=1,O()}),U=new wt;a.add(U),U.add(k.road);let z=uc(i("section-pins"),B);function O(){!b&&s.open&&!document.hidden&&(b=requestAnimationFrame(j))}function B(X){let it=p.parts[y].find(H=>H.num===X);if(!it)return;_=X,p.highlight(X),i("wheel-inspect").hidden=X!=="02"&&X!=="03";let st=v?it:p.parts[y];g!==st&&(z.set(v?[it]:p.parts[y]),g=st),z.select(X),v&&(w=X==="09"?2.42:1.37,S=.31),i("part-focus").textContent=v?"\u8FD4\u56DE\u5168\u8F66":"\u90E8\u4EF6\u7279\u5199",i("part-focus").setAttribute("aria-pressed",String(v));for(let H of o.children)H.setAttribute("aria-pressed",String(H.dataset.num===X));i("part-number").textContent=X,i("part-name").textContent=it.title,i("part-description").textContent=it.body,O()}function C(X,it){y=X,v=!1;let st=y==="motion";k.road.visible=st,s.classList.toggle("motion-mode",st),i("motion-tools").hidden=!st,i("motion-panel").hidden=!st,i("section-pins").hidden=st;for(let It of s.querySelectorAll("[data-section]"))It.setAttribute("aria-pressed",String(It.dataset.section===y));if(i("spread-row").hidden=y!=="exploded",i("section-key").hidden=y!=="cut",y==="exploded"&&(M=+i("spread").value/100,P=$.matches?M:0),st){k.init(E,N,W,J,!0),O();return}let H=p.parts[y];o.replaceChildren();for(let It of H){let ht=document.createElement("button"),ut=document.createElement("span");ut.textContent=It.num,ht.type="button",ht.dataset.num=It.num,ht.append(ut,document.createTextNode(It.title)),ht.onclick=()=>B(It.num),o.append(ht)}B(H.some(It=>It.num===it)?it:H[0].num)}function V(){if(y==="motion"){w=k.side?1.55:-1.55,S=.18,T=1,O();return}v&&(v=!1,B(_)),w=y==="exploded"?1.84:1.32,S=y==="exploded"?.44:.3,T=1,O()}function Y(X,it,st,H="cut",It,ht){E=X,N=it,W=st,J=ht;let ut=d.get(X);ut||(ut=Id(X,it),d.set(X,ut)),p&&U.remove(p.root),p=ut,U.add(p.root),i("section-vehicle").textContent=st,s.showModal(),r.prepend(n.domElement),F=[0,0],D=0,C(H,It),V(),O()}function j(X){if(b=0,!s.open||document.hidden)return;let it=r.clientWidth,st=r.clientHeight;if(!it||!st)return;if((it!==F[0]||st!==F[1])&&(n.setSize(it,st,!1),F=[it,st]),y==="exploded"){let K=D?Math.min(.09,(X-D)/1e3):.016666666666666666;P=$.matches?M:ue.damp(P,M,11,K),Math.abs(P-M)<.002&&(P=M)}p.pose(y,P),y==="motion"&&k.draw(D?Math.min(.12,(X-D)/1e3):0,p),D=X,l.position.set(20*Math.cos(w)*Math.cos(S),20*Math.sin(S),20*Math.sin(w)*Math.cos(S)),l.lookAt(0,0,0),l.updateMatrixWorld();let H=1/0,It=-1/0,ht=1/0,ut=-1/0;p.root.traverseVisible(K=>{if(!K.isMesh)return;let at=K.isInstancedMesh?K:K.geometry;at.boundingBox||at.computeBoundingBox();let{min:ot,max:lt}=at.boundingBox;x.multiplyMatrices(l.matrixWorldInverse,K.matrixWorld);for(let Ct of[ot.x,lt.x])for(let xt of[ot.y,lt.y])for(let St of[ot.z,lt.z])m.set(Ct,xt,St).applyMatrix4(x),H=Math.min(H,m.x),It=Math.max(It,m.x),ht=Math.min(ht,m.y),ut=Math.max(ut,m.y)});let ft=it/st,qt=Math.max((It-H)/(ft*(it>610?1.53:1.63)),(ut-ht)/(y==="exploded"?1.74:1.56))/T,kt=(H+It)/2,I=(ht+ut)/2,A=qt;if(y==="motion"&&(m.set(0,.9,0).applyMatrix4(l.matrixWorldInverse),kt=m.x,I=m.y,A=Math.max(1.48,E.tracks[0].group.scale.x*3.6/ft)/T),v){let K=p.parts[y].find(at=>at.num===_);m.copy(K.p).applyMatrix4(K.node.matrixWorld).applyMatrix4(l.matrixWorldInverse),kt=m.x,I=m.y,A=Math.min(qt,Math.max(.76,1.32/ft)/T)}l.left=kt-A*ft,l.right=kt+A*ft,l.bottom=I-A,l.top=I+A,l.updateProjectionMatrix(),n.isPaper?n.drawModel(l,U):n.render(a,l),y!=="motion"&&z.draw(l,it,st,!0),y==="motion"&&k.playing&&O(),y==="exploded"&&P!==M&&O()}function q(X){T=ue.clamp(T*X,.65,2.4),O()}let Q=()=>{let[X,it]=f.values();return X&&it?Math.hypot(X.x-it.x,X.y-it.y):0};r.addEventListener("pointerdown",X=>{X.target.closest("button")||X.button!==0||(r.setPointerCapture(X.pointerId),f.set(X.pointerId,{x:X.clientX,y:X.clientY}))}),r.addEventListener("pointermove",X=>{let it=f.get(X.pointerId);if(!it)return;let st=Q(),H=X.clientX-it.x,It=X.clientY-it.y;if(it.x=X.clientX,it.y=X.clientY,f.size===2){st>0&&q(Q()/st);return}w+=H*.009,S=ue.clamp(S+It*.008,-.32,1.47),O()}),r.addEventListener("lostpointercapture",X=>f.delete(X.pointerId)),r.addEventListener("wheel",X=>{X.preventDefault(),q(Math.exp(-X.deltaY*.0014))},{passive:!1}),r.addEventListener("keydown",X=>{let it={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(!it[X.key])return;X.preventDefault();let[st,H]=it[X.key];w+=st,S=ue.clamp(S+H,-.32,1.47),O()}),i("part-focus").onclick=()=>{v=!v,T=1,B(_),v||V()},i("wheel-inspect").onclick=()=>{C("motion"),V()},i("section-home").onclick=V,i("section-in").onclick=()=>q(1.18),i("section-out").onclick=()=>q(1/1.18);for(let X of s.querySelectorAll("[data-section]"))X.onclick=()=>{y!==X.dataset.section&&(C(X.dataset.section,_),V())};return i("spread").oninput=X=>{M=+X.target.value/100,i("spread-value").textContent=X.target.value+"%",O()},i("section-close").onclick=()=>s.close(),s.addEventListener("keydown",X=>{X.key.toLowerCase()==="e"&&!X.repeat&&(X.preventDefault(),X.stopPropagation(),y==="exploded"?s.close():(C("exploded",_),V()))}),s.addEventListener("close",()=>{cancelAnimationFrame(b),b=0,f.clear(),t.prepend(n.domElement),e()}),document.addEventListener("visibilitychange",()=>{s.open&&(D=0,document.hidden?(cancelAnimationFrame(b),b=0):O())}),new ResizeObserver(O).observe(r),{open:Y,get active(){return s.open}}}var Sh=new Map;function wv(n){return Sh.has(n)||Sh.set(n,new Ie({color:n,roughness:.82})),Sh.get(n)}function Th(n,t,e,i,s,r){let o=new Rt(t,wv(e));return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,n.add(o),o}function At(n,t,e,i,s,r,o,a){return Th(n,new Ve(s,r,o),a,t,e,i)}function Oe(n,t,e,i,s,r,o,a,l=16){return Th(n,new sn(s,r,o,l),a,t,e,i)}function wh(n,t,e,i,s){let r=new L(...t),o=new L(...e),a=o.clone().sub(r),l=Oe(n,0,0,0,i,i,a.length(),s,6);return l.position.copy(r).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),l}function Ms(n){let t=[];for(let i of[...n.children]){if(!i.isMesh)continue;i.updateMatrix();let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix),s.deleteAttribute("uv");let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new Me(r,3)),t.push(s),i.geometry.dispose(),n.remove(i)}if(!t.length)return;let e=new Rt(xs(t),new Ie({vertexColors:!0,roughness:.86}));e.castShadow=e.receiveShadow=!0,n.add(e),t.forEach(i=>i.dispose())}function Tv(n,t){let e=t==="dune"?12626052:t==="basalt"?9805465:12040098,i=5858905;At(n,0,-.17,0,3.4,1.12,2.63,9540999),At(n,0,1.17,0,3.15,1.76,2.34,e);for(let s=0;s<15;s++)for(let r of[-1,1])At(n,-1.5+s*.214,1.15,r*1.186,.032,1.67,.032,10527634);for(let s of[-1.23,1.23])At(n,0,1.8,s,3.2,.12,.06,i),At(n,0,.54,s,3.23,.15,.055,i);At(n,0,2.085,0,3.52,.15,2.68,i);for(let s=0;s<17;s++)At(n,-1.64+s*.202,2.18,0,.06,.038,2.57,9542019);for(let s of[-.72,.72])At(n,s,1.27,-1.23,.75,.62,.075,i),At(n,s,1.28,-1.277,.62,.44,.025,4809316),At(n,s,1.28,-1.298,.032,.44,.018,e),At(n,s,.93,-1.28,.85,.075,.15,i);At(n,1.596,1.1,.11,.07,1.51,.78,i),At(n,1.64,1.45,.11,.05,.37,.6,5137763),At(n,1.7,.4,.1,.52,.17,.95,10987930),At(n,-.75,2.38,.35,.75,.35,.73,e);for(let s=0;s<6;s++)At(n,-.99+s*.1,2.57,.35,.032,.026,.6,i);Oe(n,1.24,2.82,.8,.029,.034,1.42,i),Oe(n,1.24,3.55,.8,.057,.057,.1,13992008)}function Ev(n){for(let e of[-.64,.64])for(let i of[-.64,.64])At(n,e,1.25,i,.1,2.5,.1,7635051),At(n,e,.1,i,.32,.2,.32,11184534);for(let e of[-.64,.64])wh(n,[-.64,.25,e],[.64,2.2,e],.033,7635051),wh(n,[.64,.25,e],[-.64,2.2,e],.033,7635051);At(n,0,2.39,0,1.86,.16,1.84,5858646),Oe(n,0,2.94,0,.7,.72,.99,12696996,24),Oe(n,0,3.49,0,.23,.72,.16,7635051,24),Oe(n,0,2.57,0,.74,.74,.08,7635051,24);for(let e=0;e<9;e++)At(n,.87,.24+e*.255,0,.036,.042,.39,7635051);for(let e of[-.22,.22])At(n,.87,1.31,e,.05,2.56,.047,7635051)}function Dd(n,t,e,i){At(n,t,i*.5,e,i,i,i*.82,10852987);for(let s of[-.32,.32])At(n,t+s*i,i*.51,e,i*.065,i*1.03,i*.85,6581851)}function Av(n,t,e,i,s){let r=new wt;r.position.set(e,n.he(e,i),i),t.add(r),r.rotation.y=Math.atan2(-e,-i),At(r,0,.12,0,1.19,.22,.78,7831148);for(let l of[-1,1])At(r,l*.32,.88,0,.09,1.5,.12,6056025),wh(r,[l*.33,.2,-.33],[l*.33,.96,0],.038,7370852);let o=new wt;o.position.y=1.37,r.add(o);for(let l of[-1,1])for(let[h,c,u]of[[.68,0,4870983],[.6,.04,14595966],[.47,.061,13137986],[.34,.079,15787196],[.2,.097,12543800],[.085,.115,15851433]]){let d=Oe(o,0,.41,l*c,h,h,.035,u,32);d.rotation.x=Math.PI/2}Ms(o),Ms(r);let a=new L(e,r.position.y+1.78,i);return{x:e,z:i,index:s,center:a,pivot:o,down:0}}function Cv(n,t,e,i,s,r){let o=[13082239,11843489,13220251,10926512],a=[10246209,5731694,12160082,6913673],l=r%4,h=[2,3,2,4][l],c=[6,5.6,6.45,5.05][l],u=[5.3,6.1,4.7,5.4][l],d=.48+h*1.5,f=new wt,m=o[l],x=14866364,g=5401449;f.position.set(i,0,s),n.add(f),At(f,0,.14,0,c+.4,.28,u+.4,8752254),At(f,0,d/2+.22,0,c,d,u,m);for(let v of[-1,1]){for(let S=0;S<h;S++){let T=1.12+S*1.5;for(let P=-1;P<=1;P++){let M=P*c*.31;S===0&&P===0?(At(f,M,.95,v*(u/2+.045),.98,1.37,.09,5532e3),At(f,M,1.14,v*(u/2+.1),.73,.68,.04,g)):(At(f,M,T,v*(u/2+.035),1.01,.87,.07,x),At(f,M,T,v*(u/2+.085),.83,.69,.04,g),At(f,M,T,v*(u/2+.12),.045,.7,.035,x))}for(let P of[-u*.26,u*.26])At(f,v*(c/2+.035),T,P,.07,.85,.96,x),At(f,v*(c/2+.08),T,P,.035,.68,.76,g)}if(l===0||l===3)for(let S of[-c*.3,c*.3])At(f,S,.99,v*(u/2+.1),1.34,1.1,.09,x),At(f,S,.99,v*(u/2+.16),1.19,.96,.038,g),At(f,S,1.23,v*(u/2+.19),1.2,.04,.025,x);else if(l===1)for(let S of[-c*.31,c*.31]){At(f,S,2.2,v*(u/2+.18),1.28,.1,.5,x),At(f,S,2.55,v*(u/2+.42),1.29,.06,.07,5860707);for(let T of[-.55,-.18,.18,.55])At(f,S+T,2.4,v*(u/2+.42),.034,.32,.035,5860707)}let w=At(f,0,1.98,v*(u*.5+.24),c*.86,.1,.48,a[l]);if(w.rotation.x=v*.16,At(f,0,1.89,v*(u*.5+.46),c*.86,.14,.055,a[l]),l===0)for(let S=-3;S<=3;S++){let T=At(f,S*c*.108,2.033,v*(u*.5+.24),c*.052,.02,.46,x);T.rotation.x=v*.16,At(f,S*c*.108,1.89,v*(u*.5+.5),c*.052,.14,.018,x)}if(l===2){At(f,0,d+.02,v*(u*.5+.09),c+.08,.19,.17,x);let S=Oe(f,0,d-.4,v*(u*.5+.11),.34,.34,.1,x,24);S.rotation.x=Math.PI/2,At(f,.045,d-.39,v*(u*.5+.17),.14,.035,.025,g),At(f,0,d-.32,v*(u*.5+.17),.032,.18,.025,g)}}if(At(f,0,d+.25,0,c+.24,.17,u+.24,x),At(f,0,d+.36,0,c-.2,.12,u-.2,8423290),At(f,-c*.23,d+.62,u*.16,.98,.45,.78,10658451),(l===1||l===3)&&(Oe(f,c*.2,d+.67,-u*.18,.42,.42,.58,9607564),Oe(f,c*.2,d+.99,-u*.18,.22,.48,.12,7568497)),i===-8&&s===-8){let v=d+.42;At(f,0,v+1.3,.65,1.72,2.6,1.55,13285277),At(f,0,v+2.59,.65,1.92,.18,1.76,x);let w=Oe(f,0,v+3.25,.65,.08,1.38,1.22,6849655,4);w.rotation.y=Math.PI/4;for(let S of[-1,1]){let T=.65+S*.805;for(let[P,M,b]of[[.68,0,5795425],[.59,.04,15524029]]){let D=Oe(f,0,v+1.6,T+S*M,P,P,.06,b,32);D.rotation.x=Math.PI/2}for(let P=0;P<12;P++){let M=P*Math.PI/6,b=At(f,Math.sin(M)*.49,v+1.6+Math.cos(M)*.49,T+S*.09,.035,.083,.032,5465689);b.rotation.z=-M}At(f,.12,v+1.62,T+S*.12,.28,.044,.027,g),At(f,-.035,v+1.78,T+S*.12,.042,.37,.027,g).rotation.z=.18}}Ms(f);let p=new Nn().setFromObject(f),y={x:i,z:s,hx:c/2+.16,hz:u/2+.3,r:Math.hypot(c,u)/2,height:p.max.y,object:f,bounds:p};t.push(y),e.push(y);let _=new wt;if(_.position.set(i+c*.5+.55,0,s+u*.26),n.add(_),Oe(_,0,1.26,0,.047,.064,2.52,5860448,8),At(_,.18,2.52,0,.44,.08,.09,5860448),At(_,.38,2.48,0,.31,.11,.2,15062697),l===0||l===2){let v=-u*.65;At(_,-.3,.12,v,.95,.24,1.1,9933955),Oe(_,-.3,.72,v,.085,.1,1.02,7629394,8),Th(_,new fr(.67,1),l===2?8557436:8885621,-.3,1.59,v).scale.set(.86,1.3,.9)}Ms(_)}function Rv(n,t,e){let i=new wt;i.position.set(8,0,8),n.add(i),Oe(i,0,.12,0,1.52,1.62,.22,11050112,16),Oe(i,0,.26,0,1.34,1.4,.16,14273712,16),Oe(i,0,.35,0,1.18,1.18,.05,7774107,24),Oe(i,0,.89,0,.22,.34,1.1,11970948,8),Oe(i,0,1.5,0,.7,.2,.25,13813415,16),Oe(i,0,1.82,0,.09,.15,.46,7838865,12),Ms(i);let s={x:8,z:8,r:1.6,height:2.05,object:i};t.push(s),e.push(s);for(let r of[-3.35,3.35]){let o=new wt;o.position.set(8+r,0,8),n.add(o);for(let a of[-.64,.64])At(o,0,.26,a,.34,.5,.15,6649448);for(let a of[-.18,0,.18])At(o,a,.51,0,.14,.085,1.79,10518878);At(o,Math.sign(r)*.25,.76,0,.08,.32,1.8,10518878),Ms(o),e.push({x:8+r,z:8,r:.83})}}function Eh(n,t){let e=new wt,i=[],s=[],r=[];if(t==="city"){let h=0;for(let c of[-24,-8,8,24])for(let u of[-24,-8,8,24]){let d=(h+++(c+24)/16)%4;c===8&&u===8?Rv(e,s,i):Cv(e,s,i,c,u,d)}}(t==="city"?[]:t==="dune"?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:t==="basalt"?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]]).forEach(([h,c,u],d)=>{let f=new wt;f.position.set(h,n.he(h,c)-.06,c),f.rotation.y=.4+d*.83,u?Ev(f):Tv(f,t),u||(Dd(f,-2.08,.85,.64),Dd(f,-2.57,.45,.42)),Ms(f),e.add(f);let m=u?1.25:2.3;i.push({x:h,z:c,r:m}),s.push({x:h,z:c,r:m,height:u?3.58:2.45,base:f.position.y,object:f})}),(t==="city"?[[12,.2],[-15,11],[18,-4],[-3,-20],[3,18],[30,19],[-24,3]]:[[7,.3],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]]).forEach(([h,c],u)=>{let d=Av(n,e,h,c,u+1);r.push(d),i.push({x:h,z:c,r:.82})});for(let h of s)h.bounds??=new Nn().setFromObject(h.object);n.stones.push(...i);function l(h){let c=!1;for(let u of r){u.down=Math.max(0,u.down-h);let d=u.down>.55?-1.4:0,f=ue.damp(u.pivot.rotation.x,d,10,h);u.pivot.rotation.x=Math.abs(f-d)<.001?d:f,(u.down>0||u.pivot.rotation.x!==d)&&(c=!0)}return c}return{group:e,targets:r,buildings:s,obstacles:i,update:l,dispose(){e.traverse(h=>{h.geometry?.dispose(),h.material?.vertexColors&&h.material.dispose()})}}}function Nd(){let n=new wt;for(let t=0;t<2;t++){let e=[],i=[];for(let o=0;o<=112;o++){let a=o/112*Math.PI*2,l=t?68:88,h=(t?2:5)+Math.sin(a*7+.6)*2+Math.sin(a*17+1.1)*1.5+Math.sin(a*31)*.6;e.push(l*Math.cos(a),-9,l*Math.sin(a),l*Math.cos(a),h,l*Math.sin(a)),o&&i.push(2*o-2,2*o,2*o-1,2*o,2*o+1,2*o-1)}let r=new ne;r.setAttribute("position",new zt(e,3)),r.setIndex(i),n.add(new Rt(r,new xe({color:t?12040097:13224118,side:le,fog:!1})))}return n}var Sr=new L(0,1,0),bs=(n,t=1)=>new xe({color:n,transparent:t<1,opacity:t,depthWrite:t===1}),zd=new Ie({color:12949068,metalness:.32,roughness:.49}),Pv=bs(6703663),Iv=bs(15979401);function Lv(){let n=new wt,t=new Rt(new sn(.071,.089,.27,12,1,!0),zd);n.add(t);let e=new Rt(new sn(.094,.094,.034,12),zd);e.position.y=-.14,n.add(e);let i=new Rt(new sn(.057,.057,.013,12),Pv);i.position.y=.126,n.add(i);let s=new Rt(new Yi(.064,.009,5,14),Iv);return s.rotation.x=Math.PI/2,s.position.y=.135,n.add(s),n}function Uv(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d");for(let i=0;i<12;i++){let s=i*2.4,r=i?10+i%4*3:0,o=48+Math.cos(s)*r,a=48+Math.sin(s)*r,l=19+i%3*4,h=t.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,"rgba(255,255,255,.78)"),h.addColorStop(.52,"rgba(255,255,255,.46)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(o-l,a-l,l*2,l*2)}let e=new Fn(n);return e.colorSpace=ge,e}function Fd(n,t,e){let i=new wt;n.add(i);let s=new pr(.11,10,8),r=new sn(.042,.005,.8,7),o=new Ha(1),a=new ka(1,1,7),l=new Wa(.77,1,36),h=new fn(1,1),c=Uv(),u=Lv(),d=bs(16771493),f=bs(16166229),m=[],x=[],g=[],p=matchMedia("(prefers-reduced-motion: reduce)"),y=9,_=!0,v=0,w=0,S=!1;function T(k,U,z,O,B,C,V,Y=!1){let j=new to({map:c,color:z,transparent:!0,opacity:V,depthWrite:!1,rotation:Math.random()*6.28,blending:Y?rr:Vi}),q=new Ua(j);q.position.copy(k),q.scale.setScalar(O),i.add(q),g.push({o:q,v:U,life:C,size:O,growth:B,alpha:V,age:0})}function P(k,U,z,O,B,C){let V=new Rt(a,bs(B,.98));V.quaternion.setFromUnitVectors(Sr,U),V.position.copy(k).addScaledVector(U,z*.45),V.scale.set(O,z,O),i.add(V),g.push({o:V,v:U.clone().multiplyScalar(.8),age:0,life:C,alpha:.98})}function M(k,U,z,O){let B=new L,C=new wn().setFromUnitVectors(Sr,U);for(let V=0;V<(p.matches?Math.ceil(z*.45):z);V++){let Y=V*2.4+Math.random()*.38,j=(.4+Math.random())*O;B.set(Math.cos(Y)*j,1.5+Math.random()*3,Math.sin(Y)*j).applyQuaternion(C);let q=new Rt(o,bs(V%2?16757067:16770977,.95));q.position.copy(k),q.scale.set(.035,.14+Math.random()*.17,.035),q.quaternion.setFromUnitVectors(Sr,B.clone().normalize()),i.add(q),g.push({o:q,v:B.clone(),age:0,life:.27+Math.random()*.27,gravity:4,alpha:.95})}}function b(k,U){let z=k.clone().addScaledVector(U,.27),O=new wn().setFromUnitVectors(Sr,U);for(let B=0;B<5;B++){let C=B*Math.PI*.4,V=new L(Math.cos(C)*.45,1,Math.sin(C)*.45).normalize().applyQuaternion(O);P(k,V,.58+B*.08,.16,16749110,.15)}P(k,U,1.38,.2,16771236,.12),T(z,U.clone().multiplyScalar(2.4),16750653,1.2,5,.18,.96),T(z,U.clone().multiplyScalar(3.5),16770716,.9,2,.13,1,!0),M(z,U,14,2.05);for(let B=0;B<(p.matches?3:6);B++){let C=U.clone().multiplyScalar(.7+B*.38);C.y+=.45+Math.random()*.35,C.z+=Math.random()*.52-.26,T(z,C,B%2?8423038:11118488,.56+B*.05,1.54,1+B*.12,.67)}}function D(k,U){let z=k.orb.position,O=k.kind==="ground",B=O?new L(U.he(z.x-.15,z.z)-U.he(z.x+.15,z.z),.3,U.he(z.x,z.z-.15)-U.he(z.x,z.z+.15)).normalize():k.axis.clone().negate(),C=z.clone().addScaledVector(B,.08),V=new wn().setFromUnitVectors(Sr,B);for(let j=0;j<5;j++){let q=j*2.4,Q=new L(Math.cos(q)*.8,.67+j%2*.35,Math.sin(q)*.8).normalize().applyQuaternion(V),X=C.clone().addScaledVector(Q,.17);P(X,Q,.72+j%3*.3,.2,16163648,.18),T(X,Q.clone().multiplyScalar(1.45),j%2?16756034:15168297,1.28,2.9,.37,.97)}T(C,new L(0,.8,0),15964731,1.5,5.5,.33,.98),T(C,new L(0,.64,0),16769957,.88,4,.19,1,!0),M(C,B,O?19:14,3.8);let Y=p.matches?5:11;for(let j=0;j<Y;j++){let q=j/Y*Math.PI*2,Q=.56+Math.random()*1.4,X=new L(Math.cos(q)*Q,.54+Math.random()*1.55,Math.sin(q)*Q);T(C,X,j%3===0?6975593:O?11574141:10658971,.67+Math.random()*.44,2.1,1.25+Math.random()*.73,.77)}if(O){let j=new Rt(h,new xe({map:c,color:5328195,transparent:!0,depthWrite:!1,opacity:.54}));j.position.set(z.x,U.he(z.x,z.z)+.042,z.z),j.quaternion.setFromUnitVectors(new L(0,0,1),B),j.scale.setScalar(2.15),i.add(j),g.push({o:j,v:new L,age:0,life:3.6,alpha:.54});let q=new Rt(l,bs(11113843,.46));q.material.side=le,q.position.copy(z),q.position.y=U.he(z.x,z.z)+.05,q.quaternion.setFromUnitVectors(new L(0,0,1),B),i.add(q),g.push({o:q,v:new L,size:.2,growth:3.6,age:0,life:.59,alpha:.46})}}function F(k,U,z,O){let B=C=>{let V=k.x+C*U.x,Y=k.z+C*U.z;return Math.abs(V)<=z.extent&&Math.abs(Y)<=z.extent&&k.y+C*U.y<=z.he(V,Y)+.025};for(let C=.28;C<=O+.28;C+=.28){let V=Math.min(O,C);if(!B(V))continue;let Y=Math.max(0,V-.28);for(let j=0;j<5;j++){let q=(V+Y)/2;B(q)?V=q:Y=q}return V}return 1/0}function $(k,U){let z=t.mouth.getWorldPosition(new L),O=new L(1,0,0).transformDirection(t.mouth.matrixWorld),B=new Ei(z,O),C=F(z,O,U,43),V=new L,Y=Math.min(43,C),j=Number.isFinite(C)?"ground":"miss",q;for(let Q of k.buildings)if(B.intersectBox(Q.bounds,V)){let X=V.distanceTo(z);X<Y&&(Y=X,j="building")}for(let Q of k.targets)if(Q.down<=.18&&B.intersectSphere(new ai(Q.center,.72),V)){let X=V.distanceTo(z);X<Y&&(Y=X,j="target",q=Q)}return{start:z,axis:O,dist:Y,kind:j,hit:q}}function E(k,U){if(y<.62)return!1;let z=$(k,U),O=new Rt(s,d),B=new Rt(r,f);return O.position.copy(z.start),B.position.copy(z.start),B.quaternion.setFromUnitVectors(Sr,z.axis),i.add(O,B),m.push({...z,orb:O,trail:B,d:0,number:++v}),y=0,_=!1,S=!1,b(z.start,z.axis),e("\u53D1\u5C04",v,w),!0}function N(){let k=u.clone();k.position.copy(t.ejection.getWorldPosition(new L)),i.add(k);let U=new L(-.72,1.8,-2.65).applyQuaternion(t.turret.getWorldQuaternion(new wn));x.push({o:k,v:U,age:0,bounce:0}),S||e("\u5DF2\u629B\u58F3",v,w)}function W(k,U,z){y+=k;let O=y<.07?y/.07:y<.42?Math.pow(1-(y-.07)/.35,2):0;t.slide.position.x=-Math.min(.34,t.mouth.position.x*.22)*O,t.portLid.rotation.x=y>.1&&y<.49?Math.sin((y-.1)/.39*Math.PI)*1.6:0,!_&&y>=.19&&(N(),_=!0);for(let B=m.length-1;B>=0;B--){let C=m[B];C.d=Math.min(C.dist,C.d+k*23),C.orb.position.copy(C.start).addScaledVector(C.axis,C.d),C.trail.position.copy(C.orb.position).addScaledVector(C.axis,-.4),!(C.d<C.dist)&&(C.number===v&&(S=!0),C.kind!=="miss"&&D(C,z),C.hit&&C.hit.down===0&&(C.hit.down=3.8,w++),e(C.hit?"\u547D\u4E2D\u9776\u6807 "+String(C.hit.index).padStart(2,"0"):{ground:"\u5730\u9762\u7206\u70B9",building:"\u547D\u4E2D\u5EFA\u7B51",miss:"\u98DE\u51FA\u8BD5\u9A8C\u533A"}[C.kind],v,w),i.remove(C.orb,C.trail),m.splice(B,1))}for(let B=x.length-1;B>=0;B--){let C=x[B];if(C.age+=k,C.bounce<2){C.v.y-=k*5.6,C.o.position.addScaledVector(C.v,k),C.o.rotation.x+=k*8,C.o.rotation.z+=k*5;let V=z.he(C.o.position.x,C.o.position.z)+.08;C.o.position.y<V&&(C.o.position.y=V,C.v.y=Math.abs(C.v.y)*.24,C.v.x*=.45,C.v.z*=.45,C.bounce++,C.bounce===2&&(C.o.rotation.z=Math.PI/2))}C.age>4&&(C.o.scale.setScalar(Math.max(0,1-(C.age-4)*2)),C.age>4.5&&(i.remove(C.o),x.splice(B,1)))}for(let B=g.length-1;B>=0;B--){let C=g[B];if(C.age+=k,C.age>=C.life){i.remove(C.o),C.o.material.dispose(),g.splice(B,1);continue}C.gravity&&(C.v.y-=C.gravity*k),C.o.position.addScaledVector(C.v,k),C.o.material.opacity=C.alpha*(1-C.age/C.life),C.size&&C.o.scale.setScalar(C.size+C.age*C.growth)}}function J(){for(let k of m)i.remove(k.orb,k.trail);for(let k of x)i.remove(k.o);for(let k of g)i.remove(k.o),k.o.material.dispose();m.length=x.length=g.length=0,_=!0,y=9,t.slide.position.x=t.portLid.rotation.x=0}return{fire:E,update:W,clear:J,group:i,useMachine(k){J(),t=k},get active(){return y<.62||m.length>0||x.length>0||g.length>0},get lastCase(){return x.at(-1)?.o},get recoil(){return y<.3?Math.max(0,1-y/.3):0},get age(){return y}}}function Od(){let n=document.createElement("canvas"),t=n.getContext("2d"),e=new L,i=new ie,s=new ie,r=new ie,o=new ie,a=new L,l=new Wt,h=new L(-.4,.9,-.6).normalize(),c=new Ut,u=1,d=1,f=-1e3,m=new WeakMap,x=(v,w,S)=>(e.set(v,w,S).applyMatrix4(i),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]);function g(v){if(m.has(v))return m.get(v);let w=v.attributes.position,S=v.index,T=v.attributes.color,P=S?S.count:w.count,M=[];for(let b=0;b<P;b+=3){let D=[0,1,2].map($=>S?S.getX(b+$):b+$),F=D.map($=>new L().fromBufferAttribute(w,$));a.subVectors(F[1],F[0]).cross(e.subVectors(F[2],F[0])).normalize(),M.push({pts:F,normal:a.clone(),col:T?new Ut().fromBufferAttribute(T,D[0]):null})}return m.set(v,M),M}function p(v,w,S,T,P){if(!P.force&&performance.now()-f<48)return;f=performance.now(),t.clearRect(0,0,u,d);let{p:M,route:b,cursor:D,target:F,showRoute:$,showContours:E,field:N,effects:W}=P,J=T.he(M.x,M.z),k=E?T.charts.chart:T.charts.plain;if(P.overview){let Y=d/(w.top-w.bottom),j=T.span*Y;t.drawImage(k,(u-j)/2,(d-j)/2,j,j);for(let q of N.buildings){let Q=u/2+q.x*Y,X=d/2+q.z*Y,it=(q.hx??q.r*.72)*Y,st=(q.hz??q.r*.64)*Y;t.fillStyle="#7f8a76",t.fillRect(Q-it,X-st,2*it,2*st),t.fillStyle="#adb29c",t.fillRect(Q-it+1,X-st+1,Math.max(1,2*it-2),Math.max(1,2*st-2))}P.night.enabled&&(t.fillStyle="#172c4c75",t.fillRect((u-j)/2,(d-j)/2,j,j));return}v.updateMatrixWorld(!0),i.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);let U=w.isPerspectiveCamera;if(U){let Y=t.createLinearGradient(0,0,0,d);Y.addColorStop(0,"#bdcdc6"),Y.addColorStop(.6,"#e8e8d6"),Y.addColorStop(1,"#e5dfc7"),t.fillStyle=Y,t.fillRect(0,0,u,d);let j=new L;w.getWorldDirection(j);let q=x(w.position.x+j.x*100,w.position.y,w.position.z+j.z*100)[1];t.beginPath(),t.moveTo(0,d);for(let Q=0;Q<=40;Q++){let X=Q/40;t.lineTo(X*u,q-d*(.035+.022*Math.sin(X*22+M.a*2)+.014*Math.cos(X*47+M.a*5)))}t.lineTo(u,d),t.fillStyle="#b7b9a5",t.fill(),t.fillStyle="#e2ddc7",t.fillRect(0,q,u,d-q)}let z=U?32:16,O=T.span/z,B=k.width/z;function C(Y,j,q,Q,X,it){t.save(),t.beginPath(),t.moveTo(Y[0],Y[1]),t.lineTo(j[0],j[1]),t.lineTo(q[0],q[1]),t.closePath(),t.clip();let st=it?-1:1;t.transform(st*(j[0]-Y[0])/B,st*(j[1]-Y[1])/B,st*(q[0]-Y[0])/B,st*(q[1]-Y[1])/B,Y[0],Y[1]);let H=it?-B:0;t.drawImage(k,Q+H,X+H,B,B,H,H,B,B),t.restore()}let V=Array.from({length:z+1},(Y,j)=>Array.from({length:z+1},(q,Q)=>{let X=Q*O-T.extent,it=j*O-T.extent;return x(X,T.he(X,it),it)}));for(let Y=0;Y<z;Y++)for(let j=0;j<z;j++){let q=V[Y][j],Q=V[Y][j+1],X=V[Y+1][j],it=V[Y+1][j+1];U&&[q,Q,X,it].some(st=>st[2]<=-1||st[2]>1)||[q,Q,X,it].every(st=>st[0]<-1)||[q,Q,X,it].every(st=>st[0]>u+1)||[q,Q,X,it].every(st=>st[1]<-1)||[q,Q,X,it].every(st=>st[1]>d+1)||(C(q,Q,X,j*B,Y*B,!1),C(it,X,Q,(j+1)*B,(Y+1)*B,!0))}if($&&!U){t.beginPath();let Y=x(M.x,J+.07,M.z);t.moveTo(Y[0],Y[1]);for(let q=D;q<b.length;q++){let Q=b[q],X=x(Q.x,T.he(Q.x,Q.z)+.07,Q.z);t.lineTo(X[0],X[1])}t.strokeStyle="#ad612e",t.setLineDash([5,4]),t.lineWidth=1.3,t.stroke(),t.setLineDash([]);let j=x(F.x,T.he(F.x,F.z),F.z);t.fillStyle="#ac542e",t.fillRect(j[0],j[1]-16,1.5,16),t.beginPath(),t.moveTo(j[0],j[1]-16),t.lineTo(j[0]+9,j[1]-13),t.lineTo(j[0],j[1]-10),t.fill()}if(!U){let Y=x(M.x,J,M.z);t.beginPath(),t.ellipse(Y[0],Y[1],2.5*d/(w.top-w.bottom),.75*d/(w.top-w.bottom),0,0,Math.PI*2),t.fillStyle="#3f462e34",t.fill()}_([N.group,S.root,W.group,P.ghost,P.night.group],w,N.group,M),P.night.paper(t,w,u,d,M)}function y(v,w){w.updateMatrixWorld(!0),i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),t.clearRect(0,0,u,d),_([w],v)}function _(v,w,S,T){let P=w.isPerspectiveCamera,M=[];for(let b of v)b.traverseVisible(D=>{if(!S&&D.isLineSegments&&D.material.isLineDashedMaterial){let N=D.geometry.attributes.position;r.multiplyMatrices(i,D.matrixWorld);for(let W=0;W+1<N.count;W+=2){let J=[W,W+1].map(k=>(e.fromBufferAttribute(N,k).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]));M.push([J,(J[0][2]+J[1][2])/2,D.material.color.getStyle(),D.material.opacity])}return}if(D.isSprite){let N=D.getWorldPosition(new L),W=x(N.x,N.y,N.z);if(W[2]<-1||W[2]>1)return;let J=new L().setFromMatrixColumn(w.matrixWorld,0),k=N.clone().addScaledVector(J,D.scale.x*.5),U=Math.abs(x(k.x,k.y,k.z)[0]-W[0]);U>.1&&M.push([null,W[2],D.material.color.getStyle(),D.material.opacity,W,U]);return}if(!D.isMesh||D.userData.fineTrackDetails||D.material.map&&!D.material.vertexColors)return;let F=D.getWorldPosition(e);if(b===S&&Math.hypot(F.x-T.x,F.z-T.z)>(P?45:23))return;let $=g(D.geometry),E=D.isInstancedMesh?D.count:1;for(let N=0;N<E;N++){D.isInstancedMesh?(D.getMatrixAt(N,o),s.multiplyMatrices(D.matrixWorld,o)):s.copy(D.matrixWorld),r.multiplyMatrices(i,s),l.getNormalMatrix(s);for(let W of $){let J=W.pts.map(U=>(e.copy(U).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]));if(P&&J.some(U=>U[2]<=-1||U[2]>1)||J.every(U=>U[0]<0)||J.every(U=>U[0]>u)||J.every(U=>U[1]<0)||J.every(U=>U[1]>d))continue;let k=(J[1][0]-J[0][0])*(J[2][1]-J[0][1])-(J[1][1]-J[0][1])*(J[2][0]-J[0][0])>=0;k&&D.material.side!==le||(a.copy(W.normal).applyNormalMatrix(l),k&&a.negate(),c.copy(W.col||D.material.color).multiplyScalar(.72+.62*Math.max(0,a.dot(h))),M.push([J,(J[0][2]+J[1][2]+J[2][2])/3,c.getStyle(),D.material.opacity]))}}});M.sort((b,D)=>D[1]-b[1]);for(let[b,,D,F,$,E]of M){if(t.globalAlpha=F,!b){let N=t.createRadialGradient($[0],$[1],0,$[0],$[1],E);N.addColorStop(0,D),N.addColorStop(1,"transparent"),t.fillStyle=N,t.fillRect($[0]-E,$[1]-E,2*E,2*E);continue}if(b.length===2){t.strokeStyle=D,t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(...b[0].slice(0,2)),t.lineTo(...b[1].slice(0,2)),t.stroke(),t.setLineDash([]);continue}t.fillStyle=t.strokeStyle=D,t.lineWidth=.43,t.beginPath(),t.moveTo(b[0][0],b[0][1]),t.lineTo(b[1][0],b[1][1]),t.lineTo(b[2][0],b[2][1]),t.closePath(),t.fill(),t.stroke()}t.globalAlpha=1}return{isPaper:!0,domElement:n,draw:p,drawModel:y,setSize(v,w){u=v,d=w,n.width=u,n.height=d}}}var gt=n=>document.getElementById(n),rn=gt("stage"),pc=gt("map"),Bd=gt("profile"),ye=new qi,Uh=new li(-6,6,5,-5,.1,115),mn=new Qe(67,1,.045,180),be=Uh,To=0,di=null,Ph=!0,kd=gt("loading-view");function Zd(){!To&&!document.hidden&&(To=requestAnimationFrame(jv))}function Ce(){Ph=!0,Zd()}var Be;try{Be=new jr({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Be.setPixelRatio(Math.min(devicePixelRatio||1,2)),Be.shadowMap.enabled=!0,Be.shadowMap.type=Jl,Be.setClearColor(15657694,0)}catch{Be=Od()}rn.appendChild(Be.domElement);ye.fog=new Ia(15657694,25.5,44);var Jd=new Zi(16776432,9672331,1.8);ye.add(Jd);var ti=new Ci(16775919,2);ti.castShadow=!0;ti.shadow.mapSize.set(1536,1536);Object.assign(ti.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:48});ti.shadow.normalBias=.025;ti.shadow.bias=-22e-5;ye.add(ti,ti.target);var gc=cd(),xc=new Map,Ii="atlas",se=br(!!Be.isPaper),Er=new Map([["atlas",se]]);ye.add(se.root);var Es=Nd();Es.visible=!1;ye.add(Es);var Ke,Dh,Gn=3,An=0,Cn=Fd(ye,se,(n,t,e)=>{gt("shot-count").textContent="\u53D1\u5C04 "+t+" \xB7 \u4E2D\u9776 "+e,gt("shot-notice").textContent=n});function $d(){Ke&&Cn.fire(Ke,fe)&&Ce()}function $i(n,t){Ce(),An=Math.round(n>=-180&&n<=180?n:((n+180)%360+360)%360-180),Gn=ue.clamp(Math.round(t),-12,30),gt("angle").value=Gn,gt("traverse").value=An,gt("angle-out").textContent=(Gn>0?"+":"")+Gn+"\xB0",gt("traverse-out").textContent=(An>0?"+":"")+An+"\xB0",gt("visor-angle").textContent=gt("angle-out").textContent,se.boom.rotation.z=ue.degToRad(Gn),se.turret.rotation.y=-ue.degToRad(An),se.root.updateMatrixWorld(!0)}var fe,vn="ridge",ei="auto",Ki=matchMedia("(prefers-reduced-motion: reduce)").matches,rt={x:-8,z:1.6,a:-.09,speed:0,turn:0,pitch:0,roll:0},Kd=0,jd=0,we,gn=[],Pi=1,Vd=0,fc=-1,Dv=[{x:21,z:-4},{x:20,z:-23},{x:-8,z:-22},{x:-23,z:2},{x:-9,z:24},{x:23,z:17}],ji=new wt;ye.add(ji);var Ss,_c=new wt,Qd=new Rt(new sn(.025,.032,1.47,7),new Ie({color:5331007}));Qd.position.y=.72;_c.add(Qd);var Ao=new fs;Ao.moveTo(0,0);Ao.lineTo(.7,-.17);Ao.lineTo(0,-.37);Ao.closePath();var tp=new Rt(new dr(Ao),new xe({color:12934444,side:le}));tp.position.y=1.45;_c.add(tp);ji.add(_c);var Nv=new mr({color:12345388,dashSize:.34,gapSize:.22,transparent:!0,opacity:.83}),Nh=new wt;ye.add(Nh);var Ts=[[],[]],wr,zv=new zn({color:6645574,transparent:!0,opacity:.35}),Ih=Ts.map(()=>{let n=new ur(new ne,zv);return Nh.add(n),n}),Gt={az:-1.05,el:.46,zoom:1,view:"iso"},Tr=gt("driving-screen"),Cs=rn.closest(".drawing"),Fv=Cs.parentNode,Ov=Cs.nextElementSibling,ep=gt("overview-ink"),Bv={ridge:"\u4E18\u9675",dune:"\u6C99\u4E18",basalt:"\u783E\u539F",city:"\u57CE\u5E02"},zh=od(Cs.querySelector(".command-bar"),()=>{qe.clear(),Ji=-1,Ce()}),So=null,qe=new Set,Rn=new Map,jn={w:1,h:1,span:8},dc=0,Ar=!1,Mo={t:0,x:0,y:0},Gd=0,Ji=0,Qn=ue.clamp,Ah=n=>Math.atan2(Math.sin(n),Math.cos(n)),Is=(n,t,e)=>document.querySelectorAll(n).forEach(i=>i.setAttribute("aria-pressed",String(i.dataset[t]===e))),Eo=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Hd={iso:[-1.05,.46],side:[-Math.PI/2,.12],top:[-Math.PI/2,1.56]};function Cr(n){Ce();let t=n==="seat",e=n==="overview";Gt.view=n,be=t?mn:Uh,Cs.classList.toggle("in-seat",t),Cs.classList.toggle("in-overview",e),Es.visible=t,gt("cockpit").hidden=!t,ep.hidden=gt("overview-title").hidden=!e,Rr(),Hd[n]&&([Gt.az,Gt.el]=Hd[n]),Is("[data-view]","view",n),gt("view-code").textContent={iso:"\u7B49\u8F74",side:"\u4FA7\u89C6",top:"\u4FEF\u89C6",seat:"\u7B2C\u4E00\u4EBA\u79F0",overview:"\u5168\u5C40\u89C6\u89D2"}[n],gt("view-hint").textContent=e?"\u70B9\u51FB\u573A\u5730\u8BBE\u7F6E\u822A\u70B9":t?Eo?"\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u70B9\u6309\u94AE\u5F00\u70AE":"\u62D6\u52A8\u65CB\u8F6C\u70AE\u5854\u548C\u8C03\u6574\u4FEF\u4EF0 \xB7 F \u5F00\u70AE":Eo?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9",ye.fog.near=e?110:t?26:25.5,ye.fog.far=e?150:t?85:44}function Rr(){document.querySelector(".touchpad").hidden=!(Eo&&ei==="manual"),gt("quick-fire").hidden=!(Eo&&(ei==="manual"||Gt.view==="seat")&&Gt.view!=="overview"),gt("drive-state").textContent=ei==="auto"?"\u81EA\u52A8\u5DE1\u822A":"\u624B\u52A8\u9A7E\u9A76"}function np(){let n=Tr.open,t=gt("expand-drive");t.setAttribute("aria-expanded",String(n)),t.setAttribute("aria-label",n?"\u9000\u51FA\u653E\u5927\u9A7E\u9A76":"\u653E\u5927\u9A7E\u9A76"),t.title=t.getAttribute("aria-label"),t.querySelector("use").setAttribute("href",n?"#icon-contract":"#icon-expand"),document.documentElement.classList.toggle("drive-expanded",n),Rr(),Ro()}gt("expand-drive").onclick=()=>{if(Tr.open){Tr.close();return}So={left:window.scrollX,top:window.scrollY},Tr.append(Cs),Tr.showModal(),np(),rn.focus({preventScroll:!0})};Tr.addEventListener("close",()=>{Fv.insertBefore(Cs,Ov),qe.clear(),Rn.clear(),np(),gt("expand-drive").focus({preventScroll:!0}),So&&window.scrollTo(So.left,So.top),So=null});function ip(n){Ce(),ei=n,qe.clear(),Is("[data-drive]","drive",n),Rr(),n==="auto"&&we&&As(we,!1)}function ni(n){Ce(),Ki=n,gt("pause").querySelector("use").setAttribute("href",n?"#icon-play":"#icon-pause"),gt("pause").querySelector("span").textContent=n?"\u7EE7\u7EED":"\u6682\u505C",gt("pause").setAttribute("aria-pressed",String(n)),Rr()}function As(n,t=!0){Ce();let e={x:Qn(n.x,-Le,Le),z:Qn(n.z,-Le,Le)};t&&Vd++,gn=oh(Dh,rt,e),we=gn.at(-1),Pi=Math.min(1,gn.length-1);let i=[];for(let s=1;s<gn.length;s++){let r=gn[s-1],o=gn[s],a=Math.max(1,Math.ceil(Math.hypot(r.x-o.x,r.z-o.z)/.33));for(let l=0;l<=a;l++){let h=l/a,c=ue.lerp(r.x,o.x,h),u=ue.lerp(r.z,o.z,h);i.push(new L(c,fe.he(c,u)+.055,u))}}Ss&&(ji.remove(Ss),Ss.geometry.dispose()),i.length>1?(Ss=new ur(new ne().setFromPoints(i),Nv),Ss.computeLineDistances(),ji.add(Ss)):Ss=null,_c.position.set(we.x,fe.he(we.x,we.z),we.z),gt("wp").textContent="WP-"+String(Vd).padStart(2,"0"),Ji=-1}var kv=[{x:25,z:0},{x:32,z:16},{x:0,z:16},{x:0,z:-16},{x:-24,z:-16},{x:-16,z:12}];function Rs(){if(on.active||yn.active){As(on.goal||yn.goal);return}if(ke.running){As(ke.goal());return}let n=vn==="city"?kv:Dv;fc=(fc+1)%n.length,As(n[fc])}var Wd;function sp(n){ei="auto",qe.clear(),Is("[data-drive]","drive",ei),Rr(),As(n),ni(!1);let t=gt("nav-notice");clearTimeout(Wd),t.hidden=Math.hypot(n.x-we.x,n.z-we.z)<.02,t.hidden||(Wd=setTimeout(()=>{t.hidden=!0},3200))}function Co(n){n!==vn&&(ke.leave(),yn.leave(),on.stop(),gc.reset()),fe&&(Cn.clear(),ye.remove(Ke.group),Ke.dispose(),ye.remove(fe.group),fe.dispose());let t=vn;vn=n,gt("terrain-name").textContent=Bv[n],fe=sh(n),ye.add(fe.group),Ke=Eh(fe,n),ye.add(Ke.group),Dh=rh(fe,Ke.obstacles),Is("[data-terrain]","terrain",n),fe.setContours(gt("layer-contour").checked),Ts.forEach(e=>e.length=0),wr=null,Ih.forEach(e=>{e.geometry.dispose(),e.geometry=new ne}),Ke.obstacles.some(e=>ho(e,rt.x,rt.z)<2.8)&&(rt.x=-8,rt.z=1.6,rt.a=-.09,rt.speed=rt.turn=0),t==="city"||n==="city"?(fc=-1,Rs()):we?As(we,!1):Rs(),Ji=-1,gt("shot-notice").textContent="\u5DF2\u5C31\u7EEA",Ce()}function Fh(n,t){return{x:rt.x+Math.cos(rt.a)*n-Math.sin(rt.a)*t,z:rt.z+Math.sin(rt.a)*n+Math.cos(rt.a)*t}}function Vv(n,t){let e=Fh(n,t);return fe.he(e.x,e.z)}function Gv(n){if(!n)return;let t=0,e=0;if(ei==="auto"){let r=Math.hypot(we.x-rt.x,we.z-rt.z);for(r<.76&&!ke.running&&!on.active&&!yn.active&&Rs();Pi<gn.length-1&&Math.hypot(gn[Pi].x-rt.x,gn[Pi].z-rt.z)<1.12;)Pi++;let o=gn[Pi]||we,a=Ah(Math.atan2(o.z-rt.z,o.x-rt.x)-rt.a);if(e=Qn(a*2.35,-1.12,1.12),t=1.42*Math.max(0,Math.cos(a))*(1-Math.min(.35,Math.abs(rt.pitch)*.7)),Math.abs(a)>1.2&&(t=0),(ke.running||yn.active)&&(t=Math.min(t,Math.max(0,r-.35)*1.5),r<.55&&(e=0)),yn.active&&r<.75){let l=yn.goal;t=0,e=Qn(Ah(Math.atan2(l.sz-rt.z,l.sx-rt.x)-rt.a)*2.6,-1,1)}}else t=(Number(qe.has("w"))-Number(qe.has("s")))*2.3,e=(Number(qe.has("d"))-Number(qe.has("a")))*1.12;rt.speed=ue.damp(rt.speed,t,5,n),rt.turn=ue.damp(rt.turn,e,7,n),Math.abs(rt.speed)<.003&&(rt.speed=0),rt.a=Ah(rt.a+rt.turn*n);let i=rt.x,s=rt.z;rt.x=Qn(rt.x+rt.speed*Math.cos(rt.a)*n,-Le,Le),rt.z=Qn(rt.z+rt.speed*Math.sin(rt.a)*n,-Le,Le),Ke.obstacles.some(r=>ho(r,rt.x,rt.z)<(r.hx?1.72:.68)&&ho(r,rt.x,rt.z)<ho(r,i,s))&&(rt.x=i,rt.z=s,rt.speed=0),Kd+=Math.hypot(rt.x-i,rt.z-s),(Math.abs(rt.x)===Le||Math.abs(rt.z)===Le)&&Math.hypot(rt.x-i,rt.z-s)<1e-4&&(rt.speed=0),jd+=n}function Oh(n){let t=ih(se,rt,fe.he),{base:e,pitch:i,roll:s}=t;rt.pitch=i,rt.roll=s,se.root.position.set(rt.x,e+.015,rt.z),se.root.rotation.set(s,-rt.a,i,"YZX"),se.turret.rotation.y=-ue.degToRad(An),se.boom.rotation.z=ue.degToRad(Gn),se.tracks.forEach((o,a)=>o.update(n,rt.speed-o.side*rt.turn*o.offset,t.offsets[a]));let r;if(vn==="city"&&n&&(r=gc.sample(n,se,Ii,gt("model-title").textContent,rt,t),r&&(xc.set(Ii,r),gt("recent-motion").hidden=ke.running)),ke.update(n,rt,r),yn.update(n,rt),on.tick(n,rt),se.root.updateMatrixWorld(!0),!wr||Math.hypot(rt.x-wr.x,rt.z-wr.z)>.25){wr={x:rt.x,z:rt.z};for(let o=0;o<2;o++){let a=se.tracks[o],l=Fh(-2.3*a.group.scale.x,a.side*a.offset);Ts[o].push(new L(l.x,fe.he(l.x,l.z)+.024,l.z)),Ts[o].length>160&&Ts[o].shift(),Ih[o].geometry.dispose(),Ih[o].geometry=new ne().setFromPoints(Ts[o])}}ti.position.set(rt.x-5,e+12,rt.z-7),ti.target.position.set(rt.x,e,rt.z),ti.target.updateMatrixWorld()}var ws=new Ei,Ch=new L,Xd=new L;function Hv(){if(vn!=="city")return;Ch.copy(se.root.position),Ch.y+=1.15,ws.origin.copy(be.position),ws.direction.subVectors(Ch,ws.origin);let n=ws.direction.length();ws.direction.normalize();for(let t of Ke.buildings){let e=t.object.children[0].material,i=be!==mn&&Gt.view!=="overview"&&ws.intersectBox(t.bounds,Xd)&&Xd.distanceTo(ws.origin)<n;!!i!==e.transparent&&(e.transparent=!!i,e.depthWrite=!i,e.opacity=i?.19:1,e.needsUpdate=!0)}}function Ro(){if(yc.active||Pr.active)return;let n=rn.clientWidth,t=rn.clientHeight;n<1||t<1||(jn.w=n,jn.h=t,Be.setSize(n,t,!1),Ce())}new ResizeObserver(Ro).observe(rn);function Bh(){if(be===mn){let l=se.turret.localToWorld(se.eye.clone()),h=new L(1,0,0).transformDirection(se.boom.matrixWorld);mn.position.copy(l).addScaledVector(h,-Cn.recoil*.07),mn.up.set(0,1,0);let c=mn.position.clone().addScaledVector(h,25);c.y-=.9,mn.lookAt(c),mn.fov=67/Math.sqrt(Gt.zoom),mn.aspect=jn.w/jn.h,mn.updateProjectionMatrix(),mn.updateMatrixWorld();let u=se.mouth.getWorldPosition(new L).addScaledVector(h,20).project(mn),d=document.querySelector(".visor-center");d.style.left=50+u.x*50+"%",d.style.top=50-u.y*50+"%",gt("visor-heading").textContent=String(Math.round((90+rt.a*180/Math.PI+An+360)%360)%360).padStart(3,"0")+"\xB0";return}let{w:n,h:t}=jn,e=Gt.view==="overview",i=e?(fe.span+6)*Math.max(1,t/n):Math.max(7.15,12.4/(n/t))/Gt.zoom;if(jn.span=i,be.left=-i*n/t/2,be.right=-be.left,be.top=i/2,be.bottom=-i/2,e)be.up.set(0,0,-1),be.position.set(0,78,0),be.lookAt(0,0,0);else{be.up.set(0,1,0);let l=Gt.az+rt.a,h=Fh(.47,0),c=se.root.position.y+(n<550?1.32:1.35),u=24;be.position.set(h.x+Math.cos(l)*Math.cos(Gt.el)*u,c+Math.sin(Gt.el)*u,h.z+Math.sin(l)*Math.cos(Gt.el)*u),be.lookAt(h.x,c,h.z)}be.updateProjectionMatrix(),be.updateMatrixWorld();let s=new L(0,0,-1).applyQuaternion(be.quaternion.clone().invert()),r=Math.atan2(s.x,s.y)*180/Math.PI;gt("needle").setAttribute("transform","rotate("+r+" 24 24)");let o=n<550?32:61,a=e?10:o*i/t>=2?2:o*i/t>=1?1:.5;gt("scale-ruler").style.width=a*t/i+"px",gt("scale-text").textContent=a+" m"}var yc=Ud(Be,rn,()=>{di=null,qe.clear(),Ro(),Ce()});function Ps(n="cut",t,e){qe.clear(),Rn.clear(),di=null,zh.close();let i=e||xc.get(Ii)||(ke.record?.id===Ii?ke.record:null),s=e?.id||Ii;Er.has(s)||Er.set(s,br(!!Be.isPaper,s)),yc.open(Er.get(s),s,e?.name||gt("model-title").textContent,n,t,i)}function Lh(n,t){Be.isPaper?Be.draw(ye,n,se,fe,{p:rt,route:gn,cursor:Pi,target:we,showRoute:ji.visible,showContours:gt("layer-contour").checked,field:Ke,effects:Cn,night:yn,overview:n===Uh&&Gt.view==="overview",ghost:on.ghostRoot,force:t}):Be.render(ye,n)}function Wv(n){let i=-Math.PI/2+Math.max(0,n)*Math.PI*2/3,s=n<0,r=new Qe(s?66:ue.radToDeg(2*Math.atan(Math.tan(Math.PI/3)*360/600)),600/360,.06,160);r.position.set(rt.x,fe.he(rt.x,rt.z)+2.38,rt.z),s?r.lookAt(-8,4.9,-7.3):r.lookAt(rt.x+Math.cos(i)*22,2.1,rt.z+Math.sin(i)*22),r.updateMatrixWorld();let o=document.createElement("canvas");o.width=600,o.height=360;let a=o.getContext("2d"),l=[se.root,ji,Nh,Cn.group],h=l.map(m=>m.visible),c=Es.visible,u=Ke.buildings.map(m=>m.object.children[0].material),d=u.filter(m=>m.transparent),f=[ye.fog.near,ye.fog.far];try{return l.forEach(m=>m.visible=!1),Es.visible=!0,d.forEach(m=>{m.transparent=!1,m.opacity=1,m.depthWrite=!0,m.needsUpdate=!0}),ye.fog.near=28,ye.fog.far=85,Be.setSize(600,360,!1),Lh(r,!0),a.fillStyle="#cfdcd3",a.fillRect(0,0,600,360),a.drawImage(Be.domElement,0,0,600,360),o.toDataURL("image/jpeg",.84)}finally{l.forEach((m,x)=>m.visible=h[x]),Es.visible=c,d.forEach(m=>{m.transparent=!0,m.opacity=.19,m.depthWrite=!1,m.needsUpdate=!0}),[ye.fog.near,ye.fog.far]=f,Be.setSize(jn.w,jn.h,!1),Lh(be,!0),Ce()}}function kh(n,t){t&&(ei=t,qe.clear()),Is("[data-drive]","drive",ei),Rr(),As(n),ni(!1)}function Vh(n){gc.reset(),Object.assign(rt,n,{speed:0,turn:0}),wr=null,Ts.forEach(t=>t.length=0),Cn.clear(),Oh(0),Bh(),Ce()}function Xv(){di=null,qe.clear(),Ro(),Ce()}var rp=_d(!!Be.isPaper),Pr=yd(Be,rp,Xv),bo=null,yn=Md(ye,ti,Jd,()=>({field:Ke,land:fe,horizon:Es}),{enterView:()=>{bo||(bo={...Gt,yaw:An,tilt:Gn}),Gt.zoom=1,Cr("seat"),$i(0,3)},exitView:()=>{if(!bo)return;let n=bo;bo=null,Gt.zoom=n.zoom,Cr(n.view==="orbit"?"iso":n.view),n.view==="orbit"&&(Object.assign(Gt,{view:n.view,az:n.az,el:n.el}),Is("[data-view]","view","orbit"),gt("view-code").textContent="\u81EA\u7531\u73AF\u7ED5"),$i(n.yaw,n.tilt)},prepare:()=>{ke.leave(),on.stop(),vn!=="city"&&Co("city")},navigate:kh,place:Vh,invalidate:Ce,park:()=>ni(!0),free:()=>{Rs(),ni(!1)}}),Rh=new Map;function qv(n){if(Rh.has(n))return Rh.get(n);let t=n===vn&&fe,e=t?fe:sh(n),i=t?Ke:Eh(e,n),s=t?Dh:rh(e,i.obstacles),r={cells:s.cells,obstacles:s.obstacles.map(({x:a,z:l,hx:h,hz:c,r:u})=>({x:a,z:l,hx:h,hz:c,r:u}))},o={chart:e.charts.chart,span:e.span,start:{x:-8,z:0},buildings:i.buildings.map(({x:a,z:l,r:h,hx:c,hz:u})=>({x:a,z:l,r:h,hx:c,hz:u})),snap:(a,l)=>oh(r,a,l).at(-1)};return Rh.set(n,o),t||(i.dispose(),e.dispose()),o}var on=bd(ye,rp,{prepare:n=>{ke.leave(),yn.leave(),n!==vn&&Co(n)},place:Vh,navigate:kh,park:()=>ni(!0),invalidate:Ce,preview:qv,model:()=>Ii,terrain:()=>vn,height:(n,t)=>fe.he(n,t)}),ke=Ad({navigate:kh,place:n=>{yn.leave(),on.stop(),vn!=="city"&&Co("city"),Vh(n)},park:()=>ni(!0),freeDrive:()=>{Rs(),ni(!1)},modelName:()=>gt("model-title").textContent,driveMode:()=>ei,inCity:()=>vn==="city",photograph:Wv,replay:n=>Ps("motion",null,n),onDialog:()=>{qe.clear(),Rn.clear(),di=null,Ce()}});gt("recent-motion").onclick=()=>{let n=xc.get(Ii);n&&Ps("motion",null,n)};var Gh=uc(gt("annotations"),n=>Ps("outside",n));Gh.set(yo(se,Ii));var Hh=pd(n=>{Er.has(n)||Er.set(n,br(!!Be.isPaper,n)),gc.reset(),ye.remove(se.root),se=Er.get(n),Ii=n,gt("recent-motion").hidden=!xc.has(n)||ke.running,Cn.useMachine(se),ye.add(se.root),Gh.set(yo(se,n)),$i(An,Gn),Oh(0),Bh(),gt("shot-notice").textContent="\u5DF2\u5C31\u7EEA"},Ce,n=>Pr.open(n),()=>on.active);Hh.addEventListener("close",()=>qe.clear());function Yv(){let n=gt("layer-parts").checked&&be!==mn&&Gt.view!=="overview";gt("annotations").hidden=!n,n&&Gh.draw(be,jn.w,jn.h,!1)}gt("open-section").onclick=()=>Ps();gt("open-compare").onclick=()=>Pr.open();function Wh(n){let t=Math.max(1,n.clientWidth),e=Math.max(1,n.clientHeight),i=Math.min(devicePixelRatio||1,2);(n.width!==Math.round(t*i)||n.height!==Math.round(e*i))&&(n.width=Math.round(t*i),n.height=Math.round(e*i));let s=n.getContext("2d");return s.setTransform(i,0,0,i,0,0),{ctx:s,w:t,h:e}}var wo={};function Zv(){if(!pc.clientWidth)return;let{ctx:n,w:t,h:e}=Wh(pc),i=Math.max(.17,(Math.abs(rt.x-we.x)+14)/t,(Math.abs(rt.z-we.z)+14)/e),s=t*i,r=e*i,o=(rt.x+we.x)/2,a=(rt.z+we.z)/2;wo={ww:s,hh:r,cx:o,cz:a},n.imageSmoothingQuality="high",n.fillStyle="#dedfcf",n.fillRect(0,0,t,e);let l=gt("layer-contour").checked?fe.charts.chart:fe.charts.plain,h=fe.span/i;n.drawImage(l,(t-h)/2-o/i,(e-h)/2-a/i,h,h);let c=d=>t*.5+(d-o)/i,u=d=>e*.5+(d-a)/i;for(let d of Ke.buildings){let f=d.hx?d.hx/i:3,m=d.hz?d.hz/i:2.5;n.fillStyle=d.hx?"#899388":"#65715e",n.fillRect(c(d.x)-f,u(d.z)-m,2*f,2*m)}for(let d of Ke.targets)n.beginPath(),n.arc(c(d.x),u(d.z),2.6,0,Math.PI*2),n.strokeStyle=d.down?"#91947f":"#a7512f",n.lineWidth=1.1,n.stroke();if(ke.running){Mh(n,c,u,ke.step),n.beginPath();for(let[d,f]of ke.trace.entries())d?n.lineTo(c(f[0]),u(f[1])):n.moveTo(c(f[0]),u(f[1]));n.strokeStyle="#497b71",n.lineWidth=2,n.stroke();for(let[d,f]of ke.stops.entries()){let m=c(f.mapX??f.x),x=u(f.z);n.fillStyle=d<ke.step?"#54806a":"#a86139",n.beginPath(),n.arc(m,x,5.5,0,Math.PI*2),n.fill(),n.fillStyle="#fff7dc",n.textAlign="center",n.font="8px monospace",n.fillText(String(d+1),m,x+2.5),n.textAlign="start"}}if(on.ghost){let d=on.ghost;n.beginPath(),n.arc(c(d.x),u(d.z),6,0,Math.PI*2),n.strokeStyle="#168d85",n.lineWidth=2.4,n.stroke()}if(gt("layer-route").checked){n.beginPath(),n.moveTo(c(rt.x),u(rt.z));for(let d=Pi;d<gn.length;d++)n.lineTo(c(gn[d].x),u(gn[d].z));n.setLineDash([3,2]),n.lineWidth=1.5,n.strokeStyle="#b55628",n.stroke(),n.setLineDash([]),n.save(),n.translate(c(we.x),u(we.z)),n.rotate(Math.PI/4),n.fillStyle="#c46330",n.fillRect(-3,-3,6,6),n.restore()}n.save(),n.translate(c(rt.x),u(rt.z)),n.rotate(rt.a),n.fillStyle="#324d3b",n.strokeStyle="#f9f6e9",n.lineWidth=1.4,n.beginPath(),n.moveTo(7,0),n.lineTo(-4,4),n.lineTo(-2,0),n.lineTo(-4,-4),n.closePath(),n.fill(),n.stroke(),n.restore(),document.querySelector(".map-scale").style.width=10/i+"px"}function Jv(){let n=gt("eject-watch");if(n.hidden=Cn.age>1.58,n.hidden)return;let{ctx:t,w:e,h:i}=Wh(gt("eject-drawing")),s=e/3.3;t.fillStyle="#ece9da",t.fillRect(0,0,e,i),t.strokeStyle="#d2d3c2",t.lineWidth=.7,t.beginPath();for(let a=0;a<e;a+=e/8)t.moveTo(a,0),t.lineTo(a,i);for(let a=0;a<i;a+=i/4)t.moveTo(0,a),t.lineTo(e,a);t.stroke();let r=e*.14,o=i*.63;if(t.fillStyle="#81896d",t.beginPath(),t.moveTo(0,i*.2),t.lineTo(r+7,i*.35),t.lineTo(r+7,i*.78),t.lineTo(0,i),t.fill(),t.fillStyle="#343f38",t.fillRect(r-5,o-5,12,10),t.save(),t.translate(r-4,o-6),t.rotate(-se.portLid.rotation.x),t.fillStyle="#8b9582",t.fillRect(0,0,12,3),t.restore(),Cn.lastCase){let a=se.turret.worldToLocal(Cn.lastCase.getWorldPosition(new L)).sub(se.ejection.position),l=r-a.z*s,h=o-a.y*s;t.save(),t.translate(l,h),t.rotate(Cn.lastCase.rotation.z+.3);let c=t.createLinearGradient(-3,0,4,0);c.addColorStop(0,"#7a5534"),c.addColorStop(.38,"#dcbb77"),c.addColorStop(.7,"#c79c55"),c.addColorStop(1,"#946d3d"),t.fillStyle=c,t.fillRect(-3.2,-5.8,6.4,11.6),t.fillRect(-3.8,4.4,7.6,2),t.fillStyle="#67533a",t.beginPath(),t.ellipse(0,-5.8,3.2,1.1,0,0,Math.PI*2),t.fill(),t.restore()}}function $v(){if(!Bd.clientWidth)return;let{ctx:n,w:t,h:e}=Wh(Bd);n.clearRect(0,0,t,e),n.strokeStyle="#c7cab8",n.lineWidth=.7,n.beginPath();for(let s=0;s<=5;s++)n.moveTo(s*t/5,0),n.lineTo(s*t/5,e);for(let s=1;s<=3;s++)n.moveTo(0,s*e/4),n.lineTo(t,s*e/4);n.stroke();let i=Array.from({length:73},(s,r)=>e*(.52-Vv(r/72*20,0)/5.2*.88));n.beginPath(),i.forEach((s,r)=>r?n.lineTo(t*r/72,s):n.moveTo(0,s)),n.strokeStyle="#8a5e36",n.lineWidth=1.5,n.stroke(),n.lineTo(t,e),n.lineTo(0,e),n.closePath(),n.fillStyle="#a4935c35",n.fill(),n.beginPath(),n.arc(2,i[0],2.7,0,Math.PI*2),n.fillStyle="#b45529",n.fill()}function Kv(){let n=180/Math.PI,t=Math.floor(jd);gt("speed").textContent=(Math.abs(Ki?0:rt.speed)*3.6).toFixed(1),gt("odo").textContent=Kd.toFixed(1),gt("heading").textContent=String(Math.round((90+rt.a*n+360)%360)%360).padStart(3,"0"),gt("clock").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"),gt("pitch").textContent=(rt.pitch*n).toFixed(1),gt("distance").textContent=Math.hypot(we.x-rt.x,we.z-rt.z).toFixed(1)+" m",$v()}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>Cr(n.dataset.view));document.querySelectorAll("[data-drive]").forEach(n=>n.onclick=()=>ip(n.dataset.drive));document.querySelectorAll("[data-terrain]").forEach(n=>n.onclick=()=>{n.dataset.terrain!==vn&&Co(n.dataset.terrain)});gt("recenter").onclick=()=>{Gt.zoom=1,Cr("iso")};gt("pause").onclick=()=>ni(!Ki);gt("next").onclick=Rs;gt("layer-panel").addEventListener("change",Ce);gt("layer-route").onchange=n=>{ji.visible=n.target.checked,Ji=-1};gt("layer-contour").onchange=n=>{fe.setContours(n.target.checked),Ji=-1};gt("angle").oninput=n=>$i(An,+n.target.value);gt("traverse").oninput=n=>$i(+n.target.value,Gn);gt("fire").onclick=gt("quick-fire").onclick=$d;var pi=gt("guide");pi.addEventListener("close",Ce);gt("help").onclick=()=>pi.showModal();gt("close-guide").onclick=()=>pi.close();pi.onclick=n=>{if(n.target===pi){let t=pi.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&pi.close()}};pc.onclick=n=>{let t=pc.getBoundingClientRect(),e={x:wo.cx+((n.clientX-t.left)/t.width-.5)*wo.ww,z:wo.cz+((n.clientY-t.top)/t.height-.5)*wo.hh};sp(e)};var qd=new Ja;function Yd(n,t){let e=rn.getBoundingClientRect();qd.setFromCamera(new mt((n-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),be);let i=qd.intersectObject(fe.ground,!1)[0];i&&(Gt.view!=="overview"||Math.max(Math.abs(i.point.x),Math.abs(i.point.z))<=Le)&&sp(i.point)}function op(){let[n,t]=Rn.values();return n&&t?Math.hypot(n.x-t.x,n.y-t.y):0}rn.onpointerdown=n=>{n.button===0&&(rn.focus({preventScroll:!0}),Rn.size||(Ar=!1,Gt.dragYaw=An,Gt.dragPitch=Gn),Rn.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY}),rn.setPointerCapture(n.pointerId),Rn.size===2&&(dc=op(),Ar=!0))};rn.onpointermove=n=>{let t=Rn.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Gt.view==="overview"){Math.hypot(t.x-t.sx,t.y-t.sy)>4&&(Ar=!0);return}if(Rn.size===2){Ce();let s=op();dc>0&&(Gt.zoom=Qn(Gt.zoom*s/dc,.55,1.85)),dc=s;return}if(Math.hypot(t.x-t.sx,t.y-t.sy)>3&&(Ar=!0),!!Ar){if(be===mn){Gt.dragYaw=(Gt.dragYaw??An)+e*.34,Gt.dragPitch=(Gt.dragPitch??Gn)-i*.2,Gt.dragPitch=Qn(Gt.dragPitch,-12,30),$i(Gt.dragYaw,Gt.dragPitch);return}Ce(),Gt.az+=e*.009,Gt.el=Qn(Gt.el+i*.007,.1,1.56),Gt.view="orbit",Is("[data-view]","view","orbit"),gt("view-code").textContent="\u81EA\u7531\u73AF\u7ED5"}};rn.onpointerup=n=>{if(Rn.has(n.pointerId)&&(Rn.delete(n.pointerId),!Ar)){if(Gt.view==="overview"){Yd(n.clientX,n.clientY);return}let t=performance.now();be!==mn&&t-Mo.t<340&&Math.hypot(n.clientX-Mo.x,n.clientY-Mo.y)<18?(Yd(n.clientX,n.clientY),Mo.t=0):Mo={t,x:n.clientX,y:n.clientY}}};rn.onpointercancel=n=>Rn.delete(n.pointerId);rn.addEventListener("wheel",n=>{Gt.view!=="overview"&&(Ce(),n.preventDefault(),Gt.zoom=Qn(Gt.zoom*Math.exp(-n.deltaY*.0014),.55,1.85))},{passive:!1});var mc={w:"w",s:"s",a:"a",d:"d",arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};function ap(n){ei!=="manual"&&ip("manual"),Ki&&ni(!1),qe.add(n)}window.addEventListener("keydown",n=>{if(zh.isOpen||ke.dialogOpen||yn.modal||on.modal||Pr.active||yc.active||Hh.open||pi.open||n.metaKey||n.ctrlKey||n.altKey||n.target.matches("textarea,select")||n.target.matches("input")&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Home","End"].includes(n.key))return;let t=n.key.toLowerCase();if(t==="f"){n.preventDefault(),n.repeat||$d();return}if(["i","k","j","l"].includes(t)){n.preventDefault(),$i(An+(t==="l"?3:t==="j"?-3:0),Gn+(t==="i"?1:t==="k"?-1:0));return}if(mc[t]){n.preventDefault(),ap(mc[t]);return}if(!n.repeat)if(t===" "){if(n.target.closest("button"))return;n.preventDefault(),ni(!Ki)}else t==="e"?Ps("exploded"):t==="n"?Rs():t==="?"?pi.showModal():["1","2","3","4","5"].includes(t)&&Cr(["iso","side","top","seat","overview"][Number(t)-1])});window.addEventListener("keyup",n=>{mc[n.key.toLowerCase()]&&qe.delete(mc[n.key.toLowerCase()])});window.addEventListener("blur",()=>qe.clear());document.querySelectorAll("[data-key]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),ap(n.dataset.key)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>qe.delete(n.dataset.key)});Eo&&(gt("view-hint").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9");document.addEventListener("visibilitychange",()=>{di=null,document.hidden?(cancelAnimationFrame(To),To=0,qe.clear(),Rn.clear()):Ce()});Co(vn);ni(Ki);$i(0,3);Ro();function jv(n){if(To=0,document.hidden||pi.open||Hh.open||Pr.active||yn.modal||on.modal||yc.active||ke.dialogOpen){di=null;return}let t=di===null?0:Qn((n-di)/1e3,0,.08),e=Ph,i=Ki?0:t;Ph=!1,di=n,Gv(i),Oh(i),Cn.update(t,Ke,fe);let s=Ke.update(t);Bh(),Hv();let r=!Ki||Cn.active||s;Lh(be,e||!r),kd.hidden||(kd.hidden=!0,rn.setAttribute("aria-busy","false"),gt("system-status").textContent="\u7CFB\u7EDF\u5728\u7EBF",requestAnimationFrame(cp)),Gt.view==="overview"&&dd(ep,jn.span,rt,we,gn,Pi,ji.visible,on.ghost),Yv(),Jv(),(e||n-Gd>100)&&(Kv(),Gd=n),(e||Ji<0||n-Ji>100)&&(Zv(),Ji=n),r?Zd():di=null}function cp(){let n=location.hash,t={"#overview":()=>Cr("overview"),"#compare":()=>Pr.open(),"#night":yn.open,"#course":()=>on.open(),"#survey":ke.showBook,"#suspension":()=>Ps("motion"),"#cutaway":()=>Ps()},e=n.startsWith("#course=")?()=>on.open(n.slice(8)):t[n];if(e){zh.close();for(let i of document.querySelectorAll("dialog[open]"))i.close();requestAnimationFrame(e)}}window.addEventListener("hashchange",cp);})();
/*! For license information please see atlas.js.LEGAL.txt */
