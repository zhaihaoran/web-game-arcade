(()=>{var Cp=0,ru=1,Rp=2;var Hf=1,oh=2,wi=3,Ji=0,Mn=1,fe=2;var Xi=0,qi=1,ar=2,ou=3,au=4,Pp=5,ls=100,Ip=101,Lp=102,cu=103,lu=104,Up=200,Dp=201,Np=202,zp=203,gl=204,xl=205,Fp=206,Op=207,Bp=208,kp=209,Vp=210,Gp=211,Hp=212,Wp=213,Xp=214,qp=0,Yp=1,Zp=2,ga=3,Jp=4,$p=5,Kp=6,jp=7,Wf=0,Qp=1,tm=2,Yi=0,em=1,nm=2,im=3,sm=4,rm=5,om=6;var Xf=300,cr=301,lr=302,_l=303,yl=304,Qa=306,Kr=1e3,Jn=1001,vl=1002,mn=1003,hu=1004;var Uc=1005;var Nn=1006,am=1007;var jr=1008;var Zi=1009,cm=1010,lm=1011,ah=1012,qf=1013,Gi=1014,Hi=1015,Qr=1016,Yf=1017,Zf=1018,us=1020,hm=1021,$n=1023,um=1024,fm=1025,fs=1026,hr=1027,dm=1028,Jf=1029,pm=1030,$f=1031,Kf=1033,Dc=33776,Nc=33777,zc=33778,Fc=33779,uu=35840,fu=35841,du=35842,pu=35843,jf=36196,mu=37492,gu=37496,xu=37808,_u=37809,yu=37810,vu=37811,Mu=37812,bu=37813,Su=37814,wu=37815,Tu=37816,Eu=37817,Au=37818,Cu=37819,Ru=37820,Pu=37821,Oc=36492,Iu=36494,Lu=36495,mm=36283,Uu=36284,Du=36285,Nu=36286;var xa=2300,_a=2301,Bc=2302,zu=2400,Fu=2401,Ou=2402;var Qf=3e3,ds=3001,gm=3200,xm=3201,td=0,_m=1,zn="",ue="srgb",Ai="srgb-linear",ch="display-p3",tc="display-p3-linear",ya="linear",be="srgb",va="rec709",Ma="p3";var Ds=7680;var Bu=519,ym=512,vm=513,Mm=514,ed=515,bm=516,Sm=517,wm=518,Tm=519,Ml=35044;var ku="300 es",bl=1035,Ei=2e3,ba=2001,$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,sr=Math.PI/180,ur=180/Math.PI;function ci(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function en(n,t,e){return Math.max(t,Math.min(e,n))}function lh(n,t){return(n%t+t)%t}function Em(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Am(n,t,e){return n!==t?(e-n)/(t-n):0}function Xr(n,t,e){return(1-e)*n+e*t}function Cm(n,t,e,i){return Xr(n,t,1-Math.exp(-e*i))}function Rm(n,t=1){return t-Math.abs(lh(n,t*2)-t)}function Pm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Im(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Um(n,t){return n+Math.random()*(t-n)}function Dm(n){return n*(.5-Math.random())}function Nm(n){n!==void 0&&(Vu=n);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zm(n){return n*sr}function Fm(n){return n*ur}function Sl(n){return(n&n-1)===0&&n!==0}function Om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+i)/2),l=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*l,c*u,c*d,a*h);break;case"YZY":n.set(c*d,a*l,c*u,a*h);break;case"ZXZ":n.set(c*u,c*d,a*l,a*h);break;case"XZX":n.set(a*l,c*p,c*f,a*h);break;case"YXY":n.set(c*f,a*l,c*p,a*h);break;case"ZYZ":n.set(c*p,c*f,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ai(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var se={DEG2RAD:sr,RAD2DEG:ur,generateUUID:ci,clamp:en,euclideanModulo:lh,mapLinear:Em,inverseLerp:Am,lerp:Xr,damp:Cm,pingpong:Rm,smoothstep:Pm,smootherstep:Im,randInt:Lm,randFloat:Um,randFloatSpread:Dm,seededRandom:Nm,degToRad:zm,radToDeg:Fm,isPowerOfTwo:Sl,ceilPowerOfTwo:Om,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:Bm,normalize:le,denormalize:ai},vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+c*b,r[3]=o*g+a*_+c*S,r[6]=o*m+a*v+c*T,r[1]=h*x+l*y+u*b,r[4]=h*g+l*_+u*S,r[7]=h*m+l*v+u*T,r[2]=d*x+f*y+p*b,r[5]=d*g+f*_+p*S,r[8]=d*m+f*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,d=a*c-l*r,f=h*r-o*c,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-l*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*c-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new Xt;function nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function km(){let n=wa("canvas");return n.style.display="block",n}var Gu={};function qr(n){n in Gu||(Gu[n]=!0,console.warn(n))}var Hu=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wu=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),zo={[Ai]:{transfer:ya,primaries:va,toReference:n=>n,fromReference:n=>n},[ue]:{transfer:be,primaries:va,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[tc]:{transfer:ya,primaries:Ma,toReference:n=>n.applyMatrix3(Wu),fromReference:n=>n.applyMatrix3(Hu)},[ch]:{transfer:be,primaries:Ma,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Wu),fromReference:n=>n.applyMatrix3(Hu).convertLinearToSRGB()}},Vm=new Set([Ai,tc]),he={enabled:!0,_workingColorSpace:Ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Vm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=zo[t].toReference,s=zo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return zo[n].primaries},getTransfer:function(n){return n===zn?ya:zo[n].transfer}};function rr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,Ta=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ns===void 0&&(Ns=wa("canvas")),Ns.width=t.width,Ns.height=t.height;let i=Ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rr(e[i]/255)*255):e[i]=rr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gm=0,Ea=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=ci(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,Fn=class n extends $i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=Nn,o=jr,a=$n,c=Zi,h=n.DEFAULT_ANISOTROPY,l=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=ci(),this.name="",this.source=new Ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===ds?ue:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ue?ds:Qf}set encoding(t){qr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ds?ue:zn}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Xf;Fn.DEFAULT_ANISOTROPY=1;var ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(f+1)/2,b=(m+1)/2,S=(l+d)/4,T=(u+x)/4,C=(p+g)/4;return _>v&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=C/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=T/r,s=C/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-l)*(d-l));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-l)/y,this.w=Math.acos((h+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends $i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(qr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ds?ue:zn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ea(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends wl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Aa=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tl=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==d||h!==f||l!==p){let g=1-a,m=c*d+h*f+l*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,m*y);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let v=a*y;if(c=c*g+d*v,h=h*g+f*v,l=l*g+p*v,u=u*g+x*v,g===1-a){let b=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=b,h*=b,l*=b,u*=b}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+l*u+c*f-h*d,t[e+1]=c*p+l*d+h*u-a*f,t[e+2]=h*p+l*f+a*d-c*u,t[e+3]=l*p-a*u-c*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),u=a(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*l*u+h*f*p,this._y=h*f*u-d*l*p,this._z=h*l*p+d*f*u,this._w=h*l*u-d*f*p;break;case"YXZ":this._x=d*l*u+h*f*p,this._y=h*f*u-d*l*p,this._z=h*l*p-d*f*u,this._w=h*l*u+d*f*p;break;case"ZXY":this._x=d*l*u-h*f*p,this._y=h*f*u+d*l*p,this._z=h*l*p+d*f*u,this._w=h*l*u-d*f*p;break;case"ZYX":this._x=d*l*u-h*f*p,this._y=h*f*u+d*l*p,this._z=h*l*p-d*f*u,this._w=h*l*u+d*f*p;break;case"YZX":this._x=d*l*u+h*f*p,this._y=h*f*u+d*l*p,this._z=h*l*p-d*f*u,this._w=h*l*u-d*f*p;break;case"XZY":this._x=d*l*u-h*f*p,this._y=h*f*u-d*l*p,this._z=h*l*p+d*f*u,this._w=h*l*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(l-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,d=Math.sin(e*l)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),l=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*h+o*u-a*l,this.y=i+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(en(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new P,Xu=new An,Cn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),Oo.subVectors(this.max,Nr),zs.subVectors(t.a,Nr),Fs.subVectors(t.b,Nr),Os.subVectors(t.c,Nr),Fi.subVectors(Fs,zs),Oi.subVectors(Os,Fs),ss.subVectors(zs,Os);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!Wc(e,zs,Fs,Os,Oo)||(e=[1,0,0,0,1,0,0,0,1],!Wc(e,zs,Fs,Os,Oo))?!1:(Bo.crossVectors(Fi,Oi),e=[Bo.x,Bo.y,Bo.z],Wc(e,zs,Fs,Os,Oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new P,new P,new P,new P,new P,new P,new P,new P],qn=new P,Fo=new Cn,zs=new P,Fs=new P,Os=new P,Fi=new P,Oi=new P,ss=new P,Nr=new P,Oo=new P,Bo=new P,rs=new P;function Wc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){rs.fromArray(n,r);let a=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),c=t.dot(rs),h=e.dot(rs),l=i.dot(rs);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var Wm=new Cn,zr=new P,Xc=new P,li=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Xc)),this.expandByPoint(zr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new P,qc=new P,ko=new P,Bi=new P,Yc=new P,Vo=new P,Zc=new P,Ri=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){qc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Bi.dot(this.direction),c=-Bi.dot(ko),h=Bi.lengthSq(),l=Math.abs(1-o*o),u,d,f,p;if(l>0)if(u=o*c-a,d=o*a-c,p=r*l,u>=0)if(d>=-p)if(d<=p){let x=1/l;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qc).addScaledVector(ko,d),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){Yc.subVectors(e,t),Vo.subVectors(i,t),Zc.crossVectors(Yc,Vo);let o=this.direction.dot(Zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);let c=a*this.direction.dot(Vo.crossVectors(Bi,Vo));if(c<0)return null;let h=a*this.direction.dot(Yc.cross(Bi));if(h<0||c+h>o)return null;let l=-a*Bi.dot(Zc);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,c,h,l,u,d,f,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,l,u,d,f,p,x,g)}set(t,e,i,s,r,o,a,c,h,l,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*l,f=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-a*c,e[2]=x-d*h,e[6]=p+f*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*l,f=c*u,p=h*l,x=h*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*l,f=c*u,p=h*l,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*l,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*l,f=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=p*h-f,e[8]=d*h+x,e[1]=c*u,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*h,p=a*c,x=a*h;e[0]=c*l,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*h,p=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=d*u+x,e[5]=o*l,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*l,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,qm)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ki.crossVectors(i,Tn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ki.crossVectors(i,Tn)),ki.normalize(),Go.crossVectors(Tn,ki),s[0]=ki.x,s[4]=Go.x,s[8]=Tn.x,s[1]=ki.y,s[5]=Go.y,s[9]=Tn.y,s[2]=ki.z,s[6]=Go.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],v=i[11],b=i[15],S=s[0],T=s[4],C=s[8],M=s[12],w=s[1],L=s[5],N=s[9],W=s[13],A=s[2],U=s[6],k=s[10],Q=s[14],Z=s[3],F=s[7],X=s[11],H=s[15];return r[0]=o*S+a*w+c*A+h*Z,r[4]=o*T+a*L+c*U+h*F,r[8]=o*C+a*N+c*k+h*X,r[12]=o*M+a*W+c*Q+h*H,r[1]=l*S+u*w+d*A+f*Z,r[5]=l*T+u*L+d*U+f*F,r[9]=l*C+u*N+d*k+f*X,r[13]=l*M+u*W+d*Q+f*H,r[2]=p*S+x*w+g*A+m*Z,r[6]=p*T+x*L+g*U+m*F,r[10]=p*C+x*N+g*k+m*X,r[14]=p*M+x*W+g*Q+m*H,r[3]=y*S+_*w+v*A+b*Z,r[7]=y*T+_*L+v*U+b*F,r[11]=y*C+_*N+v*k+b*X,r[15]=y*M+_*W+v*Q+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*h*u-r*a*d+i*h*d+s*a*f-i*c*f)+x*(+e*c*f-e*h*d+r*o*d-s*o*f+s*h*l-r*c*l)+g*(+e*h*u-e*a*f-r*o*u+i*o*f+r*a*l-i*h*l)+m*(-s*a*l-e*c*u+e*a*d+s*o*u-i*o*d+i*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*h-x*d*h+x*c*f-a*g*f-u*c*m+a*d*m,_=p*d*h-l*g*h-p*c*f+o*g*f+l*c*m-o*d*m,v=l*x*h-p*u*h+p*a*f-o*x*f-l*a*m+o*u*m,b=p*u*c-l*x*c-p*a*d+o*x*d+l*a*g-o*u*g,S=e*y+i*_+s*v+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*d*r-u*g*r-x*s*f+i*g*f+u*s*m-i*d*m)*T,t[2]=(a*g*r-x*c*r+x*s*h-i*g*h-a*s*m+i*c*m)*T,t[3]=(u*c*r-a*d*r-u*s*h+i*d*h+a*s*f-i*c*f)*T,t[4]=_*T,t[5]=(l*g*r-p*d*r+p*s*f-e*g*f-l*s*m+e*d*m)*T,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*T,t[7]=(o*d*r-l*c*r+l*s*h-e*d*h-o*s*f+e*c*f)*T,t[8]=v*T,t[9]=(p*u*r-l*x*r-p*i*f+e*x*f+l*i*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*i*h-e*x*h-o*i*m+e*a*m)*T,t[11]=(l*a*r-o*u*r-l*i*h+e*u*h+o*i*f-e*a*f)*T,t[12]=b*T,t[13]=(l*x*s-p*u*s+p*i*d-e*x*d-l*i*g+e*u*g)*T,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*g-e*a*g)*T,t[15]=(o*u*s-l*a*s+l*i*c-e*u*c-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,d=r*h,f=r*l,p=r*u,x=o*l,g=o*u,m=a*u,y=c*h,_=c*l,v=c*u,b=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*b,s[1]=(f+v)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*T,s[9]=(g-y)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yn.copy(this);let h=1/r,l=1/o,u=1/a;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=l,Yn.elements[5]*=l,Yn.elements[6]*=l,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ei){let c=this.elements,h=2*r/(e-t),l=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,p;if(a===Ei)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ba)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei){let c=this.elements,h=1/(e-t),l=1/(i-s),u=1/(o-r),d=(e+t)*h,f=(i+s)*l,p,x;if(a===Ei)p=(o+r)*u,x=-2*u;else if(a===ba)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Bs=new P,Yn=new ne,Xm=new P(0,0,0),qm=new P(1,1,1),ki=new P,Go=new P,Tn=new P,qu=new ne,Yu=new An,Ca=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-en(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ca.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ym=0,Zu=new P,ks=new An,Mi=new ne,Ho=new P,Fr=new P,Zm=new P,Jm=new An,Ju=new P(1,0,0),$u=new P(0,1,0),Ku=new P(0,0,1),$m={type:"added"},Km={type:"removed"},pe=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Ca,i=new An,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Xt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ho.copy(t):Ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Fr,Ho,this.up):Mi.lookAt(Ho,Fr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent($m)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Zm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pe.DEFAULT_UP=new P(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new P,bi=new P,Jc=new P,Si=new P,Vs=new P,Gs=new P,ju=new P,$c=new P,Kc=new P,jc=new P,Wo=!1,Wi=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),bi.subVectors(i,e),Jc.subVectors(t,e);let o=Zn.dot(Zn),a=Zn.dot(bi),c=Zn.dot(Jc),h=bi.dot(bi),l=bi.dot(Jc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*c-a*l)*d,p=(o*l-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(t,e,i,s,r,o,a,c){return Wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wo=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),bi.subVectors(t,e),Zn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,i),Gs.subVectors(r,i),$c.subVectors(t,i);let c=Vs.dot($c),h=Gs.dot($c);if(c<=0&&h<=0)return e.copy(i);Kc.subVectors(t,s);let l=Vs.dot(Kc),u=Gs.dot(Kc);if(l>=0&&u<=l)return e.copy(s);let d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(i).addScaledVector(Vs,o);jc.subVectors(t,r);let f=Vs.dot(jc),p=Gs.dot(jc);if(p>=0&&f<=p)return e.copy(r);let x=f*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(Gs,a);let g=l*p-f*u;if(g<=0&&u-l>=0&&f-p>=0)return ju.subVectors(r,s),a=(u-l)/(u-l+(f-p)),e.copy(s).addScaledVector(ju,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(i).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Qc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=lh(t,1),e=en(e,0,1),i=en(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Qc(o,r,t+1/3),this.g=Qc(o,r,t),this.b=Qc(o,r,t-1/3)}return he.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let i=id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}copyLinearToSRGB(t){return this.r=Vc(t.r),this.g=Vc(t.g),this.b=Vc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return he.fromWorkingColorSpace(on.copy(this),t),Math.round(en(on.r*255,0,255))*65536+Math.round(en(on.g*255,0,255))*256+Math.round(en(on.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ue){he.fromWorkingColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Xo);let i=Xr(Vi.h,Xo.h,e),s=Xr(Vi.s,Xo.s,e),r=Xr(Vi.l,Xo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Nt;Nt.NAMES=id;var jm=0,hi=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=qi,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==xl&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ga&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Se=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new P,qo=new vt,de=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ai(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ml&&(t.usage=this.usage),t}};var Ra=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pa=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Qm=0,Dn=new ne,tl=new pe,Hs=new P,En=new Cn,Or=new Cn,Qe=new P,ie=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?Pa:Ra)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,i){return Dn.makeTranslation(t,e,i),this.applyMatrix4(Dn),this}scale(t,e,i){return Dn.makeScale(t,e,i),this.applyMatrix4(Dn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ot(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(En.min,Or.min),En.expandByPoint(Qe),Qe.addVectors(En.max,Or.max),En.expandByPoint(Qe)):(En.expandByPoint(Or.min),En.expandByPoint(Or.max))}En.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Qe.fromBufferAttribute(a,h),c&&(Hs.fromBufferAttribute(t,h),Qe.add(Hs)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let w=0;w<a;w++)h[w]=new P,l[w]=new P;let u=new P,d=new P,f=new P,p=new vt,x=new vt,g=new vt,m=new P,y=new P;function _(w,L,N){u.fromArray(s,w*3),d.fromArray(s,L*3),f.fromArray(s,N*3),p.fromArray(o,w*2),x.fromArray(o,L*2),g.fromArray(o,N*2),d.sub(u),f.sub(u),x.sub(p),g.sub(p);let W=1/(x.x*g.y-g.x*x.y);isFinite(W)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-x.y).multiplyScalar(W),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-g.x).multiplyScalar(W),h[w].add(m),h[L].add(m),h[N].add(m),l[w].add(y),l[L].add(y),l[N].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let w=0,L=v.length;w<L;++w){let N=v[w],W=N.start,A=N.count;for(let U=W,k=W+A;U<k;U+=3)_(i[U+0],i[U+1],i[U+2])}let b=new P,S=new P,T=new P,C=new P;function M(w){T.fromArray(r,w*3),C.copy(T);let L=h[w];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),S.crossVectors(C,L);let W=S.dot(l[w])<0?-1:1;c[w*4]=b.x,c[w*4+1]=b.y,c[w*4+2]=b.z,c[w*4+3]=W}for(let w=0,L=v.length;w<L;++w){let N=v[w],W=N.start,A=N.count;for(let U=W,k=W+A;U<k;U+=3)M(i[U+0]),M(i[U+1]),M(i[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,h=new P,l=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),a.add(l),c.add(l),h.add(l),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,d=new h.constructor(c.length*l),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*l;for(let m=0;m<l;m++)d[p++]=h[f++]}return new de(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let d=h[l],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];l.push(f.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let d=0,f=u.length;d<f;d++)l.push(u[d].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qu=new ne,os=new Ri,Yo=new li,tf=new P,Ws=new P,Xs=new P,qs=new P,el=new P,Zo=new P,Jo=new vt,$o=new vt,Ko=new vt,ef=new P,nf=new P,sf=new P,jo=new P,Qo=new P,It=class extends pe{constructor(t=new ie,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(el.fromBufferAttribute(u,t),o?Zo.addScaledVector(el,l):Zo.addScaledVector(el.sub(e),l))}e.add(Zo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(Yo.containsPoint(os.origin)===!1&&(os.intersectSphere(Yo,tf)===null||os.origin.distanceToSquared(tf)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),os.copy(t.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let S=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);s=ta(this,m,t,i,h,l,u,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=ta(this,o,t,i,h,l,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let S=v,T=v+1,C=v+2;s=ta(this,m,t,i,h,l,u,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=ta(this,o,t,i,h,l,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function t0(n,t,e,i,s,r,o,a){let c;if(t.side===Mn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ji,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Qo);return h<e.near||h>e.far?null:{distance:h,point:Qo.clone(),object:n}}function ta(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,Ws),n.getVertexPosition(c,Xs),n.getVertexPosition(h,qs);let l=t0(n,t,e,i,Ws,Xs,qs,jo);if(l){s&&(Jo.fromBufferAttribute(s,a),$o.fromBufferAttribute(s,c),Ko.fromBufferAttribute(s,h),l.uv=Wi.getInterpolation(jo,Ws,Xs,qs,Jo,$o,Ko,new vt)),r&&(Jo.fromBufferAttribute(r,a),$o.fromBufferAttribute(r,c),Ko.fromBufferAttribute(r,h),l.uv1=Wi.getInterpolation(jo,Ws,Xs,qs,Jo,$o,Ko,new vt),l.uv2=l.uv1),o&&(ef.fromBufferAttribute(o,a),nf.fromBufferAttribute(o,c),sf.fromBufferAttribute(o,h),l.normal=Wi.getInterpolation(jo,Ws,Xs,qs,ef,nf,sf,new P),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new P,materialIndex:0};Wi.getNormal(Ws,Xs,qs,u.normal),l.face=u}return l}var We=class n extends ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(u,2));function p(x,g,m,y,_,v,b,S,T,C,M){let w=v/T,L=b/C,N=v/2,W=b/2,A=S/2,U=T+1,k=C+1,Q=0,Z=0,F=new P;for(let X=0;X<k;X++){let H=X*L-W;for(let $=0;$<U;$++){let z=$*w-N;F[x]=z*y,F[g]=H*_,F[m]=A,h.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[m]=S>0?1:-1,l.push(F.x,F.y,F.z),u.push($/T),u.push(1-X/C),Q+=1}}for(let X=0;X<C;X++)for(let H=0;H<T;H++){let $=d+H+U*X,z=d+H+U*(X+1),Y=d+(H+1)+U*(X+1),O=d+(H+1)+U*X;c.push($,z,O),c.push(z,Y,O),Z+=6}a.addGroup(f,Z,M),f+=Z,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=fr(n[e]);for(let s in i)t[s]=i[s]}return t}function e0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sd(n){return n.getRenderTarget()===null?n.outputColorSpace:he.workingColorSpace}var n0={clone:fr,merge:pn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ia=class extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tn=class extends Ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ys=-90,Zs=1,El=class extends pe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Ys,Zs,t,e);s.layers=this.layers,this.add(s);let r=new tn(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new tn(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new tn(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let c=new tn(Ys,Zs,t,e);c.layers=this.layers,this.add(c);let h=new tn(Ys,Zs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,l),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},La=class extends Fn{constructor(t,e,i,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(qr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ds?ue:zn),this.texture=new La(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new It(s,r),a=e.minFilter;return e.minFilter===jr&&(e.minFilter=Nn),new El(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},nl=new P,r0=new P,o0=new Xt,Ti=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nl.subVectors(i,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(nl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||o0.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new li,ea=new P,eo=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(c-r,d-h,g-f,v-m).normalize(),i[1].setComponents(c+r,d+h,g+f,v+m).normalize(),i[2].setComponents(c+o,d+l,g+p,v+y).normalize(),i[3].setComponents(c-o,d-l,g-p,v-y).normalize(),i[4].setComponents(c-a,d-u,g-x,v-_).normalize(),e===Ei)i[5].setComponents(c+a,d+u,g+x,v+_).normalize();else if(e===ba)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a0(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,l){let u=h.array,d=h.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,u,d),h.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:f}}function r(h,l,u){let d=l.array,f=l._updateRange,p=l.updateRanges;if(n.bindBuffer(u,h),f.count===-1&&p.length===0&&n.bufferSubData(u,0,d),p.length!==0){for(let x=0,g=p.length;x<g;x++){let m=p[x];e?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}l.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),l.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=i.get(h);l&&(n.deleteBuffer(l.buffer),i.delete(h))}function c(h,l){if(h.isGLBufferAttribute){let d=i.get(h);(!d||d.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);if(u===void 0)i.set(h,s(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,l),u.version=h.version}}return{get:o,remove:a,update:c}}var Rn=class n extends ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,u=t/a,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<l;m++){let y=m*d-o;for(let _=0;_<h;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+h*m,v=y+h*(m+1),b=y+1+h*(m+1),S=y+1+h*m;f.push(_,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`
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
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,cg=`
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:y0,bsdfs:v0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:P0,common:I0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:U0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:z0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:eg,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:J0,lightmap_fragment:$0,lightmap_pars_fragment:K0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:cg,lights_fragment_maps:lg,lights_fragment_end:hg,logdepthbuf_fragment:ug,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:yg,metalnessmap_pars_fragment:vg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Eg,normal_pars_fragment:Ag,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Dg,opaque_fragment:Ng,packing:zg,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:kg,roughnessmap_fragment:Vg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Hg,shadowmap_pars_vertex:Wg,shadowmap_vertex:Xg,shadowmask_pars_fragment:qg,skinbase_vertex:Yg,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:Mx,meshbasic_frag:bx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:Tx,meshmatcap_frag:Ex,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Ux,meshtoon_frag:Dx,points_vert:Nx,points_frag:zx,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:Bx,sprite_frag:kx},_t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},oi={basic:{uniforms:pn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:pn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:pn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:pn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:pn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:pn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:pn([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:pn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:pn([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:pn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:pn([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:pn([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:pn([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};oi.physical={uniforms:pn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var na={r:0,b:0,g:0};function Vx(n,t,e,i,s,r,o){let a=new Nt(0),c=r===!0?0:1,h,l,u=null,d=0,f=null;function p(g,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Qa)?(l===void 0&&(l=new It(new We(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:fr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==be,(u!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new It(new Rn(2,2),new Pi({name:"BackgroundMaterial",uniforms:fr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=he.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,m){g.getRGB(na,sd(n)),i.buffers.color.setClear(na.r,na.g,na.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,x(a,c)},render:p}}function Gx(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=g(null),h=c,l=!1;function u(A,U,k,Q,Z){let F=!1;if(o){let X=x(Q,k,U);h!==X&&(h=X,f(h.object)),F=m(A,Q,k,Z),F&&y(A,Q,k,Z)}else{let X=U.wireframe===!0;(h.geometry!==Q.id||h.program!==k.id||h.wireframe!==X)&&(h.geometry=Q.id,h.program=k.id,h.wireframe=X,F=!0)}Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(F||l)&&(l=!1,C(A,U,k,Q),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(A){return i.isWebGL2?n.bindVertexArray(A):r.bindVertexArrayOES(A)}function p(A){return i.isWebGL2?n.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function x(A,U,k){let Q=k.wireframe===!0,Z=a[A.id];Z===void 0&&(Z={},a[A.id]=Z);let F=Z[U.id];F===void 0&&(F={},Z[U.id]=F);let X=F[Q];return X===void 0&&(X=g(d()),F[Q]=X),X}function g(A){let U=[],k=[],Q=[];for(let Z=0;Z<s;Z++)U[Z]=0,k[Z]=0,Q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:Q,object:A,attributes:{},index:null}}function m(A,U,k,Q){let Z=h.attributes,F=U.attributes,X=0,H=k.getAttributes();for(let $ in H)if(H[$].location>=0){let Y=Z[$],O=F[$];if(O===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),Y===void 0||Y.attribute!==O||O&&Y.data!==O.data)return!0;X++}return h.attributesNum!==X||h.index!==Q}function y(A,U,k,Q){let Z={},F=U.attributes,X=0,H=k.getAttributes();for(let $ in H)if(H[$].location>=0){let Y=F[$];Y===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor));let O={};O.attribute=Y,Y&&Y.data&&(O.data=Y.data),Z[$]=O,X++}h.attributes=Z,h.attributesNum=X,h.index=Q}function _(){let A=h.newAttributes;for(let U=0,k=A.length;U<k;U++)A[U]=0}function v(A){b(A,0)}function b(A,U){let k=h.newAttributes,Q=h.enabledAttributes,Z=h.attributeDivisors;k[A]=1,Q[A]===0&&(n.enableVertexAttribArray(A),Q[A]=1),Z[A]!==U&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,U),Z[A]=U)}function S(){let A=h.newAttributes,U=h.enabledAttributes;for(let k=0,Q=U.length;k<Q;k++)U[k]!==A[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function T(A,U,k,Q,Z,F,X){X===!0?n.vertexAttribIPointer(A,U,k,Z,F):n.vertexAttribPointer(A,U,k,Q,Z,F)}function C(A,U,k,Q){if(i.isWebGL2===!1&&(A.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Z=Q.attributes,F=k.getAttributes(),X=U.defaultAttributeValues;for(let H in F){let $=F[H];if($.location>=0){let z=Z[H];if(z===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(z=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(z=A.instanceColor)),z!==void 0){let Y=z.normalized,O=z.itemSize,J=e.get(z);if(J===void 0)continue;let K=J.buffer,ot=J.type,B=J.bytesPerElement,D=i.isWebGL2===!0&&(ot===n.INT||ot===n.UNSIGNED_INT||z.gpuType===qf);if(z.isInterleavedBufferAttribute){let et=z.data,G=et.stride,Ut=z.offset;if(et.isInstancedInterleavedBuffer){for(let ft=0;ft<$.locationSize;ft++)b($.location+ft,et.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ft=0;ft<$.locationSize;ft++)v($.location+ft);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ft=0;ft<$.locationSize;ft++)T($.location+ft,O/$.locationSize,ot,Y,G*B,(Ut+O/$.locationSize*ft)*B,D)}else{if(z.isInstancedBufferAttribute){for(let et=0;et<$.locationSize;et++)b($.location+et,z.meshPerAttribute);A.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let et=0;et<$.locationSize;et++)v($.location+et);n.bindBuffer(n.ARRAY_BUFFER,K);for(let et=0;et<$.locationSize;et++)T($.location+et,O/$.locationSize,ot,Y,O*B,O/$.locationSize*et*B,D)}}else if(X!==void 0){let Y=X[H];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv($.location,Y);break;case 3:n.vertexAttrib3fv($.location,Y);break;case 4:n.vertexAttrib4fv($.location,Y);break;default:n.vertexAttrib1fv($.location,Y)}}}}S()}function M(){N();for(let A in a){let U=a[A];for(let k in U){let Q=U[k];for(let Z in Q)p(Q[Z].object),delete Q[Z];delete U[k]}delete a[A]}}function w(A){if(a[A.id]===void 0)return;let U=a[A.id];for(let k in U){let Q=U[k];for(let Z in Q)p(Q[Z].object),delete Q[Z];delete U[k]}delete a[A.id]}function L(A){for(let U in a){let k=a[U];if(k[A.id]===void 0)continue;let Q=k[A.id];for(let Z in Q)p(Q[Z].object),delete Q[Z];delete k[A.id]}}function N(){W(),l=!0,h!==c&&(h=c,f(h.object))}function W(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:W,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function Hx(n,t,e,i){let s=i.isWebGL2,r;function o(l){r=l}function a(l,u){n.drawArrays(r,l,u),e.update(u,r,1)}function c(l,u,d){if(d===0)return;let f,p;if(s)f=n,p="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,l,u,d),e.update(u,r,d)}function h(l,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d;p++)this.render(l[p],u[p]);else{f.multiDrawArraysWEBGL(r,l,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Wx(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let h=o||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,v=o||t.has("OES_texture_float"),b=_&&v,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:b,maxSamples:S}}function Xx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ti,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?l(null):h();else{let y=r?0:i,_=y*4,v=m.clippingState||null;c.value=v,v=l(p,d,_,f);for(let b=0;b!==_;++b)v[b]=e[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function qx(n){let t=new WeakMap;function e(o,a){return a===_l?o.mapping=cr:a===yl&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===_l||a===yl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Al(c.height/2);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var On=class extends Ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,rf=[.125,.215,.35,.446,.526,.582],hs=20,il=new On,of=new Nt,sl=null,rl=0,ol=0,cs=(1+Math.sqrt(5))/2,Js=1/cs,af=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,cs,Js),new P(0,cs,-Js),new P(Js,0,cs),new P(-Js,0,cs),new P(cs,Js,0),new P(-cs,Js,0)],Ua=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sl,rl,ol),t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sl=this._renderer.getRenderTarget(),rl=this._renderer.getActiveCubeFace(),ol=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Qr,format:$n,colorSpace:Ai,depthBuffer:!1},s=cf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yx(r)),this._blurMaterial=Zx(r,t,e)}return s}_compileMaterial(t){let e=new It(this._lodPlanes[0],t);this._renderer.compile(e,il)}_sceneToCubeUV(t,e,i,s){let a=new tn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(of),l.toneMapping=Yi,l.autoClear=!1;let f=new Se({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),p=new It(new We,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(of),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let _=this._cubeSize;ia(s,y*_,m>2?_:0,_,_),l.setRenderTarget(s),x&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=d,l.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===cr||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ia(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,il)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=af[(s-1)%af.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new It(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*hs-1),x=r/p,g=isFinite(r)?1+Math.floor(l*x):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let m=[],y=0;for(let T=0;T<hs;++T){let C=T/x,M=Math.exp(-C*C/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let v=this._sizeLods[s],b=3*v*(s>_-er?s-_+er:0),S=4*(this._cubeSize-v);ia(e,b,S,3*v,2*v),c.setRenderTarget(e),c.render(u,il)}};function Yx(n){let t=[],e=[],i=[],s=n,r=n-er+1+rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-er?c=rf[o-n+er-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,u=1+h,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*f),_=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,C=S>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(M,x*p*S),_.set(d,g*p*S);let w=[S,S,S,S,S,S];v.set(w,m*p*S)}let b=new ie;b.setAttribute("position",new de(y,x)),b.setAttribute("uv",new de(_,g)),b.setAttribute("faceIndex",new de(v,m)),t.push(b),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function cf(n,t,e){let i=new Ci(n,t,e);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Zx(n,t,e){let i=new Float32Array(hs),s=new P(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function lf(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function hf(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function Jx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===_l||c===yl,l=c===cr||c===lr;if(h||l)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ua(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||l&&u&&s(u)){e===null&&(e=new Ua(n));let d=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function $x(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Kx(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],S=y[_+1],T=y[_+2];d.push(b,S,S,T,T,b)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,S=_+1,T=_+2;d.push(b,S,S,T,T,b)}}else return;let g=new(nd(d)?Pa:Ra)(d,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function l(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function jx(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,c;function h(f){a=f.type,c=f.bytesPerElement}function l(f,p){n.drawElements(r,p,a,f*c),e.update(p,r,1)}function u(f,p,x){if(x===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,f*c,x),e.update(p,r,x)}function d(f,p,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(f[m]/c,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,f,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function Qx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,t){return n[0]-t[0]}function e_(n,t){return Math.abs(t[1])-Math.abs(n[1])}function n_(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new ye,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,l,u){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=f!==void 0?f.length:0,x=r.get(l);if(x===void 0||x.count!==p){let A=function(){N.dispose(),r.delete(l),l.removeEventListener("dispose",A)};x!==void 0&&x.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],C=0;y===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let M=l.attributes.position.count*C,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let L=new Float32Array(M*w*4*p),N=new Aa(L,M,w,p);N.type=Hi,N.needsUpdate=!0;let W=C*4;for(let U=0;U<p;U++){let k=b[U],Q=S[U],Z=T[U],F=M*w*4*U;for(let X=0;X<k.count;X++){let H=X*W;y===!0&&(o.fromBufferAttribute(k,X),L[F+H+0]=o.x,L[F+H+1]=o.y,L[F+H+2]=o.z,L[F+H+3]=0),_===!0&&(o.fromBufferAttribute(Q,X),L[F+H+4]=o.x,L[F+H+5]=o.y,L[F+H+6]=o.z,L[F+H+7]=0),v===!0&&(o.fromBufferAttribute(Z,X),L[F+H+8]=o.x,L[F+H+9]=o.y,L[F+H+10]=o.z,L[F+H+11]=Z.itemSize===4?o.w:1)}}x={count:p,texture:N,size:new vt(M,w)},r.set(l,x),l.addEventListener("dispose",A)}let g=0;for(let y=0;y<d.length;y++)g+=d[y];let m=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,p=i[l.id];if(p===void 0||p.length!==f){p=[];for(let _=0;_<f;_++)p[_]=[_,0];i[l.id]=p}for(let _=0;_<f;_++){let v=p[_];v[0]=_,v[1]=d[_]}p.sort(e_);for(let _=0;_<8;_++)_<f&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(t_);let x=l.morphAttributes.position,g=l.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=a[_],b=v[0],S=v[1];b!==Number.MAX_SAFE_INTEGER&&S?(x&&l.getAttribute("morphTarget"+_)!==x[b]&&l.setAttribute("morphTarget"+_,x[b]),g&&l.getAttribute("morphNormal"+_)!==g[b]&&l.setAttribute("morphNormal"+_,g[b]),s[_]=S,m+=S):(x&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),g&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),s[_]=0)}let y=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function i_(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Da=class extends Fn{constructor(t,e,i,s,r,o,a,c,h,l){if(l=l!==void 0?l:fs,l!==fs&&l!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&l===fs&&(i=Gi),i===void 0&&l===hr&&(i=us),super(null,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},od=new Fn,ad=new Da(1,1);ad.compareFunction=ed;var cd=new Aa,ld=new Tl,hd=new La,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ec(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function c_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),qe(e,i)}}function l_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),qe(e,i)}}function h_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),qe(e,i)}}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?ad:od;e.setTexture2D(t||r,s)}function v_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ld,s)}function M_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hd,s)}function b_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cd,s)}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function w_(n,t){n.uniform1fv(this.addr,t)}function T_(n,t){let e=Mr(t,this.size,2);n.uniform2fv(this.addr,e)}function E_(n,t){let e=Mr(t,this.size,3);n.uniform3fv(this.addr,e)}function A_(n,t){let e=Mr(t,this.size,4);n.uniform4fv(this.addr,e)}function C_(n,t){let e=Mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function R_(n,t){let e=Mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P_(n,t){let e=Mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I_(n,t){n.uniform1iv(this.addr,t)}function L_(n,t){n.uniform2iv(this.addr,t)}function U_(n,t){n.uniform3iv(this.addr,t)}function D_(n,t){n.uniform4iv(this.addr,t)}function N_(n,t){n.uniform1uiv(this.addr,t)}function z_(n,t){n.uniform2uiv(this.addr,t)}function F_(n,t){n.uniform3uiv(this.addr,t)}function O_(n,t){n.uniform4uiv(this.addr,t)}function B_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function k_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function V_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||hd,r[o])}function G_(n,t,e){let i=this.cache,s=t.length,r=ec(e,s);Xe(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function H_(n){switch(n){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return U_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return z_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}var Cl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},Rl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},Pl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},al=/(\w+)(\])?(\[|\.)?/g;function gf(n,t){n.seq.push(t),n.map[t.id]=t}function W_(n,t,e){let i=n.name,s=i.length;for(al.lastIndex=0;;){let r=al.exec(i),o=al.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){gf(e,h===void 0?new Cl(a,n,t):new Rl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Pl(a),gf(e,u)),e=u}}}var or=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var X_=37297,q_=0;function Y_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Z_(n){let t=he.getPrimaries(he.workingColorSpace),e=he.getPrimaries(n),i;switch(t===e?i="":t===Ma&&e===va?i="LinearDisplayP3ToLinearSRGB":t===va&&e===Ma&&(i="LinearSRGBToLinearDisplayP3"),n){case Ai:case tc:return[i,"LinearTransferOETF"];case ue:case ch:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _f(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Y_(n.getShaderSource(t),o)}else return s}function J_(n,t){let e=Z_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function $_(n,t){let e;switch(t){case em:e="Linear";break;case nm:e="Reinhard";break;case im:e="OptimizedCineon";break;case sm:e="ACESFilmic";break;case om:e="AgX";break;case rm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function K_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(nr).join(`
`)}function j_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(nr).join(`
`)}function Q_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ty(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function nr(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(n){return n.replace(ey,iy)}var ny=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function iy(n,t){let e=Zt[t];if(e===void 0){let i=ny.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(n){return n.replace(sy,ry)}function ry(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function oy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function ay(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case lr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function ly(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wf:t="ENVMAP_BLENDING_MULTIPLY";break;case Qp:t="ENVMAP_BLENDING_MIX";break;case tm:t="ENVMAP_BLENDING_ADD";break}return t}function hy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function uy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=oy(e),h=ay(e),l=cy(e),u=ly(e),d=hy(e),f=e.isWebGL2?"":K_(e),p=j_(e),x=Q_(r),g=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(nr).join(`
`),m.length>0&&(m+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(nr).join(`
`),y.length>0&&(y+=`
`)):(m=[bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),y=[f,bf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?$_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=Il(o),o=yf(o,e),o=vf(o,e),a=Il(a),a=yf(a,e),a=vf(a,e),o=Mf(o),a=Mf(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+o,b=_+y+a,S=xf(s,s.VERTEX_SHADER,v),T=xf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function C(N){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(g).trim(),A=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(T).trim(),k=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,T);else{let Z=_f(s,S,"vertex"),F=_f(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+W+`
`+Z+`
`+F)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(A===""||U==="")&&(Q=!1);Q&&(N.diagnostics={runnable:k,programLog:W,vertexShader:{log:A,prefix:m},fragmentShader:{log:U,prefix:y}})}s.deleteShader(S),s.deleteShader(T),M=new or(s,g),w=ty(s,g)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,X_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var fy=0,Ll=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ul(t),e.set(t,i)),i}},Ul=class{constructor(t){this.id=fy++,this.code=t,this.usedTimes=0}};function dy(n,t,e,i,s,r,o){let a=new to,c=new Ll,h=[],l=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function g(M,w,L,N,W){let A=N.fog,U=W.geometry,k=M.isMeshStandardMaterial?N.environment:null,Q=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),Z=Q&&Q.mapping===Qa?Q.image.height:null,F=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=X!==void 0?X.length:0,$=0;U.morphAttributes.position!==void 0&&($=1),U.morphAttributes.normal!==void 0&&($=2),U.morphAttributes.color!==void 0&&($=3);let z,Y,O,J;if(F){let un=oi[F];z=un.vertexShader,Y=un.fragmentShader}else z=M.vertexShader,Y=M.fragmentShader,c.update(M),O=c.getVertexShaderID(M),J=c.getFragmentShaderID(M);let K=n.getRenderTarget(),ot=W.isInstancedMesh===!0,B=W.isBatchedMesh===!0,D=!!M.map,et=!!M.matcap,G=!!Q,Ut=!!M.aoMap,ft=!!M.lightMap,ht=!!M.bumpMap,it=!!M.normalMap,pt=!!M.displacementMap,gt=!!M.emissiveMap,R=!!M.metalnessMap,E=!!M.roughnessMap,q=M.anisotropy>0,ct=M.clearcoat>0,rt=M.iridescence>0,at=M.sheen>0,yt=M.transmission>0,dt=q&&!!M.anisotropyMap,Ct=ct&&!!M.clearcoatMap,Bt=ct&&!!M.clearcoatNormalMap,$t=ct&&!!M.clearcoatRoughnessMap,ut=rt&&!!M.iridescenceMap,ce=rt&&!!M.iridescenceThicknessMap,ee=at&&!!M.sheenColorMap,Ht=at&&!!M.sheenRoughnessMap,Dt=!!M.specularMap,Pt=!!M.specularColorMap,Yt=!!M.specularIntensityMap,ae=yt&&!!M.transmissionMap,Ne=yt&&!!M.thicknessMap,Qt=!!M.gradientMap,xt=!!M.alphaMap,V=M.alphaTest>0,bt=!!M.alphaHash,St=!!M.extensions,kt=!!U.attributes.uv1,zt=!!U.attributes.uv2,ge=!!U.attributes.uv3,xe=Yi;return M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=n.toneMapping),{isWebGL2:l,shaderID:F,shaderType:M.type,shaderName:M.name,vertexShader:z,fragmentShader:Y,defines:M.defines,customVertexShaderID:O,customFragmentShaderID:J,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:B,instancing:ot,instancingColor:ot&&W.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ai,map:D,matcap:et,envMap:G,envMapMode:G&&Q.mapping,envMapCubeUVHeight:Z,aoMap:Ut,lightMap:ft,bumpMap:ht,normalMap:it,displacementMap:d&&pt,emissiveMap:gt,normalMapObjectSpace:it&&M.normalMapType===_m,normalMapTangentSpace:it&&M.normalMapType===td,metalnessMap:R,roughnessMap:E,anisotropy:q,anisotropyMap:dt,clearcoat:ct,clearcoatMap:Ct,clearcoatNormalMap:Bt,clearcoatRoughnessMap:$t,iridescence:rt,iridescenceMap:ut,iridescenceThicknessMap:ce,sheen:at,sheenColorMap:ee,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:Pt,specularIntensityMap:Yt,transmission:yt,transmissionMap:ae,thicknessMap:Ne,gradientMap:Qt,opaque:M.transparent===!1&&M.blending===qi,alphaMap:xt,alphaTest:V,alphaHash:bt,combine:M.combine,mapUv:D&&x(M.map.channel),aoMapUv:Ut&&x(M.aoMap.channel),lightMapUv:ft&&x(M.lightMap.channel),bumpMapUv:ht&&x(M.bumpMap.channel),normalMapUv:it&&x(M.normalMap.channel),displacementMapUv:pt&&x(M.displacementMap.channel),emissiveMapUv:gt&&x(M.emissiveMap.channel),metalnessMapUv:R&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:dt&&x(M.anisotropyMap.channel),clearcoatMapUv:Ct&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Bt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$t&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(M.sheenRoughnessMap.channel),specularMapUv:Dt&&x(M.specularMap.channel),specularColorMapUv:Pt&&x(M.specularColorMap.channel),specularIntensityMapUv:Yt&&x(M.specularIntensityMap.channel),transmissionMapUv:ae&&x(M.transmissionMap.channel),thicknessMapUv:Ne&&x(M.thicknessMap.channel),alphaMapUv:xt&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(it||q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:kt,vertexUv2s:zt,vertexUv3s:ge,pointsUvs:W.isPoints===!0&&!!U.attributes.uv&&(D||xt),fog:!!A,useFog:M.fog===!0,fogExp2:A&&A.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:W.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:D&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fe,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:St&&M.extensions.derivatives===!0,extensionFragDepth:St&&M.extensions.fragDepth===!0,extensionDrawBuffers:St&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:St&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:St&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)w.push(L),w.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(w,M),_(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function _(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let w=p[M.type],L;if(w){let N=oi[w];L=n0.clone(N.uniforms)}else L=M.uniforms;return L}function b(M,w){let L;for(let N=0,W=h.length;N<W;N++){let A=h[N];if(A.cacheKey===w){L=A,++L.usedTimes;break}}return L===void 0&&(L=new uy(n,w,M,r),h.push(L)),L}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function py(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Sf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function wf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,d){e.length>1&&e.sort(u||my),i.length>1&&i.sort(d||Sf),s.length>1&&s.sort(d||Sf)}function l(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new wf,n.set(i,[o])):s>=r.length?(o=new wf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yy=0;function vy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function My(n,t){let e=new xy,i=_y(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new P);let r=new P,o=new ne,a=new ne;function c(l,u){let d=0,f=0,p=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let x=0,g=0,m=0,y=0,_=0,v=0,b=0,S=0,T=0,C=0,M=0;l.sort(vy);let w=u===!0?Math.PI:1;for(let N=0,W=l.length;N<W;N++){let A=l[N],U=A.color,k=A.intensity,Q=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=U.r*k*w,f+=U.g*k*w,p+=U.b*k*w;else if(A.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(A.sh.coefficients[F],k);M++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity*w),A.castShadow){let X=A.shadow,H=i.get(A);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,s.directionalShadow[x]=H,s.directionalShadowMap[x]=Z,s.directionalShadowMatrix[x]=A.shadow.matrix,v++}s.directional[x]=F,x++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(U).multiplyScalar(k*w),F.distance=Q,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,s.spot[m]=F;let X=A.shadow;if(A.map&&(s.spotLightMap[T]=A.map,T++,X.updateMatrices(A),A.castShadow&&C++),s.spotLightMatrix[m]=X.matrix,A.castShadow){let H=i.get(A);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,s.spotShadow[m]=H,s.spotShadowMap[m]=Z,S++}m++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(U).multiplyScalar(k),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),s.rectArea[y]=F,y++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity*w),F.distance=A.distance,F.decay=A.decay,A.castShadow){let X=A.shadow,H=i.get(A);H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,s.pointShadow[g]=H,s.pointShadowMap[g]=Z,s.pointShadowMatrix[g]=A.shadow.matrix,b++}s.point[g]=F,g++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(k*w),F.groundColor.copy(A.groundColor).multiplyScalar(k*w),s.hemi[_]=F,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=p;let L=s.hash;(L.directionalLength!==x||L.pointLength!==g||L.spotLength!==m||L.rectAreaLength!==y||L.hemiLength!==_||L.numDirectionalShadows!==v||L.numPointShadows!==b||L.numSpotShadows!==S||L.numSpotMaps!==T||L.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+T-C,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=C,s.numLightProbes=M,L.directionalLength=x,L.pointLength=g,L.spotLength=m,L.rectAreaLength=y,L.hemiLength=_,L.numDirectionalShadows=v,L.numPointShadows=b,L.numSpotShadows=S,L.numSpotMaps=T,L.numLightProbes=M,s.version=yy++)}function h(l,u){let d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let v=l[y];if(v.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let b=s.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let b=s.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let b=s.hemi[g];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:c,setupView:h,state:s}}function Tf(n,t){let e=new My(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function h(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function by(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Tf(n,t),e.set(r,[c])):o>=a.length?(c=new Tf(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var Dl=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nl=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`;function Ty(n,t,e){let i=new eo,s=new vt,r=new vt,o=new ye,a=new Dl({depthPacking:xm}),c=new Nl,h={},l=e.maxTextureSize,u={[Ji]:Mn,[Mn]:Ji,[fe]:fe},d=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new It(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hf;let m=this.type;this.render=function(S,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Xi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=m!==wi&&this.type===wi,A=m===wi&&this.type!==wi;for(let U=0,k=S.length;U<k;U++){let Q=S[U],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let F=Z.getFrameExtents();if(s.multiply(F),r.copy(Z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/F.x),s.x=r.x*F.x,Z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/F.y),s.y=r.y*F.y,Z.mapSize.y=r.y)),Z.map===null||W===!0||A===!0){let H=this.type!==wi?{minFilter:mn,magFilter:mn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ci(s.x,s.y,H),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let X=Z.getViewportCount();for(let H=0;H<X;H++){let $=Z.getViewport(H);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(o),Z.updateMatrices(Q,H),i=Z.getFrustum(),v(T,C,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===wi&&y(Z,C),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,w,L)};function y(S,T){let C=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ci(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,C,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,C,f,x,null)}function _(S,T,C,M){let w=null,L=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)w=L;else if(w=C.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let N=w.uuid,W=T.uuid,A=h[N];A===void 0&&(A={},h[N]=A);let U=A[W];U===void 0&&(U=w.clone(),A[W]=U,T.addEventListener("dispose",b)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,M===wi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=n.properties.get(w);N.light=C}return w}function v(S,T,C,M,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===wi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let W=t.update(S),A=S.material;if(Array.isArray(A)){let U=W.groups;for(let k=0,Q=U.length;k<Q;k++){let Z=U[k],F=A[Z.materialIndex];if(F&&F.visible){let X=_(S,F,M,w);S.onBeforeShadow(n,S,T,C,W,X,Z),n.renderBufferDirect(C,null,W,X,S,Z),S.onAfterShadow(n,S,T,C,W,X,Z)}}}else if(A.visible){let U=_(S,A,M,w);S.onBeforeShadow(n,S,T,C,W,U,null),n.renderBufferDirect(C,null,W,U,S,null),S.onAfterShadow(n,S,T,C,W,U,null)}}let N=S.children;for(let W=0,A=N.length;W<A;W++)v(N[W],T,C,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let C in h){let M=h[C],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function Ey(n,t,e){let i=e.isWebGL2;function s(){let V=!1,bt=new ye,St=null,kt=new ye(0,0,0,0);return{setMask:function(zt){St!==zt&&!V&&(n.colorMask(zt,zt,zt,zt),St=zt)},setLocked:function(zt){V=zt},setClear:function(zt,ge,xe,Ke,un){un===!0&&(zt*=Ke,ge*=Ke,xe*=Ke),bt.set(zt,ge,xe,Ke),kt.equals(bt)===!1&&(n.clearColor(zt,ge,xe,Ke),kt.copy(bt))},reset:function(){V=!1,St=null,kt.set(-1,0,0,0)}}}function r(){let V=!1,bt=null,St=null,kt=null;return{setTest:function(zt){zt?B(n.DEPTH_TEST):D(n.DEPTH_TEST)},setMask:function(zt){bt!==zt&&!V&&(n.depthMask(zt),bt=zt)},setFunc:function(zt){if(St!==zt){switch(zt){case qp:n.depthFunc(n.NEVER);break;case Yp:n.depthFunc(n.ALWAYS);break;case Zp:n.depthFunc(n.LESS);break;case ga:n.depthFunc(n.LEQUAL);break;case Jp:n.depthFunc(n.EQUAL);break;case $p:n.depthFunc(n.GEQUAL);break;case Kp:n.depthFunc(n.GREATER);break;case jp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=zt}},setLocked:function(zt){V=zt},setClear:function(zt){kt!==zt&&(n.clearDepth(zt),kt=zt)},reset:function(){V=!1,bt=null,St=null,kt=null}}}function o(){let V=!1,bt=null,St=null,kt=null,zt=null,ge=null,xe=null,Ke=null,un=null;return{setTest:function(_e){V||(_e?B(n.STENCIL_TEST):D(n.STENCIL_TEST))},setMask:function(_e){bt!==_e&&!V&&(n.stencilMask(_e),bt=_e)},setFunc:function(_e,fn,ri){(St!==_e||kt!==fn||zt!==ri)&&(n.stencilFunc(_e,fn,ri),St=_e,kt=fn,zt=ri)},setOp:function(_e,fn,ri){(ge!==_e||xe!==fn||Ke!==ri)&&(n.stencilOp(_e,fn,ri),ge=_e,xe=fn,Ke=ri)},setLocked:function(_e){V=_e},setClear:function(_e){un!==_e&&(n.clearStencil(_e),un=_e)},reset:function(){V=!1,bt=null,St=null,kt=null,zt=null,ge=null,xe=null,Ke=null,un=null}}}let a=new s,c=new r,h=new o,l=new WeakMap,u=new WeakMap,d={},f={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,b=null,S=null,T=null,C=null,M=new Nt(0,0,0),w=0,L=!1,N=null,W=null,A=null,U=null,k=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,F=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=F>=1):X.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=F>=2);let H=null,$={},z=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),O=new ye().fromArray(z),J=new ye().fromArray(Y);function K(V,bt,St,kt){let zt=new Uint8Array(4),ge=n.createTexture();n.bindTexture(V,ge),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<St;xe++)i&&(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)?n.texImage3D(bt,0,n.RGBA,1,1,kt,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(bt+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return ge}let ot={};ot[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),ot[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ot[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ot[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),B(n.DEPTH_TEST),c.setFunc(ga),gt(!1),R(ru),B(n.CULL_FACE),it(Xi);function B(V){d[V]!==!0&&(n.enable(V),d[V]=!0)}function D(V){d[V]!==!1&&(n.disable(V),d[V]=!1)}function et(V,bt){return f[V]!==bt?(n.bindFramebuffer(V,bt),f[V]=bt,i&&(V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=bt),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=bt)),!0):!1}function G(V,bt){let St=x,kt=!1;if(V)if(St=p.get(bt),St===void 0&&(St=[],p.set(bt,St)),V.isWebGLMultipleRenderTargets){let zt=V.texture;if(St.length!==zt.length||St[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,xe=zt.length;ge<xe;ge++)St[ge]=n.COLOR_ATTACHMENT0+ge;St.length=zt.length,kt=!0}}else St[0]!==n.COLOR_ATTACHMENT0&&(St[0]=n.COLOR_ATTACHMENT0,kt=!0);else St[0]!==n.BACK&&(St[0]=n.BACK,kt=!0);kt&&(e.isWebGL2?n.drawBuffers(St):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(St))}function Ut(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let ft={[ls]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Lp]:n.FUNC_REVERSE_SUBTRACT};if(i)ft[cu]=n.MIN,ft[lu]=n.MAX;else{let V=t.get("EXT_blend_minmax");V!==null&&(ft[cu]=V.MIN_EXT,ft[lu]=V.MAX_EXT)}let ht={[Up]:n.ZERO,[Dp]:n.ONE,[Np]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[Vp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Fp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[xl]:n.ONE_MINUS_SRC_ALPHA,[kp]:n.ONE_MINUS_DST_COLOR,[Op]:n.ONE_MINUS_DST_ALPHA,[Gp]:n.CONSTANT_COLOR,[Hp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Xp]:n.ONE_MINUS_CONSTANT_ALPHA};function it(V,bt,St,kt,zt,ge,xe,Ke,un,_e){if(V===Xi){m===!0&&(D(n.BLEND),m=!1);return}if(m===!1&&(B(n.BLEND),m=!0),V!==Pp){if(V!==y||_e!==L){if((_!==ls||S!==ls)&&(n.blendEquation(n.FUNC_ADD),_=ls,S=ls),_e)switch(V){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,b=null,T=null,C=null,M.set(0,0,0),w=0,y=V,L=_e}return}zt=zt||bt,ge=ge||St,xe=xe||kt,(bt!==_||zt!==S)&&(n.blendEquationSeparate(ft[bt],ft[zt]),_=bt,S=zt),(St!==v||kt!==b||ge!==T||xe!==C)&&(n.blendFuncSeparate(ht[St],ht[kt],ht[ge],ht[xe]),v=St,b=kt,T=ge,C=xe),(Ke.equals(M)===!1||un!==w)&&(n.blendColor(Ke.r,Ke.g,Ke.b,un),M.copy(Ke),w=un),y=V,L=!1}function pt(V,bt){V.side===fe?D(n.CULL_FACE):B(n.CULL_FACE);let St=V.side===Mn;bt&&(St=!St),gt(St),V.blending===qi&&V.transparent===!1?it(Xi):it(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),a.setMask(V.colorWrite);let kt=V.stencilWrite;h.setTest(kt),kt&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),q(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):D(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(V){N!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),N=V)}function R(V){V!==Cp?(B(n.CULL_FACE),V!==W&&(V===ru?n.cullFace(n.BACK):V===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):D(n.CULL_FACE),W=V}function E(V){V!==A&&(Z&&n.lineWidth(V),A=V)}function q(V,bt,St){V?(B(n.POLYGON_OFFSET_FILL),(U!==bt||k!==St)&&(n.polygonOffset(bt,St),U=bt,k=St)):D(n.POLYGON_OFFSET_FILL)}function ct(V){V?B(n.SCISSOR_TEST):D(n.SCISSOR_TEST)}function rt(V){V===void 0&&(V=n.TEXTURE0+Q-1),H!==V&&(n.activeTexture(V),H=V)}function at(V,bt,St){St===void 0&&(H===null?St=n.TEXTURE0+Q-1:St=H);let kt=$[St];kt===void 0&&(kt={type:void 0,texture:void 0},$[St]=kt),(kt.type!==V||kt.texture!==bt)&&(H!==St&&(n.activeTexture(St),H=St),n.bindTexture(V,bt||ot[V]),kt.type=V,kt.texture=bt)}function yt(){let V=$[H];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function dt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $t(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ht(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(V){O.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),O.copy(V))}function ae(V){J.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),J.copy(V))}function Ne(V,bt){let St=u.get(bt);St===void 0&&(St=new WeakMap,u.set(bt,St));let kt=St.get(V);kt===void 0&&(kt=n.getUniformBlockIndex(bt,V.name),St.set(V,kt))}function Qt(V,bt){let kt=u.get(bt).get(V);l.get(bt)!==kt&&(n.uniformBlockBinding(bt,kt,V.__bindingPointIndex),l.set(bt,kt))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},H=null,$={},f={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,b=null,S=null,T=null,C=null,M=new Nt(0,0,0),w=0,L=!1,N=null,W=null,A=null,U=null,k=null,O.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:B,disable:D,bindFramebuffer:et,drawBuffers:G,useProgram:Ut,setBlending:it,setMaterial:pt,setFlipSided:gt,setCullFace:R,setLineWidth:E,setPolygonOffset:q,setScissorTest:ct,activeTexture:rt,bindTexture:at,unbindTexture:yt,compressedTexImage2D:dt,compressedTexImage3D:Ct,texImage2D:Dt,texImage3D:Pt,updateUBOMapping:Ne,uniformBlockBinding:Qt,texStorage2D:ee,texStorage3D:Ht,texSubImage2D:Bt,texSubImage3D:$t,compressedTexSubImage2D:ut,compressedTexSubImage3D:ce,scissor:Yt,viewport:ae,reset:xt}}function Ay(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return f?new OffscreenCanvas(R,E):wa("canvas")}function x(R,E,q,ct){let rt=1;if((R.width>ct||R.height>ct)&&(rt=ct/Math.max(R.width,R.height)),rt<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let at=E?Sa:Math.floor,yt=at(rt*R.width),dt=at(rt*R.height);u===void 0&&(u=p(yt,dt));let Ct=q?p(yt,dt):u;return Ct.width=yt,Ct.height=dt,Ct.getContext("2d").drawImage(R,0,0,yt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+yt+"x"+dt+")."),Ct}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function g(R){return Sl(R.width)&&Sl(R.height)}function m(R){return a?!1:R.wrapS!==Jn||R.wrapT!==Jn||R.minFilter!==mn&&R.minFilter!==Nn}function y(R,E){return R.generateMipmaps&&E&&R.minFilter!==mn&&R.minFilter!==Nn}function _(R){n.generateMipmap(R)}function v(R,E,q,ct,rt=!1){if(a===!1)return E;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at=E;if(E===n.RED&&(q===n.FLOAT&&(at=n.R32F),q===n.HALF_FLOAT&&(at=n.R16F),q===n.UNSIGNED_BYTE&&(at=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(at=n.R8UI),q===n.UNSIGNED_SHORT&&(at=n.R16UI),q===n.UNSIGNED_INT&&(at=n.R32UI),q===n.BYTE&&(at=n.R8I),q===n.SHORT&&(at=n.R16I),q===n.INT&&(at=n.R32I)),E===n.RG&&(q===n.FLOAT&&(at=n.RG32F),q===n.HALF_FLOAT&&(at=n.RG16F),q===n.UNSIGNED_BYTE&&(at=n.RG8)),E===n.RGBA){let yt=rt?ya:he.getTransfer(ct);q===n.FLOAT&&(at=n.RGBA32F),q===n.HALF_FLOAT&&(at=n.RGBA16F),q===n.UNSIGNED_BYTE&&(at=yt===be?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(R,E,q){return y(R,q)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function S(R){return R===mn||R===hu||R===Uc?n.NEAREST:n.LINEAR}function T(R){let E=R.target;E.removeEventListener("dispose",T),M(E),E.isVideoTexture&&l.delete(E)}function C(R){let E=R.target;E.removeEventListener("dispose",C),L(E)}function M(R){let E=i.get(R);if(E.__webglInit===void 0)return;let q=R.source,ct=d.get(q);if(ct){let rt=ct[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(R),Object.keys(ct).length===0&&d.delete(q)}i.remove(R)}function w(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let q=R.source,ct=d.get(q);delete ct[E.__cacheKey],o.memory.textures--}function L(R){let E=R.texture,q=i.get(R),ct=i.get(E);if(ct.__webglTexture!==void 0&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(q.__webglFramebuffer[rt]))for(let at=0;at<q.__webglFramebuffer[rt].length;at++)n.deleteFramebuffer(q.__webglFramebuffer[rt][at]);else n.deleteFramebuffer(q.__webglFramebuffer[rt]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[rt])}else{if(Array.isArray(q.__webglFramebuffer))for(let rt=0;rt<q.__webglFramebuffer.length;rt++)n.deleteFramebuffer(q.__webglFramebuffer[rt]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let rt=0;rt<q.__webglColorRenderbuffer.length;rt++)q.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[rt]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let rt=0,at=E.length;rt<at;rt++){let yt=i.get(E[rt]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),o.memory.textures--),i.remove(E[rt])}i.remove(E),i.remove(R)}let N=0;function W(){N=0}function A(){let R=N;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function U(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function k(R,E){let q=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let ct=R.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(q,R,E);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function Q(R,E){let q=i.get(R);if(R.version>0&&q.__version!==R.version){O(q,R,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function Z(R,E){let q=i.get(R);if(R.version>0&&q.__version!==R.version){O(q,R,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function F(R,E){let q=i.get(R);if(R.version>0&&q.__version!==R.version){J(q,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let X={[Kr]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[vl]:n.MIRRORED_REPEAT},H={[mn]:n.NEAREST,[hu]:n.NEAREST_MIPMAP_NEAREST,[Uc]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[am]:n.LINEAR_MIPMAP_NEAREST,[jr]:n.LINEAR_MIPMAP_LINEAR},$={[ym]:n.NEVER,[Tm]:n.ALWAYS,[vm]:n.LESS,[ed]:n.LEQUAL,[Mm]:n.EQUAL,[wm]:n.GEQUAL,[bm]:n.GREATER,[Sm]:n.NOTEQUAL};function z(R,E,q){if(q?(n.texParameteri(R,n.TEXTURE_WRAP_S,X[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,X[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,X[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,H[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,H[E.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==Jn||E.wrapT!==Jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,S(E.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,S(E.minFilter)),E.minFilter!==mn&&E.minFilter!==Nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,$[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ct=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===mn||E.minFilter!==Uc&&E.minFilter!==jr||E.type===Hi&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===Qr&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function Y(R,E){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",T));let ct=E.source,rt=d.get(ct);rt===void 0&&(rt={},d.set(ct,rt));let at=U(E);if(at!==R.__cacheKey){rt[at]===void 0&&(rt[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[at].usedTimes++;let yt=rt[R.__cacheKey];yt!==void 0&&(rt[R.__cacheKey].usedTimes--,yt.usedTimes===0&&w(E)),R.__cacheKey=at,R.__webglTexture=rt[at].texture}return q}function O(R,E,q){let ct=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=n.TEXTURE_3D);let rt=Y(R,E),at=E.source;e.bindTexture(ct,R.__webglTexture,n.TEXTURE0+q);let yt=i.get(at);if(at.version!==yt.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let dt=he.getPrimaries(he.workingColorSpace),Ct=E.colorSpace===zn?null:he.getPrimaries(E.colorSpace),Bt=E.colorSpace===zn||dt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let $t=m(E)&&g(E.image)===!1,ut=x(E.image,$t,!1,s.maxTextureSize);ut=gt(E,ut);let ce=g(ut)||a,ee=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),Dt=v(E.internalFormat,ee,Ht,E.colorSpace,E.isVideoTexture);z(ct,E,ce);let Pt,Yt=E.mipmaps,ae=a&&E.isVideoTexture!==!0&&Dt!==jf,Ne=yt.__version===void 0||rt===!0,Qt=b(E,ut,ce);if(E.isDepthTexture)Dt=n.DEPTH_COMPONENT,a?E.type===Hi?Dt=n.DEPTH_COMPONENT32F:E.type===Gi?Dt=n.DEPTH_COMPONENT24:E.type===us?Dt=n.DEPTH24_STENCIL8:Dt=n.DEPTH_COMPONENT16:E.type===Hi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===fs&&Dt===n.DEPTH_COMPONENT&&E.type!==ah&&E.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Gi,Ht=r.convert(E.type)),E.format===hr&&Dt===n.DEPTH_COMPONENT&&(Dt=n.DEPTH_STENCIL,E.type!==us&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=us,Ht=r.convert(E.type))),Ne&&(ae?e.texStorage2D(n.TEXTURE_2D,1,Dt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Dt,ut.width,ut.height,0,ee,Ht,null));else if(E.isDataTexture)if(Yt.length>0&&ce){ae&&Ne&&e.texStorage2D(n.TEXTURE_2D,Qt,Dt,Yt[0].width,Yt[0].height);for(let xt=0,V=Yt.length;xt<V;xt++)Pt=Yt[xt],ae?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,ee,Ht,Pt.data):e.texImage2D(n.TEXTURE_2D,xt,Dt,Pt.width,Pt.height,0,ee,Ht,Pt.data);E.generateMipmaps=!1}else ae?(Ne&&e.texStorage2D(n.TEXTURE_2D,Qt,Dt,ut.width,ut.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,ee,Ht,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,ut.width,ut.height,0,ee,Ht,ut.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ae&&Ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Dt,Yt[0].width,Yt[0].height,ut.depth);for(let xt=0,V=Yt.length;xt<V;xt++)Pt=Yt[xt],E.format!==$n?ee!==null?ae?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,ut.depth,ee,Pt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Dt,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,Pt.width,Pt.height,ut.depth,ee,Ht,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Dt,Pt.width,Pt.height,ut.depth,0,ee,Ht,Pt.data)}else{ae&&Ne&&e.texStorage2D(n.TEXTURE_2D,Qt,Dt,Yt[0].width,Yt[0].height);for(let xt=0,V=Yt.length;xt<V;xt++)Pt=Yt[xt],E.format!==$n?ee!==null?ae?e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,ee,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Dt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Pt.width,Pt.height,ee,Ht,Pt.data):e.texImage2D(n.TEXTURE_2D,xt,Dt,Pt.width,Pt.height,0,ee,Ht,Pt.data)}else if(E.isDataArrayTexture)ae?(Ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Dt,ut.width,ut.height,ut.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ee,Ht,ut.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,ut.width,ut.height,ut.depth,0,ee,Ht,ut.data);else if(E.isData3DTexture)ae?(Ne&&e.texStorage3D(n.TEXTURE_3D,Qt,Dt,ut.width,ut.height,ut.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ee,Ht,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,ut.width,ut.height,ut.depth,0,ee,Ht,ut.data);else if(E.isFramebufferTexture){if(Ne)if(ae)e.texStorage2D(n.TEXTURE_2D,Qt,Dt,ut.width,ut.height);else{let xt=ut.width,V=ut.height;for(let bt=0;bt<Qt;bt++)e.texImage2D(n.TEXTURE_2D,bt,Dt,xt,V,0,ee,Ht,null),xt>>=1,V>>=1}}else if(Yt.length>0&&ce){ae&&Ne&&e.texStorage2D(n.TEXTURE_2D,Qt,Dt,Yt[0].width,Yt[0].height);for(let xt=0,V=Yt.length;xt<V;xt++)Pt=Yt[xt],ae?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,ee,Ht,Pt):e.texImage2D(n.TEXTURE_2D,xt,Dt,ee,Ht,Pt);E.generateMipmaps=!1}else ae?(Ne&&e.texStorage2D(n.TEXTURE_2D,Qt,Dt,ut.width,ut.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,Ht,ut)):e.texImage2D(n.TEXTURE_2D,0,Dt,ee,Ht,ut);y(E,ce)&&_(ct),yt.__version=at.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function J(R,E,q){if(E.image.length!==6)return;let ct=Y(R,E),rt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let at=i.get(rt);if(rt.version!==at.__version||ct===!0){e.activeTexture(n.TEXTURE0+q);let yt=he.getPrimaries(he.workingColorSpace),dt=E.colorSpace===zn?null:he.getPrimaries(E.colorSpace),Ct=E.colorSpace===zn||yt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,$t=E.image[0]&&E.image[0].isDataTexture,ut=[];for(let xt=0;xt<6;xt++)!Bt&&!$t?ut[xt]=x(E.image[xt],!1,!0,s.maxCubemapSize):ut[xt]=$t?E.image[xt].image:E.image[xt],ut[xt]=gt(E,ut[xt]);let ce=ut[0],ee=g(ce)||a,Ht=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),Pt=v(E.internalFormat,Ht,Dt,E.colorSpace),Yt=a&&E.isVideoTexture!==!0,ae=at.__version===void 0||ct===!0,Ne=b(E,ce,ee);z(n.TEXTURE_CUBE_MAP,E,ee);let Qt;if(Bt){Yt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Pt,ce.width,ce.height);for(let xt=0;xt<6;xt++){Qt=ut[xt].mipmaps;for(let V=0;V<Qt.length;V++){let bt=Qt[V];E.format!==$n?Ht!==null?Yt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V,0,0,bt.width,bt.height,Ht,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V,Pt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V,0,0,bt.width,bt.height,Ht,Dt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V,Pt,bt.width,bt.height,0,Ht,Dt,bt.data)}}}else{Qt=E.mipmaps,Yt&&ae&&(Qt.length>0&&Ne++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Pt,ut[0].width,ut[0].height));for(let xt=0;xt<6;xt++)if($t){Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ut[xt].width,ut[xt].height,Ht,Dt,ut[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Pt,ut[xt].width,ut[xt].height,0,Ht,Dt,ut[xt].data);for(let V=0;V<Qt.length;V++){let St=Qt[V].image[xt].image;Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V+1,0,0,St.width,St.height,Ht,Dt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V+1,Pt,St.width,St.height,0,Ht,Dt,St.data)}}else{Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Ht,Dt,ut[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Pt,Ht,Dt,ut[xt]);for(let V=0;V<Qt.length;V++){let bt=Qt[V];Yt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V+1,0,0,Ht,Dt,bt.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,V+1,Pt,Ht,Dt,bt.image[xt])}}}y(E,ee)&&_(n.TEXTURE_CUBE_MAP),at.__version=rt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function K(R,E,q,ct,rt,at){let yt=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),Ct=v(q.internalFormat,yt,dt,q.colorSpace);if(!i.get(E).__hasExternalTextures){let $t=Math.max(1,E.width>>at),ut=Math.max(1,E.height>>at);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,at,Ct,$t,ut,E.depth,0,yt,dt,null):e.texImage2D(rt,at,Ct,$t,ut,0,yt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),it(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,rt,i.get(q).__webglTexture,0,ht(E)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,rt,i.get(q).__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(R,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let ct=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||it(E)){let rt=E.depthTexture;rt&&rt.isDepthTexture&&(rt.type===Hi?ct=n.DEPTH_COMPONENT32F:rt.type===Gi&&(ct=n.DEPTH_COMPONENT24));let at=ht(E);it(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,ct,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,at,ct,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ct,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){let ct=ht(E);q&&it(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,n.DEPTH24_STENCIL8,E.width,E.height):it(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let ct=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let rt=0;rt<ct.length;rt++){let at=ct[rt],yt=r.convert(at.format,at.colorSpace),dt=r.convert(at.type),Ct=v(at.internalFormat,yt,dt,at.colorSpace),Bt=ht(E);q&&it(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Ct,E.width,E.height):it(E)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Ct,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function B(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let ct=i.get(E.depthTexture).__webglTexture,rt=ht(E);if(E.depthTexture.format===fs)it(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(E.depthTexture.format===hr)it(E)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function D(R){let E=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");B(E.__webglFramebuffer,R)}else if(q){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]=n.createRenderbuffer(),ot(E.__webglDepthbuffer[ct],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),ot(E.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,E,q){let ct=i.get(R);E!==void 0&&K(ct.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&D(R)}function G(R){let E=R.texture,q=i.get(R),ct=i.get(E);R.addEventListener("dispose",C),R.isWebGLMultipleRenderTargets!==!0&&(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=E.version,o.memory.textures++);let rt=R.isWebGLCubeRenderTarget===!0,at=R.isWebGLMultipleRenderTargets===!0,yt=g(R)||a;if(rt){q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(a&&E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[dt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)q.__webglFramebuffer[dt][Ct]=n.createFramebuffer()}else q.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let dt=0;dt<E.mipmaps.length;dt++)q.__webglFramebuffer[dt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(at)if(s.drawBuffers){let dt=R.texture;for(let Ct=0,Bt=dt.length;Ct<Bt;Ct++){let $t=i.get(dt[Ct]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&it(R)===!1){let dt=at?E:[E];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ct=0;Ct<dt.length;Ct++){let Bt=dt[Ct];q.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Ct]);let $t=r.convert(Bt.format,Bt.colorSpace),ut=r.convert(Bt.type),ce=v(Bt.internalFormat,$t,ut,Bt.colorSpace,R.isXRRenderTarget===!0),ee=ht(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ce,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,q.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),z(n.TEXTURE_CUBE_MAP,E,yt);for(let dt=0;dt<6;dt++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)K(q.__webglFramebuffer[dt][Ct],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct);else K(q.__webglFramebuffer[dt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);y(E,yt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let dt=R.texture;for(let Ct=0,Bt=dt.length;Ct<Bt;Ct++){let $t=dt[Ct],ut=i.get($t);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),z(n.TEXTURE_2D,$t,yt),K(q.__webglFramebuffer,R,$t,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,0),y($t,yt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?dt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,ct.__webglTexture),z(dt,E,yt),a&&E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)K(q.__webglFramebuffer[Ct],R,E,n.COLOR_ATTACHMENT0,dt,Ct);else K(q.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,dt,0);y(E,yt)&&_(dt),e.unbindTexture()}R.depthBuffer&&D(R)}function Ut(R){let E=g(R)||a,q=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ct=0,rt=q.length;ct<rt;ct++){let at=q[ct];if(y(at,E)){let yt=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,dt=i.get(at).__webglTexture;e.bindTexture(yt,dt),_(yt),e.unbindTexture()}}}function ft(R){if(a&&R.samples>0&&it(R)===!1){let E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],q=R.width,ct=R.height,rt=n.COLOR_BUFFER_BIT,at=[],yt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(R),Ct=R.isWebGLMultipleRenderTargets===!0;if(Ct)for(let Bt=0;Bt<E.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Bt=0;Bt<E.length;Bt++){at.push(n.COLOR_ATTACHMENT0+Bt),R.depthBuffer&&at.push(yt);let $t=dt.__ignoreDepthValues!==void 0?dt.__ignoreDepthValues:!1;if($t===!1&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),Ct&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Bt]),$t===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[yt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[yt])),Ct){let ut=i.get(E[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,q,ct,0,0,q,ct,rt,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let Bt=0;Bt<E.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[Bt]);let $t=i.get(E[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}}function ht(R){return Math.min(s.maxSamples,R.samples)}function it(R){let E=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(R){let E=o.render.frame;l.get(R)!==E&&(l.set(R,E),R.update())}function gt(R,E){let q=R.colorSpace,ct=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===bl||q!==Ai&&q!==zn&&(he.getTransfer(q)===be?a===!1?t.has("EXT_sRGB")===!0&&ct===$n?(R.format=bl,R.minFilter=Nn,R.generateMipmaps=!1):E=Ta.sRGBToLinear(E):(ct!==$n||rt!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}this.allocateTextureUnit=A,this.resetTextureUnits=W,this.setTexture2D=k,this.setTexture2DArray=Q,this.setTexture3D=Z,this.setTextureCube=F,this.rebindTextures=et,this.setupRenderTarget=G,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=D,this.setupFrameBufferTexture=K,this.useMultisampledRTT=it}function Cy(n,t,e){let i=e.isWebGL2;function s(r,o=zn){let a,c=he.getTransfer(o);if(r===Zi)return n.UNSIGNED_BYTE;if(r===Yf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Zf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===cm)return n.BYTE;if(r===lm)return n.SHORT;if(r===ah)return n.UNSIGNED_SHORT;if(r===qf)return n.INT;if(r===Gi)return n.UNSIGNED_INT;if(r===Hi)return n.FLOAT;if(r===Qr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===hm)return n.ALPHA;if(r===$n)return n.RGBA;if(r===um)return n.LUMINANCE;if(r===fm)return n.LUMINANCE_ALPHA;if(r===fs)return n.DEPTH_COMPONENT;if(r===hr)return n.DEPTH_STENCIL;if(r===bl)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===dm)return n.RED;if(r===Jf)return n.RED_INTEGER;if(r===pm)return n.RG;if(r===$f)return n.RG_INTEGER;if(r===Kf)return n.RGBA_INTEGER;if(r===Dc||r===Nc||r===zc||r===Fc)if(c===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Dc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Dc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Fc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uu||r===fu||r===du||r===pu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===uu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===du)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===jf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===mu||r===gu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===mu)return c===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===gu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xu||r===_u||r===yu||r===vu||r===Mu||r===bu||r===Su||r===wu||r===Tu||r===Eu||r===Au||r===Cu||r===Ru||r===Pu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_u)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===vu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Su)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Eu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Au)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ru)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pu)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Oc||r===Iu||r===Lu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Oc)return c===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Iu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mm||r===Uu||r===Du||r===Nu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Oc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Uu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Du)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===us?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var zl=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},At=class extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=l.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fl=class extends $i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,d=null,f=null,p=null,x=e.getContextAttributes(),g=null,m=null,y=[],_=[],v=new vt,b=null,S=new tn;S.layers.enable(1),S.viewport=new ye;let T=new tn;T.layers.enable(2),T.viewport=new ye;let C=[S,T],M=new zl;M.layers.enable(1),M.layers.enable(2);let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Y=y[z];return Y===void 0&&(Y=new Yr,y[z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(z){let Y=y[z];return Y===void 0&&(Y=new Yr,y[z]=Y),Y.getGripSpace()},this.getHand=function(z){let Y=y[z];return Y===void 0&&(Y=new Yr,y[z]=Y),Y.getHandSpace()};function N(z){let Y=_.indexOf(z.inputSource);if(Y===-1)return;let O=y[Y];O!==void 0&&(O.update(z.inputSource,z.frame,h||o),O.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",A);for(let z=0;z<y.length;z++){let Y=_[z];Y!==null&&(_[z]=null,y[z].disconnect(Y))}w=null,L=null,t.setRenderTarget(g),f=null,d=null,u=null,s=null,m=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",W),s.addEventListener("inputsourceschange",A),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Ci(f.framebufferWidth,f.framebufferHeight,{format:$n,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Y=null,O=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=x.stencil?hr:fs,O=x.stencil?us:Gi);let K={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new Ci(d.textureWidth,d.textureHeight,{format:$n,type:Zi,depthTexture:new Da(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ot=t.properties.get(m);ot.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function A(z){for(let Y=0;Y<z.removed.length;Y++){let O=z.removed[Y],J=_.indexOf(O);J>=0&&(_[J]=null,y[J].disconnect(O))}for(let Y=0;Y<z.added.length;Y++){let O=z.added[Y],J=_.indexOf(O);if(J===-1){for(let ot=0;ot<y.length;ot++)if(ot>=_.length){_.push(O),J=ot;break}else if(_[ot]===null){_[ot]=O,J=ot;break}if(J===-1)break}let K=y[J];K&&K.connect(O)}}let U=new P,k=new P;function Q(z,Y,O){U.setFromMatrixPosition(Y.matrixWorld),k.setFromMatrixPosition(O.matrixWorld);let J=U.distanceTo(k),K=Y.projectionMatrix.elements,ot=O.projectionMatrix.elements,B=K[14]/(K[10]-1),D=K[14]/(K[10]+1),et=(K[9]+1)/K[5],G=(K[9]-1)/K[5],Ut=(K[8]-1)/K[0],ft=(ot[8]+1)/ot[0],ht=B*Ut,it=B*ft,pt=J/(-Ut+ft),gt=pt*-Ut;Y.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(gt),z.translateZ(pt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert();let R=B+pt,E=D+pt,q=ht-gt,ct=it+(J-gt),rt=et*D/E*R,at=G*D/E*R;z.projectionMatrix.makePerspective(q,ct,rt,at,R,E),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}function Z(z,Y){Y===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Y.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;M.near=T.near=S.near=z.near,M.far=T.far=S.far=z.far,(w!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,L=M.far);let Y=z.parent,O=M.cameras;Z(M,Y);for(let J=0;J<O.length;J++)Z(O[J],Y);O.length===2?Q(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),F(z,M,Y)};function F(z,Y,O){O===null?z.matrix.copy(Y.matrixWorld):(z.matrix.copy(O.matrixWorld),z.matrix.invert(),z.matrix.multiply(Y.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Y.projectionMatrix),z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ur*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)};let X=null;function H(z,Y){if(l=Y.getViewerPose(h||o),p=Y,l!==null){let O=l.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let J=!1;O.length!==M.cameras.length&&(M.cameras.length=0,J=!0);for(let K=0;K<O.length;K++){let ot=O[K],B=null;if(f!==null)B=f.getViewport(ot);else{let et=u.getViewSubImage(d,ot);B=et.viewport,K===0&&(t.setRenderTargetTextures(m,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(m))}let D=C[K];D===void 0&&(D=new tn,D.layers.enable(K),D.viewport=new ye,C[K]=D),D.matrix.fromArray(ot.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(ot.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(B.x,B.y,B.width,B.height),K===0&&(M.matrix.copy(D.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),J===!0&&M.cameras.push(D)}}for(let O=0;O<y.length;O++){let J=_[O],K=y[O];J!==null&&K!==void 0&&K.update(J,Y,h||o)}X&&X(z,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),p=null}let $=new rd;$.setAnimationLoop(H),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}};function Py(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,sd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),l(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let b=_.program;i.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(d(y),r[y.id]=S)}function l(y){let _=u();y.__bindingPointIndex=_;let v=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],v=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=C.length;M<w;M++){let L=C[M];if(f(L,S,M,b)===!0){let N=L.__offset,W=Array.isArray(L.value)?L.value:[L.value],A=0;for(let U=0;U<W.length;U++){let k=W[U],Q=x(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,N+A,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,_,v,b){let S=y.value,T=_+"_"+v;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let C=b[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(y){let _=y.uniforms,v=0,b=16;for(let T=0,C=_.length;T<C;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,L=M.length;w<L;w++){let N=M[w],W=Array.isArray(N.value)?N.value:[N.value];for(let A=0,U=W.length;A<U;A++){let k=W[A],Q=x(k),Z=v%b;Z!==0&&b-Z<Q.boundary&&(v+=b-Z),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Q.storage}}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var no=class{constructor(t={}){let{canvas:e=km(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),p=new Int32Array(4),x=null,g=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this._useLegacyLights=!1,this.toneMapping=Yi,this.toneMappingExposure=1;let _=this,v=!1,b=0,S=0,T=null,C=-1,M=null,w=new ye,L=new ye,N=null,W=new Nt(0),A=0,U=e.width,k=e.height,Q=1,Z=null,F=null,X=new ye(0,0,U,k),H=new ye(0,0,U,k),$=!1,z=new eo,Y=!1,O=!1,J=null,K=new ne,ot=new vt,B=new P,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function et(){return T===null?Q:1}let G=i;function Ut(I,j){for(let nt=0;nt<I.length;nt++){let st=I[nt],tt=e.getContext(st,j);if(tt!==null)return tt}return null}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",bt,!1),G===null){let j=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&j.shift(),G=Ut(j,I),G===null)throw Ut(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ft,ht,it,pt,gt,R,E,q,ct,rt,at,yt,dt,Ct,Bt,$t,ut,ce,ee,Ht,Dt,Pt,Yt,ae;function Ne(){ft=new $x(G),ht=new Wx(G,ft,t),ft.init(ht),Pt=new Cy(G,ft,ht),it=new Ey(G,ft,ht),pt=new Qx(G),gt=new py,R=new Ay(G,ft,it,gt,ht,Pt,pt),E=new qx(_),q=new Jx(_),ct=new a0(G,ht),Yt=new Gx(G,ft,ct,ht),rt=new Kx(G,ct,pt,Yt),at=new i_(G,rt,ct,pt),ee=new n_(G,ht,R),$t=new Xx(gt),yt=new dy(_,E,q,ft,ht,Yt,$t),dt=new Py(_,gt),Ct=new gy,Bt=new by(ft,ht),ce=new Vx(_,E,q,it,at,d,c),ut=new Ty(_,at,ht),ae=new Iy(G,pt,ht,it),Ht=new Hx(G,ft,pt,ht),Dt=new jx(G,ft,pt,ht),pt.programs=yt.programs,_.capabilities=ht,_.extensions=ft,_.properties=gt,_.renderLists=Ct,_.shadowMap=ut,_.state=it,_.info=pt}Ne();let Qt=new Fl(_,G);this.xr=Qt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I!==void 0&&(Q=I,this.setSize(U,k,!1))},this.getSize=function(I){return I.set(U,k)},this.setSize=function(I,j,nt=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,k=j,e.width=Math.floor(I*Q),e.height=Math.floor(j*Q),nt===!0&&(e.style.width=I+"px",e.style.height=j+"px"),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(U*Q,k*Q).floor()},this.setDrawingBufferSize=function(I,j,nt){U=I,k=j,Q=nt,e.width=Math.floor(I*nt),e.height=Math.floor(j*nt),this.setViewport(0,0,I,j)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(X)},this.setViewport=function(I,j,nt,st){I.isVector4?X.set(I.x,I.y,I.z,I.w):X.set(I,j,nt,st),it.viewport(w.copy(X).multiplyScalar(Q).floor())},this.getScissor=function(I){return I.copy(H)},this.setScissor=function(I,j,nt,st){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,j,nt,st),it.scissor(L.copy(H).multiplyScalar(Q).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(I){it.setScissorTest($=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){F=I},this.getClearColor=function(I){return I.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(I=!0,j=!0,nt=!0){let st=0;if(I){let tt=!1;if(T!==null){let Et=T.texture.format;tt=Et===Kf||Et===$f||Et===Jf}if(tt){let Et=T.texture.type,Lt=Et===Zi||Et===Gi||Et===ah||Et===us||Et===Yf||Et===Zf,Ft=ce.getClearColor(),Gt=ce.getClearAlpha(),Kt=Ft.r,Wt=Ft.g,qt=Ft.b;Lt?(f[0]=Kt,f[1]=Wt,f[2]=qt,f[3]=Gt,G.clearBufferuiv(G.COLOR,0,f)):(p[0]=Kt,p[1]=Wt,p[2]=qt,p[3]=Gt,G.clearBufferiv(G.COLOR,0,p))}else st|=G.COLOR_BUFFER_BIT}j&&(st|=G.DEPTH_BUFFER_BIT),nt&&(st|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ct.dispose(),Bt.dispose(),gt.dispose(),E.dispose(),q.dispose(),at.dispose(),Yt.dispose(),ae.dispose(),yt.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",un),Qt.removeEventListener("sessionend",_e),J&&(J.dispose(),J=null),fn.stop()};function xt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let I=pt.autoReset,j=ut.enabled,nt=ut.autoUpdate,st=ut.needsUpdate,tt=ut.type;Ne(),pt.autoReset=I,ut.enabled=j,ut.autoUpdate=nt,ut.needsUpdate=st,ut.type=tt}function bt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function St(I){let j=I.target;j.removeEventListener("dispose",St),kt(j)}function kt(I){zt(I),gt.remove(I)}function zt(I){let j=gt.get(I).programs;j!==void 0&&(j.forEach(function(nt){yt.releaseProgram(nt)}),I.isShaderMaterial&&yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,nt,st,tt,Et){j===null&&(j=D);let Lt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ft=wp(I,j,nt,st,tt);it.setMaterial(st,Lt);let Gt=nt.index,Kt=1;if(st.wireframe===!0){if(Gt=rt.getWireframeAttribute(nt),Gt===void 0)return;Kt=2}let Wt=nt.drawRange,qt=nt.attributes.position,Oe=Wt.start*Kt,wn=(Wt.start+Wt.count)*Kt;Et!==null&&(Oe=Math.max(Oe,Et.start*Kt),wn=Math.min(wn,(Et.start+Et.count)*Kt)),Gt!==null?(Oe=Math.max(Oe,0),wn=Math.min(wn,Gt.count)):qt!=null&&(Oe=Math.max(Oe,0),wn=Math.min(wn,qt.count));let je=wn-Oe;if(je<0||je===1/0)return;Yt.setup(tt,st,Ft,nt,Gt);let _i,Ce=Ht;if(Gt!==null&&(_i=ct.get(Gt),Ce=Dt,Ce.setIndex(_i)),tt.isMesh)st.wireframe===!0?(it.setLineWidth(st.wireframeLinewidth*et()),Ce.setMode(G.LINES)):Ce.setMode(G.TRIANGLES);else if(tt.isLine){let te=st.linewidth;te===void 0&&(te=1),it.setLineWidth(te*et()),tt.isLineSegments?Ce.setMode(G.LINES):tt.isLineLoop?Ce.setMode(G.LINE_LOOP):Ce.setMode(G.LINE_STRIP)}else tt.isPoints?Ce.setMode(G.POINTS):tt.isSprite&&Ce.setMode(G.TRIANGLES);if(tt.isBatchedMesh)Ce.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else if(tt.isInstancedMesh)Ce.renderInstances(Oe,je,tt.count);else if(nt.isInstancedBufferGeometry){let te=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Rc=Math.min(nt.instanceCount,te);Ce.renderInstances(Oe,je,Rc)}else Ce.render(Oe,je)};function ge(I,j,nt){I.transparent===!0&&I.side===fe&&I.forceSinglePass===!1?(I.side=Mn,I.needsUpdate=!0,No(I,j,nt),I.side=Ji,I.needsUpdate=!0,No(I,j,nt),I.side=fe):No(I,j,nt)}this.compile=function(I,j,nt=null){nt===null&&(nt=I),g=Bt.get(nt),g.init(),y.push(g),nt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),I!==nt&&I.traverseVisible(function(tt){tt.isLight&&tt.layers.test(j.layers)&&(g.pushLight(tt),tt.castShadow&&g.pushShadow(tt))}),g.setupLights(_._useLegacyLights);let st=new Set;return I.traverse(function(tt){let Et=tt.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){let Ft=Et[Lt];ge(Ft,nt,tt),st.add(Ft)}else ge(Et,nt,tt),st.add(Et)}),y.pop(),g=null,st},this.compileAsync=function(I,j,nt=null){let st=this.compile(I,j,nt);return new Promise(tt=>{function Et(){if(st.forEach(function(Lt){gt.get(Lt).currentProgram.isReady()&&st.delete(Lt)}),st.size===0){tt(I);return}setTimeout(Et,10)}ft.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let xe=null;function Ke(I){xe&&xe(I)}function un(){fn.stop()}function _e(){fn.start()}let fn=new rd;fn.setAnimationLoop(Ke),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(I){xe=I,Qt.setAnimationLoop(I),I===null?fn.stop():fn.start()},Qt.addEventListener("sessionstart",un),Qt.addEventListener("sessionend",_e),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(j),j=Qt.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,j,T),g=Bt.get(I,y.length),g.init(),y.push(g),K.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),z.setFromProjectionMatrix(K),O=this.localClippingEnabled,Y=$t.init(this.clippingPlanes,O),x=Ct.get(I,m.length),x.init(),m.push(x),ri(I,j,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Z,F),this.info.render.frame++,Y===!0&&$t.beginShadows();let nt=g.state.shadowsArray;if(ut.render(nt,I,j),Y===!0&&$t.endShadows(),this.info.autoReset===!0&&this.info.reset(),ce.render(x,I),g.setupLights(_._useLegacyLights),j.isArrayCamera){let st=j.cameras;for(let tt=0,Et=st.length;tt<Et;tt++){let Lt=st[tt];Qh(x,I,Lt,Lt.viewport)}}else Qh(x,I,j);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(_,I,j),Yt.resetDefaultState(),C=-1,M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function ri(I,j,nt,st){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)nt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||z.intersectsSprite(I)){st&&B.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);let Lt=at.update(I),Ft=I.material;Ft.visible&&x.push(I,Lt,Ft,nt,B.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||z.intersectsObject(I))){let Lt=at.update(I),Ft=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),B.copy(I.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),B.copy(Lt.boundingSphere.center)),B.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(Ft)){let Gt=Lt.groups;for(let Kt=0,Wt=Gt.length;Kt<Wt;Kt++){let qt=Gt[Kt],Oe=Ft[qt.materialIndex];Oe&&Oe.visible&&x.push(I,Lt,Oe,nt,B.z,qt)}}else Ft.visible&&x.push(I,Lt,Ft,nt,B.z,null)}}let Et=I.children;for(let Lt=0,Ft=Et.length;Lt<Ft;Lt++)ri(Et[Lt],j,nt,st)}function Qh(I,j,nt,st){let tt=I.opaque,Et=I.transmissive,Lt=I.transparent;g.setupLightsView(nt),Y===!0&&$t.setGlobalState(_.clippingPlanes,nt),Et.length>0&&Sp(tt,Et,j,nt),st&&it.viewport(w.copy(st)),tt.length>0&&Do(tt,j,nt),Et.length>0&&Do(Et,j,nt),Lt.length>0&&Do(Lt,j,nt),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Sp(I,j,nt,st){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;let Et=ht.isWebGL2;J===null&&(J=new Ci(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")?Qr:Zi,minFilter:jr,samples:Et?4:0})),_.getDrawingBufferSize(ot),Et?J.setSize(ot.x,ot.y):J.setSize(Sa(ot.x),Sa(ot.y));let Lt=_.getRenderTarget();_.setRenderTarget(J),_.getClearColor(W),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear();let Ft=_.toneMapping;_.toneMapping=Yi,Do(I,nt,st),R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J);let Gt=!1;for(let Kt=0,Wt=j.length;Kt<Wt;Kt++){let qt=j[Kt],Oe=qt.object,wn=qt.geometry,je=qt.material,_i=qt.group;if(je.side===fe&&Oe.layers.test(st.layers)){let Ce=je.side;je.side=Mn,je.needsUpdate=!0,tu(Oe,nt,st,wn,je,_i),je.side=Ce,je.needsUpdate=!0,Gt=!0}}Gt===!0&&(R.updateMultisampleRenderTarget(J),R.updateRenderTargetMipmap(J)),_.setRenderTarget(Lt),_.setClearColor(W,A),_.toneMapping=Ft}function Do(I,j,nt){let st=j.isScene===!0?j.overrideMaterial:null;for(let tt=0,Et=I.length;tt<Et;tt++){let Lt=I[tt],Ft=Lt.object,Gt=Lt.geometry,Kt=st===null?Lt.material:st,Wt=Lt.group;Ft.layers.test(nt.layers)&&tu(Ft,j,nt,Gt,Kt,Wt)}}function tu(I,j,nt,st,tt,Et){I.onBeforeRender(_,j,nt,st,tt,Et),I.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),tt.onBeforeRender(_,j,nt,st,I,Et),tt.transparent===!0&&tt.side===fe&&tt.forceSinglePass===!1?(tt.side=Mn,tt.needsUpdate=!0,_.renderBufferDirect(nt,j,st,tt,I,Et),tt.side=Ji,tt.needsUpdate=!0,_.renderBufferDirect(nt,j,st,tt,I,Et),tt.side=fe):_.renderBufferDirect(nt,j,st,tt,I,Et),I.onAfterRender(_,j,nt,st,tt,Et)}function No(I,j,nt){j.isScene!==!0&&(j=D);let st=gt.get(I),tt=g.state.lights,Et=g.state.shadowsArray,Lt=tt.state.version,Ft=yt.getParameters(I,tt.state,Et,j,nt),Gt=yt.getProgramCacheKey(Ft),Kt=st.programs;st.environment=I.isMeshStandardMaterial?j.environment:null,st.fog=j.fog,st.envMap=(I.isMeshStandardMaterial?q:E).get(I.envMap||st.environment),Kt===void 0&&(I.addEventListener("dispose",St),Kt=new Map,st.programs=Kt);let Wt=Kt.get(Gt);if(Wt!==void 0){if(st.currentProgram===Wt&&st.lightsStateVersion===Lt)return nu(I,Ft),Wt}else Ft.uniforms=yt.getUniforms(I),I.onBuild(nt,Ft,_),I.onBeforeCompile(Ft,_),Wt=yt.acquireProgram(Ft,Gt),Kt.set(Gt,Wt),st.uniforms=Ft.uniforms;let qt=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(qt.clippingPlanes=$t.uniform),nu(I,Ft),st.needsLights=Ep(I),st.lightsStateVersion=Lt,st.needsLights&&(qt.ambientLightColor.value=tt.state.ambient,qt.lightProbe.value=tt.state.probe,qt.directionalLights.value=tt.state.directional,qt.directionalLightShadows.value=tt.state.directionalShadow,qt.spotLights.value=tt.state.spot,qt.spotLightShadows.value=tt.state.spotShadow,qt.rectAreaLights.value=tt.state.rectArea,qt.ltc_1.value=tt.state.rectAreaLTC1,qt.ltc_2.value=tt.state.rectAreaLTC2,qt.pointLights.value=tt.state.point,qt.pointLightShadows.value=tt.state.pointShadow,qt.hemisphereLights.value=tt.state.hemi,qt.directionalShadowMap.value=tt.state.directionalShadowMap,qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,qt.spotShadowMap.value=tt.state.spotShadowMap,qt.spotLightMatrix.value=tt.state.spotLightMatrix,qt.spotLightMap.value=tt.state.spotLightMap,qt.pointShadowMap.value=tt.state.pointShadowMap,qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),st.currentProgram=Wt,st.uniformsList=null,Wt}function eu(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=or.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function nu(I,j){let nt=gt.get(I);nt.outputColorSpace=j.outputColorSpace,nt.batching=j.batching,nt.instancing=j.instancing,nt.instancingColor=j.instancingColor,nt.skinning=j.skinning,nt.morphTargets=j.morphTargets,nt.morphNormals=j.morphNormals,nt.morphColors=j.morphColors,nt.morphTargetsCount=j.morphTargetsCount,nt.numClippingPlanes=j.numClippingPlanes,nt.numIntersection=j.numClipIntersection,nt.vertexAlphas=j.vertexAlphas,nt.vertexTangents=j.vertexTangents,nt.toneMapping=j.toneMapping}function wp(I,j,nt,st,tt){j.isScene!==!0&&(j=D),R.resetTextureUnits();let Et=j.fog,Lt=st.isMeshStandardMaterial?j.environment:null,Ft=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ai,Gt=(st.isMeshStandardMaterial?q:E).get(st.envMap||Lt),Kt=st.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,Wt=!!nt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!nt.morphAttributes.position,Oe=!!nt.morphAttributes.normal,wn=!!nt.morphAttributes.color,je=Yi;st.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(je=_.toneMapping);let _i=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Ce=_i!==void 0?_i.length:0,te=gt.get(st),Rc=g.state.lights;if(Y===!0&&(O===!0||I!==M)){let Un=I===M&&st.id===C;$t.setState(st,I,Un)}let ze=!1;st.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Rc.state.version||te.outputColorSpace!==Ft||tt.isBatchedMesh&&te.batching===!1||!tt.isBatchedMesh&&te.batching===!0||tt.isInstancedMesh&&te.instancing===!1||!tt.isInstancedMesh&&te.instancing===!0||tt.isSkinnedMesh&&te.skinning===!1||!tt.isSkinnedMesh&&te.skinning===!0||tt.isInstancedMesh&&te.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&te.instancingColor===!1&&tt.instanceColor!==null||te.envMap!==Gt||st.fog===!0&&te.fog!==Et||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==$t.numPlanes||te.numIntersection!==$t.numIntersection)||te.vertexAlphas!==Kt||te.vertexTangents!==Wt||te.morphTargets!==qt||te.morphNormals!==Oe||te.morphColors!==wn||te.toneMapping!==je||ht.isWebGL2===!0&&te.morphTargetsCount!==Ce)&&(ze=!0):(ze=!0,te.__version=st.version);let ns=te.currentProgram;ze===!0&&(ns=No(st,j,tt));let iu=!1,Dr=!1,Pc=!1,sn=ns.getUniforms(),is=te.uniforms;if(it.useProgram(ns.program)&&(iu=!0,Dr=!0,Pc=!0),st.id!==C&&(C=st.id,Dr=!0),iu||M!==I){sn.setValue(G,"projectionMatrix",I.projectionMatrix),sn.setValue(G,"viewMatrix",I.matrixWorldInverse);let Un=sn.map.cameraPosition;Un!==void 0&&Un.setValue(G,B.setFromMatrixPosition(I.matrixWorld)),ht.logarithmicDepthBuffer&&sn.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&sn.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Dr=!0,Pc=!0)}if(tt.isSkinnedMesh){sn.setOptional(G,tt,"bindMatrix"),sn.setOptional(G,tt,"bindMatrixInverse");let Un=tt.skeleton;Un&&(ht.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),sn.setValue(G,"boneTexture",Un.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}tt.isBatchedMesh&&(sn.setOptional(G,tt,"batchingTexture"),sn.setValue(G,"batchingTexture",tt._matricesTexture,R));let Ic=nt.morphAttributes;if((Ic.position!==void 0||Ic.normal!==void 0||Ic.color!==void 0&&ht.isWebGL2===!0)&&ee.update(tt,nt,ns),(Dr||te.receiveShadow!==tt.receiveShadow)&&(te.receiveShadow=tt.receiveShadow,sn.setValue(G,"receiveShadow",tt.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(is.envMap.value=Gt,is.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Dr&&(sn.setValue(G,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&Tp(is,Pc),Et&&st.fog===!0&&dt.refreshFogUniforms(is,Et),dt.refreshMaterialUniforms(is,st,Q,k,J),or.upload(G,eu(te),is,R)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(or.upload(G,eu(te),is,R),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&sn.setValue(G,"center",tt.center),sn.setValue(G,"modelViewMatrix",tt.modelViewMatrix),sn.setValue(G,"normalMatrix",tt.normalMatrix),sn.setValue(G,"modelMatrix",tt.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Un=st.uniformsGroups;for(let Lc=0,Ap=Un.length;Lc<Ap;Lc++)if(ht.isWebGL2){let su=Un[Lc];ae.update(su,ns),ae.bind(su,ns)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ns}function Tp(I,j){I.ambientLightColor.needsUpdate=j,I.lightProbe.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function Ep(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,j,nt){gt.get(I.texture).__webglTexture=j,gt.get(I.depthTexture).__webglTexture=nt;let st=gt.get(I);st.__hasExternalTextures=!0,st.__hasExternalTextures&&(st.__autoAllocateDepthBuffer=nt===void 0,st.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,j){let nt=gt.get(I);nt.__webglFramebuffer=j,nt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,nt=0){T=I,b=j,S=nt;let st=!0,tt=null,Et=!1,Lt=!1;if(I){let Gt=gt.get(I);Gt.__useDefaultFramebuffer!==void 0?(it.bindFramebuffer(G.FRAMEBUFFER,null),st=!1):Gt.__webglFramebuffer===void 0?R.setupRenderTarget(I):Gt.__hasExternalTextures&&R.rebindTextures(I,gt.get(I.texture).__webglTexture,gt.get(I.depthTexture).__webglTexture);let Kt=I.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Lt=!0);let Wt=gt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[j])?tt=Wt[j][nt]:tt=Wt[j],Et=!0):ht.isWebGL2&&I.samples>0&&R.useMultisampledRTT(I)===!1?tt=gt.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?tt=Wt[nt]:tt=Wt,w.copy(I.viewport),L.copy(I.scissor),N=I.scissorTest}else w.copy(X).multiplyScalar(Q).floor(),L.copy(H).multiplyScalar(Q).floor(),N=$;if(it.bindFramebuffer(G.FRAMEBUFFER,tt)&&ht.drawBuffers&&st&&it.drawBuffers(I,tt),it.viewport(w),it.scissor(L),it.setScissorTest(N),Et){let Gt=gt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+j,Gt.__webglTexture,nt)}else if(Lt){let Gt=gt.get(I.texture),Kt=j||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Gt.__webglTexture,nt||0,Kt)}C=-1},this.readRenderTargetPixels=function(I,j,nt,st,tt,Et,Lt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ft=Ft[Lt]),Ft){it.bindFramebuffer(G.FRAMEBUFFER,Ft);try{let Gt=I.texture,Kt=Gt.format,Wt=Gt.type;if(Kt!==$n&&Pt.convert(Kt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qt=Wt===Qr&&(ft.has("EXT_color_buffer_half_float")||ht.isWebGL2&&ft.has("EXT_color_buffer_float"));if(Wt!==Zi&&Pt.convert(Wt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Wt===Hi&&(ht.isWebGL2||ft.has("OES_texture_float")||ft.has("WEBGL_color_buffer_float")))&&!qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-st&&nt>=0&&nt<=I.height-tt&&G.readPixels(j,nt,st,tt,Pt.convert(Kt),Pt.convert(Wt),Et)}finally{let Gt=T!==null?gt.get(T).__webglFramebuffer:null;it.bindFramebuffer(G.FRAMEBUFFER,Gt)}}},this.copyFramebufferToTexture=function(I,j,nt=0){let st=Math.pow(2,-nt),tt=Math.floor(j.image.width*st),Et=Math.floor(j.image.height*st);R.setTexture2D(j,0),G.copyTexSubImage2D(G.TEXTURE_2D,nt,0,0,I.x,I.y,tt,Et),it.unbindTexture()},this.copyTextureToTexture=function(I,j,nt,st=0){let tt=j.image.width,Et=j.image.height,Lt=Pt.convert(nt.format),Ft=Pt.convert(nt.type);R.setTexture2D(nt,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,nt.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,nt.unpackAlignment),j.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,st,I.x,I.y,tt,Et,Lt,Ft,j.image.data):j.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,st,I.x,I.y,j.mipmaps[0].width,j.mipmaps[0].height,Lt,j.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,st,I.x,I.y,Lt,Ft,j.image),st===0&&nt.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),it.unbindTexture()},this.copyTextureToTexture3D=function(I,j,nt,st,tt=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=I.max.x-I.min.x+1,Lt=I.max.y-I.min.y+1,Ft=I.max.z-I.min.z+1,Gt=Pt.convert(st.format),Kt=Pt.convert(st.type),Wt;if(st.isData3DTexture)R.setTexture3D(st,0),Wt=G.TEXTURE_3D;else if(st.isDataArrayTexture||st.isCompressedArrayTexture)R.setTexture2DArray(st,0),Wt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,st.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,st.unpackAlignment);let qt=G.getParameter(G.UNPACK_ROW_LENGTH),Oe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),wn=G.getParameter(G.UNPACK_SKIP_PIXELS),je=G.getParameter(G.UNPACK_SKIP_ROWS),_i=G.getParameter(G.UNPACK_SKIP_IMAGES),Ce=nt.isCompressedTexture?nt.mipmaps[tt]:nt.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Ce.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,I.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,I.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,I.min.z),nt.isDataTexture||nt.isData3DTexture?G.texSubImage3D(Wt,tt,j.x,j.y,j.z,Et,Lt,Ft,Gt,Kt,Ce.data):nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Wt,tt,j.x,j.y,j.z,Et,Lt,Ft,Gt,Ce.data)):G.texSubImage3D(Wt,tt,j.x,j.y,j.z,Et,Lt,Ft,Gt,Kt,Ce),G.pixelStorei(G.UNPACK_ROW_LENGTH,qt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wn),G.pixelStorei(G.UNPACK_SKIP_ROWS,je),G.pixelStorei(G.UNPACK_SKIP_IMAGES,_i),tt===0&&st.generateMipmaps&&G.generateMipmap(Wt),it.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?R.setTextureCube(I,0):I.isData3DTexture?R.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?R.setTexture2DArray(I,0):R.setTexture2D(I,0),it.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,it.reset(),Yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ch?"display-p3":"srgb",e.unpackColorSpace=he.workingColorSpace===tc?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ue?ds:Qf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ds?ue:Ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Ol=class extends no{};Ol.prototype.isWebGL1Renderer=!0;var Na=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ml,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new P,io=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ai(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},dr=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Br=new P,Ks=new P,js=new P,Qs=new vt,kr=new vt,ud=new ne,sa=new P,Vr=new P,ra=new P,Ef=new vt,cl=new vt,Af=new vt,so=class extends pe{constructor(t=new dr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new za(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new io(i,3,0,!1)),$s.setAttribute("uv",new io(i,2,3,!1))}this.geometry=$s,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),ud.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;oa(sa.set(-.5,-.5,0),js,o,Ks,s,r),oa(Vr.set(.5,-.5,0),js,o,Ks,s,r),oa(ra.set(.5,.5,0),js,o,Ks,s,r),Ef.set(0,0),cl.set(1,0),Af.set(1,1);let a=t.ray.intersectTriangle(sa,Vr,ra,!1,Br);if(a===null&&(oa(Vr.set(-.5,.5,0),js,o,Ks,s,r),cl.set(0,1),a=t.ray.intersectTriangle(sa,ra,Vr,!1,Br),a===null))return;let c=t.ray.origin.distanceTo(Br);c<t.near||c>t.far||e.push({distance:c,point:Br.clone(),uv:Wi.getInterpolation(Br,sa,Vr,ra,Ef,cl,Af,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function oa(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(kr.x=r*Qs.x-s*Qs.y,kr.y=s*Qs.x+r*Qs.y):kr.copy(Qs),n.copy(t),n.x+=kr.x,n.y+=kr.y,n.applyMatrix4(ud)}var ro=class extends de{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new ne,Cf=new ne,aa=[],Rf=new Cn,Ly=new ne,Gr=new It,Hr=new li,ps=class extends It{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ly)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Rf.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Hr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(i),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Cf.multiplyMatrices(i,tr),Gr.matrixWorld=Cf,Gr.raycast(t,aa);for(let o=0,a=aa.length;o<a;o++){let c=aa[o];c.instanceId=r,c.object=this,e.push(c)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Bn=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pf=new P,If=new P,Lf=new ne,ll=new Ri,ca=new li,pr=class extends pe{constructor(t=new ie,e=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pf.fromBufferAttribute(e,s-1),If.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pf.distanceTo(If);t.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;Lf.copy(s).invert(),ll.copy(t.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=new P,l=new P,u=new P,d=new P,f=this.isLineSegments?2:1,p=i.index,g=i.attributes.position;if(p!==null){let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=f){let b=p.getX(_),S=p.getX(_+1);if(h.fromBufferAttribute(g,b),l.fromBufferAttribute(g,S),ll.distanceSqToSegment(h,l,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let C=t.ray.origin.distanceTo(d);C<t.near||C>t.far||e.push({distance:C,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=f){if(h.fromBufferAttribute(g,_),l.fromBufferAttribute(g,_+1),ll.distanceSqToSegment(h,l,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Uf=new P,Df=new P,ui=class extends pr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Uf.fromBufferAttribute(e,s),Df.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Uf.distanceTo(Df);t.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bn=class extends Fn{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],d=i[s+1]-l,f=(o-l)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,c=new ne;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(en(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},oo=class extends kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new vt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=h-this.aY;c=d*l-f*u+this.aX,h=d*u+f*l+this.aY}return i.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends oo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let d=(o-r)/h-(a-r)/(h+l)+(a-o)/l,f=(a-o)/l-(c-o)/(l+u)+(c-a)/u;d*=l,f*=l,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var la=new P,hl=new uh,ul=new uh,fl=new uh,ao=class extends kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),h=la);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=la),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(l),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),hl.initNonuniformCatmullRom(h.x,u.x,d.x,l.x,p,x,g),ul.initNonuniformCatmullRom(h.y,u.y,d.y,l.y,p,x,g),fl.initNonuniformCatmullRom(h.z,u.z,d.z,l.z,p,x,g)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(h.x,u.x,d.x,l.x,this.tension),ul.initCatmullRom(h.y,u.y,d.y,l.y,this.tension),fl.initCatmullRom(h.z,u.z,d.z,l.z,this.tension));return i.set(hl.calc(c),ul.calc(c),fl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Uy(n,t){let e=1-n;return e*e*t}function Dy(n,t){return 2*(1-n)*n*t}function Ny(n,t){return n*n*t}function Zr(n,t,e,i){return Uy(n,t)+Dy(n,e)+Ny(n,i)}function zy(n,t){let e=1-n;return e*e*e*t}function Fy(n,t){let e=1-n;return 3*e*e*n*t}function Oy(n,t){return 3*(1-n)*n*n*t}function By(n,t){return n*n*n*t}function Jr(n,t,e,i,s){return zy(n,t)+Fy(n,e)+Oy(n,i)+By(n,s)}var Fa=class extends kn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends kn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oa=class extends kn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends kn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends kn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends kn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Nf(a,c.x,h.x,l.x,u.x),Nf(a,c.y,h.y,l.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:ao,CubicBezierCurve:Fa,CubicBezierCurve3:kl,EllipseCurve:oo,LineCurve:Oa,LineCurve3:Vl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:ka,SplineCurve:Va}),Hl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];i&&i.equals(l)||(e.push(l),i=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},Ga=class extends Hl{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Oa(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ba(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Fa(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Va(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let h=new oo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var an=class n extends ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function y(){let v=new P,b=new P,S=0,T=(e-t)/i;for(let C=0;C<=r;C++){let M=[],w=C/r,L=w*(e-t)+t;for(let N=0;N<=s;N++){let W=N/s,A=W*c+a,U=Math.sin(A),k=Math.cos(A);b.x=L*U,b.y=-w*i+g,b.z=L*k,u.push(b.x,b.y,b.z),v.set(U,T,k).normalize(),d.push(v.x,v.y,v.z),f.push(W,1-w),M.push(p++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let w=x[M][C],L=x[M+1][C],N=x[M+1][C+1],W=x[M][C+1];l.push(w,L,W),l.push(L,N,W),S+=6}h.addGroup(m,S,0),m+=S}function _(v){let b=p,S=new vt,T=new P,C=0,M=v===!0?t:e,w=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let A=N/s*c+a,U=Math.cos(A),k=Math.sin(A);T.x=M*k,T.y=g*w,T.z=M*U,u.push(T.x,T.y,T.z),d.push(0,w,0),S.x=U*.5+.5,S.y=k*.5*w+.5,f.push(S.x,S.y),p++}for(let N=0;N<s;N++){let W=b+N,A=L+N;v===!0?l.push(A,A+1,W):l.push(A+1,A,W),C+=3}h.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class n extends an{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class n extends ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),l(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new P,v=new P,b=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],v),f(e[S+2],b),c(_,v,b,y)}function c(y,_,v,b){let S=b+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let M=y.clone().lerp(v,C/S),w=_.clone().lerp(v,C/S),L=S-C;for(let N=0;N<=L;N++)N===0&&C===S?T[C][N]=M:T[C][N]=M.clone().lerp(w,N/L)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){let w=Math.floor(M/2);M%2===0?(d(T[C][w+1]),d(T[C+1][w]),d(T[C][w])):(d(T[C][w+1]),d(T[C+1][w+1]),d(T[C+1][w]))}}function h(y){let _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function l(){let y=new P;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;o.push(v,1-b)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],b=o[y+4],S=Math.max(_,v,b),T=Math.min(_,v,b);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new P,_=new P,v=new P,b=new P,S=new vt,T=new vt,C=new vt;for(let M=0,w=0;M<r.length;M+=9,w+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),b.copy(y).add(_).add(v).divideScalar(3);let L=g(b);x(S,w+0,y,L),x(T,w+2,_,L),x(C,w+4,v,L)}}function x(y,_,v,b){b<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Wa=class n extends co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ha=new P,ua=new P,dl=new P,fa=new Wi,Xa=class extends ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(sr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],l=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<c;p+=3){o?(h[0]=o.getX(p),h[1]=o.getX(p+1),h[2]=o.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:x,b:g,c:m}=fa;if(x.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),fa.getNormal(dl),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],b=u[_],S=fa[l[y]],T=fa[l[_]],C=`${v}_${b}`,M=`${b}_${v}`;M in d&&d[M]?(dl.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(T.x,T.y,T.z)),d[M]=null):C in d||(d[C]={index0:h[y],index1:h[_],normal:dl.clone()})}}for(let p in d)if(d[p]){let{index0:x,index1:g}=d[p];ha.fromBufferAttribute(a,x),ua.fromBufferAttribute(a,g),f.push(ha.x,ha.y,ha.z),f.push(ua.x,ua.y,ua.z)}this.setAttribute("position",new Ot(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ms=class extends Ga{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ga().fromJSON(s))}return this}},ky={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=fd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,u,d,f;if(i&&(r=Xy(n,t,r,e)),n.length>80*e){a=h=n[0],c=l=n[1];for(let p=e;p<s;p+=e)u=n[p],d=n[p+1],u<a&&(a=u),d<c&&(c=d),u>h&&(h=u),d>l&&(l=d);f=Math.max(h-a,l-c),f=f!==0?32767/f:0}return lo(r,o,e,a,c,f,0),o}};function fd(n,t,e,i,s){let r,o;if(s===n1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=zf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=zf(r,n[r],n[r+1],o);return o&&nc(o,o.next)&&(uo(o),o=o.next),o}function gs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nc(e,e.next)||Re(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$y(n,i,s,r);let a=n,c,h;for(;n.prev!==n.next;){if(c=n.prev,h=n.next,r?Gy(n,i,s,r):Vy(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),uo(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Hy(gs(n),t,e),lo(n,t,e,i,s,r,2)):o===2&&Wy(n,t,e,i,s,r):lo(gs(n),t,e,i,s,r,1);break}}}function Vy(n){let t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,h=i.y,l=s<r?s<o?s:o:r<o?r:o,u=a<c?a<h?a:h:c<h?c:h,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>h?a:h:c>h?c:h,p=i.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ir(s,a,r,c,o,h,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gy(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,u=r.y,d=o.y,f=a<c?a<h?a:h:c<h?c:h,p=l<u?l<d?l:d:u<d?u:d,x=a>c?a>h?a:h:c>h?c:h,g=l>u?l>d?l:d:u>d?u:d,m=Wl(f,p,t,e,i),y=Wl(x,g,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&ir(a,l,c,u,h,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ir(a,l,c,u,h,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&ir(a,l,c,u,h,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&ir(a,l,c,u,h,d,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!nc(s,r)&&dd(s,i,i.next,r)&&ho(s,r)&&ho(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),uo(i),uo(i.next),i=n=r),i=i.next}while(i!==n);return gs(i)}function Wy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qy(o,a)){let c=pd(o,a);o=gs(o,o.next),c=gs(c,c.next),lo(o,t,e,i,s,r,0),lo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Xy(n,t,e,i){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,h=fd(n,a,c,i,!1),h===h.next&&(h.steiner=!0),s.push(jy(h));for(s.sort(qy),r=0;r<s.length;r++)e=Yy(s[r],e);return e}function qy(n,t){return n.x-t.x}function Yy(n,t){let e=Zy(n,t);if(!e)return t;let i=pd(e,n);return gs(i,i.next),gs(e,e.next)}function Zy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,l=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ir(o<h?r:i,o,c,h,o<h?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ho(e,n)&&(u<l||u===l&&(e.x>s.x||e.x===s.x&&Jy(s,e)))&&(s=e,l=u)),e=e.next;while(e!==a);return s}function Jy(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function $y(n,t,e,i){let s=n;do s.z===0&&(s.z=Wl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ky(s)}function Ky(n){let t,e,i,s,r,o,a,c,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(c=h;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Wl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ir(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Qy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!t1(n,t)&&(ho(n,t)&&ho(t,n)&&e1(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||nc(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nc(n,t){return n.x===t.x&&n.y===t.y}function dd(n,t,e,i){let s=pa(Re(n,t,e)),r=pa(Re(n,t,i)),o=pa(Re(e,i,n)),a=pa(Re(e,i,t));return!!(s!==r&&o!==a||s===0&&da(n,e,t)||r===0&&da(n,i,t)||o===0&&da(e,n,i)||a===0&&da(e,t,i))}function da(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pa(n){return n>0?1:n<0?-1:0}function t1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ho(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function e1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function pd(n,t){let e=new Xl(n.i,n.x,n.y),i=new Xl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zf(n,t,e,i){let s=new Xl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function n1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $r=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ff(t),Of(i,t);let o=t.length;e.forEach(Ff);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Of(i,e[c]);let a=ky.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Of(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var mr=class n extends co{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qa=class n extends co{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ya=class n extends ie{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],h=[],l=[],u=t,d=(e-t)/s,f=new P,p=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,l.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,_=y,v=y+i+1,b=y+i+2,S=y+1;a.push(_,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gr=class n extends ie{constructor(t=new ms([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let l=0;l<t.length;l++)h(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function h(l){let u=s.length/3,d=l.extractPoints(e),f=d.shape,p=d.holes;$r.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];$r.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=$r.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];f=f.concat(y)}for(let g=0,m=f.length;g<m;g++){let y=f[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],_=y[0]+u,v=y[1]+u,b=y[2]+u;i.push(_,v,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return i1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function i1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var xr=class n extends ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new P,d=new P,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(S+v,1-_),y.push(h++)}l.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=l[m][y+1],v=l[m][y],b=l[m+1][y],S=l[m+1][y+1];(m!==0||o>0)&&f.push(_,v,S),(m!==i-1||c<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fi=class n extends ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],h=[],l=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),l.x=t*Math.cos(x),l.y=t*Math.sin(x),d.subVectors(u,l).normalize(),c.push(d.x,d.y,d.z),h.push(p/s),h.push(f/i)}for(let f=1;f<=i;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,y=(s+1)*f+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Za=class n extends ie{constructor(t=new ka(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,h=new vt,l=new P,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){l=t.getPointAt(_/e,l);let v=o.normals[_],b=o.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);c.x=M*v.x+C*b.x,c.y=M*v.y+C*b.y,c.z=M*v.z+C*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let b=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),T=(s+1)*_+v,C=(s+1)*(_-1)+v;p.push(b,S,C),p.push(S,T,C)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ja=class extends hi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Nt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Pe=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=td,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _r=class extends Bn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ma(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function s1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var yr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ql=class extends yr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fu:r=t,a=2*e-i;break;case Ou:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fu:o=t,c=2*i-e;break;case Ou:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let b=0;b!==a;++b)r[b]=m*o[l+b]+y*o[h+b]+_*o[c+b]+v*o[u+b];return r}},Yl=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(i-e)/(s-e),u=1-l;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*l;return r}},Zl=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xa:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case Bc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&s1(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=_a;var xs=class extends Kn{};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=xa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Kn{};Jl.prototype.ValueTypeName="color";var $l=class extends Kn{};$l.prototype.ValueTypeName="number";var Kl=class extends yr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)An.slerpFlat(r,0,o,h-a,o,h,c);return r}},fo=class extends Kn{InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.DefaultInterpolation=_a;fo.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Kn{};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=xa;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends Kn{};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(l))return p}return null}}},r1=new Ql,th=class{constructor(t){this.manager=t!==void 0?t:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ji=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pl=new ne,Bf=new P,kf=new P,po=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},eh=class extends po{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=ur*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$a=class extends vr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Vf=new ne,Wr=new P,ml=new P,nh=class extends po{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Wr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Wr),ml.copy(i.position),ml.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ml),i.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Vf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf)}},Ka=class extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ih=class extends po{constructor(){super(new On(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ii=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh="\\[\\]\\.:\\/",o1=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",a1="[^"+fh.replace("\\.","")+"]",c1=/((?:WC+[\/:])*)/.source.replace("WC",dh),l1=/(WCOD+)?/.source.replace("WCOD",a1),h1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),u1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),f1=new RegExp("^"+c1+l1+h1+u1+"$"),d1=["material","materials","bones","map"],sh=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o1,"")}static parseTrackName(t){let e=f1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=sh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var ja=class{constructor(t,e,i=0,s=1/0){this.ray=new Ri(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return rh(t,this,i,e),i.sort(Gf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,i,e);return i.sort(Gf),i}};function Gf(n,t){return n.distance-t.distance}function rh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)rh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function md(n,t){let e=n.querySelector(".command-nav"),i=[...e.querySelectorAll(".category")],s=[...e.querySelectorAll('[role="tab"]')],r=null;function o(h=!1){if(!r)return;let l=r;r=null,document.getElementById(l.getAttribute("aria-controls")).hidden=!0,l.setAttribute("aria-expanded","false"),h&&l.focus({preventScroll:!0})}function a(h){let l=r===h;o(),!l&&(r=h,h.setAttribute("aria-expanded","true"),document.getElementById(h.getAttribute("aria-controls")).hidden=!1,t())}i.forEach(h=>h.onclick=()=>a(h)),e.addEventListener("click",h=>{h.target.closest("[data-dismiss]")&&o(!0)},!0),document.addEventListener("pointerdown",h=>{e.contains(h.target)||o()}),document.addEventListener("focusin",h=>{e.contains(h.target)||o()}),document.addEventListener("keydown",h=>{r&&h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),o(!0))},!0);function c(h){for(let l of s){let u=l===h;l.setAttribute("aria-selected",String(u)),l.tabIndex=u?0:-1,document.getElementById(l.getAttribute("aria-controls")).hidden=!u}t()}return s.forEach((h,l)=>{h.onclick=()=>c(h),h.onkeydown=u=>{let d={ArrowLeft:(l+s.length-1)%s.length,ArrowRight:(l+1)%s.length,Home:0,End:s.length-1}[u.key];d!==void 0&&(u.preventDefault(),c(s[d]),s[d].focus())}}),{close:o,get isOpen(){return!!r}}}function gd(n,t,e){let i=t+1,s=n*2/t,r=new Float32Array(i*i),o=0;function a(h,l){let u=e(h,l);if(!o||Math.abs(h)>n||Math.abs(l)>n)return u;let d=(h+n)/s,f=(l+n)/s,p=Math.min(t-1,Math.floor(d)),x=Math.min(t-1,Math.floor(f)),g=x*i+p,m=d-p,y=f-x;return u+(1-y)*se.lerp(r[g],r[g+1],m)+y*se.lerp(r[g+i],r[g+i+1],m)}function c(h,l,u,d,f){let x=u.attributes.position;u.attributes.color||u.setAttribute("color",new de(new Float32Array(x.count*3).fill(1),3));let g=u.attributes.color,m=_=>Math.max(0,Math.floor((_-1.92+n)/s)),y=_=>Math.min(t,Math.ceil((_+1.92+n)/s));for(let _=m(l);_<=y(l);_++)for(let v=m(h);v<=y(h);v++){let b=_*i+v,S=x.getX(b),T=x.getZ(b),C=S-h,M=T-l,w=Math.hypot(C,M)/1.92;if(w>=1)continue;let L=Math.max(0,1-(w/.77)**2),N=Math.max(0,1-Math.abs(w-.78)/.22);r[b]=se.clamp(r[b]-.87*L*L+.23*N*(.9+.1*Math.sin(3*C+5*M)),-1.42,.42),x.setY(b,e(S,T)+r[b]);let W=Math.max(0,1-w*w);g.setXYZ(b,Math.min(g.getX(b),1-.59*W),Math.min(g.getY(b),1-.71*W),Math.min(g.getZ(b),1-.79*W))}o++,x.needsUpdate=g.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingSphere();for(let _ of d){let v=_.geometry.attributes.position;for(let b=0;b<v.count;b++){let S=v.getX(b),T=v.getZ(b);Math.abs(S-h)<1.92+s&&Math.abs(T-l)<1.92+s&&v.setY(b,a(S,T)+.02)}v.needsUpdate=!0}for(let _ of f){let v=_.getContext("2d"),b=_.width/(n*2),S=(h+n)*b,T=(l+n)*b,C=1.92*b,M=v.createRadialGradient(S-C*.1,T-C*.1,0,S,T,C);M.addColorStop(0,"rgba(58,45,36,.84)"),M.addColorStop(.53,"rgba(94,71,51,.75)"),M.addColorStop(.75,"rgba(185,153,108,.79)"),M.addColorStop(1,"rgba(154,124,84,0)"),v.fillStyle=M,v.fillRect(S-C,T-C,2*C,2*C)}}return{height:a,dent:c,get revision(){return o}}}var Ye={x:0,z:1.13,rx:1.25,rz:.91,height:.36};function br(n,t){let e=(n-Ye.x)/Ye.rx,i=(t-Ye.z)/Ye.rz;return Math.abs(e)<1&&Math.abs(i)<1?Ye.height*(1-e*e)**2*(1-i*i)**2:0}function ph(n,t,e){let i=Math.cos(t.a),s=Math.sin(t.a),r=(l,u)=>e(t.x+i*l-s*u,t.z+s*l+i*u),o=Math.atan2((r(1.8,-1)+r(1.8,1)-r(-1.8,-1)-r(-1.8,1))*.5,3.6),a=-Math.atan2((r(-1.5,1.18)+r(1.5,1.18)-r(-1.5,-1.18)-r(1.5,-1.18))*.5,2.36),c=(r(-1.6,-1)+r(1.6,-1)+r(-1.6,1)+r(1.6,1)+2*r(0,0))/6,h=n.tracks.map(l=>l.xs.map(u=>{let d=l.side*l.offset;return Math.max(-.2,Math.min(.2,r(u,d)-c-u*Math.sin(o)+d*Math.sin(a)))}));return{base:c,pitch:o,roll:a,offsets:h}}function xd(n,t){return Math.max(...n.offsets[t].map(Math.abs))}function _d(){let n=[],t=[],e=0,i=0,s=0,r=0,o=0,a=1;function c(){n=[],t=[],e=i=s=r=o=0}function h(l,u,d,f,p,x){if(!l||Math.abs(p.speed)<.06||(i+=l,i<s))return;let g=s?i-s+.045:l;s=i+.045;let m={t:i,x:p.x,z:p.z,a:p.a,base:x.base,pitch:x.pitch,roll:x.roll,offsets:x.offsets,travel:u.tracks.map(b=>b.travel),speed:p.speed},y=Math.cos(p.a),_=Math.sin(p.a),v=u.tracks.map(b=>b.xs.some(S=>{let T=b.side*b.offset;return br(p.x+S*y-T*_,p.z+S*_+T*y)>.032}));if(v.some(Boolean)){t.length||(t=n.slice(),r=0,o=0),r+=g,e=i;for(let b=0;b<2;b++)v[b]&&xd(m,b)>o&&(a=b,o=xd(m,b))}for(n.push(m);n.length&&n[0].t<i-.6;)n.shift();if(t.length&&(t.push(m),t.length>=400||i-e>.48)){let b=t;if(t=[],n=[],o<.055||r<.2||b.length<5)return;let S=b[0].t,T=b[0].travel;return{id:d,name:f,side:a,frames:b.map(C=>({...C,t:C.t-S,travel:C.travel.map((M,w)=>M-T[w])}))}}}return{sample:h,reset:c}}function yd(n,t,e){let i=[];for(let s=0;s<=120;s++){let r=s/20,o=-4.6+r*1.53,a=ph(n,{x:o,z:0,a:0},br);i.push({t:r,x:o,z:0,a:0,base:a.base,offsets:a.offsets,pitch:a.pitch,roll:a.roll,travel:[o+4.6,o+4.6],speed:1.53})}return{id:t,name:e,side:1,frames:i}}function vd(n,t){let e=0,i=n.length-1;for(;e+1<i;){let c=e+i>>1;n[c].t<=t?e=c:i=c}let s=n[e],r=n[i],o=Math.min(1,Math.max(0,(t-s.t)/(r.t-s.t||1))),a=(c,h)=>c+(h-c)*o;return{x:a(s.x,r.x),z:a(s.z,r.z),a:s.a+Math.atan2(Math.sin(r.a-s.a),Math.cos(r.a-s.a))*o,base:a(s.base,r.base),offsets:s.offsets.map((c,h)=>c.map((l,u)=>a(l,r.offsets[h][u]))),travel:s.travel.map((c,h)=>a(c,r.travel[h])),pitch:a(s.pitch,r.pitch),roll:a(s.roll,r.roll),speed:a(s.speed,r.speed)}}var Ie=32,gn=48,jn=gn*2,p1=(n,t,e)=>Math.max(t,Math.min(e,n)),Md={city:{seed:7,colors:[186,188,174],line:"#7d877c",stone:[],rocks:0},ridge:{seed:24,amplitude:.91,colors:[224,221,205],line:"#81866d",stone:[10264205,11644053,9540224],rocks:136},dune:{seed:69,amplitude:1.23,colors:[228,216,190],line:"#9e8965",stone:[11837825,12627084,11115910],rocks:48},basalt:{seed:91,amplitude:.61,colors:[216,217,202],line:"#7c8476",stone:[8554366,10658969,9606794],rocks:270}};function bd(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function ic(n,t,e){let i=Math.sin,s=Math.cos;if(n==="city")return br(t,e);let r=(o,a,c,h)=>{let l=(t-o)**2/(c*c)+(e-a)**2/(h*h);return Math.max(0,1-l)**2};return n==="dune"?3.8*r(12,16,15,9)+2.4*r(-19,-19,11,14)+.94*i(t*.3+e*.12+.68*i(e*.16))+.31*i(t*.57+e*.24+.85*i(e*.15))+.32*s(e*.17):n==="basalt"?3.2*r(-17,15,12,13)+2*r(22,-18,12,10)+.44*i(t*.31+e*.1)*s(e*.27)+.29*i(t*.53-e*.28)+.12*s(t*.81+e*.39)+.43*i(e*.095):4.3*r(-14,-18,14,12)+2.8*r(18,18,14,10)+.93*i(t*.19+.85*i(e*.17))+.6*s(e*.22-t*.13)+.26*i(t*.41+e*.18)+.12*s(e*.59+t*.14)}function m1(n,t){n.save(),n.scale(t,t),n.translate(gn,gn);let e=(i,s,r,o,a)=>{n.fillStyle=a,n.fillRect(i,s,r,o)};for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16)e(i+3.1,s+3.1,9.8,9.8,"#b9baa9"),e(i+3.32,s+3.32,9.36,9.36,"#d9d6c4"),e(i+4.25,s+4.25,7.5,7.5,"#c0c3ac");for(let i=-48;i<=48;i+=16)e(i-3.1,-48,6.2,96,"#969e96"),e(-48,i-3.1,96,6.2,"#969e96");for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16){for(let r of[5.3,8.5])e(i+r,s-.055,1.55,.11,"#e6dbab"),e(i-.055,s+r,.11,1.55,"#e6dbab");for(let r=0;r<6;r++)for(let o of[-1,1])e(i+o*3.65-.36,s-2.36+r*.87,.72,.3,"#eee8d3"),e(i-2.36+r*.87,s+o*3.65-.36,.3,.72,"#eee8d3")}e(Ye.x-Ye.rx,Ye.z-Ye.rz,2*Ye.rx,2*Ye.rz,"#b7a890");for(let i=0;i<5;i++)e(-1.1+i*.5,.3,.075,1.66,"#877b69");for(let i of[-3.4,3.1])e(i,.33,.23,1.64,"#ead9ab");e(3.15,3.15,9.7,9.7,"#ccc5ac"),n.restore()}function g1(n){let t=Md[n],e=bd(t.seed),i=240,s=1536,r=document.createElement("canvas");r.width=r.height=s;let o=document.createElement("canvas");o.width=o.height=i+1;let a=o.getContext("2d"),c=a.createImageData(i+1,i+1),h=new Float32Array((i+1)*(i+1));for(let y=0;y<=i;y++)for(let _=0;_<=i;_++){let v=_/i*jn-gn,b=y/i*jn-gn,S=ic(n,v,b),T=y*(i+1)+_;h[T]=S;let C=S*3+(S-ic(n,v-.4,b-.35))*12+(e()-.5)*2;for(let M=0;M<3;M++)c.data[T*4+M]=t.colors[M]+C;c.data[T*4+3]=255}a.putImageData(c,0,0);let l=r.getContext("2d");l.drawImage(o,0,0,s,s);let u=o;n==="city"&&(m1(l,s/jn),u=document.createElement("canvas"),u.width=u.height=s,u.getContext("2d").drawImage(r,0,0));let d=[[],[]],f=s/jn;l.strokeStyle="rgba(90,101,79,.14)",l.lineWidth=.85,l.beginPath();for(let y=0;y<=s;y+=2*f)l.moveTo(y,0),l.lineTo(y,s),l.moveTo(0,y),l.lineTo(s,y);l.stroke(),l.strokeStyle="rgba(83,90,73,.29)",l.lineWidth=1,l.beginPath();for(let y=4;y<jn;y+=8)for(let _=4;_<jn;_+=8){let v=y*f,b=_*f;l.moveTo(v-3,b),l.lineTo(v+3,b),l.moveTo(v,b-3),l.lineTo(v,b+3)}l.stroke();for(let y=0;y<16500;y++){let _=e()*s,v=e()*s,b=e()*1.25+.2;l.fillStyle=e()>.5?"#5f67501f":"#fffbe239",l.fillRect(_,v,b,b*.6)}let p=document.createElement("canvas");p.width=p.height=s,p.getContext("2d").drawImage(r,0,0);let x=s/i,g=new Map,m=n==="basalt"?.085:.13;for(let y=0;y<i&&n!=="city";y++)for(let _=0;_<i;_++){let v=y*(i+1)+_,b=[h[v],h[v+1],h[v+i+2],h[v+i+1]],S=[_,_+1,_+1,_],T=[y,y,y+1,y+1],C=Math.ceil(Math.min(...b)/m),M=Math.floor(Math.max(...b)/m);for(let w=C;w<=M;w++){let L=w*m,N=[];for(let A=0;A<4;A++){let U=(A+1)%4;if(b[A]<L==b[U]<L)continue;let k=(L-b[A])/(b[U]-b[A]);N.push([(S[A]+k*(S[U]-S[A]))*x,(T[A]+k*(T[U]-T[A]))*x])}g.has(w)||g.set(w,new Path2D);let W=g.get(w);for(let A=1;A<N.length;A+=2){W.moveTo(...N[A-1]),W.lineTo(...N[A]);for(let U of[N[A-1],N[A]]){let k=U[0]/f-gn,Q=U[1]/f-gn;d[w%4===0?1:0].push(k,ic(n,k,Q)+.022,Q)}}}}l.strokeStyle=t.line;for(let[y,_]of g)l.globalAlpha=y%4===0?.65:.4,l.lineWidth=y%4===0?1.65:.88,l.stroke(_);return l.globalAlpha=1,{chart:r,plain:p,surface:u,vectorLines:d}}function x1(n){let t=new bn(n);return t.colorSpace=ue,t.anisotropy=4,t}function mh(n){let t=Md[n],e=bd(t.seed+18),i=gd(gn,192,(b,S)=>ic(n,b,S)),s=i.height,r=new At,o=g1(n),a=new Rn(jn,jn,192,192);a.rotateX(-Math.PI/2);let c=a.attributes.position,h=a.attributes.uv;for(let b=0;b<c.count;b++){let S=c.getX(b),T=c.getZ(b);c.setY(b,s(S,T)),h.setXY(b,(S+gn)/jn,1-(T+gn)/jn)}a.computeVertexNormals();let l=[x1(o.surface)],u=new It(a,new Pe({map:l[0],roughness:1}));u.receiveShadow=!0,r.add(u);let d=new At;r.add(d);for(let b=0;b<2;b++){let S=new ie;S.setAttribute("position",new Ot(o.vectorLines[b],3)),d.add(new ui(S,new Bn({color:b?9077866:10788224,transparent:!0,opacity:b?.66:.4,depthWrite:!1})))}let f=[];for(let b=-gn;b<=gn&&n!=="city";b+=4)for(let S=-gn;S<gn;S+=.5)f.push(b,s(b,S)+.016,S,b,s(b,S+.5)+.016,S+.5,S,s(S,b)+.016,b,S+.5,s(S+.5,b)+.016,b);let p=new ie;p.setAttribute("position",new Ot(f,3));let x=new ui(p,new Bn({color:9213052,transparent:!0,opacity:.19,depthWrite:!1}));r.add(x);let g=[],m=new pe,y=new mr(1,0),_=new ps(y,new Pe({color:16777215,roughness:1,flatShading:!0}),t.rocks*4),v=0;for(let b=0;b<t.rocks;b++){let S=(e()-.5)*78,T=(e()-.5)*78;for(let C=0;C<4;C++){let M=S+(e()-.5)*2.7,w=T+(e()-.5)*2.7;if(Math.hypot(M,w)<4.3)continue;let L=(C===0?.28+e()*.4:.07+e()*.19)*(n==="dune"?.75:1);m.position.set(M,s(M,w)+L*.14,w),m.rotation.set(e()*.45,e()*6,e()*.35),m.scale.set(L*(1.1+e()*.7),L*(.5+e()*.45),L*.86),m.updateMatrix(),_.setMatrixAt(v,m.matrix),_.setColorAt(v,new Nt(t.stone[Math.floor(e()*3)])),v++,L>.5&&g.push({x:M,z:w,r:L*1.4})}}return _.count=v,_.castShadow=!0,_.receiveShadow=!0,r.add(_),{group:r,ground:u,charts:{chart:o.chart,plain:o.plain},stones:g,he:s,extent:gn,span:jn,get revision(){return i.revision},crater(b,S){i.dent(b,S,a,[...d.children,x],[o.chart,o.plain]),u.material.vertexColors||(u.material.vertexColors=!0,u.material.needsUpdate=!0)},setContours(b){d.visible=b},dispose(){r.traverse(b=>{b.geometry?.dispose(),b.material?.dispose()}),l.forEach(b=>b.dispose())}}}function go(n,t,e){if(!n.hx)return Math.hypot(t-n.x,e-n.z)-n.r;let i=Math.abs(t-n.x)-n.hx,s=Math.abs(e-n.z)-n.hz;return Math.hypot(Math.max(i,0),Math.max(s,0))+Math.min(Math.max(i,s),0)}function _1(n,t,e,i){let s=0,r=1;for(let[o,a]of[["x",n.hx],["z",n.hz]]){let c=e[o]-t[o],h=t[o]-n[o],l=a+i;if(Math.abs(c)<1e-8){if(Math.abs(h)>=l)return!1;continue}let u=(-l-h)/c,d=(l-h)/c;if(s=Math.max(s,Math.min(u,d)),r=Math.min(r,Math.max(u,d)),s>r)return!1}return!0}var Sr=2,mo=2*Ie/Sr+1;function sc(n,t,e,i=!1){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r;for(let a of n){if(a.hx){if(_1(a,t,e,1.85))return!1;continue}let c=a.r+1.5,h=t.x-a.x,l=t.z-a.z,u=o?p1(-(h*s+l*r)/o,0,1):0;if(!(i&&u===0&&o&&(e.x-a.x)**2+(e.z-a.z)**2>h*h+l*l)&&(h+u*s)**2+(l+u*r)**2<c*c)return!1}return!0}function rc(n,t){let e=Array.from({length:mo*mo},(i,s)=>{let r=s%mo*Sr-Ie,o=Math.floor(s/mo)*Sr-Ie,a={x:r,z:o,id:s,height:n.he(r,o),neighbors:[]};return a.open=sc(t,a,a),a.rough=n.stones.some(c=>Math.hypot(c.x-r,c.z-o)<c.r+1.3),a});for(let i of e)if(i.open)for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){if(!s&&!r||Math.abs(i.x+s*Sr)>Ie||Math.abs(i.z+r*Sr)>Ie)continue;let o=e[i.id+r*mo+s];if(!o.open||!sc(t,i,o))continue;let a=Math.hypot(s,r)*Sr,c=(o.height-i.height)/a;i.neighbors.push({id:o.id,cost:a*(1+c*c*5)+(o.rough?13:0)})}return{cells:e,obstacles:t}}function gh(n,t,e){let{cells:i,obstacles:s}=n;function r(m,y){let _=null,v=1/0;for(let b of i){let S=(b.x-m.x)**2+(b.z-m.z)**2;S>=v||!b.open||y&&!sc(s,m,b,!0)||(_=b,v=S)}return _}let o=r(t,!0),a=sc(s,e,e),c=r(e,a),h={x:t.x,z:t.z};if(!o||!c)return[h];let l=new Set([o.id]),u=new Int16Array(i.length).fill(-1),d=new Float64Array(i.length).fill(1/0);d[o.id]=0;let f=m=>Math.hypot(i[m].x-c.x,i[m].z-c.z),p=o;for(;l.size;){let m=-1,y=1/0;for(let v of l){let b=d[v]+f(v);b<y&&(m=v,y=b)}let _=i[m];if(l.delete(m),f(m)<f(p.id)&&(p=_),m===c.id)break;for(let v of _.neighbors){let b=d[m]+v.cost;b>=d[v.id]||(d[v.id]=b,u[v.id]=m,l.add(v.id))}}let x=[];for(let m=p.id;m!==-1;m=u[m])x.push({x:i[m].x,z:i[m].z});let g=[h,...x.reverse()];return p===c&&a&&g.push(e),g.filter((m,y,_)=>!y||Math.hypot(m.x-_[y-1].x,m.z-_[y-1].z)>.001)}function xh(n){let t=n.clientWidth,e=n.clientHeight;if(!t||!e)return null;let i=Math.min(devicePixelRatio||1,2),s=Math.round(t*i),r=Math.round(e*i);(n.width!==s||n.height!==r)&&(n.width=s,n.height=r);let o=n.getContext("2d");return o.setTransform(s/t,0,0,r/e,0,0),{g:o,w:t,h:e}}function Sd(n,t,e,i,s,r,o,a,c,h){if(n.setLineDash([]),a){n.beginPath(),n.moveTo(t(i.x),e(i.z));for(let l=o;l<r.length;l++)n.lineTo(t(r[l].x),e(r[l].z));n.setLineDash([4*h,4*h]),n.lineWidth=2.4*h,n.strokeStyle="#a44a26",n.stroke(),n.setLineDash([]),n.save(),n.translate(t(s.x),e(s.z)),n.scale(h,h),n.rotate(Math.PI/4),n.fillStyle="#b2502a",n.fillRect(-4,-4,8,8),n.strokeStyle="#fff5db",n.lineWidth=1.4,n.strokeRect(-4,-4,8,8),n.restore()}c&&(n.beginPath(),n.arc(t(c.x),e(c.z),7*h,0,Math.PI*2),n.strokeStyle="#218a80",n.lineWidth=2*h,n.stroke()),n.save(),n.translate(t(i.x),e(i.z)),n.scale(h,h),n.rotate(i.a),n.beginPath(),n.arc(0,0,9,0,Math.PI*2),n.fillStyle="#265440",n.fill(),n.lineWidth=1.8,n.strokeStyle="#fff8e9",n.stroke(),n.beginPath(),n.moveTo(6,0),n.lineTo(-4,4),n.lineTo(-2,0),n.lineTo(-4,-4),n.closePath(),n.fillStyle="#fff8e9",n.fill(),n.restore()}function wd(n,t,e,i,s,r,o,a){let c=xh(n);if(!c)return;let{g:h,w:l,h:u}=c,d=u/t,f=x=>l*.5+x*d,p=x=>u*.5+x*d;h.clearRect(0,0,l,u),h.strokeStyle="#56695488",h.lineWidth=1,h.setLineDash([4,5]),h.strokeRect(f(-Ie),p(-Ie),2*Ie*d,2*Ie*d),Sd(h,f,p,e,i,s,r,o,a,1)}function Td(n){let t=n.querySelector(".map-ground"),e=n.querySelector(".map-markers"),i,s=-1,r=0;function o(a,c,h,l,u,d,f,p,x){let g=xh(e);if(!g)return;let{w:m,h:y,g:_}=g,v=Math.min(m/a.span,(m-16)/(2*Math.SQRT2*Ie)),b=M=>m/2+M*v,S=M=>y/2+M*v,T=h?a.charts.chart:a.charts.plain,C=c.revision+a.revision;if(i!==T||s!==C||r!==e.width){let{g:M}=xh(t);M.fillStyle="#bcc2ac",M.fillRect(0,0,m,y),M.imageSmoothingQuality="high",M.drawImage(T,b(-a.extent),S(-a.extent),a.span*v,a.span*v);for(let w of c.buildings){let L=b(w.bounds.min.x),N=S(w.bounds.min.z),W=(w.bounds.max.x-w.bounds.min.x)*v,A=(w.bounds.max.z-w.bounds.min.z)*v;M.fillStyle="#5f685577",M.fillRect(L+.8,N+1,W,A),M.fillStyle=w.broken?"#aa9981":"#7e8873",M.fillRect(L,N,W,A),M.strokeStyle=w.broken?"#c3b39a":"#e2e2c9",M.lineWidth=.65,M.strokeRect(L,N,W,A)}i=T,s=C,r=e.width}_.clearRect(0,0,m,y),Sd(_,b,S,l,u,d,f,p,x,Math.min(.82,Math.max(.63,m/198)))}return{draw:o}}var ys=[{id:"atlas",title:["ATLAS","T-07"],name:"ATLAS T-07",origin:"\u5730\u5F62\u7814\u7A76\u6240",era:"\u539F\u521B",subtitle:"\u5168\u5730\u5F62\u52D8\u6D4B\u5766\u514B",story:"T-07 \u662F\u8BD5\u9A8C\u573A\u7684\u539F\u521B\u52D8\u6D4B\u8F66\u3002\u8F66\u8EAB\u4E24\u4FA7\u7684\u6A59\u8272\u8BC6\u522B\u6761\u3001\u70AE\u5854\u4E0A\u7684\u5168\u666F\u89C2\u6D4B\u4EEA\u548C\u5916\u9732\u7684\u72EC\u7ACB\u60AC\u6302\uFF0C\u90FD\u662F\u8FD9\u8F86\u8F66\u7684\u8FA8\u8BC6\u70B9\u3002"},{id:"ft",title:["Renault","FT"],name:"\u96F7\u8BFA FT",origin:"\u6CD5\u56FD",era:"\u4E00\u6218",subtitle:"\u96F7\u8BFA FT \u8F7B\u578B\u5766\u514B",story:"1917 \u5E74\uFF0C\u6CD5\u56FD\u96F7\u8BFA\u7814\u5236\u51FA FT\u3002\u9A7E\u9A76\u5458\u5728\u524D\uFF0C\u53D1\u52A8\u673A\u5728\u540E\uFF0C\u4E2D\u95F4\u662F\u4E00\u5EA7\u53EF\u65CB\u8F6C\u7684\u5355\u4EBA\u70AE\u5854\u3002\u7ED5\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u9AD8\u9AD8\u7FD8\u8D77\u7684\u5C65\u5E26\u524D\u7AEF\u548C\u8F66\u5C3E\u4F38\u51FA\u7684\u77ED\u67B6\u3002",source:["\u6FB3\u5927\u5229\u4E9A\u6218\u4E89\u7EAA\u5FF5\u9986","https://www.awm.gov.au/collection/C954821"]},{id:"sherman",title:["M4","Sherman"],name:"M4 \u8C22\u5C14\u66FC",origin:"\u7F8E\u56FD",era:"\u4E8C\u6218",subtitle:"M4 \u8C22\u5C14\u66FC\u4E2D\u578B\u5766\u514B",story:"\u7F8E\u56FD M4 \u4E8E 1942 \u5E74\u6295\u5165\u751F\u4EA7\u3002\u6E38\u620F\u6A21\u578B\u9009\u53D6\u710A\u63A5\u8F66\u4F53\u7684\u5916\u5F62\uFF0C\u8F66\u8EAB\u9AD8\uFF0C\u70AE\u5854\u8F6E\u5ED3\u5706\u6DA6\u3002\u5207\u5230\u4FA7\u89C6\uFF0C\u516D\u4E2A\u8D1F\u91CD\u8F6E\u5206\u6210\u4E09\u5BF9\uFF0C\u4E00\u773C\u5C31\u80FD\u8BA4\u51FA\u6765\u3002",source:["\u82F1\u56FD\u5766\u514B\u535A\u7269\u9986","https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman"]},{id:"type59",title:["Type","59"],name:"59 \u5F0F",origin:"\u4E2D\u56FD",era:"1950 \u5E74\u4EE3",subtitle:"59 \u5F0F\u4E2D\u578B\u5766\u514B",story:"1959 \u5E74\uFF0C\u56FD\u4EA7 59 \u5F0F\u5766\u514B\u9996\u6B21\u53C2\u52A0\u56FD\u5E86\u9605\u5175\u3002\u4F4E\u77EE\u7684\u5706\u5F62\u94F8\u9020\u70AE\u5854\u662F\u5B83\u7684\u5916\u89C2\u6807\u5FD7\u3002\u6A21\u578B\u4FDD\u7559\u4E86\u4E94\u4E2A\u5927\u8D1F\u91CD\u8F6E\uFF0C\u4EE5\u53CA\u8F66\u5C3E\u6A2A\u7F6E\u7684\u5706\u7B52\u5F62\u6CB9\u6876\u3002",source:["\u56FD\u9632\u90E8 \xB7 \u9605\u5175\u5F71\u50CF\u6863\u6848","https://www.mod.gov.cn/gfbw/tp_214132/jskj/4827567_3.html"]},{id:"abrams",title:["M1","Abrams"],name:"M1 \u827E\u5E03\u62C9\u59C6\u65AF",origin:"\u7F8E\u56FD",era:"1980 \u5E74\u4EE3",subtitle:"M1 \u827E\u5E03\u62C9\u59C6\u65AF\u4E3B\u6218\u5766\u514B",story:"\u7F8E\u56FD\u9646\u519B\u4ECE 1980 \u5E74\u5F00\u59CB\u63A5\u6536 M1\u3002\u5B83\u7684\u526A\u5F71\u7531\u5BBD\u9614\u7684\u6954\u5F62\u70AE\u5854\u548C\u4F4E\u5E73\u8F66\u4F53\u6784\u6210\u3002\u6A21\u578B\u7528\u4E86\u6C99\u8272\u6D82\u88C5\uFF0C\u4ECE\u4E0A\u65B9\u8FD8\u80FD\u770B\u5230\u70AE\u5854\u540E\u90E8\u7684\u50A8\u7269\u67B6\u3002",source:["\u7F8E\u56FD\u56FD\u9632\u90E8 \xB7 M1 \u9879\u76EE\u8BB0\u5F55\uFF08PDF\uFF09","https://media.defense.gov/1992/Jun/16/2001714609/-1/-1/1/92-104.pdf#page=9"]}];function Ed(n,t,e,i){let s=l=>document.getElementById(l),r=s("garage"),o=s("garage-list"),a=ys[0],c=a;function h(l){c=l;for(let d of o.children)d.setAttribute("aria-pressed",String(d.dataset.model===l.id));s("garage-art").src="./vehicles/"+l.id+".webp",s("garage-art").alt=l.name+" \u6E38\u620F\u6A21\u578B",s("garage-era").textContent=l.origin+" / "+l.era,s("garage-name").textContent=l.name,s("garage-story").textContent=l.story,s("garage-drive").textContent=l===a?"\u8FD4\u56DE\u9A7E\u9A76":"\u9A7E\u9A76\u8FD9\u8F86\u8F66",s("garage-drive").disabled=i()&&l!==a,s("garage-drive").disabled&&(s("garage-drive").textContent="\u7ED3\u675F\u672C\u6B21\u8DEF\u7EBF\u540E\u53EF\u6362\u8F66");let u=s("garage-source");u.hidden=!l.source,l.source?(u.textContent=l.source[0]+" \u2197",u.href=l.source[1]):u.removeAttribute("href")}for(let l of ys){let u=document.createElement("button"),d=document.createElement("b"),f=document.createElement("small");u.type="button",u.dataset.model=l.id,d.textContent=l.name,f.textContent=l.origin+" \xB7 "+l.era,u.append(d,f),o.append(u),u.onclick=()=>h(l)}return s("open-garage").onclick=()=>{h(a),r.showModal(),o.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})},s("garage-compare").onclick=()=>{r.close(),e(c.id)},s("close-garage").onclick=()=>r.close(),s("garage-drive").onclick=()=>{a!==c&&(n(c.id),a=c,s("model-title").firstElementChild.textContent=a.title[0],s("model-title").lastElementChild.textContent=a.title[1],s("model-subtitle").textContent=a.subtitle,s("visor-model").textContent=a.title.join(" ")),r.close()},r.addEventListener("close",t),r}var xo=new P;function Vn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;xo.copy(t),xo[i]=0,xo.normalize();let h=.5*o/(o+a),l=1-xo.angleTo(n)/c;return Math.sign(xo[e])===1?l*h:a/(o+a)+h+h*(1-l)}var wr=class extends We{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new P,c=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),l=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=l.length/6,p=new P,x=.5/s;for(let g=0,m=0;g<l.length;g+=3,m+=2)switch(a.fromArray(l,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[g+0]=h.x*Math.sign(a.x)+c.x*r,l[g+1]=h.y*Math.sign(a.y)+c.y*r,l[g+2]=h.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:p.set(1,0,0),d[m+0]=Vn(p,c,"z","y",r,i),d[m+1]=1-Vn(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),d[m+0]=1-Vn(p,c,"z","y",r,i),d[m+1]=1-Vn(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),d[m+0]=1-Vn(p,c,"x","z",r,t),d[m+1]=Vn(p,c,"z","x",r,i);break;case 3:p.set(0,-1,0),d[m+0]=1-Vn(p,c,"x","z",r,t),d[m+1]=1-Vn(p,c,"z","x",r,i);break;case 4:p.set(0,0,1),d[m+0]=1-Vn(p,c,"x","y",r,t),d[m+1]=1-Vn(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),d[m+0]=Vn(p,c,"x","y",r,t),d[m+1]=1-Vn(p,c,"y","x",r,e);break}}};function vs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ie,h=0;for(let l=0;l<n.length;++l){let u=n[l],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,f,l),h+=f}}if(e){let l=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+l);l+=n[d].attributes.position.count}c.setIndex(u)}for(let l in r){let u=Ad(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[l].length;++x)f.push(o[l][x][d]);let p=Ad(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function Ad(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let l=n[h];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.array.length}let o=new t(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let c=new de(o,e,i);return s!==void 0&&(c.gpuType=s),c}function y1(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256),i=137,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);for(let o=0;o<e.data.length;o+=4){let a=230+s()*25;e.data.set([a,a,a-2,255],o)}t.putImageData(e,0,0);for(let o=0;o<350;o++){let a=s()*256,c=s()*256;t.fillStyle=o%4?"#685f4930":"#f8f0d76a",t.fillRect(a,c,.6+s()*4,.5+s())}let r=new bn(n);return r.wrapS=r.wrapT=Kr,r.colorSpace=ue,r.anisotropy=4,r}var v1=y1(),Cd=!1;function vo(n){let t=new Map,e=[];for(let i of[...n.children]){if(i.isGroup){vo(i);continue}if(!i.isMesh||i.isInstancedMesh||i.userData.articulated||i.material.map)continue;i.updateMatrix();for(let l of i.children)l.isLineSegments&&e.push(l.geometry.clone().applyMatrix4(i.matrix));let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix);let r=s.attributes.position,o=s.attributes.normal,a=new Float32Array(r.count*2);for(let l=0;l<r.count;l++){let u=Math.abs(o.getX(l)),d=Math.abs(o.getY(l)),f=Math.abs(o.getZ(l));a[l*2]=(u>d&&u>f?r.getZ(l):r.getX(l))*1.2,a[l*2+1]=(d>f&&d>u?r.getZ(l):r.getY(l))*1.2}s.setAttribute("uv",new de(a,2));let c=new Float32Array(s.attributes.position.count*3);for(let l=0;l<c.length;l+=3)i.material.color.toArray(c,l);s.setAttribute("color",new de(c,3));let h=i.material.side;t.has(h)||t.set(h,[]),t.get(h).push(s),n.remove(i)}for(let[i,s]of t){let r=new It(vs(s),new Pe({vertexColors:!0,side:i,map:v1,roughness:.72,metalness:.14}));r.castShadow=r.receiveShadow=!0,n.add(r),s.forEach(o=>o.dispose())}e.length&&(n.add(new ui(vs(e),new Bn({color:3423282,transparent:!0,opacity:.49}))),e.forEach(i=>i.dispose()))}var Ze=3423282,Ms=8488806,Li=11974816;var Ve=5134919,_h=3291446,ve=6712925,_o=13857851,di=14802375,yh=new Map,vh=new Map;function bh(n){return yh.has(n)||yh.set(n,new Pe({color:n,roughness:.86,metalness:.08})),yh.get(n)}function cc(n,t){return vh.has(n)||vh.set(n,t()),vh.get(n)}function Tr(n,t,e,i=0,s=0,r=0,o=!1){let a=new It(t,bh(e));if(a.position.set(i,s,r),a.castShadow=!0,a.receiveShadow=!0,n.add(a),o){let c=new ui(cc("edge"+t.uuid,()=>new Xa(t,25)),new Bn({color:Ze,transparent:!0,opacity:.49}));a.add(c)}return a}function wt(n,t,e,i,s,r,o,a,c=!1){return Tr(n,cc([s,r,o].join("/"),()=>!Cd&&Math.min(s,r,o)>.035?new wr(s,r,o,1,Math.min(.043,s*.12,r*.14,o*.12)):new We(s,r,o)),a,t,e,i,c)}function Tt(n,t,e,i,s,r,o,a,c="y",h=16){let l=Tr(n,cc([s,r,o,h].join(":"),()=>new an(s,r,o,h)),a,t,e,i);return c==="x"&&(l.rotation.z=-Math.PI/2),c==="z"&&(l.rotation.x=Math.PI/2),l}function pi(n,t,e,i,s){let r=new P(...t),o=new P(...e),a=o.clone().sub(r),c=Tt(n,0,0,0,i,i,a.length(),s,"y",8);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),a.normalize()),c}function Qn(n,t,e){n.userData.plateProfile??=t;let i=t[0].length,s=[],r=[];for(let h of t)for(let l of h)s.push(...l);for(let h=0;h<t.length-1;h++)for(let l=0;l<i;l++){let u=(l+1)%i,d=h*i+l,f=h*i+u;r.push(d,f,f+i,d,f+i,d+i)}for(let h=1;h<i-1;h++){r.push(0,h+1,h);let l=(t.length-1)*i;r.push(l,l+h,l+h+1)}let o=new ie;o.setAttribute("position",new Ot(s,3)),o.setIndex(r);let a=o.toNonIndexed();a.computeVertexNormals();let c=Tr(n,a,e,0,0,0,!0);return c.material=bh(e).clone(),c.material.side=fe,c}function Le(n,t,e,i,s){return[[n-s,i,-e],[t+s,i,-e],[t,i,-e+s],[t,i,e-s],[t+s,i,e],[n-s,i,e],[n,i,e-s],[n,i,-e+s]]}function Mh(n,t,e,i,s,r,o){let a=document.createElement("canvas");a.width=384,a.height=112;let c=a.getContext("2d");c.fillStyle="#e8e7cf",c.font="bold 78px monospace",c.fillText(t,4,83);let h=new bn(a);h.colorSpace=ue;let l=new It(new Rn(r,r*112/384),new Se({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return l.position.set(e,i,s),o<0&&(l.rotation.y=Math.PI),n.add(l),l}function bs(n,t,e){for(let i=1;i<t.length;i++)pi(n,t[i-1],t[i],.023,e)}function yo(n,t,e,i){let s=new ao(t.map(r=>new P(...r)));return Tr(n,new Za(s,Math.max(8,t.length*3),e,6,!1),i)}function Pn(n,t,e,i,s,r,o,a="z"){let c=Tr(n,cc(["hoop",s,r].join("/"),()=>new fi(s,r,6,32)),o,t,e,i);return a==="x"&&(c.rotation.y=Math.PI/2),a==="y"&&(c.rotation.x=Math.PI/2),c}function oc(n,t,e={}){let i=e.offset??1.22,s=t*i,r=new At;n.add(r),r.position.z=s;let o=[],a=e.wheels??[-1.91,-1.15,-.39,.39,1.15,1.91],c=[],h=e.radius??.43,l=h+.08,u=e.frontLift??0;r.scale.set(e.length??1,1,e.width??1);function d(w,L,N,W=!1){let A=new At;A.position.set(w,L,0),r.add(A),Tt(A,0,0,0,N,N,.35,_h,"z",24),Tt(A,0,0,t*.19,N*.85,N*.85,.06,Ve,"z",20),Tt(A,0,0,t*.23,N*.66,N*.66,.055,e.paint??Ms,"z",20),Tt(A,0,0,t*.272,N*.29,N*.34,.07,ve,"z",12);for(let U=0;U<(W?9:6);U++){let k=U*2*Math.PI/(W?9:6);Tt(A,Math.cos(k)*N*.51,Math.sin(k)*N*.51,t*.268,W?.058:.029,W?.058:.029,.014,W?_h:di,"z",6)}Pn(A,0,0,t*.236,N*.78,.013,10658698),Pn(A,0,0,t*.281,N*.31,.016,Ze),Tt(A,0,0,t*.302,N*.16,N*.22,.051,9344125,"z",8);for(let U=0;U<(W?14:6);U++){let k=2*Math.PI*U/(W?14:6);if(W){let Q=wt(A,N*.95*Math.cos(k),N*.95*Math.sin(k),0,N*.22,N*.22,.29,ve);Q.rotation.z=k}else{let Q=N*.46,Z=wt(A,Q*Math.cos(k),Q*Math.sin(k),t*.255,N*.31,.035,.035,10264967);Z.rotation.z=k;let F=k+.51;Tt(A,N*.46*Math.cos(F),N*.46*Math.sin(F),t*.263,.043,.043,.014,Ve,"z",10)}}return vo(A),A}function f(w,L){return L.map((N,W)=>{let A=W?w.clone():w;return A.position.x=N,W&&r.add(A),A})}o.push(...f(d(a[0],l,h),a));let p=f(d(-2.52,.84,.37,!0),[-2.52,2.52]);p[1].position.y+=u;for(let w=0;w<a.length;w++)c.push(pi(r,[a[w]-.27,.96,-t*.04],[a[w],l,-t*.04],.075,ve));c.forEach(w=>w.userData.articulated=!0);let x=80,g=new ps(new We(.152,.12,.52),bh(_h),x),m=new At;wt(m,0,-.04,0,.118,.06,.34,3751224);for(let w of[-1,1]){let L=wt(m,0,-.06,w*.165,.038,.043,.19,9539966);L.rotation.y=w*.27,Tt(m,.042,.013,w*.25,.043,.043,.046,7830896,"z",8),Tt(m,.042,.013,w*.279,.021,.021,.014,11184018,"z",6)}vo(m);let y=m.children.find(w=>w.isMesh),_=new ps(y.geometry,y.material,x);_.userData.fineTrackDetails=!0,wt(r,-.05,1.075,0,4.75,.1,.23,Ze);for(let w of[-1.45,-.48,.48,1.45])Tt(r,w,.99,t*.04,.13,.13,.27,ve,"z",18);g.castShadow=!0,g.receiveShadow=!0,r.add(g,_);let v=new pe,b=0;function S(w,L,N){let{links:W,pads:A,wheels:U,suspension:k,sprockets:Q}=N,Z=[];function F(z,Y){Z.push(new vt(z,Y))}F(-2.52-.39,.84),F(-2.8,.52),F(a[0],.09+L[0]);for(let z=1;z<a.length;z++)F(a[z],.09+L[z]);F(2.8,.52+u),F(2.91,.84+u),F(2.86,1.06+u),F(2.69,1.2+u),F(2.49,1.24+u),F(1.2,1.18),F(0,1.16),F(-1.2,1.18),F(-2.52,1.24),F(-2.75,1.15),F(-2.88,1.02),Z.push(Z[0]);let X=[0];for(let z=1;z<Z.length;z++)X.push(X[z-1]+Z[z].distanceTo(Z[z-1]));let H=X.at(-1),$=(-w%H+H)%H;for(let z=0;z<x;z++){let Y=($+z*H/x)%H,O=1;for(;X[O]<Y;)O++;let J=Z[O-1],K=Z[O],ot=(Y-X[O-1])/(X[O]-X[O-1]),B=Math.atan2(K.y-J.y,K.x-J.x),D=J.x+(K.x-J.x)*ot,et=J.y+(K.y-J.y)*ot;v.position.set(D,et,0),v.rotation.set(0,0,B),v.updateMatrix(),W.setMatrixAt(z,v.matrix),v.position.set(D+Math.sin(B)*.05,et-Math.cos(B)*.05,0),v.updateMatrix(),A.setMatrixAt(z,v.matrix)}W.instanceMatrix.needsUpdate=A.instanceMatrix.needsUpdate=!0,U.forEach((z,Y)=>{z.position.y=l+L[Y],z.rotation.z=-w/h,k[Y].position.y=(.96+l+L[Y])/2}),Q.forEach(z=>z.rotation.z=-w/.37)}let T={links:g,pads:_,wheels:o,suspension:c,sprockets:p};function C(w,L,N){b+=w*L,S(b,N,T)}function M(w){let L=W=>w.children[r.children.indexOf(W)],N={links:L(g),pads:L(_),wheels:o.map(L),suspension:c.map(L),sprockets:p.map(L)};return(W,A)=>S(W,A,N)}return{group:r,xs:a.map(w=>w*r.scale.x),side:t,offset:i,update:C,bindCopy:M,get travel(){return b}}}function Er(n=!1,t="atlas"){if(Cd=n,t!=="atlas")return A1(t);let e=new At,i=[oc(e,-1),oc(e,1)];Qn(e,[Le(2.62,-2.38,.91,.64,.27),Le(2.91,-2.67,1.12,1.28,.19),Le(2.25,-2.49,1.06,1.68,.24)],Ms);for(let p of[-1,1]){wt(e,-.06,1.35,p*1.24,5.3,.13,.58,Ve,!0);for(let[x,g]of[-1.92,-1.17,-.42,.33,1.08,1.83].entries()){wt(e,g,1.46,p*1.27,.71,.11,.51,x%3===1?Li:Ms,!0),wt(e,g,1.3,p*1.52,.71,.25,.08,x<2?Ve:Ms,!0);for(let m of[-.24,.24])Tt(e,g+m,1.36,p*1.57,.024,.024,.021,di,"z",6)}for(let x of[2.55,-2.44]){let g=wt(e,x,1.16,p*1.24,.37,.1,.56,Ve,!0);g.rotation.z=x>0?-.3:.3}for(let x of[1.68,-2.11])wt(e,x,1.68,p*.88,.21,.16,.17,Ve),wt(e,x+.11,1.69,p*.88,.018,.105,.125,di);for(let x of[-1.83,-1.4])wt(e,x,1.74,p*1.16,.37,.38,.44,Li,!0),wt(e,x,1.95,p*1.16,.41,.06,.48,Ve,!0),wt(e,x,1.74,p*1.4,.06,.24,.025,ve)}for(let p of[-1,1]){for(let[x,g]of[-1.89,-1.16,-.42,.33,1.08,1.84].entries()){wt(e,g,1.528,p*1.26,.59,.022,.36,x%2?8620402:10133378);for(let m of[1.14,1.37])Tt(e,g-.23,1.546,p*m,.027,.027,.024,ve,"y",6);for(let m of[-.17,.17])wt(e,g+m,1.42,p*1.565,.09,.1,.035,ve),Tt(e,g+m,1.46,p*1.585,.028,.028,.1,Li,"x",8)}Pn(e,2.67,1.3,p*.76,.107,.034,5593676,"x"),yo(e,[[2.45,1.54,p*.7],[2.14,1.7,p*.69],[1.71,1.73,p*.8],[1.48,1.73,p*.87]],.024,6054225),Tt(e,2.14,1.72,p*.9,.13,.14,.18,Ze,"x",20),Tt(e,2.241,1.72,p*.9,.096,.102,.035,14863500,"x",20),Pn(e,2.26,1.72,p*.9,.106,.015,ve,"x"),yo(e,[[2.17,1.62,p*1.03],[2.22,1.86,p*1.02],[2.22,1.91,p*.88],[2.22,1.84,p*.78],[2.16,1.64,p*.78]],.018,Ve),yo(e,[[-2.37,1.57,p*1.47],[-1.84,1.59,p*1.53],[-.94,1.62,p*1.51],[.12,1.63,p*1.49],[.83,1.6,p*1.48]],.034,5791570);for(let x of[-1.73,-.72,.42])wt(e,x,1.61,p*1.51,.062,.095,.086,11118479);for(let x of[2.19,2.37,2.55])Tt(e,x,1.61-(x-2.19)*.62,p*.96,.035,.035,.032,11645597,"y",6)}for(let p of[-1,1]){let x=wt(e,2.43,1.57,p*.6,.92,.054,.35,9607034,!0);x.rotation.z=-.53;let g=wt(e,2.45,1.597,p*.59,.72,.017,.082,14273968);g.rotation.z=-.53;for(let y of[2.22,2.56]){let _=wt(e,y,1.64-(y-2.22)*.55,p*.67,.1,.037,.12,ve);_.rotation.z=-.5}let m=Mh(e,"FIELDWORKS",.4,1.32,p*1.57,.68,p);m.position.z+=p*.008}wt(e,1.53,1.76,.64,.4,.2,.32,Ve,!0),wt(e,1.74,1.8,.64,.03,.065,.23,5732217);let s=wt(e,2.2,1.58,0,.76,.052,1.57,9738878,!0);s.rotation.z=-.47,Mh(e,"FW  /  07",2.48,1.56,-.07,.83,1).rotation.set(-Math.PI/2+.47,0,-Math.PI/2,"ZXY");for(let p of[-.49,.48]){let x=wt(e,-2.33,1.72,p,.29,.032,.52,Ze);for(let g=0;g<6;g++)wt(e,-2.45+g*.046,1.75,p,.018,.03,.47,Li)}wt(e,-1.88,1.704,0,1.02,.055,1.32,Ze,!0);for(let p=0;p<12;p++)wt(e,-2.32+p*.079,1.755,0,.033,.047,1.22,ve);Tt(e,1.8,1.735,-.12,.36,.36,.09,Ve),Tt(e,1.8,1.8,-.12,.32,.34,.045,Li);for(let p of[-1,1])bs(e,[[2.25,1.64,p*.69],[2.43,1.56,p*.58],[2.64,1.44,p*.68]],di),Tt(e,-2.45,1.62,p*.77,.15,.15,.46,ve,"z",12);let o=new At;o.position.set(.16,1.7,0),e.add(o),Tt(o,0,.06,0,.91,.9,.17,Ze,"y",32),Qn(o,[Le(1.21,-1.3,.84,.13,.36),Le(1.27,-1.36,1.01,.31,.29),Le(.95,-1.18,.78,.93,.29)],Ms);let a=new At;a.position.set(1.04,.54,0),o.add(a),Tt(o,1.08,.54,0,.27,.27,.69,ve,"z",30);let c=new At;a.add(c),wt(a,.05,0,0,.53,.48,.59,Ve,!0),Tt(c,.43,0,0,.178,.2,.58,Ve,"x",12),Tt(c,1.3,0,0,.103,.155,1.5,Li,"x",12),Tt(c,2.34,0,0,.079,.104,.82,Ms,"x",12);for(let[p,x,g,m]of[[.53,.19,.15,ve],[.66,.185,.065,_o],[1.36,.145,.21,Ve],[2.65,.114,.22,Ve],[2.7,.116,.06,_o],[2.86,.145,.24,ve]])Tt(c,p,0,0,x,x,g,m,"x",12);Tt(c,2.984,0,0,.106,.106,.012,Ze,"x",24),Pn(c,2.991,0,0,.11,.014,10067596,"x");for(let p of[.34,.41,.48,.75,1.08,1.5,1.59,2.16,2.32])Pn(c,p,0,0,p<.54?.183:p<1.6?.14:.103,.012,5331274,"x");for(let p of[-1,1])Tt(a,.05,0,p*.31,.17,.17,.042,Ms,"z",24),Tt(a,.05,0,p*.34,.073,.073,.04,ve,"z",8);let h=new pe;h.position.set(3.03,0,0),c.add(h);let l=new pe;l.position.set(-.71,.83,-1.01),o.add(l);let u=new At;u.position.copy(l.position),o.add(u),wt(u,0,0,0,.41,.19,.04,Ze,!0);let d=new At;d.position.y=.1,u.add(d),wt(d,0,-.09,-.035,.44,.19,.055,ve,!0);for(let p of[-1,1]){wt(o,-.24,.53,p*.933,1.09,.26,.09,Ve,!0);for(let g of[0,.1]){let m=wt(o,-.68+g,.53,p*.983,.046,.225,.015,_o);m.rotation.z=-.22}wt(o,-.91,.63,p*.9,.4,.25,.15,Li,!0);for(let g of[-.12,.12])wt(o,-.91+g,.63,p*.982,.029,.24,.027,ve);for(let g of[.53,.69,.85])Tt(o,g,.46,p*.976,.035,.035,.034,di,"z",6);let x=Mh(o,"T-07",-.25,.54,p*.982,.7,p);x.rotation.z=0;for(let g of[-.92,-.65,.44]){let m=p*(.85-(g>.4?.04:0));bs(o,[[g,.67,m],[g,.77,m+p*.1],[g+.19,.77,m+p*.1],[g+.19,.67,m]],ve)}}Tt(o,-.38,.98,-.29,.44,.47,.1,Ve,"y",24),Tt(o,-.38,1.05,-.29,.395,.4,.09,Li,"y",24);for(let p=0;p<8;p++){let x=p*Math.PI/4;Tt(o,-.38+Math.cos(x)*.34,1.107,-.29+Math.sin(x)*.34,.026,.026,.02,Ze,"y",6)}bs(o,[[-.48,1.1,-.29],[-.48,1.19,-.29],[-.24,1.19,-.29],[-.24,1.1,-.29]],Ze),Tt(o,.34,.99,.32,.23,.26,.12,Ve),wt(o,.36,1.15,.32,.41,.2,.34,Li,!0),wt(o,.573,1.15,.32,.025,.11,.26,2636343),Tt(o,-.85,1.03,.39,.13,.16,.17,Ze),Tt(o,-.85,1.18,.39,.11,.12,.18,_o),Tt(o,-.85,1.28,.39,.09,.115,.036,di);for(let[p,x,g]of[[-.97,-.48,1.19],[-1.07,.53,.82]])Tt(o,p,.98,x,.075,.1,.13,Ve),pi(o,[p,1.02,x],[p-.14,1.02+g,x],.012,Ze),pi(o,[p-.134,.98+g,x],[p-.143,1.05+g,x],.019,_o);for(let p of[-1,1]){let x=wt(o,.3,.62,p*.914,.59,.3,.055,10659210,!0);x.rotation.x=-p*.31;for(let m of[.1,.5])Tt(o,m,.64,p*.95,.031,.031,.025,ve,"z",6);let g=wt(o,.3,.62,p*.952,.073,.23,.011,14735286);g.rotation.x=-p*.31}wt(o,-.83,.976,.03,.32,.055,.39,ve,!0);for(let p=0;p<7;p++)wt(o,-.94+p*.036,1.008,.03,.012,.018,.3,Ze);Pn(o,-.38,1.095,-.29,.387,.016,7962217,"y");for(let p of[-.52,-.28])Tt(o,p,1.092,.091,.043,.043,.15,ve,"x",10);for(let p of[-1,1]){yo(o,[[.84,.94,p*.53],[.57,.953,p*.68],[-.38,.956,p*.72],[-.96,.95,p*.62]],.015,10790795);for(let x=0;x<7;x++)Tt(o,-.84+x*.24,.953,p*.66,.026,.026,.025,ve,"y",6);for(let x=0;x<2;x++){let g=.05+x*.32;wt(o,g,.999,p*.58,.21,.13,.12,Ve,!0),wt(o,g+.11,1.018,p*.58,.017,.065,.095,4813425)}}Tt(o,.59,1.16,.32,.087,.1,.06,Ze,"x",20),Tt(o,.624,1.16,.32,.066,.071,.018,4815739,"x",20),Tt(o,.638,1.182,.338,.016,.018,.008,12704201,"x",10);for(let p of[-.42,.29]){Tt(o,-1.37,.73,p,.235,.23,.64,10326385,"z",24);for(let x of[-.21,.18])Tt(o,-1.37,.73,p+x,.246,.244,.059,5461831,"z",24),wt(o,-1.38,.965,p+x,.09,.04,.075,ve);for(let x of[.16,.11,.065])Pn(o,-1.37,.73,p-.322,x,.011,8156254)}for(let p of[.37,.67])bs(o,[[-1.17,p,-.71],[-1.63,p,-.71],[-1.63,p,.71],[-1.17,p,.71]],ve);for(let p of[-.7,-.24,.24,.7])pi(o,[-1.63,.37,p],[-1.63,.67,p],.018,ve);wt(o,-1.44,.46,0,.27,.29,1.18,Ve,!0);let f=[{node:o,p:new P(.36,1.22,.32),cn:"\u5168\u666F\u89C2\u6D4B\u4EEA",id:"01"},{node:i[0].group,p:new P(-1.14,.61,-.3),cn:"\u72EC\u7ACB\u60AC\u6302\u5C65\u5E26",id:"02"}];return vo(e),{root:e,turret:o,boom:a,slide:c,mouth:h,ejection:l,portLid:d,tracks:i,anchors:f,turretY:1.7,eye:new P(.44,1.2,-.16)}}var M1={ft:{paint:7831649,trim:5398093,offset:.77,length:.77,width:.78,radius:.25,frontLift:.64,wheels:[-1.93,-1.45,-.97,-.49,-.01,.47,.95,1.43,1.91],turretX:.26,turretY:1.57,gunX:.5,gunY:.48,barrel:.72,roof:1.02,portZ:.53},sherman:{paint:7435855,trim:5199423,offset:1.08,length:.91,width:.86,radius:.35,wheels:[-1.98,-1.32,-.33,.33,1.32,1.98],turretX:.19,turretY:1.93,gunX:.88,gunY:.61,barrel:1.95,roof:1.04,portZ:.85},type59:{paint:6649420,trim:4807232,offset:1.2,length:1,width:1,radius:.5,wheels:[-1.98,-1.02,-.06,.9,2.06],turretX:.17,turretY:1.5,gunX:1.02,gunY:.44,barrel:3,roof:.9,portZ:.95},abrams:{paint:11706490,trim:8616279,offset:1.32,length:1.1,width:1.1,radius:.36,wheels:[-2.1,-1.4,-.7,0,.7,1.4,2.1],turretX:.1,turretY:1.55,gunX:1.32,gunY:.54,barrel:2.95,roof:.93,portZ:1.06}};function Gn(n,t,e,i,s=20){return Array.from({length:s},(r,o)=>{let a=o*2*Math.PI/s;return[n+t*Math.cos(a),i,e*Math.sin(a)]})}function ac(n,t,e,i,s,r){Tt(n,t,e+.045,i,s,s*1.05,.09,r.trim,"y",20),Tt(n,t,e+.105,i,s*.9,s*.92,.042,r.paint,"y",20),bs(n,[[t-.09,e+.12,i],[t-.09,e+.18,i],[t+.09,e+.18,i],[t+.09,e+.12,i]],Ze)}function lc(n,t,e,i,s){wt(n,t,e,0,.78,.045,i,s.trim);for(let r=0;r<8;r++)wt(n,t-.32+r*.09,e+.035,0,.035,.032,i*.9,s.paint)}function Rd(n,t,e,i,s,r,o){let a=new ms;for(let h=0;h<10;h++){let l=Math.PI/2+h*Math.PI/5,u=h%2?s*.42:s,d=Math.cos(l)*u,f=Math.sin(l)*u;h?a.lineTo(d,f):a.moveTo(d,f)}a.closePath();let c=Tr(n,new gr(a),o,t,e,i);r<0&&(c.rotation.y=Math.PI)}function b1(n,t,e,i){Qn(n,[Le(1.64,-1.88,.55,.48,.19),Le(1.76,-1.87,.63,1.07,.14),Le(.94,-1.52,.56,1.56,.14)],i.paint);for(let s of e){let r=s.group,o=s.side;Qn(r,[Le(2.48,-2.4,.13,.58,.07),Le(2.48,-2.5,.13,1.04,.07)],i.trim);for(let a=0;a<12;a++)Tt(r,-2.28+a*.39,.93,o*.15,.034,.034,.039,di,"z",8);for(let a of[-1.65,-.4,.85])pi(r,[a,.97,o*.18],[a+.38,.59,o*.18],.058,i.paint);Pn(r,2.51,1.47,o*.24,.32,.038,i.paint),pi(n,[-1.44,.65,o*.45],[-2.51,.74,o*.36],.065,i.trim),pi(n,[-2.51,.74,o*.36],[-2.86,1.03,o*.3],.059,i.trim)}wt(n,-2.7,.9,0,.5,.1,.68,i.trim).rotation.z=-.5,Qn(t,[Gn(0,.61,.55,.01,8),Gn(0,.62,.55,.22,8),Gn(-.03,.51,.45,.85,8)],i.paint),Tt(t,0,.9,0,.28,.34,.19,i.trim,"y",12),Tt(t,0,1.04,0,.2,.28,.11,i.paint,"y",12);for(let s=0;s<8;s++){let r=s*Math.PI/4;for(let o of[.27,.65])Tt(t,.56*Math.cos(r),o,.5*Math.sin(r),.032,.032,.04,11642502)}wt(n,1.14,1.38,0,.32,.36,.72,i.paint,!0),wt(n,1.315,1.44,0,.035,.065,.42,Ze);for(let s of[-1,1]){let r=s*.54;wt(t,-.01,.48,r,.39,.32,.035,i.trim,!0),wt(t,-.01,.55,r+s*.025,.23,.042,.02,Ze);for(let o of[-.16,.14])for(let a of[.35,.63])Tt(t,o,a,r+s*.029,.021,.021,.018,12628365,"z",8);for(let o of[-1.4,-.92,-.45])wt(n,o,1.34,s*.58,.29,.08,.035,i.trim)}lc(n,-1.1,1.54,.63,i)}function S1(n,t,e,i){Qn(n,[Le(2.17,-2.2,.87,.6,.22),Le(2.49,-2.31,1.05,1.18,.16),Le(1.5,-2.08,.84,1.92,.17)],i.paint);for(let s of e){let r=s.group,o=s.side;for(let a of[-1.65,0,1.65]){Tt(r,a,.89,o*.28,.23,.23,.13,i.trim,"z",12),wt(r,a,.94,o*.27,.45,.27,.17,i.paint,!0);for(let c of[-1,1])pi(r,[a,.94,o*.32],[a+.34*c,.47,o*.32],.067,i.paint)}Tt(n,1.57,1.83,o*.66,.24,.32,.19,i.paint),wt(n,1.72,1.93,o*.66,.15,.08,.16,i.trim),Tt(n,2.24,1.42,o*.83,.115,.12,.15,i.trim,"x"),Tt(n,2.325,1.42,o*.83,.093,.093,.025,di,"x")}Qn(t,[Gn(-.16,1.11,.89,.04),Gn(-.14,1.13,.92,.43),Gn(-.18,.95,.78,.85),Gn(-.22,.73,.58,1.01)],i.paint);for(let s of[-1,1]){wt(t,-.15,.48,s*.9,.6,.45,.032,i.paint),Rd(t,-.15,.49,s*.925,.2,s,15328461);for(let o of[-.78,.27])Pn(t,o,.82,s*.62,.065,.018,i.trim);Pn(n,2.06,1.6,s*.84,.13,.023,i.trim,"x");let r=wt(n,-1.58,1.43,s*1.02,.71,.29,.22,8484954,!0);r.rotation.z=.04;for(let o of[-1.8,-1.36])wt(n,o,1.44,s*1.14,.043,.28,.025,i.trim)}wt(t,-1.06,.47,0,.52,.48,.98,i.paint,!0),Tt(t,.9,.59,0,.33,.33,.82,i.trim,"z",20),ac(t,-.27,1.01,.2,.31,i),lc(n,-1.54,1.93,1.18,i)}function w1(n,t,e,i){Qn(n,[Le(2.5,-2.46,.95,.55,.18),Le(2.77,-2.57,1.15,1.09,.15),Le(1.98,-2.48,1.06,1.49,.16)],i.paint),Qn(t,[Gn(-.06,1.24,1.05,.01,28),Gn(-.08,1.29,1.08,.24,28),Gn(-.12,1.13,.95,.58,28),Gn(-.16,.83,.69,.82,28),Gn(-.2,.43,.38,.9,28)],i.paint);for(let s of[-1,1]){wt(n,0,1.31,s*1.19,5.43,.09,.52,i.trim,!0);for(let r of[-1.7,-.98])wt(n,r,1.48,s*1.22,.61,.25,.43,i.paint,!0),wt(n,r,1.62,s*1.22,.63,.035,.45,i.trim);Tt(n,-2.76,1.24,s*.67,.24,.24,.84,5792580,"z",18);for(let r of[-.27,.27])Pn(n,-2.76,1.24,s*.67+r,.245,.021,i.trim);yo(t,[[-.8,.43,s*.8],[-.79,.48,s*.95],[-.13,.49,s*1.1],[.39,.45,s*1.02]],.023,4279356),wt(t,-.09,.4,s*1.043,.46,.3,.032,i.paint),Rd(t,-.09,.4,s*1.073,.145,s,10699826);for(let r of[.52,1.28])wt(n,r,1.4,s*1.21,.59,.075,.43,i.paint,!0);Tt(n,2.03,1.51,s*.82,.115,.12,.15,i.trim,"x",16),Tt(n,2.11,1.51,s*.82,.091,.091,.024,di,"x",16),ac(t,-.29,.83,s*.43,.27,i)}lc(n,-1.87,1.5,1.45,i)}function T1(n,t,e,i){Qn(n,[Le(2.96,-2.89,1,.54,.26),Le(3.04,-2.87,1.32,1.13,.21),Le(1.96,-2.73,1.25,1.54,.16)],i.paint),Qn(t,[Le(1.55,-1.91,.91,.07,.43),Le(1.48,-2.02,1.19,.34,.47),Le(.91,-1.86,1.01,.92,.39)],i.paint);for(let s of[-1,1]){for(let r=0;r<7;r++){let o=-2.45+r*.78;wt(n,o,1.13,s*1.55,.75,.62,.115,r%3===0?i.trim:i.paint,!0);for(let a of[-.24,.24])Tt(n,o+a,1.38,s*1.62,.032,.032,.024,ve,"z",6)}wt(n,2.51,1.41,s*1.12,.36,.14,.26,i.trim,!0),wt(n,2.7,1.42,s*1.12,.024,.085,.19,di),bs(t,[[-.89,.51,s*1.17],[-1.02,.54,s*1.4],[-2.19,.54,s*1.4],[-2.19,.54,s*.7]],i.trim),bs(t,[[-1,.76,s*1.12],[-1.03,.78,s*1.4],[-2.19,.78,s*1.4],[-2.19,.78,s*.7]],i.trim);for(let r of[-1.86,-1.38])wt(t,r,.65,s*1.19,.39,.26,.31,9536612,!0),wt(t,r,.67,s*1.35,.055,.24,.024,i.trim);for(let r of[-.6,-.3,0])wt(t,r,.65,s*1.1,.14,.19,.085,i.trim,!0);for(let r of[-2.18,-1.63,-1.04])pi(t,[r,.5,s*1.4],[r,.8,s*1.4],.025,i.trim)}ac(t,-.28,.94,.43,.34,i),ac(t,-.61,.94,-.41,.26,i),wt(t,.42,1.06,-.48,.45,.3,.37,i.paint,!0),wt(t,.653,1.08,-.48,.018,.12,.25,3755600),lc(n,-2.15,1.55,1.88,i)}var E1={ft:b1,sherman:S1,type59:w1,abrams:T1};function A1(n){let t=M1[n],e=new At,i=new At,s=new At,r=new At,o=[oc(e,-1,t),oc(e,1,t)];i.position.set(t.turretX,t.turretY,0),e.add(i),i.add(s),s.position.set(t.gunX,t.gunY,0),s.add(r),Tt(i,0,.05,0,t.portZ*.89,t.portZ*.85,.15,t.trim,"y",24),E1[n](e,i,o,t);let a=t.barrel;wt(s,.035,0,0,.35,.32,n==="ft"?.3:.49,t.trim,!0),Tt(r,a*.51,0,0,.077,.13,a,t.paint,"x",18),Tt(r,a*.13,0,0,.155,.178,a*.25,t.trim,"x",16),n==="abrams"&&Tt(r,a*.58,0,0,.135,.155,.65,t.paint,"x",16),n==="type59"&&Tt(r,a*.89,0,0,.119,.119,.4,t.paint,"x",18),Tt(r,a+.02,0,0,.079,.079,.028,Ze,"x",18),Pn(r,a+.038,0,0,.08,.012,t.trim,"x");let c=new pe;r.add(c),c.position.x=a+.06;let h=new pe,l=new At;i.add(h),h.position.set(-.35,t.gunY,-t.portZ),h.add(l),wt(l,0,0,-.028,.28,.13,.05,t.trim,!0);let u={ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u76F4\u5F84\u8D1F\u91CD\u8F6E"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F"]},d=[{node:i,p:new P(.17,t.roof*.8,-t.portZ*.46),cn:u[n][0],id:"01"},{node:o[0].group,p:new P(n==="ft"?2.5:-1.25,n==="ft"?1.47:.65,-.3),cn:u[n][1],id:"02"}];return vo(e),{root:e,turret:i,boom:s,slide:r,mouth:c,ejection:h,portLid:l,tracks:o,anchors:d,turretY:t.turretY,eye:new P(.48,t.roof+.35,-.11)}}function Pd(n){let t=new Map;return e=>{if(!t.has(e)){let i=Er(n,e);for(let s of i.tracks)s.update(0,0,s.xs.map(()=>0));i.root.updateMatrixWorld(!0),t.set(e,i)}return t.get(e)}}function Id(n,t,e){let i=b=>document.getElementById(b),s=i("comparison"),r=[i("compare-left"),i("compare-right")],o=[i("compare-a"),i("compare-b")],a=new Ki,c=new On(-5,5,4,-4,.1,60);a.add(new ji(16775911,9018259,2));let h=new Ii(16774879,2.3);h.position.set(-4,7,5),a.add(h);let l=["ft","abrams"],u=1.14,d=.31,f=0,p,x={iso:[1.14,.31],side:[Math.PI/2,.015],top:[Math.PI/2,Math.PI/2-.001]};function g(){s.open&&!f&&(f=requestAnimationFrame(m))}function m(){if(f=0,!!s.open)for(let[b,S]of r.entries()){let T=Math.round(S.clientWidth),C=Math.round(S.clientHeight);if(T<1||C<1)continue;let M=Math.max(4.6,9*C/T)/Number(i("compare-zoom").value),w=t(l[b]).root;c.left=-M*T/C/2,c.right=-c.left,c.top=M/2,c.bottom=-M/2,c.position.set(.3+15*Math.cos(u)*Math.cos(d),1.16+15*Math.sin(d),15*Math.sin(u)*Math.cos(d)),c.lookAt(.3,1.16,0),c.updateProjectionMatrix(),c.updateMatrixWorld(),n.setSize(T,C,!1),a.add(w),n.isPaper?n.drawModel(c,w):n.render(a,c);let L=n.domElement;(S.width!==L.width||S.height!==L.height)&&(S.width=L.width,S.height=L.height);let N=S.getContext("2d");N.clearRect(0,0,S.width,S.height),N.drawImage(L,0,0),a.remove(w)}}function y(){l.forEach((b,S)=>{let T=ys.find(M=>M.id===b);o[S].value=b;let C=t(b);i("compare-detail-"+S).textContent=[T.origin,T.era,"\u6BCF\u4FA7 "+C.tracks[0].xs.length+" \u4E2A\u8D1F\u91CD\u8F6E"].join(" \xB7 "),r[S].setAttribute("aria-label",T.name+" \u540C\u6B65\u4E09\u7EF4\u89C6\u56FE")}),g()}function _(b){[u,d]=x[b];for(let S of s.querySelectorAll("[data-compare-view]"))S.setAttribute("aria-pressed",String(S.dataset.compareView===b));g()}for(let[b,S]of o.entries()){for(let T of ys)S.add(new Option(T.name,T.id));S.onchange=()=>{let T=S.value;T===l[1-b]&&(l[1-b]=l[b]),l[b]=T,y()}}for(let b of s.querySelectorAll("[data-compare-view]"))b.onclick=()=>_(b.dataset.compareView);for(let b of r)b.onpointerdown=S=>{p={id:S.pointerId,x:S.clientX,y:S.clientY},b.setPointerCapture(S.pointerId)},b.onpointermove=S=>{if(!(!p||p.id!==S.pointerId)){u-=(S.clientX-p.x)*.01,d=se.clamp(d+(S.clientY-p.y)*.009,.015,1.569),p.x=S.clientX,p.y=S.clientY;for(let T of s.querySelectorAll("[data-compare-view]"))T.setAttribute("aria-pressed","false");g()}},b.onlostpointercapture=()=>p=null;i("compare-zoom").oninput=g,i("compare-close").onclick=()=>s.close(),s.addEventListener("close",()=>{cancelAnimationFrame(f),f=0,e()}),new ResizeObserver(g).observe(r[0]);function v(b){b&&(l[0]=b,l[1]===b&&(l[1]=b==="ft"?"abrams":"ft")),s.showModal(),y(),_("iso")}return{open:v,get active(){return s.open}}}var ti=[{name:"\u62F1\u6865",clue:"\u6CBF\u5317\u8857\u5411\u4E1C\uFF0C\u5728\u5341\u5B57\u8DEF\u53E3\u5BFB\u627E\u62F1\u6865\u56FE\u6848\u3002",x:-16,z:-16,sx:-11.9,sz:-14.35},{name:"\u6708\u7259",clue:"\u6CBF\u949F\u697C\u897F\u8857\u5411\u5357\uFF0C\u5BFB\u627E\u8DEF\u8FB9\u7684\u6708\u7259\u3002",x:-16,z:0,sx:-17.65,sz:4.2},{name:"\u98CE\u8F66",clue:"\u5411\u4E1C\u56DE\u5230\u4E2D\u592E\u8DEF\u53E3\uFF0C\u627E\u5230\u6700\u540E\u4E00\u5757\u98CE\u8F66\u724C\u3002",x:0,z:0,sx:4.3,sz:1.65}];function wh(n,t){if(n.save(),n.strokeStyle=n.fillStyle="#f3ce8d",n.lineWidth=5,n.lineCap="round",n.lineJoin="round",n.beginPath(),t===0){n.moveTo(-42,7),n.quadraticCurveTo(0,-35,42,7),n.moveTo(-42,13),n.lineTo(-29,13),n.bezierCurveTo(-18,-16,18,-16,29,13),n.lineTo(42,13);for(let e of[-34,-17,0,17,34]){let i=-15+21*e*e/1764;n.moveTo(e,i),n.lineTo(e,i-8)}for(let e of[-29,-8,13])n.moveTo(e,26),n.quadraticCurveTo(e+5,21,e+11,26)}else if(t===1)n.moveTo(15,-31),n.bezierCurveTo(-35,-33,-33,32,9,32),n.quadraticCurveTo(27,32,34,17),n.bezierCurveTo(1,25,-11,-9,15,-31),n.closePath(),n.moveTo(34,-22),n.lineTo(34,-8),n.moveTo(27,-15),n.lineTo(41,-15);else{n.moveTo(-11,12),n.lineTo(-15,33),n.lineTo(14,33),n.lineTo(9,12),n.stroke();for(let e=0;e<4;e++)n.save(),n.rotate(e*Math.PI/2+.45),n.beginPath(),n.moveTo(0,-3),n.lineTo(0,-35),n.lineTo(11,-33),n.lineTo(9,-11),n.closePath(),n.stroke(),n.restore();n.beginPath(),n.arc(0,0,3,0,Math.PI*2)}n.stroke(),n.restore()}var Sh={x:-28,z:-16,a:0},Ld="fieldworks.night.stamps.v1",Ae=n=>document.getElementById(n);function C1(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,1,48,48,48);return e.addColorStop(0,"#fff"),e.addColorStop(.36,"rgba(255,255,255,.56)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),new bn(n)}function R1(n){let t=document.createElement("canvas");t.width=192,t.height=208;let e=t.getContext("2d");e.fillStyle="#244447",e.fillRect(0,0,192,208),e.strokeStyle=e.fillStyle="#f5d394",e.lineWidth=6,e.strokeRect(8,8,176,192),e.save(),e.translate(96,86),e.scale(1.54,1.54),wh(e,n),e.restore(),e.textAlign="center",e.font="bold 30px sans-serif",e.fillText(ti[n].name,96,175);let i=new bn(t);return i.colorSpace=ue,i}function Ud(n,t,e,i,s){let r=Ae("night-book"),o=new At,a=[],c=[],h=[],l=C1(),u=new Rn(1,1);o.visible=!1,n.add(o);function d(it,pt,gt,R,E,q,ct){let rt=new Se({map:l,color:q,transparent:!0,opacity:ct,depthWrite:!1,blending:ar,polygonOffset:!0,polygonOffsetFactor:-2}),at=new It(u,rt);return at.rotation.x=-Math.PI/2,at.position.set(pt,.048,gt),at.scale.set(R,E,1),it.add(at),at}let f=new At;o.add(f);let p=new At;o.add(p),d(p,5.2,0,9,3.9,16768689,.7);let x=new $a(16770745,54,15,.46,.68,1.2);x.position.set(1.85,1.04,0),x.target.position.set(9,0,0),p.add(x,x.target);let g=new xr(.11,8,5),m=new Se({color:16772029});for(let it of[-.68,.68]){let pt=new It(g,m);pt.position.set(1.97,1.05,it),p.add(pt)}for(let[it,pt]of ti.entries()){let gt=new At;gt.position.set(pt.sx,0,pt.sz),gt.rotation.y=Math.atan2(pt.x-pt.sx,pt.z-pt.sz),f.add(gt);let R=new It(new We(.085,1.45,.085),new Pe({color:7767946}));R.position.y=.72,gt.add(R);let E=new Se({map:R1(it),color:3360580,side:fe}),q=new It(u,E);q.position.y=1.62,q.scale.set(.91,1,1),gt.add(q),c.push(q)}let y=null,_=null,v=Sh;function b(it){if(_!==it){_=it,y&&(o.remove(y),y.traverse(pt=>{pt.isMesh&&(pt.material.dispose(),pt.geometry!==u&&pt.geometry.dispose())})),y=new At,o.add(y),a.length=h.length=0;for(let pt of it.buildings.filter(gt=>gt.hx)){let gt=(pt.hx-.16)*2,R=(pt.hz-.3)*2,E=pt.x+gt*.5+.93,q=pt.z+R*.26,ct=new It(new We(.32,.13,.22),new Se({color:16768929}));ct.position.set(E,2.43,q),y.add(ct);let rt=d(y,E+.3,q,2.2,6.4,16761984,.58);a.push({x:E,z:q,bulb:ct,reflection:rt});for(let at of[-1,1]){let yt=new It(u,new Se({color:16762502,transparent:!0,opacity:.72,side:fe}));yt.position.set(pt.x-gt*.31,1.08,pt.z+at*(R/2+.23)),yt.scale.set(.72,.48,1),y.add(yt);let dt=d(y,yt.position.x,yt.position.z+at*1.3,.82,3.7,15247211,.44);h.push({window:yt,streak:dt,building:pt})}}}}let S=!1,T=0,C="auto",M=null;try{let it=localStorage.getItem("fieldworks.lighting.v1");["day","night"].includes(it)&&(C=it)}catch{}let w=!1,L=!1,N=!1,W=0,A=0,U=!1,k=!1;try{k=localStorage.getItem(Ld)==="complete"}catch{}let Q=new Nt(10074084),Z=new Nt(1518652),F=new Nt(10256768),X=e.color.clone(),H=e.groundColor.clone(),$=t.color.clone();function z(){Ae("night-stamps").replaceChildren(...ti.map((it,pt)=>{let gt=document.createElement("li"),R=document.createElement("canvas"),E=document.createElement("span"),q=N?pt<W:k;R.width=112,R.height=85,R.setAttribute("aria-hidden","true");let ct=R.getContext("2d");return ct.translate(56,42),wh(ct,pt),E.textContent=it.name,gt.dataset.marked=String(q),gt.append(R,E),gt})),Ae("night-status").textContent=N?ti[W].clue:k?"\u4E09\u679A\u591C\u5DE1\u5370\u8BB0\u5DF2\u6536\u9F50\u3002":"\u70B9\u4EAE\u8F66\u706F\uFF0C\u5728\u65E7\u57CE\u7684\u4E09\u5757\u53CD\u5149\u724C\u4E0A\u6536\u96C6\u5370\u8BB0\u3002",Ae("night-start").textContent=N?"\u7EE7\u7EED\u5BFB\u6807":k?"\u518D\u5DE1\u4E00\u6B21":"\u5F00\u59CB\u5BFB\u6807"}function Y(){Ae("night-hud").hidden=!S,Ae("night-end").hidden=!w,Ae("night-lamp").setAttribute("aria-pressed",String(L)),Ae("night-lamp").textContent=L?"\u5173\u95ED\u8F66\u706F":"\u6253\u5F00\u8F66\u706F",Ae("night-read").hidden=!N||!U,Ae("night-read").disabled=!U,Ae("night-hint").textContent=N?W+1+"/3 \xB7 "+ti[W].name+"\u724C"+(U?" \xB7 \u5DF2\u7167\u4EAE":""):k?"\u591C\u5DE1\u5B8C\u6210":"\u65E7\u57CE\u591C\u666F"}function O(it){L=it,p.visible=L,G(0,v),Y(),s.invalidate()}function J(it){let{land:pt,field:gt,horizon:R,city:E}=i();!pt||w===it&&(!it||M===gt)||(w=it,M=it?gt:null,o.visible=it,document.querySelector(".drawing").classList.toggle("after-dark",it),Ae("vision-state").setAttribute("aria-pressed",String(it)),Ae("vision-state").title=it?"\u5173\u95ED\u591C\u89C6\uFF0C\u8FD4\u56DE\u767D\u5929":"\u5F00\u542F\u591C\u89C6\uFF0C\u8FDB\u5165\u591C\u665A",it?(f.visible=E,E&&b(gt),y&&(y.visible=E),S||(L=!1),p.visible=L,E&&(pt.ground.material.roughness=.31),R.children.forEach((q,ct)=>q.material.color.setHex(ct?2505798:3492184)),n.background=F.clone(),A=S?0:4,G(0,v)):(n.background=null,n.fog.color.setHex(15657694),t.intensity=2,t.color.copy($),e.intensity=1.8,e.color.copy(X),e.groundColor.copy(H),pt.ground.material.roughness=1,R.children.forEach((q,ct)=>q.material.color.setHex(ct?12040097:13224118))),Y(),s.invalidate())}function K(){let it=S;S=N=U=!1,J(!1),Y(),it&&s.exitView()}function ot(it){S||(T=(T+it)%100),J(S||C==="night"||C==="auto"&&T>=55)}function B(){Ae("light-mode").value=C,Ae("light-caption").textContent={auto:"\u81EA\u52A8",day:"\u767D\u5929",night:"\u591C\u665A"}[C]}function D(it,pt=!0){if(["auto","day","night"].includes(it)){if(C=it,B(),pt)try{localStorage.setItem("fieldworks.lighting.v1",it)}catch{}S&&it!=="night"&&(K(),s.free()),ot(0),s.invalidate()}}function et(it){if(N&&it){r.close();return}s.prepare(),S=!0,N=it,W=0,U=!1,J(!0),r.close(),O(!1),s.enterView(),s.place(Sh),s.navigate(it?ti[0]:{x:8,z:-16},"auto"),G(0,Sh),z(),Y()}function G(it,pt){if(!w)return;v=pt,A+=it;let gt=Math.min(1,A/4);n.background.copy(F).lerp(Z,gt),n.fog.color.copy(n.background),e.intensity=1.15-.4*gt,e.color.setHex(11979243),e.groundColor.setHex(5400957),t.color.setHex(15779241).lerp(Q,gt),t.intensity=.95-.57*gt,a.forEach(({bulb:E,reflection:q},ct)=>{let rt=gt>=ct/(a.length+2);E.visible=q.visible=rt}),h.forEach(({window:E,streak:q,building:ct},rt)=>{E.visible=q.visible=!ct.broken&&gt>=rt%9/12}),p.position.set(pt.x,i().land.he(pt.x,pt.z)+.022,pt.z),p.rotation.y=-pt.a;let R=!1;for(let[E,q]of ti.entries()){let ct=q.sx-pt.x,rt=q.sz-pt.z,at=Math.hypot(ct,rt),yt=L&&at>.15&&at<9&&(ct*Math.cos(pt.a)+rt*Math.sin(pt.a))/at>.81;c[E].material.color.setHex(yt?16772817:3426896),N&&E===W&&yt&&Math.hypot(q.x-pt.x,q.z-pt.z)<2.7&&(R=!0)}U!==R&&(U=R,Y())}function Ut(){if(!(!U||!N)){if(U=!1,W++,W===ti.length){N=!1,k=!0;try{localStorage.setItem(Ld,"complete")}catch{}s.park(),ft()}else s.navigate(ti[W]);Y(),z()}}function ft(){z(),r.showModal(),s.invalidate()}function ht(it,pt,gt,R,E){if(!w)return;it.fillStyle="rgba(12,29,54,"+(.38+.18*Math.min(1,A/4))+")",it.fillRect(0,0,gt,R);let q=(rt,at,yt)=>{let dt=new P(rt,at,yt).project(pt);return dt.z>-1&&dt.z<1?[(dt.x+1)*gt/2,(1-dt.y)*R/2]:null},ct=(rt,at,yt)=>{if(!rt||at<.1)return;let dt=it.createRadialGradient(...rt,0,...rt,at);dt.addColorStop(0,"rgba(255,213,140,"+yt+")"),dt.addColorStop(1,"transparent"),it.fillStyle=dt,it.fillRect(rt[0]-at,rt[1]-at,2*at,2*at)};if(i().city)for(let{x:rt,z:at,bulb:yt}of a)yt.visible&&Math.hypot(rt-E.x,at-E.z)<22&&ct(q(rt,2.46,at),10,.8);if(L&&ct(q(E.x+5*Math.cos(E.a),.15,E.z+5*Math.sin(E.a)),Math.max(20,R*.12),.48),N){let rt=ti[W],at=q(rt.sx,1.6,rt.sz);if(at&&Math.hypot(rt.sx-E.x,rt.sz-E.z)<12){it.save(),it.translate(...at);let yt=q(rt.sx,2.12,rt.sz),dt=Math.max(.11,Math.min(.65,yt?Math.abs(yt[1]-at[1])/48:.16));it.scale(dt,dt),it.fillStyle=U?"#29423f":"#303d42",it.fillRect(-49,-46,98,92),it.globalAlpha=U?1:.32,wh(it,W),it.restore()}}}return Ae("night-enter").onclick=ft,Ae("night-close").onclick=()=>r.close(),Ae("night-start").onclick=()=>et(!0),Ae("night-roam").onclick=()=>et(!1),Ae("night-lamp").onclick=()=>O(!L),Ae("night-read").onclick=Ut,Ae("vision-state").onclick=()=>D(w?"day":"night"),B(),Ae("light-mode").onchange=it=>D(it.target.value),Ae("night-end").onclick=()=>D("day"),r.addEventListener("close",s.invalidate),{open:ft,leave:K,update:G,paper:ht,setMode:D,tickClock:ot,get group(){return o},get enabled(){return w},get active(){return N},get modal(){return r.open},get goal(){return N?ti[W]:null}}}var Th=["ridge","dune","basalt","city"],Eh=["atlas","ft","sherman","type59","abrams"],hc=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ah(n,t,e){let i=Math.max(0,Math.min(1,(e-n.t)/(t.t-n.t||1)));return{x:n.x+(t.x-n.x)*i,z:n.z+(t.z-n.z)*i,a:hc(n.a+hc(t.a-n.a)*i)}}function uc(n,t=.14){if(n.length<3)return n.slice();let e=new Set([0,n.length-1]),i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),o=n[s],a=n[r],c=t,h=-1;for(let l=s+1;l<r;l++){let u=n[l],d=Ah(o,a,u.t),f=Math.hypot(u.x-d.x,u.z-d.z)+Math.abs(hc(u.a-d.a))*.9;f>c&&(c=f,h=l)}h!==-1&&(e.add(h),i.push([s,h],[h,r]))}return Array.from(e).sort((s,r)=>s-r).map(s=>n[s])}function fc({terrain:n,points:t,model:e="atlas",samples:i=[]}){let s=.13,r=uc(i,s);for(;r.length>300;)s*=1.6,r=uc(i,s);let o=new Uint8Array(4+t.length*2+r.length*8),a=new DataView(o.buffer);o.set([1,Th.indexOf(n),Eh.indexOf(e),t.length]);let c=4;for(let h of t)a.setInt8(c++,Math.round(h.x*2)),a.setInt8(c++,Math.round(h.z*2));for(let h of r){let l=Math.round(h.t*10);o[c++]=l>>>16,o[c++]=l>>>8,o[c++]=l,a.setInt16(c,Math.round(h.x*20)),c+=2,a.setInt16(c,Math.round(h.z*20)),c+=2,o[c++]=Math.round((hc(h.a)+Math.PI)/(2*Math.PI)*255)}return btoa(String.fromCharCode(...o)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function dc(n){if(typeof n!="string"||n.length>3300||!/^[A-Za-z0-9_-]+$/.test(n))return null;try{let t=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),e=new DataView(t.buffer),[i,s,r,o]=t,a=4;if(i!==1||!Th[s]||!Eh[r]||o<2||o>8||t.length<4+o*2||(t.length-4-o*2)%8)return null;let c=[],h=[];for(let l=0;l<o;l++){let u={x:e.getInt8(a++)/2,z:e.getInt8(a++)/2};if(Math.max(Math.abs(u.x),Math.abs(u.z))>32||l&&Math.hypot(u.x-c[l-1].x,u.z-c[l-1].z)<2.5)return null;c.push(u)}for(;a<t.length;){let l=((t[a]<<16)+(t[a+1]<<8)+t[a+2])/10;a+=3;let u=e.getInt16(a)/20,d=e.getInt16(a+2)/20,f=t[a+4]/255*2*Math.PI-Math.PI;if(a+=5,Math.max(Math.abs(u),Math.abs(d))>32.1||(h.length?l<=h.at(-1).t:l!==0))return null;h.push({t:l,x:u,z:d,a:f})}return h.length===1||h.length>300?null:{terrain:Th[s],model:Eh[r],points:c,samples:h}}catch{return null}}var P1={ridge:"\u4E18\u9675",dune:"\u6C99\u4E18",basalt:"\u783E\u539F",city:"\u57CE\u5E02"},Rh="fieldworks.course.v1",Jt=n=>document.getElementById(n),Ch=n=>{let t=Math.round(n*10);return Math.floor(t/600)+":"+(t%600/10).toFixed(1).padStart(4,"0")},pc=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function I1(){try{return dc(localStorage.getItem(Rh))}catch{return null}}function Dd(n,t,e){let i=Jt("course-book"),s=Jt("course-map"),r=s.getContext("2d"),o=new Se({color:5753019,transparent:!0,opacity:.26,depthWrite:!1}),a=new At;n.add(a),a.visible=!1;let c=null,h=1,l=0,u=[],d=0,f=0,p=!1,x=!1,g=null,m=null,y=null,_=null,v=null,b={x:0,z:0};function S(){if(m.points.length<2){try{localStorage.removeItem(Rh)}catch{}return}try{localStorage.setItem(Rh,fc(m))}catch{}}function T(F){return{terrain:F,model:e.model(),points:[],samples:[]}}function C(F){a.traverse(H=>{H.isInstancedMesh&&H.dispose()}),a.clear(),c=F;let X=t(F).root.clone(!0);X.traverse(H=>{H.isMesh?(H.material=o,H.castShadow=H.receiveShadow=!1,H.userData.fineTrackDetails&&(H.visible=!1)):(H.isLine||H.isSprite)&&(H.visible=!1)}),a.add(X)}function M(){if(!i.open||!y)return;let F=s.width,X=z=>(z/68+.5)*F;r.fillStyle="#d8dfca",r.fillRect(0,0,F,F);let H=y.span/68*F;r.drawImage(y.chart,(F-H)/2,(F-H)/2,H,H);for(let z of y.buildings){let Y=(z.hx??z.r*.7)*F/68,O=(z.hz??z.r*.65)*F/68;r.fillStyle="#839384",r.fillRect(X(z.x)-Y,X(z.z)-O,2*Y,2*O)}let $=(z,Y,O,J=[])=>{z.length&&(r.beginPath(),z.forEach((K,ot)=>ot?r.lineTo(X(K.x),X(K.z)):r.moveTo(X(K.x),X(K.z))),r.lineWidth=O,r.lineJoin="round",r.strokeStyle=Y,r.setLineDash(J),r.stroke(),r.setLineDash([]))};$(m.points,"#975729",3,[8,6]),$(m.samples,"#217b77",3.5);for(let[z,Y]of m.points.entries())r.beginPath(),r.arc(X(Y.x),X(Y.z),12,0,2*Math.PI),r.fillStyle=z===0?"#335a48":"#b65d32",r.fill(),r.lineWidth=2,r.strokeStyle="#fff7de",r.stroke(),r.fillStyle="#fff8e6",r.font="bold 14px monospace",r.textAlign="center",r.fillText(z===0?"S":String(z),X(Y.x),X(Y.z)+5);if(document.activeElement===s){let z=X(b.x),Y=X(b.z);r.strokeStyle="#274637",r.lineWidth=2,r.strokeRect(z-7,Y-7,14,14)}}function w(){if(!m)return;let F=m.points.length,X=m.samples;Jt("course-terrain").textContent=P1[m.terrain],Jt("course-count").textContent=F+" / 8 \u70B9",Jt("course-points").textContent=F?"\u8D77\u70B9"+(F>1?" \u2192 "+Array.from({length:F-1},(H,$)=>$===F-2?"\u7EC8\u70B9":String($+1)).join(" \u2192 "):""):"\u5C1A\u672A\u843D\u70B9",Jt("course-result").textContent=X.length?"\u5F71\u5B50\u8F66 \xB7 "+ys.find(H=>H.id===m.model).name+" \xB7 "+Ch(X.at(-1).t):"\u5B8C\u6210\u4E00\u6B21\u9A7E\u9A76\u5373\u53EF\u7559\u4E0B\u5F71\u5B50\u8F66",g!==null&&(Jt("course-result").textContent+=" \xB7 \u672C\u6B21"+(g<=0?"\u5FEB ":"\u6162 ")+Math.abs(g).toFixed(1)+" \u79D2"),Jt("course-undo").disabled=!F||p,Jt("course-new").disabled=p,Jt("course-start").disabled=F<2,Jt("course-start").textContent=p?"\u7EE7\u7EED\u9A7E\u9A76":x?"\u518D\u8DD1\u4E00\u6B21":"\u53D1\u8F66",Jt("course-share").disabled=F<2,Jt("course-abort").hidden=!p,Jt("course-driver").disabled=p,Jt("course-hud").hidden=!p,Jt("course-ghost-key").hidden=!p||!X.length,p&&(Jt("course-next").textContent="\u68C0\u67E5\u70B9 "+h+" / "+(F-1),Jt("course-clock").textContent=Ch(l)),M()}function L(F){let X="";if(typeof F=="string"){let H=dc(F);H?(p&&(A(),e.park()),m=H,x=!1,g=null,X=H.samples.length?"\u5DF2\u8F7D\u5165\u670B\u53CB\u7684\u8DEF\u7EBF\u548C\u5F71\u5B50\u8F66\u3002":"\u5DF2\u8F7D\u5165\u5206\u4EAB\u7684\u8DEF\u7EBF\u3002"):X="\u6B64\u94FE\u63A5\u7684\u8DEF\u7EBF\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u53EF\u91CD\u65B0\u7ED8\u5236\u3002"}m||(m=I1()||T(e.terrain())),!p&&v!==e.terrain()&&!m.points.length&&(m=T(e.terrain())),v=e.terrain(),y=e.preview(m.terrain),Jt("course-message").textContent=X||(p?"\u8BA1\u65F6\u5DF2\u6682\u505C\u3002":x?"\u5DF2\u5230\u7EC8\u70B9\uFF0C\u9A7E\u9A76\u8BB0\u5F55\u5DF2\u4FDD\u5B58\u3002":"\u4F9D\u6B21\u70B9\u51FB\u5730\u56FE\u6DFB\u52A0\u8D77\u70B9\u548C\u68C0\u67E5\u70B9\uFF0C\u6700\u540E\u4E00\u70B9\u662F\u7EC8\u70B9\u3002"),Jt("course-url").hidden=!0,i.showModal(),e.invalidate(),w()}function N(){m.samples=[],m.model=e.model(),x=!1,g=null,Jt("course-url").hidden=!0,S(),w()}function W(F){if(p)return;if(m.points.length===8){Jt("course-message").textContent="\u5DF2\u653E\u6EE1 8 \u4E2A\u70B9\uFF0C\u53EF\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002";return}let X=O=>Math.max(-32,Math.min(32,Math.round(O*2)/2)),H={x:X(F.x),z:X(F.z)},$=m.points.at(-1),z=y.snap($||y.start,H),Y={x:X(z.x),z:X(z.z)};if($&&pc($,Y)<2.5){Jt("course-message").textContent="\u76F8\u90BB\u4E24\u70B9\u81F3\u5C11\u76F8\u9694 2.5 \u7C73\u3002";return}m.points.push(Y),Jt("course-message").textContent=pc(H,Y)>.5?"\u5DF2\u5C06\u6807\u8BB0\u79FB\u5230\u9644\u8FD1\u53EF\u901A\u884C\u8DEF\u9762\u3002":"\u5DF2\u6807\u8BB0\uFF0C\u53EF\u7EE7\u7EED\u843D\u70B9\u3002",N()}s.onclick=F=>{let X=s.getBoundingClientRect();W({x:((F.clientX-X.left)/X.width-.5)*68,z:((F.clientY-X.top)/X.height-.5)*68})},s.onfocus=s.onblur=M,s.onkeydown=F=>{let X={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};if(X[F.key]){F.preventDefault();let[H,$]=X[F.key];b={x:se.clamp(b.x+H,-32,32),z:se.clamp(b.z+$,-32,32)},M()}(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),W(b))};function A(){p=!1,a.visible=!1,_=null,Jt("course-hud").hidden=!0}function U(){if(p){i.close();return}if(m.points.length<2)return;let F=y.start;for(let z of m.points){if(pc(y.snap(F,z),z)>.8){Jt("course-message").textContent="\u6B64\u8DEF\u7EBF\u6709\u6807\u8BB0\u4F4D\u4E8E\u969C\u788D\u7269\u5185\uFF0C\u8BF7\u64A4\u9500\u8BE5\u70B9\u540E\u91CD\u753B\u3002";return}F=z}let[X,H]=m.points,$=Math.atan2(H.z-X.z,H.x-X.x);e.prepare(m.terrain),e.place({...X,a:$}),p=!0,x=!1,g=null,h=1,l=0,f=.4,d=0,u=[{...X,a:$,t:0}],m.samples.length&&(c!==m.model&&C(m.model),a.visible=!0,k(0)),i.close(),e.navigate(H,Jt("course-driver").value),w()}function k(F){let X=m.samples;if(!X.length)return;for(;d<X.length-2&&X[d+1].t<F;)d++;let H=Ah(X[d],X[d+1],F);_=H;let $=e.height,z=Math.cos(H.a),Y=Math.sin(H.a),O=Math.atan2($(H.x+z,H.z+Y)-$(H.x-z,H.z-Y),2),J=Math.atan2($(H.x+Y,H.z-z)-$(H.x-Y,H.z+z),2);a.position.set(H.x,$(H.x,H.z)+.06,H.z),a.rotation.set(J,-H.a,O,"YZX")}function Q(F,X){if(!(!p||!F)){if(l+=F,k(l),l>=f&&(u.push({t:l,x:X.x,z:X.z,a:X.a}),f=l+.4,u.length>=1100)){let H=.2;for(;u.length>800;)u=uc(u,H),H*=1.6}if(Jt("course-clock").textContent=Ch(l),!(pc(X,m.points[h])>1.15)){if(h<m.points.length-1){h++,e.navigate(m.points[h]),w();return}l-u.at(-1).t<.16&&u.length>1&&u.pop(),u.push({x:X.x,z:X.z,a:X.a,t:l}),g=m.samples.length?l-m.samples.at(-1).t:null,m.samples=dc(fc({...m,samples:u})).samples,m.model=e.model(),A(),x=!0,S(),e.park(),L()}}}Jt("course-enter").onclick=()=>L(),Jt("course-close").onclick=()=>i.close(),Jt("course-start").onclick=U,Jt("course-abort").onclick=()=>{A(),e.park(),Z("\u672C\u6B21\u8BA1\u65F6\u5DF2\u7ED3\u675F\uFF0C\u8DEF\u7EBF\u4ECD\u4FDD\u5B58\u5728\u56FE\u4E0A\u3002")};function Z(F){Jt("course-message").textContent=F,w()}return Jt("course-menu").onclick=()=>L(),Jt("course-new").onclick=()=>{m=T(e.terrain()),y=e.preview(m.terrain),N(),Z("\u70B9\u51FB\u5730\u56FE\u653E\u4E0B\u65B0\u8DEF\u7EBF\u7684\u8D77\u70B9\u3002")},Jt("course-undo").onclick=()=>{m.points.pop(),N(),Z("\u5DF2\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002")},Jt("course-share").onclick=async()=>{let F=new URL(location.href);F.hash="course="+fc(m);let X=Jt("course-url");X.value=F.href,X.hidden=!1,X.select();try{await navigator.clipboard.writeText(F.href),Jt("course-message").textContent="\u6311\u6218\u94FE\u63A5\u5DF2\u590D\u5236\u3002"}catch{Jt("course-message").textContent="\u5DF2\u9009\u4E2D\u6311\u6218\u94FE\u63A5\uFF0C\u53EF\u76F4\u63A5\u590D\u5236\u3002"}},i.addEventListener("close",e.invalidate),{open:L,stop:A,tick:Q,get modal(){return i.open},get active(){return p},get goal(){return p?m.points[h]:null},get ghost(){return _},get ghostRoot(){return a}}}var bo=[{x:-8,z:0,name:"\u949F\u697C\u7ACB\u9762",action:"\u62CD\u6444\u949F\u697C",hint:"\u5728\u949F\u697C\u524D\u7684\u8857\u53E3\u505C\u8F66\uFF0C\u6536\u5F55\u4E00\u5F20\u7ACB\u9762\u7167\u3002"},{x:6,z:0,mapX:0,name:"\u77F3\u677F\u5DF7\u51F8\u53F0",action:"\u91C7\u96C6\u8F6E\u8FF9",hint:"\u6CBF\u8857\u5411\u4E1C\u9A76\u8FC7\u6D45\u8272\u77F3\u677F\uFF0C\u8BA9\u4E00\u4FA7\u5C65\u5E26\u538B\u4E0A\u51F8\u53F0\u3002"},{x:8,z:15.5,name:"\u55B7\u6CC9\u5E7F\u573A",action:"\u5F00\u59CB\u73AF\u89C6",hint:"\u5728\u5E7F\u573A\u5357\u4FA7\u505C\u4E0B\uFF0C\u4F9D\u6B21\u91C7\u96C6\u4E09\u4E2A\u65B9\u5411\u7684\u666F\u89C2\u3002"}],So={x:-26,z:0,a:0},Mo={x:-6,z:0},Ph="fieldworks.survey.active.v1",Nd="fieldworks.survey.sheet.v1",zd=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0");function Fd(n,t){try{let e=JSON.parse(window[t].getItem(n));if(!e||!Number.isInteger(e.step)||e.step<0||e.step>3||!Array.isArray(e.trace)||!e.trace.length||!e.last||!Array.isArray(e.photos)||!Array.isArray(e.models)||!e.models.every(i=>typeof i=="string")||!Number.isFinite(e.distance)||!Number.isFinite(e.elapsed)||![e.last.x,e.last.z,e.last.a].every(Number.isFinite)||e.photos.some(i=>typeof i?.src!="string"||!i.src.startsWith("data:image/jpeg;base64,")))return null;if(e.clip){let i={atlas:6,ft:9,sherman:6,type59:5,abrams:7}[e.clip.id];if(!i||![0,1].includes(e.clip.side)||!Array.isArray(e.clip.frames)||e.clip.frames.length<2||e.clip.frames.length>400||e.clip.frames.some(s=>![s.t,s.pitch,s.roll,s.x,s.z,s.a,s.base,s.speed].every(Number.isFinite)||s.travel?.length!==2||s.offsets?.length!==2||s.offsets.some(r=>r.length!==i)))return null}return e}catch{return null}}function Ih(n,t,e){try{t?window[e].setItem(n,JSON.stringify(t)):window[e].removeItem(n)}catch{}}var L1=[[-15,-15,14,12],[-4,-2.7,9,5.4],[3,3,10,10]];function Lh(n,t,e,i){L1.forEach(([s,r,o,a],c)=>{if(c<i)return;let h=t(s),l=e(r),u=t(s+o)-h,d=e(r+a)-l;n.save(),n.beginPath(),n.rect(h,l,u,d),n.clip(),n.fillStyle="#dedac7",n.fill(),n.strokeStyle="#b3b49f",n.lineWidth=.9,n.beginPath();for(let f=-d;f<u;f+=7)n.moveTo(h+f,l+d),n.lineTo(h+f+d,l);n.stroke(),n.restore()})}function Od(n,t){let e=n.getContext("2d"),i=n.width,s=n.height,r=Math.min((i-60)/64,(s-38)/37),o=h=>i/2+(h+2)*r,a=h=>s/2+(h-1)*r,c=(h,l,u,d,f)=>{e.fillStyle=f,e.fillRect(o(h),a(l),u*r,d*r)};e.fillStyle="#e5e3d2",e.fillRect(0,0,i,s),e.save();for(let h=-48;h<=48;h+=16)c(h-2.8,-48,5.6,96,"#f6f3e8"),c(-48,h-2.8,96,5.6,"#f6f3e8");for(let h=-40;h<=40;h+=16)for(let l=-40;l<=40;l+=16){if(h===8&&l===8){c(3.1,3.1,9.8,9.8,"#bcc9ad"),e.fillStyle="#829b88",e.beginPath(),e.arc(o(8),a(8),r*1.6,0,Math.PI*2),e.fill();continue}c(h-3.1,l-2.9,6.2,5.8,"#a9b4a0"),e.strokeStyle="#82917f",e.lineWidth=.8,e.strokeRect(o(h-3.1),a(l-2.9),6.2*r,5.8*r),c(h-2.5,l-2.1,1.6,.8,"#92a08d")}e.lineWidth=1;for(let h=-32;h<=32;h+=16)for(let l=-32;l<=32;l+=16){for(let u of[5.2,8.6])c(h+u,l-.07,1.7,.14,"#c8b58b"),c(h-.07,l+u,.14,1.7,"#c8b58b");for(let u=0;u<5;u++)c(h+3.2,l-2.1+u*.85,.66,.29,"#d1cdb9"),c(h-2.1+u*.85,l+3.2,.29,.66,"#d1cdb9");for(let u of[0,1]){let d=h+4.35,f=l+5.4+u*2.1;e.fillStyle="#91a38c",e.beginPath(),e.arc(o(d),a(f),r*.48,0,Math.PI*2),e.fill()}}e.strokeStyle="#80917a2e",e.beginPath();for(let h=-32;h<36;h+=4)for(let l=-24;l<24;l+=4){let u=o(h),d=a(l);e.moveTo(u-1.8,d),e.lineTo(u+1.8,d),e.moveTo(u,d-1.8),e.lineTo(u,d+1.8)}e.stroke(),Lh(e,o,a,t?.step??0),e.setLineDash([4,6]),e.lineWidth=2,e.strokeStyle="#8d9686",e.beginPath(),e.moveTo(o(So.x),a(0));for(let h of bo)e.lineTo(o(h.mapX??h.x),a(h.z));e.stroke(),e.setLineDash([]),t?.trace.length&&(e.strokeStyle="#b75d34",e.lineWidth=3.5,e.lineJoin="round",e.beginPath(),t.trace.forEach(([h,l],u)=>u?e.lineTo(o(h),a(l)):e.moveTo(o(h),a(l))),e.stroke());for(let[h,l]of bo.entries()){let u=h<(t?.step??0),d=o(l.mapX??l.x),f=a(l.z);e.fillStyle=u?"#385e4e":"#f8f4e6",e.strokeStyle=u?"#385e4e":"#a86840",e.lineWidth=2,e.beginPath(),e.arc(d,f,11,0,Math.PI*2),e.fill(),e.stroke(),e.font="bold 12px monospace",e.textAlign="center",e.fillStyle=u?"#fff8e5":"#865233",e.fillText(String(h+1),d,f+4)}e.textAlign="left",e.font="bold 13px sans-serif",e.fillStyle="#394e41",e.fillText("\u949F\u697C",o(-12),a(-4)),e.fillText("\u77F3\u677F\u5DF7",o(-3),a(-4)),e.fillText("\u55B7\u6CC9\u5E7F\u573A",o(6),a(5)),e.fillStyle="#566858",e.font="12px monospace",e.fillText("N \u2191",i-35,19),e.fillRect(14,s-21,8*r,2),e.fillText("8 m",14,s-6),e.restore()}function U1(n){return{step:0,last:{...So},trace:[[So.x,So.z]],distance:0,elapsed:0,models:[n],photos:[],clip:null,date:new Date().toLocaleDateString("zh-CN")}}function Bd({navigate:n,place:t,modelName:e,driveMode:i,inCity:s,photograph:r,replay:o,freeDrive:a,park:c,onDialog:h}){let l=$=>document.getElementById($),u=l("field-book"),d=l("field-camera"),f=Fd(Ph,"sessionStorage")||Fd(Nd,"localStorage"),p=!1,x=!1,g=!1,m=!1,y=0,_=[],v=null,b=!1,S=()=>!!f&&f.step<3,T=()=>bo[f?.step]||bo[0];function C(){S()&&Ih(Ph,f,"sessionStorage")}function M(){let $=f?.step??0,z=S(),Y=z&&p;l("field-progress").textContent=f?$===3?"\u5DF2\u5F52\u6863":$+" / 3 \u5DF2\u6D4B":"\u4E09\u7AD9",l("field-hud").hidden=!Y,l("field-hud-title").textContent=$+1+" / 3 \xB7 "+T().name,l("field-hud-action").textContent=x?T().action:"\u6D4B\u7ED8\u624B\u518C",l("field-hud-replay").hidden=!Y||!f?.clip,l("field-start-drive").hidden=!!f&&$!==3,l("field-book-title").textContent=$===3?"\u65E7\u57CE\u6D4B\u7ED8\u56FE":"\u65E7\u57CE\u6D4B\u7ED8\u7EBF",l("field-book-status").textContent=$===3?"\u4E09\u7AD9\u5DF2\u5F52\u6863":z?"\u5DF2\u91C7\u96C6 "+$+" / 3 \u7AD9":"\u5F85\u9886\u53D6",l("field-primary").textContent=f?$===3?"\u4FDD\u5B58\u6D4B\u7ED8\u56FE":p?x?T().action:"\u5BFC\u822A\u81F3\u6D4B\u70B9":"\u8FD4\u56DE\u65E7\u57CE":"\u9886\u53D6\u5E76\u51FA\u53D1",l("field-suspend").hidden=!Y,l("field-restart").hidden=$!==3,l("field-book-replay").hidden=!f?.clip,l("field-metrics").textContent=f?f.models.join(" / ")+" \xB7 "+f.distance.toFixed(1)+" m \xB7 "+zd(f.elapsed):"\u949F\u697C\u7559\u5F71 \u2192 \u5355\u4FA7\u5C65\u5E26\u91C7\u6837 \u2192 \u5E7F\u573A\u73AF\u89C6";for(let[O,J]of[...l("field-stops").children].entries())J.dataset.status=O<$?"done":O===$?"next":"later",J.querySelector("small").textContent=O<$?"\u5DF2\u91C7\u96C6":O===$?"\u5F53\u524D\u6D4B\u70B9":"\u5F85\u6D4B";u.open&&w()}function w(){Od(l("field-map"),f);let $=l("field-album");$.replaceChildren();for(let z of f?.photos??[]){let Y=document.createElement("figure"),O=document.createElement("img"),J=document.createElement("figcaption");O.src=z.src,O.alt=J.textContent=z.label,Y.append(O,J),$.append(Y)}}function L(){u.showModal(),M(),h()}function N(){f=U1(e()),f.driver=document.querySelector('[name="field-drive"]:checked').value,p=!1,x=!1,m=!1,y=0,u.close(),t(So),p=!0,n(T(),f.driver),C(),M()}function W(){u.close();let $=!p;$&&(t(f.last),p=!0),m=f.step===1&&f.last.x>-4.5,n(m?Mo:T(),$&&f.driver||"auto"),M()}let A=["\u5E7F\u573A\u6B63\u9762","\u4E1C\u8857\u8857\u666F","\u897F\u8857\u8857\u666F"];function U(){let $=f.step===2,z=_.length;v=r($?z:-1),l("field-photo").src=v,l("field-photo").alt=$?A[z]:"\u949F\u697C\u7ACB\u9762",l("field-photo-title").textContent=$?A[z]:"\u949F\u697C\u7ACB\u9762",l("field-photo-count").textContent=$?z+1+" / 3 \u4E2A\u65B9\u5411":"\u7ACB\u9762\u91C7\u96C6",l("field-shutter").textContent=$?"\u8BB0\u5F55\u6B64\u65B9\u5411":"\u6309\u4E0B\u5FEB\u95E8"}function k(){!S()||!x||!p||f.step===1||(b=u.open,u.open&&u.close(),_=[],d.showModal(),U(),h())}function Q(){f.step++,x=!1,m=!1,g=!1,f.step===3?(Ih(Nd,f,"localStorage"),Ih(Ph,null,"sessionStorage"),p=!1,L()):(n(T()),C()),M()}l("field-shutter").onclick=()=>{if(_.push({label:f.step===0?"\u949F\u697C\u7ACB\u9762":A[_.length],src:v}),f.step===2&&_.length<3){U();return}f.photos.push(..._),b=!1,d.close(),Q()},l("field-camera-close").onclick=()=>d.close(),d.addEventListener("close",()=>{b&&!u.open&&(b=!1,L()),h()}),l("field-book-close").onclick=()=>u.close(),u.addEventListener("close",h),l("field-enter").onclick=L,l("field-hud-action").onclick=()=>x?k():L();function Z(){f?.clip&&(u.open&&u.close(),o(f.clip))}l("field-book-replay").onclick=l("field-hud-replay").onclick=Z,l("field-suspend").onclick=()=>{H(),u.close(),a()},l("field-restart").onclick=N,l("field-primary").onclick=()=>{f?f.step===3?F():p&&x?k():W():N()};async function F(){let $=l("field-primary");$.disabled=!0;try{let z=document.createElement("canvas");z.width=1e3,z.height=815;let Y=z.getContext("2d");Y.fillStyle="#f3f0e3",Y.fillRect(0,0,1e3,815),Y.fillStyle="#a3512e",Y.font="bold 17px monospace",Y.fillText("FIELDWORKS / CITY SURVEY",38,43),Y.fillStyle="#314b3b",Y.font="bold 38px sans-serif",Y.fillText("\u65E7\u57CE\u6D4B\u7ED8\u56FE",36,96),Y.font="18px sans-serif",Y.fillText(f.models.join(" / ")+"     "+f.distance.toFixed(1)+" m     "+zd(f.elapsed)+"     "+f.date,38,132);let O=document.createElement("canvas");O.width=924,O.height=396,Od(O,f),Y.drawImage(O,38,156);let J=await Promise.all(f.photos.map(async ot=>{let B=new Image;return B.src=ot.src,await B.decode(),B}));for(let[ot,B]of J.entries()){let D=38+ot*233;Y.drawImage(B,D,578,223,133),Y.fillText(f.photos[ot].label,D,743)}Y.font="15px sans-serif",Y.fillText("\u949F\u697C\u7ACB\u9762   \u2713      \u77F3\u677F\u5DF7\u51F8\u53F0   \u2713      \u55B7\u6CC9\u5E7F\u573A   \u2713",38,788);let K=document.createElement("a");K.href=z.toDataURL("image/png"),K.download="\u65E7\u57CE\u6D4B\u7ED8\u56FE.png",K.click()}finally{$.disabled=!1}}function X($,z,Y){if(!S()||!p||!s()||!$)return;f.driver=i();let O=f.last;f.distance+=Math.hypot(z.x-O.x,z.z-O.z),f.elapsed+=$,f.last={x:z.x,z:z.z,a:z.a};let J=f.trace.at(-1);Math.hypot(z.x-J[0],z.z-J[1])>.38&&f.trace.push([z.x,z.z]),f.trace.length>2400&&(f.trace=f.trace.filter((B,D)=>!(D%2)||D===f.trace.length-1));let K=e();if(f.models.includes(K)||f.models.push(K),Y&&f.step===1){f.clip=Y,Q();return}f.step===1&&f.driver==="auto"&&(m&&Math.hypot(z.x-Mo.x,z.z-Mo.z)<.8?(m=!1,n(T())):!m&&Math.hypot(z.x-T().x,z.z-T().z)<.7&&(m=!0,n(Mo)));let ot=f.step!==1&&Math.hypot(z.x-T().x,z.z-T().z)<2.2;ot||(g=!1),ot&&!g&&f.driver==="auto"&&Math.hypot(z.x-T().x,z.z-T().z)<.7&&Math.abs(z.speed)<.55&&(g=!0,c(),C()),ot!==x&&(x=ot,M()),f.elapsed-y>5&&(y=f.elapsed,C())}function H(){S()&&p&&(p=!1,x=!1,g=!1,C(),M())}return window.addEventListener("pagehide",C),M(),{showBook:L,update:X,leave:H,goal:()=>m?Mo:T(),get running(){return S()&&p},get dialogOpen(){return u.open||d.open},get record(){return f?.clip},get step(){return f?.step},get trace(){return f?.trace},get stops(){return bo}}}var D1={atlas:["\u5168\u666F\u89C2\u6D4B\u4EEA","\u72EC\u7ACB\u60AC\u6302","\u524D\u7167\u706F","\u8F66\u9876\u8231\u76D6"],ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E","\u89C2\u5BDF\u7A97","\u9876\u76D6"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u8D1F\u91CD\u8F6E","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"]};function wo(n,t){let e=D1[t],i=n.tracks[0],s=n.root.userData.plateProfile.at(-1),r=(c,h,l,u,d)=>({num:c,title:h,body:l,node:u,p:new P(...d)}),o={ft:[0,1.02,0],atlas:[-.38,1.08,-.29],sherman:[-.27,1.14,.2],type59:[-.29,.95,-.43],abrams:[-.28,1.06,.43]}[t],a={atlas:[2.2,1.73,-.9],ft:[1.32,1.44,0],sherman:[2.3,1.42,-.83],type59:[2.1,1.51,-.82],abrams:[2.68,1.42,-1.12]}[t];return[r("01",e[0],t==="atlas"?"\u8F66\u9876\u7684\u5C0F\u7A97\u7528\u4E86\u84DD\u7EFF\u8272\u73BB\u7483\uFF0C\u8F6C\u52A8\u6A21\u578B\u53EF\u4EE5\u770B\u5230\u5916\u5708\u652F\u67B6\u3002":"\u4ECE\u4FA7\u89C6\u8F6C\u5230\u4FEF\u89C6\uFF0C\u53EF\u4EE5\u6CBF\u7740\u70AE\u5854\u9876\u9762\u8FA8\u8BA4\u8FD9\u8F86\u8F66\u7279\u6709\u7684\u8F6E\u5ED3\u3002",n.turret,n.anchors[0].p.toArray()),r("02",e[1],t==="abrams"?"\u957F\u6761\u88D9\u677F\u5206\u6210\u6570\u6BB5\uFF0C\u6CBF\u5C65\u5E26\u4E0A\u7F18\u6392\u5217\u3002":"\u5207\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u6E05\u8F6E\u7EC4\u7684\u4F4D\u7F6E\u548C\u8F6E\u7F18\u8F6E\u5ED3\u3002",t==="abrams"?n.root:i.group,t==="abrams"?[.3,1.16,-1.6]:n.anchors[1].p.toArray()),r("03","\u5C65\u5E26\u677F","\u4E00\u7247\u7247\u5C65\u5E26\u677F\u6CBF\u8F6E\u7EC4\u9996\u5C3E\u76F8\u63A5\uFF0C\u5728\u9A7E\u9A76\u65F6\u968F\u8F66\u8F6E\u8F6C\u52A8\u3002",i.group,[-2.55,1.15,-.25]),r("04",e[2],t==="ft"?"\u524D\u8231\u51F8\u8D77\u9762\u677F\u4E0A\u7684\u7A84\u7A97\uFF0C\u662F\u8FA8\u8BA4\u8F66\u5934\u65B9\u5411\u7684\u7EBF\u7D22\u3002":"\u8F66\u5934\u4E24\u4FA7\u7684\u5C0F\u706F\u7531\u706F\u7F69\u4E0E\u652F\u67B6\u7EC4\u6210\u3002",n.root,a),r("05",e[3],"\u9876\u76D6\u5728\u70AE\u5854\u8F6E\u5ED3\u4E0A\u65B9\u7565\u5FAE\u51F8\u8D77\uFF0C\u4FEF\u89C6\u65F6\u6700\u5BB9\u6613\u8FA8\u8BA4\u3002",n.turret,o),r("06","\u540E\u90E8\u683C\u6805","\u6210\u6392\u7684\u683C\u6805\u5728\u8F66\u8EAB\u540E\u90E8\u5F62\u6210\u4E00\u5757\u5E26\u6761\u7EB9\u7684\u76D6\u677F\u3002",n.root,[{ft:-1.1,atlas:-1.9,sherman:-1.54,type59:-1.87,abrams:-2.15}[t],s[0][1]+.05,0]),r("07","\u70AE\u7BA1\u5916\u7B52","\u89C2\u5BDF\u5916\u7B52\u7684\u957F\u77ED\u3001\u8F6E\u5ED3\u4E0E\u8272\u5E26\uFF0C\u53EF\u4EE5\u6BD4\u8F83\u4E0D\u540C\u8F66\u578B\u7684\u5916\u89C2\u3002",n.slide,[n.mouth.position.x*.73,0,0])]}var Rt=(n,t,e)=>new P(n,t,e),Uh=(n,t={})=>new Pe({color:n,roughness:.79,...t}),Ge=5466214,To=14210751,Ss=3426116,N1=5540483,xn=12875848;function jt(n,t,e,i,s,r,o,a){let c=new It(new We(s,r,o),new Se({color:a}));return c.position.set(t,e,i),n.add(c),c}function kd(n,t,e,i,s,r,o,a){let c=new It(new wr(s,r,o,2,Math.min(s,r,o)*.29),new Se({color:a}));return c.position.set(t,e,i),n.add(c),c}function Hn(n,t,e,i,s,r,o,a="z",c=16){let h=new It(new an(s,s,r,c),new Se({color:o}));return a==="z"&&(h.rotation.x=Math.PI/2),a==="x"&&(h.rotation.z=Math.PI/2),h.position.set(t,e,i),n.add(h),h}function _n(n,t,e,i,s){let r=e.clone().sub(t),o=Hn(n,0,0,0,i,r.length(),s,"y",8);return o.position.copy(t).lerp(e,.5),o.quaternion.setFromUnitVectors(Rt(0,1,0),r.normalize()),o}function Gd(n){let t=[],e=[];for(let s of[...n.children]){s.updateMatrix();let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrix),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)s.material.color.toArray(o,a);r.setAttribute("color",new de(o,3)),e.push(r),t.push(s.material),s.geometry.dispose(),n.remove(s)}let i=new It(vs(e),Uh(16777215,{vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.add(i),i}function z1(n){let t=new At,e=.46,i=n.root.userData.plateProfile,s=i.at(-1),r=s.map(h=>h[0]),o=Math.max(...s.map(h=>h[2]));t.scale.set((Math.max(...r)-Math.min(...r))/4.85,(n.turretY-e)/1.22,o/1.06),t.position.set((Math.max(...r)+Math.min(...r))/2,e,0);let a=[];function c(h,l,u,d,f,p,x){let g=new At;g.position.copy(d),t.add(g),x(g);let m=Gd(g);a.push({num:h,title:l,body:u,node:g,p:f,origin:d,travel:p,mesh:m})}return c("08","\u9A7E\u9A76\u5EA7\u6905","\u76AE\u9762\u9760\u80CC\u548C\u5750\u57AB\u4E4B\u95F4\u7559\u7740\u4E00\u9053\u6298\u7F1D\u3002\u4FA7\u9762\u80FD\u770B\u5230\u5EA7\u6905\u4E0B\u65B9\u7684\u4E24\u6761\u6ED1\u8F68\u3002",Rt(.65,.08,.22),Rt(-.13,.52,.23),Rt(.35,.58,1.06),h=>{for(let u of[-.22,.22])jt(h,0,.04,u,.68,.07,.065,Ge),jt(h,-.03,.15,u,.41,.21,.055,To);kd(h,0,.29,0,.61,.14,.58,9392956);let l=kd(h,-.28,.57,0,.12,.56,.58,10444866);l.rotation.z=.13;for(let u of[-.18,0,.18])jt(h,.03,.367,u,.45,.015,.013,13142882),_n(h,Rt(-.18,.39,u),Rt(-.246,.77,u),.009,12683366);for(let u of[-.33,.33])_n(h,Rt(-.12,.19,u),Rt(-.12,.48,u),.027,Ge),jt(h,-.05,.5,u,.28,.055,.07,Ss)}),c("09","\u4EEA\u8868\u53F0","\u6D45\u8272\u8868\u76D8\u914D\u6709\u72EC\u7ACB\u6307\u9488\u3002\u65CB\u8F6C\u5230\u5EA7\u6905\u4E00\u4FA7\uFF0C\u53EF\u4EE5\u770B\u5230\u4EEA\u8868\u9762\u677F\u671D\u5411\u9A7E\u9A76\u4F4D\u3002",Rt(1.48,.12,.16),Rt(0,.7,.1),Rt(.94,.46,.24),h=>{for(let u of[-.34,.34])_n(h,Rt(.24,.03,u),Rt(-.03,.66,u),.045,Ge);let l=new At;l.position.set(0,.64,0),l.rotation.z=-.45,jt(l,0,0,0,.12,.36,.9,Ge);for(let[u,d]of[[-.28,.078],[-.065,.116],[.2,.087]]){Hn(l,-.072,.025,u,d,.035,Ss,"x",24),Hn(l,-.096,.025,u,d*.83,.025,15196872,"x",24);for(let f=0;f<9;f++){let p=(-.8+f*.2)*Math.PI,x=.025+Math.cos(p)*d*.65,g=u+Math.sin(p)*d*.65,m=jt(l,-.112,x,g,.007,d*.22,.01,f===8?xn:Ss);m.rotation.x=p}Hn(l,-.118,.025,u,.012,.014,Ss,"x",10),_n(l,Rt(-.115,.025,u),Rt(-.115,.025+d*.51,u+d*.36),.009,xn)}for(let u of[-.25,-.09,.07,.23])Hn(l,-.085,-.115,u,.025,.035,xn,"x",8);l.updateMatrix();for(let u of[...l.children])u.applyMatrix4(l.matrix),h.add(u)}),c("10","\u52A8\u529B\u6A21\u5757","\u9752\u7EFF\u8272\u5916\u7F69\u628A\u52A8\u529B\u5355\u5143\u6807\u6210\u4E00\u4E2A\u6574\u4F53\uFF0C\u9876\u9762\u80FD\u770B\u5230\u4E24\u6392\u6563\u70ED\u7B4B\u548C\u63D0\u73AF\u3002",Rt(-1.23,.13,.13),Rt(0,.62,.2),Rt(-.88,.54,.43),h=>{jt(h,0,.09,0,1.04,.17,.74,Ss),jt(h,0,.31,0,.99,.4,.7,N1);for(let l of[-.21,.21]){jt(h,0,.55,l,1.05,.15,.27,3701621);for(let u=0;u<9;u++)jt(h,-.43+u*.106,.65,l,.042,.083,.32,10006946)}for(let l of[-.42,.39]){for(let u of[-.2,.2])Hn(h,l,.721,u,.035,.027,12828326,"y",8);_n(h,Rt(l,.65,-.07),Rt(l,.79,-.07),.022,xn),_n(h,Rt(l,.79,-.07),Rt(l,.79,.07),.022,xn),_n(h,Rt(l,.79,.07),Rt(l,.65,.07),.022,xn)}Hn(h,.08,.34,.39,.16,.11,Ge),Hn(h,.08,.34,.46,.1,.05,xn)}),c("11","\u51B7\u5374\u98CE\u6247","\u53F6\u7247\u3001\u5916\u5708\u548C\u8F90\u6761\u5206\u6210\u4E09\u5C42\u3002\u8F6C\u5230\u8F66\u4FA7\uFF0C\u53EF\u4EE5\u900F\u8FC7\u62A4\u5708\u770B\u5230\u6247\u53F6\u3002",Rt(-1.84,.15,.45),Rt(0,.36,.13),Rt(-1.05,.15,1.25),h=>{jt(h,0,.05,0,.7,.09,.25,Ge);let l=Rt(0,.38,.055),u=new It(new fi(.31,.038,6,36),new Se({color:Ge}));u.position.copy(l),h.add(u);for(let d=0;d<7;d++){let f=d*Math.PI*2/7,p=jt(h,.17*Math.cos(f),.38+.17*Math.sin(f),.06,.245,.082,.065,11172177);p.rotation.z=f+.4}Hn(h,0,.38,.12,.086,.1,To);for(let d=0;d<3;d++){let f=d*Math.PI/3;_n(h,Rt(-.29*Math.cos(f),.38-.29*Math.sin(f),.15),Rt(.29*Math.cos(f),.38+.29*Math.sin(f),.15),.012,Ge)}}),c("12","\u68C0\u4FEE\u5730\u677F","\u6D45\u8272\u5E95\u677F\u628A\u5404\u4E2A\u6A21\u5757\u8FDE\u5728\u4E00\u8D77\u3002\u6A59\u8272\u5207\u8FB9\u6807\u51FA\u6A21\u578B\u6253\u5F00\u7684\u4E00\u4FA7\u3002",Rt(0,0,0),Rt(0,.09,.69),Rt(0,0,0),h=>{jt(h,0,0,0,4.22,.1,1.46,Ge),jt(h,0,.072,0,4.16,.06,1.43,To),jt(h,0,.095,.72,4.18,.055,.046,xn),jt(h,0,.27,-.69,4.15,.41,.055,12239534);for(let l=0;l<15;l++){let u=-1.93+l*.274;jt(h,u,.115,.51,.16,.018,.053,10988185)}for(let l of[-.65,.68]){let u=l>0?.15:.49;jt(h,0,u/2,l,4.28,u,.06,Ge),jt(h,0,u+.025,l,4.28,.045,.074,l>0?xn:To);for(let d of[-1.72,-.82,.18,.96,1.74])jt(h,d,u/2,l+.039,.052,u,.036,10792859);for(let d of[-1,1])_n(h,Rt(d*2.05,.095,l),Rt(d*2.26,.33,l*.8),.045,xn),_n(h,Rt(d*2.26,.33,l*.8),Rt(d*2.1,.59,l*.6),.035,To)}for(let l of[-.58,.1])jt(h,l,.26,-.12,.055,.32,.96,12042410),jt(h,l,.44,-.12,.068,.038,.99,xn);for(let l of[.31,.38]){_n(h,Rt(-1.87,l,-.57),Rt(.79,l,-.57),.021,9729626);for(let u of[-1.65,-.96,-.08,.65])jt(h,u,l,-.55,.044,.09,.047,Ge)}for(let l of[-1.96,-.59,.17,1.89])jt(h,l,.109,0,.025,.02,1.26,Ge),Hn(h,l,.12,.61,.026,.022,Ss,"y",8)}),c("13","\u8231\u5185\u7167\u660E","\u4E73\u767D\u8272\u706F\u7F69\u7531\u4E24\u4E2A\u5C0F\u652F\u67B6\u6258\u8D77\uFF0C\u80CC\u540E\u80FD\u770B\u5230\u6CBF\u58C1\u5EF6\u4F38\u7684\u7EBF\u675F\u3002",Rt(-.05,.16,-.51),Rt(.02,.75,0),Rt(-.03,.76,-.32),h=>{for(let l of[-.31,.31])jt(h,l,.4,0,.05,.8,.058,Ge);jt(h,0,.75,0,.87,.13,.15,Ss),jt(h,0,.74,.092,.73,.078,.051,16770215);for(let l of[-.27,.27])jt(h,l,.75,.1,.025,.12,.06,xn);_n(h,Rt(-.31,.61,.015),Rt(-.31,.31,.015),.019,xn),_n(h,Rt(-.31,.31,.015),Rt(-.67,.31,.015),.019,xn)}),c("14","\u968F\u8F66\u5DE5\u5177\u7BB1","\u5E26\u6263\u56FA\u5B9A\u7740\u7BB1\u76D6\uFF0C\u9876\u9762\u7559\u6709\u6298\u53E0\u63D0\u624B\u3002\u5C55\u5F00\u5206\u89E3\u56FE\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7BB1\u5B50\u4E0E\u5E95\u677F\u4E4B\u95F4\u7684\u95F4\u9694\u3002",Rt(-.29,.12,.32),Rt(0,.28,.2),Rt(.05,.47,1.48),h=>{jt(h,0,.15,0,.49,.29,.34,10717523),jt(h,0,.32,0,.52,.065,.37,12691057);for(let l of[-.16,.16])jt(h,l,.24,.19,.045,.13,.034,Ge);for(let l of[-.09,.09])jt(h,l,.38,0,.03,.07,.035,Ge);jt(h,0,.41,0,.2,.03,.035,Ge)}),{base:t,list:a}}function Vd(n,t){let e=new At,i=[],s=[],r=[],o=[],a=new Xt,c=new P,h=new P,l=new Nt,u=new ne,d=new P,f=new P;function p(y,_){y.updateMatrix();let v=new ne().multiplyMatrices(_,y.matrix);if(y.isMesh&&(!y.material.map||y.material.vertexColors)){let{position:b,normal:S,color:T}=y.geometry.attributes,C=y.geometry.index;a.getNormalMatrix(v);for(let M=0,w=C?C.count:b.count;M<w;M+=3){let L=[];for(let A=0;A<3;A++){let U=C?C.getX(M+A):M+A;c.fromBufferAttribute(b,U).applyMatrix4(v),h.fromBufferAttribute(S,U).applyNormalMatrix(a),T?l.fromBufferAttribute(T,U):l.copy(y.material.color),L.push([...c.toArray(),...h.toArray(),...l.toArray()])}let N=[],W=[];for(let A=0;A<3;A++){let U=L[A],k=L[(A+1)%3],Q=U[2]<=t,Z=k[2]<=t;if(Q&&N.push(U),Q!==Z){let F=(t-U[2])/(k[2]-U[2]),X=U.map((H,$)=>H+(k[$]-H)*F);N.push(X),W.push(X)}}for(let A=1;A+1<N.length;A++)for(let U of[N[0],N[A],N[A+1]])i.push(...U.slice(0,3)),s.push(...U.slice(3,6)),r.push(...U.slice(6,9));if(W.length===2){let A=Rt(...W[0].slice(0,3)),U=Rt(...W[1].slice(0,3));d.fromArray(W[0],3),f.set(d.x,d.y,0).normalize().multiplyScalar(-.038),A.z=U.z=t+.002;let k=A.clone().add(f),Q=U.clone().add(f);for(let Z of[A,U,Q,A,Q,k])o.push(...Z.toArray())}}}if(!y.isLine)for(let b of y.children)p(b,v)}for(let y of n.children)p(y,u);let x=new ie;x.setAttribute("position",new Ot(i,3)),x.setAttribute("normal",new Ot(s,3)),x.setAttribute("color",new Ot(r,3));let g=new It(x,Uh(16777215,{vertexColors:!0,side:fe}));g.castShadow=g.receiveShadow=!0,e.add(g);let m=new ie;return m.setAttribute("position",new Ot(o,3)),m.computeVertexNormals(),e.add(new It(m,Uh(14122565,{side:fe}))),e}function Hd(n,t){let e=new At,i=new At,s=new At,r=new At,o=new At;e.add(i,s),i.add(r),s.add(o);let a=n.tracks.map(A=>{let U=A.group.clone();return U.position.set(0,0,A.side*A.offset),e.add(U),U});for(let A of n.root.children)A!==n.turret&&!n.tracks.some(U=>U.group===A)&&r.add(A.clone());for(let A of n.turret.children)A!==n.boom&&o.add(A.clone());let c=n.boom.clone();c.rotation.set(0,0,.035),c.children[n.boom.children.indexOf(n.slide)].position.x=0,s.add(c);let h=Vd(r,-.22*n.tracks[0].offset),l=Vd(o,-.12*n.tracks[0].offset);i.add(h),s.add(l);let u=z1(n);e.add(u.base);let d=a.map((A,U)=>n.tracks[U].bindCopy(A)),f=wo(n,t).map(A=>{let U=A.node===n.turret?s:A.node===n.slide?c:A.node===n.tracks[0].group?a[1]:i,k=A.p.clone();return U===a[1]&&(k.z=-k.z),{...A,node:U,p:k}}),p=new At,x=n.turret.userData.plateProfile[0],g=Math.max(...x.map(A=>A[2]));p.scale.setScalar(Math.min(1,g/.83)),s.add(p),jt(p,-.12,.16,.03,.83,.09,.46,Ge),Hn(p,-.32,.31,.09,.093,.25,Ge,"y"),Hn(p,-.32,.47,.09,.2,.08,10775625,"y",24),jt(p,-.5,.59,.09,.059,.22,.34,10250315),jt(p,.15,.44,-.055,.075,.47,.07,Ge);let m=jt(p,.16,.67,0,.36,.042,.45,11112813);m.rotation.z=.13,jt(p,.15,.699,.04,.25,.011,.31,15261631).rotation.z=.13;for(let A=0;A<4;A++)jt(p,.11+A*.035,.71+A*.004,.04,.008,.013,.22,9671810);for(let A of[-.56,.32])_n(p,Rt(A,.15,-.16),Rt(A,.78,-.16),.025,Ge);_n(p,Rt(-.56,.78,-.16),Rt(.32,.78,-.16),.03,xn);let y=Gd(p),_={num:"15",title:"\u89C2\u5BDF\u53F0",body:"\u4E0A\u5C42\u7684\u5C0F\u5750\u57AB\u65C1\u6709\u4E00\u5F20\u8BB0\u5F55\u53F0\u3002\u653E\u5927\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7EB8\u9875\u3001\u538B\u6761\u548C\u6CBF\u53F0\u8FB9\u7ED5\u8FC7\u7684\u6276\u624B\u3002",node:p,p:Rt(.15,.7,.04),mesh:y},v=[...u.list,_],b=[f[0],f[2],f[5],...v.filter(A=>["08","09","10","11","12","14","15"].includes(A.num))],S=new ui(new ie,new _r({color:9731428,dashSize:.1,gapSize:.09,transparent:!0,opacity:.72})),T=new Float32Array((5+u.list.length)*2),C=new Float32Array((5+u.list.length)*6);S.geometry.setAttribute("lineDistance",new de(T,1)),S.geometry.setAttribute("position",new de(C,3)),e.add(S);let M,w;function L(A,U){if(A===M&&U===w)return;M==="motion"&&(e.rotation.set(0,0,0),d.forEach((H,$)=>H(0,n.tracks[$].xs.map(()=>0)))),M=A,w=U;let k=A==="exploded",Q=A==="cut"||A==="motion",Z=k?U:0;r.visible=!Q,h.visible=Q,o.visible=!Q,l.visible=Q,a[1].visible=!Q||A==="motion",u.base.visible=A!=="outside",S.visible=Z>.03,i.position.set(-2.4*Z,1.95*Z,-.72*Z),s.position.set(n.turret.position.x+2.1*Z,n.turretY+3.85*Z,-.2*Z),p.visible=A!=="outside",p.position.set(.08+.44*Z,-.72*Z,.03+1.02*Z),a.forEach((H,$)=>{H.position.z=n.tracks[$].side*(n.tracks[$].offset+1.8*Z),H.position.x=($?.3:-.84)*Z});let F=0,X=(H,$)=>{H.toArray(C,F*3),$.toArray(C,(F+1)*3),T[F]=0,T[F+1]=H.distanceTo($),F+=2};X(Rt(0,.82,0),Rt(i.position.x,.82+i.position.y,i.position.z)),X(Rt(s.position.x,n.turretY,0),s.position),X(Rt(s.position.x,s.position.y,0),p.position.clone().add(s.position)),a.forEach((H,$)=>X(Rt(0,.52,n.tracks[$].side*n.tracks[$].offset),Rt(H.position.x,.52,H.position.z)));for(let H of u.list){H.node.position.copy(H.origin).addScaledVector(H.travel,Z);let $=H.origin.clone().multiply(u.base.scale).add(u.base.position),z=H.node.position.clone().multiply(u.base.scale).add(u.base.position);X($,z)}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.lineDistance.needsUpdate=!0,S.geometry.computeBoundingSphere(),e.updateMatrixWorld(!0)}function N(A){for(let U of v)U.mesh.material.emissive.setHex(U.num===A?5125659:0)}function W(A){e.rotation.set(A.roll,0,A.pitch,"YZX"),d.forEach((U,k)=>U(A.travel[k],A.offsets[k])),e.updateMatrixWorld(!0)}return{root:e,pose:L,highlight:N,playback:W,parts:{outside:f,cut:v,exploded:b}}}function F1(){let n=Ye.rx*2,t=Ye.rz*2,e=new Rn(n,t,24,16);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=[],r=new Nt;for(let c=0;c<i.count;c++){let h=i.getX(c),l=i.getZ(c);i.setY(c,br(h+Ye.x,l+Ye.z)+.009),r.setHex(c%25%5===0?9995628:11837570),s.push(r.r,r.g,r.b)}e.setAttribute("color",new Ot(s,3)),e.computeVertexNormals();let o=new It(e,new Pe({vertexColors:!0,roughness:.92,side:fe}));o.receiveShadow=!0;let a=new At;a.add(o);for(let c of[-1.55,1.55]){let h=new It(new We(.1,.018,t),new Pe({color:11434311}));h.position.x=c,a.add(h)}return a}function Wd(n,t){let e=F1(),i=C=>document.getElementById(C),s=i("motion-time"),r=i("motion-play"),o=i("motion-graph"),a=o.getContext("2d"),c,h,l,u=1,d=0,f=!1,p=.5,x=1,g=[],m,y=C=>C.toFixed(1)+" s";function _(C){c=C,d=0,u=C.side,x=C.frames.at(-1).t,s.max=x,s.value=0,f=!matchMedia("(prefers-reduced-motion: reduce)").matches,i("clip-type").textContent=C===h?"\u5B9E\u8F66\u8BB0\u5F55":"\u51F8\u53F0\u6F14\u793A",i("motion-source").value=C===h?"record":"demo",b(u),v()}function v(){r.textContent=f?"\u6682\u505C":d>=x?"\u91CD\u64AD":"\u64AD\u653E",r.setAttribute("aria-pressed",String(f))}function b(C){u=C,t(C);for(let N of document.querySelectorAll("[data-wheel-side]"))N.setAttribute("aria-pressed",String(+N.dataset.wheelSide===C));i("wheel-readings").replaceChildren(),g=c.frames[0].offsets[u].map((N,W)=>{let A=document.createElement("div"),U=document.createElement("i"),k=document.createElement("small");return k.textContent=String(W+1).padStart(2,"0"),A.append(U,k),i("wheel-readings").append(A),U}),m=document.createElement("canvas"),m.width=o.width,m.height=o.height;let M=m.getContext("2d"),w=o.width,L=o.height;M.fillStyle="#eeeee2",M.fillRect(0,0,w,L),M.strokeStyle="#bdc4af",M.lineWidth=1,M.beginPath();for(let N=0;N<=8;N++)M.moveTo(N*w/8,0),M.lineTo(N*w/8,L);M.moveTo(0,L-5),M.lineTo(w,L-5),M.stroke(),M.beginPath(),c.frames.forEach((N,W)=>{let A=Math.max(...N.offsets[u].map(Math.abs)),U=N.t/x*w,k=L-5-A/.2*(L-10);W?M.lineTo(U,k):M.moveTo(U,k)}),M.strokeStyle="#37685a",M.lineWidth=2,M.stroke(),n()}function S(C,M,w,L,N){h=L?.id===M?L:null,l=yd(C,M,w),i("motion-record-option").disabled=!h,_(N&&h?h:l)}i("motion-source").onchange=C=>_(C.target.value==="record"&&h?h:l);for(let C of document.querySelectorAll("[data-wheel-side]"))C.onclick=()=>b(+C.dataset.wheelSide);r.onclick=()=>{d>=x&&(d=0),f=!f,v(),n()},s.oninput=C=>{d=+C.target.value,f=!1,v(),n()},i("motion-rate").oninput=C=>{p=+C.target.value,i("motion-rate-value").textContent=p+"\xD7",n()};function T(C,M){f&&(d=Math.min(x,d+C*p),d>=x&&(f=!1,v()));let w=vd(c.frames,d);if(M.playback(w),e.visible=Number.isFinite(w.x)&&Number.isFinite(w.z),e.visible){let N=Ye.x-w.x,W=Ye.z-w.z,A=Math.cos(w.a),U=Math.sin(w.a);e.position.set(N*A+W*U,-(w.base||0),W*A-N*U),e.rotation.y=w.a}let L=Math.abs(w.speed)*3.6;i("motion-speed").textContent=L.toFixed(1)+" km/h",i("speed-needle").style.transform="rotate("+(-65+Math.min(1,L/10)*130)+"deg)",s.value=d,i("motion-clock").textContent=y(d)+" / "+y(x),a.drawImage(m,0,0),a.fillStyle="#ad572d",a.fillRect(d/x*(o.width-3),0,3,o.height),w.offsets[u].forEach((N,W)=>{g[W].style.height=3+Math.abs(N)*110+"px",g[W].style.background=N<0?"#63908b":"#b36743"})}return{init:S,draw:T,road:e,get side(){return u},get playing(){return f}}}function mc(n,t){let e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("aria-hidden","true"),n.append(i);let s=new P,r=[];function o(h){for(let{button:l,group:u}of r)l.remove(),u.remove();r=h.map(l=>{let u=document.createElementNS(e,"g"),d=document.createElementNS(e,"path"),f=document.createElementNS(e,"circle"),p=document.createElementNS(e,"circle");p.setAttribute("r","6.5"),p.classList.add("pin-halo"),f.setAttribute("r","2.5"),u.append(d,p,f),i.append(u);let x=document.createElement("button");x.type="button",x.className="part-pin";let g=document.createElement("b"),m=document.createElement("span");return g.textContent=l.num,m.textContent=l.title,x.append(g,m),x.setAttribute("aria-label",l.num+" "+l.title),x.title=l.title,x.onclick=()=>t(l.num),n.append(x),{part:l,group:u,line:d,dot:f,halo:p,button:x}})}function a(h){for(let l of r)l.button.setAttribute("aria-pressed",String(l.part.num===h)),l.group.classList.toggle("picked",l.part.num===h)}function c(h,l,u,d){let f=l<(d?610:640);n.classList.toggle("compact-pins",f);let p=[];for(let m of r){s.copy(m.part.p).applyMatrix4(m.part.node.matrixWorld).project(h),m.x=(s.x+1)*l/2,m.y=(1-s.y)*u/2;let y=Math.abs(s.x)>1||Math.abs(s.y)>1||Math.abs(s.z)>1;m.button.hidden=y,m.group.style.display=y?"none":"",y||p.push(m)}p.sort((m,y)=>m.x-y.x);let x=Math.ceil(p.length/2),g=f?7:15;for(let[m,y]of[p.slice(0,x),p.slice(x)].entries()){y.sort((T,C)=>T.y-C.y);let _=d?24:Math.min(u*.34,136),v=u-(d?22:Math.min(u*.25,83)),b=Math.min(f?34:32,(v-_)/Math.max(1,y.length-1)),S=_-b;for(let T=0;T<y.length;T++){let C=y[T],M=f?29:C.button.offsetWidth,w=se.clamp(C.y,Math.max(_,S+b),v-(y.length-1-T)*b);S=w;let L=m?l-g-M:g,N=d?L:se.clamp(m?Math.max(l*.66,C.x+32):Math.min(l*.26-M,C.x-M-32),g,l-M-g);C.button.style.transform="translate("+Math.round(N)+"px,"+Math.round(w-C.button.offsetHeight/2)+"px)";let W=m?N:N+M,A=W+(m?-1:1)*9;C.line.setAttribute("d","M"+C.x.toFixed(1)+" "+C.y.toFixed(1)+" L"+A.toFixed(1)+" "+w.toFixed(1)+" H"+W.toFixed(1));for(let U of[C.dot,C.halo])U.setAttribute("cx",C.x),U.setAttribute("cy",C.y)}}}return{set:o,select:a,draw:c}}function Xd(n,t,e){let i=B=>document.getElementById(B),s=i("inspection"),r=i("section-stage"),o=i("part-index"),a=new Ki,c=new On(-5,5,4,-4,.1,60);a.add(new ji(16775390,11646381,1.9));let h=new Ii(16774367,2.1);h.position.set(3,9,5),a.add(h);let l=new Ii(15989759,.95);l.position.set(-4,3,5),a.add(l);let u=new It(new Rn(80,80),new Ja({opacity:.11}));u.rotation.x=-Math.PI/2,u.position.y=-.16,u.receiveShadow=!0,a.add(u),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-8,right:8,bottom:-8,top:8}),h.shadow.normalBias=.035;let d=new WeakMap,f=new Map,p=new P,x=new ne,g,m,y="cut",_="08",v=!1,b=1.31,S=.31,T=1,C=.82,M=.82,w=0,L=0,N=[0,0],W=matchMedia("(prefers-reduced-motion: reduce)"),A,U,k,Q,Z=Wd(H,B=>{b=B?1.55:-1.55,S=.18,T=1,H()}),F=new At;a.add(F),F.add(Z.road);let X=mc(i("section-pins"),$);function H(){!w&&s.open&&!document.hidden&&(w=requestAnimationFrame(J))}function $(B){let D=m.parts[y].find(G=>G.num===B);if(!D)return;_=B,m.highlight(B),i("wheel-inspect").hidden=B!=="02"&&B!=="03";let et=v?D:m.parts[y];g!==et&&(X.set(v?[D]:m.parts[y]),g=et),X.select(B),v&&(b=B==="09"?2.42:1.37,S=.31),i("part-focus").textContent=v?"\u8FD4\u56DE\u5168\u8F66":"\u90E8\u4EF6\u7279\u5199",i("part-focus").setAttribute("aria-pressed",String(v));for(let G of o.children)G.setAttribute("aria-pressed",String(G.dataset.num===B));i("part-number").textContent=B,i("part-name").textContent=D.title,i("part-description").textContent=D.body,H()}function z(B,D){y=B,v=!1;let et=y==="motion";Z.road.visible=et,s.classList.toggle("motion-mode",et),i("motion-tools").hidden=!et,i("motion-panel").hidden=!et,i("section-pins").hidden=et;for(let Ut of s.querySelectorAll("[data-section]"))Ut.setAttribute("aria-pressed",String(Ut.dataset.section===y));if(i("spread-row").hidden=y!=="exploded",i("section-key").hidden=y!=="cut",y==="exploded"&&(M=+i("spread").value/100,C=W.matches?M:0),et){Z.init(A,U,k,Q,!0),H();return}let G=m.parts[y];o.replaceChildren();for(let Ut of G){let ft=document.createElement("button"),ht=document.createElement("span");ht.textContent=Ut.num,ft.type="button",ft.dataset.num=Ut.num,ft.append(ht,document.createTextNode(Ut.title)),ft.onclick=()=>$(Ut.num),o.append(ft)}$(G.some(Ut=>Ut.num===D)?D:G[0].num)}function Y(){if(y==="motion"){b=Z.side?1.55:-1.55,S=.18,T=1,H();return}v&&(v=!1,$(_)),b=y==="exploded"?1.84:1.32,S=y==="exploded"?.44:.3,T=1,H()}function O(B,D,et,G="cut",Ut,ft){A=B,U=D,k=et,Q=ft;let ht=d.get(B);ht||(ht=Hd(B,D),d.set(B,ht)),m&&F.remove(m.root),m=ht,F.add(m.root),i("section-vehicle").textContent=et,s.showModal(),r.prepend(n.domElement),N=[0,0],L=0,z(G,Ut),Y(),H()}function J(B){if(w=0,!s.open||document.hidden)return;let D=r.clientWidth,et=r.clientHeight;if(!D||!et)return;if((D!==N[0]||et!==N[1])&&(n.setSize(D,et,!1),N=[D,et]),y==="exploded"){let q=L?Math.min(.09,(B-L)/1e3):.016666666666666666;C=W.matches?M:se.damp(C,M,11,q),Math.abs(C-M)<.002&&(C=M)}m.pose(y,C),y==="motion"&&Z.draw(L?Math.min(.12,(B-L)/1e3):0,m),L=B,c.position.set(20*Math.cos(b)*Math.cos(S),20*Math.sin(S),20*Math.sin(b)*Math.cos(S)),c.lookAt(0,0,0),c.updateMatrixWorld();let G=1/0,Ut=-1/0,ft=1/0,ht=-1/0;m.root.traverseVisible(q=>{if(!q.isMesh)return;let ct=q.isInstancedMesh?q:q.geometry;ct.boundingBox||ct.computeBoundingBox();let{min:rt,max:at}=ct.boundingBox;x.multiplyMatrices(c.matrixWorldInverse,q.matrixWorld);for(let yt of[rt.x,at.x])for(let dt of[rt.y,at.y])for(let Ct of[rt.z,at.z])p.set(yt,dt,Ct).applyMatrix4(x),G=Math.min(G,p.x),Ut=Math.max(Ut,p.x),ft=Math.min(ft,p.y),ht=Math.max(ht,p.y)});let it=D/et,pt=Math.max((Ut-G)/(it*(D>610?1.53:1.63)),(ht-ft)/(y==="exploded"?1.74:1.56))/T,gt=(G+Ut)/2,R=(ft+ht)/2,E=pt;if(y==="motion"&&(p.set(0,.9,0).applyMatrix4(c.matrixWorldInverse),gt=p.x,R=p.y,E=Math.max(1.48,A.tracks[0].group.scale.x*3.6/it)/T),v){let q=m.parts[y].find(ct=>ct.num===_);p.copy(q.p).applyMatrix4(q.node.matrixWorld).applyMatrix4(c.matrixWorldInverse),gt=p.x,R=p.y,E=Math.min(pt,Math.max(.76,1.32/it)/T)}c.left=gt-E*it,c.right=gt+E*it,c.bottom=R-E,c.top=R+E,c.updateProjectionMatrix(),n.isPaper?n.drawModel(c,F):n.render(a,c),y!=="motion"&&X.draw(c,D,et,!0),y==="motion"&&Z.playing&&H(),y==="exploded"&&C!==M&&H()}function K(B){T=se.clamp(T*B,.65,2.4),H()}let ot=()=>{let[B,D]=f.values();return B&&D?Math.hypot(B.x-D.x,B.y-D.y):0};r.addEventListener("pointerdown",B=>{B.target.closest("button")||B.button!==0||(r.setPointerCapture(B.pointerId),f.set(B.pointerId,{x:B.clientX,y:B.clientY}))}),r.addEventListener("pointermove",B=>{let D=f.get(B.pointerId);if(!D)return;let et=ot(),G=B.clientX-D.x,Ut=B.clientY-D.y;if(D.x=B.clientX,D.y=B.clientY,f.size===2){et>0&&K(ot()/et);return}b+=G*.009,S=se.clamp(S+Ut*.008,-.32,1.47),H()}),r.addEventListener("lostpointercapture",B=>f.delete(B.pointerId)),r.addEventListener("wheel",B=>{B.preventDefault(),K(Math.exp(-B.deltaY*.0014))},{passive:!1}),r.addEventListener("keydown",B=>{let D={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(!D[B.key])return;B.preventDefault();let[et,G]=D[B.key];b+=et,S=se.clamp(S+G,-.32,1.47),H()}),i("part-focus").onclick=()=>{v=!v,T=1,$(_),v||Y()},i("wheel-inspect").onclick=()=>{z("motion"),Y()},i("section-home").onclick=Y,i("section-in").onclick=()=>K(1.18),i("section-out").onclick=()=>K(1/1.18);for(let B of s.querySelectorAll("[data-section]"))B.onclick=()=>{y!==B.dataset.section&&(z(B.dataset.section,_),Y())};return i("spread").oninput=B=>{M=+B.target.value/100,i("spread-value").textContent=B.target.value+"%",H()},i("section-close").onclick=()=>s.close(),s.addEventListener("keydown",B=>{B.key.toLowerCase()==="e"&&!B.repeat&&(B.preventDefault(),B.stopPropagation(),y==="exploded"?s.close():(z("exploded",_),Y()))}),s.addEventListener("close",()=>{cancelAnimationFrame(w),w=0,f.clear(),t.prepend(n.domElement),e()}),document.addEventListener("visibilitychange",()=>{s.open&&(L=0,document.hidden?(cancelAnimationFrame(w),w=0):H())}),new ResizeObserver(H).observe(r),{open:O,get active(){return s.open}}}var Dh=new Map;function O1(n){return Dh.has(n)||Dh.set(n,new Pe({color:n,roughness:.82})),Dh.get(n)}function gc(n,t,e,i,s,r){let o=new It(t,O1(e));return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,n.add(o),o}function Mt(n,t,e,i,s,r,o,a){return gc(n,new We(s,r,o),a,t,e,i)}function Ue(n,t,e,i,s,r,o,a,c=16){return gc(n,new an(s,r,o,c),a,t,e,i)}function Nh(n,t,e,i,s){let r=new P(...t),o=new P(...e),a=o.clone().sub(r),c=Ue(n,0,0,0,i,i,a.length(),s,6);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new P(0,1,0),a.normalize()),c}function Sn(n){let t=[];for(let i of[...n.children]){if(!i.isMesh)continue;i.updateMatrix();let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix),s.deleteAttribute("uv");let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new de(r,3)),t.push(s),i.geometry.dispose(),n.remove(i)}if(!t.length)return;let e=new It(vs(t),new Pe({vertexColors:!0,roughness:.86}));e.castShadow=e.receiveShadow=!0,n.add(e),t.forEach(i=>i.dispose())}function B1(n,t){let e=t==="dune"?12626052:t==="basalt"?9805465:12040098,i=5858905;Mt(n,0,-.17,0,3.4,1.12,2.63,9540999),Mt(n,0,1.17,0,3.15,1.76,2.34,e);for(let s=0;s<15;s++)for(let r of[-1,1])Mt(n,-1.5+s*.214,1.15,r*1.186,.032,1.67,.032,10527634);for(let s of[-1.23,1.23])Mt(n,0,1.8,s,3.2,.12,.06,i),Mt(n,0,.54,s,3.23,.15,.055,i);Mt(n,0,2.085,0,3.52,.15,2.68,i);for(let s=0;s<17;s++)Mt(n,-1.64+s*.202,2.18,0,.06,.038,2.57,9542019);for(let s of[-.72,.72])Mt(n,s,1.27,-1.23,.75,.62,.075,i),Mt(n,s,1.28,-1.277,.62,.44,.025,4809316),Mt(n,s,1.28,-1.298,.032,.44,.018,e),Mt(n,s,.93,-1.28,.85,.075,.15,i);Mt(n,1.596,1.1,.11,.07,1.51,.78,i),Mt(n,1.64,1.45,.11,.05,.37,.6,5137763),Mt(n,1.7,.4,.1,.52,.17,.95,10987930),Mt(n,-.75,2.38,.35,.75,.35,.73,e);for(let s=0;s<6;s++)Mt(n,-.99+s*.1,2.57,.35,.032,.026,.6,i);Ue(n,1.24,2.82,.8,.029,.034,1.42,i),Ue(n,1.24,3.55,.8,.057,.057,.1,13992008)}function k1(n){for(let e of[-.64,.64])for(let i of[-.64,.64])Mt(n,e,1.25,i,.1,2.5,.1,7635051),Mt(n,e,.1,i,.32,.2,.32,11184534);for(let e of[-.64,.64])Nh(n,[-.64,.25,e],[.64,2.2,e],.033,7635051),Nh(n,[.64,.25,e],[-.64,2.2,e],.033,7635051);Mt(n,0,2.39,0,1.86,.16,1.84,5858646),Ue(n,0,2.94,0,.7,.72,.99,12696996,24),Ue(n,0,3.49,0,.23,.72,.16,7635051,24),Ue(n,0,2.57,0,.74,.74,.08,7635051,24);for(let e=0;e<9;e++)Mt(n,.87,.24+e*.255,0,.036,.042,.39,7635051);for(let e of[-.22,.22])Mt(n,.87,1.31,e,.05,2.56,.047,7635051)}function qd(n,t,e,i){Mt(n,t,i*.5,e,i,i,i*.82,10852987);for(let s of[-.32,.32])Mt(n,t+s*i,i*.51,e,i*.065,i*1.03,i*.85,6581851)}function V1(n,t,e,i,s){let r=new At;r.position.set(e,n.he(e,i),i),t.add(r),r.rotation.y=Math.atan2(-e,-i),Mt(r,0,.12,0,1.19,.22,.78,7831148);for(let c of[-1,1])Mt(r,c*.32,.88,0,.09,1.5,.12,6056025),Nh(r,[c*.33,.2,-.33],[c*.33,.96,0],.038,7370852);let o=new At;o.position.y=1.37,r.add(o);for(let c of[-1,1])for(let[h,l,u]of[[.68,0,4870983],[.6,.04,14595966],[.47,.061,13137986],[.34,.079,15787196],[.2,.097,12543800],[.085,.115,15851433]]){let d=Ue(o,0,.41,c*l,h,h,.035,u,32);d.rotation.x=Math.PI/2}Sn(o),Sn(r);let a=new P(e,r.position.y+1.78,i);return{x:e,z:i,index:s,center:a,pivot:o,down:0}}function G1(n,t,e,i,s,r){let o=new At;o.position.set(e,n.he(e,i),i),t.add(o);let a=3950662,c=12228714,h=14579775,l=15914397;Mt(o,0,.1,0,2.7,.2,2.3,8485733);for(let p of[-1,1])Mt(o,p*1.16,.21,0,.16,.09,2.12,h),Mt(o,0,.21,p*.99,2.36,.09,.13,l);Sn(o);let u=[];function d(p,x,g,m,y){let _=new At;return o.add(_),_.position.set(p,x,g),u.push({group:_,origin:_.position.clone(),end:new P(...m),spin:new P(...y)}),_}if(r==="wheel"){for(let g of[-1,1]){let m=d(0,.79,g*.52,[.45,.22,g*1.15],[g*.95,.3,1.35]);Mt(m,0,0,0,.22,1.25,.18,c),Sn(m)}let p=d(0,1.73,0,[1.55,.39,.65],[.25,.15,Math.PI*.5]),x=gc(p,new fi(.72,.3,10,24),a,0,0,0);x.rotation.y=Math.PI/2;for(let g of[-1,1])for(let[m,y,_]of[[.06,.56,8951436],[.16,.4,h],[.21,.23,l],[.24,.11,a]])Ue(p,g*m,0,0,y,y,.12,_,20).rotation.z=Math.PI/2;for(let g=0;g<20;g++){let m=g*Math.PI/10;Mt(p,0,Math.cos(m)*.97,Math.sin(m)*.97,.43,.095,.19,g%5?5133648:l).rotation.x=m}Sn(p)}else{let p=d(0,1.23,0,[.25,.46,.35],[.24,.28,.16]);Mt(p,0,0,0,1.85,.67,2.92,9214603),Mt(p,-.95,.04,0,.05,.25,2.7,l);for(let g of[-1,1]){let m=d(.04,.67,g*1.34,[g*.45,.23,g*1.88],[g*1.42,g*.24,.28]);Mt(m,0,0,0,2.12,.59,.31,a);for(let y=-1;y<2;y++)Ue(m,y*.62,.015,g*.16,.23,.23,.11,c,12).rotation.x=Math.PI/2;Sn(m)}let x=d(0,1.99,0,[1.2,.45,-.85],[-.4,1.14,.78]);Mt(x,0,0,0,1.06,.84,1.61,6782065),Mt(x,-.56,.02,0,.055,.72,1.48,h);for(let[g,m,y]of[[-.61,.36,l],[-.66,.24,a],[-.71,.11,h]])Ue(x,g,.02,0,m,m,.05,y,24).rotation.z=Math.PI/2;Mt(x,.61,.16,.24,.65,.16,.18,c),Mt(x,0,.47,0,.62,.11,.8,l),Sn(p),Sn(x)}let f=new Cn().setFromObject(o);return{kind:r,index:s,x:e,z:i,center:f.getCenter(new P),bounds:f,parts:u,broken:!1,age:0,down:0}}function H1(n){let t=new At,e=n.hx??n.r*.78,i=n.hz??n.r*.69;t.position.set(n.x,n.object.position.y,n.z),Mt(t,0,.085,0,e*1.97,.17,i*1.96,7959399);for(let s=0;s<27;s++){let r=(s+1)*2.39996,o=.29+.64*(s*7%13/12),a=Math.cos(r)*e*o,c=Math.sin(r)*i*o,h=.28+e*(s%4+1)*.13,l=.12+s%5*.064,u=.2+i*(s%3+1)*.16;Mt(t,a,l*.55,c,h,l,u,[9927009,11969162,7830128,12888710][s%4]).rotation.set(.13*Math.sin(r),r,.2*Math.cos(r))}for(let s=0;s<4;s++){let r=(s-1.5)*e*.43,o=.38+s%3*.19;Mt(t,r,o/2,-i*.8,e*.43,o,.2,11836540).rotation.z=(s%2-.5)*.13}return Sn(t),t}function W1(n,t,e,i,s,r){let o=[13082239,11843489,13220251,10926512],a=[10246209,5731694,12160082,6913673],c=r%4,h=[2,3,2,4][c],l=[6,5.6,6.45,5.05][c],u=[5.3,6.1,4.7,5.4][c],d=.48+h*1.5,f=new At,p=o[c],x=14866364,g=5401449;f.position.set(i,0,s),n.add(f),Mt(f,0,.14,0,l+.4,.28,u+.4,8752254),Mt(f,0,d/2+.22,0,l,d,u,p);for(let v of[-1,1]){for(let S=0;S<h;S++){let T=1.12+S*1.5;for(let C=-1;C<=1;C++){let M=C*l*.31;S===0&&C===0?(Mt(f,M,.95,v*(u/2+.045),.98,1.37,.09,5532e3),Mt(f,M,1.14,v*(u/2+.1),.73,.68,.04,g)):(Mt(f,M,T,v*(u/2+.035),1.01,.87,.07,x),Mt(f,M,T,v*(u/2+.085),.83,.69,.04,g),Mt(f,M,T,v*(u/2+.12),.045,.7,.035,x))}for(let C of[-u*.26,u*.26])Mt(f,v*(l/2+.035),T,C,.07,.85,.96,x),Mt(f,v*(l/2+.08),T,C,.035,.68,.76,g)}if(c===0||c===3)for(let S of[-l*.3,l*.3])Mt(f,S,.99,v*(u/2+.1),1.34,1.1,.09,x),Mt(f,S,.99,v*(u/2+.16),1.19,.96,.038,g),Mt(f,S,1.23,v*(u/2+.19),1.2,.04,.025,x);else if(c===1)for(let S of[-l*.31,l*.31]){Mt(f,S,2.2,v*(u/2+.18),1.28,.1,.5,x),Mt(f,S,2.55,v*(u/2+.42),1.29,.06,.07,5860707);for(let T of[-.55,-.18,.18,.55])Mt(f,S+T,2.4,v*(u/2+.42),.034,.32,.035,5860707)}let b=Mt(f,0,1.98,v*(u*.5+.24),l*.86,.1,.48,a[c]);if(b.rotation.x=v*.16,Mt(f,0,1.89,v*(u*.5+.46),l*.86,.14,.055,a[c]),c===0)for(let S=-3;S<=3;S++){let T=Mt(f,S*l*.108,2.033,v*(u*.5+.24),l*.052,.02,.46,x);T.rotation.x=v*.16,Mt(f,S*l*.108,1.89,v*(u*.5+.5),l*.052,.14,.018,x)}if(c===2){Mt(f,0,d+.02,v*(u*.5+.09),l+.08,.19,.17,x);let S=Ue(f,0,d-.4,v*(u*.5+.11),.34,.34,.1,x,24);S.rotation.x=Math.PI/2,Mt(f,.045,d-.39,v*(u*.5+.17),.14,.035,.025,g),Mt(f,0,d-.32,v*(u*.5+.17),.032,.18,.025,g)}}if(Mt(f,0,d+.25,0,l+.24,.17,u+.24,x),Mt(f,0,d+.36,0,l-.2,.12,u-.2,8423290),Mt(f,-l*.23,d+.62,u*.16,.98,.45,.78,10658451),(c===1||c===3)&&(Ue(f,l*.2,d+.67,-u*.18,.42,.42,.58,9607564),Ue(f,l*.2,d+.99,-u*.18,.22,.48,.12,7568497)),i===-8&&s===-8){let v=d+.42;Mt(f,0,v+1.3,.65,1.72,2.6,1.55,13285277),Mt(f,0,v+2.59,.65,1.92,.18,1.76,x);let b=Ue(f,0,v+3.25,.65,.08,1.38,1.22,6849655,4);b.rotation.y=Math.PI/4;for(let S of[-1,1]){let T=.65+S*.805;for(let[C,M,w]of[[.68,0,5795425],[.59,.04,15524029]]){let L=Ue(f,0,v+1.6,T+S*M,C,C,.06,w,32);L.rotation.x=Math.PI/2}for(let C=0;C<12;C++){let M=C*Math.PI/6,w=Mt(f,Math.sin(M)*.49,v+1.6+Math.cos(M)*.49,T+S*.09,.035,.083,.032,5465689);w.rotation.z=-M}Mt(f,.12,v+1.62,T+S*.12,.28,.044,.027,g),Mt(f,-.035,v+1.78,T+S*.12,.042,.37,.027,g).rotation.z=.18}}Sn(f);let m=new Cn().setFromObject(f),y={landmark:i===-8&&s===-8,x:i,z:s,hx:l/2+.16,hz:u/2+.3,r:Math.hypot(l,u)/2,height:m.max.y,object:f,bounds:m};t.push(y),e.push(y);let _=new At;if(_.position.set(i+l*.5+.55,0,s+u*.26),n.add(_),Ue(_,0,1.26,0,.047,.064,2.52,5860448,8),Mt(_,.18,2.52,0,.44,.08,.09,5860448),Mt(_,.38,2.48,0,.31,.11,.2,15062697),c===0||c===2){let v=-u*.65;Mt(_,-.3,.12,v,.95,.24,1.1,9933955),Ue(_,-.3,.72,v,.085,.1,1.02,7629394,8),gc(_,new mr(.67,1),c===2?8557436:8885621,-.3,1.59,v).scale.set(.86,1.3,.9)}Sn(_)}function X1(n,t,e){let i=new At;i.position.set(8,0,8),n.add(i),Ue(i,0,.12,0,1.52,1.62,.22,11050112,16),Ue(i,0,.26,0,1.34,1.4,.16,14273712,16),Ue(i,0,.35,0,1.18,1.18,.05,7774107,24),Ue(i,0,.89,0,.22,.34,1.1,11970948,8),Ue(i,0,1.5,0,.7,.2,.25,13813415,16),Ue(i,0,1.82,0,.09,.15,.46,7838865,12),Sn(i);let s={landmark:!0,x:8,z:8,r:1.6,height:2.05,object:i};t.push(s),e.push(s);for(let r of[-3.35,3.35]){let o=new At;o.position.set(8+r,0,8),n.add(o);for(let a of[-.64,.64])Mt(o,0,.26,a,.34,.5,.15,6649448);for(let a of[-.18,0,.18])Mt(o,a,.51,0,.14,.085,1.79,10518878);Mt(o,Math.sign(r)*.25,.76,0,.08,.32,1.8,10518878),Sn(o),e.push({x:8+r,z:8,r:.83})}}function zh(n,t){let e=new At,i=[],s=[],r=[];if(t==="city"){let f=0;for(let p of[-24,-8,8,24])for(let x of[-24,-8,8,24]){let g=(f+++(p+24)/16)%4;p===8&&x===8?X1(e,s,i):W1(e,s,i,p,x,g)}}(t==="city"?[[5,-31,0]]:t==="dune"?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:t==="basalt"?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]]).forEach(([f,p,x],g)=>{let m=new At;m.position.set(f,n.he(f,p)-.06,p),m.rotation.y=.4+g*.83,x?k1(m):B1(m,t),x||(qd(m,-2.08,.85,.64),qd(m,-2.57,.45,.42)),t==="city"&&(m.scale.y=1.65),Sn(m),e.add(m);let _={x:f,z:p,r:x?1.25:2.3,height:x?3.58:2.45,base:m.position.y,object:m};i.push(_),s.push(_)});let a=t==="city"?[[12,.2],[-15,11],[18,-4],[-3,-20],[3,18],[30,19],[-24,3]]:[[7,.3],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]];t==="city"&&a.push([-15,-31],[-7,-31]),a.forEach(([f,p],x)=>{let g=x===7||x===4?"wheel":x===8||x===5?"tank":null,m=g?G1(n,e,f,p,x+1,g):V1(n,e,f,p,x+1);m.obstacle={x:f,z:p,r:g==="tank"?1.41:g==="wheel"?1.05:.82},r.push(m),i.push(m.obstacle)});for(let f of s)f.bounds??=new Cn().setFromObject(f.object);n.stones.push(...i);let c=0;function h(f){for(let p of[i,n.stones]){let x=p.indexOf(f);x!==-1&&p.splice(x,1)}c++}function l(f){return f.landmark||f.broken?!1:(f.broken=!0,f.age=0,f.startScale=f.object.scale.y,f.ruin=H1(f),e.add(f.ruin),h(f),!0)}function u(f){return f.broken||f.down>0?!1:(f.kind?(f.broken=!0,h(f.obstacle)):f.down=3.8,!0)}function d(f){let p=!1;for(let x of s){if(!x.broken||!x.object.visible)continue;x.age+=f;let g=Math.min(1,x.age/.58);x.object.scale.y=x.startScale*(1-.98*g*g),x.object.rotation.z=.11*g,x.object.visible=g<1,p=!0}for(let x of r){if(x.kind){if(!x.broken||x.age>=1.05)continue;x.age+=f;let y=Math.min(1,x.age/1.05),_=1-(1-y)**2;for(let v of x.parts)v.group.position.lerpVectors(v.origin,v.end,_),v.group.position.y+=Math.sin(y*Math.PI)*.92,v.group.rotation.set(v.spin.x*_,v.spin.y*_,v.spin.z*_);p=!0;continue}x.down=Math.max(0,x.down-f);let g=x.down>.55?-1.4:0,m=se.damp(x.pivot.rotation.x,g,10,f);x.pivot.rotation.x=Math.abs(m-g)<.001?g:m,(x.down>0||x.pivot.rotation.x!==g)&&(p=!0)}return p}return{group:e,targets:r,buildings:s,obstacles:i,update:d,hitTarget:u,breakBuilding:l,get revision(){return c},dispose(){e.traverse(f=>{f.geometry?.dispose(),f.material?.vertexColors&&f.material.dispose()})}}}function Yd(){let n=new At;for(let t=0;t<2;t++){let e=[],i=[];for(let o=0;o<=112;o++){let a=o/112*Math.PI*2,c=t?68:88,h=(t?2:5)+Math.sin(a*7+.6)*2+Math.sin(a*17+1.1)*1.5+Math.sin(a*31)*.6;e.push(c*Math.cos(a),-9,c*Math.sin(a),c*Math.cos(a),h,c*Math.sin(a)),o&&i.push(2*o-2,2*o,2*o-1,2*o,2*o+1,2*o-1)}let r=new ie;r.setAttribute("position",new Ot(e,3)),r.setIndex(i),n.add(new It(r,new Se({color:t?12040097:13224118,side:fe,fog:!1})))}return n}function xc(){let n=document.createElement("canvas"),t=n.getContext("2d"),e=new P,i=new ne,s=new ne,r=new ne,o=new ne,a=new P,c=new Xt,h=new P(-.4,.9,-.6).normalize(),l=new Nt,u=1,d=1,f=-1e3,p=new WeakMap,x=(v,b,S)=>(e.set(v,b,S).applyMatrix4(i),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]);function g(v){if(p.has(v))return p.get(v);let b=v.attributes.position,S=v.index,T=v.attributes.color,C=S?S.count:b.count,M=[];for(let w=0;w<C;w+=3){let L=[0,1,2].map(W=>S?S.getX(w+W):w+W),N=L.map(W=>new P().fromBufferAttribute(b,W));a.subVectors(N[1],N[0]).cross(e.subVectors(N[2],N[0])).normalize(),M.push({pts:N,normal:a.clone(),col:T?new Nt().fromBufferAttribute(T,L[0]):null})}return p.set(v,M),M}function m(v,b,S,T,C){if(!C.force&&performance.now()-f<48)return;f=performance.now(),t.clearRect(0,0,u,d);let{p:M,route:w,cursor:L,target:N,showRoute:W,showContours:A,field:U,effects:k}=C,Q=T.he(M.x,M.z),Z=A?T.charts.chart:T.charts.plain;if(C.overview){let O=d/(b.top-b.bottom),J=T.span*O;t.drawImage(Z,(u-J)/2,(d-J)/2,J,J);for(let K of U.buildings){let ot=u/2+K.x*O,B=d/2+K.z*O,D=(K.hx??K.r*.72)*O,et=(K.hz??K.r*.64)*O;t.fillStyle=K.broken?"#8f7962":"#7f8a76",t.fillRect(ot-D,B-et,2*D,2*et),t.fillStyle=K.broken?"#b09b81":"#adb29c",t.fillRect(ot-D+1,B-et+1,Math.max(1,2*D-2),Math.max(1,2*et-2))}C.night.enabled&&(t.fillStyle="#172c4c75",t.fillRect((u-J)/2,(d-J)/2,J,J));return}v.updateMatrixWorld(!0),i.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);let F=b.isPerspectiveCamera;if(F){let O=t.createLinearGradient(0,0,0,d);O.addColorStop(0,"#bdcdc6"),O.addColorStop(.6,"#e8e8d6"),O.addColorStop(1,"#e5dfc7"),t.fillStyle=O,t.fillRect(0,0,u,d);let J=new P;b.getWorldDirection(J);let K=x(b.position.x+J.x*100,b.position.y,b.position.z+J.z*100)[1];t.beginPath(),t.moveTo(0,d);for(let ot=0;ot<=40;ot++){let B=ot/40;t.lineTo(B*u,K-d*(.035+.022*Math.sin(B*22+M.a*2)+.014*Math.cos(B*47+M.a*5)))}t.lineTo(u,d),t.fillStyle="#b7b9a5",t.fill(),t.fillStyle="#e2ddc7",t.fillRect(0,K,u,d-K)}let X=F?32:16,H=T.span/X,$=Z.width/X;function z(O,J,K,ot,B,D){t.save(),t.beginPath(),t.moveTo(O[0],O[1]),t.lineTo(J[0],J[1]),t.lineTo(K[0],K[1]),t.closePath(),t.clip();let et=D?-1:1;t.transform(et*(J[0]-O[0])/$,et*(J[1]-O[1])/$,et*(K[0]-O[0])/$,et*(K[1]-O[1])/$,O[0],O[1]);let G=D?-$:0;t.drawImage(Z,ot+G,B+G,$,$,G,G,$,$),t.restore()}let Y=Array.from({length:X+1},(O,J)=>Array.from({length:X+1},(K,ot)=>{let B=ot*H-T.extent,D=J*H-T.extent;return x(B,T.he(B,D),D)}));for(let O=0;O<X;O++)for(let J=0;J<X;J++){let K=Y[O][J],ot=Y[O][J+1],B=Y[O+1][J],D=Y[O+1][J+1];F&&[K,ot,B,D].some(et=>et[2]<=-1||et[2]>1)||[K,ot,B,D].every(et=>et[0]<-1)||[K,ot,B,D].every(et=>et[0]>u+1)||[K,ot,B,D].every(et=>et[1]<-1)||[K,ot,B,D].every(et=>et[1]>d+1)||(z(K,ot,B,J*$,O*$,!1),z(D,B,ot,(J+1)*$,(O+1)*$,!0))}if(W&&!F){t.beginPath();let O=x(M.x,Q+.07,M.z);t.moveTo(O[0],O[1]);for(let K=L;K<w.length;K++){let ot=w[K],B=x(ot.x,T.he(ot.x,ot.z)+.07,ot.z);t.lineTo(B[0],B[1])}t.strokeStyle="#ad612e",t.setLineDash([5,4]),t.lineWidth=1.3,t.stroke(),t.setLineDash([]);let J=x(N.x,T.he(N.x,N.z),N.z);t.fillStyle="#ac542e",t.fillRect(J[0],J[1]-16,1.5,16),t.beginPath(),t.moveTo(J[0],J[1]-16),t.lineTo(J[0]+9,J[1]-13),t.lineTo(J[0],J[1]-10),t.fill()}if(!F){let O=x(M.x,Q,M.z);t.beginPath(),t.ellipse(O[0],O[1],2.5*d/(b.top-b.bottom),.75*d/(b.top-b.bottom),0,0,Math.PI*2),t.fillStyle="#3f462e34",t.fill()}_([U.group,S.root,k.group,C.ghost,C.night.group],b,U.group,M),C.night.paper(t,b,u,d,M)}function y(v,b){b.updateMatrixWorld(!0),i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),t.clearRect(0,0,u,d),_([b],v)}function _(v,b,S,T){let C=b.isPerspectiveCamera,M=[];for(let w of v)w.traverseVisible(L=>{if(!S&&L.isLineSegments&&L.material.isLineDashedMaterial){let U=L.geometry.attributes.position;r.multiplyMatrices(i,L.matrixWorld);for(let k=0;k+1<U.count;k+=2){let Q=[k,k+1].map(Z=>(e.fromBufferAttribute(U,Z).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]));M.push([Q,(Q[0][2]+Q[1][2])/2,L.material.color.getStyle(),L.material.opacity])}return}if(L.isSprite){let U=L.getWorldPosition(new P),k=x(U.x,U.y,U.z);if(k[2]<-1||k[2]>1)return;let Q=new P().setFromMatrixColumn(b.matrixWorld,0),Z=U.clone().addScaledVector(Q,L.scale.x*.5),F=Math.abs(x(Z.x,Z.y,Z.z)[0]-k[0]);F>.1&&M.push([null,k[2],L.material.color.getStyle(),L.material.opacity,k,F,L.material.map?.userData.fireFrame?L.material.map.image:null]);return}if(!L.isMesh||L.userData.fineTrackDetails||L.material.map&&!L.material.vertexColors)return;let N=L.getWorldPosition(e);if(w===S&&Math.hypot(N.x-T.x,N.z-T.z)>(C?45:23))return;let W=g(L.geometry),A=L.isInstancedMesh?L.count:1;for(let U=0;U<A;U++){L.isInstancedMesh?(L.getMatrixAt(U,o),s.multiplyMatrices(L.matrixWorld,o)):s.copy(L.matrixWorld),r.multiplyMatrices(i,s),c.getNormalMatrix(s);for(let k of W){let Q=k.pts.map(F=>(e.copy(F).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*d*.5,e.z]));if(C&&Q.some(F=>F[2]<=-1||F[2]>1)||Q.every(F=>F[0]<0)||Q.every(F=>F[0]>u)||Q.every(F=>F[1]<0)||Q.every(F=>F[1]>d))continue;let Z=(Q[1][0]-Q[0][0])*(Q[2][1]-Q[0][1])-(Q[1][1]-Q[0][1])*(Q[2][0]-Q[0][0])>=0;Z&&L.material.side!==fe||(a.copy(k.normal).applyNormalMatrix(c),Z&&a.negate(),l.copy(k.col||L.material.color).multiplyScalar(.72+.62*Math.max(0,a.dot(h))),M.push([Q,(Q[0][2]+Q[1][2]+Q[2][2])/3,l.getStyle(),L.material.opacity]))}}});M.sort((w,L)=>L[1]-w[1]);for(let[w,,L,N,W,A,U]of M){if(t.globalAlpha=N,!w){if(U){t.drawImage(U,W[0]-A,W[1]-A,2*A,2*A);continue}let k=t.createRadialGradient(W[0],W[1],0,W[0],W[1],A);k.addColorStop(0,L),k.addColorStop(1,"transparent"),t.fillStyle=k,t.fillRect(W[0]-A,W[1]-A,2*A,2*A);continue}if(w.length===2){t.strokeStyle=L,t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(...w[0].slice(0,2)),t.lineTo(...w[1].slice(0,2)),t.stroke(),t.setLineDash([]);continue}t.fillStyle=t.strokeStyle=L,t.lineWidth=.43,t.beginPath(),t.moveTo(w[0][0],w[0][1]),t.lineTo(w[1][0],w[1][1]),t.lineTo(w[2][0],w[2][1]),t.closePath(),t.fill(),t.stroke()}t.globalAlpha=1}return{isPaper:!0,domElement:n,draw:m,drawModel:y,setSize(v,b){u=v,d=b,n.width=u,n.height=d}}}function Zd(n){let t=document.getElementById("impact-view"),e=document.getElementById("impact-label"),i=t.querySelector("canvas"),s=i.getContext("2d"),r=new On(-5,5,3,-3,.1,70),o=new ye,a=new P,c=new P,h=null,l=null,u=-1;function d(f,p,x,g,m,y,_,v,b){if(t.hidden=!f,!f){l=null;return}if(f!==l&&(l=f,u=-1,e.textContent=f.label),u>=0&&p-u<(n.isPaper?145:55))return;u=p;let S=Math.min(i.width,n.domElement.clientWidth),T=Math.min(i.height,n.domElement.clientHeight);if(S<1||T<1)return;c.copy(f.at);let C=y.he(c.x,c.z);f.kind==="building"?c.y=C+1.45:f.kind==="ground"&&(c.y=C+.5);let M=f.kind==="building"?3.4:2.35;if(r.top=M,r.bottom=-M,r.right=M*S/T,r.left=-r.right,a.set(f.axis.z,0,-f.axis.x),a.lengthSq()<.01&&a.set(1,0,0),a.normalize(),r.position.copy(c).addScaledVector(f.axis,-7).addScaledVector(a,4.3),r.position.y=c.y+(f.kind==="ground"?5.8:3.4),r.lookAt(c),r.updateProjectionMatrix(),r.updateMatrixWorld(),s.clearRect(0,0,i.width,i.height),n.isPaper){h||(h=xc(),h.setSize(i.width,i.height,!1)),h.draw(x,r,g,y,{p:{x:c.x,z:c.z,a:0},field:m,effects:_,night:v,ghost:b,force:!0,showRoute:!1,showContours:!1}),s.drawImage(h.domElement,0,0);return}n.getViewport(o);let w=n.shadowMap.autoUpdate;try{n.shadowMap.autoUpdate=!1,n.setViewport(0,0,S,T),n.setScissor(0,0,S,T),n.setScissorTest(!0),n.render(x,r);let L=n.getPixelRatio(),N=Math.floor(S*L),W=Math.floor(T*L);s.drawImage(n.domElement,0,n.domElement.height-W,N,W,0,0,i.width,i.height)}finally{n.setScissorTest(!1),n.setViewport(o),n.shadowMap.autoUpdate=w}}return{draw:d}}function Jd(){let n=[],e=s=>Math.max(0,Math.min(1,s));function i(s,r){let o=(u,d)=>{let f=Math.sin(u*127.1+d*311.7)*43758.5453;return f-Math.floor(f)},a=Math.floor(s),c=Math.floor(r),h=s-a,l=r-c;return h=h*h*(3-2*h),l=l*l*(3-2*l),se.lerp(se.lerp(o(a,c),o(a+1,c),h),se.lerp(o(a,c+1),o(a+1,c+1),h),l)}for(let s=0;s<8;s++){let r=document.createElement("canvas");r.width=r.height=112;let o=r.getContext("2d"),a=o.createImageData(112,112),c=s/7;for(let l=0;l<112;l++)for(let u=0;u<112;u++){let d=(u+.5)/112*2-1,f=(l+.5)/112*2-1,p=i(d*4.1+3.5,f*4.1+6.1+c*.92),x=i(d*9.2+p*2,f*9.2+c*1.8)+.34*i(d*22,f*22+c*2),g=Math.hypot(d,f),m=.72+.4*(p-.5)+.11*(x-.6)-g,y=e(.43+m*.94+(x-.56)*1.05-c*.65),_=(l*112+u)*4;a.data[_]=100+155*e(y*2.55),a.data[_+1]=42+204*y**1.47,a.data[_+2]=22+158*y**3.8,a.data[_+3]=255*e(m*7.5)*e(1.12+(x-.65)*c-c*.3)}o.putImageData(a,0,0);let h=new bn(r);h.colorSpace=ue,h.userData.fireFrame=!0,n.push(h)}return n}var Ar=new P(0,1,0),ws=(n,t=1)=>new Se({color:n,transparent:t<1,opacity:t,depthWrite:t===1}),$d=new Pe({color:12949068,metalness:.32,roughness:.49}),q1=ws(6703663),Y1=ws(15979401);function Z1(){let n=new At,t=new It(new an(.071,.089,.27,12,1,!0),$d);n.add(t);let e=new It(new an(.094,.094,.034,12),$d);e.position.y=-.14,n.add(e);let i=new It(new an(.057,.057,.013,12),q1);i.position.y=.126,n.add(i);let s=new It(new fi(.064,.009,5,14),Y1);return s.rotation.x=Math.PI/2,s.position.y=.135,n.add(s),n}function J1(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d");for(let i=0;i<12;i++){let s=i*2.4,r=i?10+i%4*3:0,o=48+Math.cos(s)*r,a=48+Math.sin(s)*r,c=19+i%3*4,h=t.createRadialGradient(o,a,0,o,a,c);h.addColorStop(0,"rgba(255,255,255,.78)"),h.addColorStop(.52,"rgba(255,255,255,.46)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(o-c,a-c,c*2,c*2)}let e=new bn(n);return e.colorSpace=ue,e}function Kd(n,t,e){let i=new At;n.add(i);let s=new xr(.11,10,8),r=new an(.042,.005,.8,7),o=new qa(1),a=new Ha(1,1,7),c=new Ya(.77,1,36),h=J1(),l=Z1(),u=ws(16771493),d=ws(16166229),f=[],p=[],x=[],g=matchMedia("(prefers-reduced-motion: reduce)"),m=new Ka(16759400,0,12,1.4),y=new Wa(1,0);i.add(m);let _=null,v=0,b=0,S=null;function T(O,J){g.matches||(m.position.copy(O),m.position.y+=.38,v=.32,b=J,m.intensity=J)}let C=9,M=!0,w=0,L=0,N=!1;function W(O,J,K,ot,B,D,et,G=!1){let Ut=new dr({map:h,color:K,transparent:!0,opacity:et,depthWrite:!1,rotation:Math.random()*6.28,blending:G?ar:qi}),ft=new so(Ut);ft.position.copy(O),ft.scale.setScalar(ot),i.add(ft),x.push({o:ft,v:J,life:D,size:ot,growth:B,alpha:et,age:0})}function A(O,J,K,ot,B,D){let et=new It(a,ws(B,.98));et.quaternion.setFromUnitVectors(Ar,J),et.position.copy(O).addScaledVector(J,K*.45),et.scale.set(ot,K,ot),i.add(et),x.push({o:et,v:J.clone().multiplyScalar(.8),age:0,life:D,alpha:.98})}function U(O,J,K,ot){let B=new P,D=new An().setFromUnitVectors(Ar,J);for(let et=0;et<(g.matches?Math.ceil(K*.45):K);et++){let G=et*2.4+Math.random()*.38,Ut=(.4+Math.random())*ot;B.set(Math.cos(G)*Ut,1.5+Math.random()*3,Math.sin(G)*Ut).applyQuaternion(D);let ft=new It(o,ws(et%2?16757067:16770977,.95));ft.position.copy(O),ft.scale.set(.035,.14+Math.random()*.17,.035),ft.quaternion.setFromUnitVectors(Ar,B.clone().normalize()),i.add(ft),x.push({o:ft,v:B.clone(),age:0,life:.27+Math.random()*.27,gravity:4,alpha:.95})}}function k(O,J,K){for(let ot=0;ot<(g.matches?Math.ceil(K/2):K);ot++){let B=ot*2.4+Math.random()*.4,D=1.2+Math.random()*2.2,et=new It(y,new Pe({color:J[ot%J.length],roughness:.92,flatShading:!0,transparent:!0})),G=.09+Math.random()*.15;et.scale.set(G*1.45,G*.62,G),et.position.copy(O),et.rotation.set(B,B*.7,.4),i.add(et),x.push({o:et,v:new P(Math.cos(B)*D,2+Math.random()*3.1,Math.sin(B)*D),spin:new P(2+ot%4,1+ot%3,3-ot%5),gravity:7.8,life:1.6+Math.random()*.75,age:0,alpha:1,chip:!0})}}function Q(O,J){let K=O.clone().addScaledVector(J,.27);T(K,7);let ot=new An().setFromUnitVectors(Ar,J);for(let B=0;B<5;B++){let D=B*Math.PI*.4,et=new P(Math.cos(D)*.45,1,Math.sin(D)*.45).normalize().applyQuaternion(ot);A(O,et,.58+B*.08,.16,16749110,.15)}A(O,J,1.38,.2,16771236,.12),W(K,J.clone().multiplyScalar(2.4),16750653,1.2,5,.18,.96),W(K,J.clone().multiplyScalar(3.5),16770716,.9,2,.13,1,!0),U(K,J,14,2.05);for(let B=0;B<(g.matches?3:6);B++){let D=J.clone().multiplyScalar(.7+B*.38);D.y+=.45+Math.random()*.35,D.z+=Math.random()*.52-.26,W(K,D,B%2?8423038:11118488,.56+B*.05,1.54,1+B*.12,.67)}}function Z(O,J){let K=O.orb.position,ot=O.kind==="ground",B=ot?new P(J.he(K.x-.15,K.z)-J.he(K.x+.15,K.z),.3,J.he(K.x,K.z-.15)-J.he(K.x,K.z+.15)).normalize():O.axis.clone().negate(),D=K.clone().addScaledVector(B,.08);T(D,16),_??=Jd();let et=new so(new dr({map:_[0],color:16777215,transparent:!0,depthWrite:!1,rotation:Math.random()*2}));et.renderOrder=2,et.position.copy(D),et.scale.setScalar(.65),i.add(et),x.push({o:et,v:new P(0,.84,0),size:.65,growth:6.6,life:.67,alpha:1,age:0,fireball:!0}),k(D,ot?[8610888,11835242,6837310]:O.kind==="building"?[12951163,9075302,11176561]:[6709072,13667157,5859421],ot?15:21);let G=new An().setFromUnitVectors(Ar,B);for(let ht=0;ht<(g.matches?4:8);ht++){let it=ht*2.4,pt=new P(Math.cos(it)*.8,.67+ht%2*.35,Math.sin(it)*.8).normalize().applyQuaternion(G),gt=D.clone().addScaledVector(pt,.17);A(gt,pt,.72+ht%3*.3,.2,16163648,.18),W(gt,pt.clone().multiplyScalar(1.45),ht%2?16756034:15168297,1.65,3.7,.52,.97)}W(D,new P(0,.8,0),15964731,1.85,6.1,.42,.98),W(D,new P(0,.64,0),16769957,.88,4,.19,1,!0),U(D,B,ot?19:14,3.8);let Ut=D.clone();Ut.y=J.he(D.x,D.z)+.27;for(let ht=0;ht<(g.matches?5:12);ht++){let it=ht*2.4,pt=new P(Math.cos(it)*3,.24,Math.sin(it)*3);W(Ut,pt,ot?11373671:11115655,1.01,1.85,1+ht%3*.2,.7)}for(let ht=0;ht<(g.matches?2:5);ht++){let it=D.clone();it.y+=ht*.2,W(it,new P(.28+ht*.08,1.5+ht*.24,.14),ht%2?6908257:8617840,.86+ht*.13,1.5,2.1+ht*.18,.73)}let ft=g.matches?5:11;for(let ht=0;ht<ft;ht++){let it=ht/ft*Math.PI*2,pt=.56+Math.random()*1.4,gt=new P(Math.cos(it)*pt,.54+Math.random()*1.55,Math.sin(it)*pt);W(D,gt,ht%3===0?6975593:ot?11574141:10658971,.67+Math.random()*.44,2.1,1.25+Math.random()*.73,.77)}if(ot){let ht=new It(c,ws(11113843,.46));ht.material.side=fe,ht.position.copy(K),ht.position.y=J.he(K.x,K.z)+.05,ht.quaternion.setFromUnitVectors(new P(0,0,1),B),i.add(ht),x.push({o:ht,v:new P,size:.2,growth:3.6,age:0,life:.59,alpha:.46})}}function F(O,J,K,ot){let B=D=>{let et=O.x+D*J.x,G=O.z+D*J.z;return Math.abs(et)<=K.extent&&Math.abs(G)<=K.extent&&O.y+D*J.y<=K.he(et,G)+.025};for(let D=.28;D<=ot+.28;D+=.28){let et=Math.min(ot,D);if(!B(et))continue;let G=Math.max(0,et-.28);for(let Ut=0;Ut<5;Ut++){let ft=(et+G)/2;B(ft)?et=ft:G=ft}return et}return 1/0}function X(O,J,K=t.mouth.getWorldPosition(new P),ot=new P(1,0,0).transformDirection(t.mouth.matrixWorld)){let B=new Ri(K,ot),D=F(K,ot,J,43),et=new P,G=Math.min(43,D),Ut=Number.isFinite(D)?"ground":"miss",ft;for(let ht of O.buildings)if(!ht.broken&&B.intersectBox(ht.bounds,et)){let it=et.distanceTo(K);it<G&&(G=it,Ut="building",ft=ht)}for(let ht of O.targets)if(!ht.broken&&ht.down===0&&(ht.bounds?B.intersectBox(ht.bounds,et):B.intersectSphere(new li(ht.center,.72),et))){let it=et.distanceTo(K);it<G&&(G=it,Ut="target",ft=ht)}return{start:K,axis:ot,dist:G,kind:Ut,hit:ft,revision:O.revision+J.revision}}function H(O,J){if(C<.62)return!1;let K=X(O,J),ot=new It(s,u),B=new It(r,d);return ot.position.copy(K.start),B.position.copy(K.start),B.quaternion.setFromUnitVectors(Ar,K.axis),i.add(ot,B),f.push({...K,orb:ot,trail:B,d:0,number:++w}),C=0,M=!1,N=!1,Q(K.start,K.axis),e("\u53D1\u5C04",w,L),!0}function $(){let O=l.clone();O.position.copy(t.ejection.getWorldPosition(new P)),i.add(O);let J=new P(-.72,1.8,-2.65).applyQuaternion(t.turret.getWorldQuaternion(new An));p.push({o:O,v:J,age:0,bounce:0}),N||e("\u5DF2\u629B\u58F3",w,L)}function z(O,J,K){S&&(S.age+=O,S.age>2.6&&(S=null)),v=Math.max(0,v-O),m.intensity=b*(v/.32)**2,C+=O;let ot=C<.07?C/.07:C<.42?Math.pow(1-(C-.07)/.35,2):0;t.slide.position.x=-Math.min(.34,t.mouth.position.x*.22)*ot,t.portLid.rotation.x=C>.1&&C<.49?Math.sin((C-.1)/.39*Math.PI)*1.6:0,!M&&C>=.19&&($(),M=!0);for(let B=f.length-1;B>=0;B--){let D=f[B];if(D.revision!==J.revision+K.revision&&Object.assign(D,X(J,K,D.start,D.axis)),D.d=Math.min(D.dist,D.d+O*23),D.orb.position.copy(D.start).addScaledVector(D.axis,D.d),D.trail.position.copy(D.orb.position).addScaledVector(D.axis,-.4),D.d<D.dist)continue;D.number===w&&(N=!0);let et="\u98DE\u51FA\u8BD5\u9A8C\u533A";D.kind!=="miss"&&(Z(D,K),D.kind==="ground"?(K.crater(D.orb.position.x,D.orb.position.z),et="\u5730\u9762 \xB7 \u5F62\u6210\u5F39\u5751"):D.kind==="building"?et=J.breakBuilding(D.hit)?"\u5EFA\u7B51\u5012\u584C":"\u547D\u4E2D\u5730\u6807":J.hitTarget(D.hit)&&(L++,et=D.hit.kind==="wheel"?"\u8F66\u8F6E\u9776\u51FB\u6BC1":D.hit.kind==="tank"?"\u5766\u514B\u6A21\u578B\u9776\u51FB\u6BC1":"\u5706\u9776\u547D\u4E2D"),S={age:0,at:D.orb.position.clone(),axis:D.axis.clone(),label:et,kind:D.kind}),e(et,w,L),i.remove(D.orb,D.trail),f.splice(B,1)}for(let B=p.length-1;B>=0;B--){let D=p[B];if(D.age+=O,D.bounce<2){D.v.y-=O*5.6,D.o.position.addScaledVector(D.v,O),D.o.rotation.x+=O*8,D.o.rotation.z+=O*5;let et=K.he(D.o.position.x,D.o.position.z)+.08;D.o.position.y<et&&(D.o.position.y=et,D.v.y=Math.abs(D.v.y)*.24,D.v.x*=.45,D.v.z*=.45,D.bounce++,D.bounce===2&&(D.o.rotation.z=Math.PI/2))}D.age>4&&(D.o.scale.setScalar(Math.max(0,1-(D.age-4)*2)),D.age>4.5&&(i.remove(D.o),p.splice(B,1)))}for(let B=x.length-1;B>=0;B--){let D=x[B];if(D.age+=O,D.age>=D.life){i.remove(D.o),D.o.material.dispose(),x.splice(B,1);continue}if(D.gravity&&(D.v.y-=D.gravity*O),D.o.position.addScaledVector(D.v,O),D.chip){let et=K.he(D.o.position.x,D.o.position.z)+.075;D.o.position.y<=et?(D.o.position.y=et,D.v.set(0,0,0),D.gravity=0):(D.o.rotation.x+=D.spin.x*O,D.o.rotation.y+=D.spin.y*O,D.o.rotation.z+=D.spin.z*O)}D.o.material.opacity=D.alpha*(D.chip?Math.min(1,(D.life-D.age)*2):1-D.age/D.life),D.fireball&&(D.o.material.map=_[Math.min(_.length-1,Math.floor(D.age/D.life*_.length))],D.o.material.opacity=Math.min(1,(D.life-D.age)*4)),D.size&&D.o.scale.setScalar(D.size+D.age*D.growth)}}function Y(){for(let O of f)i.remove(O.orb,O.trail);for(let O of p)i.remove(O.o);for(let O of x)i.remove(O.o),O.o.material.dispose();S=null,m.intensity=v=0,f.length=p.length=x.length=0,M=!0,C=9,t.slide.position.x=t.portLid.rotation.x=0}return{fire:H,update:z,clear:Y,group:i,useMachine(O){Y(),t=O},get impact(){return S},get active(){return!!S||C<.62||f.length>0||p.length>0||x.length>0},get lastCase(){return p.at(-1)?.o},get recoil(){return C<.3?Math.max(0,1-C/.3):0},get age(){return C}}}var mt=n=>document.getElementById(n),nn=mt("stage"),vc=mt("map"),jd=mt("profile"),me=new Ki,Hh=new On(-6,6,5,-5,.1,115),yn=new tn(67,1,.045,180),we=Hh,Po=0,mi=null,kh=!0,Qd=mt("loading-view");function ap(){!Po&&!document.hidden&&(Po=requestAnimationFrame(gv))}function De(){kh=!0,ap()}var Fe;try{Fe=new no({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Fe.setPixelRatio(Math.min(devicePixelRatio||1,2)),Fe.shadowMap.enabled=!0,Fe.shadowMap.type=oh,Fe.setClearColor(15657694,0)}catch{Fe=xc()}nn.appendChild(Fe.domElement);var $1=Zd(Fe);me.fog=new Na(15657694,25.5,44);var cp=new ji(16776432,9672331,1.8);me.add(cp);var ii=new Ii(16775919,2);ii.castShadow=!0;ii.shadow.mapSize.set(1536,1536);Object.assign(ii.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:48});ii.shadow.normalBias=.025;ii.shadow.bias=-22e-5;me.add(ii,ii.target);var bc=_d(),Sc=new Map,Ui="atlas",re=Er(!!Fe.isPaper),Pr=new Map([["atlas",re]]);me.add(re.root);var Cs=Yd();Cs.visible=!1;me.add(Cs);var Te,wc,Wn=3,In=0,vn=Kd(me,re,(n,t,e)=>{mt("shot-count").textContent="\u53D1\u5C04 "+t+" \xB7 \u4E2D\u9776 "+e,mt("shot-notice").textContent=n});function lp(){Te&&vn.fire(Te,oe)&&De()}function Di(n,t){De(),In=Math.round(n>=-180&&n<=180?n:((n+180)%360+360)%360-180),Wn=se.clamp(Math.round(t),-12,30),mt("angle").value=Wn,mt("traverse").value=In,mt("angle-out").textContent=(Wn>0?"+":"")+Wn+"\xB0",mt("traverse-out").textContent=(In>0?"+":"")+In+"\xB0",mt("visor-angle").textContent=mt("angle-out").textContent,re.boom.rotation.z=se.degToRad(Wn),re.turret.rotation.y=-se.degToRad(In),re.root.updateMatrixWorld(!0)}var oe,hn="ridge",si="auto",es=matchMedia("(prefers-reduced-motion: reduce)").matches,lt={x:-8,z:1.6,a:-.09,speed:0,turn:0,pitch:0,roll:0},hp=0,up=0,Me,ln=[],gi=1,tp=0,_c=-1,K1=[{x:21,z:-4},{x:20,z:-23},{x:-8,z:-22},{x:-23,z:2},{x:-9,z:24},{x:23,z:17}],Ni=new At;me.add(Ni);var Ts,Tc=new At,fp=new It(new an(.025,.032,1.47,7),new Pe({color:5331007}));fp.position.y=.72;Tc.add(fp);var Lo=new ms;Lo.moveTo(0,0);Lo.lineTo(.7,-.17);Lo.lineTo(0,-.37);Lo.closePath();var dp=new It(new gr(Lo),new Se({color:12934444,side:fe}));dp.position.y=1.45;Tc.add(dp);Ni.add(Tc);var j1=new _r({color:12345388,dashSize:.34,gapSize:.22,transparent:!0,opacity:.83}),Wh=new At;me.add(Wh);var As=[[],[]],Cr,Q1=new Bn({color:6645574,transparent:!0,opacity:.35}),Vh=As.map(()=>{let n=new pr(new ie,Q1);return Wh.add(n),n}),Vt={az:-1.05,el:.46,zoom:1,view:"iso"},Rr=mt("driving-screen"),Rs=nn.closest(".drawing"),tv=Rs.parentNode,ev=Rs.nextElementSibling,pp=mt("overview-ink"),nv={ridge:"\u4E18\u9675",dune:"\u6C99\u4E18",basalt:"\u783E\u539F",city:"\u57CE\u5E02"},iv=Td(mt("corner-map")),mp="iso",Ec=md(Rs.querySelector(".command-bar"),()=>{Je.clear(),Qi=-1,De()}),Co=null,Je=new Set,Ln=new Map,ei={w:1,h:1,span:8},yc=0,Ir=!1,Eo={t:0,x:0,y:0},ep=0,Qi=0,ni=se.clamp,Fh=n=>Math.atan2(Math.sin(n),Math.cos(n)),Ls=(n,t,e)=>document.querySelectorAll(n).forEach(i=>i.setAttribute("aria-pressed",String(i.dataset[t]===e))),Io=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,np={iso:[-1.05,.46],side:[-Math.PI/2,.12],top:[-Math.PI/2,1.56]};function zi(n){De();let t=n==="seat",e=n==="overview";e&&Vt.view!=="overview"&&(mp=Vt.view),Vt.view=n,we=t?yn:Hh,Rs.classList.toggle("in-seat",t),Rs.classList.toggle("in-overview",e),Cs.visible=t,mt("cockpit").hidden=!t,pp.hidden=mt("overview-title").hidden=!e,Lr(),np[n]&&([Vt.az,Vt.el]=np[n]),Ls("[data-view]","view",n),mt("view-hint").textContent=e?"\u70B9\u51FB\u573A\u5730\u8BBE\u7F6E\u822A\u70B9":t?Io?"\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u70B9\u6309\u94AE\u5F00\u70AE":"\u62D6\u52A8\u65CB\u8F6C\u70AE\u5854\u548C\u8C03\u6574\u4FEF\u4EF0 \xB7 F \u5F00\u70AE":Io?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9",me.fog.near=e?110:t?26:25.5,me.fog.far=e?150:t?85:44}function Lr(){document.querySelector(".touchpad").hidden=!(Io&&si==="manual"),mt("quick-fire").hidden=!(Io&&(si==="manual"||Vt.view==="seat")&&Vt.view!=="overview"),mt("drive-state").textContent=si==="auto"?"\u81EA\u52A8\u5DE1\u822A":"\u624B\u52A8\u9A7E\u9A76"}function gp(){let n=Rr.open,t=mt("expand-drive");t.setAttribute("aria-expanded",String(n)),t.setAttribute("aria-label",n?"\u9000\u51FA\u653E\u5927\u9A7E\u9A76":"\u653E\u5927\u9A7E\u9A76"),t.title=t.getAttribute("aria-label"),t.querySelector("use").setAttribute("href",n?"#icon-contract":"#icon-expand"),document.documentElement.classList.toggle("drive-expanded",n),Lr(),Uo()}mt("expand-drive").onclick=()=>{if(Rr.open){Rr.close();return}Co={left:window.scrollX,top:window.scrollY},Rr.append(Rs),Rr.showModal(),gp(),nn.focus({preventScroll:!0})};Rr.addEventListener("close",()=>{tv.insertBefore(Rs,ev),Je.clear(),Ln.clear(),gp(),mt("expand-drive").focus({preventScroll:!0}),Co&&window.scrollTo(Co.left,Co.top),Co=null});function Xh(n){De(),si=n,Je.clear(),Ls("[data-drive]","drive",n),Lr(),n==="auto"&&Me&&ts(Me,!1)}function Xn(n){De(),es=n,mt("pause").querySelector("use").setAttribute("href",n?"#icon-play":"#icon-pause"),mt("pause").querySelector("span").textContent=n?"\u7EE7\u7EED":"\u6682\u505C",mt("pause").setAttribute("aria-pressed",String(n)),Lr()}function ts(n,t=!0){De();let e={x:ni(n.x,-Ie,Ie),z:ni(n.z,-Ie,Ie)};t&&tp++,ln=gh(wc,lt,e),Me=ln.at(-1),gi=Math.min(1,ln.length-1);let i=[];for(let s=1;s<ln.length;s++){let r=ln[s-1],o=ln[s],a=Math.max(1,Math.ceil(Math.hypot(r.x-o.x,r.z-o.z)/.33));for(let c=0;c<=a;c++){let h=c/a,l=se.lerp(r.x,o.x,h),u=se.lerp(r.z,o.z,h);i.push(new P(l,oe.he(l,u)+.055,u))}}Ts&&(Ni.remove(Ts),Ts.geometry.dispose()),i.length>1?(Ts=new pr(new ie().setFromPoints(i),j1),Ts.computeLineDistances(),Ni.add(Ts)):Ts=null,Tc.position.set(Me.x,oe.he(Me.x,Me.z),Me.z),mt("wp").textContent="WP-"+String(tp).padStart(2,"0"),Qi=-1}var sv=[{x:25,z:0},{x:32,z:16},{x:0,z:16},{x:0,z:-16},{x:-24,z:-16},{x:-16,z:12}];function Ps(){if($e.active||He.active){ts($e.goal||He.goal);return}if(Be.running){ts(Be.goal());return}let n=hn==="city"?sv:K1;_c=(_c+1)%n.length,ts(n[_c])}var ip;function xp(n){si="auto",Je.clear(),Ls("[data-drive]","drive",si),Lr(),ts(n),Xn(!1);let t=mt("nav-notice");clearTimeout(ip),t.hidden=Math.hypot(n.x-Me.x,n.z-Me.z)<.02,t.hidden||(ip=setTimeout(()=>{t.hidden=!0},3200))}function Us(n){n!==hn&&(Be.leave(),He.leave(),$e.stop(),bc.reset()),oe&&(vn.clear(),me.remove(Te.group),Te.dispose(),me.remove(oe.group),oe.dispose());let t=hn;hn=n,mt("terrain-name").textContent=nv[n],oe=mh(n),me.add(oe.group),Te=zh(oe,n),me.add(Te.group),wc=rc(oe,Te.obstacles),Ls("[data-terrain]","terrain",n),oe.setContours(mt("layer-contour").checked),As.forEach(e=>e.length=0),Cr=null,Vh.forEach(e=>{e.geometry.dispose(),e.geometry=new ie}),Te.obstacles.some(e=>go(e,lt.x,lt.z)<2.8)&&(lt.x=-8,lt.z=1.6,lt.a=-.09,lt.speed=lt.turn=0),t==="city"||n==="city"?(_c=-1,Ps()):Me?ts(Me,!1):Ps(),mt("restore-field").disabled=!0,Qi=-1,mt("shot-notice").textContent="\u5DF2\u5C31\u7EEA",De()}function qh(n,t){return{x:lt.x+Math.cos(lt.a)*n-Math.sin(lt.a)*t,z:lt.z+Math.sin(lt.a)*n+Math.cos(lt.a)*t}}function rv(n,t){let e=qh(n,t);return oe.he(e.x,e.z)}function ov(n){if(!n)return;let t=0,e=0;if(si==="auto"){let r=Math.hypot(Me.x-lt.x,Me.z-lt.z);for(r<.76&&!Be.running&&!$e.active&&!He.active&&Ps();gi<ln.length-1&&Math.hypot(ln[gi].x-lt.x,ln[gi].z-lt.z)<1.12;)gi++;let o=ln[gi]||Me,a=Fh(Math.atan2(o.z-lt.z,o.x-lt.x)-lt.a);if(e=ni(a*2.35,-1.12,1.12),t=1.42*Math.max(0,Math.cos(a))*(1-Math.min(.35,Math.abs(lt.pitch)*.7)),Math.abs(a)>1.2&&(t=0),(Be.running||He.active)&&(t=Math.min(t,Math.max(0,r-.35)*1.5),r<.55&&(e=0)),He.active&&r<.75){let c=He.goal;t=0,e=ni(Fh(Math.atan2(c.sz-lt.z,c.sx-lt.x)-lt.a)*2.6,-1,1)}}else t=(Number(Je.has("w"))-Number(Je.has("s")))*2.3,e=(Number(Je.has("d"))-Number(Je.has("a")))*1.12;lt.speed=se.damp(lt.speed,t,5,n),lt.turn=se.damp(lt.turn,e,7,n),Math.abs(lt.speed)<.003&&(lt.speed=0),lt.a=Fh(lt.a+lt.turn*n);let i=lt.x,s=lt.z;lt.x=ni(lt.x+lt.speed*Math.cos(lt.a)*n,-Ie,Ie),lt.z=ni(lt.z+lt.speed*Math.sin(lt.a)*n,-Ie,Ie),Te.obstacles.some(r=>go(r,lt.x,lt.z)<(r.hx?1.72:.68)&&go(r,lt.x,lt.z)<go(r,i,s))&&(lt.x=i,lt.z=s,lt.speed=0),hp+=Math.hypot(lt.x-i,lt.z-s),(Math.abs(lt.x)===Ie||Math.abs(lt.z)===Ie)&&Math.hypot(lt.x-i,lt.z-s)<1e-4&&(lt.speed=0),up+=n}function Yh(n){let t=ph(re,lt,oe.he),{base:e,pitch:i,roll:s}=t;lt.pitch=i,lt.roll=s,re.root.position.set(lt.x,e+.015,lt.z),re.root.rotation.set(s,-lt.a,i,"YZX"),re.turret.rotation.y=-se.degToRad(In),re.boom.rotation.z=se.degToRad(Wn),re.tracks.forEach((o,a)=>o.update(n,lt.speed-o.side*lt.turn*o.offset,t.offsets[a]));let r;if(hn==="city"&&n&&(r=bc.sample(n,re,Ui,mt("model-title").textContent,lt,t),r&&(Sc.set(Ui,r),mt("recent-motion").hidden=Be.running)),Be.update(n,lt,r),He.update(n,lt),$e.tick(n,lt),re.root.updateMatrixWorld(!0),!Cr||Math.hypot(lt.x-Cr.x,lt.z-Cr.z)>.25){Cr={x:lt.x,z:lt.z};for(let o=0;o<2;o++){let a=re.tracks[o],c=qh(-2.3*a.group.scale.x,a.side*a.offset);As[o].push(new P(c.x,oe.he(c.x,c.z)+.024,c.z)),As[o].length>160&&As[o].shift(),Vh[o].geometry.dispose(),Vh[o].geometry=new ie().setFromPoints(As[o])}}ii.position.set(lt.x-5,e+12,lt.z-7),ii.target.position.set(lt.x,e,lt.z),ii.target.updateMatrixWorld()}var Es=new Ri,Oh=new P,sp=new P;function av(){if(hn!=="city")return;Oh.copy(re.root.position),Oh.y+=1.15,Es.origin.copy(we.position),Es.direction.subVectors(Oh,Es.origin);let n=Es.direction.length();Es.direction.normalize();for(let t of Te.buildings){let e=t.object.children[0].material,i=we!==yn&&Vt.view!=="overview"&&Es.intersectBox(t.bounds,sp)&&sp.distanceTo(Es.origin)<n;!!i!==e.transparent&&(e.transparent=!!i,e.depthWrite=!i,e.opacity=i?.19:1,e.needsUpdate=!0)}}function Uo(){if(Ac.active||Ur.active)return;let n=nn.clientWidth,t=nn.clientHeight;n<1||t<1||(ei.w=n,ei.h=t,Fe.setSize(n,t,!1),De())}new ResizeObserver(Uo).observe(nn);function Zh(){if(we===yn){let c=re.turret.localToWorld(re.eye.clone()),h=new P(1,0,0).transformDirection(re.boom.matrixWorld);yn.position.copy(c).addScaledVector(h,-vn.recoil*.07),yn.up.set(0,1,0);let l=yn.position.clone().addScaledVector(h,25);l.y-=.9,yn.lookAt(l),yn.fov=67/Math.sqrt(Vt.zoom),yn.aspect=ei.w/ei.h,yn.updateProjectionMatrix(),yn.updateMatrixWorld();let u=re.mouth.getWorldPosition(new P).addScaledVector(h,20).project(yn),d=document.querySelector(".visor-center");d.style.left=50+u.x*50+"%",d.style.top=50-u.y*50+"%",mt("visor-heading").textContent=String(Math.round((90+lt.a*180/Math.PI+In+360)%360)%360).padStart(3,"0")+"\xB0";return}let{w:n,h:t}=ei,e=Vt.view==="overview",i=e?(oe.span+6)*Math.max(1,t/n):Math.max(7.15,12.4/(n/t))/Vt.zoom;if(ei.span=i,we.left=-i*n/t/2,we.right=-we.left,we.top=i/2,we.bottom=-i/2,e)we.up.set(0,0,-1),we.position.set(0,78,0),we.lookAt(0,0,0);else{we.up.set(0,1,0);let c=Vt.az+lt.a,h=qh(.47,0),l=re.root.position.y+(n<550?1.32:1.35),u=24;we.position.set(h.x+Math.cos(c)*Math.cos(Vt.el)*u,l+Math.sin(Vt.el)*u,h.z+Math.sin(c)*Math.cos(Vt.el)*u),we.lookAt(h.x,l,h.z)}we.updateProjectionMatrix(),we.updateMatrixWorld();let s=new P(0,0,-1).applyQuaternion(we.quaternion.clone().invert()),r=Math.atan2(s.x,s.y)*180/Math.PI;mt("needle").setAttribute("transform","rotate("+r+" 24 24)");let o=n<550?32:61,a=e?10:o*i/t>=2?2:o*i/t>=1?1:.5;mt("scale-ruler").style.width=a*t/i+"px",mt("scale-text").textContent=a+" m"}var Ac=Xd(Fe,nn,()=>{mi=null,Je.clear(),Uo(),De()});function Is(n="cut",t,e){Je.clear(),Ln.clear(),mi=null,Ec.close();let i=e||Sc.get(Ui)||(Be.record?.id===Ui?Be.record:null),s=e?.id||Ui;Pr.has(s)||Pr.set(s,Er(!!Fe.isPaper,s)),Ac.open(Pr.get(s),s,e?.name||mt("model-title").textContent,n,t,i)}function Gh(n,t){Fe.isPaper?Fe.draw(me,n,re,oe,{p:lt,route:ln,cursor:gi,target:Me,showRoute:Ni.visible,showContours:mt("layer-contour").checked,field:Te,effects:vn,night:He,overview:n===Hh&&Vt.view==="overview",ghost:$e.ghostRoot,force:t}):Fe.render(me,n)}function cv(n){let i=-Math.PI/2+Math.max(0,n)*Math.PI*2/3,s=n<0,r=new tn(s?66:se.radToDeg(2*Math.atan(Math.tan(Math.PI/3)*360/600)),600/360,.06,160);r.position.set(lt.x,oe.he(lt.x,lt.z)+2.38,lt.z),s?r.lookAt(-8,4.9,-7.3):r.lookAt(lt.x+Math.cos(i)*22,2.1,lt.z+Math.sin(i)*22),r.updateMatrixWorld();let o=document.createElement("canvas");o.width=600,o.height=360;let a=o.getContext("2d"),c=[re.root,Ni,Wh,vn.group],h=c.map(p=>p.visible),l=Cs.visible,u=Te.buildings.map(p=>p.object.children[0].material),d=u.filter(p=>p.transparent),f=[me.fog.near,me.fog.far];try{return c.forEach(p=>p.visible=!1),Cs.visible=!0,d.forEach(p=>{p.transparent=!1,p.opacity=1,p.depthWrite=!0,p.needsUpdate=!0}),me.fog.near=28,me.fog.far=85,Fe.setSize(600,360,!1),Gh(r,!0),a.fillStyle=He.enabled?"#192d22":"#cfdcd3",a.fillRect(0,0,600,360),He.enabled&&(a.filter=getComputedStyle(Fe.domElement).filter),a.drawImage(Fe.domElement,0,0,600,360),o.toDataURL("image/jpeg",.84)}finally{c.forEach((p,x)=>p.visible=h[x]),Cs.visible=l,d.forEach(p=>{p.transparent=!0,p.opacity=.19,p.depthWrite=!1,p.needsUpdate=!0}),[me.fog.near,me.fog.far]=f,Fe.setSize(ei.w,ei.h,!1),Gh(we,!0),De()}}function Jh(n,t){t&&(si=t,Je.clear()),Ls("[data-drive]","drive",si),Lr(),ts(n),Xn(!1)}function Cc(n){bc.reset(),Object.assign(lt,n,{speed:0,turn:0}),Cr=null,As.forEach(t=>t.length=0),vn.clear(),Yh(0),Zh(),De()}function lv(){mi=null,Je.clear(),Uo(),De()}var _p=Pd(!!Fe.isPaper),Ur=Id(Fe,_p,lv),Ao=null,He=Ud(me,ii,cp,()=>({field:Te,land:oe,horizon:Cs,city:hn==="city"}),{enterView:()=>{Ao||(Ao={...Vt,yaw:In,tilt:Wn}),Vt.zoom=1,zi("seat"),Di(0,3)},exitView:()=>{if(!Ao)return;let n=Ao;Ao=null,Vt.zoom=n.zoom,zi(n.view==="orbit"?"iso":n.view),n.view==="orbit"&&(Object.assign(Vt,{view:n.view,az:n.az,el:n.el}),Ls("[data-view]","view","orbit")),Di(n.yaw,n.tilt)},prepare:()=>{Be.leave(),$e.stop(),hn!=="city"&&Us("city")},navigate:Jh,place:Cc,invalidate:De,park:()=>Xn(!0),free:()=>{Ps(),Xn(!1)}}),Bh=new Map;function hv(n){if(Bh.has(n))return Bh.get(n);let t=n===hn&&!Te.revision&&!oe.revision,e=t?oe:mh(n),i=t?Te:zh(e,n),s=t?wc:rc(e,i.obstacles),r=e.charts.chart;if(t){let c=document.createElement("canvas");c.width=r.width,c.height=r.height,c.getContext("2d").drawImage(r,0,0),r=c}let o={cells:s.cells,obstacles:s.obstacles.map(({x:c,z:h,hx:l,hz:u,r:d})=>({x:c,z:h,hx:l,hz:u,r:d}))},a={chart:r,span:e.span,start:{x:-8,z:0},buildings:i.buildings.map(({x:c,z:h,r:l,hx:u,hz:d})=>({x:c,z:h,r:l,hx:u,hz:d})),snap:(c,h)=>gh(o,c,h).at(-1)};return Bh.set(n,a),t||(i.dispose(),e.dispose()),a}var $e=Dd(me,_p,{prepare:n=>{Be.leave(),He.leave(),(n!==hn||Te.revision||oe.revision)&&Us(n)},place:Cc,navigate:Jh,park:()=>Xn(!0),invalidate:De,preview:hv,model:()=>Ui,terrain:()=>hn,height:(n,t)=>oe.he(n,t)}),Be=Bd({navigate:Jh,place:n=>{He.leave(),$e.stop(),hn!=="city"&&Us("city"),Cc(n)},park:()=>Xn(!0),freeDrive:()=>{Ps(),Xn(!1)},modelName:()=>mt("model-title").textContent,driveMode:()=>si,inCity:()=>hn==="city",photograph:cv,replay:n=>Is("motion",null,n),onDialog:()=>{Je.clear(),Ln.clear(),mi=null,De()}});mt("recent-motion").onclick=()=>{let n=Sc.get(Ui);n&&Is("motion",null,n)};var $h=mc(mt("annotations"),n=>Is("outside",n));$h.set(wo(re,Ui));var Kh=Ed(n=>{Pr.has(n)||Pr.set(n,Er(!!Fe.isPaper,n)),bc.reset(),me.remove(re.root),re=Pr.get(n),Ui=n,mt("recent-motion").hidden=!Sc.has(n)||Be.running,vn.useMachine(re),me.add(re.root),$h.set(wo(re,n)),Di(In,Wn),Yh(0),Zh(),mt("shot-notice").textContent="\u5DF2\u5C31\u7EEA"},De,n=>Ur.open(n),()=>$e.active);Kh.addEventListener("close",()=>Je.clear());function uv(){let n=mt("layer-parts").checked&&we!==yn&&Vt.view!=="overview";mt("annotations").hidden=!n,n&&$h.draw(we,ei.w,ei.h,!1)}mt("open-section").onclick=()=>Is();mt("open-compare").onclick=()=>Ur.open();function jh(n){let t=Math.max(1,n.clientWidth),e=Math.max(1,n.clientHeight),i=Math.min(devicePixelRatio||1,2);(n.width!==Math.round(t*i)||n.height!==Math.round(e*i))&&(n.width=Math.round(t*i),n.height=Math.round(e*i));let s=n.getContext("2d");return s.setTransform(i,0,0,i,0,0),{ctx:s,w:t,h:e}}var Ro={};function fv(){if(!vc.clientWidth)return;let{ctx:n,w:t,h:e}=jh(vc),i=Math.max(.17,(Math.abs(lt.x-Me.x)+14)/t,(Math.abs(lt.z-Me.z)+14)/e),s=t*i,r=e*i,o=(lt.x+Me.x)/2,a=(lt.z+Me.z)/2;Ro={ww:s,hh:r,cx:o,cz:a},n.imageSmoothingQuality="high",n.fillStyle="#dedfcf",n.fillRect(0,0,t,e);let c=mt("layer-contour").checked?oe.charts.chart:oe.charts.plain,h=oe.span/i;n.drawImage(c,(t-h)/2-o/i,(e-h)/2-a/i,h,h);let l=d=>t*.5+(d-o)/i,u=d=>e*.5+(d-a)/i;for(let d of Te.buildings){let f=d.hx?d.hx/i:3,p=d.hz?d.hz/i:2.5;n.fillStyle=d.broken?"#a99b84":d.hx?"#899388":"#65715e",n.fillRect(l(d.x)-f,u(d.z)-p,2*f,2*p)}for(let d of Te.targets)n.beginPath(),n.arc(l(d.x),u(d.z),2.6,0,Math.PI*2),n.strokeStyle=d.down||d.broken?"#91947f":"#a7512f",n.lineWidth=1.1,n.stroke();if(Be.running){Lh(n,l,u,Be.step),n.beginPath();for(let[d,f]of Be.trace.entries())d?n.lineTo(l(f[0]),u(f[1])):n.moveTo(l(f[0]),u(f[1]));n.strokeStyle="#497b71",n.lineWidth=2,n.stroke();for(let[d,f]of Be.stops.entries()){let p=l(f.mapX??f.x),x=u(f.z);n.fillStyle=d<Be.step?"#54806a":"#a86139",n.beginPath(),n.arc(p,x,5.5,0,Math.PI*2),n.fill(),n.fillStyle="#fff7dc",n.textAlign="center",n.font="8px monospace",n.fillText(String(d+1),p,x+2.5),n.textAlign="start"}}if($e.ghost){let d=$e.ghost;n.beginPath(),n.arc(l(d.x),u(d.z),6,0,Math.PI*2),n.strokeStyle="#168d85",n.lineWidth=2.4,n.stroke()}if(mt("layer-route").checked){n.beginPath(),n.moveTo(l(lt.x),u(lt.z));for(let d=gi;d<ln.length;d++)n.lineTo(l(ln[d].x),u(ln[d].z));n.setLineDash([3,2]),n.lineWidth=1.5,n.strokeStyle="#b55628",n.stroke(),n.setLineDash([]),n.save(),n.translate(l(Me.x),u(Me.z)),n.rotate(Math.PI/4),n.fillStyle="#c46330",n.fillRect(-3,-3,6,6),n.restore()}n.save(),n.translate(l(lt.x),u(lt.z)),n.rotate(lt.a),n.fillStyle="#324d3b",n.strokeStyle="#f9f6e9",n.lineWidth=1.4,n.beginPath(),n.moveTo(7,0),n.lineTo(-4,4),n.lineTo(-2,0),n.lineTo(-4,-4),n.closePath(),n.fill(),n.stroke(),n.restore(),document.querySelector(".map-scale").style.width=10/i+"px"}function dv(){let n=mt("eject-watch");if(n.hidden=vn.age>1.58,n.hidden)return;let{ctx:t,w:e,h:i}=jh(mt("eject-drawing")),s=e/3.3;t.fillStyle="#ece9da",t.fillRect(0,0,e,i),t.strokeStyle="#d2d3c2",t.lineWidth=.7,t.beginPath();for(let a=0;a<e;a+=e/8)t.moveTo(a,0),t.lineTo(a,i);for(let a=0;a<i;a+=i/4)t.moveTo(0,a),t.lineTo(e,a);t.stroke();let r=e*.14,o=i*.63;if(t.fillStyle="#81896d",t.beginPath(),t.moveTo(0,i*.2),t.lineTo(r+7,i*.35),t.lineTo(r+7,i*.78),t.lineTo(0,i),t.fill(),t.fillStyle="#343f38",t.fillRect(r-5,o-5,12,10),t.save(),t.translate(r-4,o-6),t.rotate(-re.portLid.rotation.x),t.fillStyle="#8b9582",t.fillRect(0,0,12,3),t.restore(),vn.lastCase){let a=re.turret.worldToLocal(vn.lastCase.getWorldPosition(new P)).sub(re.ejection.position),c=r-a.z*s,h=o-a.y*s;t.save(),t.translate(c,h),t.rotate(vn.lastCase.rotation.z+.3);let l=t.createLinearGradient(-3,0,4,0);l.addColorStop(0,"#7a5534"),l.addColorStop(.38,"#dcbb77"),l.addColorStop(.7,"#c79c55"),l.addColorStop(1,"#946d3d"),t.fillStyle=l,t.fillRect(-3.2,-5.8,6.4,11.6),t.fillRect(-3.8,4.4,7.6,2),t.fillStyle="#67533a",t.beginPath(),t.ellipse(0,-5.8,3.2,1.1,0,0,Math.PI*2),t.fill(),t.restore()}}function pv(){if(!jd.clientWidth)return;let{ctx:n,w:t,h:e}=jh(jd);n.clearRect(0,0,t,e),n.strokeStyle="#c7cab8",n.lineWidth=.7,n.beginPath();for(let s=0;s<=5;s++)n.moveTo(s*t/5,0),n.lineTo(s*t/5,e);for(let s=1;s<=3;s++)n.moveTo(0,s*e/4),n.lineTo(t,s*e/4);n.stroke();let i=Array.from({length:73},(s,r)=>e*(.52-rv(r/72*20,0)/5.2*.88));n.beginPath(),i.forEach((s,r)=>r?n.lineTo(t*r/72,s):n.moveTo(0,s)),n.strokeStyle="#8a5e36",n.lineWidth=1.5,n.stroke(),n.lineTo(t,e),n.lineTo(0,e),n.closePath(),n.fillStyle="#a4935c35",n.fill(),n.beginPath(),n.arc(2,i[0],2.7,0,Math.PI*2),n.fillStyle="#b45529",n.fill()}function mv(){let n=180/Math.PI,t=Math.floor(up);mt("speed").textContent=(Math.abs(es?0:lt.speed)*3.6).toFixed(1),mt("odo").textContent=hp.toFixed(1),mt("heading").textContent=String(Math.round((90+lt.a*n+360)%360)%360).padStart(3,"0"),mt("clock").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"),mt("pitch").textContent=(lt.pitch*n).toFixed(1),mt("distance").textContent=Math.hypot(Me.x-lt.x,Me.z-lt.z).toFixed(1)+" m",pv()}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>zi(n.dataset.view));document.querySelectorAll("[data-drive]").forEach(n=>n.onclick=()=>Xh(n.dataset.drive));document.querySelectorAll("[data-terrain]").forEach(n=>n.onclick=()=>{n.dataset.terrain!==hn&&Us(n.dataset.terrain)});mt("corner-map").onclick=()=>{zi("overview"),mt("overview-back").focus({preventScroll:!0})};mt("overview-back").onclick=()=>{zi(mp),mt("corner-map").focus({preventScroll:!0})};mt("recenter").onclick=()=>{Vt.zoom=1,zi("iso")};mt("pause").onclick=()=>Xn(!es);mt("next").onclick=Ps;mt("layer-panel").addEventListener("change",De);mt("layer-route").onchange=n=>{Ni.visible=n.target.checked,Qi=-1};mt("layer-contour").onchange=n=>{oe.setContours(n.target.checked),Qi=-1};mt("angle").oninput=n=>Di(In,+n.target.value);mt("traverse").oninput=n=>Di(+n.target.value,Wn);mt("fire").onclick=mt("quick-fire").onclick=lp;function yp(){Be.leave(),He.leave(),$e.stop(),Us("city"),Cc({x:-26,z:-31,a:0}),Xh("manual"),zi("seat"),Di(0,0),Xn(!0),Ec.close(),mt("shot-notice").textContent="\u5E03\u666F\u9776\u573A\u5DF2\u5C31\u7EEA",nn.focus({preventScroll:!0})}mt("range-enter").onclick=yp;mt("restore-field").onclick=()=>{Us(hn),mt("shot-notice").textContent="\u5F53\u524D\u5E03\u666F\u5DF2\u590D\u539F"};var xi=mt("guide");xi.addEventListener("close",De);mt("help").onclick=()=>xi.showModal();mt("close-guide").onclick=()=>xi.close();xi.onclick=n=>{if(n.target===xi){let t=xi.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&xi.close()}};vc.onclick=n=>{let t=vc.getBoundingClientRect(),e={x:Ro.cx+((n.clientX-t.left)/t.width-.5)*Ro.ww,z:Ro.cz+((n.clientY-t.top)/t.height-.5)*Ro.hh};xp(e)};var rp=new ja;function op(n,t){let e=nn.getBoundingClientRect();rp.setFromCamera(new vt((n-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),we);let i=rp.intersectObject(oe.ground,!1)[0];i&&(Vt.view!=="overview"||Math.max(Math.abs(i.point.x),Math.abs(i.point.z))<=Ie)&&xp(i.point)}function vp(){let[n,t]=Ln.values();return n&&t?Math.hypot(n.x-t.x,n.y-t.y):0}nn.onpointerdown=n=>{n.button===0&&(nn.focus({preventScroll:!0}),Ln.size||(Ir=!1,Vt.dragYaw=In,Vt.dragPitch=Wn),Ln.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY}),nn.setPointerCapture(n.pointerId),Ln.size===2&&(yc=vp(),Ir=!0))};nn.onpointermove=n=>{let t=Ln.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Vt.view==="overview"){Math.hypot(t.x-t.sx,t.y-t.sy)>4&&(Ir=!0);return}if(Ln.size===2){De();let s=vp();yc>0&&(Vt.zoom=ni(Vt.zoom*s/yc,.55,1.85)),yc=s;return}if(Math.hypot(t.x-t.sx,t.y-t.sy)>3&&(Ir=!0),!!Ir){if(we===yn){Vt.dragYaw=(Vt.dragYaw??In)+e*.34,Vt.dragPitch=(Vt.dragPitch??Wn)-i*.2,Vt.dragPitch=ni(Vt.dragPitch,-12,30),Di(Vt.dragYaw,Vt.dragPitch);return}De(),Vt.az+=e*.009,Vt.el=ni(Vt.el+i*.007,.1,1.56),Vt.view="orbit",Ls("[data-view]","view","orbit")}};nn.onpointerup=n=>{if(Ln.has(n.pointerId)&&(Ln.delete(n.pointerId),!Ir)){if(Vt.view==="overview"){op(n.clientX,n.clientY);return}let t=performance.now();we!==yn&&t-Eo.t<340&&Math.hypot(n.clientX-Eo.x,n.clientY-Eo.y)<18?(op(n.clientX,n.clientY),Eo.t=0):Eo={t,x:n.clientX,y:n.clientY}}};nn.onpointercancel=n=>Ln.delete(n.pointerId);nn.addEventListener("wheel",n=>{Vt.view!=="overview"&&(De(),n.preventDefault(),Vt.zoom=ni(Vt.zoom*Math.exp(-n.deltaY*.0014),.55,1.85))},{passive:!1});var Mc={w:"w",s:"s",a:"a",d:"d",arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};function Mp(n){si!=="manual"&&Xh("manual"),es&&Xn(!1),Je.add(n)}window.addEventListener("keydown",n=>{if(Ec.isOpen||Be.dialogOpen||He.modal||$e.modal||Ur.active||Ac.active||Kh.open||xi.open||n.metaKey||n.ctrlKey||n.altKey||n.target.matches("textarea,select")||n.target.matches("input")&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Home","End"].includes(n.key))return;let t=n.key.toLowerCase();if(t==="f"){n.preventDefault(),n.repeat||lp();return}if(["i","k","j","l"].includes(t)){n.preventDefault(),Di(In+(t==="l"?3:t==="j"?-3:0),Wn+(t==="i"?1:t==="k"?-1:0));return}if(Mc[t]){n.preventDefault(),Mp(Mc[t]);return}if(!n.repeat)if(t===" "){if(n.target.closest("button"))return;n.preventDefault(),Xn(!es)}else t==="e"?Is("exploded"):t==="n"?Ps():t==="?"?xi.showModal():["1","2","3","4","5"].includes(t)&&zi(["iso","side","top","seat","overview"][Number(t)-1])});window.addEventListener("keyup",n=>{Mc[n.key.toLowerCase()]&&Je.delete(Mc[n.key.toLowerCase()])});window.addEventListener("blur",()=>Je.clear());document.querySelectorAll("[data-key]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),Mp(n.dataset.key)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>Je.delete(n.dataset.key)});Io&&(mt("view-hint").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9");document.addEventListener("visibilitychange",()=>{mi=null,document.hidden?(cancelAnimationFrame(Po),Po=0,Je.clear(),Ln.clear()):De()});Us(hn);Xn(es);Di(0,3);Uo();function gv(n){if(Po=0,document.hidden||xi.open||Kh.open||Ur.active||He.modal||$e.modal||Ac.active||Be.dialogOpen){mi=null;return}let t=mi===null?0:ni((n-mi)/1e3,0,.08),e=kh,i=es?0:t;kh=!1,mi=n,He.tickClock(i);let s=Te.revision+oe.revision;ov(i),Yh(i),vn.update(t,Te,oe),s!==Te.revision+oe.revision&&(mt("restore-field").disabled=!1,wc=rc(oe,Te.obstacles),ts(Me,!1));let r=Te.update(t);Zh(),av();let o=!es||vn.active||r;$1.draw(vn.impact,n,me,re,Te,oe,vn,He,$e.ghostRoot),Gh(we,e||!o),Qd.hidden||(Qd.hidden=!0,nn.setAttribute("aria-busy","false"),mt("system-status").textContent="\u7CFB\u7EDF\u5728\u7EBF",requestAnimationFrame(bp)),Vt.view==="overview"&&wd(pp,ei.span,lt,Me,ln,gi,Ni.visible,$e.ghost),uv(),dv(),(e||n-ep>100)&&(mv(),ep=n),(e||Qi<0||n-Qi>100)&&(fv(),Vt.view!=="overview"&&iv.draw(oe,Te,mt("layer-contour").checked,lt,Me,ln,gi,Ni.visible,$e.ghost),Qi=n),o?ap():mi=null}function bp(){let n=location.hash,t={"#range":yp,"#nightvision":()=>He.setMode("night",!1),"#overview":()=>zi("overview"),"#compare":()=>Ur.open(),"#night":He.open,"#course":()=>$e.open(),"#survey":Be.showBook,"#suspension":()=>Is("motion"),"#cutaway":()=>Is()},e=n.startsWith("#course=")?()=>$e.open(n.slice(8)):t[n];if(e){Ec.close();for(let i of document.querySelectorAll("dialog[open]"))i.close();requestAnimationFrame(e)}}window.addEventListener("hashchange",bp);})();
/*! For license information please see atlas.js.LEGAL.txt */
