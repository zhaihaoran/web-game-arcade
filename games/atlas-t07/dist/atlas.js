(()=>{var cp=0,$h=1,lp=2;var Uf=1,Zl=2,bi=3,Wi=0,gn=1,le=2;var ki=0,Vi=1,rr=2,Kh=3,jh=4,hp=5,rs=100,up=101,fp=102,Qh=103,tu=104,dp=200,pp=201,mp=202,gp=203,rl=204,ol=205,xp=206,_p=207,yp=208,vp=209,Mp=210,bp=211,Sp=212,wp=213,Tp=214,Ep=0,Ap=1,Cp=2,ha=3,Rp=4,Pp=5,Ip=6,Lp=7,Df=0,Up=1,Dp=2,Gi=0,Np=1,zp=2,Fp=3,Op=4,Bp=5,kp=6;var Nf=300,or=301,ar=302,al=303,cl=304,Za=306,Hr=1e3,Yn=1001,ll=1002,hn=1003,eu=1004;var Sc=1005;var Ln=1006,Vp=1007;var Wr=1008;var Hi=1009,Gp=1010,Hp=1011,Jl=1012,zf=1013,Fi=1014,Oi=1015,Xr=1016,Ff=1017,Of=1018,as=1020,Wp=1021,Zn=1023,Xp=1024,qp=1025,cs=1026,cr=1027,Yp=1028,Bf=1029,Zp=1030,kf=1031,Vf=1033,wc=33776,Tc=33777,Ec=33778,Ac=33779,nu=35840,iu=35841,su=35842,ru=35843,Gf=36196,ou=37492,au=37496,cu=37808,lu=37809,hu=37810,uu=37811,fu=37812,du=37813,pu=37814,mu=37815,gu=37816,xu=37817,_u=37818,yu=37819,vu=37820,Mu=37821,Cc=36492,bu=36494,Su=36495,Jp=36283,wu=36284,Tu=36285,Eu=36286;var ua=2300,fa=2301,Rc=2302,Au=2400,Cu=2401,Ru=2402;var Hf=3e3,ls=3001,$p=3200,Kp=3201,Wf=0,jp=1,Un="",me="srgb",Ti="srgb-linear",$l="display-p3",Ja="display-p3-linear",da="linear",ve="srgb",pa="rec709",ma="p3";var Ls=7680;var Pu=519,Qp=512,tm=513,em=514,Xf=515,nm=516,im=517,sm=518,rm=519,hl=35044;var Iu="300 es",ul=1035,wi=2e3,ga=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,nr=Math.PI/180,lr=180/Math.PI;function ri(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Kl(n,t){return(n%t+t)%t}function om(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function am(n,t,e){return n!==t?(e-n)/(t-n):0}function Fr(n,t,e){return(1-e)*n+e*t}function cm(n,t,e,i){return Fr(n,t,1-Math.exp(-e*i))}function lm(n,t=1){return t-Math.abs(Kl(n,t*2)-t)}function hm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function fm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function dm(n,t){return n+Math.random()*(t-n)}function pm(n){return n*(.5-Math.random())}function mm(n){n!==void 0&&(Lu=n);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(n){return n*nr}function xm(n){return n*lr}function fl(n){return(n&n-1)===0&&n!==0}function _m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function xa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ym(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*f,a*h);break;case"YZY":n.set(l*f,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*f,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*d,a*h);break;case"YXY":n.set(l*d,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ue={DEG2RAD:nr,RAD2DEG:lr,generateUUID:ri,clamp:Ke,euclideanModulo:Kl,mapLinear:om,inverseLerp:am,lerp:Fr,damp:cm,pingpong:lm,smoothstep:hm,smootherstep:um,randInt:fm,randFloat:dm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:fl,ceilPowerOfTwo:_m,floorPowerOfTwo:xa,setQuaternionFromProperEuler:ym,normalize:ae,denormalize:si},gt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*g+a*_+l*S,r[6]=o*m+a*v+l*T,r[1]=h*x+c*y+u*w,r[4]=h*g+c*_+u*S,r[7]=h*m+c*v+u*T,r[2]=f*x+d*y+p*w,r[5]=f*g+d*_+p*S,r[8]=f*m+d*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,f=a*l-c*r,d=h*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new Ht;function qf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vm(){let n=_a("canvas");return n.style.display="block",n}var Uu={};function Or(n){n in Uu||(Uu[n]=!0,console.warn(n))}var Du=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nu=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Po={[Ti]:{transfer:da,primaries:pa,toReference:n=>n,fromReference:n=>n},[me]:{transfer:ve,primaries:pa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ja]:{transfer:da,primaries:ma,toReference:n=>n.applyMatrix3(Nu),fromReference:n=>n.applyMatrix3(Du)},[$l]:{transfer:ve,primaries:ma,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Nu),fromReference:n=>n.applyMatrix3(Du).convertLinearToSRGB()}},Mm=new Set([Ti,Ja]),ce={enabled:!0,_workingColorSpace:Ti,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Mm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Po[t].toReference,s=Po[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Po[n].primaries},getTransfer:function(n){return n===Un?da:Po[n].transfer}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ic(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,ya=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Us===void 0&&(Us=_a("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ir(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ir(e[i]/255)*255):e[i]=ir(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bm=0,va=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=ri(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sm=0,Dn=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Ln,o=Wr,a=Zn,l=Hi,h=n.DEFAULT_ANISOTROPY,c=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ri(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===ls?me:Un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hr:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hr:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===me?ls:Hf}set encoding(t){Or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ls?me:Un}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Nf;Dn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(d+1)/2,w=(m+1)/2,S=(c+f)/4,T=(u+x)/4,P=(p+g)/4;return _>v&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=T/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=P/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=P/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-c)/y,this.w=Math.acos((h+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ls?me:Un),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new va(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends dl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ma=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pl=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||h!==d||c!==p){let g=1-a,m=l*f+h*d+c*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let w=Math.sqrt(_),S=Math.atan2(w,m*y);g=Math.sin(g*S)/w,a=Math.sin(a*S)/w}let v=a*y;if(l=l*g+f*v,h=h*g+d*v,c=c*g+p*v,u=u*g+x*v,g===1-a){let w=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=w,h*=w,c*=w,u*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*d-h*f,t[e+1]=l*p+c*f+h*u-a*d,t[e+2]=h*p+c*d+a*f-l*u,t[e+3]=c*p-a*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"YZX":this._x=f*c*u+h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u-f*d*p;break;case"XZY":this._x=f*c*u-h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uc=new L,zu=new wn,Nn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Io.copy(i.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),Lo.subVectors(this.max,Cr),Ds.subVectors(t.a,Cr),Ns.subVectors(t.b,Cr),zs.subVectors(t.c,Cr),Li.subVectors(Ns,Ds),Ui.subVectors(zs,Ns),ts.subVectors(Ds,zs);let e=[0,-Li.z,Li.y,0,-Ui.z,Ui.y,0,-ts.z,ts.y,Li.z,0,-Li.x,Ui.z,0,-Ui.x,ts.z,0,-ts.x,-Li.y,Li.x,0,-Ui.y,Ui.x,0,-ts.y,ts.x,0];return!Dc(e,Ds,Ns,zs,Lo)||(e=[1,0,0,0,1,0,0,0,1],!Dc(e,Ds,Ns,zs,Lo))?!1:(Uo.crossVectors(Li,Ui),e=[Uo.x,Uo.y,Uo.z],Dc(e,Ds,Ns,zs,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},xi=[new L,new L,new L,new L,new L,new L,new L,new L],Wn=new L,Io=new Nn,Ds=new L,Ns=new L,zs=new L,Li=new L,Ui=new L,ts=new L,Cr=new L,Lo=new L,Uo=new L,es=new L;function Dc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){es.fromArray(n,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),h=e.dot(es),c=i.dot(es);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var wm=new Nn,Rr=new L,Nc=new L,oi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Nc)),this.expandByPoint(Rr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new L,zc=new L,Do=new L,Di=new L,Fc=new L,No=new L,Oc=new L,Ai=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=Di.dot(this.direction),l=-Di.dot(Do),h=Di.lengthSq(),c=Math.abs(1-o*o),u,f,d,p;if(c>0)if(u=o*l-a,f=o*a-l,p=r*c,u>=0)if(f>=-p)if(f<=p){let x=1/c;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(Do,f),d}intersectSphere(t,e){_i.subVectors(t.center,this.origin);let i=_i.dot(this.direction),s=_i.dot(_i)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,i,s,r){Fc.subVectors(e,t),No.subVectors(i,t),Oc.crossVectors(Fc,No);let o=this.direction.dot(Oc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(No.crossVectors(Di,No));if(l<0)return null;let h=a*this.direction.dot(Fc.cross(Di));if(h<0||l+h>o)return null;let c=-a*Di.dot(Oc);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class n{constructor(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=f-x*h,e[9]=-a*l,e[2]=x-f*h,e[6]=p+d*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=p*h-d,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=d*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=o*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tm,t,Em)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ni.crossVectors(i,bn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ni.crossVectors(i,bn)),Ni.normalize(),zo.crossVectors(bn,Ni),s[0]=Ni.x,s[4]=zo.x,s[8]=bn.x,s[1]=Ni.y,s[5]=zo.y,s[9]=bn.y,s[2]=Ni.z,s[6]=zo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],v=i[11],w=i[15],S=s[0],T=s[4],P=s[8],M=s[12],b=s[1],D=s[5],F=s[9],$=s[13],E=s[2],N=s[6],W=s[10],Z=s[14],k=s[3],U=s[7],z=s[11],O=s[15];return r[0]=o*S+a*b+l*E+h*k,r[4]=o*T+a*D+l*N+h*U,r[8]=o*P+a*F+l*W+h*z,r[12]=o*M+a*$+l*Z+h*O,r[1]=c*S+u*b+f*E+d*k,r[5]=c*T+u*D+f*N+d*U,r[9]=c*P+u*F+f*W+d*z,r[13]=c*M+u*$+f*Z+d*O,r[2]=p*S+x*b+g*E+m*k,r[6]=p*T+x*D+g*N+m*U,r[10]=p*P+x*F+g*W+m*z,r[14]=p*M+x*$+g*Z+m*O,r[3]=y*S+_*b+v*E+w*k,r[7]=y*T+_*D+v*N+w*U,r[11]=y*P+_*F+v*W+w*z,r[15]=y*M+_*$+v*Z+w*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*h*u-r*a*f+i*h*f+s*a*d-i*l*d)+x*(+e*l*d-e*h*f+r*o*f-s*o*d+s*h*c-r*l*c)+g*(+e*h*u-e*a*d-r*o*u+i*o*d+r*a*c-i*h*c)+m*(-s*a*c-e*l*u+e*a*f+s*o*u-i*o*f+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*h-x*f*h+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*h-c*g*h-p*l*d+o*g*d+c*l*m-o*f*m,v=c*x*h-p*u*h+p*a*d-o*x*d-c*a*m+o*u*m,w=p*u*l-c*x*l-p*a*f+o*x*f+c*a*g-o*u*g,S=e*y+i*_+s*v+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*T,t[2]=(a*g*r-x*l*r+x*s*h-i*g*h-a*s*m+i*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*h+i*f*h+a*s*d-i*l*d)*T,t[4]=_*T,t[5]=(c*g*r-p*f*r+p*s*d-e*g*d-c*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*h+e*g*h+o*s*m-e*l*m)*T,t[7]=(o*f*r-c*l*r+c*s*h-e*f*h-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(p*u*r-c*x*r-p*i*d+e*x*d+c*i*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*i*h-e*x*h-o*i*m+e*a*m)*T,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*d-e*a*d)*T,t[12]=w*T,t[13]=(c*x*s-p*u*s+p*i*f-e*x*f-c*i*g+e*u*g)*T,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,f=r*h,d=r*c,p=r*u,x=o*c,g=o*u,m=a*u,y=l*h,_=l*c,v=l*u,w=i.x,S=i.y,T=i.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let h=1/r,c=1/o,u=1/a;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=c,Xn.elements[5]*=c,Xn.elements[6]*=c,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=wi){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===wi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ga)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=wi){let l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),f=(e+t)*h,d=(i+s)*c,p,x;if(a===wi)p=(o+r)*u,x=-2*u;else if(a===ga)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new L,Xn=new ne,Tm=new L(0,0,0),Em=new L(1,1,1),Ni=new L,zo=new L,bn=new L,Fu=new ne,Ou=new wn,ba=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ba.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Bu=new L,Os=new wn,yi=new ne,Fo=new L,Pr=new L,Cm=new L,Rm=new wn,ku=new L(1,0,0),Vu=new L(0,1,0),Gu=new L(0,0,1),Pm={type:"added"},Im={type:"removed"},he=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new ba,i=new wn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ht}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Vu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Vu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fo.copy(t):Fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Pr,Fo,this.up):yi.lookAt(Fo,Pr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(yi),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};he.DEFAULT_UP=new L(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new L,vi=new L,Bc=new L,Mi=new L,Bs=new L,ks=new L,Hu=new L,kc=new L,Vc=new L,Gc=new L,Oo=!1,Bi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),vi.subVectors(i,e),Bc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(vi),l=qn.dot(Bc),h=vi.dot(vi),c=vi.dot(Bc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-a*c)*f,p=(o*c-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(t,e,i,s,r,o,a,l){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),vi.subVectors(t,e),qn.cross(vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Oo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oo=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,i),ks.subVectors(r,i),kc.subVectors(t,i);let l=Bs.dot(kc),h=ks.dot(kc);if(l<=0&&h<=0)return e.copy(i);Vc.subVectors(t,s);let c=Bs.dot(Vc),u=ks.dot(Vc);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Bs,o);Gc.subVectors(t,r);let d=Bs.dot(Gc),p=ks.dot(Gc);if(p>=0&&d<=p)return e.copy(r);let x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(ks,a);let g=c*p-d*u;if(g<=0&&u-c>=0&&d-p>=0)return Hu.subVectors(r,s),a=(u-c)/(u-c+(d-p)),e.copy(s).addScaledVector(Hu,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Hc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Kl(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hc(o,r,t+1/3),this.g=Hc(o,r,t),this.b=Hc(o,r,t-1/3)}return ce.toWorkingColorSpace(this,s),this}setStyle(t,e=me){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let i=Yf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=Ic(t.r),this.g=Ic(t.g),this.b=Ic(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return ce.fromWorkingColorSpace(en.copy(this),t),Math.round(Ke(en.r*255,0,255))*65536+Math.round(Ke(en.g*255,0,255))*256+Math.round(Ke(en.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(en.copy(this),e);let i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=me){ce.fromWorkingColorSpace(en.copy(this),t);let e=en.r,i=en.g,s=en.b;return t!==me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Bo);let i=Fr(zi.h,Bo.h,e),s=Fr(zi.s,Bo.s,e),r=Fr(zi.l,Bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Ut;Ut.NAMES=Yf;var Lm=0,ai=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Vi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==ol&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ha&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ge=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new L,ko=new gt,Me=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=si(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hl&&(t.usage=this.usage),t}};var Sa=class extends Me{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends Me{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends Me{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Um=0,In=new ne,Wc=new he,Vs=new L,Sn=new Nn,Ir=new Nn,qe=new L,ee=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qf(t)?wa:Sa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(Sn.min,Ir.min),Sn.expandByPoint(qe),qe.addVectors(Sn.max,Ir.max),Sn.expandByPoint(qe)):(Sn.expandByPoint(Ir.min),Sn.expandByPoint(Ir.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)qe.fromBufferAttribute(a,h),l&&(Vs.fromBufferAttribute(t,h),qe.add(Vs)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let b=0;b<a;b++)h[b]=new L,c[b]=new L;let u=new L,f=new L,d=new L,p=new gt,x=new gt,g=new gt,m=new L,y=new L;function _(b,D,F){u.fromArray(s,b*3),f.fromArray(s,D*3),d.fromArray(s,F*3),p.fromArray(o,b*2),x.fromArray(o,D*2),g.fromArray(o,F*2),f.sub(u),d.sub(u),x.sub(p),g.sub(p);let $=1/(x.x*g.y-g.x*x.y);isFinite($)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar($),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar($),h[b].add(m),h[D].add(m),h[F].add(m),c[b].add(y),c[D].add(y),c[F].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:i.length}]);for(let b=0,D=v.length;b<D;++b){let F=v[b],$=F.start,E=F.count;for(let N=$,W=$+E;N<W;N+=3)_(i[N+0],i[N+1],i[N+2])}let w=new L,S=new L,T=new L,P=new L;function M(b){T.fromArray(r,b*3),P.copy(T);let D=h[b];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),S.crossVectors(P,D);let $=S.dot(c[b])<0?-1:1;l[b*4]=w.x,l[b*4+1]=w.y,l[b*4+2]=w.z,l[b*4+3]=$}for(let b=0,D=v.length;b<D;++b){let F=v[b],$=F.start,E=F.count;for(let N=$,W=$+E;N<W;N+=3)M(i[N+0]),M(i[N+1]),M(i[N+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,f=new h.constructor(l.length*c),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let m=0;m<c;m++)f[p++]=h[d++]}return new Me(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wu=new ne,ns=new Ai,Vo=new oi,Xu=new L,Gs=new L,Hs=new L,Ws=new L,Xc=new L,Go=new L,Ho=new gt,Wo=new gt,Xo=new gt,qu=new L,Yu=new L,Zu=new L,qo=new L,Yo=new L,Rt=class extends he{constructor(t=new ee,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Xc.fromBufferAttribute(u,t),o?Go.addScaledVector(Xc,c):Go.addScaledVector(Xc.sub(e),c))}e.add(Go)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Vo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Vo,Xu)===null||ns.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Wu),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=Zo(this,m,t,i,h,c,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Zo(this,o,t,i,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,w=_;v<w;v+=3){let S=v,T=v+1,P=v+2;s=Zo(this,m,t,i,h,c,u,S,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Zo(this,o,t,i,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dm(n,t,e,i,s,r,o,a){let l;if(t.side===gn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;Yo.copy(a),Yo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Yo);return h<e.near||h>e.far?null:{distance:h,point:Yo.clone(),object:n}}function Zo(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Gs),n.getVertexPosition(l,Hs),n.getVertexPosition(h,Ws);let c=Dm(n,t,e,i,Gs,Hs,Ws,qo);if(c){s&&(Ho.fromBufferAttribute(s,a),Wo.fromBufferAttribute(s,l),Xo.fromBufferAttribute(s,h),c.uv=Bi.getInterpolation(qo,Gs,Hs,Ws,Ho,Wo,Xo,new gt)),r&&(Ho.fromBufferAttribute(r,a),Wo.fromBufferAttribute(r,l),Xo.fromBufferAttribute(r,h),c.uv1=Bi.getInterpolation(qo,Gs,Hs,Ws,Ho,Wo,Xo,new gt),c.uv2=c.uv1),o&&(qu.fromBufferAttribute(o,a),Yu.fromBufferAttribute(o,l),Zu.fromBufferAttribute(o,h),c.normal=Bi.getInterpolation(qo,Gs,Hs,Ws,qu,Yu,Zu,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new L,materialIndex:0};Bi.getNormal(Gs,Hs,Ws,u.normal),c.face=u}return c}var Be=class n extends ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2));function p(x,g,m,y,_,v,w,S,T,P,M){let b=v/T,D=w/P,F=v/2,$=w/2,E=S/2,N=T+1,W=P+1,Z=0,k=0,U=new L;for(let z=0;z<W;z++){let O=z*D-$;for(let B=0;B<N;B++){let A=B*b-F;U[x]=A*y,U[g]=O*_,U[m]=E,h.push(U.x,U.y,U.z),U[x]=0,U[g]=0,U[m]=S>0?1:-1,c.push(U.x,U.y,U.z),u.push(B/T),u.push(1-z/P),Z+=1}}for(let z=0;z<P;z++)for(let O=0;O<T;O++){let B=f+O+N*z,A=f+O+N*(z+1),V=f+(O+1)+N*(z+1),J=f+(O+1)+N*z;l.push(B,A,J),l.push(A,V,J),k+=6}a.addGroup(d,k,M),d+=k,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Nm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zf(n){return n.getRenderTarget()===null?n.outputColorSpace:ce.workingColorSpace}var zm={clone:hr,merge:ln},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ta=class extends he{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},je=class extends Ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,qs=1,ml=class extends he{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new je(Xs,qs,t,e);r.layers=this.layers,this.add(r);let o=new je(Xs,qs,t,e);o.layers=this.layers,this.add(o);let a=new je(Xs,qs,t,e);a.layers=this.layers,this.add(a);let l=new je(Xs,qs,t,e);l.layers=this.layers,this.add(l);let h=new je(Xs,qs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ea=class extends Dn{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gl=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ls?me:Un),this.texture=new Ea(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:ki});r.uniforms.tEquirect.value=e;let o=new Rt(s,r),a=e.minFilter;return e.minFilter===Wr&&(e.minFilter=Ln),new ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},qc=new L,Bm=new L,km=new Ht,Si=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=qc.subVectors(i,e).cross(Bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||km.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new oi,Jo=new L,Yr=class{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(i[0].setComponents(l-r,f-h,g-d,v-m).normalize(),i[1].setComponents(l+r,f+h,g+d,v+m).normalize(),i[2].setComponents(l+o,f+c,g+p,v+y).normalize(),i[3].setComponents(l-o,f-c,g-p,v-y).normalize(),i[4].setComponents(l-a,f-u,g-x,v-_).normalize(),e===wi)i[5].setComponents(l+a,f+u,g+x,v+_).normalize();else if(e===ga)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Jo.x=s.normal.x>0?t.max.x:t.min.x,Jo.y=s.normal.y>0?t.max.y:t.min.y,Jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vm(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,c){let u=h.array,f=h.usage,d=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,f),h.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,c,u){let f=c.array,d=c._updateRange,p=c.updateRanges;if(n.bindBuffer(u,h),d.count===-1&&p.length===0&&n.bufferSubData(u,0,f),p.length!==0){for(let x=0,g=p.length;x<g;x++){let m=p[x];e?n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}c.clearUpdateRanges()}d.count!==-1&&(e?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let f=i.get(h);(!f||f.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);if(u===void 0)i.set(h,s(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:o,remove:a,update:l}}var un=class n extends ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<c;m++){let y=m*f-o;for(let _=0;_<h;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+h*m,v=y+h*(m+1),w=y+1+h*(m+1),S=y+1+h*m;d.push(_,v,S),d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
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
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,n0=`#ifdef USE_BUMPMAP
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`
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
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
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
#endif`,V0=`struct PhysicalMaterial {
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
}`,G0=`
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Z0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,J0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,K0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,Zg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,$g=`#define DISTANCE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,ax=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,lx=`#define PHONG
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
}`,hx=`#define PHONG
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
}`,ux=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,dx=`#define TOON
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
}`,px=`#define TOON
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
}`,mx=`uniform float size;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Gm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:n0,clipping_planes_fragment:i0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:c0,color_pars_vertex:l0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:_0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:M0,envmap_pars_fragment:b0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:N0,envmap_vertex:w0,fog_vertex:T0,fog_pars_vertex:E0,fog_fragment:A0,fog_pars_fragment:C0,gradientmap_pars_fragment:R0,lightmap_fragment:P0,lightmap_pars_fragment:I0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:U0,lights_pars_begin:D0,lights_toon_fragment:z0,lights_toon_pars_fragment:F0,lights_phong_fragment:O0,lights_phong_pars_fragment:B0,lights_physical_fragment:k0,lights_physical_pars_fragment:V0,lights_fragment_begin:G0,lights_fragment_maps:H0,lights_fragment_end:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:Y0,logdepthbuf_vertex:Z0,map_fragment:J0,map_pars_fragment:$0,map_particle_fragment:K0,map_particle_pars_fragment:j0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:cg,normal_vertex:lg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:vg,roughnessmap_fragment:Mg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:wg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Ag,skinning_pars_vertex:Cg,skinning_vertex:Rg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Lg,tonemapping_fragment:Ug,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:zg,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:kg,background_vert:Vg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:Yg,depth_frag:Zg,distanceRGBA_vert:Jg,distanceRGBA_frag:$g,equirect_vert:Kg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:tx,meshbasic_vert:ex,meshbasic_frag:nx,meshlambert_vert:ix,meshlambert_frag:sx,meshmatcap_vert:rx,meshmatcap_frag:ox,meshnormal_vert:ax,meshnormal_frag:cx,meshphong_vert:lx,meshphong_frag:hx,meshphysical_vert:ux,meshphysical_frag:fx,meshtoon_vert:dx,meshtoon_frag:px,points_vert:mx,points_frag:gx,shadow_vert:xx,shadow_frag:_x,sprite_vert:yx,sprite_frag:vx},mt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},ii={basic:{uniforms:ln([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ln([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ln([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ln([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ln([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ln([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ln([mt.points,mt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ln([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ln([mt.common,mt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ln([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ln([mt.sprite,mt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:ln([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:ln([mt.lights,mt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};ii.physical={uniforms:ln([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var $o={r:0,b:0,g:0};function Mx(n,t,e,i,s,r,o){let a=new Ut(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function p(g,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),y=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Za)?(c===void 0&&(c=new Rt(new Be(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:hr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ce.getTransfer(_.colorSpace)!==ve,(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Rt(new un(2,2),new Ci({name:"BackgroundMaterial",uniforms:hr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ce.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,m){g.getRGB($o,Zf(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,x(a,l)},render:p}}function bx(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=g(null),h=l,c=!1;function u(E,N,W,Z,k){let U=!1;if(o){let z=x(Z,W,N);h!==z&&(h=z,d(h.object)),U=m(E,Z,W,k),U&&y(E,Z,W,k)}else{let z=N.wireframe===!0;(h.geometry!==Z.id||h.program!==W.id||h.wireframe!==z)&&(h.geometry=Z.id,h.program=W.id,h.wireframe=z,U=!0)}k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(U||c)&&(c=!1,P(E,N,W,Z),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(E){return i.isWebGL2?n.bindVertexArray(E):r.bindVertexArrayOES(E)}function p(E){return i.isWebGL2?n.deleteVertexArray(E):r.deleteVertexArrayOES(E)}function x(E,N,W){let Z=W.wireframe===!0,k=a[E.id];k===void 0&&(k={},a[E.id]=k);let U=k[N.id];U===void 0&&(U={},k[N.id]=U);let z=U[Z];return z===void 0&&(z=g(f()),U[Z]=z),z}function g(E){let N=[],W=[],Z=[];for(let k=0;k<s;k++)N[k]=0,W[k]=0,Z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:Z,object:E,attributes:{},index:null}}function m(E,N,W,Z){let k=h.attributes,U=N.attributes,z=0,O=W.getAttributes();for(let B in O)if(O[B].location>=0){let V=k[B],J=U[B];if(J===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;z++}return h.attributesNum!==z||h.index!==Z}function y(E,N,W,Z){let k={},U=N.attributes,z=0,O=W.getAttributes();for(let B in O)if(O[B].location>=0){let V=U[B];V===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(V=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(V=E.instanceColor));let J={};J.attribute=V,V&&V.data&&(J.data=V.data),k[B]=J,z++}h.attributes=k,h.attributesNum=z,h.index=Z}function _(){let E=h.newAttributes;for(let N=0,W=E.length;N<W;N++)E[N]=0}function v(E){w(E,0)}function w(E,N){let W=h.newAttributes,Z=h.enabledAttributes,k=h.attributeDivisors;W[E]=1,Z[E]===0&&(n.enableVertexAttribArray(E),Z[E]=1),k[E]!==N&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,N),k[E]=N)}function S(){let E=h.newAttributes,N=h.enabledAttributes;for(let W=0,Z=N.length;W<Z;W++)N[W]!==E[W]&&(n.disableVertexAttribArray(W),N[W]=0)}function T(E,N,W,Z,k,U,z){z===!0?n.vertexAttribIPointer(E,N,W,k,U):n.vertexAttribPointer(E,N,W,Z,k,U)}function P(E,N,W,Z){if(i.isWebGL2===!1&&(E.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let k=Z.attributes,U=W.getAttributes(),z=N.defaultAttributeValues;for(let O in U){let B=U[O];if(B.location>=0){let A=k[O];if(A===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(A=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(A=E.instanceColor)),A!==void 0){let V=A.normalized,J=A.itemSize,et=e.get(A);if(et===void 0)continue;let q=et.buffer,Q=et.type,X=et.bytesPerElement,it=i.isWebGL2===!0&&(Q===n.INT||Q===n.UNSIGNED_INT||A.gpuType===zf);if(A.isInterleavedBufferAttribute){let st=A.data,H=st.stride,It=A.offset;if(st.isInstancedInterleavedBuffer){for(let ht=0;ht<B.locationSize;ht++)w(B.location+ht,st.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ht=0;ht<B.locationSize;ht++)v(B.location+ht);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ht=0;ht<B.locationSize;ht++)T(B.location+ht,J/B.locationSize,Q,V,H*X,(It+J/B.locationSize*ht)*X,it)}else{if(A.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)w(B.location+st,A.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let st=0;st<B.locationSize;st++)v(B.location+st);n.bindBuffer(n.ARRAY_BUFFER,q);for(let st=0;st<B.locationSize;st++)T(B.location+st,J/B.locationSize,Q,V,J*X,J/B.locationSize*st*X,it)}}else if(z!==void 0){let V=z[O];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(B.location,V);break;case 3:n.vertexAttrib3fv(B.location,V);break;case 4:n.vertexAttrib4fv(B.location,V);break;default:n.vertexAttrib1fv(B.location,V)}}}}S()}function M(){F();for(let E in a){let N=a[E];for(let W in N){let Z=N[W];for(let k in Z)p(Z[k].object),delete Z[k];delete N[W]}delete a[E]}}function b(E){if(a[E.id]===void 0)return;let N=a[E.id];for(let W in N){let Z=N[W];for(let k in Z)p(Z[k].object),delete Z[k];delete N[W]}delete a[E.id]}function D(E){for(let N in a){let W=a[N];if(W[E.id]===void 0)continue;let Z=W[E.id];for(let k in Z)p(Z[k].object),delete Z[k];delete W[E.id]}}function F(){$(),c=!0,h!==l&&(h=l,d(h.object))}function $(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:F,resetDefaultState:$,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function Sx(n,t,e,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,u){n.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,f){if(f===0)return;let d,p;if(s)d=n,p="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,c,u,f),e.update(u,r,f)}function h(c,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f;p++)this.render(c[p],u[p]);else{d.multiDrawArraysWEBGL(r,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function wx(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,v=o||t.has("OES_texture_float"),w=_&&v,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:w,maxSamples:S}}function Tx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Si,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?c(null):h();else{let y=r?0:i,_=y*4,v=m.clippingState||null;l.value=v,v=c(p,f,_,d);for(let w=0;w!==_;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ex(n){let t=new WeakMap;function e(o,a){return a===al?o.mapping=or:a===cl&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===al||a===cl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new gl(l.height/2);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ci=class extends Ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qs=4,Ju=[.125,.215,.35,.446,.526,.582],os=20,Yc=new ci,$u=new Ut,Zc=null,Jc=0,$c=0,ss=(1+Math.sqrt(5))/2,Ys=1/ss,Ku=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,ss,Ys),new L(0,ss,-Ys),new L(Ys,0,ss),new L(-Ys,0,ss),new L(ss,Ys,0),new L(-ss,Ys,0)],Aa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,Jc,$c),t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Xr,format:Zn,colorSpace:Ti,depthBuffer:!1},s=ju(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ju(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(r)),this._blurMaterial=Cx(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Yc)}_sceneToCubeUV(t,e,i,s){let a=new je(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor($u),c.toneMapping=Gi,c.autoClear=!1;let d=new ge({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),p=new Rt(new Be,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy($u),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let _=this._cubeSize;Ko(s,y*_,m>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(p,a),c.render(t,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ko(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Yc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ku[(s-1)%Ku.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Rt(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*os-1),x=r/p,g=isFinite(r)?1+Math.floor(c*x):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let m=[],y=0;for(let T=0;T<os;++T){let P=T/x,M=Math.exp(-P*P/2);m.push(M),T===0?y+=M:T<g&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let v=this._sizeLods[s],w=3*v*(s>_-Qs?s-_+Qs:0),S=4*(this._cubeSize-v);Ko(e,w,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Yc)}};function Ax(n){let t=[],e=[],i=[],s=n,r=n-Qs+1+Ju.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Qs?l=Ju[o-n+Qs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),_=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,P=S>2?0:-1,M=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(M,x*p*S),_.set(f,g*p*S);let b=[S,S,S,S,S,S];v.set(b,m*p*S)}let w=new ee;w.setAttribute("position",new Me(y,x)),w.setAttribute("uv",new Me(_,g)),w.setAttribute("faceIndex",new Me(v,m)),t.push(w),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ju(n,t,e){let i=new Ei(n,t,e);return i.texture.mapping=Za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ko(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Cx(n,t,e){let i=new Float32Array(os),s=new L(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Qu(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tf(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function Rx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===al||l===cl,c=l===or||l===ar;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Aa(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||c&&u&&s(u)){e===null&&(e=new Aa(n));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Px(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ix(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let w=y[_+0],S=y[_+1],T=y[_+2];f.push(w,S,S,T,T,w)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let w=_+0,S=_+1,T=_+2;f.push(w,S,S,T,T,w)}}else return;let g=new(qf(f)?wa:Sa)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function Lx(n,t,e,i){let s=i.isWebGL2,r;function o(d){r=d}let a,l;function h(d){a=d.type,l=d.bytesPerElement}function c(d,p){n.drawElements(r,p,a,d*l),e.update(p,r,1)}function u(d,p,x){if(x===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,d*l,x),e.update(p,r,x)}function f(d,p,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(d[m]/l,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,d,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function Ux(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dx(n,t){return n[0]-t[0]}function Nx(n,t){return Math.abs(t[1])-Math.abs(n[1])}function zx(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ye,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,u){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,x=r.get(c);if(x===void 0||x.count!==p){let E=function(){F.dispose(),r.delete(c),c.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let y=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],S=c.morphAttributes.normal||[],T=c.morphAttributes.color||[],P=0;y===!0&&(P=1),_===!0&&(P=2),v===!0&&(P=3);let M=c.attributes.position.count*P,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*b*4*p),F=new Ma(D,M,b,p);F.type=Oi,F.needsUpdate=!0;let $=P*4;for(let N=0;N<p;N++){let W=w[N],Z=S[N],k=T[N],U=M*b*4*N;for(let z=0;z<W.count;z++){let O=z*$;y===!0&&(o.fromBufferAttribute(W,z),D[U+O+0]=o.x,D[U+O+1]=o.y,D[U+O+2]=o.z,D[U+O+3]=0),_===!0&&(o.fromBufferAttribute(Z,z),D[U+O+4]=o.x,D[U+O+5]=o.y,D[U+O+6]=o.z,D[U+O+7]=0),v===!0&&(o.fromBufferAttribute(k,z),D[U+O+8]=o.x,D[U+O+9]=o.y,D[U+O+10]=o.z,D[U+O+11]=k.itemSize===4?o.w:1)}}x={count:p,texture:F,size:new gt(M,b)},r.set(c,x),c.addEventListener("dispose",E)}let g=0;for(let y=0;y<f.length;y++)g+=f[y];let m=c.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,p=i[c.id];if(p===void 0||p.length!==d){p=[];for(let _=0;_<d;_++)p[_]=[_,0];i[c.id]=p}for(let _=0;_<d;_++){let v=p[_];v[0]=_,v[1]=f[_]}p.sort(Nx);for(let _=0;_<8;_++)_<d&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Dx);let x=c.morphAttributes.position,g=c.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=a[_],w=v[0],S=v[1];w!==Number.MAX_SAFE_INTEGER&&S?(x&&c.getAttribute("morphTarget"+_)!==x[w]&&c.setAttribute("morphTarget"+_,x[w]),g&&c.getAttribute("morphNormal"+_)!==g[w]&&c.setAttribute("morphNormal"+_,g[w]),s[_]=S,m+=S):(x&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),g&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let y=c.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Fx(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Ca=class extends Dn{constructor(t,e,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:cs,c!==cs&&c!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===cs&&(i=Fi),i===void 0&&c===cr&&(i=as),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$f=new Dn,Kf=new Ca(1,1);Kf.compareFunction=Xf;var jf=new Ma,Qf=new pl,td=new Ea,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $a(n,t){let e=nf[t];e===void 0&&(e=new Int32Array(t),nf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ox(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function Gx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),Ve(e,i)}}function Hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;rf.set(i),n.uniformMatrix3fv(this.addr,!1,rf),Ve(e,i)}}function Wx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;sf.set(i),n.uniformMatrix4fv(this.addr,!1,sf),Ve(e,i)}}function Xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function Zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Jx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Kx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Qx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Kf:$f;e.setTexture2D(t||r,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qf,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||td,s)}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jf,s)}function i_(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return kx;case 35666:return Vx;case 35674:return Gx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(n,t){n.uniform1fv(this.addr,t)}function r_(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function o_(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function c_(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function h_(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function u_(n,t){n.uniform1iv(this.addr,t)}function f_(n,t){n.uniform2iv(this.addr,t)}function d_(n,t){n.uniform3iv(this.addr,t)}function p_(n,t){n.uniform4iv(this.addr,t)}function m_(n,t){n.uniform1uiv(this.addr,t)}function g_(n,t){n.uniform2uiv(this.addr,t)}function x_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function y_(n,t,e){let i=this.cache,s=t.length,r=$a(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$f,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=$a(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=$a(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||td,r[o])}function b_(n,t,e){let i=this.cache,s=t.length,r=$a(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jf,r[o])}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var xl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},_l=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function af(n,t){n.seq.push(t),n.map[t.id]=t}function w_(n,t,e){let i=n.name,s=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),o=Kc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){af(e,h===void 0?new xl(a,n,t):new _l(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new yl(a),af(e,u)),e=u}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);w_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function cf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var T_=37297,E_=0;function A_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function C_(n){let t=ce.getPrimaries(ce.workingColorSpace),e=ce.getPrimaries(n),i;switch(t===e?i="":t===ma&&e===pa?i="LinearDisplayP3ToLinearSRGB":t===pa&&e===ma&&(i="LinearSRGBToLinearDisplayP3"),n){case Ti:case Ja:return[i,"LinearTransferOETF"];case me:case $l:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function lf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A_(n.getShaderSource(t),o)}else return s}function R_(n,t){let e=C_(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function P_(n,t){let e;switch(t){case Np:e="Linear";break;case zp:e="Reinhard";break;case Fp:e="OptimizedCineon";break;case Op:e="ACESFilmic";break;case kp:e="AgX";break;case Bp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function I_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(tr).join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(tr).join(`
`)}function U_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function tr(n){return n!==""}function hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(n){return n.replace(N_,F_)}var z_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function F_(n,t){let e=Yt[t];if(e===void 0){let i=z_.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}var O_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(n){return n.replace(O_,B_)}function B_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function k_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function V_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function H_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Df:t="ENVMAP_BLENDING_MULTIPLY";break;case Up:t="ENVMAP_BLENDING_MIX";break;case Dp:t="ENVMAP_BLENDING_ADD";break}return t}function W_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function X_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=k_(e),h=V_(e),c=G_(e),u=H_(e),f=W_(e),d=e.isWebGL2?"":I_(e),p=L_(e),x=U_(r),g=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tr).join(`
`),m.length>0&&(m+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(tr).join(`
`),y.length>0&&(y+=`
`)):(m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),y=[d,df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gi?"#define TONE_MAPPING":"",e.toneMapping!==Gi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Gi?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=vl(o),o=hf(o,e),o=uf(o,e),a=vl(a),a=hf(a,e),a=uf(a,e),o=ff(o),a=ff(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+o,w=_+y+a,S=cf(s,s.VERTEX_SHADER,v),T=cf(s,s.FRAGMENT_SHADER,w);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(F){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(g).trim(),E=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(T).trim(),W=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,T);else{let k=lf(s,S,"vertex"),U=lf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+$+`
`+k+`
`+U)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(E===""||N==="")&&(Z=!1);Z&&(F.diagnostics={runnable:W,programLog:$,vertexShader:{log:E,prefix:m},fragmentShader:{log:N,prefix:y}})}s.deleteShader(S),s.deleteShader(T),M=new sr(s,g),b=D_(s,g)}let M;this.getUniforms=function(){return M===void 0&&P(this),M};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,T_)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var q_=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bl(t),e.set(t,i)),i}},bl=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function Y_(n,t,e,i,s,r,o){let a=new qr,l=new Ml,h=[],c=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function g(M,b,D,F,$){let E=F.fog,N=$.geometry,W=M.isMeshStandardMaterial?F.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),k=Z&&Z.mapping===Za?Z.image.height:null,U=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,O=z!==void 0?z.length:0,B=0;N.morphAttributes.position!==void 0&&(B=1),N.morphAttributes.normal!==void 0&&(B=2),N.morphAttributes.color!==void 0&&(B=3);let A,V,J,et;if(U){let on=ii[U];A=on.vertexShader,V=on.fragmentShader}else A=M.vertexShader,V=M.fragmentShader,l.update(M),J=l.getVertexShaderID(M),et=l.getFragmentShaderID(M);let q=n.getRenderTarget(),Q=$.isInstancedMesh===!0,X=$.isBatchedMesh===!0,it=!!M.map,st=!!M.matcap,H=!!Z,It=!!M.aoMap,ht=!!M.lightMap,ft=!!M.bumpMap,dt=!!M.normalMap,Xt=!!M.displacementMap,kt=!!M.emissiveMap,I=!!M.metalnessMap,C=!!M.roughnessMap,K=M.anisotropy>0,at=M.clearcoat>0,ot=M.iridescence>0,lt=M.sheen>0,Ct=M.transmission>0,xt=K&&!!M.anisotropyMap,St=at&&!!M.clearcoatMap,Ft=at&&!!M.clearcoatNormalMap,Jt=at&&!!M.clearcoatRoughnessMap,ct=ot&&!!M.iridescenceMap,oe=ot&&!!M.iridescenceThicknessMap,te=lt&&!!M.sheenColorMap,Vt=lt&&!!M.sheenRoughnessMap,Lt=!!M.specularMap,Et=!!M.specularColorMap,qt=!!M.specularIntensityMap,re=Ct&&!!M.transmissionMap,Ae=Ct&&!!M.thicknessMap,jt=!!M.gradientMap,pt=!!M.alphaMap,G=M.alphaTest>0,_t=!!M.alphaHash,yt=!!M.extensions,Ot=!!N.attributes.uv1,Dt=!!N.attributes.uv2,fe=!!N.attributes.uv3,de=Gi;return M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(de=n.toneMapping),{isWebGL2:c,shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:A,fragmentShader:V,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:X,instancing:Q,instancingColor:Q&&$.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Ti,map:it,matcap:st,envMap:H,envMapMode:H&&Z.mapping,envMapCubeUVHeight:k,aoMap:It,lightMap:ht,bumpMap:ft,normalMap:dt,displacementMap:f&&Xt,emissiveMap:kt,normalMapObjectSpace:dt&&M.normalMapType===jp,normalMapTangentSpace:dt&&M.normalMapType===Wf,metalnessMap:I,roughnessMap:C,anisotropy:K,anisotropyMap:xt,clearcoat:at,clearcoatMap:St,clearcoatNormalMap:Ft,clearcoatRoughnessMap:Jt,iridescence:ot,iridescenceMap:ct,iridescenceThicknessMap:oe,sheen:lt,sheenColorMap:te,sheenRoughnessMap:Vt,specularMap:Lt,specularColorMap:Et,specularIntensityMap:qt,transmission:Ct,transmissionMap:re,thicknessMap:Ae,gradientMap:jt,opaque:M.transparent===!1&&M.blending===Vi,alphaMap:pt,alphaTest:G,alphaHash:_t,combine:M.combine,mapUv:it&&x(M.map.channel),aoMapUv:It&&x(M.aoMap.channel),lightMapUv:ht&&x(M.lightMap.channel),bumpMapUv:ft&&x(M.bumpMap.channel),normalMapUv:dt&&x(M.normalMap.channel),displacementMapUv:Xt&&x(M.displacementMap.channel),emissiveMapUv:kt&&x(M.emissiveMap.channel),metalnessMapUv:I&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:xt&&x(M.anisotropyMap.channel),clearcoatMapUv:St&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(M.sheenRoughnessMap.channel),specularMapUv:Lt&&x(M.specularMap.channel),specularColorMapUv:Et&&x(M.specularColorMap.channel),specularIntensityMapUv:qt&&x(M.specularIntensityMap.channel),transmissionMapUv:re&&x(M.transmissionMap.channel),thicknessMapUv:Ae&&x(M.thicknessMap.channel),alphaMapUv:pt&&x(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(dt||K),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Dt,vertexUv3s:fe,pointsUvs:$.isPoints===!0&&!!N.attributes.uv&&(it||pt),fog:!!E,useFog:M.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:$.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:B,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,useLegacyLights:n._useLegacyLights,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ve,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===le,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:yt&&M.extensions.derivatives===!0,extensionFragDepth:yt&&M.extensions.fragDepth===!0,extensionDrawBuffers:yt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let b=p[M.type],D;if(b){let F=ii[b];D=zm.clone(F.uniforms)}else D=M.uniforms;return D}function w(M,b){let D;for(let F=0,$=h.length;F<$;F++){let E=h[F];if(E.cacheKey===b){D=E,++D.usedTimes;break}}return D===void 0&&(D=new X_(n,b,M,r),h.push(D)),D}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function Z_(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function J_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function pf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function mf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||J_),i.length>1&&i.sort(f||pf),s.length>1&&s.sort(f||pf)}function c(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function $_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new mf,n.set(i,[o])):s>=r.length?(o=new mf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function ty(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ey(n,t){let e=new K_,i=j_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new L);let r=new L,o=new ne,a=new ne;function l(c,u){let f=0,d=0,p=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let x=0,g=0,m=0,y=0,_=0,v=0,w=0,S=0,T=0,P=0,M=0;c.sort(ty);let b=u===!0?Math.PI:1;for(let F=0,$=c.length;F<$;F++){let E=c[F],N=E.color,W=E.intensity,Z=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)f+=N.r*W*b,d+=N.g*W*b,p+=N.b*W*b;else if(E.isLightProbe){for(let U=0;U<9;U++)s.probe[U].addScaledVector(E.sh.coefficients[U],W);M++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity*b),E.castShadow){let z=E.shadow,O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,s.directionalShadow[x]=O,s.directionalShadowMap[x]=k,s.directionalShadowMatrix[x]=E.shadow.matrix,v++}s.directional[x]=U,x++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(N).multiplyScalar(W*b),U.distance=Z,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,s.spot[m]=U;let z=E.shadow;if(E.map&&(s.spotLightMap[T]=E.map,T++,z.updateMatrices(E),E.castShadow&&P++),s.spotLightMatrix[m]=z.matrix,E.castShadow){let O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,s.spotShadow[m]=O,s.spotShadowMap[m]=k,S++}m++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(N).multiplyScalar(W),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),s.rectArea[y]=U,y++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity*b),U.distance=E.distance,U.decay=E.decay,E.castShadow){let z=E.shadow,O=i.get(E);O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,s.pointShadow[g]=O,s.pointShadowMap[g]=k,s.pointShadowMatrix[g]=E.shadow.matrix,w++}s.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(W*b),U.groundColor.copy(E.groundColor).multiplyScalar(W*b),s.hemi[_]=U,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=p;let D=s.hash;(D.directionalLength!==x||D.pointLength!==g||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==_||D.numDirectionalShadows!==v||D.numPointShadows!==w||D.numSpotShadows!==S||D.numSpotMaps!==T||D.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=S+T-P,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=M,D.directionalLength=x,D.pointLength=g,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=_,D.numDirectionalShadows=v,D.numPointShadows=w,D.numSpotShadows=S,D.numSpotMaps=T,D.numLightProbes=M,s.version=Q_++)}function h(c,u){let f=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isDirectionalLight){let w=s.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=s.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=s.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=s.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=s.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:l,setupView:h,state:s}}function gf(n,t){let e=new ey(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function h(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function ny(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new gf(n,t),e.set(r,[l])):o>=a.length?(l=new gf(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Sl=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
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
}`;function ry(n,t,e){let i=new Yr,s=new gt,r=new gt,o=new Ye,a=new Sl({depthPacking:Kp}),l=new wl,h={},c=e.maxTextureSize,u={[Wi]:gn,[gn]:Wi,[le]:le},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ee;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let m=this.type;this.render=function(S,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let $=m!==bi&&this.type===bi,E=m===bi&&this.type!==bi;for(let N=0,W=S.length;N<W;N++){let Z=S[N],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let U=k.getFrameExtents();if(s.multiply(U),r.copy(k.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/U.x),s.x=r.x*U.x,k.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/U.y),s.y=r.y*U.y,k.mapSize.y=r.y)),k.map===null||$===!0||E===!0){let O=this.type!==bi?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new Ei(s.x,s.y,O),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let z=k.getViewportCount();for(let O=0;O<z;O++){let B=k.getViewport(O);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),F.viewport(o),k.updateMatrices(Z,O),i=k.getFrustum(),v(T,P,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===bi&&y(k,P),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,D)};function y(S,T){let P=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ei(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(T,null,P,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(T,null,P,d,x,null)}function _(S,T,P,M){let b=null,D=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)b=D;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let F=b.uuid,$=T.uuid,E=h[F];E===void 0&&(E={},h[F]=E);let N=E[$];N===void 0&&(N=b.clone(),E[$]=N,T.addEventListener("dispose",w)),b=N}if(b.visible=T.visible,b.wireframe=T.wireframe,M===bi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=n.properties.get(b);F.light=P}return b}function v(S,T,P,M,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===bi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let $=t.update(S),E=S.material;if(Array.isArray(E)){let N=$.groups;for(let W=0,Z=N.length;W<Z;W++){let k=N[W],U=E[k.materialIndex];if(U&&U.visible){let z=_(S,U,M,b);S.onBeforeShadow(n,S,T,P,$,z,k),n.renderBufferDirect(P,null,$,z,S,k),S.onAfterShadow(n,S,T,P,$,z,k)}}}else if(E.visible){let N=_(S,E,M,b);S.onBeforeShadow(n,S,T,P,$,N,null),n.renderBufferDirect(P,null,$,N,S,null),S.onAfterShadow(n,S,T,P,$,N,null)}}let F=S.children;for(let $=0,E=F.length;$<E;$++)v(F[$],T,P,M,b)}function w(S){S.target.removeEventListener("dispose",w);for(let P in h){let M=h[P],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function oy(n,t,e){let i=e.isWebGL2;function s(){let G=!1,_t=new Ye,yt=null,Ot=new Ye(0,0,0,0);return{setMask:function(Dt){yt!==Dt&&!G&&(n.colorMask(Dt,Dt,Dt,Dt),yt=Dt)},setLocked:function(Dt){G=Dt},setClear:function(Dt,fe,de,We,on){on===!0&&(Dt*=We,fe*=We,de*=We),_t.set(Dt,fe,de,We),Ot.equals(_t)===!1&&(n.clearColor(Dt,fe,de,We),Ot.copy(_t))},reset:function(){G=!1,yt=null,Ot.set(-1,0,0,0)}}}function r(){let G=!1,_t=null,yt=null,Ot=null;return{setTest:function(Dt){Dt?X(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Dt){_t!==Dt&&!G&&(n.depthMask(Dt),_t=Dt)},setFunc:function(Dt){if(yt!==Dt){switch(Dt){case Ep:n.depthFunc(n.NEVER);break;case Ap:n.depthFunc(n.ALWAYS);break;case Cp:n.depthFunc(n.LESS);break;case ha:n.depthFunc(n.LEQUAL);break;case Rp:n.depthFunc(n.EQUAL);break;case Pp:n.depthFunc(n.GEQUAL);break;case Ip:n.depthFunc(n.GREATER);break;case Lp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Dt}},setLocked:function(Dt){G=Dt},setClear:function(Dt){Ot!==Dt&&(n.clearDepth(Dt),Ot=Dt)},reset:function(){G=!1,_t=null,yt=null,Ot=null}}}function o(){let G=!1,_t=null,yt=null,Ot=null,Dt=null,fe=null,de=null,We=null,on=null;return{setTest:function(pe){G||(pe?X(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(pe){_t!==pe&&!G&&(n.stencilMask(pe),_t=pe)},setFunc:function(pe,an,ni){(yt!==pe||Ot!==an||Dt!==ni)&&(n.stencilFunc(pe,an,ni),yt=pe,Ot=an,Dt=ni)},setOp:function(pe,an,ni){(fe!==pe||de!==an||We!==ni)&&(n.stencilOp(pe,an,ni),fe=pe,de=an,We=ni)},setLocked:function(pe){G=pe},setClear:function(pe){on!==pe&&(n.clearStencil(pe),on=pe)},reset:function(){G=!1,_t=null,yt=null,Ot=null,Dt=null,fe=null,de=null,We=null,on=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,u=new WeakMap,f={},d={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,w=null,S=null,T=null,P=null,M=new Ut(0,0,0),b=0,D=!1,F=null,$=null,E=null,N=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,U=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=U>=1):z.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=U>=2);let O=null,B={},A=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),J=new Ye().fromArray(A),et=new Ye().fromArray(V);function q(G,_t,yt,Ot){let Dt=new Uint8Array(4),fe=n.createTexture();n.bindTexture(G,fe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let de=0;de<yt;de++)i&&(G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY)?n.texImage3D(_t,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(_t+de,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return fe}let Q={};Q[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Q[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),X(n.DEPTH_TEST),l.setFunc(ha),kt(!1),I($h),X(n.CULL_FACE),dt(ki);function X(G){f[G]!==!0&&(n.enable(G),f[G]=!0)}function it(G){f[G]!==!1&&(n.disable(G),f[G]=!1)}function st(G,_t){return d[G]!==_t?(n.bindFramebuffer(G,_t),d[G]=_t,i&&(G===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_t),G===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_t)),!0):!1}function H(G,_t){let yt=x,Ot=!1;if(G)if(yt=p.get(_t),yt===void 0&&(yt=[],p.set(_t,yt)),G.isWebGLMultipleRenderTargets){let Dt=G.texture;if(yt.length!==Dt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,de=Dt.length;fe<de;fe++)yt[fe]=n.COLOR_ATTACHMENT0+fe;yt.length=Dt.length,Ot=!0}}else yt[0]!==n.COLOR_ATTACHMENT0&&(yt[0]=n.COLOR_ATTACHMENT0,Ot=!0);else yt[0]!==n.BACK&&(yt[0]=n.BACK,Ot=!0);Ot&&(e.isWebGL2?n.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function It(G){return g!==G?(n.useProgram(G),g=G,!0):!1}let ht={[rs]:n.FUNC_ADD,[up]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};if(i)ht[Qh]=n.MIN,ht[tu]=n.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(ht[Qh]=G.MIN_EXT,ht[tu]=G.MAX_EXT)}let ft={[dp]:n.ZERO,[pp]:n.ONE,[mp]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[xp]:n.DST_ALPHA,[gp]:n.ONE_MINUS_SRC_COLOR,[ol]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[_p]:n.ONE_MINUS_DST_ALPHA,[bp]:n.CONSTANT_COLOR,[Sp]:n.ONE_MINUS_CONSTANT_COLOR,[wp]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(G,_t,yt,Ot,Dt,fe,de,We,on,pe){if(G===ki){m===!0&&(it(n.BLEND),m=!1);return}if(m===!1&&(X(n.BLEND),m=!0),G!==hp){if(G!==y||pe!==D){if((_!==rs||S!==rs)&&(n.blendEquation(n.FUNC_ADD),_=rs,S=rs),pe)switch(G){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.ONE,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}v=null,w=null,T=null,P=null,M.set(0,0,0),b=0,y=G,D=pe}return}Dt=Dt||_t,fe=fe||yt,de=de||Ot,(_t!==_||Dt!==S)&&(n.blendEquationSeparate(ht[_t],ht[Dt]),_=_t,S=Dt),(yt!==v||Ot!==w||fe!==T||de!==P)&&(n.blendFuncSeparate(ft[yt],ft[Ot],ft[fe],ft[de]),v=yt,w=Ot,T=fe,P=de),(We.equals(M)===!1||on!==b)&&(n.blendColor(We.r,We.g,We.b,on),M.copy(We),b=on),y=G,D=!1}function Xt(G,_t){G.side===le?it(n.CULL_FACE):X(n.CULL_FACE);let yt=G.side===gn;_t&&(yt=!yt),kt(yt),G.blending===Vi&&G.transparent===!1?dt(ki):dt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);let Ot=G.stencilWrite;h.setTest(Ot),Ot&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),K(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(G){F!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),F=G)}function I(G){G!==cp?(X(n.CULL_FACE),G!==$&&(G===$h?n.cullFace(n.BACK):G===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),$=G}function C(G){G!==E&&(k&&n.lineWidth(G),E=G)}function K(G,_t,yt){G?(X(n.POLYGON_OFFSET_FILL),(N!==_t||W!==yt)&&(n.polygonOffset(_t,yt),N=_t,W=yt)):it(n.POLYGON_OFFSET_FILL)}function at(G){G?X(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function ot(G){G===void 0&&(G=n.TEXTURE0+Z-1),O!==G&&(n.activeTexture(G),O=G)}function lt(G,_t,yt){yt===void 0&&(O===null?yt=n.TEXTURE0+Z-1:yt=O);let Ot=B[yt];Ot===void 0&&(Ot={type:void 0,texture:void 0},B[yt]=Ot),(Ot.type!==G||Ot.texture!==_t)&&(O!==yt&&(n.activeTexture(yt),O=yt),n.bindTexture(G,_t||Q[G]),Ot.type=G,Ot.texture=_t)}function Ct(){let G=B[O];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function xt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ft(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function qt(G){J.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),J.copy(G))}function re(G){et.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),et.copy(G))}function Ae(G,_t){let yt=u.get(_t);yt===void 0&&(yt=new WeakMap,u.set(_t,yt));let Ot=yt.get(G);Ot===void 0&&(Ot=n.getUniformBlockIndex(_t,G.name),yt.set(G,Ot))}function jt(G,_t){let Ot=u.get(_t).get(G);c.get(_t)!==Ot&&(n.uniformBlockBinding(_t,Ot,G.__bindingPointIndex),c.set(_t,Ot))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},O=null,B={},d={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,w=null,S=null,T=null,P=null,M=new Ut(0,0,0),b=0,D=!1,F=null,$=null,E=null,N=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:X,disable:it,bindFramebuffer:st,drawBuffers:H,useProgram:It,setBlending:dt,setMaterial:Xt,setFlipSided:kt,setCullFace:I,setLineWidth:C,setPolygonOffset:K,setScissorTest:at,activeTexture:ot,bindTexture:lt,unbindTexture:Ct,compressedTexImage2D:xt,compressedTexImage3D:St,texImage2D:Lt,texImage3D:Et,updateUBOMapping:Ae,uniformBlockBinding:jt,texStorage2D:te,texStorage3D:Vt,texSubImage2D:Ft,texSubImage3D:Jt,compressedTexSubImage2D:ct,compressedTexSubImage3D:oe,scissor:qt,viewport:re,reset:pt}}function ay(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,C){return d?new OffscreenCanvas(I,C):_a("canvas")}function x(I,C,K,at){let ot=1;if((I.width>at||I.height>at)&&(ot=at/Math.max(I.width,I.height)),ot<1||C===!0)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap){let lt=C?xa:Math.floor,Ct=lt(ot*I.width),xt=lt(ot*I.height);u===void 0&&(u=p(Ct,xt));let St=K?p(Ct,xt):u;return St.width=Ct,St.height=xt,St.getContext("2d").drawImage(I,0,0,Ct,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+Ct+"x"+xt+")."),St}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),I;return I}function g(I){return fl(I.width)&&fl(I.height)}function m(I){return a?!1:I.wrapS!==Yn||I.wrapT!==Yn||I.minFilter!==hn&&I.minFilter!==Ln}function y(I,C){return I.generateMipmaps&&C&&I.minFilter!==hn&&I.minFilter!==Ln}function _(I){n.generateMipmap(I)}function v(I,C,K,at,ot=!1){if(a===!1)return C;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt=C;if(C===n.RED&&(K===n.FLOAT&&(lt=n.R32F),K===n.HALF_FLOAT&&(lt=n.R16F),K===n.UNSIGNED_BYTE&&(lt=n.R8)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(lt=n.R8UI),K===n.UNSIGNED_SHORT&&(lt=n.R16UI),K===n.UNSIGNED_INT&&(lt=n.R32UI),K===n.BYTE&&(lt=n.R8I),K===n.SHORT&&(lt=n.R16I),K===n.INT&&(lt=n.R32I)),C===n.RG&&(K===n.FLOAT&&(lt=n.RG32F),K===n.HALF_FLOAT&&(lt=n.RG16F),K===n.UNSIGNED_BYTE&&(lt=n.RG8)),C===n.RGBA){let Ct=ot?da:ce.getTransfer(at);K===n.FLOAT&&(lt=n.RGBA32F),K===n.HALF_FLOAT&&(lt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(lt=Ct===ve?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function w(I,C,K){return y(I,K)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Ln?Math.log2(Math.max(C.width,C.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?C.mipmaps.length:1}function S(I){return I===hn||I===eu||I===Sc?n.NEAREST:n.LINEAR}function T(I){let C=I.target;C.removeEventListener("dispose",T),M(C),C.isVideoTexture&&c.delete(C)}function P(I){let C=I.target;C.removeEventListener("dispose",P),D(C)}function M(I){let C=i.get(I);if(C.__webglInit===void 0)return;let K=I.source,at=f.get(K);if(at){let ot=at[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(I),Object.keys(at).length===0&&f.delete(K)}i.remove(I)}function b(I){let C=i.get(I);n.deleteTexture(C.__webglTexture);let K=I.source,at=f.get(K);delete at[C.__cacheKey],o.memory.textures--}function D(I){let C=I.texture,K=i.get(I),at=i.get(C);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(K.__webglFramebuffer[ot]))for(let lt=0;lt<K.__webglFramebuffer[ot].length;lt++)n.deleteFramebuffer(K.__webglFramebuffer[ot][lt]);else n.deleteFramebuffer(K.__webglFramebuffer[ot]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[ot])}else{if(Array.isArray(K.__webglFramebuffer))for(let ot=0;ot<K.__webglFramebuffer.length;ot++)n.deleteFramebuffer(K.__webglFramebuffer[ot]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ot=0;ot<K.__webglColorRenderbuffer.length;ot++)K.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[ot]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(I.isWebGLMultipleRenderTargets)for(let ot=0,lt=C.length;ot<lt;ot++){let Ct=i.get(C[ot]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),o.memory.textures--),i.remove(C[ot])}i.remove(C),i.remove(I)}let F=0;function $(){F=0}function E(){let I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function N(I){let C=[];return C.push(I.wrapS),C.push(I.wrapT),C.push(I.wrapR||0),C.push(I.magFilter),C.push(I.minFilter),C.push(I.anisotropy),C.push(I.internalFormat),C.push(I.format),C.push(I.type),C.push(I.generateMipmaps),C.push(I.premultiplyAlpha),C.push(I.flipY),C.push(I.unpackAlignment),C.push(I.colorSpace),C.join()}function W(I,C){let K=i.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,I,C);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function Z(I,C){let K=i.get(I);if(I.version>0&&K.__version!==I.version){J(K,I,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function k(I,C){let K=i.get(I);if(I.version>0&&K.__version!==I.version){J(K,I,C);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function U(I,C){let K=i.get(I);if(I.version>0&&K.__version!==I.version){et(K,I,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let z={[Hr]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},O={[hn]:n.NEAREST,[eu]:n.NEAREST_MIPMAP_NEAREST,[Sc]:n.NEAREST_MIPMAP_LINEAR,[Ln]:n.LINEAR,[Vp]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},B={[Qp]:n.NEVER,[rm]:n.ALWAYS,[tm]:n.LESS,[Xf]:n.LEQUAL,[em]:n.EQUAL,[sm]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function A(I,C,K){if(K?(n.texParameteri(I,n.TEXTURE_WRAP_S,z[C.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,z[C.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,z[C.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,O[C.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,O[C.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(C.wrapS!==Yn||C.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,S(C.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,S(C.minFilter)),C.minFilter!==hn&&C.minFilter!==Ln&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),C.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,B[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(C.magFilter===hn||C.minFilter!==Sc&&C.minFilter!==Wr||C.type===Oi&&t.has("OES_texture_float_linear")===!1||a===!1&&C.type===Xr&&t.has("OES_texture_half_float_linear")===!1)return;(C.anisotropy>1||i.get(C).__currentAnisotropy)&&(n.texParameterf(I,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy)}}function V(I,C){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,C.addEventListener("dispose",T));let at=C.source,ot=f.get(at);ot===void 0&&(ot={},f.set(at,ot));let lt=N(C);if(lt!==I.__cacheKey){ot[lt]===void 0&&(ot[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ot[lt].usedTimes++;let Ct=ot[I.__cacheKey];Ct!==void 0&&(ot[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(C)),I.__cacheKey=lt,I.__webglTexture=ot[lt].texture}return K}function J(I,C,K){let at=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(at=n.TEXTURE_3D);let ot=V(I,C),lt=C.source;e.bindTexture(at,I.__webglTexture,n.TEXTURE0+K);let Ct=i.get(lt);if(lt.version!==Ct.__version||ot===!0){e.activeTexture(n.TEXTURE0+K);let xt=ce.getPrimaries(ce.workingColorSpace),St=C.colorSpace===Un?null:ce.getPrimaries(C.colorSpace),Ft=C.colorSpace===Un||xt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Jt=m(C)&&g(C.image)===!1,ct=x(C.image,Jt,!1,s.maxTextureSize);ct=kt(C,ct);let oe=g(ct)||a,te=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),Lt=v(C.internalFormat,te,Vt,C.colorSpace,C.isVideoTexture);A(at,C,oe);let Et,qt=C.mipmaps,re=a&&C.isVideoTexture!==!0&&Lt!==Gf,Ae=Ct.__version===void 0||ot===!0,jt=w(C,ct,oe);if(C.isDepthTexture)Lt=n.DEPTH_COMPONENT,a?C.type===Oi?Lt=n.DEPTH_COMPONENT32F:C.type===Fi?Lt=n.DEPTH_COMPONENT24:C.type===as?Lt=n.DEPTH24_STENCIL8:Lt=n.DEPTH_COMPONENT16:C.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),C.format===cs&&Lt===n.DEPTH_COMPONENT&&C.type!==Jl&&C.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),C.type=Fi,Vt=r.convert(C.type)),C.format===cr&&Lt===n.DEPTH_COMPONENT&&(Lt=n.DEPTH_STENCIL,C.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),C.type=as,Vt=r.convert(C.type))),Ae&&(re?e.texStorage2D(n.TEXTURE_2D,1,Lt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,te,Vt,null));else if(C.isDataTexture)if(qt.length>0&&oe){re&&Ae&&e.texStorage2D(n.TEXTURE_2D,jt,Lt,qt[0].width,qt[0].height);for(let pt=0,G=qt.length;pt<G;pt++)Et=qt[pt],re?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Et.width,Et.height,te,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,Et.width,Et.height,0,te,Vt,Et.data);C.generateMipmaps=!1}else re?(Ae&&e.texStorage2D(n.TEXTURE_2D,jt,Lt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,te,Vt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Lt,ct.width,ct.height,0,te,Vt,ct.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){re&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,Lt,qt[0].width,qt[0].height,ct.depth);for(let pt=0,G=qt.length;pt<G;pt++)Et=qt[pt],C.format!==Zn?te!==null?re?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ct.depth,te,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,Et.width,Et.height,ct.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,Et.width,Et.height,ct.depth,te,Vt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,Lt,Et.width,Et.height,ct.depth,0,te,Vt,Et.data)}else{re&&Ae&&e.texStorage2D(n.TEXTURE_2D,jt,Lt,qt[0].width,qt[0].height);for(let pt=0,G=qt.length;pt<G;pt++)Et=qt[pt],C.format!==Zn?te!==null?re?e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,Et.width,Et.height,te,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,Lt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,Et.width,Et.height,te,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,pt,Lt,Et.width,Et.height,0,te,Vt,Et.data)}else if(C.isDataArrayTexture)re?(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,Lt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,te,Vt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Lt,ct.width,ct.height,ct.depth,0,te,Vt,ct.data);else if(C.isData3DTexture)re?(Ae&&e.texStorage3D(n.TEXTURE_3D,jt,Lt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,te,Vt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Lt,ct.width,ct.height,ct.depth,0,te,Vt,ct.data);else if(C.isFramebufferTexture){if(Ae)if(re)e.texStorage2D(n.TEXTURE_2D,jt,Lt,ct.width,ct.height);else{let pt=ct.width,G=ct.height;for(let _t=0;_t<jt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Lt,pt,G,0,te,Vt,null),pt>>=1,G>>=1}}else if(qt.length>0&&oe){re&&Ae&&e.texStorage2D(n.TEXTURE_2D,jt,Lt,qt[0].width,qt[0].height);for(let pt=0,G=qt.length;pt<G;pt++)Et=qt[pt],re?e.texSubImage2D(n.TEXTURE_2D,pt,0,0,te,Vt,Et):e.texImage2D(n.TEXTURE_2D,pt,Lt,te,Vt,Et);C.generateMipmaps=!1}else re?(Ae&&e.texStorage2D(n.TEXTURE_2D,jt,Lt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,te,Vt,ct)):e.texImage2D(n.TEXTURE_2D,0,Lt,te,Vt,ct);y(C,oe)&&_(at),Ct.__version=lt.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function et(I,C,K){if(C.image.length!==6)return;let at=V(I,C),ot=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let lt=i.get(ot);if(ot.version!==lt.__version||at===!0){e.activeTexture(n.TEXTURE0+K);let Ct=ce.getPrimaries(ce.workingColorSpace),xt=C.colorSpace===Un?null:ce.getPrimaries(C.colorSpace),St=C.colorSpace===Un||Ct===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=C.isCompressedTexture||C.image[0].isCompressedTexture,Jt=C.image[0]&&C.image[0].isDataTexture,ct=[];for(let pt=0;pt<6;pt++)!Ft&&!Jt?ct[pt]=x(C.image[pt],!1,!0,s.maxCubemapSize):ct[pt]=Jt?C.image[pt].image:C.image[pt],ct[pt]=kt(C,ct[pt]);let oe=ct[0],te=g(oe)||a,Vt=r.convert(C.format,C.colorSpace),Lt=r.convert(C.type),Et=v(C.internalFormat,Vt,Lt,C.colorSpace),qt=a&&C.isVideoTexture!==!0,re=lt.__version===void 0||at===!0,Ae=w(C,oe,te);A(n.TEXTURE_CUBE_MAP,C,te);let jt;if(Ft){qt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Et,oe.width,oe.height);for(let pt=0;pt<6;pt++){jt=ct[pt].mipmaps;for(let G=0;G<jt.length;G++){let _t=jt[G];C.format!==Zn?Vt!==null?qt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G,Et,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G,0,0,_t.width,_t.height,Vt,Lt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G,Et,_t.width,_t.height,0,Vt,Lt,_t.data)}}}else{jt=C.mipmaps,qt&&re&&(jt.length>0&&Ae++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Et,ct[0].width,ct[0].height));for(let pt=0;pt<6;pt++)if(Jt){qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct[pt].width,ct[pt].height,Vt,Lt,ct[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Et,ct[pt].width,ct[pt].height,0,Vt,Lt,ct[pt].data);for(let G=0;G<jt.length;G++){let yt=jt[G].image[pt].image;qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G+1,0,0,yt.width,yt.height,Vt,Lt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G+1,Et,yt.width,yt.height,0,Vt,Lt,yt.data)}}else{qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Vt,Lt,ct[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,Et,Vt,Lt,ct[pt]);for(let G=0;G<jt.length;G++){let _t=jt[G];qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G+1,0,0,Vt,Lt,_t.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,G+1,Et,Vt,Lt,_t.image[pt])}}}y(C,te)&&_(n.TEXTURE_CUBE_MAP),lt.__version=ot.version,C.onUpdate&&C.onUpdate(C)}I.__version=C.version}function q(I,C,K,at,ot,lt){let Ct=r.convert(K.format,K.colorSpace),xt=r.convert(K.type),St=v(K.internalFormat,Ct,xt,K.colorSpace);if(!i.get(C).__hasExternalTextures){let Jt=Math.max(1,C.width>>lt),ct=Math.max(1,C.height>>lt);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,lt,St,Jt,ct,C.depth,0,Ct,xt,null):e.texImage2D(ot,lt,St,Jt,ct,0,Ct,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),dt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,ot,i.get(K).__webglTexture,0,ft(C)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,ot,i.get(K).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(I,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),C.depthBuffer&&!C.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||dt(C)){let ot=C.depthTexture;ot&&ot.isDepthTexture&&(ot.type===Oi?at=n.DEPTH_COMPONENT32F:ot.type===Fi&&(at=n.DEPTH_COMPONENT24));let lt=ft(C);dt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,at,C.width,C.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,at,C.width,C.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,C.width,C.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(C.depthBuffer&&C.stencilBuffer){let at=ft(C);K&&dt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,C.width,C.height):dt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let at=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ot=0;ot<at.length;ot++){let lt=at[ot],Ct=r.convert(lt.format,lt.colorSpace),xt=r.convert(lt.type),St=v(lt.internalFormat,Ct,xt,lt.colorSpace),Ft=ft(C);K&&dt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,St,C.width,C.height):dt(C)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ft,St,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,St,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(I,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),W(C.depthTexture,0);let at=i.get(C.depthTexture).__webglTexture,ot=ft(C);if(C.depthTexture.format===cs)dt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(C.depthTexture.format===cr)dt(C)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,ot):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function it(I){let C=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");X(C.__webglFramebuffer,I)}else if(K){C.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[at]),C.__webglDepthbuffer[at]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[at],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function st(I,C,K){let at=i.get(I);C!==void 0&&q(at.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&it(I)}function H(I){let C=I.texture,K=i.get(I),at=i.get(C);I.addEventListener("dispose",P),I.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=C.version,o.memory.textures++);let ot=I.isWebGLCubeRenderTarget===!0,lt=I.isWebGLMultipleRenderTargets===!0,Ct=g(I)||a;if(ot){K.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(a&&C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[xt]=[];for(let St=0;St<C.mipmaps.length;St++)K.__webglFramebuffer[xt][St]=n.createFramebuffer()}else K.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(a&&C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)K.__webglFramebuffer[xt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(lt)if(s.drawBuffers){let xt=I.texture;for(let St=0,Ft=xt.length;St<Ft;St++){let Jt=i.get(xt[St]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&I.samples>0&&dt(I)===!1){let xt=lt?C:[C];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let St=0;St<xt.length;St++){let Ft=xt[St];K.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[St]);let Jt=r.convert(Ft.format,Ft.colorSpace),ct=r.convert(Ft.type),oe=v(Ft.internalFormat,Jt,ct,Ft.colorSpace,I.isXRRenderTarget===!0),te=ft(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,oe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,K.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),A(n.TEXTURE_CUBE_MAP,C,Ct);for(let xt=0;xt<6;xt++)if(a&&C.mipmaps&&C.mipmaps.length>0)for(let St=0;St<C.mipmaps.length;St++)q(K.__webglFramebuffer[xt][St],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else q(K.__webglFramebuffer[xt],I,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);y(C,Ct)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let xt=I.texture;for(let St=0,Ft=xt.length;St<Ft;St++){let Jt=xt[St],ct=i.get(Jt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),A(n.TEXTURE_2D,Jt,Ct),q(K.__webglFramebuffer,I,Jt,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,0),y(Jt,Ct)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(a?xt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(xt,at.__webglTexture),A(xt,C,Ct),a&&C.mipmaps&&C.mipmaps.length>0)for(let St=0;St<C.mipmaps.length;St++)q(K.__webglFramebuffer[St],I,C,n.COLOR_ATTACHMENT0,xt,St);else q(K.__webglFramebuffer,I,C,n.COLOR_ATTACHMENT0,xt,0);y(C,Ct)&&_(xt),e.unbindTexture()}I.depthBuffer&&it(I)}function It(I){let C=g(I)||a,K=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let at=0,ot=K.length;at<ot;at++){let lt=K[at];if(y(lt,C)){let Ct=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xt=i.get(lt).__webglTexture;e.bindTexture(Ct,xt),_(Ct),e.unbindTexture()}}}function ht(I){if(a&&I.samples>0&&dt(I)===!1){let C=I.isWebGLMultipleRenderTargets?I.texture:[I.texture],K=I.width,at=I.height,ot=n.COLOR_BUFFER_BIT,lt=[],Ct=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(I),St=I.isWebGLMultipleRenderTargets===!0;if(St)for(let Ft=0;Ft<C.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ft=0;Ft<C.length;Ft++){lt.push(n.COLOR_ATTACHMENT0+Ft),I.depthBuffer&&lt.push(Ct);let Jt=xt.__ignoreDepthValues!==void 0?xt.__ignoreDepthValues:!1;if(Jt===!1&&(I.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),St&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ft]),Jt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ct]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ct])),St){let ct=i.get(C[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,K,at,0,0,K,at,ot,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let Ft=0;Ft<C.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,xt.__webglColorRenderbuffer[Ft]);let Jt=i.get(C[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}}function ft(I){return Math.min(s.maxSamples,I.samples)}function dt(I){let C=i.get(I);return a&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Xt(I){let C=o.render.frame;c.get(I)!==C&&(c.set(I,C),I.update())}function kt(I,C){let K=I.colorSpace,at=I.format,ot=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===ul||K!==Ti&&K!==Un&&(ce.getTransfer(K)===ve?a===!1?t.has("EXT_sRGB")===!0&&at===Zn?(I.format=ul,I.minFilter=Ln,I.generateMipmaps=!1):C=ya.sRGBToLinear(C):(at!==Zn||ot!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}this.allocateTextureUnit=E,this.resetTextureUnits=$,this.setTexture2D=W,this.setTexture2DArray=Z,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=st,this.setupRenderTarget=H,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=q,this.useMultisampledRTT=dt}function cy(n,t,e){let i=e.isWebGL2;function s(r,o=Un){let a,l=ce.getTransfer(o);if(r===Hi)return n.UNSIGNED_BYTE;if(r===Ff)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Of)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Gp)return n.BYTE;if(r===Hp)return n.SHORT;if(r===Jl)return n.UNSIGNED_SHORT;if(r===zf)return n.INT;if(r===Fi)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Xr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Wp)return n.ALPHA;if(r===Zn)return n.RGBA;if(r===Xp)return n.LUMINANCE;if(r===qp)return n.LUMINANCE_ALPHA;if(r===cs)return n.DEPTH_COMPONENT;if(r===cr)return n.DEPTH_STENCIL;if(r===ul)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Yp)return n.RED;if(r===Bf)return n.RED_INTEGER;if(r===Zp)return n.RG;if(r===kf)return n.RG_INTEGER;if(r===Vf)return n.RGBA_INTEGER;if(r===wc||r===Tc||r===Ec||r===Ac)if(l===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ec)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nu||r===iu||r===su||r===ru)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===nu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===iu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===su)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ru)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Gf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ou||r===au)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ou)return l===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===au)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cu||r===lu||r===hu||r===uu||r===fu||r===du||r===pu||r===mu||r===gu||r===xu||r===_u||r===yu||r===vu||r===Mu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===cu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===du)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_u)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mu)return l===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Cc||r===bu||r===Su)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Cc)return l===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Su)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Jp||r===wu||r===Tu||r===Eu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Cc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===wu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Tu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Eu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Tl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},wt=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}},ly={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},El=class extends Xi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,p=null,x=e.getContextAttributes(),g=null,m=null,y=[],_=[],v=new gt,w=null,S=new je;S.layers.enable(1),S.viewport=new Ye;let T=new je;T.layers.enable(2),T.viewport=new Ye;let P=[S,T],M=new Tl;M.layers.enable(1),M.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let V=y[A];return V===void 0&&(V=new Br,y[A]=V),V.getTargetRaySpace()},this.getControllerGrip=function(A){let V=y[A];return V===void 0&&(V=new Br,y[A]=V),V.getGripSpace()},this.getHand=function(A){let V=y[A];return V===void 0&&(V=new Br,y[A]=V),V.getHandSpace()};function F(A){let V=_.indexOf(A.inputSource);if(V===-1)return;let J=y[V];J!==void 0&&(J.update(A.inputSource,A.frame,h||o),J.dispatchEvent({type:A.type,data:A.inputSource}))}function $(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",E);for(let A=0;A<y.length;A++){let V=_[A];V!==null&&(_[A]=null,y[A].disconnect(V))}b=null,D=null,t.setRenderTarget(g),d=null,f=null,u=null,s=null,m=null,B.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(A){h=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",$),s.addEventListener("inputsourceschange",E),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new Ei(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,J=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=x.stencil?cr:cs,J=x.stencil?as:Fi);let q={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(q),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new Ei(f.textureWidth,f.textureHeight,{format:Zn,type:Hi,depthTexture:new Ca(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Q=t.properties.get(m);Q.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function E(A){for(let V=0;V<A.removed.length;V++){let J=A.removed[V],et=_.indexOf(J);et>=0&&(_[et]=null,y[et].disconnect(J))}for(let V=0;V<A.added.length;V++){let J=A.added[V],et=_.indexOf(J);if(et===-1){for(let Q=0;Q<y.length;Q++)if(Q>=_.length){_.push(J),et=Q;break}else if(_[Q]===null){_[Q]=J,et=Q;break}if(et===-1)break}let q=y[et];q&&q.connect(J)}}let N=new L,W=new L;function Z(A,V,J){N.setFromMatrixPosition(V.matrixWorld),W.setFromMatrixPosition(J.matrixWorld);let et=N.distanceTo(W),q=V.projectionMatrix.elements,Q=J.projectionMatrix.elements,X=q[14]/(q[10]-1),it=q[14]/(q[10]+1),st=(q[9]+1)/q[5],H=(q[9]-1)/q[5],It=(q[8]-1)/q[0],ht=(Q[8]+1)/Q[0],ft=X*It,dt=X*ht,Xt=et/(-It+ht),kt=Xt*-It;V.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(kt),A.translateZ(Xt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert();let I=X+Xt,C=it+Xt,K=ft-kt,at=dt+(et-kt),ot=st*it/C*I,lt=H*it/C*I;A.projectionMatrix.makePerspective(K,at,ot,lt,I,C),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}function k(A,V){V===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(V.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;M.near=T.near=S.near=A.near,M.far=T.far=S.far=A.far,(b!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,D=M.far);let V=A.parent,J=M.cameras;k(M,V);for(let et=0;et<J.length;et++)k(J[et],V);J.length===2?Z(M,S,T):M.projectionMatrix.copy(S.projectionMatrix),U(A,M,V)};function U(A,V,J){J===null?A.matrix.copy(V.matrixWorld):(A.matrix.copy(J.matrixWorld),A.matrix.invert(),A.matrix.multiply(V.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(V.projectionMatrix),A.projectionMatrixInverse.copy(V.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=lr*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)};let z=null;function O(A,V){if(c=V.getViewerPose(h||o),p=V,c!==null){let J=c.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let et=!1;J.length!==M.cameras.length&&(M.cameras.length=0,et=!0);for(let q=0;q<J.length;q++){let Q=J[q],X=null;if(d!==null)X=d.getViewport(Q);else{let st=u.getViewSubImage(f,Q);X=st.viewport,q===0&&(t.setRenderTargetTextures(m,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(m))}let it=P[q];it===void 0&&(it=new je,it.layers.enable(q),it.viewport=new Ye,P[q]=it),it.matrix.fromArray(Q.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Q.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(X.x,X.y,X.width,X.height),q===0&&(M.matrix.copy(it.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),et===!0&&M.cameras.push(it)}}for(let J=0;J<y.length;J++){let et=_[J],q=y[J];et!==null&&q!==void 0&&q.update(et,V,h||o)}z&&z(A,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),p=null}let B=new Jf;B.setAnimationLoop(O),this.setAnimationLoop=function(A){z=A},this.dispose=function(){}}};function hy(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Zf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function uy(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(p(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",g));let w=_.program;i.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function c(y){let _=u();y.__bindingPointIndex=_;let v=n.createBuffer(),w=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,w,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let P=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=P.length;M<b;M++){let D=P[M];if(d(D,S,M,w)===!0){let F=D.__offset,$=Array.isArray(D.value)?D.value:[D.value],E=0;for(let N=0;N<$.length;N++){let W=$[N],Z=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+E,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,E),E+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,_,v,w){let S=y.value,T=_+"_"+v;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let P=w[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function p(y){let _=y.uniforms,v=0,w=16;for(let T=0,P=_.length;T<P;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,D=M.length;b<D;b++){let F=M[b],$=Array.isArray(F.value)?F.value:[F.value];for(let E=0,N=$.length;E<N;E++){let W=$[E],Z=x(W),k=v%w;k!==0&&w-k<Z.boundary&&(v+=w-k),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=Z.storage}}}let S=v%w;return S>0&&(v+=w-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Zr=class{constructor(t={}){let{canvas:e=vm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),p=new Int32Array(4),x=null,g=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this._useLegacyLights=!1,this.toneMapping=Gi,this.toneMappingExposure=1;let _=this,v=!1,w=0,S=0,T=null,P=-1,M=null,b=new Ye,D=new Ye,F=null,$=new Ut(0),E=0,N=e.width,W=e.height,Z=1,k=null,U=null,z=new Ye(0,0,N,W),O=new Ye(0,0,N,W),B=!1,A=new Yr,V=!1,J=!1,et=null,q=new ne,Q=new gt,X=new L,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function st(){return T===null?Z:1}let H=i;function It(R,Y){for(let tt=0;tt<R.length;tt++){let nt=R[tt],j=e.getContext(nt,Y);if(j!==null)return j}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",_t,!1),H===null){let Y=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Y.shift(),H=It(Y,R),H===null)throw It(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ht,ft,dt,Xt,kt,I,C,K,at,ot,lt,Ct,xt,St,Ft,Jt,ct,oe,te,Vt,Lt,Et,qt,re;function Ae(){ht=new Px(H),ft=new wx(H,ht,t),ht.init(ft),Et=new cy(H,ht,ft),dt=new oy(H,ht,ft),Xt=new Ux(H),kt=new Z_,I=new ay(H,ht,dt,kt,ft,Et,Xt),C=new Ex(_),K=new Rx(_),at=new Vm(H,ft),qt=new bx(H,ht,at,ft),ot=new Ix(H,at,Xt,qt),lt=new Fx(H,ot,at,Xt),te=new zx(H,ft,I),Jt=new Tx(kt),Ct=new Y_(_,C,K,ht,ft,qt,Jt),xt=new hy(_,kt),St=new $_,Ft=new ny(ht,ft),oe=new Mx(_,C,K,dt,lt,f,l),ct=new ry(_,lt,ft),re=new uy(H,Xt,ft,dt),Vt=new Sx(H,ht,Xt,ft),Lt=new Lx(H,ht,Xt,ft),Xt.programs=Ct.programs,_.capabilities=ft,_.extensions=ht,_.properties=kt,_.renderLists=St,_.shadowMap=ct,_.state=dt,_.info=Xt}Ae();let jt=new El(_,H);this.xr=jt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(R){R!==void 0&&(Z=R,this.setSize(N,W,!1))},this.getSize=function(R){return R.set(N,W)},this.setSize=function(R,Y,tt=!0){if(jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,W=Y,e.width=Math.floor(R*Z),e.height=Math.floor(Y*Z),tt===!0&&(e.style.width=R+"px",e.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(N*Z,W*Z).floor()},this.setDrawingBufferSize=function(R,Y,tt){N=R,W=Y,Z=tt,e.width=Math.floor(R*tt),e.height=Math.floor(Y*tt),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(z)},this.setViewport=function(R,Y,tt,nt){R.isVector4?z.set(R.x,R.y,R.z,R.w):z.set(R,Y,tt,nt),dt.viewport(b.copy(z).multiplyScalar(Z).floor())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,Y,tt,nt){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,Y,tt,nt),dt.scissor(D.copy(O).multiplyScalar(Z).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){dt.setScissorTest(B=R)},this.setOpaqueSort=function(R){k=R},this.setTransparentSort=function(R){U=R},this.getClearColor=function(R){return R.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(R=!0,Y=!0,tt=!0){let nt=0;if(R){let j=!1;if(T!==null){let bt=T.texture.format;j=bt===Vf||bt===kf||bt===Bf}if(j){let bt=T.texture.type,Pt=bt===Hi||bt===Fi||bt===Jl||bt===as||bt===Ff||bt===Of,Nt=oe.getClearColor(),Bt=oe.getClearAlpha(),$t=Nt.r,Gt=Nt.g,Wt=Nt.b;Pt?(d[0]=$t,d[1]=Gt,d[2]=Wt,d[3]=Bt,H.clearBufferuiv(H.COLOR,0,d)):(p[0]=$t,p[1]=Gt,p[2]=Wt,p[3]=Bt,H.clearBufferiv(H.COLOR,0,p))}else nt|=H.COLOR_BUFFER_BIT}Y&&(nt|=H.DEPTH_BUFFER_BIT),tt&&(nt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),St.dispose(),Ft.dispose(),kt.dispose(),C.dispose(),K.dispose(),lt.dispose(),qt.dispose(),re.dispose(),Ct.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",on),jt.removeEventListener("sessionend",pe),et&&(et.dispose(),et=null),an.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=Xt.autoReset,Y=ct.enabled,tt=ct.autoUpdate,nt=ct.needsUpdate,j=ct.type;Ae(),Xt.autoReset=R,ct.enabled=Y,ct.autoUpdate=tt,ct.needsUpdate=nt,ct.type=j}function _t(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){let Y=R.target;Y.removeEventListener("dispose",yt),Ot(Y)}function Ot(R){Dt(R),kt.remove(R)}function Dt(R){let Y=kt.get(R).programs;Y!==void 0&&(Y.forEach(function(tt){Ct.releaseProgram(tt)}),R.isShaderMaterial&&Ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,tt,nt,j,bt){Y===null&&(Y=it);let Pt=j.isMesh&&j.matrixWorld.determinant()<0,Nt=sp(R,Y,tt,nt,j);dt.setMaterial(nt,Pt);let Bt=tt.index,$t=1;if(nt.wireframe===!0){if(Bt=ot.getWireframeAttribute(tt),Bt===void 0)return;$t=2}let Gt=tt.drawRange,Wt=tt.attributes.position,Ie=Gt.start*$t,Mn=(Gt.start+Gt.count)*$t;bt!==null&&(Ie=Math.max(Ie,bt.start*$t),Mn=Math.min(Mn,(bt.start+bt.count)*$t)),Bt!==null?(Ie=Math.max(Ie,0),Mn=Math.min(Mn,Bt.count)):Wt!=null&&(Ie=Math.max(Ie,0),Mn=Math.min(Mn,Wt.count));let Xe=Mn-Ie;if(Xe<0||Xe===1/0)return;qt.setup(j,nt,Nt,tt,Bt);let gi,Se=Vt;if(Bt!==null&&(gi=at.get(Bt),Se=Lt,Se.setIndex(gi)),j.isMesh)nt.wireframe===!0?(dt.setLineWidth(nt.wireframeLinewidth*st()),Se.setMode(H.LINES)):Se.setMode(H.TRIANGLES);else if(j.isLine){let Qt=nt.linewidth;Qt===void 0&&(Qt=1),dt.setLineWidth(Qt*st()),j.isLineSegments?Se.setMode(H.LINES):j.isLineLoop?Se.setMode(H.LINE_LOOP):Se.setMode(H.LINE_STRIP)}else j.isPoints?Se.setMode(H.POINTS):j.isSprite&&Se.setMode(H.TRIANGLES);if(j.isBatchedMesh)Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)Se.renderInstances(Ie,Xe,j.count);else if(tt.isInstancedBufferGeometry){let Qt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,yc=Math.min(tt.instanceCount,Qt);Se.renderInstances(Ie,Xe,yc)}else Se.render(Ie,Xe)};function fe(R,Y,tt){R.transparent===!0&&R.side===le&&R.forceSinglePass===!1?(R.side=gn,R.needsUpdate=!0,Ro(R,Y,tt),R.side=Wi,R.needsUpdate=!0,Ro(R,Y,tt),R.side=le):Ro(R,Y,tt)}this.compile=function(R,Y,tt=null){tt===null&&(tt=R),g=Ft.get(tt),g.init(),y.push(g),tt.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),R!==tt&&R.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights(_._useLegacyLights);let nt=new Set;return R.traverse(function(j){let bt=j.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Nt=bt[Pt];fe(Nt,tt,j),nt.add(Nt)}else fe(bt,tt,j),nt.add(bt)}),y.pop(),g=null,nt},this.compileAsync=function(R,Y,tt=null){let nt=this.compile(R,Y,tt);return new Promise(j=>{function bt(){if(nt.forEach(function(Pt){kt.get(Pt).currentProgram.isReady()&&nt.delete(Pt)}),nt.size===0){j(R);return}setTimeout(bt,10)}ht.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let de=null;function We(R){de&&de(R)}function on(){an.stop()}function pe(){an.start()}let an=new Jf;an.setAnimationLoop(We),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(R){de=R,jt.setAnimationLoop(R),R===null?an.stop():an.start()},jt.addEventListener("sessionstart",on),jt.addEventListener("sessionend",pe),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(Y),Y=jt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Y,T),g=Ft.get(R,y.length),g.init(),y.push(g),q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),A.setFromProjectionMatrix(q),J=this.localClippingEnabled,V=Jt.init(this.clippingPlanes,J),x=St.get(R,m.length),x.init(),m.push(x),ni(R,Y,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(k,U),this.info.render.frame++,V===!0&&Jt.beginShadows();let tt=g.state.shadowsArray;if(ct.render(tt,R,Y),V===!0&&Jt.endShadows(),this.info.autoReset===!0&&this.info.reset(),oe.render(x,R),g.setupLights(_._useLegacyLights),Y.isArrayCamera){let nt=Y.cameras;for(let j=0,bt=nt.length;j<bt;j++){let Pt=nt[j];Wh(x,R,Pt,Pt.viewport)}}else Wh(x,R,Y);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(_,R,Y),qt.resetDefaultState(),P=-1,M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function ni(R,Y,tt,nt){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||A.intersectsSprite(R)){nt&&X.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Pt=lt.update(R),Nt=R.material;Nt.visible&&x.push(R,Pt,Nt,tt,X.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||A.intersectsObject(R))){let Pt=lt.update(R),Nt=R.material;if(nt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),X.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),X.copy(Pt.boundingSphere.center)),X.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(Nt)){let Bt=Pt.groups;for(let $t=0,Gt=Bt.length;$t<Gt;$t++){let Wt=Bt[$t],Ie=Nt[Wt.materialIndex];Ie&&Ie.visible&&x.push(R,Pt,Ie,tt,X.z,Wt)}}else Nt.visible&&x.push(R,Pt,Nt,tt,X.z,null)}}let bt=R.children;for(let Pt=0,Nt=bt.length;Pt<Nt;Pt++)ni(bt[Pt],Y,tt,nt)}function Wh(R,Y,tt,nt){let j=R.opaque,bt=R.transmissive,Pt=R.transparent;g.setupLightsView(tt),V===!0&&Jt.setGlobalState(_.clippingPlanes,tt),bt.length>0&&ip(j,bt,Y,tt),nt&&dt.viewport(b.copy(nt)),j.length>0&&Co(j,Y,tt),bt.length>0&&Co(bt,Y,tt),Pt.length>0&&Co(Pt,Y,tt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ip(R,Y,tt,nt){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;let bt=ft.isWebGL2;et===null&&(et=new Ei(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")?Xr:Hi,minFilter:Wr,samples:bt?4:0})),_.getDrawingBufferSize(Q),bt?et.setSize(Q.x,Q.y):et.setSize(xa(Q.x),xa(Q.y));let Pt=_.getRenderTarget();_.setRenderTarget(et),_.getClearColor($),E=_.getClearAlpha(),E<1&&_.setClearColor(16777215,.5),_.clear();let Nt=_.toneMapping;_.toneMapping=Gi,Co(R,tt,nt),I.updateMultisampleRenderTarget(et),I.updateRenderTargetMipmap(et);let Bt=!1;for(let $t=0,Gt=Y.length;$t<Gt;$t++){let Wt=Y[$t],Ie=Wt.object,Mn=Wt.geometry,Xe=Wt.material,gi=Wt.group;if(Xe.side===le&&Ie.layers.test(nt.layers)){let Se=Xe.side;Xe.side=gn,Xe.needsUpdate=!0,Xh(Ie,tt,nt,Mn,Xe,gi),Xe.side=Se,Xe.needsUpdate=!0,Bt=!0}}Bt===!0&&(I.updateMultisampleRenderTarget(et),I.updateRenderTargetMipmap(et)),_.setRenderTarget(Pt),_.setClearColor($,E),_.toneMapping=Nt}function Co(R,Y,tt){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,bt=R.length;j<bt;j++){let Pt=R[j],Nt=Pt.object,Bt=Pt.geometry,$t=nt===null?Pt.material:nt,Gt=Pt.group;Nt.layers.test(tt.layers)&&Xh(Nt,Y,tt,Bt,$t,Gt)}}function Xh(R,Y,tt,nt,j,bt){R.onBeforeRender(_,Y,tt,nt,j,bt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(_,Y,tt,nt,R,bt),j.transparent===!0&&j.side===le&&j.forceSinglePass===!1?(j.side=gn,j.needsUpdate=!0,_.renderBufferDirect(tt,Y,nt,j,R,bt),j.side=Wi,j.needsUpdate=!0,_.renderBufferDirect(tt,Y,nt,j,R,bt),j.side=le):_.renderBufferDirect(tt,Y,nt,j,R,bt),R.onAfterRender(_,Y,tt,nt,j,bt)}function Ro(R,Y,tt){Y.isScene!==!0&&(Y=it);let nt=kt.get(R),j=g.state.lights,bt=g.state.shadowsArray,Pt=j.state.version,Nt=Ct.getParameters(R,j.state,bt,Y,tt),Bt=Ct.getProgramCacheKey(Nt),$t=nt.programs;nt.environment=R.isMeshStandardMaterial?Y.environment:null,nt.fog=Y.fog,nt.envMap=(R.isMeshStandardMaterial?K:C).get(R.envMap||nt.environment),$t===void 0&&(R.addEventListener("dispose",yt),$t=new Map,nt.programs=$t);let Gt=$t.get(Bt);if(Gt!==void 0){if(nt.currentProgram===Gt&&nt.lightsStateVersion===Pt)return Yh(R,Nt),Gt}else Nt.uniforms=Ct.getUniforms(R),R.onBuild(tt,Nt,_),R.onBeforeCompile(Nt,_),Gt=Ct.acquireProgram(Nt,Bt),$t.set(Bt,Gt),nt.uniforms=Nt.uniforms;let Wt=nt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=Jt.uniform),Yh(R,Nt),nt.needsLights=op(R),nt.lightsStateVersion=Pt,nt.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.directionalShadowMap.value=j.state.directionalShadowMap,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotShadowMap.value=j.state.spotShadowMap,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMap.value=j.state.pointShadowMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),nt.currentProgram=Gt,nt.uniformsList=null,Gt}function qh(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=sr.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Yh(R,Y){let tt=kt.get(R);tt.outputColorSpace=Y.outputColorSpace,tt.batching=Y.batching,tt.instancing=Y.instancing,tt.instancingColor=Y.instancingColor,tt.skinning=Y.skinning,tt.morphTargets=Y.morphTargets,tt.morphNormals=Y.morphNormals,tt.morphColors=Y.morphColors,tt.morphTargetsCount=Y.morphTargetsCount,tt.numClippingPlanes=Y.numClippingPlanes,tt.numIntersection=Y.numClipIntersection,tt.vertexAlphas=Y.vertexAlphas,tt.vertexTangents=Y.vertexTangents,tt.toneMapping=Y.toneMapping}function sp(R,Y,tt,nt,j){Y.isScene!==!0&&(Y=it),I.resetTextureUnits();let bt=Y.fog,Pt=nt.isMeshStandardMaterial?Y.environment:null,Nt=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ti,Bt=(nt.isMeshStandardMaterial?K:C).get(nt.envMap||Pt),$t=nt.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Gt=!!tt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Wt=!!tt.morphAttributes.position,Ie=!!tt.morphAttributes.normal,Mn=!!tt.morphAttributes.color,Xe=Gi;nt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let gi=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Se=gi!==void 0?gi.length:0,Qt=kt.get(nt),yc=g.state.lights;if(V===!0&&(J===!0||R!==M)){let Pn=R===M&&nt.id===P;Jt.setState(nt,R,Pn)}let Ce=!1;nt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==yc.state.version||Qt.outputColorSpace!==Nt||j.isBatchedMesh&&Qt.batching===!1||!j.isBatchedMesh&&Qt.batching===!0||j.isInstancedMesh&&Qt.instancing===!1||!j.isInstancedMesh&&Qt.instancing===!0||j.isSkinnedMesh&&Qt.skinning===!1||!j.isSkinnedMesh&&Qt.skinning===!0||j.isInstancedMesh&&Qt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qt.instancingColor===!1&&j.instanceColor!==null||Qt.envMap!==Bt||nt.fog===!0&&Qt.fog!==bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Jt.numPlanes||Qt.numIntersection!==Jt.numIntersection)||Qt.vertexAlphas!==$t||Qt.vertexTangents!==Gt||Qt.morphTargets!==Wt||Qt.morphNormals!==Ie||Qt.morphColors!==Mn||Qt.toneMapping!==Xe||ft.isWebGL2===!0&&Qt.morphTargetsCount!==Se)&&(Ce=!0):(Ce=!0,Qt.__version=nt.version);let ji=Qt.currentProgram;Ce===!0&&(ji=Ro(nt,Y,j));let Zh=!1,Ar=!1,vc=!1,Qe=ji.getUniforms(),Qi=Qt.uniforms;if(dt.useProgram(ji.program)&&(Zh=!0,Ar=!0,vc=!0),nt.id!==P&&(P=nt.id,Ar=!0),Zh||M!==R){Qe.setValue(H,"projectionMatrix",R.projectionMatrix),Qe.setValue(H,"viewMatrix",R.matrixWorldInverse);let Pn=Qe.map.cameraPosition;Pn!==void 0&&Pn.setValue(H,X.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Qe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Qe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Ar=!0,vc=!0)}if(j.isSkinnedMesh){Qe.setOptional(H,j,"bindMatrix"),Qe.setOptional(H,j,"bindMatrixInverse");let Pn=j.skeleton;Pn&&(ft.floatVertexTextures?(Pn.boneTexture===null&&Pn.computeBoneTexture(),Qe.setValue(H,"boneTexture",Pn.boneTexture,I)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(Qe.setOptional(H,j,"batchingTexture"),Qe.setValue(H,"batchingTexture",j._matricesTexture,I));let Mc=tt.morphAttributes;if((Mc.position!==void 0||Mc.normal!==void 0||Mc.color!==void 0&&ft.isWebGL2===!0)&&te.update(j,tt,ji),(Ar||Qt.receiveShadow!==j.receiveShadow)&&(Qt.receiveShadow=j.receiveShadow,Qe.setValue(H,"receiveShadow",j.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Qi.envMap.value=Bt,Qi.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),Ar&&(Qe.setValue(H,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&rp(Qi,vc),bt&&nt.fog===!0&&xt.refreshFogUniforms(Qi,bt),xt.refreshMaterialUniforms(Qi,nt,Z,W,et),sr.upload(H,qh(Qt),Qi,I)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(sr.upload(H,qh(Qt),Qi,I),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Qe.setValue(H,"center",j.center),Qe.setValue(H,"modelViewMatrix",j.modelViewMatrix),Qe.setValue(H,"normalMatrix",j.normalMatrix),Qe.setValue(H,"modelMatrix",j.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let Pn=nt.uniformsGroups;for(let bc=0,ap=Pn.length;bc<ap;bc++)if(ft.isWebGL2){let Jh=Pn[bc];re.update(Jh,ji),re.bind(Jh,ji)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ji}function rp(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function op(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Y,tt){kt.get(R.texture).__webglTexture=Y,kt.get(R.depthTexture).__webglTexture=tt;let nt=kt.get(R);nt.__hasExternalTextures=!0,nt.__hasExternalTextures&&(nt.__autoAllocateDepthBuffer=tt===void 0,nt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let tt=kt.get(R);tt.__webglFramebuffer=Y,tt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,tt=0){T=R,w=Y,S=tt;let nt=!0,j=null,bt=!1,Pt=!1;if(R){let Bt=kt.get(R);Bt.__useDefaultFramebuffer!==void 0?(dt.bindFramebuffer(H.FRAMEBUFFER,null),nt=!1):Bt.__webglFramebuffer===void 0?I.setupRenderTarget(R):Bt.__hasExternalTextures&&I.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);let $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Pt=!0);let Gt=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[Y])?j=Gt[Y][tt]:j=Gt[Y],bt=!0):ft.isWebGL2&&R.samples>0&&I.useMultisampledRTT(R)===!1?j=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?j=Gt[tt]:j=Gt,b.copy(R.viewport),D.copy(R.scissor),F=R.scissorTest}else b.copy(z).multiplyScalar(Z).floor(),D.copy(O).multiplyScalar(Z).floor(),F=B;if(dt.bindFramebuffer(H.FRAMEBUFFER,j)&&ft.drawBuffers&&nt&&dt.drawBuffers(R,j),dt.viewport(b),dt.scissor(D),dt.setScissorTest(F),bt){let Bt=kt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Bt.__webglTexture,tt)}else if(Pt){let Bt=kt.get(R.texture),$t=Y||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.__webglTexture,tt||0,$t)}P=-1},this.readRenderTargetPixels=function(R,Y,tt,nt,j,bt,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Nt=Nt[Pt]),Nt){dt.bindFramebuffer(H.FRAMEBUFFER,Nt);try{let Bt=R.texture,$t=Bt.format,Gt=Bt.type;if($t!==Zn&&Et.convert($t)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Wt=Gt===Xr&&(ht.has("EXT_color_buffer_half_float")||ft.isWebGL2&&ht.has("EXT_color_buffer_float"));if(Gt!==Hi&&Et.convert(Gt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===Oi&&(ft.isWebGL2||ht.has("OES_texture_float")||ht.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-nt&&tt>=0&&tt<=R.height-j&&H.readPixels(Y,tt,nt,j,Et.convert($t),Et.convert(Gt),bt)}finally{let Bt=T!==null?kt.get(T).__webglFramebuffer:null;dt.bindFramebuffer(H.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(R,Y,tt=0){let nt=Math.pow(2,-tt),j=Math.floor(Y.image.width*nt),bt=Math.floor(Y.image.height*nt);I.setTexture2D(Y,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,R.x,R.y,j,bt),dt.unbindTexture()},this.copyTextureToTexture=function(R,Y,tt,nt=0){let j=Y.image.width,bt=Y.image.height,Pt=Et.convert(tt.format),Nt=Et.convert(tt.type);I.setTexture2D(tt,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,tt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,tt.unpackAlignment),Y.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,j,bt,Pt,Nt,Y.image.data):Y.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Pt,Y.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,nt,R.x,R.y,Pt,Nt,Y.image),nt===0&&tt.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),dt.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,tt,nt,j=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let bt=R.max.x-R.min.x+1,Pt=R.max.y-R.min.y+1,Nt=R.max.z-R.min.z+1,Bt=Et.convert(nt.format),$t=Et.convert(nt.type),Gt;if(nt.isData3DTexture)I.setTexture3D(nt,0),Gt=H.TEXTURE_3D;else if(nt.isDataArrayTexture||nt.isCompressedArrayTexture)I.setTexture2DArray(nt,0),Gt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,nt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,nt.unpackAlignment);let Wt=H.getParameter(H.UNPACK_ROW_LENGTH),Ie=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Mn=H.getParameter(H.UNPACK_SKIP_PIXELS),Xe=H.getParameter(H.UNPACK_SKIP_ROWS),gi=H.getParameter(H.UNPACK_SKIP_IMAGES),Se=tt.isCompressedTexture?tt.mipmaps[j]:tt.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,Se.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Se.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,R.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,R.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,R.min.z),tt.isDataTexture||tt.isData3DTexture?H.texSubImage3D(Gt,j,Y.x,Y.y,Y.z,bt,Pt,Nt,Bt,$t,Se.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Gt,j,Y.x,Y.y,Y.z,bt,Pt,Nt,Bt,Se.data)):H.texSubImage3D(Gt,j,Y.x,Y.y,Y.z,bt,Pt,Nt,Bt,$t,Se),H.pixelStorei(H.UNPACK_ROW_LENGTH,Wt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Mn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Xe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gi),j===0&&nt.generateMipmaps&&H.generateMipmap(Gt),dt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,dt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===$l?"display-p3":"srgb",e.unpackColorSpace=ce.workingColorSpace===Ja?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===me?ls:Hf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ls?me:Ti}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Al=class extends Zr{};Al.prototype.isWebGL1Renderer=!0;var Ra=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qi=class extends he{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new L,Jr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$r=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Lr=new L,Js=new L,$s=new L,Ks=new gt,Ur=new gt,ed=new ne,jo=new L,Dr=new L,Qo=new L,xf=new gt,jc=new gt,_f=new gt,Ia=class extends he{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pa(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Jr(i,3,0,!1)),Zs.setAttribute("uv",new Jr(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new gt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ta(jo.set(-.5,-.5,0),$s,o,Js,s,r),ta(Dr.set(.5,-.5,0),$s,o,Js,s,r),ta(Qo.set(.5,.5,0),$s,o,Js,s,r),xf.set(0,0),jc.set(1,0),_f.set(1,1);let a=t.ray.intersectTriangle(jo,Dr,Qo,!1,Lr);if(a===null&&(ta(Dr.set(-.5,.5,0),$s,o,Js,s,r),jc.set(0,1),a=t.ray.intersectTriangle(jo,Qo,Dr,!1,Lr),a===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:Bi.getInterpolation(Lr,jo,Dr,Qo,xf,jc,_f,new gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ta(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ur.x=r*Ks.x-s*Ks.y,Ur.y=s*Ks.x+r*Ks.y):Ur.copy(Ks),n.copy(t),n.x+=Ur.x,n.y+=Ur.y,n.applyMatrix4(ed)}var Kr=class extends Me{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new ne,yf=new ne,ea=[],vf=new Nn,fy=new ne,Nr=new Rt,zr=new oi,hs=class extends Rt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),vf.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(vf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(i),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),yf.multiplyMatrices(i,js),Nr.matrixWorld=yf,Nr.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var zn=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mf=new L,bf=new L,Sf=new ne,Qc=new Ai,na=new oi,ur=class extends he{constructor(t=new ee,e=new zn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Mf.fromBufferAttribute(e,s-1),bf.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Mf.distanceTo(bf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;Sf.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(Sf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=new L,c=new L,u=new L,f=new L,d=this.isLineSegments?2:1,p=i.index,g=i.attributes.position;if(p!==null){let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=d){let w=p.getX(_),S=p.getX(_+1);if(h.fromBufferAttribute(g,w),c.fromBufferAttribute(g,S),Qc.distanceSqToSegment(h,c,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let P=t.ray.origin.distanceTo(f);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=d){if(h.fromBufferAttribute(g,_),c.fromBufferAttribute(g,_+1),Qc.distanceSqToSegment(h,c,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},wf=new L,Tf=new L,li=class extends ur{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)wf.fromBufferAttribute(e,s),Tf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+wf.distanceTo(Tf);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fn=class extends Dn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],f=i[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,l=new ne;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},jr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let i=e||new gt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends jr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let f=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;f*=c,d*=c,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ia=new L,tl=new Ql,el=new Ql,nl=new Ql,Qr=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),h=ia);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ia),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),tl.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,p,x,g),el.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,p,x,g),nl.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,p,x,g)}else this.curveType==="catmullrom"&&(tl.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),el.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),nl.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(tl.calc(l),el.calc(l),nl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ef(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function dy(n,t){let e=1-n;return e*e*t}function py(n,t){return 2*(1-n)*n*t}function my(n,t){return n*n*t}function kr(n,t,e,i){return dy(n,t)+py(n,e)+my(n,i)}function gy(n,t){let e=1-n;return e*e*e*t}function xy(n,t){let e=1-n;return 3*e*e*n*t}function _y(n,t){return 3*(1-n)*n*n*t}function yy(n,t){return n*n*n*t}function Vr(n,t,e,i,s){return gy(n,t)+xy(n,e)+_y(n,i)+yy(n,s)}var La=class extends On{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends On{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y),Vr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends On{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends On{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends On{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends On{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(kr(t,s.x,r.x,o.x),kr(t,s.y,r.y,o.y),kr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Ef(a,l.x,h.x,c.x,u.x),Ef(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Il=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Qr,CubicBezierCurve:La,CubicBezierCurve3:Rl,EllipseCurve:jr,LineCurve:Ua,LineCurve3:Pl,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:za}),Ll=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}},Fa=class extends Ll{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ua(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Da(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new La(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new za(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new jr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var nn=class n extends ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function y(){let v=new L,w=new L,S=0,T=(e-t)/i;for(let P=0;P<=r;P++){let M=[],b=P/r,D=b*(e-t)+t;for(let F=0;F<=s;F++){let $=F/s,E=$*l+a,N=Math.sin(E),W=Math.cos(E);w.x=D*N,w.y=-b*i+g,w.z=D*W,u.push(w.x,w.y,w.z),v.set(N,T,W).normalize(),f.push(v.x,v.y,v.z),d.push($,1-b),M.push(p++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let b=x[M][P],D=x[M+1][P],F=x[M+1][P+1],$=x[M][P+1];c.push(b,D,$),c.push(D,F,$),S+=6}h.addGroup(m,S,0),m+=S}function _(v){let w=p,S=new gt,T=new L,P=0,M=v===!0?t:e,b=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let D=p;for(let F=0;F<=s;F++){let E=F/s*l+a,N=Math.cos(E),W=Math.sin(E);T.x=M*W,T.y=g*b,T.z=M*N,u.push(T.x,T.y,T.z),f.push(0,b,0),S.x=N*.5+.5,S.y=W*.5*b+.5,d.push(S.x,S.y),p++}for(let F=0;F<s;F++){let $=w+F,E=D+F;v===!0?c.push(E,E+1,$):c.push(E+1,E,$),P+=3}h.addGroup(m,P,v===!0?1:2),m+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class n extends nn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class n extends ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new L,v=new L,w=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],w),l(_,v,w,y)}function l(y,_,v,w){let S=w+1,T=[];for(let P=0;P<=S;P++){T[P]=[];let M=y.clone().lerp(v,P/S),b=_.clone().lerp(v,P/S),D=S-P;for(let F=0;F<=D;F++)F===0&&P===S?T[P][F]=M:T[P][F]=M.clone().lerp(b,F/D)}for(let P=0;P<S;P++)for(let M=0;M<2*(S-P)-1;M++){let b=Math.floor(M/2);M%2===0?(f(T[P][b+1]),f(T[P+1][b]),f(T[P][b])):(f(T[P][b+1]),f(T[P+1][b+1]),f(T[P+1][b]))}}function h(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;o.push(v,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],w=o[y+4],S=Math.max(_,v,w),T=Math.min(_,v,w);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new L,_=new L,v=new L,w=new L,S=new gt,T=new gt,P=new gt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),w.copy(y).add(_).add(v).divideScalar(3);let D=g(w);x(S,b+0,y,D),x(T,b+2,_,D),x(P,b+4,v,D)}}function x(y,_,v,w){w<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var sa=new L,ra=new L,il=new L,oa=new Bi,ka=class extends ee{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(nr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){o?(h[0]=o.getX(p),h[1]=o.getX(p+1),h[2]=o.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:x,b:g,c:m}=oa;if(x.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),oa.getNormal(il),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],w=u[_],S=oa[c[y]],T=oa[c[_]],P=`${v}_${w}`,M=`${w}_${v}`;M in f&&f[M]?(il.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(T.x,T.y,T.z)),f[M]=null):P in f||(f[P]={index0:h[y],index1:h[_],normal:il.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];sa.fromBufferAttribute(a,x),ra.fromBufferAttribute(a,g),d.push(sa.x,sa.y,sa.z),d.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new zt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},us=class extends Fa{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fa().fromJSON(s))}return this}},vy={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=nd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,f,d;if(i&&(r=Ty(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>c&&(c=f);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return to(r,o,e,a,l,d,0),o}};function nd(n,t,e,i,s){let r,o;if(s===zy(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Af(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Af(r,n[r],n[r+1],o);return o&&Ka(o,o.next)&&(no(o),o=o.next),o}function fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ka(e,e.next)||we(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function to(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Py(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?by(n,i,s,r):My(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),no(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Sy(fs(n),t,e),to(n,t,e,i,s,r,2)):o===2&&wy(n,t,e,i,s,r):to(fs(n),t,e,i,s,r,1);break}}}function My(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=u&&p.y<=d&&er(s,a,r,l,o,h,p.x,p.y)&&we(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function by(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,f=o.y,d=a<l?a<h?a:h:l<h?l:h,p=c<u?c<f?c:f:u<f?u:f,x=a>l?a>h?a:h:l>h?l:h,g=c>u?c>f?c:f:u>f?u:f,m=Ul(d,p,t,e,i),y=Ul(x,g,t,e,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&er(a,c,l,u,h,f,_.x,_.y)&&we(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&er(a,c,l,u,h,f,v.x,v.y)&&we(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&er(a,c,l,u,h,f,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&er(a,c,l,u,h,f,v.x,v.y)&&we(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Sy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ka(s,r)&&id(s,i,i.next,r)&&eo(s,r)&&eo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),no(i),no(i.next),i=n=r),i=i.next}while(i!==n);return fs(i)}function wy(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uy(o,a)){let l=sd(o,a);o=fs(o,o.next),l=fs(l,l.next),to(o,t,e,i,s,r,0),to(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ty(n,t,e,i){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=nd(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(Ly(h));for(s.sort(Ey),r=0;r<s.length;r++)e=Ay(s[r],e);return e}function Ey(n,t){return n.x-t.x}function Ay(n,t){let e=Cy(n,t);if(!e)return t;let i=sd(e,n);return fs(i,i.next),fs(e,e.next)}function Cy(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&er(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),eo(e,n)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&Ry(s,e)))&&(s=e,c=u)),e=e.next;while(e!==a);return s}function Ry(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function Py(n,t,e,i){let s=n;do s.z===0&&(s.z=Ul(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Iy(s)}function Iy(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Ul(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ly(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function er(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Uy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Dy(n,t)&&(eo(n,t)&&eo(t,n)&&Ny(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||Ka(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ka(n,t){return n.x===t.x&&n.y===t.y}function id(n,t,e,i){let s=ca(we(n,t,e)),r=ca(we(n,t,i)),o=ca(we(e,i,n)),a=ca(we(e,i,t));return!!(s!==r&&o!==a||s===0&&aa(n,e,t)||r===0&&aa(n,i,t)||o===0&&aa(e,n,i)||a===0&&aa(e,t,i))}function aa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ca(n){return n>0?1:n<0?-1:0}function Dy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function eo(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function Ny(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sd(n,t){let e=new Dl(n.i,n.x,n.y),i=new Dl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Af(n,t,e,i){let s=new Dl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zy(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Cf(t),Rf(i,t);let o=t.length;e.forEach(Cf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rf(i,e[l]);let a=vy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Rf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fr=class n extends Ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Va=class n extends Ba{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ga=class n extends ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],c=[],u=t,f=(e-t)/s,d=new L,p=new gt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,c.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,_=y,v=y+i+1,w=y+i+2,S=y+1;a.push(_,v,S),a.push(v,w,S)}}this.setIndex(a),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dr=class n extends ee{constructor(t=new us([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function h(c){let u=s.length/3,f=c.extractPoints(e),d=f.shape,p=f.holes;Gr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];Gr.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=Gr.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],_=y[0]+u,v=y[1]+u,w=y[2]+u;i.push(_,v,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fy(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Fy(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var pr=class n extends ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+v,1-_),y.push(h++)}c.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=c[m][y+1],v=c[m][y],w=c[m+1][y],S=c[m+1][y+1];(m!==0||o>0)&&d.push(_,v,S),(m!==i-1||l<Math.PI)&&d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yi=class n extends ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(p/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ha=class n extends ee{constructor(t=new Na(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,h=new gt,c=new L,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){c=t.getPointAt(_/e,c);let v=o.normals[_],w=o.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,P=Math.sin(T),M=-Math.cos(T);l.x=M*v.x+P*w.x,l.y=M*v.y+P*w.y,l.z=M*v.z+P*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let w=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),T=(s+1)*_+v,P=(s+1)*(_-1)+v;p.push(w,S,P),p.push(S,T,P)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Il[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Wa=class extends ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Re=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wf,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mr=class extends zn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function la(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends gr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-i;break;case Ru:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,l=2*i-e;break;case Ru:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let w=0;w!==a;++w)r[w]=m*o[c+w]+y*o[h+w]+_*o[l+w]+v*o[u+w];return r}},zl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[l+f]*c;return r}},Fl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=la(e,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:la(t.times,Array),values:la(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Oy(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=fa;var ds=class extends Jn{};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ua;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Jn{};Ol.prototype.ValueTypeName="color";var Bl=class extends Jn{};Bl.prototype.ValueTypeName="number";var kl=class extends gr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)wn.slerpFlat(r,0,o,h-a,o,h,l);return r}},io=class extends Jn{InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.DefaultInterpolation=fa;io.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Jn{};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ua;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends Jn{};Vl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},By=new Gl,Hl=class{constructor(t){this.manager=t!==void 0?t:By,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends he{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Zi=class extends so{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sl=new ne,Pf=new L,If=new L,Xa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pf),If.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(If),e.updateMatrixWorld(),sl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=class extends Xa{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=lr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},qa=class extends so{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xl=class extends Xa{constructor(){super(new ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(he.DEFAULT_UP),this.updateMatrix(),this.target=new he,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var th="\\[\\]\\.:\\/",ky=new RegExp("["+th+"]","g"),eh="[^"+th+"]",Vy="[^"+th.replace("\\.","")+"]",Gy=/((?:WC+[\/:])*)/.source.replace("WC",eh),Hy=/(WCOD+)?/.source.replace("WCOD",Vy),Wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Xy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),qy=new RegExp("^"+Gy+Hy+Wy+Xy+"$"),Yy=["material","materials","bones","map"],ql=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ky,"")}static parseTrackName(t){let e=qy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=ql;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var Ya=class{constructor(t,e,i=0,s=1/0){this.ray=new Ai(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Yl(t,this,i,e),i.sort(Lf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Yl(t[s],this,i,e);return i.sort(Lf),i}};function Lf(n,t){return n.distance-t.distance}function Yl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Yl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ms=[{id:"atlas",title:["ATLAS","T-07"],name:"ATLAS T-07",origin:"\u5730\u5F62\u7814\u7A76\u6240",era:"\u539F\u521B",subtitle:"\u5168\u5730\u5F62\u52D8\u6D4B\u5766\u514B",story:"T-07 \u662F\u8BD5\u9A8C\u573A\u7684\u539F\u521B\u52D8\u6D4B\u8F66\u3002\u8F66\u8EAB\u4E24\u4FA7\u7684\u6A59\u8272\u8BC6\u522B\u6761\u3001\u70AE\u5854\u4E0A\u7684\u5168\u666F\u89C2\u6D4B\u4EEA\u548C\u5916\u9732\u7684\u72EC\u7ACB\u60AC\u6302\uFF0C\u90FD\u662F\u8FD9\u8F86\u8F66\u7684\u8FA8\u8BC6\u70B9\u3002"},{id:"ft",title:["Renault","FT"],name:"\u96F7\u8BFA FT",origin:"\u6CD5\u56FD",era:"\u4E00\u6218",subtitle:"\u96F7\u8BFA FT \u8F7B\u578B\u5766\u514B",story:"1917 \u5E74\uFF0C\u6CD5\u56FD\u96F7\u8BFA\u7814\u5236\u51FA FT\u3002\u9A7E\u9A76\u5458\u5728\u524D\uFF0C\u53D1\u52A8\u673A\u5728\u540E\uFF0C\u4E2D\u95F4\u662F\u4E00\u5EA7\u53EF\u65CB\u8F6C\u7684\u5355\u4EBA\u70AE\u5854\u3002\u7ED5\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u9AD8\u9AD8\u7FD8\u8D77\u7684\u5C65\u5E26\u524D\u7AEF\u548C\u8F66\u5C3E\u4F38\u51FA\u7684\u77ED\u67B6\u3002",source:["\u6FB3\u5927\u5229\u4E9A\u6218\u4E89\u7EAA\u5FF5\u9986","https://www.awm.gov.au/collection/C954821"]},{id:"sherman",title:["M4","Sherman"],name:"M4 \u8C22\u5C14\u66FC",origin:"\u7F8E\u56FD",era:"\u4E8C\u6218",subtitle:"M4 \u8C22\u5C14\u66FC\u4E2D\u578B\u5766\u514B",story:"\u7F8E\u56FD M4 \u4E8E 1942 \u5E74\u6295\u5165\u751F\u4EA7\u3002\u6E38\u620F\u6A21\u578B\u9009\u53D6\u710A\u63A5\u8F66\u4F53\u7684\u5916\u5F62\uFF0C\u8F66\u8EAB\u9AD8\uFF0C\u70AE\u5854\u8F6E\u5ED3\u5706\u6DA6\u3002\u5207\u5230\u4FA7\u89C6\uFF0C\u516D\u4E2A\u8D1F\u91CD\u8F6E\u5206\u6210\u4E09\u5BF9\uFF0C\u4E00\u773C\u5C31\u80FD\u8BA4\u51FA\u6765\u3002",source:["\u82F1\u56FD\u5766\u514B\u535A\u7269\u9986","https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman"]},{id:"type59",title:["Type","59"],name:"59 \u5F0F",origin:"\u4E2D\u56FD",era:"1950 \u5E74\u4EE3",subtitle:"59 \u5F0F\u4E2D\u578B\u5766\u514B",story:"1959 \u5E74\uFF0C\u56FD\u4EA7 59 \u5F0F\u5766\u514B\u9996\u6B21\u53C2\u52A0\u56FD\u5E86\u9605\u5175\u3002\u4F4E\u77EE\u7684\u5706\u5F62\u94F8\u9020\u70AE\u5854\u662F\u5B83\u7684\u5916\u89C2\u6807\u5FD7\u3002\u6A21\u578B\u4FDD\u7559\u4E86\u4E94\u4E2A\u5927\u8D1F\u91CD\u8F6E\uFF0C\u4EE5\u53CA\u8F66\u5C3E\u6A2A\u7F6E\u7684\u5706\u7B52\u5F62\u6CB9\u6876\u3002",source:["\u56FD\u9632\u90E8 \xB7 \u9605\u5175\u5F71\u50CF\u6863\u6848","https://www.mod.gov.cn/gfbw/tp_214132/jskj/4827567_3.html"]},{id:"abrams",title:["M1","Abrams"],name:"M1 \u827E\u5E03\u62C9\u59C6\u65AF",origin:"\u7F8E\u56FD",era:"1980 \u5E74\u4EE3",subtitle:"M1 \u827E\u5E03\u62C9\u59C6\u65AF\u4E3B\u6218\u5766\u514B",story:"\u7F8E\u56FD\u9646\u519B\u4ECE 1980 \u5E74\u5F00\u59CB\u63A5\u6536 M1\u3002\u5B83\u7684\u526A\u5F71\u7531\u5BBD\u9614\u7684\u6954\u5F62\u70AE\u5854\u548C\u4F4E\u5E73\u8F66\u4F53\u6784\u6210\u3002\u6A21\u578B\u7528\u4E86\u6C99\u8272\u6D82\u88C5\uFF0C\u4ECE\u4E0A\u65B9\u8FD8\u80FD\u770B\u5230\u70AE\u5854\u540E\u90E8\u7684\u50A8\u7269\u67B6\u3002",source:["\u7F8E\u56FD\u56FD\u9632\u90E8 \xB7 M1 \u9879\u76EE\u8BB0\u5F55\uFF08PDF\uFF09","https://media.defense.gov/1992/Jun/16/2001714609/-1/-1/1/92-104.pdf#page=9"]}];function rd(n,t,e,i){let s=c=>document.getElementById(c),r=s("garage"),o=s("garage-list"),a=ms[0],l=a;function h(c){l=c;for(let f of o.children)f.setAttribute("aria-pressed",String(f.dataset.model===c.id));s("garage-art").src="./vehicles/"+c.id+".webp",s("garage-art").alt=c.name+" \u6E38\u620F\u6A21\u578B",s("garage-era").textContent=c.origin+" / "+c.era,s("garage-name").textContent=c.name,s("garage-story").textContent=c.story,s("garage-drive").textContent=c===a?"\u8FD4\u56DE\u9A7E\u9A76":"\u9A7E\u9A76\u8FD9\u8F86\u8F66",s("garage-drive").disabled=i()&&c!==a,s("garage-drive").disabled&&(s("garage-drive").textContent="\u7ED3\u675F\u672C\u6B21\u8DEF\u7EBF\u540E\u53EF\u6362\u8F66");let u=s("garage-source");u.hidden=!c.source,c.source?(u.textContent=c.source[0]+" \u2197",u.href=c.source[1]):u.removeAttribute("href")}for(let c of ms){let u=document.createElement("button"),f=document.createElement("b"),d=document.createElement("small");u.type="button",u.dataset.model=c.id,f.textContent=c.name,d.textContent=c.origin+" \xB7 "+c.era,u.append(f,d),o.append(u),u.onclick=()=>h(c)}return s("open-garage").onclick=()=>{h(a),r.showModal(),o.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})},s("garage-compare").onclick=()=>{r.close(),e(l.id)},s("close-garage").onclick=()=>r.close(),s("garage-drive").onclick=()=>{a!==l&&(n(l.id),a=l,s("model-title").firstElementChild.textContent=a.title[0],s("model-title").lastElementChild.textContent=a.title[1],s("model-subtitle").textContent=a.subtitle,s("visor-model").textContent=a.title.join(" "),document.querySelector(".drawing-code").textContent="DWG. "+a.title.at(-1).toUpperCase()),r.close()},r.addEventListener("close",t),r}var ro=new L;function Bn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ro.copy(t),ro[i]=0,ro.normalize();let h=.5*o/(o+a),c=1-ro.angleTo(n)/l;return Math.sign(ro[e])===1?c*h:a/(o+a)+h+h*(1-c)}var _r=class extends Be{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,h=new L(t,e,i).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=c.length/6,p=new L,x=.5/s;for(let g=0,m=0;g<c.length;g+=3,m+=2)switch(a.fromArray(c,g),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[g+0]=h.x*Math.sign(a.x)+l.x*r,c[g+1]=h.y*Math.sign(a.y)+l.y*r,c[g+2]=h.z*Math.sign(a.z)+l.z*r,u[g+0]=l.x,u[g+1]=l.y,u[g+2]=l.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=Bn(p,l,"z","y",r,i),f[m+1]=1-Bn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-Bn(p,l,"z","y",r,i),f[m+1]=1-Bn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-Bn(p,l,"x","z",r,t),f[m+1]=Bn(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),f[m+0]=1-Bn(p,l,"x","z",r,t),f[m+1]=1-Bn(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),f[m+0]=1-Bn(p,l,"x","y",r,t),f[m+1]=1-Bn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=Bn(p,l,"x","y",r,t),f[m+1]=1-Bn(p,l,"y","x",r,e);break}}};function gs(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ee,h=0;for(let c=0;c<n.length;++c){let u=n[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=n[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=od(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][f]);let p=od(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function od(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new t(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Me(o,e,i);return s!==void 0&&(l.gpuType=s),l}function Zy(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createImageData(256,256),i=137,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296);for(let o=0;o<e.data.length;o+=4){let a=230+s()*25;e.data.set([a,a,a-2,255],o)}t.putImageData(e,0,0);for(let o=0;o<350;o++){let a=s()*256,l=s()*256;t.fillStyle=o%4?"#685f4930":"#f8f0d76a",t.fillRect(a,l,.6+s()*4,.5+s())}let r=new Fn(n);return r.wrapS=r.wrapT=Hr,r.colorSpace=me,r.anisotropy=4,r}var Jy=Zy(),ad=!1;function co(n){let t=new Map,e=[];for(let i of[...n.children]){if(i.isGroup){co(i);continue}if(!i.isMesh||i.isInstancedMesh||i.userData.articulated||i.material.map)continue;i.updateMatrix();for(let c of i.children)c.isLineSegments&&e.push(c.geometry.clone().applyMatrix4(i.matrix));let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix);let r=s.attributes.position,o=s.attributes.normal,a=new Float32Array(r.count*2);for(let c=0;c<r.count;c++){let u=Math.abs(o.getX(c)),f=Math.abs(o.getY(c)),d=Math.abs(o.getZ(c));a[c*2]=(u>f&&u>d?r.getZ(c):r.getX(c))*1.2,a[c*2+1]=(f>d&&f>u?r.getZ(c):r.getY(c))*1.2}s.setAttribute("uv",new Me(a,2));let l=new Float32Array(s.attributes.position.count*3);for(let c=0;c<l.length;c+=3)i.material.color.toArray(l,c);s.setAttribute("color",new Me(l,3));let h=i.material.side;t.has(h)||t.set(h,[]),t.get(h).push(s),n.remove(i)}for(let[i,s]of t){let r=new Rt(gs(s),new Re({vertexColors:!0,side:i,map:Jy,roughness:.72,metalness:.14}));r.castShadow=r.receiveShadow=!0,n.add(r),s.forEach(o=>o.dispose())}e.length&&(n.add(new li(gs(e),new zn({color:3423282,transparent:!0,opacity:.49}))),e.forEach(i=>i.dispose()))}var Ge=3423282,xs=8488806,Pi=11974816;var De=5134919,nh=3291446,xe=6712925,oo=13857851,hi=14802375,ih=new Map,sh=new Map;function oh(n){return ih.has(n)||ih.set(n,new Re({color:n,roughness:.86,metalness:.08})),ih.get(n)}function tc(n,t){return sh.has(n)||sh.set(n,t()),sh.get(n)}function yr(n,t,e,i=0,s=0,r=0,o=!1){let a=new Rt(t,oh(e));if(a.position.set(i,s,r),a.castShadow=!0,a.receiveShadow=!0,n.add(a),o){let l=new li(tc("edge"+t.uuid,()=>new ka(t,25)),new zn({color:Ge,transparent:!0,opacity:.49}));a.add(l)}return a}function vt(n,t,e,i,s,r,o,a,l=!1){return yr(n,tc([s,r,o].join("/"),()=>!ad&&Math.min(s,r,o)>.035?new _r(s,r,o,1,Math.min(.043,s*.12,r*.14,o*.12)):new Be(s,r,o)),a,t,e,i,l)}function Mt(n,t,e,i,s,r,o,a,l="y",h=16){let c=yr(n,tc([s,r,o,h].join(":"),()=>new nn(s,r,o,h)),a,t,e,i);return l==="x"&&(c.rotation.z=-Math.PI/2),l==="z"&&(c.rotation.x=Math.PI/2),c}function ui(n,t,e,i,s){let r=new L(...t),o=new L(...e),a=o.clone().sub(r),l=Mt(n,0,0,0,i,i,a.length(),s,"y",8);return l.position.copy(r).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),l}function $n(n,t,e){n.userData.plateProfile??=t;let i=t[0].length,s=[],r=[];for(let h of t)for(let c of h)s.push(...c);for(let h=0;h<t.length-1;h++)for(let c=0;c<i;c++){let u=(c+1)%i,f=h*i+c,d=h*i+u;r.push(f,d,d+i,f,d+i,f+i)}for(let h=1;h<i-1;h++){r.push(0,h+1,h);let c=(t.length-1)*i;r.push(c,c+h,c+h+1)}let o=new ee;o.setAttribute("position",new zt(s,3)),o.setIndex(r);let a=o.toNonIndexed();a.computeVertexNormals();let l=yr(n,a,e,0,0,0,!0);return l.material=oh(e).clone(),l.material.side=le,l}function Te(n,t,e,i,s){return[[n-s,i,-e],[t+s,i,-e],[t,i,-e+s],[t,i,e-s],[t+s,i,e],[n-s,i,e],[n,i,e-s],[n,i,-e+s]]}function rh(n,t,e,i,s,r,o){let a=document.createElement("canvas");a.width=384,a.height=112;let l=a.getContext("2d");l.fillStyle="#e8e7cf",l.font="bold 78px monospace",l.fillText(t,4,83);let h=new Fn(a);h.colorSpace=me;let c=new Rt(new un(r,r*112/384),new ge({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return c.position.set(e,i,s),o<0&&(c.rotation.y=Math.PI),n.add(c),c}function _s(n,t,e){for(let i=1;i<t.length;i++)ui(n,t[i-1],t[i],.023,e)}function ao(n,t,e,i){let s=new Qr(t.map(r=>new L(...r)));return yr(n,new Ha(s,Math.max(8,t.length*3),e,6,!1),i)}function En(n,t,e,i,s,r,o,a="z"){let l=yr(n,tc(["hoop",s,r].join("/"),()=>new Yi(s,r,6,32)),o,t,e,i);return a==="x"&&(l.rotation.y=Math.PI/2),a==="y"&&(l.rotation.x=Math.PI/2),l}function ja(n,t,e={}){let i=e.offset??1.22,s=t*i,r=new wt;n.add(r),r.position.z=s;let o=[],a=e.wheels??[-1.91,-1.15,-.39,.39,1.15,1.91],l=[],h=e.radius??.43,c=h+.08,u=e.frontLift??0;r.scale.set(e.length??1,1,e.width??1);function f(b,D,F,$=!1){let E=new wt;E.position.set(b,D,0),r.add(E),Mt(E,0,0,0,F,F,.35,nh,"z",24),Mt(E,0,0,t*.19,F*.85,F*.85,.06,De,"z",20),Mt(E,0,0,t*.23,F*.66,F*.66,.055,e.paint??xs,"z",20),Mt(E,0,0,t*.272,F*.29,F*.34,.07,xe,"z",12);for(let N=0;N<($?9:6);N++){let W=N*2*Math.PI/($?9:6);Mt(E,Math.cos(W)*F*.51,Math.sin(W)*F*.51,t*.268,$?.058:.029,$?.058:.029,.014,$?nh:hi,"z",6)}En(E,0,0,t*.236,F*.78,.013,10658698),En(E,0,0,t*.281,F*.31,.016,Ge),Mt(E,0,0,t*.302,F*.16,F*.22,.051,9344125,"z",8);for(let N=0;N<($?14:6);N++){let W=2*Math.PI*N/($?14:6);if($){let Z=vt(E,F*.95*Math.cos(W),F*.95*Math.sin(W),0,F*.22,F*.22,.29,xe);Z.rotation.z=W}else{let Z=F*.46,k=vt(E,Z*Math.cos(W),Z*Math.sin(W),t*.255,F*.31,.035,.035,10264967);k.rotation.z=W;let U=W+.51;Mt(E,F*.46*Math.cos(U),F*.46*Math.sin(U),t*.263,.043,.043,.014,De,"z",10)}}return co(E),E}function d(b,D){return D.map((F,$)=>{let E=$?b.clone():b;return E.position.x=F,$&&r.add(E),E})}o.push(...d(f(a[0],c,h),a));let p=d(f(-2.52,.84,.37,!0),[-2.52,2.52]);p[1].position.y+=u;for(let b=0;b<a.length;b++)l.push(ui(r,[a[b]-.27,.96,-t*.04],[a[b],c,-t*.04],.075,xe));l.forEach(b=>b.userData.articulated=!0);let x=80,g=new hs(new Be(.152,.12,.52),oh(nh),x),m=new wt;vt(m,0,-.04,0,.118,.06,.34,3751224);for(let b of[-1,1]){let D=vt(m,0,-.06,b*.165,.038,.043,.19,9539966);D.rotation.y=b*.27,Mt(m,.042,.013,b*.25,.043,.043,.046,7830896,"z",8),Mt(m,.042,.013,b*.279,.021,.021,.014,11184018,"z",6)}co(m);let y=m.children.find(b=>b.isMesh),_=new hs(y.geometry,y.material,x);_.userData.fineTrackDetails=!0,vt(r,-.05,1.075,0,4.75,.1,.23,Ge);for(let b of[-1.45,-.48,.48,1.45])Mt(r,b,.99,t*.04,.13,.13,.27,xe,"z",18);g.castShadow=!0,g.receiveShadow=!0,r.add(g,_);let v=new he,w=0;function S(b,D,F){let{links:$,pads:E,wheels:N,suspension:W,sprockets:Z}=F,k=[];function U(A,V){k.push(new gt(A,V))}U(-2.52-.39,.84),U(-2.8,.52),U(a[0],.09+D[0]);for(let A=1;A<a.length;A++)U(a[A],.09+D[A]);U(2.8,.52+u),U(2.91,.84+u),U(2.86,1.06+u),U(2.69,1.2+u),U(2.49,1.24+u),U(1.2,1.18),U(0,1.16),U(-1.2,1.18),U(-2.52,1.24),U(-2.75,1.15),U(-2.88,1.02),k.push(k[0]);let z=[0];for(let A=1;A<k.length;A++)z.push(z[A-1]+k[A].distanceTo(k[A-1]));let O=z.at(-1),B=(-b%O+O)%O;for(let A=0;A<x;A++){let V=(B+A*O/x)%O,J=1;for(;z[J]<V;)J++;let et=k[J-1],q=k[J],Q=(V-z[J-1])/(z[J]-z[J-1]),X=Math.atan2(q.y-et.y,q.x-et.x),it=et.x+(q.x-et.x)*Q,st=et.y+(q.y-et.y)*Q;v.position.set(it,st,0),v.rotation.set(0,0,X),v.updateMatrix(),$.setMatrixAt(A,v.matrix),v.position.set(it+Math.sin(X)*.05,st-Math.cos(X)*.05,0),v.updateMatrix(),E.setMatrixAt(A,v.matrix)}$.instanceMatrix.needsUpdate=E.instanceMatrix.needsUpdate=!0,N.forEach((A,V)=>{A.position.y=c+D[V],A.rotation.z=-b/h,W[V].position.y=(.96+c+D[V])/2}),Z.forEach(A=>A.rotation.z=-b/.37)}let T={links:g,pads:_,wheels:o,suspension:l,sprockets:p};function P(b,D,F){w+=b*D,S(w,F,T)}function M(b){let D=$=>b.children[r.children.indexOf($)],F={links:D(g),pads:D(_),wheels:o.map(D),suspension:l.map(D),sprockets:p.map(D)};return($,E)=>S($,E,F)}return{group:r,xs:a.map(b=>b*r.scale.x),side:t,offset:i,update:P,bindCopy:M,get travel(){return w}}}function vr(n=!1,t="atlas"){if(ad=n,t!=="atlas")return nv(t);let e=new wt,i=[ja(e,-1),ja(e,1)];$n(e,[Te(2.62,-2.38,.91,.64,.27),Te(2.91,-2.67,1.12,1.28,.19),Te(2.25,-2.49,1.06,1.68,.24)],xs);for(let p of[-1,1]){vt(e,-.06,1.35,p*1.24,5.3,.13,.58,De,!0);for(let[x,g]of[-1.92,-1.17,-.42,.33,1.08,1.83].entries()){vt(e,g,1.46,p*1.27,.71,.11,.51,x%3===1?Pi:xs,!0),vt(e,g,1.3,p*1.52,.71,.25,.08,x<2?De:xs,!0);for(let m of[-.24,.24])Mt(e,g+m,1.36,p*1.57,.024,.024,.021,hi,"z",6)}for(let x of[2.55,-2.44]){let g=vt(e,x,1.16,p*1.24,.37,.1,.56,De,!0);g.rotation.z=x>0?-.3:.3}for(let x of[1.68,-2.11])vt(e,x,1.68,p*.88,.21,.16,.17,De),vt(e,x+.11,1.69,p*.88,.018,.105,.125,hi);for(let x of[-1.83,-1.4])vt(e,x,1.74,p*1.16,.37,.38,.44,Pi,!0),vt(e,x,1.95,p*1.16,.41,.06,.48,De,!0),vt(e,x,1.74,p*1.4,.06,.24,.025,xe)}for(let p of[-1,1]){for(let[x,g]of[-1.89,-1.16,-.42,.33,1.08,1.84].entries()){vt(e,g,1.528,p*1.26,.59,.022,.36,x%2?8620402:10133378);for(let m of[1.14,1.37])Mt(e,g-.23,1.546,p*m,.027,.027,.024,xe,"y",6);for(let m of[-.17,.17])vt(e,g+m,1.42,p*1.565,.09,.1,.035,xe),Mt(e,g+m,1.46,p*1.585,.028,.028,.1,Pi,"x",8)}En(e,2.67,1.3,p*.76,.107,.034,5593676,"x"),ao(e,[[2.45,1.54,p*.7],[2.14,1.7,p*.69],[1.71,1.73,p*.8],[1.48,1.73,p*.87]],.024,6054225),Mt(e,2.14,1.72,p*.9,.13,.14,.18,Ge,"x",20),Mt(e,2.241,1.72,p*.9,.096,.102,.035,14863500,"x",20),En(e,2.26,1.72,p*.9,.106,.015,xe,"x"),ao(e,[[2.17,1.62,p*1.03],[2.22,1.86,p*1.02],[2.22,1.91,p*.88],[2.22,1.84,p*.78],[2.16,1.64,p*.78]],.018,De),ao(e,[[-2.37,1.57,p*1.47],[-1.84,1.59,p*1.53],[-.94,1.62,p*1.51],[.12,1.63,p*1.49],[.83,1.6,p*1.48]],.034,5791570);for(let x of[-1.73,-.72,.42])vt(e,x,1.61,p*1.51,.062,.095,.086,11118479);for(let x of[2.19,2.37,2.55])Mt(e,x,1.61-(x-2.19)*.62,p*.96,.035,.035,.032,11645597,"y",6)}for(let p of[-1,1]){let x=vt(e,2.43,1.57,p*.6,.92,.054,.35,9607034,!0);x.rotation.z=-.53;let g=vt(e,2.45,1.597,p*.59,.72,.017,.082,14273968);g.rotation.z=-.53;for(let y of[2.22,2.56]){let _=vt(e,y,1.64-(y-2.22)*.55,p*.67,.1,.037,.12,xe);_.rotation.z=-.5}let m=rh(e,"FIELDWORKS",.4,1.32,p*1.57,.68,p);m.position.z+=p*.008}vt(e,1.53,1.76,.64,.4,.2,.32,De,!0),vt(e,1.74,1.8,.64,.03,.065,.23,5732217);let s=vt(e,2.2,1.58,0,.76,.052,1.57,9738878,!0);s.rotation.z=-.47,rh(e,"FW  /  07",2.48,1.56,-.07,.83,1).rotation.set(-Math.PI/2+.47,0,-Math.PI/2,"ZXY");for(let p of[-.49,.48]){let x=vt(e,-2.33,1.72,p,.29,.032,.52,Ge);for(let g=0;g<6;g++)vt(e,-2.45+g*.046,1.75,p,.018,.03,.47,Pi)}vt(e,-1.88,1.704,0,1.02,.055,1.32,Ge,!0);for(let p=0;p<12;p++)vt(e,-2.32+p*.079,1.755,0,.033,.047,1.22,xe);Mt(e,1.8,1.735,-.12,.36,.36,.09,De),Mt(e,1.8,1.8,-.12,.32,.34,.045,Pi);for(let p of[-1,1])_s(e,[[2.25,1.64,p*.69],[2.43,1.56,p*.58],[2.64,1.44,p*.68]],hi),Mt(e,-2.45,1.62,p*.77,.15,.15,.46,xe,"z",12);let o=new wt;o.position.set(.16,1.7,0),e.add(o),Mt(o,0,.06,0,.91,.9,.17,Ge,"y",32),$n(o,[Te(1.21,-1.3,.84,.13,.36),Te(1.27,-1.36,1.01,.31,.29),Te(.95,-1.18,.78,.93,.29)],xs);let a=new wt;a.position.set(1.04,.54,0),o.add(a),Mt(o,1.08,.54,0,.27,.27,.69,xe,"z",30);let l=new wt;a.add(l),vt(a,.05,0,0,.53,.48,.59,De,!0),Mt(l,.43,0,0,.178,.2,.58,De,"x",12),Mt(l,1.3,0,0,.103,.155,1.5,Pi,"x",12),Mt(l,2.34,0,0,.079,.104,.82,xs,"x",12);for(let[p,x,g,m]of[[.53,.19,.15,xe],[.66,.185,.065,oo],[1.36,.145,.21,De],[2.65,.114,.22,De],[2.7,.116,.06,oo],[2.86,.145,.24,xe]])Mt(l,p,0,0,x,x,g,m,"x",12);Mt(l,2.984,0,0,.106,.106,.012,Ge,"x",24),En(l,2.991,0,0,.11,.014,10067596,"x");for(let p of[.34,.41,.48,.75,1.08,1.5,1.59,2.16,2.32])En(l,p,0,0,p<.54?.183:p<1.6?.14:.103,.012,5331274,"x");for(let p of[-1,1])Mt(a,.05,0,p*.31,.17,.17,.042,xs,"z",24),Mt(a,.05,0,p*.34,.073,.073,.04,xe,"z",8);let h=new he;h.position.set(3.03,0,0),l.add(h);let c=new he;c.position.set(-.71,.83,-1.01),o.add(c);let u=new wt;u.position.copy(c.position),o.add(u),vt(u,0,0,0,.41,.19,.04,Ge,!0);let f=new wt;f.position.y=.1,u.add(f),vt(f,0,-.09,-.035,.44,.19,.055,xe,!0);for(let p of[-1,1]){vt(o,-.24,.53,p*.933,1.09,.26,.09,De,!0);for(let g of[0,.1]){let m=vt(o,-.68+g,.53,p*.983,.046,.225,.015,oo);m.rotation.z=-.22}vt(o,-.91,.63,p*.9,.4,.25,.15,Pi,!0);for(let g of[-.12,.12])vt(o,-.91+g,.63,p*.982,.029,.24,.027,xe);for(let g of[.53,.69,.85])Mt(o,g,.46,p*.976,.035,.035,.034,hi,"z",6);let x=rh(o,"T-07",-.25,.54,p*.982,.7,p);x.rotation.z=0;for(let g of[-.92,-.65,.44]){let m=p*(.85-(g>.4?.04:0));_s(o,[[g,.67,m],[g,.77,m+p*.1],[g+.19,.77,m+p*.1],[g+.19,.67,m]],xe)}}Mt(o,-.38,.98,-.29,.44,.47,.1,De,"y",24),Mt(o,-.38,1.05,-.29,.395,.4,.09,Pi,"y",24);for(let p=0;p<8;p++){let x=p*Math.PI/4;Mt(o,-.38+Math.cos(x)*.34,1.107,-.29+Math.sin(x)*.34,.026,.026,.02,Ge,"y",6)}_s(o,[[-.48,1.1,-.29],[-.48,1.19,-.29],[-.24,1.19,-.29],[-.24,1.1,-.29]],Ge),Mt(o,.34,.99,.32,.23,.26,.12,De),vt(o,.36,1.15,.32,.41,.2,.34,Pi,!0),vt(o,.573,1.15,.32,.025,.11,.26,2636343),Mt(o,-.85,1.03,.39,.13,.16,.17,Ge),Mt(o,-.85,1.18,.39,.11,.12,.18,oo),Mt(o,-.85,1.28,.39,.09,.115,.036,hi);for(let[p,x,g]of[[-.97,-.48,1.19],[-1.07,.53,.82]])Mt(o,p,.98,x,.075,.1,.13,De),ui(o,[p,1.02,x],[p-.14,1.02+g,x],.012,Ge),ui(o,[p-.134,.98+g,x],[p-.143,1.05+g,x],.019,oo);for(let p of[-1,1]){let x=vt(o,.3,.62,p*.914,.59,.3,.055,10659210,!0);x.rotation.x=-p*.31;for(let m of[.1,.5])Mt(o,m,.64,p*.95,.031,.031,.025,xe,"z",6);let g=vt(o,.3,.62,p*.952,.073,.23,.011,14735286);g.rotation.x=-p*.31}vt(o,-.83,.976,.03,.32,.055,.39,xe,!0);for(let p=0;p<7;p++)vt(o,-.94+p*.036,1.008,.03,.012,.018,.3,Ge);En(o,-.38,1.095,-.29,.387,.016,7962217,"y");for(let p of[-.52,-.28])Mt(o,p,1.092,.091,.043,.043,.15,xe,"x",10);for(let p of[-1,1]){ao(o,[[.84,.94,p*.53],[.57,.953,p*.68],[-.38,.956,p*.72],[-.96,.95,p*.62]],.015,10790795);for(let x=0;x<7;x++)Mt(o,-.84+x*.24,.953,p*.66,.026,.026,.025,xe,"y",6);for(let x=0;x<2;x++){let g=.05+x*.32;vt(o,g,.999,p*.58,.21,.13,.12,De,!0),vt(o,g+.11,1.018,p*.58,.017,.065,.095,4813425)}}Mt(o,.59,1.16,.32,.087,.1,.06,Ge,"x",20),Mt(o,.624,1.16,.32,.066,.071,.018,4815739,"x",20),Mt(o,.638,1.182,.338,.016,.018,.008,12704201,"x",10);for(let p of[-.42,.29]){Mt(o,-1.37,.73,p,.235,.23,.64,10326385,"z",24);for(let x of[-.21,.18])Mt(o,-1.37,.73,p+x,.246,.244,.059,5461831,"z",24),vt(o,-1.38,.965,p+x,.09,.04,.075,xe);for(let x of[.16,.11,.065])En(o,-1.37,.73,p-.322,x,.011,8156254)}for(let p of[.37,.67])_s(o,[[-1.17,p,-.71],[-1.63,p,-.71],[-1.63,p,.71],[-1.17,p,.71]],xe);for(let p of[-.7,-.24,.24,.7])ui(o,[-1.63,.37,p],[-1.63,.67,p],.018,xe);vt(o,-1.44,.46,0,.27,.29,1.18,De,!0);let d=[{node:o,p:new L(.36,1.22,.32),cn:"\u5168\u666F\u89C2\u6D4B\u4EEA",id:"01"},{node:i[0].group,p:new L(-1.14,.61,-.3),cn:"\u72EC\u7ACB\u60AC\u6302\u5C65\u5E26",id:"02"}];return co(e),{root:e,turret:o,boom:a,slide:l,mouth:h,ejection:c,portLid:f,tracks:i,anchors:d,turretY:1.7,eye:new L(.44,1.2,-.16)}}var $y={ft:{paint:7831649,trim:5398093,offset:.77,length:.77,width:.78,radius:.25,frontLift:.64,wheels:[-1.93,-1.45,-.97,-.49,-.01,.47,.95,1.43,1.91],turretX:.26,turretY:1.57,gunX:.5,gunY:.48,barrel:.72,roof:1.02,portZ:.53},sherman:{paint:7435855,trim:5199423,offset:1.08,length:.91,width:.86,radius:.35,wheels:[-1.98,-1.32,-.33,.33,1.32,1.98],turretX:.19,turretY:1.93,gunX:.88,gunY:.61,barrel:1.95,roof:1.04,portZ:.85},type59:{paint:6649420,trim:4807232,offset:1.2,length:1,width:1,radius:.5,wheels:[-1.98,-1.02,-.06,.9,2.06],turretX:.17,turretY:1.5,gunX:1.02,gunY:.44,barrel:3,roof:.9,portZ:.95},abrams:{paint:11706490,trim:8616279,offset:1.32,length:1.1,width:1.1,radius:.36,wheels:[-2.1,-1.4,-.7,0,.7,1.4,2.1],turretX:.1,turretY:1.55,gunX:1.32,gunY:.54,barrel:2.95,roof:.93,portZ:1.06}};function kn(n,t,e,i,s=20){return Array.from({length:s},(r,o)=>{let a=o*2*Math.PI/s;return[n+t*Math.cos(a),i,e*Math.sin(a)]})}function Qa(n,t,e,i,s,r){Mt(n,t,e+.045,i,s,s*1.05,.09,r.trim,"y",20),Mt(n,t,e+.105,i,s*.9,s*.92,.042,r.paint,"y",20),_s(n,[[t-.09,e+.12,i],[t-.09,e+.18,i],[t+.09,e+.18,i],[t+.09,e+.12,i]],Ge)}function ec(n,t,e,i,s){vt(n,t,e,0,.78,.045,i,s.trim);for(let r=0;r<8;r++)vt(n,t-.32+r*.09,e+.035,0,.035,.032,i*.9,s.paint)}function cd(n,t,e,i,s,r,o){let a=new us;for(let h=0;h<10;h++){let c=Math.PI/2+h*Math.PI/5,u=h%2?s*.42:s,f=Math.cos(c)*u,d=Math.sin(c)*u;h?a.lineTo(f,d):a.moveTo(f,d)}a.closePath();let l=yr(n,new dr(a),o,t,e,i);r<0&&(l.rotation.y=Math.PI)}function Ky(n,t,e,i){$n(n,[Te(1.64,-1.88,.55,.48,.19),Te(1.76,-1.87,.63,1.07,.14),Te(.94,-1.52,.56,1.56,.14)],i.paint);for(let s of e){let r=s.group,o=s.side;$n(r,[Te(2.48,-2.4,.13,.58,.07),Te(2.48,-2.5,.13,1.04,.07)],i.trim);for(let a=0;a<12;a++)Mt(r,-2.28+a*.39,.93,o*.15,.034,.034,.039,hi,"z",8);for(let a of[-1.65,-.4,.85])ui(r,[a,.97,o*.18],[a+.38,.59,o*.18],.058,i.paint);En(r,2.51,1.47,o*.24,.32,.038,i.paint),ui(n,[-1.44,.65,o*.45],[-2.51,.74,o*.36],.065,i.trim),ui(n,[-2.51,.74,o*.36],[-2.86,1.03,o*.3],.059,i.trim)}vt(n,-2.7,.9,0,.5,.1,.68,i.trim).rotation.z=-.5,$n(t,[kn(0,.61,.55,.01,8),kn(0,.62,.55,.22,8),kn(-.03,.51,.45,.85,8)],i.paint),Mt(t,0,.9,0,.28,.34,.19,i.trim,"y",12),Mt(t,0,1.04,0,.2,.28,.11,i.paint,"y",12);for(let s=0;s<8;s++){let r=s*Math.PI/4;for(let o of[.27,.65])Mt(t,.56*Math.cos(r),o,.5*Math.sin(r),.032,.032,.04,11642502)}vt(n,1.14,1.38,0,.32,.36,.72,i.paint,!0),vt(n,1.315,1.44,0,.035,.065,.42,Ge);for(let s of[-1,1]){let r=s*.54;vt(t,-.01,.48,r,.39,.32,.035,i.trim,!0),vt(t,-.01,.55,r+s*.025,.23,.042,.02,Ge);for(let o of[-.16,.14])for(let a of[.35,.63])Mt(t,o,a,r+s*.029,.021,.021,.018,12628365,"z",8);for(let o of[-1.4,-.92,-.45])vt(n,o,1.34,s*.58,.29,.08,.035,i.trim)}ec(n,-1.1,1.54,.63,i)}function jy(n,t,e,i){$n(n,[Te(2.17,-2.2,.87,.6,.22),Te(2.49,-2.31,1.05,1.18,.16),Te(1.5,-2.08,.84,1.92,.17)],i.paint);for(let s of e){let r=s.group,o=s.side;for(let a of[-1.65,0,1.65]){Mt(r,a,.89,o*.28,.23,.23,.13,i.trim,"z",12),vt(r,a,.94,o*.27,.45,.27,.17,i.paint,!0);for(let l of[-1,1])ui(r,[a,.94,o*.32],[a+.34*l,.47,o*.32],.067,i.paint)}Mt(n,1.57,1.83,o*.66,.24,.32,.19,i.paint),vt(n,1.72,1.93,o*.66,.15,.08,.16,i.trim),Mt(n,2.24,1.42,o*.83,.115,.12,.15,i.trim,"x"),Mt(n,2.325,1.42,o*.83,.093,.093,.025,hi,"x")}$n(t,[kn(-.16,1.11,.89,.04),kn(-.14,1.13,.92,.43),kn(-.18,.95,.78,.85),kn(-.22,.73,.58,1.01)],i.paint);for(let s of[-1,1]){vt(t,-.15,.48,s*.9,.6,.45,.032,i.paint),cd(t,-.15,.49,s*.925,.2,s,15328461);for(let o of[-.78,.27])En(t,o,.82,s*.62,.065,.018,i.trim);En(n,2.06,1.6,s*.84,.13,.023,i.trim,"x");let r=vt(n,-1.58,1.43,s*1.02,.71,.29,.22,8484954,!0);r.rotation.z=.04;for(let o of[-1.8,-1.36])vt(n,o,1.44,s*1.14,.043,.28,.025,i.trim)}vt(t,-1.06,.47,0,.52,.48,.98,i.paint,!0),Mt(t,.9,.59,0,.33,.33,.82,i.trim,"z",20),Qa(t,-.27,1.01,.2,.31,i),ec(n,-1.54,1.93,1.18,i)}function Qy(n,t,e,i){$n(n,[Te(2.5,-2.46,.95,.55,.18),Te(2.77,-2.57,1.15,1.09,.15),Te(1.98,-2.48,1.06,1.49,.16)],i.paint),$n(t,[kn(-.06,1.24,1.05,.01,28),kn(-.08,1.29,1.08,.24,28),kn(-.12,1.13,.95,.58,28),kn(-.16,.83,.69,.82,28),kn(-.2,.43,.38,.9,28)],i.paint);for(let s of[-1,1]){vt(n,0,1.31,s*1.19,5.43,.09,.52,i.trim,!0);for(let r of[-1.7,-.98])vt(n,r,1.48,s*1.22,.61,.25,.43,i.paint,!0),vt(n,r,1.62,s*1.22,.63,.035,.45,i.trim);Mt(n,-2.76,1.24,s*.67,.24,.24,.84,5792580,"z",18);for(let r of[-.27,.27])En(n,-2.76,1.24,s*.67+r,.245,.021,i.trim);ao(t,[[-.8,.43,s*.8],[-.79,.48,s*.95],[-.13,.49,s*1.1],[.39,.45,s*1.02]],.023,4279356),vt(t,-.09,.4,s*1.043,.46,.3,.032,i.paint),cd(t,-.09,.4,s*1.073,.145,s,10699826);for(let r of[.52,1.28])vt(n,r,1.4,s*1.21,.59,.075,.43,i.paint,!0);Mt(n,2.03,1.51,s*.82,.115,.12,.15,i.trim,"x",16),Mt(n,2.11,1.51,s*.82,.091,.091,.024,hi,"x",16),Qa(t,-.29,.83,s*.43,.27,i)}ec(n,-1.87,1.5,1.45,i)}function tv(n,t,e,i){$n(n,[Te(2.96,-2.89,1,.54,.26),Te(3.04,-2.87,1.32,1.13,.21),Te(1.96,-2.73,1.25,1.54,.16)],i.paint),$n(t,[Te(1.55,-1.91,.91,.07,.43),Te(1.48,-2.02,1.19,.34,.47),Te(.91,-1.86,1.01,.92,.39)],i.paint);for(let s of[-1,1]){for(let r=0;r<7;r++){let o=-2.45+r*.78;vt(n,o,1.13,s*1.55,.75,.62,.115,r%3===0?i.trim:i.paint,!0);for(let a of[-.24,.24])Mt(n,o+a,1.38,s*1.62,.032,.032,.024,xe,"z",6)}vt(n,2.51,1.41,s*1.12,.36,.14,.26,i.trim,!0),vt(n,2.7,1.42,s*1.12,.024,.085,.19,hi),_s(t,[[-.89,.51,s*1.17],[-1.02,.54,s*1.4],[-2.19,.54,s*1.4],[-2.19,.54,s*.7]],i.trim),_s(t,[[-1,.76,s*1.12],[-1.03,.78,s*1.4],[-2.19,.78,s*1.4],[-2.19,.78,s*.7]],i.trim);for(let r of[-1.86,-1.38])vt(t,r,.65,s*1.19,.39,.26,.31,9536612,!0),vt(t,r,.67,s*1.35,.055,.24,.024,i.trim);for(let r of[-.6,-.3,0])vt(t,r,.65,s*1.1,.14,.19,.085,i.trim,!0);for(let r of[-2.18,-1.63,-1.04])ui(t,[r,.5,s*1.4],[r,.8,s*1.4],.025,i.trim)}Qa(t,-.28,.94,.43,.34,i),Qa(t,-.61,.94,-.41,.26,i),vt(t,.42,1.06,-.48,.45,.3,.37,i.paint,!0),vt(t,.653,1.08,-.48,.018,.12,.25,3755600),ec(n,-2.15,1.55,1.88,i)}var ev={ft:Ky,sherman:jy,type59:Qy,abrams:tv};function nv(n){let t=$y[n],e=new wt,i=new wt,s=new wt,r=new wt,o=[ja(e,-1,t),ja(e,1,t)];i.position.set(t.turretX,t.turretY,0),e.add(i),i.add(s),s.position.set(t.gunX,t.gunY,0),s.add(r),Mt(i,0,.05,0,t.portZ*.89,t.portZ*.85,.15,t.trim,"y",24),ev[n](e,i,o,t);let a=t.barrel;vt(s,.035,0,0,.35,.32,n==="ft"?.3:.49,t.trim,!0),Mt(r,a*.51,0,0,.077,.13,a,t.paint,"x",18),Mt(r,a*.13,0,0,.155,.178,a*.25,t.trim,"x",16),n==="abrams"&&Mt(r,a*.58,0,0,.135,.155,.65,t.paint,"x",16),n==="type59"&&Mt(r,a*.89,0,0,.119,.119,.4,t.paint,"x",18),Mt(r,a+.02,0,0,.079,.079,.028,Ge,"x",18),En(r,a+.038,0,0,.08,.012,t.trim,"x");let l=new he;r.add(l),l.position.x=a+.06;let h=new he,c=new wt;i.add(h),h.position.set(-.35,t.gunY,-t.portZ),h.add(c),vt(c,0,0,-.028,.28,.13,.05,t.trim,!0);let u={ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u76F4\u5F84\u8D1F\u91CD\u8F6E"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F"]},f=[{node:i,p:new L(.17,t.roof*.8,-t.portZ*.46),cn:u[n][0],id:"01"},{node:o[0].group,p:new L(n==="ft"?2.5:-1.25,n==="ft"?1.47:.65,-.3),cn:u[n][1],id:"02"}];return co(e),{root:e,turret:i,boom:s,slide:r,mouth:l,ejection:h,portLid:c,tracks:o,anchors:f,turretY:t.turretY,eye:new L(.48,t.roof+.35,-.11)}}function ld(n){let t=new Map;return e=>{if(!t.has(e)){let i=vr(n,e);for(let s of i.tracks)s.update(0,0,s.xs.map(()=>0));i.root.updateMatrixWorld(!0),t.set(e,i)}return t.get(e)}}function hd(n,t,e){let i=w=>document.getElementById(w),s=i("comparison"),r=[i("compare-left"),i("compare-right")],o=[i("compare-a"),i("compare-b")],a=new qi,l=new ci(-5,5,4,-4,.1,60);a.add(new Zi(16775911,9018259,2));let h=new Ri(16774879,2.3);h.position.set(-4,7,5),a.add(h);let c=["ft","abrams"],u=1.14,f=.31,d=0,p,x={iso:[1.14,.31],side:[Math.PI/2,.015],top:[Math.PI/2,Math.PI/2-.001]};function g(){s.open&&!d&&(d=requestAnimationFrame(m))}function m(){if(d=0,!!s.open)for(let[w,S]of r.entries()){let T=Math.round(S.clientWidth),P=Math.round(S.clientHeight);if(T<1||P<1)continue;let M=Math.max(4.6,9*P/T)/Number(i("compare-zoom").value),b=t(c[w]).root;l.left=-M*T/P/2,l.right=-l.left,l.top=M/2,l.bottom=-M/2,l.position.set(.3+15*Math.cos(u)*Math.cos(f),1.16+15*Math.sin(f),15*Math.sin(u)*Math.cos(f)),l.lookAt(.3,1.16,0),l.updateProjectionMatrix(),l.updateMatrixWorld(),n.setSize(T,P,!1),a.add(b),n.isPaper?n.drawModel(l,b):n.render(a,l);let D=n.domElement;(S.width!==D.width||S.height!==D.height)&&(S.width=D.width,S.height=D.height);let F=S.getContext("2d");F.clearRect(0,0,S.width,S.height),F.drawImage(D,0,0),a.remove(b)}}function y(){c.forEach((w,S)=>{let T=ms.find(M=>M.id===w);o[S].value=w;let P=t(w);i("compare-detail-"+S).textContent=[T.origin,T.era,"\u6BCF\u4FA7 "+P.tracks[0].xs.length+" \u4E2A\u8D1F\u91CD\u8F6E"].join(" \xB7 "),r[S].setAttribute("aria-label",T.name+" \u540C\u6B65\u4E09\u7EF4\u89C6\u56FE")}),g()}function _(w){[u,f]=x[w];for(let S of s.querySelectorAll("[data-compare-view]"))S.setAttribute("aria-pressed",String(S.dataset.compareView===w));g()}for(let[w,S]of o.entries()){for(let T of ms)S.add(new Option(T.name,T.id));S.onchange=()=>{let T=S.value;T===c[1-w]&&(c[1-w]=c[w]),c[w]=T,y()}}for(let w of s.querySelectorAll("[data-compare-view]"))w.onclick=()=>_(w.dataset.compareView);for(let w of r)w.onpointerdown=S=>{p={id:S.pointerId,x:S.clientX,y:S.clientY},w.setPointerCapture(S.pointerId)},w.onpointermove=S=>{if(!(!p||p.id!==S.pointerId)){u-=(S.clientX-p.x)*.01,f=ue.clamp(f+(S.clientY-p.y)*.009,.015,1.569),p.x=S.clientX,p.y=S.clientY;for(let T of s.querySelectorAll("[data-compare-view]"))T.setAttribute("aria-pressed","false");g()}},w.onlostpointercapture=()=>p=null;i("compare-zoom").oninput=g,i("compare-close").onclick=()=>s.close(),s.addEventListener("close",()=>{cancelAnimationFrame(d),d=0,e()}),new ResizeObserver(g).observe(r[0]);function v(w){w&&(c[0]=w,c[1]===w&&(c[1]=w==="ft"?"abrams":"ft")),s.showModal(),y(),_("iso")}return{open:v,get active(){return s.open}}}var Kn=[{name:"\u62F1\u6865",clue:"\u6CBF\u5317\u8857\u5411\u4E1C\uFF0C\u5728\u5341\u5B57\u8DEF\u53E3\u5BFB\u627E\u62F1\u6865\u56FE\u6848\u3002",x:-16,z:-16,sx:-11.9,sz:-14.35},{name:"\u6708\u7259",clue:"\u6CBF\u949F\u697C\u897F\u8857\u5411\u5357\uFF0C\u5BFB\u627E\u8DEF\u8FB9\u7684\u6708\u7259\u3002",x:-16,z:0,sx:-17.65,sz:4.2},{name:"\u98CE\u8F66",clue:"\u5411\u4E1C\u56DE\u5230\u4E2D\u592E\u8DEF\u53E3\uFF0C\u627E\u5230\u6700\u540E\u4E00\u5757\u98CE\u8F66\u724C\u3002",x:0,z:0,sx:4.3,sz:1.65}];function ch(n,t){if(n.save(),n.strokeStyle=n.fillStyle="#f3ce8d",n.lineWidth=5,n.lineCap="round",n.lineJoin="round",n.beginPath(),t===0){n.moveTo(-42,7),n.quadraticCurveTo(0,-35,42,7),n.moveTo(-42,13),n.lineTo(-29,13),n.bezierCurveTo(-18,-16,18,-16,29,13),n.lineTo(42,13);for(let e of[-34,-17,0,17,34]){let i=-15+21*e*e/1764;n.moveTo(e,i),n.lineTo(e,i-8)}for(let e of[-29,-8,13])n.moveTo(e,26),n.quadraticCurveTo(e+5,21,e+11,26)}else if(t===1)n.moveTo(15,-31),n.bezierCurveTo(-35,-33,-33,32,9,32),n.quadraticCurveTo(27,32,34,17),n.bezierCurveTo(1,25,-11,-9,15,-31),n.closePath(),n.moveTo(34,-22),n.lineTo(34,-8),n.moveTo(27,-15),n.lineTo(41,-15);else{n.moveTo(-11,12),n.lineTo(-15,33),n.lineTo(14,33),n.lineTo(9,12),n.stroke();for(let e=0;e<4;e++)n.save(),n.rotate(e*Math.PI/2+.45),n.beginPath(),n.moveTo(0,-3),n.lineTo(0,-35),n.lineTo(11,-33),n.lineTo(9,-11),n.closePath(),n.stroke(),n.restore();n.beginPath(),n.arc(0,0,3,0,Math.PI*2)}n.stroke(),n.restore()}var ah={x:-28,z:-16,a:0},ud="fieldworks.night.stamps.v1",Ze=n=>document.getElementById(n);function iv(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,1,48,48,48);return e.addColorStop(0,"#fff"),e.addColorStop(.36,"rgba(255,255,255,.56)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,96,96),new Fn(n)}function sv(n){let t=document.createElement("canvas");t.width=192,t.height=208;let e=t.getContext("2d");e.fillStyle="#244447",e.fillRect(0,0,192,208),e.strokeStyle=e.fillStyle="#f5d394",e.lineWidth=6,e.strokeRect(8,8,176,192),e.save(),e.translate(96,86),e.scale(1.54,1.54),ch(e,n),e.restore(),e.textAlign="center",e.font="bold 30px sans-serif",e.fillText(Kn[n].name,96,175);let i=new Fn(t);return i.colorSpace=me,i}function fd(n,t,e,i,s){let r=Ze("night-book"),o=new wt,a=[],l=[],h=[],c=iv(),u=new un(1,1);o.visible=!1,n.add(o);function f(q,Q,X,it,st,H,It){let ht=new ge({map:c,color:H,transparent:!0,opacity:It,depthWrite:!1,blending:rr,polygonOffset:!0,polygonOffsetFactor:-2}),ft=new Rt(u,ht);return ft.rotation.x=-Math.PI/2,ft.position.set(Q,.048,X),ft.scale.set(it,st,1),q.add(ft),ft}let d=new wt;o.add(d),f(d,5.2,0,9,3.9,16768689,.7);let p=new qa(16770745,54,15,.46,.68,1.2);p.position.set(1.85,1.04,0),p.target.position.set(9,0,0),d.add(p,p.target);let x=new pr(.11,8,5),g=new ge({color:16772029});for(let q of[-.68,.68]){let Q=new Rt(x,g);Q.position.set(1.97,1.05,q),d.add(Q)}for(let[q,Q]of Kn.entries()){let X=new wt;X.position.set(Q.sx,0,Q.sz),X.rotation.y=Math.atan2(Q.x-Q.sx,Q.z-Q.sz),o.add(X);let it=new Rt(new Be(.085,1.45,.085),new Re({color:7767946}));it.position.y=.72,X.add(it);let st=new ge({map:sv(q),color:3360580,side:le}),H=new Rt(u,st);H.position.y=1.62,H.scale.set(.91,1,1),X.add(H),l.push(H)}let m=null,y=null,_=ah;function v(q){if(y!==q){y=q,m&&(o.remove(m),m.traverse(Q=>{Q.isMesh&&(Q.material.dispose(),Q.geometry!==u&&Q.geometry.dispose())})),m=new wt,o.add(m),a.length=h.length=0;for(let Q of q.buildings.filter(X=>X.hx)){let X=(Q.hx-.16)*2,it=(Q.hz-.3)*2,st=Q.x+X*.5+.93,H=Q.z+it*.26,It=new Rt(new Be(.32,.13,.22),new ge({color:16768929}));It.position.set(st,2.43,H),m.add(It);let ht=f(m,st+.3,H,2.2,6.4,16761984,.58);a.push({x:st,z:H,bulb:It,reflection:ht});for(let ft of[-1,1]){let dt=new Rt(u,new ge({color:16762502,transparent:!0,opacity:.72,side:le}));dt.position.set(Q.x-X*.31,1.08,Q.z+ft*(it/2+.23)),dt.scale.set(.72,.48,1),m.add(dt);let Xt=f(m,dt.position.x,dt.position.z+ft*1.3,.82,3.7,15247211,.44);h.push({window:dt,streak:Xt})}}}}let w=!1,S=!1,T=!1,P=0,M=0,b=!1,D=!1;try{D=localStorage.getItem(ud)==="complete"}catch{}let F=new Ut(10074084),$=new Ut(1518652),E=new Ut(10256768),N=e.color.clone(),W=e.groundColor.clone(),Z=t.color.clone();function k(){Ze("night-stamps").replaceChildren(...Kn.map((q,Q)=>{let X=document.createElement("li"),it=document.createElement("canvas"),st=document.createElement("span"),H=T?Q<P:D;it.width=112,it.height=85,it.setAttribute("aria-hidden","true");let It=it.getContext("2d");return It.translate(56,42),ch(It,Q),st.textContent=q.name,X.dataset.marked=String(H),X.append(it,st),X})),Ze("night-status").textContent=T?Kn[P].clue:D?"\u4E09\u679A\u591C\u5DE1\u5370\u8BB0\u5DF2\u6536\u9F50\u3002":"\u70B9\u4EAE\u8F66\u706F\uFF0C\u5728\u65E7\u57CE\u7684\u4E09\u5757\u53CD\u5149\u724C\u4E0A\u6536\u96C6\u5370\u8BB0\u3002",Ze("night-start").textContent=T?"\u7EE7\u7EED\u5BFB\u6807":D?"\u518D\u5DE1\u4E00\u6B21":"\u5F00\u59CB\u5BFB\u6807"}function U(){Ze("night-hud").hidden=!w,Ze("night-lamp").setAttribute("aria-pressed",String(S)),Ze("night-lamp").textContent=S?"\u5173\u95ED\u8F66\u706F":"\u6253\u5F00\u8F66\u706F",Ze("night-read").hidden=!T,Ze("night-read").disabled=!b,Ze("night-hint").textContent=T?P+1+"/3 \xB7 "+Kn[P].name+"\u724C"+(b?" \xB7 \u5DF2\u7167\u4EAE":""):D?"\u591C\u5DE1\u5B8C\u6210":"\u65E7\u57CE\u591C\u666F"}function z(q){S=q,d.visible=S,A(0,_),U(),s.invalidate()}function O(){if(!w)return;w=T=b=!1,o.visible=!1,n.background=null,n.fog.color.setHex(15657694),t.intensity=2,t.color.copy(Z),e.intensity=1.8,e.color.copy(N),e.groundColor.copy(W);let{land:q,horizon:Q}=i();q.ground.material.roughness=1,Q.children.forEach((X,it)=>X.material.color.setHex(it?12040097:13224118)),document.querySelector(".drawing").classList.remove("after-dark"),Ze("night-hud").hidden=!0,s.exitView(),s.invalidate()}function B(q){if(T&&q){r.close();return}s.prepare();let{field:Q,land:X}=i();v(Q),X.ground.material.roughness=.31,i().horizon.children.forEach((it,st)=>it.material.color.setHex(st?2505798:3492184)),w=!0,T=q,P=0,b=!1,M=0,n.background=E.clone(),o.visible=!0,document.querySelector(".drawing").classList.add("after-dark"),r.close(),z(!1),s.enterView(),s.place(ah),s.navigate(q?Kn[0]:{x:8,z:-16},"auto"),A(0,ah),k(),U()}function A(q,Q){if(!w)return;_=Q,M+=q;let X=Math.min(1,M/4);n.background.copy(E).lerp($,X),n.fog.color.copy(n.background),e.intensity=1.15-.4*X,e.color.setHex(11979243),e.groundColor.setHex(5400957),t.color.setHex(15779241).lerp(F,X),t.intensity=.95-.57*X,a.forEach(({bulb:st,reflection:H},It)=>{let ht=X>=It/(a.length+2);st.visible=H.visible=ht}),h.forEach(({window:st,streak:H},It)=>{st.visible=H.visible=X>=It%9/12}),d.position.set(Q.x,i().land.he(Q.x,Q.z)+.022,Q.z),d.rotation.y=-Q.a;let it=!1;for(let[st,H]of Kn.entries()){let It=H.sx-Q.x,ht=H.sz-Q.z,ft=Math.hypot(It,ht),dt=S&&ft>.15&&ft<9&&(It*Math.cos(Q.a)+ht*Math.sin(Q.a))/ft>.81;l[st].material.color.setHex(dt?16772817:3426896),T&&st===P&&dt&&Math.hypot(H.x-Q.x,H.z-Q.z)<2.7&&(it=!0)}b!==it&&(b=it,U())}function V(){if(!(!b||!T)){if(b=!1,P++,P===Kn.length){T=!1,D=!0;try{localStorage.setItem(ud,"complete")}catch{}s.park(),J()}else s.navigate(Kn[P]);U(),k()}}function J(){k(),r.showModal(),s.invalidate()}function et(q,Q,X,it,st){if(!w)return;q.fillStyle="rgba(12,29,54,"+(.38+.18*Math.min(1,M/4))+")",q.fillRect(0,0,X,it);let H=(ht,ft,dt)=>{let Xt=new L(ht,ft,dt).project(Q);return Xt.z>-1&&Xt.z<1?[(Xt.x+1)*X/2,(1-Xt.y)*it/2]:null},It=(ht,ft,dt)=>{if(!ht||ft<.1)return;let Xt=q.createRadialGradient(...ht,0,...ht,ft);Xt.addColorStop(0,"rgba(255,213,140,"+dt+")"),Xt.addColorStop(1,"transparent"),q.fillStyle=Xt,q.fillRect(ht[0]-ft,ht[1]-ft,2*ft,2*ft)};for(let{x:ht,z:ft,bulb:dt}of a)dt.visible&&Math.hypot(ht-st.x,ft-st.z)<22&&It(H(ht,2.46,ft),10,.8);if(S&&It(H(st.x+5*Math.cos(st.a),.15,st.z+5*Math.sin(st.a)),Math.max(20,it*.12),.48),T){let ht=Kn[P],ft=H(ht.sx,1.6,ht.sz);if(ft&&Math.hypot(ht.sx-st.x,ht.sz-st.z)<12){q.save(),q.translate(...ft);let dt=H(ht.sx,2.12,ht.sz),Xt=Math.max(.11,Math.min(.65,dt?Math.abs(dt[1]-ft[1])/48:.16));q.scale(Xt,Xt),q.fillStyle=b?"#29423f":"#303d42",q.fillRect(-49,-46,98,92),q.globalAlpha=b?1:.32,ch(q,P),q.restore()}}}return Ze("night-enter").onclick=J,Ze("night-close").onclick=()=>r.close(),Ze("night-start").onclick=()=>B(!0),Ze("night-roam").onclick=()=>B(!1),Ze("night-lamp").onclick=()=>z(!S),Ze("night-read").onclick=V,Ze("night-end").onclick=()=>{O(),s.free()},r.addEventListener("close",s.invalidate),{open:J,leave:O,update:A,paper:et,get group(){return o},get enabled(){return w},get active(){return T},get modal(){return r.open},get goal(){return T?Kn[P]:null}}}var lh=["ridge","dune","basalt","city"],hh=["atlas","ft","sherman","type59","abrams"],nc=n=>Math.atan2(Math.sin(n),Math.cos(n));function uh(n,t,e){let i=Math.max(0,Math.min(1,(e-n.t)/(t.t-n.t||1)));return{x:n.x+(t.x-n.x)*i,z:n.z+(t.z-n.z)*i,a:nc(n.a+nc(t.a-n.a)*i)}}function ic(n,t=.14){if(n.length<3)return n.slice();let e=new Set([0,n.length-1]),i=[[0,n.length-1]];for(;i.length;){let[s,r]=i.pop(),o=n[s],a=n[r],l=t,h=-1;for(let c=s+1;c<r;c++){let u=n[c],f=uh(o,a,u.t),d=Math.hypot(u.x-f.x,u.z-f.z)+Math.abs(nc(u.a-f.a))*.9;d>l&&(l=d,h=c)}h!==-1&&(e.add(h),i.push([s,h],[h,r]))}return Array.from(e).sort((s,r)=>s-r).map(s=>n[s])}function sc({terrain:n,points:t,model:e="atlas",samples:i=[]}){let s=.13,r=ic(i,s);for(;r.length>300;)s*=1.6,r=ic(i,s);let o=new Uint8Array(4+t.length*2+r.length*8),a=new DataView(o.buffer);o.set([1,lh.indexOf(n),hh.indexOf(e),t.length]);let l=4;for(let h of t)a.setInt8(l++,Math.round(h.x*2)),a.setInt8(l++,Math.round(h.z*2));for(let h of r){let c=Math.round(h.t*10);o[l++]=c>>>16,o[l++]=c>>>8,o[l++]=c,a.setInt16(l,Math.round(h.x*20)),l+=2,a.setInt16(l,Math.round(h.z*20)),l+=2,o[l++]=Math.round((nc(h.a)+Math.PI)/(2*Math.PI)*255)}return btoa(String.fromCharCode(...o)).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function rc(n){if(typeof n!="string"||n.length>3300||!/^[A-Za-z0-9_-]+$/.test(n))return null;try{let t=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0)),e=new DataView(t.buffer),[i,s,r,o]=t,a=4;if(i!==1||!lh[s]||!hh[r]||o<2||o>8||t.length<4+o*2||(t.length-4-o*2)%8)return null;let l=[],h=[];for(let c=0;c<o;c++){let u={x:e.getInt8(a++)/2,z:e.getInt8(a++)/2};if(Math.max(Math.abs(u.x),Math.abs(u.z))>32||c&&Math.hypot(u.x-l[c-1].x,u.z-l[c-1].z)<2.5)return null;l.push(u)}for(;a<t.length;){let c=((t[a]<<16)+(t[a+1]<<8)+t[a+2])/10;a+=3;let u=e.getInt16(a)/20,f=e.getInt16(a+2)/20,d=t[a+4]/255*2*Math.PI-Math.PI;if(a+=5,Math.max(Math.abs(u),Math.abs(f))>32.1||(h.length?c<=h.at(-1).t:c!==0))return null;h.push({t:c,x:u,z:f,a:d})}return h.length===1||h.length>300?null:{terrain:lh[s],model:hh[r],points:l,samples:h}}catch{return null}}var rv={ridge:"\u4E18\u9675",dune:"\u6C99\u4E18",basalt:"\u783E\u539F",city:"\u57CE\u5E02"},dh="fieldworks.course.v1",Zt=n=>document.getElementById(n),fh=n=>{let t=Math.round(n*10);return Math.floor(t/600)+":"+(t%600/10).toFixed(1).padStart(4,"0")},oc=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z);function ov(){try{return rc(localStorage.getItem(dh))}catch{return null}}function dd(n,t,e){let i=Zt("course-book"),s=Zt("course-map"),r=s.getContext("2d"),o=new ge({color:5753019,transparent:!0,opacity:.26,depthWrite:!1}),a=new wt;n.add(a),a.visible=!1;let l=null,h=1,c=0,u=[],f=0,d=0,p=!1,x=!1,g=null,m=null,y=null,_=null,v=null,w={x:0,z:0};function S(){if(m.points.length<2){try{localStorage.removeItem(dh)}catch{}return}try{localStorage.setItem(dh,sc(m))}catch{}}function T(U){return{terrain:U,model:e.model(),points:[],samples:[]}}function P(U){a.traverse(O=>{O.isInstancedMesh&&O.dispose()}),a.clear(),l=U;let z=t(U).root.clone(!0);z.traverse(O=>{O.isMesh?(O.material=o,O.castShadow=O.receiveShadow=!1,O.userData.fineTrackDetails&&(O.visible=!1)):(O.isLine||O.isSprite)&&(O.visible=!1)}),a.add(z)}function M(){if(!i.open||!y)return;let U=s.width,z=A=>(A/68+.5)*U;r.fillStyle="#d8dfca",r.fillRect(0,0,U,U);let O=y.span/68*U;r.drawImage(y.chart,(U-O)/2,(U-O)/2,O,O);for(let A of y.buildings){let V=(A.hx??A.r*.7)*U/68,J=(A.hz??A.r*.65)*U/68;r.fillStyle="#839384",r.fillRect(z(A.x)-V,z(A.z)-J,2*V,2*J)}let B=(A,V,J,et=[])=>{A.length&&(r.beginPath(),A.forEach((q,Q)=>Q?r.lineTo(z(q.x),z(q.z)):r.moveTo(z(q.x),z(q.z))),r.lineWidth=J,r.lineJoin="round",r.strokeStyle=V,r.setLineDash(et),r.stroke(),r.setLineDash([]))};B(m.points,"#975729",3,[8,6]),B(m.samples,"#217b77",3.5);for(let[A,V]of m.points.entries())r.beginPath(),r.arc(z(V.x),z(V.z),12,0,2*Math.PI),r.fillStyle=A===0?"#335a48":"#b65d32",r.fill(),r.lineWidth=2,r.strokeStyle="#fff7de",r.stroke(),r.fillStyle="#fff8e6",r.font="bold 14px monospace",r.textAlign="center",r.fillText(A===0?"S":String(A),z(V.x),z(V.z)+5);if(document.activeElement===s){let A=z(w.x),V=z(w.z);r.strokeStyle="#274637",r.lineWidth=2,r.strokeRect(A-7,V-7,14,14)}}function b(){if(!m)return;let U=m.points.length,z=m.samples;Zt("course-terrain").textContent=rv[m.terrain],Zt("course-count").textContent=U+" / 8 \u70B9",Zt("course-points").textContent=U?"\u8D77\u70B9"+(U>1?" \u2192 "+Array.from({length:U-1},(O,B)=>B===U-2?"\u7EC8\u70B9":String(B+1)).join(" \u2192 "):""):"\u5C1A\u672A\u843D\u70B9",Zt("course-result").textContent=z.length?"\u5F71\u5B50\u8F66 \xB7 "+ms.find(O=>O.id===m.model).name+" \xB7 "+fh(z.at(-1).t):"\u5B8C\u6210\u4E00\u6B21\u9A7E\u9A76\u5373\u53EF\u7559\u4E0B\u5F71\u5B50\u8F66",g!==null&&(Zt("course-result").textContent+=" \xB7 \u672C\u6B21"+(g<=0?"\u5FEB ":"\u6162 ")+Math.abs(g).toFixed(1)+" \u79D2"),Zt("course-undo").disabled=!U||p,Zt("course-new").disabled=p,Zt("course-start").disabled=U<2,Zt("course-start").textContent=p?"\u7EE7\u7EED\u9A7E\u9A76":x?"\u518D\u8DD1\u4E00\u6B21":"\u53D1\u8F66",Zt("course-share").disabled=U<2,Zt("course-abort").hidden=!p,Zt("course-driver").disabled=p,Zt("course-hud").hidden=!p,Zt("course-ghost-key").hidden=!p||!z.length,p&&(Zt("course-next").textContent="\u68C0\u67E5\u70B9 "+h+" / "+(U-1),Zt("course-clock").textContent=fh(c)),M()}function D(U){let z="";if(typeof U=="string"){let O=rc(U);O?(p&&(E(),e.park()),m=O,x=!1,g=null,z=O.samples.length?"\u5DF2\u8F7D\u5165\u670B\u53CB\u7684\u8DEF\u7EBF\u548C\u5F71\u5B50\u8F66\u3002":"\u5DF2\u8F7D\u5165\u5206\u4EAB\u7684\u8DEF\u7EBF\u3002"):z="\u6B64\u94FE\u63A5\u7684\u8DEF\u7EBF\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u53EF\u91CD\u65B0\u7ED8\u5236\u3002"}m||(m=ov()||T(e.terrain())),!p&&v!==e.terrain()&&!m.points.length&&(m=T(e.terrain())),v=e.terrain(),y=e.preview(m.terrain),Zt("course-message").textContent=z||(p?"\u8BA1\u65F6\u5DF2\u6682\u505C\u3002":x?"\u5DF2\u5230\u7EC8\u70B9\uFF0C\u9A7E\u9A76\u8BB0\u5F55\u5DF2\u4FDD\u5B58\u3002":"\u4F9D\u6B21\u70B9\u51FB\u5730\u56FE\u6DFB\u52A0\u8D77\u70B9\u548C\u68C0\u67E5\u70B9\uFF0C\u6700\u540E\u4E00\u70B9\u662F\u7EC8\u70B9\u3002"),Zt("course-url").hidden=!0,i.showModal(),e.invalidate(),b()}function F(){m.samples=[],m.model=e.model(),x=!1,g=null,Zt("course-url").hidden=!0,S(),b()}function $(U){if(p)return;if(m.points.length===8){Zt("course-message").textContent="\u5DF2\u653E\u6EE1 8 \u4E2A\u70B9\uFF0C\u53EF\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002";return}let z=J=>Math.max(-32,Math.min(32,Math.round(J*2)/2)),O={x:z(U.x),z:z(U.z)},B=m.points.at(-1),A=y.snap(B||y.start,O),V={x:z(A.x),z:z(A.z)};if(B&&oc(B,V)<2.5){Zt("course-message").textContent="\u76F8\u90BB\u4E24\u70B9\u81F3\u5C11\u76F8\u9694 2.5 \u7C73\u3002";return}m.points.push(V),Zt("course-message").textContent=oc(O,V)>.5?"\u5DF2\u5C06\u6807\u8BB0\u79FB\u5230\u9644\u8FD1\u53EF\u901A\u884C\u8DEF\u9762\u3002":"\u5DF2\u6807\u8BB0\uFF0C\u53EF\u7EE7\u7EED\u843D\u70B9\u3002",F()}s.onclick=U=>{let z=s.getBoundingClientRect();$({x:((U.clientX-z.left)/z.width-.5)*68,z:((U.clientY-z.top)/z.height-.5)*68})},s.onfocus=s.onblur=M,s.onkeydown=U=>{let z={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};if(z[U.key]){U.preventDefault();let[O,B]=z[U.key];w={x:ue.clamp(w.x+O,-32,32),z:ue.clamp(w.z+B,-32,32)},M()}(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),$(w))};function E(){p=!1,a.visible=!1,_=null,Zt("course-hud").hidden=!0}function N(){if(p){i.close();return}if(m.points.length<2)return;let U=y.start;for(let A of m.points){if(oc(y.snap(U,A),A)>.8){Zt("course-message").textContent="\u6B64\u8DEF\u7EBF\u6709\u6807\u8BB0\u4F4D\u4E8E\u969C\u788D\u7269\u5185\uFF0C\u8BF7\u64A4\u9500\u8BE5\u70B9\u540E\u91CD\u753B\u3002";return}U=A}let[z,O]=m.points,B=Math.atan2(O.z-z.z,O.x-z.x);e.prepare(m.terrain),e.place({...z,a:B}),p=!0,x=!1,g=null,h=1,c=0,d=.4,f=0,u=[{...z,a:B,t:0}],m.samples.length&&(l!==m.model&&P(m.model),a.visible=!0,W(0)),i.close(),e.navigate(O,Zt("course-driver").value),b()}function W(U){let z=m.samples;if(!z.length)return;for(;f<z.length-2&&z[f+1].t<U;)f++;let O=uh(z[f],z[f+1],U);_=O;let B=e.height,A=Math.cos(O.a),V=Math.sin(O.a),J=Math.atan2(B(O.x+A,O.z+V)-B(O.x-A,O.z-V),2),et=Math.atan2(B(O.x+V,O.z-A)-B(O.x-V,O.z+A),2);a.position.set(O.x,B(O.x,O.z)+.06,O.z),a.rotation.set(et,-O.a,J,"YZX")}function Z(U,z){if(!(!p||!U)){if(c+=U,W(c),c>=d&&(u.push({t:c,x:z.x,z:z.z,a:z.a}),d=c+.4,u.length>=1100)){let O=.2;for(;u.length>800;)u=ic(u,O),O*=1.6}if(Zt("course-clock").textContent=fh(c),!(oc(z,m.points[h])>1.15)){if(h<m.points.length-1){h++,e.navigate(m.points[h]),b();return}c-u.at(-1).t<.16&&u.length>1&&u.pop(),u.push({x:z.x,z:z.z,a:z.a,t:c}),g=m.samples.length?c-m.samples.at(-1).t:null,m.samples=rc(sc({...m,samples:u})).samples,m.model=e.model(),E(),x=!0,S(),e.park(),D()}}}Zt("course-enter").onclick=()=>D(),Zt("course-close").onclick=()=>i.close(),Zt("course-start").onclick=N,Zt("course-abort").onclick=()=>{E(),e.park(),k("\u672C\u6B21\u8BA1\u65F6\u5DF2\u7ED3\u675F\uFF0C\u8DEF\u7EBF\u4ECD\u4FDD\u5B58\u5728\u56FE\u4E0A\u3002")};function k(U){Zt("course-message").textContent=U,b()}return Zt("course-menu").onclick=()=>D(),Zt("course-new").onclick=()=>{m=T(e.terrain()),y=e.preview(m.terrain),F(),k("\u70B9\u51FB\u5730\u56FE\u653E\u4E0B\u65B0\u8DEF\u7EBF\u7684\u8D77\u70B9\u3002")},Zt("course-undo").onclick=()=>{m.points.pop(),F(),k("\u5DF2\u64A4\u9500\u6700\u540E\u4E00\u70B9\u3002")},Zt("course-share").onclick=async()=>{let U=new URL(location.href);U.hash="course="+sc(m);let z=Zt("course-url");z.value=U.href,z.hidden=!1,z.select();try{await navigator.clipboard.writeText(U.href),Zt("course-message").textContent="\u6311\u6218\u94FE\u63A5\u5DF2\u590D\u5236\u3002"}catch{Zt("course-message").textContent="\u5DF2\u9009\u4E2D\u6311\u6218\u94FE\u63A5\uFF0C\u53EF\u76F4\u63A5\u590D\u5236\u3002"}},i.addEventListener("close",e.invalidate),{open:D,stop:E,tick:Z,get modal(){return i.open},get active(){return p},get goal(){return p?m.points[h]:null},get ghost(){return _},get ghostRoot(){return a}}}var ho=[{x:-8,z:0,name:"\u949F\u697C\u7ACB\u9762",action:"\u62CD\u6444\u949F\u697C",hint:"\u5728\u949F\u697C\u524D\u7684\u8857\u53E3\u505C\u8F66\uFF0C\u6536\u5F55\u4E00\u5F20\u7ACB\u9762\u7167\u3002"},{x:6,z:0,mapX:0,name:"\u77F3\u677F\u5DF7\u51F8\u53F0",action:"\u91C7\u96C6\u8F6E\u8FF9",hint:"\u6CBF\u8857\u5411\u4E1C\u9A76\u8FC7\u6D45\u8272\u77F3\u677F\uFF0C\u8BA9\u4E00\u4FA7\u5C65\u5E26\u538B\u4E0A\u51F8\u53F0\u3002"},{x:8,z:15.5,name:"\u55B7\u6CC9\u5E7F\u573A",action:"\u5F00\u59CB\u73AF\u89C6",hint:"\u5728\u5E7F\u573A\u5357\u4FA7\u505C\u4E0B\uFF0C\u4F9D\u6B21\u91C7\u96C6\u4E09\u4E2A\u65B9\u5411\u7684\u666F\u89C2\u3002"}],uo={x:-26,z:0,a:0},lo={x:-6,z:0},ph="fieldworks.survey.active.v1",pd="fieldworks.survey.sheet.v1",md=n=>Math.floor(n/60)+":"+String(Math.floor(n)%60).padStart(2,"0");function gd(n,t){try{let e=JSON.parse(window[t].getItem(n));if(!e||!Number.isInteger(e.step)||e.step<0||e.step>3||!Array.isArray(e.trace)||!e.trace.length||!e.last||!Array.isArray(e.photos)||!Array.isArray(e.models)||!e.models.every(i=>typeof i=="string")||!Number.isFinite(e.distance)||!Number.isFinite(e.elapsed)||![e.last.x,e.last.z,e.last.a].every(Number.isFinite)||e.photos.some(i=>typeof i?.src!="string"||!i.src.startsWith("data:image/jpeg;base64,")))return null;if(e.clip){let i={atlas:6,ft:9,sherman:6,type59:5,abrams:7}[e.clip.id];if(!i||![0,1].includes(e.clip.side)||!Array.isArray(e.clip.frames)||e.clip.frames.length<2||e.clip.frames.length>400||e.clip.frames.some(s=>![s.t,s.pitch,s.roll,s.x,s.z,s.a,s.base,s.speed].every(Number.isFinite)||s.travel?.length!==2||s.offsets?.length!==2||s.offsets.some(r=>r.length!==i)))return null}return e}catch{return null}}function mh(n,t,e){try{t?window[e].setItem(n,JSON.stringify(t)):window[e].removeItem(n)}catch{}}var av=[[-15,-15,14,12],[-4,-2.7,9,5.4],[3,3,10,10]];function gh(n,t,e,i){av.forEach(([s,r,o,a],l)=>{if(l<i)return;let h=t(s),c=e(r),u=t(s+o)-h,f=e(r+a)-c;n.save(),n.beginPath(),n.rect(h,c,u,f),n.clip(),n.fillStyle="#dedac7",n.fill(),n.strokeStyle="#b3b49f",n.lineWidth=.9,n.beginPath();for(let d=-f;d<u;d+=7)n.moveTo(h+d,c+f),n.lineTo(h+d+f,c);n.stroke(),n.restore()})}function xd(n,t){let e=n.getContext("2d"),i=n.width,s=n.height,r=Math.min((i-60)/64,(s-38)/37),o=h=>i/2+(h+2)*r,a=h=>s/2+(h-1)*r,l=(h,c,u,f,d)=>{e.fillStyle=d,e.fillRect(o(h),a(c),u*r,f*r)};e.fillStyle="#e5e3d2",e.fillRect(0,0,i,s),e.save();for(let h=-48;h<=48;h+=16)l(h-2.8,-48,5.6,96,"#f6f3e8"),l(-48,h-2.8,96,5.6,"#f6f3e8");for(let h=-40;h<=40;h+=16)for(let c=-40;c<=40;c+=16){if(h===8&&c===8){l(3.1,3.1,9.8,9.8,"#bcc9ad"),e.fillStyle="#829b88",e.beginPath(),e.arc(o(8),a(8),r*1.6,0,Math.PI*2),e.fill();continue}l(h-3.1,c-2.9,6.2,5.8,"#a9b4a0"),e.strokeStyle="#82917f",e.lineWidth=.8,e.strokeRect(o(h-3.1),a(c-2.9),6.2*r,5.8*r),l(h-2.5,c-2.1,1.6,.8,"#92a08d")}e.lineWidth=1;for(let h=-32;h<=32;h+=16)for(let c=-32;c<=32;c+=16){for(let u of[5.2,8.6])l(h+u,c-.07,1.7,.14,"#c8b58b"),l(h-.07,c+u,.14,1.7,"#c8b58b");for(let u=0;u<5;u++)l(h+3.2,c-2.1+u*.85,.66,.29,"#d1cdb9"),l(h-2.1+u*.85,c+3.2,.29,.66,"#d1cdb9");for(let u of[0,1]){let f=h+4.35,d=c+5.4+u*2.1;e.fillStyle="#91a38c",e.beginPath(),e.arc(o(f),a(d),r*.48,0,Math.PI*2),e.fill()}}e.strokeStyle="#80917a2e",e.beginPath();for(let h=-32;h<36;h+=4)for(let c=-24;c<24;c+=4){let u=o(h),f=a(c);e.moveTo(u-1.8,f),e.lineTo(u+1.8,f),e.moveTo(u,f-1.8),e.lineTo(u,f+1.8)}e.stroke(),gh(e,o,a,t?.step??0),e.setLineDash([4,6]),e.lineWidth=2,e.strokeStyle="#8d9686",e.beginPath(),e.moveTo(o(uo.x),a(0));for(let h of ho)e.lineTo(o(h.mapX??h.x),a(h.z));e.stroke(),e.setLineDash([]),t?.trace.length&&(e.strokeStyle="#b75d34",e.lineWidth=3.5,e.lineJoin="round",e.beginPath(),t.trace.forEach(([h,c],u)=>u?e.lineTo(o(h),a(c)):e.moveTo(o(h),a(c))),e.stroke());for(let[h,c]of ho.entries()){let u=h<(t?.step??0),f=o(c.mapX??c.x),d=a(c.z);e.fillStyle=u?"#385e4e":"#f8f4e6",e.strokeStyle=u?"#385e4e":"#a86840",e.lineWidth=2,e.beginPath(),e.arc(f,d,11,0,Math.PI*2),e.fill(),e.stroke(),e.font="bold 12px monospace",e.textAlign="center",e.fillStyle=u?"#fff8e5":"#865233",e.fillText(String(h+1),f,d+4)}e.textAlign="left",e.font="bold 13px sans-serif",e.fillStyle="#394e41",e.fillText("\u949F\u697C",o(-12),a(-4)),e.fillText("\u77F3\u677F\u5DF7",o(-3),a(-4)),e.fillText("\u55B7\u6CC9\u5E7F\u573A",o(6),a(5)),e.fillStyle="#566858",e.font="12px monospace",e.fillText("N \u2191",i-35,19),e.fillRect(14,s-21,8*r,2),e.fillText("8 m",14,s-6),e.restore()}function cv(n){return{step:0,last:{...uo},trace:[[uo.x,uo.z]],distance:0,elapsed:0,models:[n],photos:[],clip:null,date:new Date().toLocaleDateString("zh-CN")}}function _d({navigate:n,place:t,modelName:e,driveMode:i,inCity:s,photograph:r,replay:o,freeDrive:a,park:l,onDialog:h}){let c=B=>document.getElementById(B),u=c("field-book"),f=c("field-camera"),d=gd(ph,"sessionStorage")||gd(pd,"localStorage"),p=!1,x=!1,g=!1,m=!1,y=0,_=[],v=null,w=!1,S=()=>!!d&&d.step<3,T=()=>ho[d?.step]||ho[0];function P(){S()&&mh(ph,d,"sessionStorage")}function M(){let B=d?.step??0,A=S(),V=A&&p;c("field-progress").textContent=d?B===3?"\u5DF2\u5F52\u6863":B+" / 3 \u5DF2\u6D4B":"\u4E09\u7AD9\u57CE\u5E02\u59D4\u6258",c("field-enter").textContent=B===3?"\u67E5\u770B\u6D4B\u7ED8\u56FE":A?"\u6253\u5F00\u624B\u518C":"\u9886\u53D6\u6D4B\u7ED8\u56FE",c("field-hud").hidden=!V,c("field-hud-title").textContent=B+1+" / 3 \xB7 "+T().name,c("field-hud-action").textContent=x?T().action:"\u6D4B\u7ED8\u624B\u518C",c("field-hud-replay").hidden=!V||!d?.clip,c("field-start-drive").hidden=!!d&&B!==3,c("field-book-title").textContent=B===3?"\u65E7\u57CE\u6D4B\u7ED8\u56FE":"\u65E7\u57CE\u6D4B\u7ED8\u7EBF",c("field-book-status").textContent=B===3?"\u4E09\u7AD9\u5DF2\u5F52\u6863":A?"\u5DF2\u91C7\u96C6 "+B+" / 3 \u7AD9":"\u5F85\u9886\u53D6",c("field-primary").textContent=d?B===3?"\u4FDD\u5B58\u6D4B\u7ED8\u56FE":p?x?T().action:"\u5BFC\u822A\u81F3\u6D4B\u70B9":"\u8FD4\u56DE\u65E7\u57CE":"\u9886\u53D6\u5E76\u51FA\u53D1",c("field-suspend").hidden=!V,c("field-restart").hidden=B!==3,c("field-book-replay").hidden=!d?.clip,c("field-metrics").textContent=d?d.models.join(" / ")+" \xB7 "+d.distance.toFixed(1)+" m \xB7 "+md(d.elapsed):"\u949F\u697C\u7559\u5F71 \u2192 \u5355\u4FA7\u5C65\u5E26\u91C7\u6837 \u2192 \u5E7F\u573A\u73AF\u89C6";for(let[J,et]of[...c("field-stops").children].entries())et.dataset.status=J<B?"done":J===B?"next":"later",et.querySelector("small").textContent=J<B?"\u5DF2\u91C7\u96C6":J===B?"\u5F53\u524D\u6D4B\u70B9":"\u5F85\u6D4B";u.open&&b()}function b(){xd(c("field-map"),d);let B=c("field-album");B.replaceChildren();for(let A of d?.photos??[]){let V=document.createElement("figure"),J=document.createElement("img"),et=document.createElement("figcaption");J.src=A.src,J.alt=et.textContent=A.label,V.append(J,et),B.append(V)}}function D(){u.showModal(),M(),h()}function F(){d=cv(e()),d.driver=document.querySelector('[name="field-drive"]:checked').value,p=!1,x=!1,m=!1,y=0,u.close(),t(uo),p=!0,n(T(),d.driver),P(),M()}function $(){u.close();let B=!p;B&&(t(d.last),p=!0),m=d.step===1&&d.last.x>-4.5,n(m?lo:T(),B&&d.driver||"auto"),M()}let E=["\u5E7F\u573A\u6B63\u9762","\u4E1C\u8857\u8857\u666F","\u897F\u8857\u8857\u666F"];function N(){let B=d.step===2,A=_.length;v=r(B?A:-1),c("field-photo").src=v,c("field-photo").alt=B?E[A]:"\u949F\u697C\u7ACB\u9762",c("field-photo-title").textContent=B?E[A]:"\u949F\u697C\u7ACB\u9762",c("field-photo-count").textContent=B?A+1+" / 3 \u4E2A\u65B9\u5411":"\u7ACB\u9762\u91C7\u96C6",c("field-shutter").textContent=B?"\u8BB0\u5F55\u6B64\u65B9\u5411":"\u6309\u4E0B\u5FEB\u95E8"}function W(){!S()||!x||!p||d.step===1||(w=u.open,u.open&&u.close(),_=[],f.showModal(),N(),h())}function Z(){d.step++,x=!1,m=!1,g=!1,d.step===3?(mh(pd,d,"localStorage"),mh(ph,null,"sessionStorage"),p=!1,D()):(n(T()),P()),M()}c("field-shutter").onclick=()=>{if(_.push({label:d.step===0?"\u949F\u697C\u7ACB\u9762":E[_.length],src:v}),d.step===2&&_.length<3){N();return}d.photos.push(..._),w=!1,f.close(),Z()},c("field-camera-close").onclick=()=>f.close(),f.addEventListener("close",()=>{w&&!u.open&&(w=!1,D()),h()}),c("field-book-close").onclick=()=>u.close(),u.addEventListener("close",h),c("field-enter").onclick=D,c("field-hud-action").onclick=()=>x?W():D();function k(){d?.clip&&(u.open&&u.close(),o(d.clip))}c("field-book-replay").onclick=c("field-hud-replay").onclick=k,c("field-suspend").onclick=()=>{O(),u.close(),a()},c("field-restart").onclick=F,c("field-primary").onclick=()=>{d?d.step===3?U():p&&x?W():$():F()};async function U(){let B=c("field-primary");B.disabled=!0;try{let A=document.createElement("canvas");A.width=1e3,A.height=815;let V=A.getContext("2d");V.fillStyle="#f3f0e3",V.fillRect(0,0,1e3,815),V.fillStyle="#a3512e",V.font="bold 17px monospace",V.fillText("FIELDWORKS / CITY SURVEY",38,43),V.fillStyle="#314b3b",V.font="bold 38px sans-serif",V.fillText("\u65E7\u57CE\u6D4B\u7ED8\u56FE",36,96),V.font="18px sans-serif",V.fillText(d.models.join(" / ")+"     "+d.distance.toFixed(1)+" m     "+md(d.elapsed)+"     "+d.date,38,132);let J=document.createElement("canvas");J.width=924,J.height=396,xd(J,d),V.drawImage(J,38,156);let et=await Promise.all(d.photos.map(async Q=>{let X=new Image;return X.src=Q.src,await X.decode(),X}));for(let[Q,X]of et.entries()){let it=38+Q*233;V.drawImage(X,it,578,223,133),V.fillText(d.photos[Q].label,it,743)}V.font="15px sans-serif",V.fillText("\u949F\u697C\u7ACB\u9762   \u2713      \u77F3\u677F\u5DF7\u51F8\u53F0   \u2713      \u55B7\u6CC9\u5E7F\u573A   \u2713",38,788);let q=document.createElement("a");q.href=A.toDataURL("image/png"),q.download="\u65E7\u57CE\u6D4B\u7ED8\u56FE.png",q.click()}finally{B.disabled=!1}}function z(B,A,V){if(!S()||!p||!s()||!B)return;d.driver=i();let J=d.last;d.distance+=Math.hypot(A.x-J.x,A.z-J.z),d.elapsed+=B,d.last={x:A.x,z:A.z,a:A.a};let et=d.trace.at(-1);Math.hypot(A.x-et[0],A.z-et[1])>.38&&d.trace.push([A.x,A.z]),d.trace.length>2400&&(d.trace=d.trace.filter((X,it)=>!(it%2)||it===d.trace.length-1));let q=e();if(d.models.includes(q)||d.models.push(q),V&&d.step===1){d.clip=V,Z();return}d.step===1&&d.driver==="auto"&&(m&&Math.hypot(A.x-lo.x,A.z-lo.z)<.8?(m=!1,n(T())):!m&&Math.hypot(A.x-T().x,A.z-T().z)<.7&&(m=!0,n(lo)));let Q=d.step!==1&&Math.hypot(A.x-T().x,A.z-T().z)<2.2;Q||(g=!1),Q&&!g&&d.driver==="auto"&&Math.hypot(A.x-T().x,A.z-T().z)<.7&&Math.abs(A.speed)<.55&&(g=!0,l(),P()),Q!==x&&(x=Q,M()),d.elapsed-y>5&&(y=d.elapsed,P())}function O(){S()&&p&&(p=!1,x=!1,g=!1,P(),M())}return window.addEventListener("pagehide",P),M(),{showBook:D,update:z,leave:O,goal:()=>m?lo:T(),get running(){return S()&&p},get dialogOpen(){return u.open||f.open},get record(){return d?.clip},get step(){return d?.step},get trace(){return d?.trace},get stops(){return ho}}}var He={x:0,z:1.13,rx:1.25,rz:.91,height:.36};function Mr(n,t){let e=(n-He.x)/He.rx,i=(t-He.z)/He.rz;return Math.abs(e)<1&&Math.abs(i)<1?He.height*(1-e*e)**2*(1-i*i)**2:0}function xh(n,t,e){let i=Math.cos(t.a),s=Math.sin(t.a),r=(c,u)=>e(t.x+i*c-s*u,t.z+s*c+i*u),o=Math.atan2((r(1.8,-1)+r(1.8,1)-r(-1.8,-1)-r(-1.8,1))*.5,3.6),a=-Math.atan2((r(-1.5,1.18)+r(1.5,1.18)-r(-1.5,-1.18)-r(1.5,-1.18))*.5,2.36),l=(r(-1.6,-1)+r(1.6,-1)+r(-1.6,1)+r(1.6,1)+2*r(0,0))/6,h=n.tracks.map(c=>c.xs.map(u=>{let f=c.side*c.offset;return Math.max(-.2,Math.min(.2,r(u,f)-l-u*Math.sin(o)+f*Math.sin(a)))}));return{base:l,pitch:o,roll:a,offsets:h}}function yd(n,t){return Math.max(...n.offsets[t].map(Math.abs))}function vd(){let n=[],t=[],e=0,i=0,s=0,r=0,o=0,a=1;function l(){n=[],t=[],e=i=s=r=o=0}function h(c,u,f,d,p,x){if(!c||Math.abs(p.speed)<.06||(i+=c,i<s))return;let g=s?i-s+.045:c;s=i+.045;let m={t:i,x:p.x,z:p.z,a:p.a,base:x.base,pitch:x.pitch,roll:x.roll,offsets:x.offsets,travel:u.tracks.map(w=>w.travel),speed:p.speed},y=Math.cos(p.a),_=Math.sin(p.a),v=u.tracks.map(w=>w.xs.some(S=>{let T=w.side*w.offset;return Mr(p.x+S*y-T*_,p.z+S*_+T*y)>.032}));if(v.some(Boolean)){t.length||(t=n.slice(),r=0,o=0),r+=g,e=i;for(let w=0;w<2;w++)v[w]&&yd(m,w)>o&&(a=w,o=yd(m,w))}for(n.push(m);n.length&&n[0].t<i-.6;)n.shift();if(t.length&&(t.push(m),t.length>=400||i-e>.48)){let w=t;if(t=[],n=[],o<.055||r<.2||w.length<5)return;let S=w[0].t,T=w[0].travel;return{id:f,name:d,side:a,frames:w.map(P=>({...P,t:P.t-S,travel:P.travel.map((M,b)=>M-T[b])}))}}}return{sample:h,reset:l}}function Md(n,t,e){let i=[];for(let s=0;s<=120;s++){let r=s/20,o=-4.6+r*1.53,a=xh(n,{x:o,z:0,a:0},Mr);i.push({t:r,x:o,z:0,a:0,base:a.base,offsets:a.offsets,pitch:a.pitch,roll:a.roll,travel:[o+4.6,o+4.6],speed:1.53})}return{id:t,name:e,side:1,frames:i}}function bd(n,t){let e=0,i=n.length-1;for(;e+1<i;){let l=e+i>>1;n[l].t<=t?e=l:i=l}let s=n[e],r=n[i],o=Math.min(1,Math.max(0,(t-s.t)/(r.t-s.t||1))),a=(l,h)=>l+(h-l)*o;return{x:a(s.x,r.x),z:a(s.z,r.z),a:s.a+Math.atan2(Math.sin(r.a-s.a),Math.cos(r.a-s.a))*o,base:a(s.base,r.base),offsets:s.offsets.map((l,h)=>l.map((c,u)=>a(c,r.offsets[h][u]))),travel:s.travel.map((l,h)=>a(l,r.travel[h])),pitch:a(s.pitch,r.pitch),roll:a(s.roll,r.roll),speed:a(s.speed,r.speed)}}var lv={atlas:["\u5168\u666F\u89C2\u6D4B\u4EEA","\u72EC\u7ACB\u60AC\u6302","\u524D\u7167\u706F","\u8F66\u9876\u8231\u76D6"],ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E","\u89C2\u5BDF\u7A97","\u9876\u76D6"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u8D1F\u91CD\u8F6E","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"]};function fo(n,t){let e=lv[t],i=n.tracks[0],s=n.root.userData.plateProfile.at(-1),r=(l,h,c,u,f)=>({num:l,title:h,body:c,node:u,p:new L(...f)}),o={ft:[0,1.02,0],atlas:[-.38,1.08,-.29],sherman:[-.27,1.14,.2],type59:[-.29,.95,-.43],abrams:[-.28,1.06,.43]}[t],a={atlas:[2.2,1.73,-.9],ft:[1.32,1.44,0],sherman:[2.3,1.42,-.83],type59:[2.1,1.51,-.82],abrams:[2.68,1.42,-1.12]}[t];return[r("01",e[0],t==="atlas"?"\u8F66\u9876\u7684\u5C0F\u7A97\u7528\u4E86\u84DD\u7EFF\u8272\u73BB\u7483\uFF0C\u8F6C\u52A8\u6A21\u578B\u53EF\u4EE5\u770B\u5230\u5916\u5708\u652F\u67B6\u3002":"\u4ECE\u4FA7\u89C6\u8F6C\u5230\u4FEF\u89C6\uFF0C\u53EF\u4EE5\u6CBF\u7740\u70AE\u5854\u9876\u9762\u8FA8\u8BA4\u8FD9\u8F86\u8F66\u7279\u6709\u7684\u8F6E\u5ED3\u3002",n.turret,n.anchors[0].p.toArray()),r("02",e[1],t==="abrams"?"\u957F\u6761\u88D9\u677F\u5206\u6210\u6570\u6BB5\uFF0C\u6CBF\u5C65\u5E26\u4E0A\u7F18\u6392\u5217\u3002":"\u5207\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u6E05\u8F6E\u7EC4\u7684\u4F4D\u7F6E\u548C\u8F6E\u7F18\u8F6E\u5ED3\u3002",t==="abrams"?n.root:i.group,t==="abrams"?[.3,1.16,-1.6]:n.anchors[1].p.toArray()),r("03","\u5C65\u5E26\u677F","\u4E00\u7247\u7247\u5C65\u5E26\u677F\u6CBF\u8F6E\u7EC4\u9996\u5C3E\u76F8\u63A5\uFF0C\u5728\u9A7E\u9A76\u65F6\u968F\u8F66\u8F6E\u8F6C\u52A8\u3002",i.group,[-2.55,1.15,-.25]),r("04",e[2],t==="ft"?"\u524D\u8231\u51F8\u8D77\u9762\u677F\u4E0A\u7684\u7A84\u7A97\uFF0C\u662F\u8FA8\u8BA4\u8F66\u5934\u65B9\u5411\u7684\u7EBF\u7D22\u3002":"\u8F66\u5934\u4E24\u4FA7\u7684\u5C0F\u706F\u7531\u706F\u7F69\u4E0E\u652F\u67B6\u7EC4\u6210\u3002",n.root,a),r("05",e[3],"\u9876\u76D6\u5728\u70AE\u5854\u8F6E\u5ED3\u4E0A\u65B9\u7565\u5FAE\u51F8\u8D77\uFF0C\u4FEF\u89C6\u65F6\u6700\u5BB9\u6613\u8FA8\u8BA4\u3002",n.turret,o),r("06","\u540E\u90E8\u683C\u6805","\u6210\u6392\u7684\u683C\u6805\u5728\u8F66\u8EAB\u540E\u90E8\u5F62\u6210\u4E00\u5757\u5E26\u6761\u7EB9\u7684\u76D6\u677F\u3002",n.root,[{ft:-1.1,atlas:-1.9,sherman:-1.54,type59:-1.87,abrams:-2.15}[t],s[0][1]+.05,0]),r("07","\u70AE\u7BA1\u5916\u7B52","\u89C2\u5BDF\u5916\u7B52\u7684\u957F\u77ED\u3001\u8F6E\u5ED3\u4E0E\u8272\u5E26\uFF0C\u53EF\u4EE5\u6BD4\u8F83\u4E0D\u540C\u8F66\u578B\u7684\u5916\u89C2\u3002",n.slide,[n.mouth.position.x*.73,0,0])]}var Tt=(n,t,e)=>new L(n,t,e),_h=(n,t={})=>new Re({color:n,roughness:.79,...t}),Ne=5466214,po=14210751,ys=3426116,hv=5540483,fn=12875848;function Kt(n,t,e,i,s,r,o,a){let l=new Rt(new Be(s,r,o),new ge({color:a}));return l.position.set(t,e,i),n.add(l),l}function Sd(n,t,e,i,s,r,o,a){let l=new Rt(new _r(s,r,o,2,Math.min(s,r,o)*.29),new ge({color:a}));return l.position.set(t,e,i),n.add(l),l}function Vn(n,t,e,i,s,r,o,a="z",l=16){let h=new Rt(new nn(s,s,r,l),new ge({color:o}));return a==="z"&&(h.rotation.x=Math.PI/2),a==="x"&&(h.rotation.z=Math.PI/2),h.position.set(t,e,i),n.add(h),h}function dn(n,t,e,i,s){let r=e.clone().sub(t),o=Vn(n,0,0,0,i,r.length(),s,"y",8);return o.position.copy(t).lerp(e,.5),o.quaternion.setFromUnitVectors(Tt(0,1,0),r.normalize()),o}function Td(n){let t=[],e=[];for(let s of[...n.children]){s.updateMatrix();let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrix),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)s.material.color.toArray(o,a);r.setAttribute("color",new Me(o,3)),e.push(r),t.push(s.material),s.geometry.dispose(),n.remove(s)}let i=new Rt(gs(e),_h(16777215,{vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.add(i),i}function uv(n){let t=new wt,e=.46,i=n.root.userData.plateProfile,s=i.at(-1),r=s.map(h=>h[0]),o=Math.max(...s.map(h=>h[2]));t.scale.set((Math.max(...r)-Math.min(...r))/4.85,(n.turretY-e)/1.22,o/1.06),t.position.set((Math.max(...r)+Math.min(...r))/2,e,0);let a=[];function l(h,c,u,f,d,p,x){let g=new wt;g.position.copy(f),t.add(g),x(g);let m=Td(g);a.push({num:h,title:c,body:u,node:g,p:d,origin:f,travel:p,mesh:m})}return l("08","\u9A7E\u9A76\u5EA7\u6905","\u76AE\u9762\u9760\u80CC\u548C\u5750\u57AB\u4E4B\u95F4\u7559\u7740\u4E00\u9053\u6298\u7F1D\u3002\u4FA7\u9762\u80FD\u770B\u5230\u5EA7\u6905\u4E0B\u65B9\u7684\u4E24\u6761\u6ED1\u8F68\u3002",Tt(.65,.08,.22),Tt(-.13,.52,.23),Tt(.35,.58,1.06),h=>{for(let u of[-.22,.22])Kt(h,0,.04,u,.68,.07,.065,Ne),Kt(h,-.03,.15,u,.41,.21,.055,po);Sd(h,0,.29,0,.61,.14,.58,9392956);let c=Sd(h,-.28,.57,0,.12,.56,.58,10444866);c.rotation.z=.13;for(let u of[-.18,0,.18])Kt(h,.03,.367,u,.45,.015,.013,13142882),dn(h,Tt(-.18,.39,u),Tt(-.246,.77,u),.009,12683366);for(let u of[-.33,.33])dn(h,Tt(-.12,.19,u),Tt(-.12,.48,u),.027,Ne),Kt(h,-.05,.5,u,.28,.055,.07,ys)}),l("09","\u4EEA\u8868\u53F0","\u6D45\u8272\u8868\u76D8\u914D\u6709\u72EC\u7ACB\u6307\u9488\u3002\u65CB\u8F6C\u5230\u5EA7\u6905\u4E00\u4FA7\uFF0C\u53EF\u4EE5\u770B\u5230\u4EEA\u8868\u9762\u677F\u671D\u5411\u9A7E\u9A76\u4F4D\u3002",Tt(1.48,.12,.16),Tt(0,.7,.1),Tt(.94,.46,.24),h=>{for(let u of[-.34,.34])dn(h,Tt(.24,.03,u),Tt(-.03,.66,u),.045,Ne);let c=new wt;c.position.set(0,.64,0),c.rotation.z=-.45,Kt(c,0,0,0,.12,.36,.9,Ne);for(let[u,f]of[[-.28,.078],[-.065,.116],[.2,.087]]){Vn(c,-.072,.025,u,f,.035,ys,"x",24),Vn(c,-.096,.025,u,f*.83,.025,15196872,"x",24);for(let d=0;d<9;d++){let p=(-.8+d*.2)*Math.PI,x=.025+Math.cos(p)*f*.65,g=u+Math.sin(p)*f*.65,m=Kt(c,-.112,x,g,.007,f*.22,.01,d===8?fn:ys);m.rotation.x=p}Vn(c,-.118,.025,u,.012,.014,ys,"x",10),dn(c,Tt(-.115,.025,u),Tt(-.115,.025+f*.51,u+f*.36),.009,fn)}for(let u of[-.25,-.09,.07,.23])Vn(c,-.085,-.115,u,.025,.035,fn,"x",8);c.updateMatrix();for(let u of[...c.children])u.applyMatrix4(c.matrix),h.add(u)}),l("10","\u52A8\u529B\u6A21\u5757","\u9752\u7EFF\u8272\u5916\u7F69\u628A\u52A8\u529B\u5355\u5143\u6807\u6210\u4E00\u4E2A\u6574\u4F53\uFF0C\u9876\u9762\u80FD\u770B\u5230\u4E24\u6392\u6563\u70ED\u7B4B\u548C\u63D0\u73AF\u3002",Tt(-1.23,.13,.13),Tt(0,.62,.2),Tt(-.88,.54,.43),h=>{Kt(h,0,.09,0,1.04,.17,.74,ys),Kt(h,0,.31,0,.99,.4,.7,hv);for(let c of[-.21,.21]){Kt(h,0,.55,c,1.05,.15,.27,3701621);for(let u=0;u<9;u++)Kt(h,-.43+u*.106,.65,c,.042,.083,.32,10006946)}for(let c of[-.42,.39]){for(let u of[-.2,.2])Vn(h,c,.721,u,.035,.027,12828326,"y",8);dn(h,Tt(c,.65,-.07),Tt(c,.79,-.07),.022,fn),dn(h,Tt(c,.79,-.07),Tt(c,.79,.07),.022,fn),dn(h,Tt(c,.79,.07),Tt(c,.65,.07),.022,fn)}Vn(h,.08,.34,.39,.16,.11,Ne),Vn(h,.08,.34,.46,.1,.05,fn)}),l("11","\u51B7\u5374\u98CE\u6247","\u53F6\u7247\u3001\u5916\u5708\u548C\u8F90\u6761\u5206\u6210\u4E09\u5C42\u3002\u8F6C\u5230\u8F66\u4FA7\uFF0C\u53EF\u4EE5\u900F\u8FC7\u62A4\u5708\u770B\u5230\u6247\u53F6\u3002",Tt(-1.84,.15,.45),Tt(0,.36,.13),Tt(-1.05,.15,1.25),h=>{Kt(h,0,.05,0,.7,.09,.25,Ne);let c=Tt(0,.38,.055),u=new Rt(new Yi(.31,.038,6,36),new ge({color:Ne}));u.position.copy(c),h.add(u);for(let f=0;f<7;f++){let d=f*Math.PI*2/7,p=Kt(h,.17*Math.cos(d),.38+.17*Math.sin(d),.06,.245,.082,.065,11172177);p.rotation.z=d+.4}Vn(h,0,.38,.12,.086,.1,po);for(let f=0;f<3;f++){let d=f*Math.PI/3;dn(h,Tt(-.29*Math.cos(d),.38-.29*Math.sin(d),.15),Tt(.29*Math.cos(d),.38+.29*Math.sin(d),.15),.012,Ne)}}),l("12","\u68C0\u4FEE\u5730\u677F","\u6D45\u8272\u5E95\u677F\u628A\u5404\u4E2A\u6A21\u5757\u8FDE\u5728\u4E00\u8D77\u3002\u6A59\u8272\u5207\u8FB9\u6807\u51FA\u6A21\u578B\u6253\u5F00\u7684\u4E00\u4FA7\u3002",Tt(0,0,0),Tt(0,.09,.69),Tt(0,0,0),h=>{Kt(h,0,0,0,4.22,.1,1.46,Ne),Kt(h,0,.072,0,4.16,.06,1.43,po),Kt(h,0,.095,.72,4.18,.055,.046,fn),Kt(h,0,.27,-.69,4.15,.41,.055,12239534);for(let c=0;c<15;c++){let u=-1.93+c*.274;Kt(h,u,.115,.51,.16,.018,.053,10988185)}for(let c of[-.65,.68]){let u=c>0?.15:.49;Kt(h,0,u/2,c,4.28,u,.06,Ne),Kt(h,0,u+.025,c,4.28,.045,.074,c>0?fn:po);for(let f of[-1.72,-.82,.18,.96,1.74])Kt(h,f,u/2,c+.039,.052,u,.036,10792859);for(let f of[-1,1])dn(h,Tt(f*2.05,.095,c),Tt(f*2.26,.33,c*.8),.045,fn),dn(h,Tt(f*2.26,.33,c*.8),Tt(f*2.1,.59,c*.6),.035,po)}for(let c of[-.58,.1])Kt(h,c,.26,-.12,.055,.32,.96,12042410),Kt(h,c,.44,-.12,.068,.038,.99,fn);for(let c of[.31,.38]){dn(h,Tt(-1.87,c,-.57),Tt(.79,c,-.57),.021,9729626);for(let u of[-1.65,-.96,-.08,.65])Kt(h,u,c,-.55,.044,.09,.047,Ne)}for(let c of[-1.96,-.59,.17,1.89])Kt(h,c,.109,0,.025,.02,1.26,Ne),Vn(h,c,.12,.61,.026,.022,ys,"y",8)}),l("13","\u8231\u5185\u7167\u660E","\u4E73\u767D\u8272\u706F\u7F69\u7531\u4E24\u4E2A\u5C0F\u652F\u67B6\u6258\u8D77\uFF0C\u80CC\u540E\u80FD\u770B\u5230\u6CBF\u58C1\u5EF6\u4F38\u7684\u7EBF\u675F\u3002",Tt(-.05,.16,-.51),Tt(.02,.75,0),Tt(-.03,.76,-.32),h=>{for(let c of[-.31,.31])Kt(h,c,.4,0,.05,.8,.058,Ne);Kt(h,0,.75,0,.87,.13,.15,ys),Kt(h,0,.74,.092,.73,.078,.051,16770215);for(let c of[-.27,.27])Kt(h,c,.75,.1,.025,.12,.06,fn);dn(h,Tt(-.31,.61,.015),Tt(-.31,.31,.015),.019,fn),dn(h,Tt(-.31,.31,.015),Tt(-.67,.31,.015),.019,fn)}),l("14","\u968F\u8F66\u5DE5\u5177\u7BB1","\u5E26\u6263\u56FA\u5B9A\u7740\u7BB1\u76D6\uFF0C\u9876\u9762\u7559\u6709\u6298\u53E0\u63D0\u624B\u3002\u5C55\u5F00\u5206\u89E3\u56FE\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7BB1\u5B50\u4E0E\u5E95\u677F\u4E4B\u95F4\u7684\u95F4\u9694\u3002",Tt(-.29,.12,.32),Tt(0,.28,.2),Tt(.05,.47,1.48),h=>{Kt(h,0,.15,0,.49,.29,.34,10717523),Kt(h,0,.32,0,.52,.065,.37,12691057);for(let c of[-.16,.16])Kt(h,c,.24,.19,.045,.13,.034,Ne);for(let c of[-.09,.09])Kt(h,c,.38,0,.03,.07,.035,Ne);Kt(h,0,.41,0,.2,.03,.035,Ne)}),{base:t,list:a}}function wd(n,t){let e=new wt,i=[],s=[],r=[],o=[],a=new Ht,l=new L,h=new L,c=new Ut,u=new ne,f=new L,d=new L;function p(y,_){y.updateMatrix();let v=new ne().multiplyMatrices(_,y.matrix);if(y.isMesh&&(!y.material.map||y.material.vertexColors)){let{position:w,normal:S,color:T}=y.geometry.attributes,P=y.geometry.index;a.getNormalMatrix(v);for(let M=0,b=P?P.count:w.count;M<b;M+=3){let D=[];for(let E=0;E<3;E++){let N=P?P.getX(M+E):M+E;l.fromBufferAttribute(w,N).applyMatrix4(v),h.fromBufferAttribute(S,N).applyNormalMatrix(a),T?c.fromBufferAttribute(T,N):c.copy(y.material.color),D.push([...l.toArray(),...h.toArray(),...c.toArray()])}let F=[],$=[];for(let E=0;E<3;E++){let N=D[E],W=D[(E+1)%3],Z=N[2]<=t,k=W[2]<=t;if(Z&&F.push(N),Z!==k){let U=(t-N[2])/(W[2]-N[2]),z=N.map((O,B)=>O+(W[B]-O)*U);F.push(z),$.push(z)}}for(let E=1;E+1<F.length;E++)for(let N of[F[0],F[E],F[E+1]])i.push(...N.slice(0,3)),s.push(...N.slice(3,6)),r.push(...N.slice(6,9));if($.length===2){let E=Tt(...$[0].slice(0,3)),N=Tt(...$[1].slice(0,3));f.fromArray($[0],3),d.set(f.x,f.y,0).normalize().multiplyScalar(-.038),E.z=N.z=t+.002;let W=E.clone().add(d),Z=N.clone().add(d);for(let k of[E,N,Z,E,Z,W])o.push(...k.toArray())}}}if(!y.isLine)for(let w of y.children)p(w,v)}for(let y of n.children)p(y,u);let x=new ee;x.setAttribute("position",new zt(i,3)),x.setAttribute("normal",new zt(s,3)),x.setAttribute("color",new zt(r,3));let g=new Rt(x,_h(16777215,{vertexColors:!0,side:le}));g.castShadow=g.receiveShadow=!0,e.add(g);let m=new ee;return m.setAttribute("position",new zt(o,3)),m.computeVertexNormals(),e.add(new Rt(m,_h(14122565,{side:le}))),e}function Ed(n,t){let e=new wt,i=new wt,s=new wt,r=new wt,o=new wt;e.add(i,s),i.add(r),s.add(o);let a=n.tracks.map(E=>{let N=E.group.clone();return N.position.set(0,0,E.side*E.offset),e.add(N),N});for(let E of n.root.children)E!==n.turret&&!n.tracks.some(N=>N.group===E)&&r.add(E.clone());for(let E of n.turret.children)E!==n.boom&&o.add(E.clone());let l=n.boom.clone();l.rotation.set(0,0,.035),l.children[n.boom.children.indexOf(n.slide)].position.x=0,s.add(l);let h=wd(r,-.22*n.tracks[0].offset),c=wd(o,-.12*n.tracks[0].offset);i.add(h),s.add(c);let u=uv(n);e.add(u.base);let f=a.map((E,N)=>n.tracks[N].bindCopy(E)),d=fo(n,t).map(E=>{let N=E.node===n.turret?s:E.node===n.slide?l:E.node===n.tracks[0].group?a[1]:i,W=E.p.clone();return N===a[1]&&(W.z=-W.z),{...E,node:N,p:W}}),p=new wt,x=n.turret.userData.plateProfile[0],g=Math.max(...x.map(E=>E[2]));p.scale.setScalar(Math.min(1,g/.83)),s.add(p),Kt(p,-.12,.16,.03,.83,.09,.46,Ne),Vn(p,-.32,.31,.09,.093,.25,Ne,"y"),Vn(p,-.32,.47,.09,.2,.08,10775625,"y",24),Kt(p,-.5,.59,.09,.059,.22,.34,10250315),Kt(p,.15,.44,-.055,.075,.47,.07,Ne);let m=Kt(p,.16,.67,0,.36,.042,.45,11112813);m.rotation.z=.13,Kt(p,.15,.699,.04,.25,.011,.31,15261631).rotation.z=.13;for(let E=0;E<4;E++)Kt(p,.11+E*.035,.71+E*.004,.04,.008,.013,.22,9671810);for(let E of[-.56,.32])dn(p,Tt(E,.15,-.16),Tt(E,.78,-.16),.025,Ne);dn(p,Tt(-.56,.78,-.16),Tt(.32,.78,-.16),.03,fn);let y=Td(p),_={num:"15",title:"\u89C2\u5BDF\u53F0",body:"\u4E0A\u5C42\u7684\u5C0F\u5750\u57AB\u65C1\u6709\u4E00\u5F20\u8BB0\u5F55\u53F0\u3002\u653E\u5927\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7EB8\u9875\u3001\u538B\u6761\u548C\u6CBF\u53F0\u8FB9\u7ED5\u8FC7\u7684\u6276\u624B\u3002",node:p,p:Tt(.15,.7,.04),mesh:y},v=[...u.list,_],w=[d[0],d[2],d[5],...v.filter(E=>["08","09","10","11","12","14","15"].includes(E.num))],S=new li(new ee,new mr({color:9731428,dashSize:.1,gapSize:.09,transparent:!0,opacity:.72})),T=new Float32Array((5+u.list.length)*2),P=new Float32Array((5+u.list.length)*6);S.geometry.setAttribute("lineDistance",new Me(T,1)),S.geometry.setAttribute("position",new Me(P,3)),e.add(S);let M,b;function D(E,N){if(E===M&&N===b)return;M==="motion"&&(e.rotation.set(0,0,0),f.forEach((O,B)=>O(0,n.tracks[B].xs.map(()=>0)))),M=E,b=N;let W=E==="exploded",Z=E==="cut"||E==="motion",k=W?N:0;r.visible=!Z,h.visible=Z,o.visible=!Z,c.visible=Z,a[1].visible=!Z||E==="motion",u.base.visible=E!=="outside",S.visible=k>.03,i.position.set(-2.4*k,1.95*k,-.72*k),s.position.set(n.turret.position.x+2.1*k,n.turretY+3.85*k,-.2*k),p.visible=E!=="outside",p.position.set(.08+.44*k,-.72*k,.03+1.02*k),a.forEach((O,B)=>{O.position.z=n.tracks[B].side*(n.tracks[B].offset+1.8*k),O.position.x=(B?.3:-.84)*k});let U=0,z=(O,B)=>{O.toArray(P,U*3),B.toArray(P,(U+1)*3),T[U]=0,T[U+1]=O.distanceTo(B),U+=2};z(Tt(0,.82,0),Tt(i.position.x,.82+i.position.y,i.position.z)),z(Tt(s.position.x,n.turretY,0),s.position),z(Tt(s.position.x,s.position.y,0),p.position.clone().add(s.position)),a.forEach((O,B)=>z(Tt(0,.52,n.tracks[B].side*n.tracks[B].offset),Tt(O.position.x,.52,O.position.z)));for(let O of u.list){O.node.position.copy(O.origin).addScaledVector(O.travel,k);let B=O.origin.clone().multiply(u.base.scale).add(u.base.position),A=O.node.position.clone().multiply(u.base.scale).add(u.base.position);z(B,A)}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.lineDistance.needsUpdate=!0,S.geometry.computeBoundingSphere(),e.updateMatrixWorld(!0)}function F(E){for(let N of v)N.mesh.material.emissive.setHex(N.num===E?5125659:0)}function $(E){e.rotation.set(E.roll,0,E.pitch,"YZX"),f.forEach((N,W)=>N(E.travel[W],E.offsets[W])),e.updateMatrixWorld(!0)}return{root:e,pose:D,highlight:F,playback:$,parts:{outside:d,cut:v,exploded:w}}}function fv(){let n=He.rx*2,t=He.rz*2,e=new un(n,t,24,16);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=[],r=new Ut;for(let l=0;l<i.count;l++){let h=i.getX(l),c=i.getZ(l);i.setY(l,Mr(h+He.x,c+He.z)+.009),r.setHex(l%25%5===0?9995628:11837570),s.push(r.r,r.g,r.b)}e.setAttribute("color",new zt(s,3)),e.computeVertexNormals();let o=new Rt(e,new Re({vertexColors:!0,roughness:.92,side:le}));o.receiveShadow=!0;let a=new wt;a.add(o);for(let l of[-1.55,1.55]){let h=new Rt(new Be(.1,.018,t),new Re({color:11434311}));h.position.x=l,a.add(h)}return a}function Ad(n,t){let e=fv(),i=P=>document.getElementById(P),s=i("motion-time"),r=i("motion-play"),o=i("motion-graph"),a=o.getContext("2d"),l,h,c,u=1,f=0,d=!1,p=.5,x=1,g=[],m,y=P=>P.toFixed(1)+" s";function _(P){l=P,f=0,u=P.side,x=P.frames.at(-1).t,s.max=x,s.value=0,d=!matchMedia("(prefers-reduced-motion: reduce)").matches,i("clip-type").textContent=P===h?"\u5B9E\u8F66\u8BB0\u5F55":"\u51F8\u53F0\u6F14\u793A",i("motion-source").value=P===h?"record":"demo",w(u),v()}function v(){r.textContent=d?"\u6682\u505C":f>=x?"\u91CD\u64AD":"\u64AD\u653E",r.setAttribute("aria-pressed",String(d))}function w(P){u=P,t(P);for(let F of document.querySelectorAll("[data-wheel-side]"))F.setAttribute("aria-pressed",String(+F.dataset.wheelSide===P));i("wheel-readings").replaceChildren(),g=l.frames[0].offsets[u].map((F,$)=>{let E=document.createElement("div"),N=document.createElement("i"),W=document.createElement("small");return W.textContent=String($+1).padStart(2,"0"),E.append(N,W),i("wheel-readings").append(E),N}),m=document.createElement("canvas"),m.width=o.width,m.height=o.height;let M=m.getContext("2d"),b=o.width,D=o.height;M.fillStyle="#eeeee2",M.fillRect(0,0,b,D),M.strokeStyle="#bdc4af",M.lineWidth=1,M.beginPath();for(let F=0;F<=8;F++)M.moveTo(F*b/8,0),M.lineTo(F*b/8,D);M.moveTo(0,D-5),M.lineTo(b,D-5),M.stroke(),M.beginPath(),l.frames.forEach((F,$)=>{let E=Math.max(...F.offsets[u].map(Math.abs)),N=F.t/x*b,W=D-5-E/.2*(D-10);$?M.lineTo(N,W):M.moveTo(N,W)}),M.strokeStyle="#37685a",M.lineWidth=2,M.stroke(),n()}function S(P,M,b,D,F){h=D?.id===M?D:null,c=Md(P,M,b),i("motion-record-option").disabled=!h,_(F&&h?h:c)}i("motion-source").onchange=P=>_(P.target.value==="record"&&h?h:c);for(let P of document.querySelectorAll("[data-wheel-side]"))P.onclick=()=>w(+P.dataset.wheelSide);r.onclick=()=>{f>=x&&(f=0),d=!d,v(),n()},s.oninput=P=>{f=+P.target.value,d=!1,v(),n()},i("motion-rate").oninput=P=>{p=+P.target.value,i("motion-rate-value").textContent=p+"\xD7",n()};function T(P,M){d&&(f=Math.min(x,f+P*p),f>=x&&(d=!1,v()));let b=bd(l.frames,f);if(M.playback(b),e.visible=Number.isFinite(b.x)&&Number.isFinite(b.z),e.visible){let F=He.x-b.x,$=He.z-b.z,E=Math.cos(b.a),N=Math.sin(b.a);e.position.set(F*E+$*N,-(b.base||0),$*E-F*N),e.rotation.y=b.a}let D=Math.abs(b.speed)*3.6;i("motion-speed").textContent=D.toFixed(1)+" km/h",i("speed-needle").style.transform="rotate("+(-65+Math.min(1,D/10)*130)+"deg)",s.value=f,i("motion-clock").textContent=y(f)+" / "+y(x),a.drawImage(m,0,0),a.fillStyle="#ad572d",a.fillRect(f/x*(o.width-3),0,3,o.height),b.offsets[u].forEach((F,$)=>{g[$].style.height=3+Math.abs(F)*110+"px",g[$].style.background=F<0?"#63908b":"#b36743"})}return{init:S,draw:T,road:e,get side(){return u},get playing(){return d}}}function ac(n,t){let e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("aria-hidden","true"),n.append(i);let s=new L,r=[];function o(h){for(let{button:c,group:u}of r)c.remove(),u.remove();r=h.map(c=>{let u=document.createElementNS(e,"g"),f=document.createElementNS(e,"path"),d=document.createElementNS(e,"circle"),p=document.createElementNS(e,"circle");p.setAttribute("r","6.5"),p.classList.add("pin-halo"),d.setAttribute("r","2.5"),u.append(f,p,d),i.append(u);let x=document.createElement("button");x.type="button",x.className="part-pin";let g=document.createElement("b"),m=document.createElement("span");return g.textContent=c.num,m.textContent=c.title,x.append(g,m),x.setAttribute("aria-label",c.num+" "+c.title),x.title=c.title,x.onclick=()=>t(c.num),n.append(x),{part:c,group:u,line:f,dot:d,halo:p,button:x}})}function a(h){for(let c of r)c.button.setAttribute("aria-pressed",String(c.part.num===h)),c.group.classList.toggle("picked",c.part.num===h)}function l(h,c,u,f){let d=c<(f?610:640);n.classList.toggle("compact-pins",d);let p=[];for(let m of r){s.copy(m.part.p).applyMatrix4(m.part.node.matrixWorld).project(h),m.x=(s.x+1)*c/2,m.y=(1-s.y)*u/2;let y=Math.abs(s.x)>1||Math.abs(s.y)>1||Math.abs(s.z)>1;m.button.hidden=y,m.group.style.display=y?"none":"",y||p.push(m)}p.sort((m,y)=>m.x-y.x);let x=Math.ceil(p.length/2),g=d?7:15;for(let[m,y]of[p.slice(0,x),p.slice(x)].entries()){y.sort((T,P)=>T.y-P.y);let _=f?24:Math.min(u*.34,136),v=u-(f?22:Math.min(u*.25,83)),w=Math.min(d?34:32,(v-_)/Math.max(1,y.length-1)),S=_-w;for(let T=0;T<y.length;T++){let P=y[T],M=d?29:P.button.offsetWidth,b=ue.clamp(P.y,Math.max(_,S+w),v-(y.length-1-T)*w);S=b;let D=m?c-g-M:g,F=f?D:ue.clamp(m?Math.max(c*.66,P.x+32):Math.min(c*.26-M,P.x-M-32),g,c-M-g);P.button.style.transform="translate("+Math.round(F)+"px,"+Math.round(b-P.button.offsetHeight/2)+"px)";let $=m?F:F+M,E=$+(m?-1:1)*9;P.line.setAttribute("d","M"+P.x.toFixed(1)+" "+P.y.toFixed(1)+" L"+E.toFixed(1)+" "+b.toFixed(1)+" H"+$.toFixed(1));for(let N of[P.dot,P.halo])N.setAttribute("cx",P.x),N.setAttribute("cy",P.y)}}}return{set:o,select:a,draw:l}}function Cd(n,t,e){let i=X=>document.getElementById(X),s=i("inspection"),r=i("section-stage"),o=i("part-index"),a=new qi,l=new ci(-5,5,4,-4,.1,60);a.add(new Zi(16775390,11646381,1.9));let h=new Ri(16774367,2.1);h.position.set(3,9,5),a.add(h);let c=new Ri(15989759,.95);c.position.set(-4,3,5),a.add(c);let u=new Rt(new un(80,80),new Wa({opacity:.11}));u.rotation.x=-Math.PI/2,u.position.y=-.16,u.receiveShadow=!0,a.add(u),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-8,right:8,bottom:-8,top:8}),h.shadow.normalBias=.035;let f=new WeakMap,d=new Map,p=new L,x=new ne,g,m,y="cut",_="08",v=!1,w=1.31,S=.31,T=1,P=.82,M=.82,b=0,D=0,F=[0,0],$=matchMedia("(prefers-reduced-motion: reduce)"),E,N,W,Z,k=Ad(O,X=>{w=X?1.55:-1.55,S=.18,T=1,O()}),U=new wt;a.add(U),U.add(k.road);let z=ac(i("section-pins"),B);function O(){!b&&s.open&&!document.hidden&&(b=requestAnimationFrame(et))}function B(X){let it=m.parts[y].find(H=>H.num===X);if(!it)return;_=X,m.highlight(X),i("wheel-inspect").hidden=X!=="02"&&X!=="03";let st=v?it:m.parts[y];g!==st&&(z.set(v?[it]:m.parts[y]),g=st),z.select(X),v&&(w=X==="09"?2.42:1.37,S=.31),i("part-focus").textContent=v?"\u8FD4\u56DE\u5168\u8F66":"\u90E8\u4EF6\u7279\u5199",i("part-focus").setAttribute("aria-pressed",String(v));for(let H of o.children)H.setAttribute("aria-pressed",String(H.dataset.num===X));i("part-number").textContent=X,i("part-name").textContent=it.title,i("part-description").textContent=it.body,O()}function A(X,it){y=X,v=!1;let st=y==="motion";k.road.visible=st,s.classList.toggle("motion-mode",st),i("motion-tools").hidden=!st,i("motion-panel").hidden=!st,i("section-pins").hidden=st;for(let It of s.querySelectorAll("[data-section]"))It.setAttribute("aria-pressed",String(It.dataset.section===y));if(i("spread-row").hidden=y!=="exploded",i("section-key").hidden=y!=="cut",y==="exploded"&&(M=+i("spread").value/100,P=$.matches?M:0),st){k.init(E,N,W,Z,!0),O();return}let H=m.parts[y];o.replaceChildren();for(let It of H){let ht=document.createElement("button"),ft=document.createElement("span");ft.textContent=It.num,ht.type="button",ht.dataset.num=It.num,ht.append(ft,document.createTextNode(It.title)),ht.onclick=()=>B(It.num),o.append(ht)}B(H.some(It=>It.num===it)?it:H[0].num)}function V(){if(y==="motion"){w=k.side?1.55:-1.55,S=.18,T=1,O();return}v&&(v=!1,B(_)),w=y==="exploded"?1.84:1.32,S=y==="exploded"?.44:.3,T=1,O()}function J(X,it,st,H="cut",It,ht){E=X,N=it,W=st,Z=ht;let ft=f.get(X);ft||(ft=Ed(X,it),f.set(X,ft)),m&&U.remove(m.root),m=ft,U.add(m.root),i("section-vehicle").textContent=st,s.showModal(),r.prepend(n.domElement),F=[0,0],D=0,A(H,It),V(),O()}function et(X){if(b=0,!s.open||document.hidden)return;let it=r.clientWidth,st=r.clientHeight;if(!it||!st)return;if((it!==F[0]||st!==F[1])&&(n.setSize(it,st,!1),F=[it,st]),y==="exploded"){let K=D?Math.min(.09,(X-D)/1e3):.016666666666666666;P=$.matches?M:ue.damp(P,M,11,K),Math.abs(P-M)<.002&&(P=M)}m.pose(y,P),y==="motion"&&k.draw(D?Math.min(.12,(X-D)/1e3):0,m),D=X,l.position.set(20*Math.cos(w)*Math.cos(S),20*Math.sin(S),20*Math.sin(w)*Math.cos(S)),l.lookAt(0,0,0),l.updateMatrixWorld();let H=1/0,It=-1/0,ht=1/0,ft=-1/0;m.root.traverseVisible(K=>{if(!K.isMesh)return;let at=K.isInstancedMesh?K:K.geometry;at.boundingBox||at.computeBoundingBox();let{min:ot,max:lt}=at.boundingBox;x.multiplyMatrices(l.matrixWorldInverse,K.matrixWorld);for(let Ct of[ot.x,lt.x])for(let xt of[ot.y,lt.y])for(let St of[ot.z,lt.z])p.set(Ct,xt,St).applyMatrix4(x),H=Math.min(H,p.x),It=Math.max(It,p.x),ht=Math.min(ht,p.y),ft=Math.max(ft,p.y)});let dt=it/st,Xt=Math.max((It-H)/(dt*(it>610?1.53:1.63)),(ft-ht)/(y==="exploded"?1.74:1.56))/T,kt=(H+It)/2,I=(ht+ft)/2,C=Xt;if(y==="motion"&&(p.set(0,.9,0).applyMatrix4(l.matrixWorldInverse),kt=p.x,I=p.y,C=Math.max(1.48,E.tracks[0].group.scale.x*3.6/dt)/T),v){let K=m.parts[y].find(at=>at.num===_);p.copy(K.p).applyMatrix4(K.node.matrixWorld).applyMatrix4(l.matrixWorldInverse),kt=p.x,I=p.y,C=Math.min(Xt,Math.max(.76,1.32/dt)/T)}l.left=kt-C*dt,l.right=kt+C*dt,l.bottom=I-C,l.top=I+C,l.updateProjectionMatrix(),n.isPaper?n.drawModel(l,U):n.render(a,l),y!=="motion"&&z.draw(l,it,st,!0),y==="motion"&&k.playing&&O(),y==="exploded"&&P!==M&&O()}function q(X){T=ue.clamp(T*X,.65,2.4),O()}let Q=()=>{let[X,it]=d.values();return X&&it?Math.hypot(X.x-it.x,X.y-it.y):0};r.addEventListener("pointerdown",X=>{X.target.closest("button")||X.button!==0||(r.setPointerCapture(X.pointerId),d.set(X.pointerId,{x:X.clientX,y:X.clientY}))}),r.addEventListener("pointermove",X=>{let it=d.get(X.pointerId);if(!it)return;let st=Q(),H=X.clientX-it.x,It=X.clientY-it.y;if(it.x=X.clientX,it.y=X.clientY,d.size===2){st>0&&q(Q()/st);return}w+=H*.009,S=ue.clamp(S+It*.008,-.32,1.47),O()}),r.addEventListener("lostpointercapture",X=>d.delete(X.pointerId)),r.addEventListener("wheel",X=>{X.preventDefault(),q(Math.exp(-X.deltaY*.0014))},{passive:!1}),r.addEventListener("keydown",X=>{let it={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(!it[X.key])return;X.preventDefault();let[st,H]=it[X.key];w+=st,S=ue.clamp(S+H,-.32,1.47),O()}),i("part-focus").onclick=()=>{v=!v,T=1,B(_),v||V()},i("wheel-inspect").onclick=()=>{A("motion"),V()},i("section-home").onclick=V,i("section-in").onclick=()=>q(1.18),i("section-out").onclick=()=>q(1/1.18);for(let X of s.querySelectorAll("[data-section]"))X.onclick=()=>{y!==X.dataset.section&&(A(X.dataset.section,_),V())};return i("spread").oninput=X=>{M=+X.target.value/100,i("spread-value").textContent=X.target.value+"%",O()},i("section-close").onclick=()=>s.close(),s.addEventListener("keydown",X=>{X.key.toLowerCase()==="e"&&!X.repeat&&(X.preventDefault(),X.stopPropagation(),y==="exploded"?s.close():(A("exploded",_),V()))}),s.addEventListener("close",()=>{cancelAnimationFrame(b),b=0,d.clear(),t.prepend(n.domElement),e()}),document.addEventListener("visibilitychange",()=>{s.open&&(D=0,document.hidden?(cancelAnimationFrame(b),b=0):O())}),new ResizeObserver(O).observe(r),{open:J,get active(){return s.open}}}var sn=32,xn=48,jn=xn*2,dv=(n,t,e)=>Math.max(t,Math.min(e,n)),Rd={city:{seed:7,colors:[186,188,174],line:"#7d877c",stone:[],rocks:0},ridge:{seed:24,amplitude:.91,colors:[224,221,205],line:"#81866d",stone:[10264205,11644053,9540224],rocks:136},dune:{seed:69,amplitude:1.23,colors:[228,216,190],line:"#9e8965",stone:[11837825,12627084,11115910],rocks:48},basalt:{seed:91,amplitude:.61,colors:[216,217,202],line:"#7c8476",stone:[8554366,10658969,9606794],rocks:270}};function Pd(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function cc(n,t,e){let i=Math.sin,s=Math.cos;if(n==="city")return Mr(t,e);let r=(o,a,l,h)=>{let c=(t-o)**2/(l*l)+(e-a)**2/(h*h);return Math.max(0,1-c)**2};return n==="dune"?3.8*r(12,16,15,9)+2.4*r(-19,-19,11,14)+.94*i(t*.3+e*.12+.68*i(e*.16))+.31*i(t*.57+e*.24+.85*i(e*.15))+.32*s(e*.17):n==="basalt"?3.2*r(-17,15,12,13)+2*r(22,-18,12,10)+.44*i(t*.31+e*.1)*s(e*.27)+.29*i(t*.53-e*.28)+.12*s(t*.81+e*.39)+.43*i(e*.095):4.3*r(-14,-18,14,12)+2.8*r(18,18,14,10)+.93*i(t*.19+.85*i(e*.17))+.6*s(e*.22-t*.13)+.26*i(t*.41+e*.18)+.12*s(e*.59+t*.14)}function pv(n,t){n.save(),n.scale(t,t),n.translate(xn,xn);let e=(i,s,r,o,a)=>{n.fillStyle=a,n.fillRect(i,s,r,o)};for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16)e(i+3.1,s+3.1,9.8,9.8,"#b9baa9"),e(i+3.32,s+3.32,9.36,9.36,"#d9d6c4"),e(i+4.25,s+4.25,7.5,7.5,"#c0c3ac");for(let i=-48;i<=48;i+=16)e(i-3.1,-48,6.2,96,"#969e96"),e(-48,i-3.1,96,6.2,"#969e96");for(let i=-48;i<48;i+=16)for(let s=-48;s<48;s+=16){for(let r of[5.3,8.5])e(i+r,s-.055,1.55,.11,"#e6dbab"),e(i-.055,s+r,.11,1.55,"#e6dbab");for(let r=0;r<6;r++)for(let o of[-1,1])e(i+o*3.65-.36,s-2.36+r*.87,.72,.3,"#eee8d3"),e(i-2.36+r*.87,s+o*3.65-.36,.3,.72,"#eee8d3")}e(He.x-He.rx,He.z-He.rz,2*He.rx,2*He.rz,"#b7a890");for(let i=0;i<5;i++)e(-1.1+i*.5,.3,.075,1.66,"#877b69");for(let i of[-3.4,3.1])e(i,.33,.23,1.64,"#ead9ab");e(3.15,3.15,9.7,9.7,"#ccc5ac"),n.restore()}function mv(n){let t=Rd[n],e=Pd(t.seed),i=240,s=1536,r=document.createElement("canvas");r.width=r.height=s;let o=document.createElement("canvas");o.width=o.height=i+1;let a=o.getContext("2d"),l=a.createImageData(i+1,i+1),h=new Float32Array((i+1)*(i+1));for(let y=0;y<=i;y++)for(let _=0;_<=i;_++){let v=_/i*jn-xn,w=y/i*jn-xn,S=cc(n,v,w),T=y*(i+1)+_;h[T]=S;let P=S*3+(S-cc(n,v-.4,w-.35))*12+(e()-.5)*2;for(let M=0;M<3;M++)l.data[T*4+M]=t.colors[M]+P;l.data[T*4+3]=255}a.putImageData(l,0,0);let c=r.getContext("2d");c.drawImage(o,0,0,s,s);let u=o;n==="city"&&(pv(c,s/jn),u=document.createElement("canvas"),u.width=u.height=s,u.getContext("2d").drawImage(r,0,0));let f=[[],[]],d=s/jn;c.strokeStyle="rgba(90,101,79,.14)",c.lineWidth=.85,c.beginPath();for(let y=0;y<=s;y+=2*d)c.moveTo(y,0),c.lineTo(y,s),c.moveTo(0,y),c.lineTo(s,y);c.stroke(),c.strokeStyle="rgba(83,90,73,.29)",c.lineWidth=1,c.beginPath();for(let y=4;y<jn;y+=8)for(let _=4;_<jn;_+=8){let v=y*d,w=_*d;c.moveTo(v-3,w),c.lineTo(v+3,w),c.moveTo(v,w-3),c.lineTo(v,w+3)}c.stroke();for(let y=0;y<16500;y++){let _=e()*s,v=e()*s,w=e()*1.25+.2;c.fillStyle=e()>.5?"#5f67501f":"#fffbe239",c.fillRect(_,v,w,w*.6)}let p=document.createElement("canvas");p.width=p.height=s,p.getContext("2d").drawImage(r,0,0);let x=s/i,g=new Map,m=n==="basalt"?.085:.13;for(let y=0;y<i&&n!=="city";y++)for(let _=0;_<i;_++){let v=y*(i+1)+_,w=[h[v],h[v+1],h[v+i+2],h[v+i+1]],S=[_,_+1,_+1,_],T=[y,y,y+1,y+1],P=Math.ceil(Math.min(...w)/m),M=Math.floor(Math.max(...w)/m);for(let b=P;b<=M;b++){let D=b*m,F=[];for(let E=0;E<4;E++){let N=(E+1)%4;if(w[E]<D==w[N]<D)continue;let W=(D-w[E])/(w[N]-w[E]);F.push([(S[E]+W*(S[N]-S[E]))*x,(T[E]+W*(T[N]-T[E]))*x])}g.has(b)||g.set(b,new Path2D);let $=g.get(b);for(let E=1;E<F.length;E+=2){$.moveTo(...F[E-1]),$.lineTo(...F[E]);for(let N of[F[E-1],F[E]]){let W=N[0]/d-xn,Z=N[1]/d-xn;f[b%4===0?1:0].push(W,cc(n,W,Z)+.022,Z)}}}}c.strokeStyle=t.line;for(let[y,_]of g)c.globalAlpha=y%4===0?.65:.4,c.lineWidth=y%4===0?1.65:.88,c.stroke(_);return c.globalAlpha=1,{chart:r,plain:p,surface:u,vectorLines:f}}function gv(n){let t=new Fn(n);return t.colorSpace=me,t.anisotropy=4,t}function yh(n){let t=Rd[n],e=Pd(t.seed+18),i=(_,v)=>cc(n,_,v),s=new wt,r=mv(n),o=new un(jn,jn,192,192);o.rotateX(-Math.PI/2);let a=o.attributes.position,l=o.attributes.uv;for(let _=0;_<a.count;_++){let v=a.getX(_),w=a.getZ(_);a.setY(_,i(v,w)),l.setXY(_,(v+xn)/jn,1-(w+xn)/jn)}o.computeVertexNormals();let h=[gv(r.surface)],c=new Rt(o,new Re({map:h[0],roughness:1}));c.receiveShadow=!0,s.add(c);let u=new wt;s.add(u);for(let _=0;_<2;_++){let v=new ee;v.setAttribute("position",new zt(r.vectorLines[_],3)),u.add(new li(v,new zn({color:_?9077866:10788224,transparent:!0,opacity:_?.66:.4,depthWrite:!1})))}let f=[];for(let _=-xn;_<=xn&&n!=="city";_+=4)for(let v=-xn;v<xn;v+=.5)f.push(_,i(_,v)+.016,v,_,i(_,v+.5)+.016,v+.5,v,i(v,_)+.016,_,v+.5,i(v+.5,_)+.016,_);let d=new ee;d.setAttribute("position",new zt(f,3)),s.add(new li(d,new zn({color:9213052,transparent:!0,opacity:.19,depthWrite:!1})));let p=[],x=new he,g=new fr(1,0),m=new hs(g,new Re({color:16777215,roughness:1,flatShading:!0}),t.rocks*4),y=0;for(let _=0;_<t.rocks;_++){let v=(e()-.5)*78,w=(e()-.5)*78;for(let S=0;S<4;S++){let T=v+(e()-.5)*2.7,P=w+(e()-.5)*2.7;if(Math.hypot(T,P)<4.3)continue;let M=(S===0?.28+e()*.4:.07+e()*.19)*(n==="dune"?.75:1);x.position.set(T,i(T,P)+M*.14,P),x.rotation.set(e()*.45,e()*6,e()*.35),x.scale.set(M*(1.1+e()*.7),M*(.5+e()*.45),M*.86),x.updateMatrix(),m.setMatrixAt(y,x.matrix),m.setColorAt(y,new Ut(t.stone[Math.floor(e()*3)])),y++,M>.5&&p.push({x:T,z:P,r:M*1.4})}}return m.count=y,m.castShadow=!0,m.receiveShadow=!0,s.add(m),{group:s,ground:c,charts:{chart:r.chart,plain:r.plain},stones:p,he:i,extent:xn,span:jn,setContours(_){u.visible=_},dispose(){s.traverse(_=>{_.geometry?.dispose(),_.material?.dispose()}),h.forEach(_=>_.dispose())}}}function go(n,t,e){if(!n.hx)return Math.hypot(t-n.x,e-n.z)-n.r;let i=Math.abs(t-n.x)-n.hx,s=Math.abs(e-n.z)-n.hz;return Math.hypot(Math.max(i,0),Math.max(s,0))+Math.min(Math.max(i,s),0)}function xv(n,t,e,i){let s=0,r=1;for(let[o,a]of[["x",n.hx],["z",n.hz]]){let l=e[o]-t[o],h=t[o]-n[o],c=a+i;if(Math.abs(l)<1e-8){if(Math.abs(h)>=c)return!1;continue}let u=(-c-h)/l,f=(c-h)/l;if(s=Math.max(s,Math.min(u,f)),r=Math.min(r,Math.max(u,f)),s>r)return!1}return!0}var br=2,mo=2*sn/br+1;function lc(n,t,e,i=!1){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r;for(let a of n){if(a.hx){if(xv(a,t,e,1.85))return!1;continue}let l=a.r+1.5,h=t.x-a.x,c=t.z-a.z,u=o?dv(-(h*s+c*r)/o,0,1):0;if(!(i&&u===0&&o&&(e.x-a.x)**2+(e.z-a.z)**2>h*h+c*c)&&(h+u*s)**2+(c+u*r)**2<l*l)return!1}return!0}function vh(n,t){let e=Array.from({length:mo*mo},(i,s)=>{let r=s%mo*br-sn,o=Math.floor(s/mo)*br-sn,a={x:r,z:o,id:s,height:n.he(r,o),neighbors:[]};return a.open=lc(t,a,a),a.rough=n.stones.some(l=>Math.hypot(l.x-r,l.z-o)<l.r+1.3),a});for(let i of e)if(i.open)for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){if(!s&&!r||Math.abs(i.x+s*br)>sn||Math.abs(i.z+r*br)>sn)continue;let o=e[i.id+r*mo+s];if(!o.open||!lc(t,i,o))continue;let a=Math.hypot(s,r)*br,l=(o.height-i.height)/a;i.neighbors.push({id:o.id,cost:a*(1+l*l*5)+(o.rough?13:0)})}return{cells:e,obstacles:t}}function Mh(n,t,e){let{cells:i,obstacles:s}=n;function r(m,y){let _=null,v=1/0;for(let w of i){let S=(w.x-m.x)**2+(w.z-m.z)**2;S>=v||!w.open||y&&!lc(s,m,w,!0)||(_=w,v=S)}return _}let o=r(t,!0),a=lc(s,e,e),l=r(e,a),h={x:t.x,z:t.z};if(!o||!l)return[h];let c=new Set([o.id]),u=new Int16Array(i.length).fill(-1),f=new Float64Array(i.length).fill(1/0);f[o.id]=0;let d=m=>Math.hypot(i[m].x-l.x,i[m].z-l.z),p=o;for(;c.size;){let m=-1,y=1/0;for(let v of c){let w=f[v]+d(v);w<y&&(m=v,y=w)}let _=i[m];if(c.delete(m),d(m)<d(p.id)&&(p=_),m===l.id)break;for(let v of _.neighbors){let w=f[m]+v.cost;w>=f[v.id]||(f[v.id]=w,u[v.id]=m,c.add(v.id))}}let x=[];for(let m=p.id;m!==-1;m=u[m])x.push({x:i[m].x,z:i[m].z});let g=[h,...x.reverse()];return p===l&&a&&g.push(e),g.filter((m,y,_)=>!y||Math.hypot(m.x-_[y-1].x,m.z-_[y-1].z)>.001)}var bh=new Map;function _v(n){return bh.has(n)||bh.set(n,new Re({color:n,roughness:.82})),bh.get(n)}function wh(n,t,e,i,s,r){let o=new Rt(t,_v(e));return o.position.set(i,s,r),o.castShadow=o.receiveShadow=!0,n.add(o),o}function At(n,t,e,i,s,r,o,a){return wh(n,new Be(s,r,o),a,t,e,i)}function ze(n,t,e,i,s,r,o,a,l=16){return wh(n,new nn(s,r,o,l),a,t,e,i)}function Sh(n,t,e,i,s){let r=new L(...t),o=new L(...e),a=o.clone().sub(r),l=ze(n,0,0,0,i,i,a.length(),s,6);return l.position.copy(r).add(o).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new L(0,1,0),a.normalize()),l}function vs(n){let t=[];for(let i of[...n.children]){if(!i.isMesh)continue;i.updateMatrix();let s=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();s.applyMatrix4(i.matrix),s.deleteAttribute("uv");let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)i.material.color.toArray(r,o);s.setAttribute("color",new Me(r,3)),t.push(s),i.geometry.dispose(),n.remove(i)}if(!t.length)return;let e=new Rt(gs(t),new Re({vertexColors:!0,roughness:.86}));e.castShadow=e.receiveShadow=!0,n.add(e),t.forEach(i=>i.dispose())}function yv(n,t){let e=t==="dune"?12626052:t==="basalt"?9805465:12040098,i=5858905;At(n,0,-.17,0,3.4,1.12,2.63,9540999),At(n,0,1.17,0,3.15,1.76,2.34,e);for(let s=0;s<15;s++)for(let r of[-1,1])At(n,-1.5+s*.214,1.15,r*1.186,.032,1.67,.032,10527634);for(let s of[-1.23,1.23])At(n,0,1.8,s,3.2,.12,.06,i),At(n,0,.54,s,3.23,.15,.055,i);At(n,0,2.085,0,3.52,.15,2.68,i);for(let s=0;s<17;s++)At(n,-1.64+s*.202,2.18,0,.06,.038,2.57,9542019);for(let s of[-.72,.72])At(n,s,1.27,-1.23,.75,.62,.075,i),At(n,s,1.28,-1.277,.62,.44,.025,4809316),At(n,s,1.28,-1.298,.032,.44,.018,e),At(n,s,.93,-1.28,.85,.075,.15,i);At(n,1.596,1.1,.11,.07,1.51,.78,i),At(n,1.64,1.45,.11,.05,.37,.6,5137763),At(n,1.7,.4,.1,.52,.17,.95,10987930),At(n,-.75,2.38,.35,.75,.35,.73,e);for(let s=0;s<6;s++)At(n,-.99+s*.1,2.57,.35,.032,.026,.6,i);ze(n,1.24,2.82,.8,.029,.034,1.42,i),ze(n,1.24,3.55,.8,.057,.057,.1,13992008)}function vv(n){for(let e of[-.64,.64])for(let i of[-.64,.64])At(n,e,1.25,i,.1,2.5,.1,7635051),At(n,e,.1,i,.32,.2,.32,11184534);for(let e of[-.64,.64])Sh(n,[-.64,.25,e],[.64,2.2,e],.033,7635051),Sh(n,[.64,.25,e],[-.64,2.2,e],.033,7635051);At(n,0,2.39,0,1.86,.16,1.84,5858646),ze(n,0,2.94,0,.7,.72,.99,12696996,24),ze(n,0,3.49,0,.23,.72,.16,7635051,24),ze(n,0,2.57,0,.74,.74,.08,7635051,24);for(let e=0;e<9;e++)At(n,.87,.24+e*.255,0,.036,.042,.39,7635051);for(let e of[-.22,.22])At(n,.87,1.31,e,.05,2.56,.047,7635051)}function Id(n,t,e,i){At(n,t,i*.5,e,i,i,i*.82,10852987);for(let s of[-.32,.32])At(n,t+s*i,i*.51,e,i*.065,i*1.03,i*.85,6581851)}function Mv(n,t,e,i,s){let r=new wt;r.position.set(e,n.he(e,i),i),t.add(r),r.rotation.y=Math.atan2(-e,-i),At(r,0,.12,0,1.19,.22,.78,7831148);for(let l of[-1,1])At(r,l*.32,.88,0,.09,1.5,.12,6056025),Sh(r,[l*.33,.2,-.33],[l*.33,.96,0],.038,7370852);let o=new wt;o.position.y=1.37,r.add(o);for(let l of[-1,1])for(let[h,c,u]of[[.68,0,4870983],[.6,.04,14595966],[.47,.061,13137986],[.34,.079,15787196],[.2,.097,12543800],[.085,.115,15851433]]){let f=ze(o,0,.41,l*c,h,h,.035,u,32);f.rotation.x=Math.PI/2}vs(o),vs(r);let a=new L(e,r.position.y+1.78,i);return{x:e,z:i,index:s,center:a,pivot:o,down:0}}function bv(n,t,e,i,s,r){let o=[13082239,11843489,13220251,10926512],a=[10246209,5731694,12160082,6913673],l=r%4,h=[2,3,2,4][l],c=[6,5.6,6.45,5.05][l],u=[5.3,6.1,4.7,5.4][l],f=.48+h*1.5,d=new wt,p=o[l],x=14866364,g=5401449;d.position.set(i,0,s),n.add(d),At(d,0,.14,0,c+.4,.28,u+.4,8752254),At(d,0,f/2+.22,0,c,f,u,p);for(let v of[-1,1]){for(let S=0;S<h;S++){let T=1.12+S*1.5;for(let P=-1;P<=1;P++){let M=P*c*.31;S===0&&P===0?(At(d,M,.95,v*(u/2+.045),.98,1.37,.09,5532e3),At(d,M,1.14,v*(u/2+.1),.73,.68,.04,g)):(At(d,M,T,v*(u/2+.035),1.01,.87,.07,x),At(d,M,T,v*(u/2+.085),.83,.69,.04,g),At(d,M,T,v*(u/2+.12),.045,.7,.035,x))}for(let P of[-u*.26,u*.26])At(d,v*(c/2+.035),T,P,.07,.85,.96,x),At(d,v*(c/2+.08),T,P,.035,.68,.76,g)}if(l===0||l===3)for(let S of[-c*.3,c*.3])At(d,S,.99,v*(u/2+.1),1.34,1.1,.09,x),At(d,S,.99,v*(u/2+.16),1.19,.96,.038,g),At(d,S,1.23,v*(u/2+.19),1.2,.04,.025,x);else if(l===1)for(let S of[-c*.31,c*.31]){At(d,S,2.2,v*(u/2+.18),1.28,.1,.5,x),At(d,S,2.55,v*(u/2+.42),1.29,.06,.07,5860707);for(let T of[-.55,-.18,.18,.55])At(d,S+T,2.4,v*(u/2+.42),.034,.32,.035,5860707)}let w=At(d,0,1.98,v*(u*.5+.24),c*.86,.1,.48,a[l]);if(w.rotation.x=v*.16,At(d,0,1.89,v*(u*.5+.46),c*.86,.14,.055,a[l]),l===0)for(let S=-3;S<=3;S++){let T=At(d,S*c*.108,2.033,v*(u*.5+.24),c*.052,.02,.46,x);T.rotation.x=v*.16,At(d,S*c*.108,1.89,v*(u*.5+.5),c*.052,.14,.018,x)}if(l===2){At(d,0,f+.02,v*(u*.5+.09),c+.08,.19,.17,x);let S=ze(d,0,f-.4,v*(u*.5+.11),.34,.34,.1,x,24);S.rotation.x=Math.PI/2,At(d,.045,f-.39,v*(u*.5+.17),.14,.035,.025,g),At(d,0,f-.32,v*(u*.5+.17),.032,.18,.025,g)}}if(At(d,0,f+.25,0,c+.24,.17,u+.24,x),At(d,0,f+.36,0,c-.2,.12,u-.2,8423290),At(d,-c*.23,f+.62,u*.16,.98,.45,.78,10658451),(l===1||l===3)&&(ze(d,c*.2,f+.67,-u*.18,.42,.42,.58,9607564),ze(d,c*.2,f+.99,-u*.18,.22,.48,.12,7568497)),i===-8&&s===-8){let v=f+.42;At(d,0,v+1.3,.65,1.72,2.6,1.55,13285277),At(d,0,v+2.59,.65,1.92,.18,1.76,x);let w=ze(d,0,v+3.25,.65,.08,1.38,1.22,6849655,4);w.rotation.y=Math.PI/4;for(let S of[-1,1]){let T=.65+S*.805;for(let[P,M,b]of[[.68,0,5795425],[.59,.04,15524029]]){let D=ze(d,0,v+1.6,T+S*M,P,P,.06,b,32);D.rotation.x=Math.PI/2}for(let P=0;P<12;P++){let M=P*Math.PI/6,b=At(d,Math.sin(M)*.49,v+1.6+Math.cos(M)*.49,T+S*.09,.035,.083,.032,5465689);b.rotation.z=-M}At(d,.12,v+1.62,T+S*.12,.28,.044,.027,g),At(d,-.035,v+1.78,T+S*.12,.042,.37,.027,g).rotation.z=.18}}vs(d);let m=new Nn().setFromObject(d),y={x:i,z:s,hx:c/2+.16,hz:u/2+.3,r:Math.hypot(c,u)/2,height:m.max.y,object:d,bounds:m};t.push(y),e.push(y);let _=new wt;if(_.position.set(i+c*.5+.55,0,s+u*.26),n.add(_),ze(_,0,1.26,0,.047,.064,2.52,5860448,8),At(_,.18,2.52,0,.44,.08,.09,5860448),At(_,.38,2.48,0,.31,.11,.2,15062697),l===0||l===2){let v=-u*.65;At(_,-.3,.12,v,.95,.24,1.1,9933955),ze(_,-.3,.72,v,.085,.1,1.02,7629394,8),wh(_,new fr(.67,1),l===2?8557436:8885621,-.3,1.59,v).scale.set(.86,1.3,.9)}vs(_)}function Sv(n,t,e){let i=new wt;i.position.set(8,0,8),n.add(i),ze(i,0,.12,0,1.52,1.62,.22,11050112,16),ze(i,0,.26,0,1.34,1.4,.16,14273712,16),ze(i,0,.35,0,1.18,1.18,.05,7774107,24),ze(i,0,.89,0,.22,.34,1.1,11970948,8),ze(i,0,1.5,0,.7,.2,.25,13813415,16),ze(i,0,1.82,0,.09,.15,.46,7838865,12),vs(i);let s={x:8,z:8,r:1.6,height:2.05,object:i};t.push(s),e.push(s);for(let r of[-3.35,3.35]){let o=new wt;o.position.set(8+r,0,8),n.add(o);for(let a of[-.64,.64])At(o,0,.26,a,.34,.5,.15,6649448);for(let a of[-.18,0,.18])At(o,a,.51,0,.14,.085,1.79,10518878);At(o,Math.sign(r)*.25,.76,0,.08,.32,1.8,10518878),vs(o),e.push({x:8+r,z:8,r:.83})}}function Th(n,t){let e=new wt,i=[],s=[],r=[];if(t==="city"){let h=0;for(let c of[-24,-8,8,24])for(let u of[-24,-8,8,24]){let f=(h+++(c+24)/16)%4;c===8&&u===8?Sv(e,s,i):bv(e,s,i,c,u,f)}}(t==="city"?[]:t==="dune"?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:t==="basalt"?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]]).forEach(([h,c,u],f)=>{let d=new wt;d.position.set(h,n.he(h,c)-.06,c),d.rotation.y=.4+f*.83,u?vv(d):yv(d,t),u||(Id(d,-2.08,.85,.64),Id(d,-2.57,.45,.42)),vs(d),e.add(d);let p=u?1.25:2.3;i.push({x:h,z:c,r:p}),s.push({x:h,z:c,r:p,height:u?3.58:2.45,base:d.position.y,object:d})}),(t==="city"?[[12,.2],[-15,11],[18,-4],[-3,-20],[3,18],[30,19],[-24,3]]:[[7,.3],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]]).forEach(([h,c],u)=>{let f=Mv(n,e,h,c,u+1);r.push(f),i.push({x:h,z:c,r:.82})});for(let h of s)h.bounds??=new Nn().setFromObject(h.object);n.stones.push(...i);function l(h){let c=!1;for(let u of r){u.down=Math.max(0,u.down-h);let f=u.down>.55?-1.4:0,d=ue.damp(u.pivot.rotation.x,f,10,h);u.pivot.rotation.x=Math.abs(d-f)<.001?f:d,(u.down>0||u.pivot.rotation.x!==f)&&(c=!0)}return c}return{group:e,targets:r,buildings:s,obstacles:i,update:l,dispose(){e.traverse(h=>{h.geometry?.dispose(),h.material?.vertexColors&&h.material.dispose()})}}}function Ld(){let n=new wt;for(let t=0;t<2;t++){let e=[],i=[];for(let o=0;o<=112;o++){let a=o/112*Math.PI*2,l=t?68:88,h=(t?2:5)+Math.sin(a*7+.6)*2+Math.sin(a*17+1.1)*1.5+Math.sin(a*31)*.6;e.push(l*Math.cos(a),-9,l*Math.sin(a),l*Math.cos(a),h,l*Math.sin(a)),o&&i.push(2*o-2,2*o,2*o-1,2*o,2*o+1,2*o-1)}let r=new ee;r.setAttribute("position",new zt(e,3)),r.setIndex(i),n.add(new Rt(r,new ge({color:t?12040097:13224118,side:le,fog:!1})))}return n}var Sr=new L(0,1,0),Ms=(n,t=1)=>new ge({color:n,transparent:t<1,opacity:t,depthWrite:t===1}),Ud=new Re({color:12949068,metalness:.32,roughness:.49}),wv=Ms(6703663),Tv=Ms(15979401);function Ev(){let n=new wt,t=new Rt(new nn(.071,.089,.27,12,1,!0),Ud);n.add(t);let e=new Rt(new nn(.094,.094,.034,12),Ud);e.position.y=-.14,n.add(e);let i=new Rt(new nn(.057,.057,.013,12),wv);i.position.y=.126,n.add(i);let s=new Rt(new Yi(.064,.009,5,14),Tv);return s.rotation.x=Math.PI/2,s.position.y=.135,n.add(s),n}function Av(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d");for(let i=0;i<12;i++){let s=i*2.4,r=i?10+i%4*3:0,o=48+Math.cos(s)*r,a=48+Math.sin(s)*r,l=19+i%3*4,h=t.createRadialGradient(o,a,0,o,a,l);h.addColorStop(0,"rgba(255,255,255,.78)"),h.addColorStop(.52,"rgba(255,255,255,.46)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(o-l,a-l,l*2,l*2)}let e=new Fn(n);return e.colorSpace=me,e}function Dd(n,t,e){let i=new wt;n.add(i);let s=new pr(.11,10,8),r=new nn(.042,.005,.8,7),o=new Va(1),a=new Oa(1,1,7),l=new Ga(.77,1,36),h=new un(1,1),c=Av(),u=Ev(),f=Ms(16771493),d=Ms(16166229),p=[],x=[],g=[],m=matchMedia("(prefers-reduced-motion: reduce)"),y=9,_=!0,v=0,w=0,S=!1;function T(k,U,z,O,B,A,V,J=!1){let et=new $r({map:c,color:z,transparent:!0,opacity:V,depthWrite:!1,rotation:Math.random()*6.28,blending:J?rr:Vi}),q=new Ia(et);q.position.copy(k),q.scale.setScalar(O),i.add(q),g.push({o:q,v:U,life:A,size:O,growth:B,alpha:V,age:0})}function P(k,U,z,O,B,A){let V=new Rt(a,Ms(B,.98));V.quaternion.setFromUnitVectors(Sr,U),V.position.copy(k).addScaledVector(U,z*.45),V.scale.set(O,z,O),i.add(V),g.push({o:V,v:U.clone().multiplyScalar(.8),age:0,life:A,alpha:.98})}function M(k,U,z,O){let B=new L,A=new wn().setFromUnitVectors(Sr,U);for(let V=0;V<(m.matches?Math.ceil(z*.45):z);V++){let J=V*2.4+Math.random()*.38,et=(.4+Math.random())*O;B.set(Math.cos(J)*et,1.5+Math.random()*3,Math.sin(J)*et).applyQuaternion(A);let q=new Rt(o,Ms(V%2?16757067:16770977,.95));q.position.copy(k),q.scale.set(.035,.14+Math.random()*.17,.035),q.quaternion.setFromUnitVectors(Sr,B.clone().normalize()),i.add(q),g.push({o:q,v:B.clone(),age:0,life:.27+Math.random()*.27,gravity:4,alpha:.95})}}function b(k,U){let z=k.clone().addScaledVector(U,.27),O=new wn().setFromUnitVectors(Sr,U);for(let B=0;B<5;B++){let A=B*Math.PI*.4,V=new L(Math.cos(A)*.45,1,Math.sin(A)*.45).normalize().applyQuaternion(O);P(k,V,.58+B*.08,.16,16749110,.15)}P(k,U,1.38,.2,16771236,.12),T(z,U.clone().multiplyScalar(2.4),16750653,1.2,5,.18,.96),T(z,U.clone().multiplyScalar(3.5),16770716,.9,2,.13,1,!0),M(z,U,14,2.05);for(let B=0;B<(m.matches?3:6);B++){let A=U.clone().multiplyScalar(.7+B*.38);A.y+=.45+Math.random()*.35,A.z+=Math.random()*.52-.26,T(z,A,B%2?8423038:11118488,.56+B*.05,1.54,1+B*.12,.67)}}function D(k,U){let z=k.orb.position,O=k.kind==="ground",B=O?new L(U.he(z.x-.15,z.z)-U.he(z.x+.15,z.z),.3,U.he(z.x,z.z-.15)-U.he(z.x,z.z+.15)).normalize():k.axis.clone().negate(),A=z.clone().addScaledVector(B,.08),V=new wn().setFromUnitVectors(Sr,B);for(let et=0;et<5;et++){let q=et*2.4,Q=new L(Math.cos(q)*.8,.67+et%2*.35,Math.sin(q)*.8).normalize().applyQuaternion(V),X=A.clone().addScaledVector(Q,.17);P(X,Q,.72+et%3*.3,.2,16163648,.18),T(X,Q.clone().multiplyScalar(1.45),et%2?16756034:15168297,1.28,2.9,.37,.97)}T(A,new L(0,.8,0),15964731,1.5,5.5,.33,.98),T(A,new L(0,.64,0),16769957,.88,4,.19,1,!0),M(A,B,O?19:14,3.8);let J=m.matches?5:11;for(let et=0;et<J;et++){let q=et/J*Math.PI*2,Q=.56+Math.random()*1.4,X=new L(Math.cos(q)*Q,.54+Math.random()*1.55,Math.sin(q)*Q);T(A,X,et%3===0?6975593:O?11574141:10658971,.67+Math.random()*.44,2.1,1.25+Math.random()*.73,.77)}if(O){let et=new Rt(h,new ge({map:c,color:5328195,transparent:!0,depthWrite:!1,opacity:.54}));et.position.set(z.x,U.he(z.x,z.z)+.042,z.z),et.quaternion.setFromUnitVectors(new L(0,0,1),B),et.scale.setScalar(2.15),i.add(et),g.push({o:et,v:new L,age:0,life:3.6,alpha:.54});let q=new Rt(l,Ms(11113843,.46));q.material.side=le,q.position.copy(z),q.position.y=U.he(z.x,z.z)+.05,q.quaternion.setFromUnitVectors(new L(0,0,1),B),i.add(q),g.push({o:q,v:new L,size:.2,growth:3.6,age:0,life:.59,alpha:.46})}}function F(k,U,z,O){let B=A=>{let V=k.x+A*U.x,J=k.z+A*U.z;return Math.abs(V)<=z.extent&&Math.abs(J)<=z.extent&&k.y+A*U.y<=z.he(V,J)+.025};for(let A=.28;A<=O+.28;A+=.28){let V=Math.min(O,A);if(!B(V))continue;let J=Math.max(0,V-.28);for(let et=0;et<5;et++){let q=(V+J)/2;B(q)?V=q:J=q}return V}return 1/0}function $(k,U){let z=t.mouth.getWorldPosition(new L),O=new L(1,0,0).transformDirection(t.mouth.matrixWorld),B=new Ai(z,O),A=F(z,O,U,43),V=new L,J=Math.min(43,A),et=Number.isFinite(A)?"ground":"miss",q;for(let Q of k.buildings)if(B.intersectBox(Q.bounds,V)){let X=V.distanceTo(z);X<J&&(J=X,et="building")}for(let Q of k.targets)if(Q.down<=.18&&B.intersectSphere(new oi(Q.center,.72),V)){let X=V.distanceTo(z);X<J&&(J=X,et="target",q=Q)}return{start:z,axis:O,dist:J,kind:et,hit:q}}function E(k,U){if(y<.62)return!1;let z=$(k,U),O=new Rt(s,f),B=new Rt(r,d);return O.position.copy(z.start),B.position.copy(z.start),B.quaternion.setFromUnitVectors(Sr,z.axis),i.add(O,B),p.push({...z,orb:O,trail:B,d:0,number:++v}),y=0,_=!1,S=!1,b(z.start,z.axis),e("\u53D1\u5C04",v,w),!0}function N(){let k=u.clone();k.position.copy(t.ejection.getWorldPosition(new L)),i.add(k);let U=new L(-.72,1.8,-2.65).applyQuaternion(t.turret.getWorldQuaternion(new wn));x.push({o:k,v:U,age:0,bounce:0}),S||e("\u5DF2\u629B\u58F3",v,w)}function W(k,U,z){y+=k;let O=y<.07?y/.07:y<.42?Math.pow(1-(y-.07)/.35,2):0;t.slide.position.x=-Math.min(.34,t.mouth.position.x*.22)*O,t.portLid.rotation.x=y>.1&&y<.49?Math.sin((y-.1)/.39*Math.PI)*1.6:0,!_&&y>=.19&&(N(),_=!0);for(let B=p.length-1;B>=0;B--){let A=p[B];A.d=Math.min(A.dist,A.d+k*23),A.orb.position.copy(A.start).addScaledVector(A.axis,A.d),A.trail.position.copy(A.orb.position).addScaledVector(A.axis,-.4),!(A.d<A.dist)&&(A.number===v&&(S=!0),A.kind!=="miss"&&D(A,z),A.hit&&A.hit.down===0&&(A.hit.down=3.8,w++),e(A.hit?"\u547D\u4E2D\u9776\u6807 "+String(A.hit.index).padStart(2,"0"):{ground:"\u5730\u9762\u7206\u70B9",building:"\u547D\u4E2D\u5EFA\u7B51",miss:"\u98DE\u51FA\u8BD5\u9A8C\u533A"}[A.kind],v,w),i.remove(A.orb,A.trail),p.splice(B,1))}for(let B=x.length-1;B>=0;B--){let A=x[B];if(A.age+=k,A.bounce<2){A.v.y-=k*5.6,A.o.position.addScaledVector(A.v,k),A.o.rotation.x+=k*8,A.o.rotation.z+=k*5;let V=z.he(A.o.position.x,A.o.position.z)+.08;A.o.position.y<V&&(A.o.position.y=V,A.v.y=Math.abs(A.v.y)*.24,A.v.x*=.45,A.v.z*=.45,A.bounce++,A.bounce===2&&(A.o.rotation.z=Math.PI/2))}A.age>4&&(A.o.scale.setScalar(Math.max(0,1-(A.age-4)*2)),A.age>4.5&&(i.remove(A.o),x.splice(B,1)))}for(let B=g.length-1;B>=0;B--){let A=g[B];if(A.age+=k,A.age>=A.life){i.remove(A.o),A.o.material.dispose(),g.splice(B,1);continue}A.gravity&&(A.v.y-=A.gravity*k),A.o.position.addScaledVector(A.v,k),A.o.material.opacity=A.alpha*(1-A.age/A.life),A.size&&A.o.scale.setScalar(A.size+A.age*A.growth)}}function Z(){for(let k of p)i.remove(k.orb,k.trail);for(let k of x)i.remove(k.o);for(let k of g)i.remove(k.o),k.o.material.dispose();p.length=x.length=g.length=0,_=!0,y=9,t.slide.position.x=t.portLid.rotation.x=0}return{fire:E,update:W,clear:Z,group:i,useMachine(k){Z(),t=k},get active(){return y<.62||p.length>0||x.length>0||g.length>0},get lastCase(){return x.at(-1)?.o},get recoil(){return y<.3?Math.max(0,1-y/.3):0},get age(){return y}}}function Nd(){let n=document.createElement("canvas"),t=n.getContext("2d"),e=new L,i=new ne,s=new ne,r=new ne,o=new ne,a=new L,l=new Ht,h=new L(-.4,.9,-.6).normalize(),c=new Ut,u=1,f=1,d=-1e3,p=new WeakMap,x=(v,w,S)=>(e.set(v,w,S).applyMatrix4(i),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]);function g(v){if(p.has(v))return p.get(v);let w=v.attributes.position,S=v.index,T=v.attributes.color,P=S?S.count:w.count,M=[];for(let b=0;b<P;b+=3){let D=[0,1,2].map($=>S?S.getX(b+$):b+$),F=D.map($=>new L().fromBufferAttribute(w,$));a.subVectors(F[1],F[0]).cross(e.subVectors(F[2],F[0])).normalize(),M.push({pts:F,normal:a.clone(),col:T?new Ut().fromBufferAttribute(T,D[0]):null})}return p.set(v,M),M}function m(v,w,S,T,P){if(!P.force&&performance.now()-d<48)return;d=performance.now(),v.updateMatrixWorld(!0),i.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),t.clearRect(0,0,u,f);let{p:M,route:b,cursor:D,target:F,showRoute:$,showContours:E,field:N,effects:W}=P,Z=T.he(M.x,M.z),k=E?T.charts.chart:T.charts.plain,U=w.isPerspectiveCamera;if(U){let J=t.createLinearGradient(0,0,0,f);J.addColorStop(0,"#bdcdc6"),J.addColorStop(.6,"#e8e8d6"),J.addColorStop(1,"#e5dfc7"),t.fillStyle=J,t.fillRect(0,0,u,f);let et=new L;w.getWorldDirection(et);let q=x(w.position.x+et.x*100,w.position.y,w.position.z+et.z*100)[1];t.beginPath(),t.moveTo(0,f);for(let Q=0;Q<=40;Q++){let X=Q/40;t.lineTo(X*u,q-f*(.035+.022*Math.sin(X*22+M.a*2)+.014*Math.cos(X*47+M.a*5)))}t.lineTo(u,f),t.fillStyle="#b7b9a5",t.fill(),t.fillStyle="#e2ddc7",t.fillRect(0,q,u,f-q)}let z=U?32:16,O=T.span/z,B=k.width/z;function A(J,et,q,Q,X,it){t.save(),t.beginPath(),t.moveTo(J[0],J[1]),t.lineTo(et[0],et[1]),t.lineTo(q[0],q[1]),t.closePath(),t.clip();let st=it?-1:1;t.transform(st*(et[0]-J[0])/B,st*(et[1]-J[1])/B,st*(q[0]-J[0])/B,st*(q[1]-J[1])/B,J[0],J[1]);let H=it?-B:0;t.drawImage(k,Q+H,X+H,B,B,H,H,B,B),t.restore()}let V=Array.from({length:z+1},(J,et)=>Array.from({length:z+1},(q,Q)=>{let X=Q*O-T.extent,it=et*O-T.extent;return x(X,T.he(X,it),it)}));for(let J=0;J<z;J++)for(let et=0;et<z;et++){let q=V[J][et],Q=V[J][et+1],X=V[J+1][et],it=V[J+1][et+1];U&&[q,Q,X,it].some(st=>st[2]<=-1||st[2]>1)||[q,Q,X,it].every(st=>st[0]<-1)||[q,Q,X,it].every(st=>st[0]>u+1)||[q,Q,X,it].every(st=>st[1]<-1)||[q,Q,X,it].every(st=>st[1]>f+1)||(A(q,Q,X,et*B,J*B,!1),A(it,X,Q,(et+1)*B,(J+1)*B,!0))}if($&&!U){t.beginPath();let J=x(M.x,Z+.07,M.z);t.moveTo(J[0],J[1]);for(let q=D;q<b.length;q++){let Q=b[q],X=x(Q.x,T.he(Q.x,Q.z)+.07,Q.z);t.lineTo(X[0],X[1])}t.strokeStyle="#ad612e",t.setLineDash([5,4]),t.lineWidth=1.3,t.stroke(),t.setLineDash([]);let et=x(F.x,T.he(F.x,F.z),F.z);t.fillStyle="#ac542e",t.fillRect(et[0],et[1]-16,1.5,16),t.beginPath(),t.moveTo(et[0],et[1]-16),t.lineTo(et[0]+9,et[1]-13),t.lineTo(et[0],et[1]-10),t.fill()}if(!U){let J=x(M.x,Z,M.z);t.beginPath(),t.ellipse(J[0],J[1],2.5*f/(w.top-w.bottom),.75*f/(w.top-w.bottom),0,0,Math.PI*2),t.fillStyle="#3f462e34",t.fill()}_([N.group,S.root,W.group,P.ghost,P.night.group],w,N.group,M),P.night.paper(t,w,u,f,M)}function y(v,w){w.updateMatrixWorld(!0),i.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),t.clearRect(0,0,u,f),_([w],v)}function _(v,w,S,T){let P=w.isPerspectiveCamera,M=[];for(let b of v)b.traverseVisible(D=>{if(!S&&D.isLineSegments&&D.material.isLineDashedMaterial){let N=D.geometry.attributes.position;r.multiplyMatrices(i,D.matrixWorld);for(let W=0;W+1<N.count;W+=2){let Z=[W,W+1].map(k=>(e.fromBufferAttribute(N,k).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]));M.push([Z,(Z[0][2]+Z[1][2])/2,D.material.color.getStyle(),D.material.opacity])}return}if(D.isSprite){let N=D.getWorldPosition(new L),W=x(N.x,N.y,N.z);if(W[2]<-1||W[2]>1)return;let Z=new L().setFromMatrixColumn(w.matrixWorld,0),k=N.clone().addScaledVector(Z,D.scale.x*.5),U=Math.abs(x(k.x,k.y,k.z)[0]-W[0]);U>.1&&M.push([null,W[2],D.material.color.getStyle(),D.material.opacity,W,U]);return}if(!D.isMesh||D.userData.fineTrackDetails||D.material.map&&!D.material.vertexColors)return;let F=D.getWorldPosition(e);if(b===S&&Math.hypot(F.x-T.x,F.z-T.z)>(P?45:23))return;let $=g(D.geometry),E=D.isInstancedMesh?D.count:1;for(let N=0;N<E;N++){D.isInstancedMesh?(D.getMatrixAt(N,o),s.multiplyMatrices(D.matrixWorld,o)):s.copy(D.matrixWorld),r.multiplyMatrices(i,s),l.getNormalMatrix(s);for(let W of $){let Z=W.pts.map(U=>(e.copy(U).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]));if(P&&Z.some(U=>U[2]<=-1||U[2]>1)||Z.every(U=>U[0]<0)||Z.every(U=>U[0]>u)||Z.every(U=>U[1]<0)||Z.every(U=>U[1]>f))continue;let k=(Z[1][0]-Z[0][0])*(Z[2][1]-Z[0][1])-(Z[1][1]-Z[0][1])*(Z[2][0]-Z[0][0])>=0;k&&D.material.side!==le||(a.copy(W.normal).applyNormalMatrix(l),k&&a.negate(),c.copy(W.col||D.material.color).multiplyScalar(.72+.62*Math.max(0,a.dot(h))),M.push([Z,(Z[0][2]+Z[1][2]+Z[2][2])/3,c.getStyle(),D.material.opacity]))}}});M.sort((b,D)=>D[1]-b[1]);for(let[b,,D,F,$,E]of M){if(t.globalAlpha=F,!b){let N=t.createRadialGradient($[0],$[1],0,$[0],$[1],E);N.addColorStop(0,D),N.addColorStop(1,"transparent"),t.fillStyle=N,t.fillRect($[0]-E,$[1]-E,2*E,2*E);continue}if(b.length===2){t.strokeStyle=D,t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(...b[0].slice(0,2)),t.lineTo(...b[1].slice(0,2)),t.stroke(),t.setLineDash([]);continue}t.fillStyle=t.strokeStyle=D,t.lineWidth=.43,t.beginPath(),t.moveTo(b[0][0],b[0][1]),t.lineTo(b[1][0],b[1][1]),t.lineTo(b[2][0],b[2][1]),t.closePath(),t.fill(),t.stroke()}t.globalAlpha=1}return{isPaper:!0,domElement:n,draw:m,drawModel:y,setSize(v,w){u=v,f=w,n.width=u,n.height=f}}}var ut=n=>document.getElementById(n),rn=ut("stage"),Rh=ut("map"),Cv=ut("profile"),ye=new qi,Hd=new ci(-6,6,5,-5,.1,115),pn=new je(67,1,.045,180),Le=Hd,Mo=0,fi=null,Ph=!0,zd=ut("loading-view");function Wd(){!Mo&&!document.hidden&&(Mo=requestAnimationFrame(Yv))}function Pe(){Ph=!0,Wd()}var Fe;try{Fe=new Zr({alpha:!0,antialias:!0,powerPreference:"high-performance"}),Fe.setPixelRatio(Math.min(devicePixelRatio||1,2)),Fe.shadowMap.enabled=!0,Fe.shadowMap.type=Zl,Fe.setClearColor(15657694,0)}catch{Fe=Nd()}rn.appendChild(Fe.domElement);ye.fog=new Ra(15657694,25.5,44);var Xd=new Zi(16776432,9672331,1.8);ye.add(Xd);var ti=new Ri(16775919,2);ti.castShadow=!0;ti.shadow.mapSize.set(1536,1536);Object.assign(ti.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:48});ti.shadow.normalBias=.025;ti.shadow.bias=-22e-5;ye.add(ti,ti.target);var pc=vd(),mc=new Map,Ii="atlas",se=vr(!!Fe.isPaper),Tr=new Map([["atlas",se]]);ye.add(se.root);var Es=Ld();Es.visible=!1;ye.add(Es);var Je,Uh,Gn=3,An=0,Cn=Dd(ye,se,(n,t,e)=>{ut("shot-count").textContent="\u53D1\u5C04 "+t+" \xB7 \u4E2D\u9776 "+e,ut("shot-notice").textContent=n});function qd(){Je&&Cn.fire(Je,_e)&&Pe()}function $i(n,t){Pe(),An=Math.round(n>=-180&&n<=180?n:((n+180)%360+360)%360-180),Gn=ue.clamp(Math.round(t),-12,30),ut("angle").value=Gn,ut("traverse").value=An,ut("angle-out").textContent=(Gn>0?"+":"")+Gn+"\xB0",ut("traverse-out").textContent=(An>0?"+":"")+An+"\xB0",ut("visor-angle").textContent=ut("angle-out").textContent,se.boom.rotation.z=ue.degToRad(Gn),se.turret.rotation.y=-ue.degToRad(An),se.root.updateMatrixWorld(!0)}var _e,vn="ridge",ei="auto",mi=matchMedia("(prefers-reduced-motion: reduce)").matches,rt={x:-8,z:1.6,a:-.09,speed:0,turn:0,pitch:0,roll:0},Yd=0,Zd=0,Ee,_n=[],Ji=1,Fd=0,hc=-1,Rv=[{x:21,z:-4},{x:20,z:-23},{x:-8,z:-22},{x:-23,z:2},{x:-9,z:24},{x:23,z:17}],Rs=new wt;ye.add(Rs);var bs,gc=new wt,Jd=new Rt(new nn(.025,.032,1.47,7),new Re({color:5331007}));Jd.position.y=.72;gc.add(Jd);var wo=new us;wo.moveTo(0,0);wo.lineTo(.7,-.17);wo.lineTo(0,-.37);wo.closePath();var $d=new Rt(new dr(wo),new ge({color:12934444,side:le}));$d.position.y=1.45;gc.add($d);Rs.add(gc);var Pv=new mr({color:12345388,dashSize:.34,gapSize:.22,transparent:!0,opacity:.83}),Dh=new wt;ye.add(Dh);var ws=[[],[]],wr,Iv=new zn({color:6645574,transparent:!0,opacity:.35}),Ih=ws.map(()=>{let n=new ur(new ee,Iv);return Dh.add(n),n}),ie={az:-1.05,el:.46,zoom:1,view:"iso"},Ts=ut("driving-screen"),xc=rn.closest(".drawing"),Lv=xc.parentNode,Uv=xc.nextElementSibling,yo=null,$e=new Set,Rn=new Map,di={w:1,h:1,span:8},uc=0,bo=!1,xo={t:0,x:0,y:0},Od=0,As=0,Qn=ue.clamp,Eh=n=>Math.atan2(Math.sin(n),Math.cos(n)),Is=(n,t,e)=>document.querySelectorAll(n).forEach(i=>i.setAttribute("aria-pressed",String(i.dataset[t]===e))),fc=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,Bd={iso:[-1.05,.46,"ISO / 01"],side:[-Math.PI/2,.12,"SIDE / 02"],top:[-Math.PI/2,1.56,"PLAN / 03"]};function So(n){Pe();let t=n==="seat";ie.view=n,Le=t?pn:Hd,Es.visible=t,document.querySelector(".drawing").classList.toggle("in-seat",t),ut("cockpit").hidden=!t,Er(),t||([ie.az,ie.el]=Bd[n]),Is("[data-view]","view",n),ut("view-code").textContent=t?"CAB / 04":Bd[n][2],ut("view-hint").textContent=t?fc?"\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u70B9\u6309\u94AE\u5F00\u70AE":"\u62D6\u52A8\u65CB\u8F6C\u70AE\u5854\u548C\u8C03\u6574\u4FEF\u4EF0 \xB7 F \u5F00\u70AE":fc?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9",ye.fog.near=t?26:25.5,ye.fog.far=t?85:44}function Er(){let n=Ts.open;document.querySelector(".touchpad").hidden=!(fc&&(ei==="manual"||n)),ut("quick-fire").hidden=!(ie.view==="seat"||n),ut("drive-strip").hidden=!n,ut("screen-drive").textContent=ei==="auto"?"\u5207\u5230\u624B\u52A8":"\u6062\u590D\u5DE1\u822A",ut("screen-pause").textContent=mi?"\u7EE7\u7EED":"\u6682\u505C"}function Kd(){let n=Ts.open,t=ut("expand-drive");t.setAttribute("aria-expanded",String(n)),t.querySelector("span").textContent=n?"\u8FD4\u56DE\u56FE\u7EB8":"\u653E\u5927\u9A7E\u9A76",t.querySelector("use").setAttribute("href",n?"#icon-contract":"#icon-expand"),document.documentElement.classList.toggle("drive-expanded",n),Er(),Eo()}ut("expand-drive").onclick=()=>{if(Ts.open){Ts.close();return}yo={left:window.scrollX,top:window.scrollY},Ts.append(xc),Ts.showModal(),Kd(),rn.focus({preventScroll:!0})};Ts.addEventListener("close",()=>{Lv.insertBefore(xc,Uv),$e.clear(),Rn.clear(),Kd(),ut("expand-drive").focus({preventScroll:!0}),yo&&window.scrollTo(yo.left,yo.top),yo=null});ut("screen-drive").onclick=()=>Nh(ei==="auto"?"manual":"auto");ut("screen-pause").onclick=()=>Hn(!mi);function Nh(n){Pe(),ei=n,$e.clear(),Is("[data-drive]","drive",n),Er(),n==="auto"&&Ee&&Cs(Ee,!1)}function Hn(n){Pe(),mi=n,ut("pause").querySelector("use").setAttribute("href",n?"#icon-play":"#icon-pause"),ut("pause").querySelector("span").textContent=n?"\u7EE7\u7EED":"\u6682\u505C",ut("pause").setAttribute("aria-pressed",String(n)),Er()}function Cs(n,t=!0){Pe();let e={x:Qn(n.x,-sn,sn),z:Qn(n.z,-sn,sn)};t&&Fd++,_n=Mh(Uh,rt,e),Ee=_n.at(-1),Ji=Math.min(1,_n.length-1);let i=[];for(let s=1;s<_n.length;s++){let r=_n[s-1],o=_n[s],a=Math.max(1,Math.ceil(Math.hypot(r.x-o.x,r.z-o.z)/.33));for(let l=0;l<=a;l++){let h=l/a,c=ue.lerp(r.x,o.x,h),u=ue.lerp(r.z,o.z,h);i.push(new L(c,_e.he(c,u)+.055,u))}}bs&&(Rs.remove(bs),bs.geometry.dispose()),i.length>1?(bs=new ur(new ee().setFromPoints(i),Pv),bs.computeLineDistances(),Rs.add(bs)):bs=null,gc.position.set(Ee.x,_e.he(Ee.x,Ee.z),Ee.z),ut("wp").textContent="WP-"+String(Fd).padStart(2,"0"),As=-1}var Dv=[{x:25,z:0},{x:32,z:16},{x:0,z:16},{x:0,z:-16},{x:-24,z:-16},{x:-16,z:12}];function Ps(){if(mn.active||yn.active){Cs(mn.goal||yn.goal);return}if(Oe.running){Cs(Oe.goal());return}let n=vn==="city"?Dv:Rv;hc=(hc+1)%n.length,Cs(n[hc])}var kd;function jd(n){ei="auto",$e.clear(),Is("[data-drive]","drive",ei),Er(),Cs(n),Hn(!1);let t=ut("nav-notice");clearTimeout(kd),t.hidden=Math.hypot(n.x-Ee.x,n.z-Ee.z)<.02,t.hidden||(kd=setTimeout(()=>{t.hidden=!0},3200))}function To(n){n!==vn&&(Oe.leave(),yn.leave(),mn.stop(),pc.reset()),_e&&(Cn.clear(),ye.remove(Je.group),Je.dispose(),ye.remove(_e.group),_e.dispose());let t=vn;vn=n,_e=yh(n),ye.add(_e.group),Je=Th(_e,n),ye.add(Je.group),Uh=vh(_e,Je.obstacles),Is("[data-terrain]","terrain",n),_e.setContours(ut("layer-contour").checked),ws.forEach(e=>e.length=0),wr=null,Ih.forEach(e=>{e.geometry.dispose(),e.geometry=new ee}),Je.obstacles.some(e=>go(e,rt.x,rt.z)<2.8)&&(rt.x=-8,rt.z=1.6,rt.a=-.09,rt.speed=rt.turn=0),t==="city"||n==="city"?(hc=-1,Ps()):Ee?Cs(Ee,!1):Ps(),As=-1,ut("shot-notice").textContent="\u5DF2\u5C31\u7EEA",Pe()}function zh(n,t){return{x:rt.x+Math.cos(rt.a)*n-Math.sin(rt.a)*t,z:rt.z+Math.sin(rt.a)*n+Math.cos(rt.a)*t}}function Nv(n,t){let e=zh(n,t);return _e.he(e.x,e.z)}function zv(n){if(!n)return;let t=0,e=0;if(ei==="auto"){let r=Math.hypot(Ee.x-rt.x,Ee.z-rt.z);for(r<.76&&!Oe.running&&!mn.active&&!yn.active&&Ps();Ji<_n.length-1&&Math.hypot(_n[Ji].x-rt.x,_n[Ji].z-rt.z)<1.12;)Ji++;let o=_n[Ji]||Ee,a=Eh(Math.atan2(o.z-rt.z,o.x-rt.x)-rt.a);if(e=Qn(a*2.35,-1.12,1.12),t=1.42*Math.max(0,Math.cos(a))*(1-Math.min(.35,Math.abs(rt.pitch)*.7)),Math.abs(a)>1.2&&(t=0),(Oe.running||yn.active)&&(t=Math.min(t,Math.max(0,r-.35)*1.5),r<.55&&(e=0)),yn.active&&r<.75){let l=yn.goal;t=0,e=Qn(Eh(Math.atan2(l.sz-rt.z,l.sx-rt.x)-rt.a)*2.6,-1,1)}}else t=(Number($e.has("w"))-Number($e.has("s")))*2.3,e=(Number($e.has("d"))-Number($e.has("a")))*1.12;rt.speed=ue.damp(rt.speed,t,5,n),rt.turn=ue.damp(rt.turn,e,7,n),Math.abs(rt.speed)<.003&&(rt.speed=0),rt.a=Eh(rt.a+rt.turn*n);let i=rt.x,s=rt.z;rt.x=Qn(rt.x+rt.speed*Math.cos(rt.a)*n,-sn,sn),rt.z=Qn(rt.z+rt.speed*Math.sin(rt.a)*n,-sn,sn),Je.obstacles.some(r=>go(r,rt.x,rt.z)<(r.hx?1.72:.68)&&go(r,rt.x,rt.z)<go(r,i,s))&&(rt.x=i,rt.z=s,rt.speed=0),Yd+=Math.hypot(rt.x-i,rt.z-s),(Math.abs(rt.x)===sn||Math.abs(rt.z)===sn)&&Math.hypot(rt.x-i,rt.z-s)<1e-4&&(rt.speed=0),Zd+=n}function Fh(n){let t=xh(se,rt,_e.he),{base:e,pitch:i,roll:s}=t;rt.pitch=i,rt.roll=s,se.root.position.set(rt.x,e+.015,rt.z),se.root.rotation.set(s,-rt.a,i,"YZX"),se.turret.rotation.y=-ue.degToRad(An),se.boom.rotation.z=ue.degToRad(Gn),se.tracks.forEach((o,a)=>o.update(n,rt.speed-o.side*rt.turn*o.offset,t.offsets[a]));let r;if(vn==="city"&&n&&(r=pc.sample(n,se,Ii,ut("model-title").textContent,rt,t),r&&(mc.set(Ii,r),ut("recent-motion").hidden=Oe.running)),Oe.update(n,rt,r),yn.update(n,rt),mn.tick(n,rt),se.root.updateMatrixWorld(!0),!wr||Math.hypot(rt.x-wr.x,rt.z-wr.z)>.25){wr={x:rt.x,z:rt.z};for(let o=0;o<2;o++){let a=se.tracks[o],l=zh(-2.3*a.group.scale.x,a.side*a.offset);ws[o].push(new L(l.x,_e.he(l.x,l.z)+.024,l.z)),ws[o].length>160&&ws[o].shift(),Ih[o].geometry.dispose(),Ih[o].geometry=new ee().setFromPoints(ws[o])}}ti.position.set(rt.x-5,e+12,rt.z-7),ti.target.position.set(rt.x,e,rt.z),ti.target.updateMatrixWorld()}var Ss=new Ai,Ah=new L,Vd=new L;function Fv(){if(vn!=="city")return;Ah.copy(se.root.position),Ah.y+=1.15,Ss.origin.copy(Le.position),Ss.direction.subVectors(Ah,Ss.origin);let n=Ss.direction.length();Ss.direction.normalize();for(let t of Je.buildings){let e=t.object.children[0].material,i=Le!==pn&&Ss.intersectBox(t.bounds,Vd)&&Vd.distanceTo(Ss.origin)<n;!!i!==e.transparent&&(e.transparent=!!i,e.depthWrite=!i,e.opacity=i?.19:1,e.needsUpdate=!0)}}function Eo(){if(_c.active||Ao.active)return;let n=rn.clientWidth,t=rn.clientHeight;n<1||t<1||(di.w=n,di.h=t,Fe.setSize(n,t,!1),Pe())}new ResizeObserver(Eo).observe(rn);function Oh(){if(Le===pn){let u=se.turret.localToWorld(se.eye.clone()),f=new L(1,0,0).transformDirection(se.boom.matrixWorld);pn.position.copy(u).addScaledVector(f,-Cn.recoil*.07),pn.up.set(0,1,0);let d=pn.position.clone().addScaledVector(f,25);d.y-=.9,pn.lookAt(d),pn.fov=67/Math.sqrt(ie.zoom),pn.aspect=di.w/di.h,pn.updateProjectionMatrix(),pn.updateMatrixWorld();let p=se.mouth.getWorldPosition(new L).addScaledVector(f,20).project(pn),x=document.querySelector(".visor-center");x.style.left=50+p.x*50+"%",x.style.top=50-p.y*50+"%",ut("visor-heading").textContent=String(Math.round((90+rt.a*180/Math.PI+An+360)%360)%360).padStart(3,"0")+"\xB0";return}let{w:n,h:t}=di,e=Math.max(7.15,12.4/(n/t))/ie.zoom;di.span=e,Le.left=-e*n/t/2,Le.right=-Le.left,Le.top=e/2,Le.bottom=-e/2;let i=ie.az+rt.a,s=zh(.47,0),r=se.root.position.y+(n<550?1.32:1.35),o=24;Le.position.set(s.x+Math.cos(i)*Math.cos(ie.el)*o,r+Math.sin(ie.el)*o,s.z+Math.sin(i)*Math.cos(ie.el)*o),Le.lookAt(s.x,r,s.z),Le.updateProjectionMatrix(),Le.updateMatrixWorld();let a=new L(0,0,-1).applyQuaternion(Le.quaternion.clone().invert()),l=Math.atan2(a.x,a.y)*180/Math.PI;ut("needle").setAttribute("transform","rotate("+l+" 24 24)");let h=n<550?32:61,c=h*e/t>=2?2:h*e/t>=1?1:.5;ut("scale-ruler").style.width=c*t/e+"px",ut("scale-text").textContent=c+" m"}var _c=Cd(Fe,rn,()=>{fi=null,$e.clear(),Eo(),Pe()});function Ki(n="cut",t,e){$e.clear(),Rn.clear(),fi=null,ut("layer-panel").hidden=!0,ut("layers").setAttribute("aria-expanded","false");let i=e||mc.get(Ii)||(Oe.record?.id===Ii?Oe.record:null),s=e?.id||Ii;Tr.has(s)||Tr.set(s,vr(!!Fe.isPaper,s)),_c.open(Tr.get(s),s,e?.name||ut("model-title").textContent,n,t,i)}function Lh(n,t){Fe.isPaper?Fe.draw(ye,n,se,_e,{p:rt,route:_n,cursor:Ji,target:Ee,showRoute:Rs.visible,showContours:ut("layer-contour").checked,field:Je,effects:Cn,night:yn,ghost:mn.ghostRoot,force:t}):Fe.render(ye,n)}function Ov(n){let i=-Math.PI/2+Math.max(0,n)*Math.PI*2/3,s=n<0,r=new je(s?66:ue.radToDeg(2*Math.atan(Math.tan(Math.PI/3)*360/600)),600/360,.06,160);r.position.set(rt.x,_e.he(rt.x,rt.z)+2.38,rt.z),s?r.lookAt(-8,4.9,-7.3):r.lookAt(rt.x+Math.cos(i)*22,2.1,rt.z+Math.sin(i)*22),r.updateMatrixWorld();let o=document.createElement("canvas");o.width=600,o.height=360;let a=o.getContext("2d"),l=[se.root,Rs,Dh,Cn.group],h=l.map(p=>p.visible),c=Es.visible,u=Je.buildings.map(p=>p.object.children[0].material),f=u.filter(p=>p.transparent),d=[ye.fog.near,ye.fog.far];try{return l.forEach(p=>p.visible=!1),Es.visible=!0,f.forEach(p=>{p.transparent=!1,p.opacity=1,p.depthWrite=!0,p.needsUpdate=!0}),ye.fog.near=28,ye.fog.far=85,Fe.setSize(600,360,!1),Lh(r,!0),a.fillStyle="#cfdcd3",a.fillRect(0,0,600,360),a.drawImage(Fe.domElement,0,0,600,360),o.toDataURL("image/jpeg",.84)}finally{l.forEach((p,x)=>p.visible=h[x]),Es.visible=c,f.forEach(p=>{p.transparent=!0,p.opacity=.19,p.depthWrite=!1,p.needsUpdate=!0}),[ye.fog.near,ye.fog.far]=d,Fe.setSize(di.w,di.h,!1),Lh(Le,!0),Pe()}}function Bh(n,t){t&&(ei=t,$e.clear()),Is("[data-drive]","drive",ei),Er(),Cs(n),Hn(!1)}function kh(n){pc.reset(),Object.assign(rt,n,{speed:0,turn:0}),wr=null,ws.forEach(t=>t.length=0),Cn.clear(),Fh(0),Oh(),Pe()}function Bv(){fi=null,$e.clear(),Eo(),Pe()}var Qd=ld(!!Fe.isPaper),Ao=hd(Fe,Qd,Bv),_o=null,yn=fd(ye,ti,Xd,()=>({field:Je,land:_e,horizon:Es}),{enterView:()=>{_o||(_o={...ie,yaw:An,tilt:Gn}),ie.zoom=1,So("seat"),$i(0,3)},exitView:()=>{if(!_o)return;let n=_o;_o=null,ie.zoom=n.zoom,So(n.view==="orbit"?"iso":n.view),n.view==="orbit"&&(Object.assign(ie,{view:n.view,az:n.az,el:n.el}),Is("[data-view]","view","orbit"),ut("view-code").textContent="ORBIT / 3D"),$i(n.yaw,n.tilt)},prepare:()=>{Oe.leave(),mn.stop(),vn!=="city"&&To("city")},navigate:Bh,place:kh,invalidate:Pe,park:()=>Hn(!0),free:()=>{Ps(),Hn(!1)}}),Ch=new Map;function kv(n){if(Ch.has(n))return Ch.get(n);let t=n===vn&&_e,e=t?_e:yh(n),i=t?Je:Th(e,n),s=t?Uh:vh(e,i.obstacles),r={cells:s.cells,obstacles:s.obstacles.map(({x:a,z:l,hx:h,hz:c,r:u})=>({x:a,z:l,hx:h,hz:c,r:u}))},o={chart:e.charts.chart,span:e.span,start:{x:-8,z:0},buildings:i.buildings.map(({x:a,z:l,r:h,hx:c,hz:u})=>({x:a,z:l,r:h,hx:c,hz:u})),snap:(a,l)=>Mh(r,a,l).at(-1)};return Ch.set(n,o),t||(i.dispose(),e.dispose()),o}var mn=dd(ye,Qd,{prepare:n=>{Oe.leave(),yn.leave(),n!==vn&&To(n)},place:kh,navigate:Bh,park:()=>Hn(!0),invalidate:Pe,preview:kv,model:()=>Ii,terrain:()=>vn,height:(n,t)=>_e.he(n,t)}),Oe=_d({navigate:Bh,place:n=>{yn.leave(),mn.stop(),vn!=="city"&&To("city"),kh(n)},park:()=>Hn(!0),freeDrive:()=>{Ps(),Hn(!1)},modelName:()=>ut("model-title").textContent,driveMode:()=>ei,inCity:()=>vn==="city",photograph:Ov,replay:n=>Ki("motion",null,n),onDialog:()=>{$e.clear(),Rn.clear(),fi=null,Pe()}});ut("recent-motion").onclick=()=>{let n=mc.get(Ii);n&&Ki("motion",null,n)};var Vh=ac(ut("annotations"),n=>Ki("outside",n));Vh.set(fo(se,Ii));var Gh=rd(n=>{Tr.has(n)||Tr.set(n,vr(!!Fe.isPaper,n)),pc.reset(),ye.remove(se.root),se=Tr.get(n),Ii=n,ut("recent-motion").hidden=!mc.has(n)||Oe.running,Cn.useMachine(se),ye.add(se.root),Vh.set(fo(se,n)),$i(An,Gn),Fh(0),Oh(),ut("shot-notice").textContent="\u5DF2\u5C31\u7EEA"},Pe,n=>Ao.open(n),()=>mn.active);Gh.addEventListener("close",()=>$e.clear());function Vv(){let n=ut("layer-parts").checked&&Le!==pn;ut("annotations").hidden=!n,n&&Vh.draw(Le,di.w,di.h,!1)}ut("open-section").onclick=()=>Ki();ut("layer-explode").onclick=()=>Ki("exploded");function Hh(n){let t=Math.max(1,n.clientWidth),e=Math.max(1,n.clientHeight),i=Math.min(devicePixelRatio||1,2);(n.width!==Math.round(t*i)||n.height!==Math.round(e*i))&&(n.width=Math.round(t*i),n.height=Math.round(e*i));let s=n.getContext("2d");return s.setTransform(i,0,0,i,0,0),{ctx:s,w:t,h:e}}var vo={};function Gv(){let{ctx:n,w:t,h:e}=Hh(Rh),i=Math.max(.17,(Math.abs(rt.x-Ee.x)+14)/t,(Math.abs(rt.z-Ee.z)+14)/e),s=t*i,r=e*i,o=(rt.x+Ee.x)/2,a=(rt.z+Ee.z)/2;vo={ww:s,hh:r,cx:o,cz:a},n.imageSmoothingQuality="high",n.fillStyle="#dedfcf",n.fillRect(0,0,t,e);let l=ut("layer-contour").checked?_e.charts.chart:_e.charts.plain,h=_e.span/i;n.drawImage(l,(t-h)/2-o/i,(e-h)/2-a/i,h,h);let c=f=>t*.5+(f-o)/i,u=f=>e*.5+(f-a)/i;for(let f of Je.buildings){let d=f.hx?f.hx/i:3,p=f.hz?f.hz/i:2.5;n.fillStyle=f.hx?"#899388":"#65715e",n.fillRect(c(f.x)-d,u(f.z)-p,2*d,2*p)}for(let f of Je.targets)n.beginPath(),n.arc(c(f.x),u(f.z),2.6,0,Math.PI*2),n.strokeStyle=f.down?"#91947f":"#a7512f",n.lineWidth=1.1,n.stroke();if(Oe.running){gh(n,c,u,Oe.step),n.beginPath();for(let[f,d]of Oe.trace.entries())f?n.lineTo(c(d[0]),u(d[1])):n.moveTo(c(d[0]),u(d[1]));n.strokeStyle="#497b71",n.lineWidth=2,n.stroke();for(let[f,d]of Oe.stops.entries()){let p=c(d.mapX??d.x),x=u(d.z);n.fillStyle=f<Oe.step?"#54806a":"#a86139",n.beginPath(),n.arc(p,x,5.5,0,Math.PI*2),n.fill(),n.fillStyle="#fff7dc",n.textAlign="center",n.font="8px monospace",n.fillText(String(f+1),p,x+2.5),n.textAlign="start"}}if(mn.ghost){let f=mn.ghost;n.beginPath(),n.arc(c(f.x),u(f.z),6,0,Math.PI*2),n.strokeStyle="#168d85",n.lineWidth=2.4,n.stroke()}if(ut("layer-route").checked){n.beginPath(),n.moveTo(c(rt.x),u(rt.z));for(let f=Ji;f<_n.length;f++)n.lineTo(c(_n[f].x),u(_n[f].z));n.setLineDash([3,2]),n.lineWidth=1.5,n.strokeStyle="#b55628",n.stroke(),n.setLineDash([]),n.save(),n.translate(c(Ee.x),u(Ee.z)),n.rotate(Math.PI/4),n.fillStyle="#c46330",n.fillRect(-3,-3,6,6),n.restore()}n.save(),n.translate(c(rt.x),u(rt.z)),n.rotate(rt.a),n.fillStyle="#324d3b",n.strokeStyle="#f9f6e9",n.lineWidth=1.4,n.beginPath(),n.moveTo(7,0),n.lineTo(-4,4),n.lineTo(-2,0),n.lineTo(-4,-4),n.closePath(),n.fill(),n.stroke(),n.restore(),document.querySelector(".map-scale").style.width=10/i+"px"}function Hv(){let n=ut("eject-watch");if(n.hidden=Cn.age>1.58,n.hidden)return;let{ctx:t,w:e,h:i}=Hh(ut("eject-drawing")),s=e/3.3;t.fillStyle="#ece9da",t.fillRect(0,0,e,i),t.strokeStyle="#d2d3c2",t.lineWidth=.7,t.beginPath();for(let a=0;a<e;a+=e/8)t.moveTo(a,0),t.lineTo(a,i);for(let a=0;a<i;a+=i/4)t.moveTo(0,a),t.lineTo(e,a);t.stroke();let r=e*.14,o=i*.63;if(t.fillStyle="#81896d",t.beginPath(),t.moveTo(0,i*.2),t.lineTo(r+7,i*.35),t.lineTo(r+7,i*.78),t.lineTo(0,i),t.fill(),t.fillStyle="#343f38",t.fillRect(r-5,o-5,12,10),t.save(),t.translate(r-4,o-6),t.rotate(-se.portLid.rotation.x),t.fillStyle="#8b9582",t.fillRect(0,0,12,3),t.restore(),Cn.lastCase){let a=se.turret.worldToLocal(Cn.lastCase.getWorldPosition(new L)).sub(se.ejection.position),l=r-a.z*s,h=o-a.y*s;t.save(),t.translate(l,h),t.rotate(Cn.lastCase.rotation.z+.3);let c=t.createLinearGradient(-3,0,4,0);c.addColorStop(0,"#7a5534"),c.addColorStop(.38,"#dcbb77"),c.addColorStop(.7,"#c79c55"),c.addColorStop(1,"#946d3d"),t.fillStyle=c,t.fillRect(-3.2,-5.8,6.4,11.6),t.fillRect(-3.8,4.4,7.6,2),t.fillStyle="#67533a",t.beginPath(),t.ellipse(0,-5.8,3.2,1.1,0,0,Math.PI*2),t.fill(),t.restore()}}function Wv(){let{ctx:n,w:t,h:e}=Hh(Cv);n.clearRect(0,0,t,e),n.strokeStyle="#c7cab8",n.lineWidth=.7,n.beginPath();for(let s=0;s<=5;s++)n.moveTo(s*t/5,0),n.lineTo(s*t/5,e);for(let s=1;s<=3;s++)n.moveTo(0,s*e/4),n.lineTo(t,s*e/4);n.stroke();let i=Array.from({length:73},(s,r)=>e*(.52-Nv(r/72*20,0)/5.2*.88));n.beginPath(),i.forEach((s,r)=>r?n.lineTo(t*r/72,s):n.moveTo(0,s)),n.strokeStyle="#8a5e36",n.lineWidth=1.5,n.stroke(),n.lineTo(t,e),n.lineTo(0,e),n.closePath(),n.fillStyle="#a4935c35",n.fill(),n.beginPath(),n.arc(2,i[0],2.7,0,Math.PI*2),n.fillStyle="#b45529",n.fill()}function Xv(){let n=180/Math.PI,t=Math.floor(Zd);ut("speed").textContent=(Math.abs(mi?0:rt.speed)*3.6).toFixed(1),ut("live-speed").textContent=ut("speed").textContent+" km/h",ut("odo").textContent=Yd.toFixed(1),ut("heading").textContent=String(Math.round((90+rt.a*n+360)%360)%360).padStart(3,"0"),ut("clock").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"),ut("pitch").textContent=(rt.pitch*n).toFixed(1),ut("distance").textContent=Math.hypot(Ee.x-rt.x,Ee.z-rt.z).toFixed(1)+" m",Wv()}document.querySelectorAll("[data-view]").forEach(n=>n.onclick=()=>So(n.dataset.view));document.querySelectorAll("[data-drive]").forEach(n=>n.onclick=()=>Nh(n.dataset.drive));document.querySelectorAll("[data-terrain]").forEach(n=>n.onclick=()=>{n.dataset.terrain!==vn&&To(n.dataset.terrain)});ut("recenter").onclick=()=>{ie.zoom=1,So("iso")};ut("pause").onclick=()=>Hn(!mi);ut("next").onclick=Ps;ut("layers").onclick=()=>{let n=ut("layer-panel");n.hidden=!n.hidden,ut("layers").setAttribute("aria-expanded",String(!n.hidden))};document.addEventListener("pointerdown",n=>{n.target.closest(".viewbar")||(ut("layer-panel").hidden=!0,ut("layers").setAttribute("aria-expanded","false"))});ut("layer-panel").addEventListener("change",Pe);ut("layer-route").onchange=n=>{Rs.visible=n.target.checked,As=-1};ut("layer-contour").onchange=n=>{_e.setContours(n.target.checked),As=-1};ut("angle").oninput=n=>$i(An,+n.target.value);ut("traverse").oninput=n=>$i(+n.target.value,Gn);ut("fire").onclick=ut("quick-fire").onclick=qd;var pi=ut("guide");pi.addEventListener("close",Pe);ut("help").onclick=()=>pi.showModal();ut("close-guide").onclick=()=>pi.close();pi.onclick=n=>{if(n.target===pi){let t=pi.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&pi.close()}};Rh.onclick=n=>{let t=Rh.getBoundingClientRect(),e={x:vo.cx+((n.clientX-t.left)/t.width-.5)*vo.ww,z:vo.cz+((n.clientY-t.top)/t.height-.5)*vo.hh};jd(e)};var Gd=new Ya;function qv(n,t){let e=rn.getBoundingClientRect();Gd.setFromCamera(new gt((n-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),Le);let i=Gd.intersectObject(_e.ground,!1)[0];i&&jd(i.point)}function tp(){let[n,t]=Rn.values();return n&&t?Math.hypot(n.x-t.x,n.y-t.y):0}rn.onpointerdown=n=>{n.button===0&&(rn.focus({preventScroll:!0}),Rn.size||(bo=!1,ie.dragYaw=An,ie.dragPitch=Gn),Rn.set(n.pointerId,{x:n.clientX,y:n.clientY,sx:n.clientX,sy:n.clientY}),rn.setPointerCapture(n.pointerId),Rn.size===2&&(uc=tp(),bo=!0))};rn.onpointermove=n=>{let t=Rn.get(n.pointerId);if(!t)return;let e=n.clientX-t.x,i=n.clientY-t.y;if(t.x=n.clientX,t.y=n.clientY,Rn.size===2){Pe();let s=tp();uc>0&&(ie.zoom=Qn(ie.zoom*s/uc,.55,1.85)),uc=s;return}if(Math.hypot(t.x-t.sx,t.y-t.sy)>3&&(bo=!0),!!bo){if(Le===pn){ie.dragYaw=(ie.dragYaw??An)+e*.34,ie.dragPitch=(ie.dragPitch??Gn)-i*.2,ie.dragPitch=Qn(ie.dragPitch,-12,30),$i(ie.dragYaw,ie.dragPitch);return}Pe(),ie.az+=e*.009,ie.el=Qn(ie.el+i*.007,.1,1.56),ie.view="orbit",Is("[data-view]","view","orbit"),ut("view-code").textContent="ORBIT / 3D"}};rn.onpointerup=n=>{if(Rn.has(n.pointerId)&&(Rn.delete(n.pointerId),!bo)){let t=performance.now();Le!==pn&&t-xo.t<340&&Math.hypot(n.clientX-xo.x,n.clientY-xo.y)<18?(qv(n.clientX,n.clientY),xo.t=0):xo={t,x:n.clientX,y:n.clientY}}};rn.onpointercancel=n=>Rn.delete(n.pointerId);rn.addEventListener("wheel",n=>{Pe(),n.preventDefault(),ie.zoom=Qn(ie.zoom*Math.exp(-n.deltaY*.0014),.55,1.85)},{passive:!1});var dc={w:"w",s:"s",a:"a",d:"d",arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};function ep(n){ei!=="manual"&&Nh("manual"),mi&&Hn(!1),$e.add(n)}window.addEventListener("keydown",n=>{if(Oe.dialogOpen||yn.modal||mn.modal||Ao.active||_c.active||Gh.open||pi.open||n.metaKey||n.ctrlKey||n.altKey||n.target.matches("textarea,select")||n.target.matches("input")&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Home","End"].includes(n.key))return;let t=n.key.toLowerCase();if(t==="f"){n.preventDefault(),n.repeat||qd();return}if(["i","k","j","l"].includes(t)){n.preventDefault(),$i(An+(t==="l"?3:t==="j"?-3:0),Gn+(t==="i"?1:t==="k"?-1:0));return}if(dc[t]){n.preventDefault(),ep(dc[t]);return}if(!n.repeat)if(t===" "){if(n.target.closest("button"))return;n.preventDefault(),Hn(!mi)}else t==="e"?Ki("exploded"):t==="n"?Ps():t==="?"?pi.showModal():["1","2","3","4"].includes(t)&&So(["iso","side","top","seat"][Number(t)-1])});window.addEventListener("keyup",n=>{dc[n.key.toLowerCase()]&&$e.delete(dc[n.key.toLowerCase()])});window.addEventListener("blur",()=>$e.clear());document.querySelectorAll("[data-key]").forEach(n=>{n.onpointerdown=t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),ep(n.dataset.key)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=()=>$e.delete(n.dataset.key)});fc&&(ut("view-hint").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9");document.addEventListener("visibilitychange",()=>{fi=null,document.hidden?(cancelAnimationFrame(Mo),Mo=0,$e.clear(),Rn.clear()):Pe()});To(vn);Hn(mi);$i(0,3);Eo();function Yv(n){if(Mo=0,document.hidden||pi.open||Gh.open||Ao.active||yn.modal||mn.modal||_c.active||Oe.dialogOpen){fi=null;return}let t=fi===null?0:Qn((n-fi)/1e3,0,.08),e=Ph,i=mi?0:t;Ph=!1,fi=n,zv(i),Fh(i),Cn.update(t,Je,_e);let s=Je.update(t);Oh(),Fv();let r=!mi||Cn.active||s;Lh(Le,e||!r),zd.hidden||(zd.hidden=!0,rn.setAttribute("aria-busy","false"),ut("system-status").textContent="\u7CFB\u7EDF\u5728\u7EBF",requestAnimationFrame(np)),Vv(),Hv(),(e||n-Od>100)&&(Xv(),Od=n),(e||As<0||n-As>100)&&(Gv(),As=n),r?Wd():fi=null}function np(){let n=location.hash,t={"#compare":()=>Ao.open(),"#night":yn.open,"#course":()=>mn.open(),"#survey":Oe.showBook,"#suspension":()=>Ki("motion"),"#cutaway":()=>Ki()},e=n.startsWith("#course=")?()=>mn.open(n.slice(8)):t[n];if(e){for(let i of document.querySelectorAll("dialog[open]"))i.close();requestAnimationFrame(e)}}window.addEventListener("hashchange",np);})();
/*! For license information please see atlas.js.LEGAL.txt */
