(()=>{var Pd=0,yh=1,Id=2;var ef=1,Ll=2,di=3,Fi=0,fn=1,xe=2;var Li=0,Ui=1,$o=2,vh=3,Mh=4,Ld=5,$i=100,Ud=101,Dd=102,bh=103,Sh=104,Nd=200,Fd=201,Od=202,zd=203,Hc=204,Wc=205,Bd=206,kd=207,Vd=208,Gd=209,Hd=210,Wd=211,Xd=212,qd=213,Yd=214,Zd=0,Jd=1,$d=2,Ko=3,Kd=4,jd=5,Qd=6,tp=7,nf=0,ep=1,np=2,Di=0,ip=1,sp=2,rp=3,op=4,ap=5,cp=6;var sf=300,qs=301,Ys=302,Xc=303,qc=304,Na=306,Ur=1e3,zn=1001,Yc=1002,cn=1003,wh=1004;var ac=1005;var Tn=1006,lp=1007;var Dr=1008;var Ni=1009,hp=1010,up=1011,Ul=1012,rf=1013,Ri=1014,Pi=1015,Nr=1016,of=1017,af=1018,ji=1020,fp=1021,Bn=1023,dp=1024,pp=1025,Qi=1026,Zs=1027,mp=1028,cf=1029,gp=1030,lf=1031,hf=1033,cc=33776,lc=33777,hc=33778,uc=33779,Th=35840,Eh=35841,Ah=35842,Ch=35843,uf=36196,Rh=37492,Ph=37496,Ih=37808,Lh=37809,Uh=37810,Dh=37811,Nh=37812,Fh=37813,Oh=37814,zh=37815,Bh=37816,kh=37817,Vh=37818,Gh=37819,Hh=37820,Wh=37821,fc=36492,Xh=36494,qh=36495,xp=36283,Yh=36284,Zh=36285,Jh=36286;var jo=2300,Qo=2301,dc=2302,$h=2400,Kh=2401,jh=2402;var ff=3e3,ts=3001,_p=3200,yp=3201,df=0,vp=1,En="",ge="srgb",gi="srgb-linear",Dl="display-p3",Fa="display-p3-linear",ta="linear",fe="srgb",ea="rec709",na="p3";var ys=7680;var Qh=519,Mp=512,bp=513,Sp=514,pf=515,wp=516,Tp=517,Ep=518,Ap=519,Zc=35044;var tu="300 es",Jc=1035,mi=2e3,ia=2001,Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Hs=Math.PI/180,Fr=180/Math.PI;function Jn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Nl(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rp(i,t,e){return i!==t?(e-i)/(t-i):0}function Ar(i,t,e){return(1-e)*i+e*t}function Pp(i,t,e,n){return Ar(i,t,1-Math.exp(-e*n))}function Ip(i,t=1){return t-Math.abs(Nl(i,t*2)-t)}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Np(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(i){return i*Hs}function Bp(i){return i*Fr}function $c(i){return(i&i-1)===0&&i!==0}function kp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*h);break;case"YZY":i.set(c*f,a*l,c*u,a*h);break;case"ZXZ":i.set(c*u,c*f,a*l,a*h);break;case"XZX":i.set(a*l,c*p,c*d,a*h);break;case"YXY":i.set(c*d,a*l,c*p,a*h);break;case"ZYZ":i.set(c*p,c*d,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te={DEG2RAD:Hs,RAD2DEG:Fr,generateUUID:Jn,clamp:qe,euclideanModulo:Nl,mapLinear:Cp,inverseLerp:Rp,lerp:Ar,damp:Pp,pingpong:Ip,smoothstep:Lp,smootherstep:Up,randInt:Dp,randFloat:Np,randFloatSpread:Fp,seededRandom:Op,degToRad:zp,radToDeg:Bp,isPowerOfTwo:$c,ceilPowerOfTwo:kp,floorPowerOfTwo:sa,setQuaternionFromProperEuler:Vp,normalize:re,denormalize:Zn},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){let l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],T=s[2],S=s[5],E=s[8];return r[0]=o*x+a*y+c*T,r[3]=o*g+a*_+c*S,r[6]=o*m+a*v+c*E,r[1]=h*x+l*y+u*T,r[4]=h*g+l*_+u*S,r[7]=h*m+l*v+u*E,r[2]=f*x+d*y+p*T,r[5]=f*g+d*_+p*S,r[8]=f*m+d*v+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=l*o-a*h,f=a*c-l*r,d=h*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-l*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(l*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Gt;function mf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=ra("canvas");return i.style.display="block",i}var nu={};function Cr(i){i in nu||(nu[i]=!0,console.warn(i))}var iu=new Gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),su=new Gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),go={[gi]:{transfer:ta,primaries:ea,toReference:i=>i,fromReference:i=>i},[ge]:{transfer:fe,primaries:ea,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Fa]:{transfer:ta,primaries:na,toReference:i=>i.applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu)},[Dl]:{transfer:fe,primaries:na,toReference:i=>i.convertSRGBToLinear().applyMatrix3(su),fromReference:i=>i.applyMatrix3(iu).convertLinearToSRGB()}},Hp=new Set([gi,Fa]),oe={enabled:!0,_workingColorSpace:gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Hp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=go[t].toReference,s=go[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return go[i].primaries},getTransfer:function(i){return i===En?ta:go[i].transfer}};function Ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,oa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=ra("canvas")),vs.width=t.width,vs.height=t.height;let n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ws(e[n]/255)*255):e[n]=Ws(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Jn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xp=0,An=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=Tn,o=Dr,a=Bn,c=Ni,h=i.DEFAULT_ANISOTROPY,l=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Jn(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===ts?ge:En),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ur:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ur:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ge?ts:ff}set encoding(t){Cr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ts?ge:En}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=sf;An.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(d+1)/2,T=(m+1)/2,S=(l+f)/4,E=(u+x)/4,L=(p+g)/4;return _>v&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=L/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=E/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-l)*(f-l));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-l)/y,this.w=Math.acos((h+d+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Cr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ts?ge:En),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jc=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],l=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||h!==d||l!==p){let g=1-a,m=c*f+h*d+l*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,m*y);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let v=a*y;if(c=c*g+f*v,h=h*g+d*v,l=l*g+p*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=T,h*=T,l*=T,u*=T}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],l=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+l*u+c*d-h*f,t[e+1]=c*p+l*f+h*u-a*d,t[e+2]=h*p+l*d+a*f-c*u,t[e+3]=l*p-a*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"YXZ":this._x=f*l*u+h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"ZXY":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u-f*d*p;break;case"ZYX":this._x=f*l*u-h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u+f*d*p;break;case"YZX":this._x=f*l*u+h*d*p,this._y=h*d*u+f*l*p,this._z=h*l*p-f*d*u,this._w=h*l*u-f*d*p;break;case"XZY":this._x=f*l*u-h*d*p,this._y=h*d*u-f*l*p,this._z=h*l*p+f*d*u,this._w=h*l*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-s*a,this._w=o*l-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),l=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*l,this.y=n+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new I,ru=new _n,Cn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),_o.subVectors(this.max,_r),Ms.subVectors(t.a,_r),bs.subVectors(t.b,_r),Ss.subVectors(t.c,_r),wi.subVectors(bs,Ms),Ti.subVectors(Ss,bs),Xi.subVectors(Ms,Ss);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Xi.y,Xi.x,0];return!_c(e,Ms,bs,Ss,_o)||(e=[1,0,0,0,1,0,0,0,1],!_c(e,Ms,bs,Ss,_o))?!1:(yo.crossVectors(wi,Ti),e=[yo.x,yo.y,yo.z],_c(e,Ms,bs,Ss,_o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,xo=new Cn,Ms=new I,bs=new I,Ss=new I,wi=new I,Ti=new I,Xi=new I,_r=new I,_o=new I,yo=new I,qi=new I;function _c(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),h=e.dot(qi),l=n.dot(qi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var qp=new Cn,yr=new I,yc=new I,$n=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(yc)),this.expandByPoint(yr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new I,vc=new I,vo=new I,Ei=new I,Mc=new I,Mo=new I,bc=new I,_i=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vc.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(vc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Ei.dot(this.direction),c=-Ei.dot(vo),h=Ei.lengthSq(),l=Math.abs(1-o*o),u,f,d,p;if(l>0)if(u=o*c-a,f=o*a-c,p=r*l,u>=0)if(f>=-p)if(f<=p){let x=1/l;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vc).addScaledVector(vo,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Mc.subVectors(e,t),Mo.subVectors(n,t),bc.crossVectors(Mc,Mo);let o=this.direction.dot(bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);let c=a*this.direction.dot(Mo.crossVectors(Ei,Mo));if(c<0)return null;let h=a*this.direction.dot(Mc.cross(Ei));if(h<0||c+h>o)return null;let l=-a*Ei.dot(bc);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class i{constructor(t,e,n,s,r,o,a,c,h,l,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,l,u,f,d,p,x,g)}set(t,e,n,s,r,o,a,c,h,l,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*l,d=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+p*h,e[5]=f-x*h,e[9]=-a*c,e[2]=x-f*h,e[6]=p+d*h,e[10]=o*c}else if(t.order==="YXZ"){let f=c*l,d=c*u,p=h*l,x=h*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*l,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*l,d=c*u,p=h*l,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*l,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*l,d=o*u,p=a*l,x=a*u;e[0]=c*l,e[4]=p*h-d,e[8]=f*h+x,e[1]=c*u,e[5]=x*h+f,e[9]=d*h-p,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*h,p=a*c,x=a*h;e[0]=c*l,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*h,p=a*c,x=a*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+x,e[5]=o*l,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*l,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,Zp)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ai.crossVectors(n,gn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ai.crossVectors(n,gn)),Ai.normalize(),bo.crossVectors(gn,Ai),s[0]=Ai.x,s[4]=bo.x,s[8]=gn.x,s[1]=Ai.y,s[5]=bo.y,s[9]=gn.y,s[2]=Ai.z,s[6]=bo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],T=n[15],S=s[0],E=s[4],L=s[8],M=s[12],b=s[1],N=s[5],D=s[9],Y=s[13],w=s[2],U=s[6],z=s[10],$=s[14],F=s[3],k=s[7],G=s[11],W=s[15];return r[0]=o*S+a*b+c*w+h*F,r[4]=o*E+a*N+c*U+h*k,r[8]=o*L+a*D+c*z+h*G,r[12]=o*M+a*Y+c*$+h*W,r[1]=l*S+u*b+f*w+d*F,r[5]=l*E+u*N+f*U+d*k,r[9]=l*L+u*D+f*z+d*G,r[13]=l*M+u*Y+f*$+d*W,r[2]=p*S+x*b+g*w+m*F,r[6]=p*E+x*N+g*U+m*k,r[10]=p*L+x*D+g*z+m*G,r[14]=p*M+x*Y+g*$+m*W,r[3]=y*S+_*b+v*w+T*F,r[7]=y*E+_*N+v*U+T*k,r[11]=y*L+_*D+v*z+T*G,r[15]=y*M+_*Y+v*$+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*d-n*c*d)+x*(+e*c*d-e*h*f+r*o*f-s*o*d+s*h*l-r*c*l)+g*(+e*h*u-e*a*d-r*o*u+n*o*d+r*a*l-n*h*l)+m*(-s*a*l-e*c*u+e*a*f+s*o*u-n*o*f+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*h-x*f*h+x*c*d-a*g*d-u*c*m+a*f*m,_=p*f*h-l*g*h-p*c*d+o*g*d+l*c*m-o*f*m,v=l*x*h-p*u*h+p*a*d-o*x*d-l*a*m+o*u*m,T=p*u*c-l*x*c-p*a*f+o*x*f+l*a*g-o*u*g,S=e*y+n*_+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=y*E,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*E,t[2]=(a*g*r-x*c*r+x*s*h-n*g*h-a*s*m+n*c*m)*E,t[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*d-n*c*d)*E,t[4]=_*E,t[5]=(l*g*r-p*f*r+p*s*d-e*g*d-l*s*m+e*f*m)*E,t[6]=(p*c*r-o*g*r-p*s*h+e*g*h+o*s*m-e*c*m)*E,t[7]=(o*f*r-l*c*r+l*s*h-e*f*h-o*s*d+e*c*d)*E,t[8]=v*E,t[9]=(p*u*r-l*x*r-p*n*d+e*x*d+l*n*m-e*u*m)*E,t[10]=(o*x*r-p*a*r+p*n*h-e*x*h-o*n*m+e*a*m)*E,t[11]=(l*a*r-o*u*r-l*n*h+e*u*h+o*n*d-e*a*d)*E,t[12]=T*E,t[13]=(l*x*s-p*u*s+p*n*f-e*x*f-l*n*g+e*u*g)*E,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*E,t[15]=(o*u*s-l*a*s+l*n*c-e*u*c-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+n,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,u=a+a,f=r*h,d=r*l,p=r*u,x=o*l,g=o*u,m=a*u,y=c*h,_=c*l,v=c*u,T=n.x,S=n.y,E=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+v)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+_)*E,s[9]=(g-y)*E,s[10]=(1-(f+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Fn.copy(this);let h=1/r,l=1/o,u=1/a;return Fn.elements[0]*=h,Fn.elements[1]*=h,Fn.elements[2]*=h,Fn.elements[4]*=l,Fn.elements[5]*=l,Fn.elements[6]*=l,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=mi){let c=this.elements,h=2*r/(e-t),l=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(a===mi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ia)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi){let c=this.elements,h=1/(e-t),l=1/(n-s),u=1/(o-r),f=(e+t)*h,d=(n+s)*l,p,x;if(a===mi)p=(o+r)*u,x=-2*u;else if(a===ia)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new I,Fn=new te,Yp=new I(0,0,0),Zp=new I(1,1,1),Ai=new I,bo=new I,gn=new I,ou=new te,au=new _n,la=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};la.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,cu=new I,Ts=new _n,hi=new te,So=new I,vr=new I,$p=new I,Kp=new _n,lu=new I(1,0,0),hu=new I(0,1,0),uu=new I(0,0,1),jp={type:"added"},Qp={type:"removed"},pe=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new la,n=new _n,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Gt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(vr,So,this.up):hi.lookAt(So,vr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(hi),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(jp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,$p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};pe.DEFAULT_UP=new I(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new I,ui=new I,Sc=new I,fi=new I,Es=new I,As=new I,fu=new I,wc=new I,Tc=new I,Ec=new I,wo=!1,Ii=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ui.subVectors(n,e),Sc.subVectors(t,e);let o=On.dot(On),a=On.dot(ui),c=On.dot(Sc),h=ui.dot(ui),l=ui.dot(Sc),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*c-a*l)*f,p=(o*l-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getUV(t,e,n,s,r,o,a,c){return wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wo=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return wo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),As.subVectors(r,n),wc.subVectors(t,n);let c=Es.dot(wc),h=As.dot(wc);if(c<=0&&h<=0)return e.copy(n);Tc.subVectors(t,s);let l=Es.dot(Tc),u=As.dot(Tc);if(l>=0&&u<=l)return e.copy(s);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(Es,o);Ec.subVectors(t,r);let d=Es.dot(Ec),p=As.dot(Ec);if(p>=0&&d<=p)return e.copy(r);let x=d*h-c*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(n).addScaledVector(As,a);let g=l*p-d*u;if(g<=0&&u-l>=0&&d-p>=0)return fu.subVectors(r,s),a=(u-l)/(u-l+(d-p)),e.copy(s).addScaledVector(fu,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(Es,o).addScaledVector(As,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},To={h:0,s:0,l:0};function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Nl(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ac(o,r,t+1/3),this.g=Ac(o,r,t),this.b=Ac(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=mc(t.r),this.g=mc(t.g),this.b=mc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return oe.fromWorkingColorSpace($e.copy(this),t),Math.round(qe($e.r*255,0,255))*65536+Math.round(qe($e.g*255,0,255))*256+Math.round(qe($e.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=ge){oe.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(To);let n=Ar(Ci.h,To.h,e),s=Ar(Ci.s,To.s,e),r=Ar(Ci.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Ft;Ft.NAMES=gf;var tm=0,Kn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=Ui,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hc&&(n.blendSrc=this.blendSrc),this.blendDst!==Wc&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ko&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ge=class extends Kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new I,Eo=new dt,de=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}};var ha=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}};var em=0,wn=new te,Cc=new pe,Cs=new I,xn=new Cn,Mr=new Cn,ke=new I,jt=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?ua:ha)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Dt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(xn.min,Mr.min),xn.expandByPoint(ke),ke.addVectors(xn.max,Mr.max),xn.expandByPoint(ke)):(xn.expandByPoint(Mr.min),xn.expandByPoint(Mr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)ke.fromBufferAttribute(a,h),c&&(Cs.fromBufferAttribute(t,h),ke.add(Cs)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,h=[],l=[];for(let b=0;b<a;b++)h[b]=new I,l[b]=new I;let u=new I,f=new I,d=new I,p=new dt,x=new dt,g=new dt,m=new I,y=new I;function _(b,N,D){u.fromArray(s,b*3),f.fromArray(s,N*3),d.fromArray(s,D*3),p.fromArray(o,b*2),x.fromArray(o,N*2),g.fromArray(o,D*2),f.sub(u),d.sub(u),x.sub(p),g.sub(p);let Y=1/(x.x*g.y-g.x*x.y);isFinite(Y)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(d,-x.y).multiplyScalar(Y),y.copy(d).multiplyScalar(x.x).addScaledVector(f,-g.x).multiplyScalar(Y),h[b].add(m),h[N].add(m),h[D].add(m),l[b].add(y),l[N].add(y),l[D].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let b=0,N=v.length;b<N;++b){let D=v[b],Y=D.start,w=D.count;for(let U=Y,z=Y+w;U<z;U+=3)_(n[U+0],n[U+1],n[U+2])}let T=new I,S=new I,E=new I,L=new I;function M(b){E.fromArray(r,b*3),L.copy(E);let N=h[b];T.copy(N),T.sub(E.multiplyScalar(E.dot(N))).normalize(),S.crossVectors(L,N);let Y=S.dot(l[b])<0?-1:1;c[b*4]=T.x,c[b*4+1]=T.y,c[b*4+2]=T.z,c[b*4+3]=Y}for(let b=0,N=v.length;b<N;++b){let D=v[b],Y=D.start,w=D.count;for(let U=Y,z=Y+w;U<z;U+=3)M(n[U+0]),M(n[U+1]),M(n[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,h=new I,l=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(l),c.add(l),h.add(l),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*l;for(let m=0;m<l;m++)f[p++]=h[d++]}return new de(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(s[c]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(e))}let r=t.morphAttributes;for(let h in r){let l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new te,Yi=new _i,Ao=new $n,pu=new I,Rs=new I,Ps=new I,Is=new I,Rc=new I,Co=new I,Ro=new dt,Po=new dt,Io=new dt,mu=new I,gu=new I,xu=new I,Lo=new I,Uo=new I,Lt=class extends pe{constructor(t=new jt,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Co.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(Rc.fromBufferAttribute(u,t),o?Co.addScaledVector(Rc,l):Co.addScaledVector(Rc.sub(e),l))}e.add(Co)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Ao.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Ao,pu)===null||Yi.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=_;v<T;v+=3){let S=a.getX(v),E=a.getX(v+1),L=a.getX(v+2);s=Do(this,m,t,n,h,l,u,S,E,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);s=Do(this,o,t,n,h,l,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=_;v<T;v+=3){let S=v,E=v+1,L=v+2;s=Do(this,m,t,n,h,l,u,S,E,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,v=g+2;s=Do(this,o,t,n,h,l,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nm(i,t,e,n,s,r,o,a){let c;if(t.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Fi,a),c===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Uo);return h<e.near||h>e.far?null:{distance:h,point:Uo.clone(),object:i}}function Do(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,Rs),i.getVertexPosition(c,Ps),i.getVertexPosition(h,Is);let l=nm(i,t,e,n,Rs,Ps,Is,Lo);if(l){s&&(Ro.fromBufferAttribute(s,a),Po.fromBufferAttribute(s,c),Io.fromBufferAttribute(s,h),l.uv=Ii.getInterpolation(Lo,Rs,Ps,Is,Ro,Po,Io,new dt)),r&&(Ro.fromBufferAttribute(r,a),Po.fromBufferAttribute(r,c),Io.fromBufferAttribute(r,h),l.uv1=Ii.getInterpolation(Lo,Rs,Ps,Is,Ro,Po,Io,new dt),l.uv2=l.uv1),o&&(mu.fromBufferAttribute(o,a),gu.fromBufferAttribute(o,c),xu.fromBufferAttribute(o,h),l.normal=Ii.getInterpolation(Lo,Rs,Ps,Is,mu,gu,xu,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let u={a,b:c,c:h,normal:new I,materialIndex:0};Ii.getNormal(Rs,Ps,Is,u.normal),l.face=u}return l}var je=class i extends jt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(u,2));function p(x,g,m,y,_,v,T,S,E,L,M){let b=v/E,N=T/L,D=v/2,Y=T/2,w=S/2,U=E+1,z=L+1,$=0,F=0,k=new I;for(let G=0;G<z;G++){let W=G*N-Y;for(let B=0;B<U;B++){let C=B*b-D;k[x]=C*y,k[g]=W*_,k[m]=w,h.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=S>0?1:-1,l.push(k.x,k.y,k.z),u.push(B/E),u.push(1-G/L),$+=1}}for(let G=0;G<L;G++)for(let W=0;W<E;W++){let B=f+W+U*G,C=f+W+U*(G+1),V=f+(W+1)+U*(G+1),J=f+(W+1)+U*G;c.push(B,C,J),c.push(C,V,J),F+=6}a.addGroup(d,F,M),d+=F,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function im(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){return i.getRenderTarget()===null?i.outputColorSpace:oe.workingColorSpace}var sm={clone:Js,merge:an},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends Kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fa=class extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ke=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Us=1,Qc=class extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ls,Us,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ls,Us,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Ls,Us,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Ls,Us,t,e);a.layers=this.layers,this.add(a);let c=new Ke(Ls,Us,t,e);c.layers=this.layers,this.add(c);let h=new Ke(Ls,Us,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},da=class extends An{constructor(t,e,n,s,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,n,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Cr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ts?ge:En),this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Li});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===Dr&&(e.minFilter=Tn),new Qc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Pc=new I,am=new I,cm=new Gt,pi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Pc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new $n,No=new I,zr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-h,g-d,v-m).normalize(),n[1].setComponents(c+r,f+h,g+d,v+m).normalize(),n[2].setComponents(c+o,f+l,g+p,v+y).normalize(),n[3].setComponents(c-o,f-l,g-p,v-y).normalize(),n[4].setComponents(c-a,f-u,g-x,v-_).normalize(),e===mi)n[5].setComponents(c+a,f+u,g+x,v+_).normalize();else if(e===ia)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _f(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,l){let u=h.array,f=h.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),h.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,l,u){let f=l.array,d=l._updateRange,p=l.updateRanges;if(i.bindBuffer(u,h),d.count===-1&&p.length===0&&i.bufferSubData(u,0,f),p.length!==0){for(let x=0,g=p.length;x<g;x++){let m=p[x];e?i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}l.clearUpdateRanges()}d.count!==-1&&(e?i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):i.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let l=n.get(h);l&&(i.deleteBuffer(l.buffer),n.delete(h))}function c(h,l){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);if(u===void 0)n.set(h,s(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,l),u.version=h.version}}return{get:o,remove:a,update:c}}var yn=class i extends jt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,l=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<l;m++){let y=m*f-o;for(let _=0;_<h;_++){let v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+h*m,v=y+h*(m+1),T=y+1+h*(m+1),S=y+1+h*m;d.push(_,v,S),d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`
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
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,l0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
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
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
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
}`,xg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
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
}`,Mg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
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
}`,Ug=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Og=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:_m,batching_vertex:ym,begin_vertex:vm,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Um,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:zm,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:Vm,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:i0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:Jm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:y0,map_particle_pars_fragment:v0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:b0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:z0,premultiplied_alpha_fragment:B0,project_vertex:k0,dithering_fragment:V0,dithering_pars_fragment:G0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:$0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:cg,background_vert:lg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:xg,distanceRGBA_frag:_g,equirect_vert:yg,equirect_frag:vg,linedashed_vert:Mg,linedashed_frag:bg,meshbasic_vert:Sg,meshbasic_frag:wg,meshlambert_vert:Tg,meshlambert_frag:Eg,meshmatcap_vert:Ag,meshmatcap_frag:Cg,meshnormal_vert:Rg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Lg,meshphysical_vert:Ug,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Fg,points_vert:Og,points_frag:zg,shadow_vert:Bg,shadow_frag:kg,sprite_vert:Vg,sprite_frag:Gg},ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Yn={basic:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:an([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:an([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:an([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:an([ut.points,ut.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:an([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:an([ut.common,ut.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:an([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:an([ut.sprite,ut.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:an([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:an([ut.lights,ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Yn.physical={uniforms:an([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Fo={r:0,b:0,g:0};function Hg(i,t,e,n,s,r,o){let a=new Ft(0),c=r===!0?0:1,h,l,u=null,f=0,d=null;function p(g,m){let y=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Na)?(l===void 0&&(l=new Lt(new je(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Js(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==fe,(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Lt(new yn(2,2),new yi({name:"BackgroundMaterial",uniforms:Js(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=oe.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function x(g,m){g.getRGB(Fo,xf(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),c=m,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,x(a,c)},render:p}}function Wg(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=g(null),h=c,l=!1;function u(w,U,z,$,F){let k=!1;if(o){let G=x($,z,U);h!==G&&(h=G,d(h.object)),k=m(w,$,z,F),k&&y(w,$,z,F)}else{let G=U.wireframe===!0;(h.geometry!==$.id||h.program!==z.id||h.wireframe!==G)&&(h.geometry=$.id,h.program=z.id,h.wireframe=G,k=!0)}F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||l)&&(l=!1,L(w,U,z,$),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(w){return n.isWebGL2?i.bindVertexArray(w):r.bindVertexArrayOES(w)}function p(w){return n.isWebGL2?i.deleteVertexArray(w):r.deleteVertexArrayOES(w)}function x(w,U,z){let $=z.wireframe===!0,F=a[w.id];F===void 0&&(F={},a[w.id]=F);let k=F[U.id];k===void 0&&(k={},F[U.id]=k);let G=k[$];return G===void 0&&(G=g(f()),k[$]=G),G}function g(w){let U=[],z=[],$=[];for(let F=0;F<s;F++)U[F]=0,z[F]=0,$[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:$,object:w,attributes:{},index:null}}function m(w,U,z,$){let F=h.attributes,k=U.attributes,G=0,W=z.getAttributes();for(let B in W)if(W[B].location>=0){let V=F[B],J=k[B];if(J===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(J=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(J=w.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;G++}return h.attributesNum!==G||h.index!==$}function y(w,U,z,$){let F={},k=U.attributes,G=0,W=z.getAttributes();for(let B in W)if(W[B].location>=0){let V=k[B];V===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let J={};J.attribute=V,V&&V.data&&(J.data=V.data),F[B]=J,G++}h.attributes=F,h.attributesNum=G,h.index=$}function _(){let w=h.newAttributes;for(let U=0,z=w.length;U<z;U++)w[U]=0}function v(w){T(w,0)}function T(w,U){let z=h.newAttributes,$=h.enabledAttributes,F=h.attributeDivisors;z[w]=1,$[w]===0&&(i.enableVertexAttribArray(w),$[w]=1),F[w]!==U&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,U),F[w]=U)}function S(){let w=h.newAttributes,U=h.enabledAttributes;for(let z=0,$=U.length;z<$;z++)U[z]!==w[z]&&(i.disableVertexAttribArray(z),U[z]=0)}function E(w,U,z,$,F,k,G){G===!0?i.vertexAttribIPointer(w,U,z,F,k):i.vertexAttribPointer(w,U,z,$,F,k)}function L(w,U,z,$){if(n.isWebGL2===!1&&(w.isInstancedMesh||$.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let F=$.attributes,k=z.getAttributes(),G=U.defaultAttributeValues;for(let W in k){let B=k[W];if(B.location>=0){let C=F[W];if(C===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(C=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(C=w.instanceColor)),C!==void 0){let V=C.normalized,J=C.itemSize,tt=e.get(C);if(tt===void 0)continue;let et=tt.buffer,ct=tt.type,Z=tt.bytesPerElement,nt=n.isWebGL2===!0&&(ct===i.INT||ct===i.UNSIGNED_INT||C.gpuType===rf);if(C.isInterleavedBufferAttribute){let ft=C.data,H=ft.stride,Qt=C.offset;if(ft.isInstancedInterleavedBuffer){for(let Mt=0;Mt<B.locationSize;Mt++)T(B.location+Mt,ft.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Mt=0;Mt<B.locationSize;Mt++)v(B.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Mt=0;Mt<B.locationSize;Mt++)E(B.location+Mt,J/B.locationSize,ct,V,H*Z,(Qt+J/B.locationSize*Mt)*Z,nt)}else{if(C.isInstancedBufferAttribute){for(let ft=0;ft<B.locationSize;ft++)T(B.location+ft,C.meshPerAttribute);w.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ft=0;ft<B.locationSize;ft++)v(B.location+ft);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ft=0;ft<B.locationSize;ft++)E(B.location+ft,J/B.locationSize,ct,V,J*Z,J/B.locationSize*ft*Z,nt)}}else if(G!==void 0){let V=G[W];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(B.location,V);break;case 3:i.vertexAttrib3fv(B.location,V);break;case 4:i.vertexAttrib4fv(B.location,V);break;default:i.vertexAttrib1fv(B.location,V)}}}}S()}function M(){D();for(let w in a){let U=a[w];for(let z in U){let $=U[z];for(let F in $)p($[F].object),delete $[F];delete U[z]}delete a[w]}}function b(w){if(a[w.id]===void 0)return;let U=a[w.id];for(let z in U){let $=U[z];for(let F in $)p($[F].object),delete $[F];delete U[z]}delete a[w.id]}function N(w){for(let U in a){let z=a[U];if(z[w.id]===void 0)continue;let $=z[w.id];for(let F in $)p($[F].object),delete $[F];delete z[w.id]}}function D(){Y(),l=!0,h!==c&&(h=c,d(h.object))}function Y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:D,resetDefaultState:Y,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:v,disableUnusedAttributes:S}}function Xg(i,t,e,n){let s=n.isWebGL2,r;function o(l){r=l}function a(l,u){i.drawArrays(r,l,u),e.update(u,r,1)}function c(l,u,f){if(f===0)return;let d,p;if(s)d=i,p="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,l,u,f),e.update(u,r,f)}function h(l,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f;p++)this.render(l[p],u[p]);else{d.multiDrawArraysWEBGL(r,l,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function qg(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let h=o||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,v=o||t.has("OES_texture_float"),T=_&&v,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:v,floatVertexTextures:T,maxSamples:S}}function Yg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?l(null):h();else{let y=r?0:n,_=y*4,v=m.clippingState||null;c.value=v,v=l(p,f,_,d);for(let T=0;T!==_;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Zg(i){let t=new WeakMap;function e(o,a){return a===Xc?o.mapping=qs:a===qc&&(o.mapping=Ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===qc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new tl(c.height/2);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zi=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,_u=[.125,.215,.35,.446,.526,.582],Ki=20,Ic=new zi,yu=new Ft,Lc=null,Uc=0,Dc=0,Ji=(1+Math.sqrt(5))/2,Ds=1/Ji,vu=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ji,Ds),new I(0,Ji,-Ds),new I(Ds,0,Ji),new I(-Ds,0,Ji),new I(Ji,Ds,0),new I(-Ji,Ds,0)],pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Lc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Uc,Dc),t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Nr,format:Bn,colorSpace:gi,depthBuffer:!1},s=Mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jg(r)),this._blurMaterial=$g(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Ic)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(yu),l.toneMapping=Di,l.autoClear=!1;let d=new Ge({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),p=new Lt(new je,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(yu),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let _=this._cubeSize;Oo(s,y*_,m>2?_:0,_,_),l.setRenderTarget(s),x&&l.render(p,a),l.render(t,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===qs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Oo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ic)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=vu[(s-1)%vu.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Lt(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),x=r/p,g=isFinite(r)?1+Math.floor(l*x):Ki;g>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ki}`);let m=[],y=0;for(let E=0;E<Ki;++E){let L=E/x,M=Math.exp(-L*L/2);m.push(M),E===0?y+=M:E<g&&(y+=2*M)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let v=this._sizeLods[s],T=3*v*(s>_-ks?s-_+ks:0),S=4*(this._cubeSize-v);Oo(e,T,S,3*v,2*v),c.setRenderTarget(e),c.render(u,Ic)}};function Jg(i){let t=[],e=[],n=[],s=i,r=i-ks+1+_u.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ks?c=_u[o-i+ks-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),_=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,L=S>2?0:-1,M=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];y.set(M,x*p*S),_.set(f,g*p*S);let b=[S,S,S,S,S,S];v.set(b,m*p*S)}let T=new jt;T.setAttribute("position",new de(y,x)),T.setAttribute("uv",new de(_,g)),T.setAttribute("faceIndex",new de(v,m)),t.push(T),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mu(i,t,e){let n=new xi(i,t,e);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $g(i,t,e){let n=new Float32Array(Ki),s=new I(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function bu(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Su(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function Kg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===Xc||c===qc,l=c===qs||c===Ys;if(h||l)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new pa(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(h&&u&&u.height>0||l&&u&&s(u)){e===null&&(e=new pa(i));let f=h?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let T=y[_+0],S=y[_+1],E=y[_+2];f.push(T,S,S,E,E,T)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let T=_+0,S=_+1,E=_+2;f.push(T,S,S,E,E,T)}}else return;let g=new(mf(f)?ua:ha)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function l(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function tx(i,t,e,n){let s=n.isWebGL2,r;function o(d){r=d}let a,c;function h(d){a=d.type,c=d.bytesPerElement}function l(d,p){i.drawElements(r,p,a,d*c),e.update(p,r,1)}function u(d,p,x){if(x===0)return;let g,m;if(s)g=i,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,d*c,x),e.update(p,r,x)}function f(d,p,x){if(x===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<x;m++)this.render(d[m]/c,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,d,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y];e.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t){return i[0]-t[0]}function ix(i,t){return Math.abs(t[1])-Math.abs(i[1])}function sx(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ve,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function c(h,l,u){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,x=r.get(l);if(x===void 0||x.count!==p){let w=function(){D.dispose(),r.delete(l),l.removeEventListener("dispose",w)};x!==void 0&&x.texture.dispose();let y=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,T=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],E=l.morphAttributes.color||[],L=0;y===!0&&(L=1),_===!0&&(L=2),v===!0&&(L=3);let M=l.attributes.position.count*L,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let N=new Float32Array(M*b*4*p),D=new ca(N,M,b,p);D.type=Pi,D.needsUpdate=!0;let Y=L*4;for(let U=0;U<p;U++){let z=T[U],$=S[U],F=E[U],k=M*b*4*U;for(let G=0;G<z.count;G++){let W=G*Y;y===!0&&(o.fromBufferAttribute(z,G),N[k+W+0]=o.x,N[k+W+1]=o.y,N[k+W+2]=o.z,N[k+W+3]=0),_===!0&&(o.fromBufferAttribute($,G),N[k+W+4]=o.x,N[k+W+5]=o.y,N[k+W+6]=o.z,N[k+W+7]=0),v===!0&&(o.fromBufferAttribute(F,G),N[k+W+8]=o.x,N[k+W+9]=o.y,N[k+W+10]=o.z,N[k+W+11]=F.itemSize===4?o.w:1)}}x={count:p,texture:D,size:new dt(M,b)},r.set(l,x),l.addEventListener("dispose",w)}let g=0;for(let y=0;y<f.length;y++)g+=f[y];let m=l.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",f),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,p=n[l.id];if(p===void 0||p.length!==d){p=[];for(let _=0;_<d;_++)p[_]=[_,0];n[l.id]=p}for(let _=0;_<d;_++){let v=p[_];v[0]=_,v[1]=f[_]}p.sort(ix);for(let _=0;_<8;_++)_<d&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(nx);let x=l.morphAttributes.position,g=l.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let v=a[_],T=v[0],S=v[1];T!==Number.MAX_SAFE_INTEGER&&S?(x&&l.getAttribute("morphTarget"+_)!==x[T]&&l.setAttribute("morphTarget"+_,x[T]),g&&l.getAttribute("morphNormal"+_)!==g[T]&&l.setAttribute("morphNormal"+_,g[T]),s[_]=S,m+=S):(x&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),g&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),s[_]=0)}let y=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function rx(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var ma=class extends An{constructor(t,e,n,s,r,o,a,c,h,l){if(l=l!==void 0?l:Qi,l!==Qi&&l!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Qi&&(n=Ri),n===void 0&&l===Zs&&(n=ji),super(null,s,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:cn,this.minFilter=c!==void 0?c:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yf=new An,vf=new ma(1,1);vf.compareFunction=pf;var Mf=new ca,bf=new jc,Sf=new da,wu=[],Tu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Cu=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),Ne(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Ne(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ne(e,n)}}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?vf:yf;e.setTexture2D(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bf,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sf,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mf,s)}function Tx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return cx;case 35666:return lx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return yx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(i,t){i.uniform1fv(this.addr,t)}function Ax(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Cx(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Rx(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ux(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Nx(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function zx(i,t){i.uniform2uiv(this.addr,t)}function Bx(i,t){i.uniform3uiv(this.addr,t)}function kx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yf,r[o])}function Gx(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bf,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Sf,r[o])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mf,r[o])}function Xx(i){switch(i){case 5126:return Ex;case 35664:return Ax;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Ux;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return zx;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),o=Nc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ru(e,h===void 0?new el(a,i,t):new nl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new il(a),Ru(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);qx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function Jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function $x(i){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(i),n;switch(t===e?n="":t===na&&e===ea?n="LinearDisplayP3ToLinearSRGB":t===ea&&e===na&&(n="LinearSRGBToLinearDisplayP3"),i){case gi:case Fa:return[n,"LinearTransferOETF"];case ge:case Dl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jx(i.getShaderSource(t),o)}else return s}function Kx(i,t){let e=$x(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function jx(i,t){let e;switch(t){case ip:e="Linear";break;case sp:e="Reinhard";break;case rp:e="OptimizedCineon";break;case op:e="ACESFilmic";break;case cp:e="AgX";break;case ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Qx(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Vs).join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Vs).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vs(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(i_,r_)}var s_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function r_(i,t){let e=Xt[t];if(e===void 0){let n=s_.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(o_,a_)}function a_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function l_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qs:case Ys:t="ENVMAP_TYPE_CUBE";break;case Na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function u_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nf:t="ENVMAP_BLENDING_MULTIPLY";break;case ep:t="ENVMAP_BLENDING_MIX";break;case np:t="ENVMAP_BLENDING_ADD";break}return t}function f_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=c_(e),h=l_(e),l=h_(e),u=u_(e),f=f_(e),d=e.isWebGL2?"":Qx(e),p=t_(e),x=e_(r),g=s.createProgram(),m,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vs).join(`
`),m.length>0&&(m+=`
`),y=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Vs).join(`
`),y.length>0&&(y+=`
`)):(m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),y=[d,Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Di?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vs).join(`
`)),o=sl(o),o=Lu(o,e),o=Uu(o,e),a=sl(a),a=Lu(a,e),a=Uu(a,e),o=Du(o),a=Du(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=_+m+o,T=_+y+a,S=Pu(s,s.VERTEX_SHADER,v),E=Pu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(D){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(g).trim(),w=s.getShaderInfoLog(S).trim(),U=s.getShaderInfoLog(E).trim(),z=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,E);else{let F=Iu(s,S,"vertex"),k=Iu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+F+`
`+k)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(w===""||U==="")&&($=!1);$&&(D.diagnostics={runnable:z,programLog:Y,vertexShader:{log:w,prefix:m},fragmentShader:{log:U,prefix:y}})}s.deleteShader(S),s.deleteShader(E),M=new Xs(s,g),b=n_(s,g)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Yx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var p_=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ol(t),e.set(t,n)),n}},ol=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i,t,e,n,s,r,o){let a=new Or,c=new rl,h=[],l=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function g(M,b,N,D,Y){let w=D.fog,U=Y.geometry,z=M.isMeshStandardMaterial?D.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),F=$&&$.mapping===Na?$.image.height:null,k=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=G!==void 0?G.length:0,B=0;U.morphAttributes.position!==void 0&&(B=1),U.morphAttributes.normal!==void 0&&(B=2),U.morphAttributes.color!==void 0&&(B=3);let C,V,J,tt;if(k){let sn=Yn[k];C=sn.vertexShader,V=sn.fragmentShader}else C=M.vertexShader,V=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),tt=c.getFragmentShaderID(M);let et=i.getRenderTarget(),ct=Y.isInstancedMesh===!0,Z=Y.isBatchedMesh===!0,nt=!!M.map,ft=!!M.matcap,H=!!$,Qt=!!M.aoMap,Mt=!!M.lightMap,Ct=!!M.bumpMap,bt=!!M.normalMap,ae=!!M.displacementMap,Bt=!!M.emissiveMap,P=!!M.metalnessMap,A=!!M.roughnessMap,q=M.anisotropy>0,rt=M.clearcoat>0,it=M.iridescence>0,at=M.sheen>0,Et=M.transmission>0,pt=q&&!!M.anisotropyMap,vt=rt&&!!M.clearcoatMap,Nt=rt&&!!M.clearcoatNormalMap,qt=rt&&!!M.clearcoatRoughnessMap,ot=it&&!!M.iridescenceMap,se=it&&!!M.iridescenceThicknessMap,Kt=at&&!!M.sheenColorMap,kt=at&&!!M.sheenRoughnessMap,Pt=!!M.specularMap,wt=!!M.specularColorMap,Wt=!!M.specularIntensityMap,ne=Et&&!!M.transmissionMap,Se=Et&&!!M.thicknessMap,Jt=!!M.gradientMap,ht=!!M.alphaMap,O=M.alphaTest>0,mt=!!M.alphaHash,gt=!!M.extensions,Ot=!!U.attributes.uv1,It=!!U.attributes.uv2,ce=!!U.attributes.uv3,le=Di;return M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(le=i.toneMapping),{isWebGL2:l,shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:C,fragmentShader:V,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Z,instancing:ct,instancingColor:ct&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:gi,map:nt,matcap:ft,envMap:H,envMapMode:H&&$.mapping,envMapCubeUVHeight:F,aoMap:Qt,lightMap:Mt,bumpMap:Ct,normalMap:bt,displacementMap:f&&ae,emissiveMap:Bt,normalMapObjectSpace:bt&&M.normalMapType===vp,normalMapTangentSpace:bt&&M.normalMapType===df,metalnessMap:P,roughnessMap:A,anisotropy:q,anisotropyMap:pt,clearcoat:rt,clearcoatMap:vt,clearcoatNormalMap:Nt,clearcoatRoughnessMap:qt,iridescence:it,iridescenceMap:ot,iridescenceThicknessMap:se,sheen:at,sheenColorMap:Kt,sheenRoughnessMap:kt,specularMap:Pt,specularColorMap:wt,specularIntensityMap:Wt,transmission:Et,transmissionMap:ne,thicknessMap:Se,gradientMap:Jt,opaque:M.transparent===!1&&M.blending===Ui,alphaMap:ht,alphaTest:O,alphaHash:mt,combine:M.combine,mapUv:nt&&x(M.map.channel),aoMapUv:Qt&&x(M.aoMap.channel),lightMapUv:Mt&&x(M.lightMap.channel),bumpMapUv:Ct&&x(M.bumpMap.channel),normalMapUv:bt&&x(M.normalMap.channel),displacementMapUv:ae&&x(M.displacementMap.channel),emissiveMapUv:Bt&&x(M.emissiveMap.channel),metalnessMapUv:P&&x(M.metalnessMap.channel),roughnessMapUv:A&&x(M.roughnessMap.channel),anisotropyMapUv:pt&&x(M.anisotropyMap.channel),clearcoatMapUv:vt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(M.sheenRoughnessMap.channel),specularMapUv:Pt&&x(M.specularMap.channel),specularColorMapUv:wt&&x(M.specularColorMap.channel),specularIntensityMapUv:Wt&&x(M.specularIntensityMap.channel),transmissionMapUv:ne&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:ht&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:It,vertexUv3s:ce,pointsUvs:Y.isPoints===!0&&!!U.attributes.uv&&(nt||ht),fog:!!w,useFog:M.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:B,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,useLegacyLights:i._useLegacyLights,decodeVideoTexture:nt&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xe,flipSided:M.side===fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:gt&&M.extensions.derivatives===!0,extensionFragDepth:gt&&M.extensions.fragDepth===!0,extensionDrawBuffers:gt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)b.push(N),b.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.isWebGL2&&a.enable(0),b.supportsVertexTextures&&a.enable(1),b.instancing&&a.enable(2),b.instancingColor&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.useLegacyLights&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let b=p[M.type],N;if(b){let D=Yn[b];N=sm.clone(D.uniforms)}else N=M.uniforms;return N}function T(M,b){let N;for(let D=0,Y=h.length;D<Y;D++){let w=h[D];if(w.cacheKey===b){N=w,++N.usedTimes;break}}return N===void 0&&(N=new d_(i,b,M,r),h.push(N)),N}function S(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:L}}function g_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function x_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||x_),n.length>1&&n.sort(f||Fu),s.length>1&&s.sort(f||Fu)}function l(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function __(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function y_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S_(i,t){let e=new y_,n=v_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)s.probe.push(new I);let r=new I,o=new te,a=new te;function c(l,u){let f=0,d=0,p=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,g=0,m=0,y=0,_=0,v=0,T=0,S=0,E=0,L=0,M=0;l.sort(b_);let b=u===!0?Math.PI:1;for(let D=0,Y=l.length;D<Y;D++){let w=l[D],U=w.color,z=w.intensity,$=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)f+=U.r*z*b,d+=U.g*z*b,p+=U.b*z*b;else if(w.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(w.sh.coefficients[k],z);M++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity*b),w.castShadow){let G=w.shadow,W=n.get(w);W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,s.directionalShadow[x]=W,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=w.shadow.matrix,v++}s.directional[x]=k,x++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(U).multiplyScalar(z*b),k.distance=$,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,s.spot[m]=k;let G=w.shadow;if(w.map&&(s.spotLightMap[E]=w.map,E++,G.updateMatrices(w),w.castShadow&&L++),s.spotLightMatrix[m]=G.matrix,w.castShadow){let W=n.get(w);W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,s.spotShadow[m]=W,s.spotShadowMap[m]=F,S++}m++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(U).multiplyScalar(z),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),s.rectArea[y]=k,y++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity*b),k.distance=w.distance,k.decay=w.decay,w.castShadow){let G=w.shadow,W=n.get(w);W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,s.pointShadow[g]=W,s.pointShadowMap[g]=F,s.pointShadowMatrix[g]=w.shadow.matrix,T++}s.point[g]=k,g++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(z*b),k.groundColor.copy(w.groundColor).multiplyScalar(z*b),s.hemi[_]=k,_++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=p;let N=s.hash;(N.directionalLength!==x||N.pointLength!==g||N.spotLength!==m||N.rectAreaLength!==y||N.hemiLength!==_||N.numDirectionalShadows!==v||N.numPointShadows!==T||N.numSpotShadows!==S||N.numSpotMaps!==E||N.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=m,s.rectArea.length=y,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=S+E-L,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=M,N.directionalLength=x,N.pointLength=g,N.spotLength=m,N.rectAreaLength=y,N.hemiLength=_,N.numDirectionalShadows=v,N.numPointShadows=T,N.numSpotShadows=S,N.numSpotMaps=E,N.numLightProbes=M,s.version=M_++)}function h(l,u){let f=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let v=l[y];if(v.isDirectionalLight){let T=s.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(v.isSpotLight){let T=s.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let T=s.rectArea[x];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),a.identity(),o.copy(v.matrixWorld),o.premultiply(m),a.extractRotation(o),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let T=s.point[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let T=s.hemi[g];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:c,setupView:h,state:s}}function zu(i,t){let e=new S_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function h(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a}}function w_(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new zu(i,t),e.set(r,[c])):o>=a.length?(c=new zu(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var al=class extends Kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`;function A_(i,t,e){let n=new zr,s=new dt,r=new dt,o=new Ve,a=new al({depthPacking:yp}),c=new cl,h={},l=e.maxTextureSize,u={[Fi]:fn,[fn]:Fi,[xe]:xe},f=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new jt;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let m=this.type;this.render=function(S,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Li),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let Y=m!==di&&this.type===di,w=m===di&&this.type!==di;for(let U=0,z=S.length;U<z;U++){let $=S[U],F=$.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();if(s.multiply(k),r.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/k.y),s.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||Y===!0||w===!0){let W=this.type!==di?{minFilter:cn,magFilter:cn}:{};F.map!==null&&F.map.dispose(),F.map=new xi(s.x,s.y,W),F.map.texture.name=$.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let G=F.getViewportCount();for(let W=0;W<G;W++){let B=F.getViewport(W);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),D.viewport(o),F.updateMatrices($,W),n=F.getFrustum(),v(E,L,F.camera,$,this.type)}F.isPointLightShadow!==!0&&this.type===di&&y(F,L),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,N)};function y(S,E){let L=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,L,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,L,d,x,null)}function _(S,E,L,M){let b=null,N=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)b=N;else if(b=L.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=b.uuid,Y=E.uuid,w=h[D];w===void 0&&(w={},h[D]=w);let U=w[Y];U===void 0&&(U=b.clone(),w[Y]=U,E.addEventListener("dispose",T)),b=U}if(b.visible=E.visible,b.wireframe=E.wireframe,M===di?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:u[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=L}return b}function v(S,E,L,M,b){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===di)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let Y=t.update(S),w=S.material;if(Array.isArray(w)){let U=Y.groups;for(let z=0,$=U.length;z<$;z++){let F=U[z],k=w[F.materialIndex];if(k&&k.visible){let G=_(S,k,M,b);S.onBeforeShadow(i,S,E,L,Y,G,F),i.renderBufferDirect(L,null,Y,G,S,F),S.onAfterShadow(i,S,E,L,Y,G,F)}}}else if(w.visible){let U=_(S,w,M,b);S.onBeforeShadow(i,S,E,L,Y,U,null),i.renderBufferDirect(L,null,Y,U,S,null),S.onAfterShadow(i,S,E,L,Y,U,null)}}let D=S.children;for(let Y=0,w=D.length;Y<w;Y++)v(D[Y],E,L,M,b)}function T(S){S.target.removeEventListener("dispose",T);for(let L in h){let M=h[L],b=S.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}function C_(i,t,e){let n=e.isWebGL2;function s(){let O=!1,mt=new Ve,gt=null,Ot=new Ve(0,0,0,0);return{setMask:function(It){gt!==It&&!O&&(i.colorMask(It,It,It,It),gt=It)},setLocked:function(It){O=It},setClear:function(It,ce,le,ze,sn){sn===!0&&(It*=ze,ce*=ze,le*=ze),mt.set(It,ce,le,ze),Ot.equals(mt)===!1&&(i.clearColor(It,ce,le,ze),Ot.copy(mt))},reset:function(){O=!1,gt=null,Ot.set(-1,0,0,0)}}}function r(){let O=!1,mt=null,gt=null,Ot=null;return{setTest:function(It){It?Z(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(It){mt!==It&&!O&&(i.depthMask(It),mt=It)},setFunc:function(It){if(gt!==It){switch(It){case Zd:i.depthFunc(i.NEVER);break;case Jd:i.depthFunc(i.ALWAYS);break;case $d:i.depthFunc(i.LESS);break;case Ko:i.depthFunc(i.LEQUAL);break;case Kd:i.depthFunc(i.EQUAL);break;case jd:i.depthFunc(i.GEQUAL);break;case Qd:i.depthFunc(i.GREATER);break;case tp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=It}},setLocked:function(It){O=It},setClear:function(It){Ot!==It&&(i.clearDepth(It),Ot=It)},reset:function(){O=!1,mt=null,gt=null,Ot=null}}}function o(){let O=!1,mt=null,gt=null,Ot=null,It=null,ce=null,le=null,ze=null,sn=null;return{setTest:function(he){O||(he?Z(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(he){mt!==he&&!O&&(i.stencilMask(he),mt=he)},setFunc:function(he,rn,qn){(gt!==he||Ot!==rn||It!==qn)&&(i.stencilFunc(he,rn,qn),gt=he,Ot=rn,It=qn)},setOp:function(he,rn,qn){(ce!==he||le!==rn||ze!==qn)&&(i.stencilOp(he,rn,qn),ce=he,le=rn,ze=qn)},setLocked:function(he){O=he},setClear:function(he){sn!==he&&(i.clearStencil(he),sn=he)},reset:function(){O=!1,mt=null,gt=null,Ot=null,It=null,ce=null,le=null,ze=null,sn=null}}}let a=new s,c=new r,h=new o,l=new WeakMap,u=new WeakMap,f={},d={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,T=null,S=null,E=null,L=null,M=new Ft(0,0,0),b=0,N=!1,D=null,Y=null,w=null,U=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=k>=2);let W=null,B={},C=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),J=new Ve().fromArray(C),tt=new Ve().fromArray(V);function et(O,mt,gt,Ot){let It=new Uint8Array(4),ce=i.createTexture();i.bindTexture(O,ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<gt;le++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,Ot,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(mt+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return ce}let ct={};ct[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ct[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Z(i.DEPTH_TEST),c.setFunc(Ko),Bt(!1),P(yh),Z(i.CULL_FACE),bt(Li);function Z(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function nt(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function ft(O,mt){return d[O]!==mt?(i.bindFramebuffer(O,mt),d[O]=mt,n&&(O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function H(O,mt){let gt=x,Ot=!1;if(O)if(gt=p.get(mt),gt===void 0&&(gt=[],p.set(mt,gt)),O.isWebGLMultipleRenderTargets){let It=O.texture;if(gt.length!==It.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,le=It.length;ce<le;ce++)gt[ce]=i.COLOR_ATTACHMENT0+ce;gt.length=It.length,Ot=!0}}else gt[0]!==i.COLOR_ATTACHMENT0&&(gt[0]=i.COLOR_ATTACHMENT0,Ot=!0);else gt[0]!==i.BACK&&(gt[0]=i.BACK,Ot=!0);Ot&&(e.isWebGL2?i.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function Qt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Mt={[$i]:i.FUNC_ADD,[Ud]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};if(n)Mt[bh]=i.MIN,Mt[Sh]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(Mt[bh]=O.MIN_EXT,Mt[Sh]=O.MAX_EXT)}let Ct={[Nd]:i.ZERO,[Fd]:i.ONE,[Od]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Wc]:i.ONE_MINUS_SRC_ALPHA,[Gd]:i.ONE_MINUS_DST_COLOR,[kd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(O,mt,gt,Ot,It,ce,le,ze,sn,he){if(O===Li){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Z(i.BLEND),m=!0),O!==Ld){if(O!==y||he!==N){if((_!==$i||S!==$i)&&(i.blendEquation(i.FUNC_ADD),_=$i,S=$i),he)switch(O){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,T=null,E=null,L=null,M.set(0,0,0),b=0,y=O,N=he}return}It=It||mt,ce=ce||gt,le=le||Ot,(mt!==_||It!==S)&&(i.blendEquationSeparate(Mt[mt],Mt[It]),_=mt,S=It),(gt!==v||Ot!==T||ce!==E||le!==L)&&(i.blendFuncSeparate(Ct[gt],Ct[Ot],Ct[ce],Ct[le]),v=gt,T=Ot,E=ce,L=le),(ze.equals(M)===!1||sn!==b)&&(i.blendColor(ze.r,ze.g,ze.b,sn),M.copy(ze),b=sn),y=O,N=!1}function ae(O,mt){O.side===xe?nt(i.CULL_FACE):Z(i.CULL_FACE);let gt=O.side===fn;mt&&(gt=!gt),Bt(gt),O.blending===Ui&&O.transparent===!1?bt(Li):bt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let Ot=O.stencilWrite;h.setTest(Ot),Ot&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function P(O){O!==Pd?(Z(i.CULL_FACE),O!==Y&&(O===yh?i.cullFace(i.BACK):O===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),Y=O}function A(O){O!==w&&(F&&i.lineWidth(O),w=O)}function q(O,mt,gt){O?(Z(i.POLYGON_OFFSET_FILL),(U!==mt||z!==gt)&&(i.polygonOffset(mt,gt),U=mt,z=gt)):nt(i.POLYGON_OFFSET_FILL)}function rt(O){O?Z(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function it(O){O===void 0&&(O=i.TEXTURE0+$-1),W!==O&&(i.activeTexture(O),W=O)}function at(O,mt,gt){gt===void 0&&(W===null?gt=i.TEXTURE0+$-1:gt=W);let Ot=B[gt];Ot===void 0&&(Ot={type:void 0,texture:void 0},B[gt]=Ot),(Ot.type!==O||Ot.texture!==mt)&&(W!==gt&&(i.activeTexture(gt),W=gt),i.bindTexture(O,mt||ct[O]),Ot.type=O,Ot.texture=mt)}function Et(){let O=B[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(O){J.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function ne(O){tt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),tt.copy(O))}function Se(O,mt){let gt=u.get(mt);gt===void 0&&(gt=new WeakMap,u.set(mt,gt));let Ot=gt.get(O);Ot===void 0&&(Ot=i.getUniformBlockIndex(mt,O.name),gt.set(O,Ot))}function Jt(O,mt){let Ot=u.get(mt).get(O);l.get(mt)!==Ot&&(i.uniformBlockBinding(mt,Ot,O.__bindingPointIndex),l.set(mt,Ot))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},W=null,B={},d={},p=new WeakMap,x=[],g=null,m=!1,y=null,_=null,v=null,T=null,S=null,E=null,L=null,M=new Ft(0,0,0),b=0,N=!1,D=null,Y=null,w=null,U=null,z=null,J.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:Z,disable:nt,bindFramebuffer:ft,drawBuffers:H,useProgram:Qt,setBlending:bt,setMaterial:ae,setFlipSided:Bt,setCullFace:P,setLineWidth:A,setPolygonOffset:q,setScissorTest:rt,activeTexture:it,bindTexture:at,unbindTexture:Et,compressedTexImage2D:pt,compressedTexImage3D:vt,texImage2D:Pt,texImage3D:wt,updateUBOMapping:Se,uniformBlockBinding:Jt,texStorage2D:Kt,texStorage3D:kt,texSubImage2D:Nt,texSubImage3D:qt,compressedTexSubImage2D:ot,compressedTexSubImage3D:se,scissor:Wt,viewport:ne,reset:ht}}function R_(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,A){return d?new OffscreenCanvas(P,A):ra("canvas")}function x(P,A,q,rt){let it=1;if((P.width>rt||P.height>rt)&&(it=rt/Math.max(P.width,P.height)),it<1||A===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let at=A?sa:Math.floor,Et=at(it*P.width),pt=at(it*P.height);u===void 0&&(u=p(Et,pt));let vt=q?p(Et,pt):u;return vt.width=Et,vt.height=pt,vt.getContext("2d").drawImage(P,0,0,Et,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Et+"x"+pt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function g(P){return $c(P.width)&&$c(P.height)}function m(P){return a?!1:P.wrapS!==zn||P.wrapT!==zn||P.minFilter!==cn&&P.minFilter!==Tn}function y(P,A){return P.generateMipmaps&&A&&P.minFilter!==cn&&P.minFilter!==Tn}function _(P){i.generateMipmap(P)}function v(P,A,q,rt,it=!1){if(a===!1)return A;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=A;if(A===i.RED&&(q===i.FLOAT&&(at=i.R32F),q===i.HALF_FLOAT&&(at=i.R16F),q===i.UNSIGNED_BYTE&&(at=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(at=i.R8UI),q===i.UNSIGNED_SHORT&&(at=i.R16UI),q===i.UNSIGNED_INT&&(at=i.R32UI),q===i.BYTE&&(at=i.R8I),q===i.SHORT&&(at=i.R16I),q===i.INT&&(at=i.R32I)),A===i.RG&&(q===i.FLOAT&&(at=i.RG32F),q===i.HALF_FLOAT&&(at=i.RG16F),q===i.UNSIGNED_BYTE&&(at=i.RG8)),A===i.RGBA){let Et=it?ta:oe.getTransfer(rt);q===i.FLOAT&&(at=i.RGBA32F),q===i.HALF_FLOAT&&(at=i.RGBA16F),q===i.UNSIGNED_BYTE&&(at=Et===fe?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function T(P,A,q){return y(P,q)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){return P===cn||P===wh||P===ac?i.NEAREST:i.LINEAR}function E(P){let A=P.target;A.removeEventListener("dispose",E),M(A),A.isVideoTexture&&l.delete(A)}function L(P){let A=P.target;A.removeEventListener("dispose",L),N(A)}function M(P){let A=n.get(P);if(A.__webglInit===void 0)return;let q=P.source,rt=f.get(q);if(rt){let it=rt[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(P),Object.keys(rt).length===0&&f.delete(q)}n.remove(P)}function b(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let q=P.source,rt=f.get(q);delete rt[A.__cacheKey],o.memory.textures--}function N(P){let A=P.texture,q=n.get(P),rt=n.get(A);if(rt.__webglTexture!==void 0&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(q.__webglFramebuffer[it]))for(let at=0;at<q.__webglFramebuffer[it].length;at++)i.deleteFramebuffer(q.__webglFramebuffer[it][at]);else i.deleteFramebuffer(q.__webglFramebuffer[it]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[it])}else{if(Array.isArray(q.__webglFramebuffer))for(let it=0;it<q.__webglFramebuffer.length;it++)i.deleteFramebuffer(q.__webglFramebuffer[it]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let it=0;it<q.__webglColorRenderbuffer.length;it++)q.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[it]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let it=0,at=A.length;it<at;it++){let Et=n.get(A[it]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(A[it])}n.remove(A),n.remove(P)}let D=0;function Y(){D=0}function w(){let P=D;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function U(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function z(P,A){let q=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){let rt=P.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(q,P,A);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function $(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){J(q,P,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function F(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){J(q,P,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function k(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){tt(q,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let G={[Ur]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},W={[cn]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[ac]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[lp]:i.LINEAR_MIPMAP_NEAREST,[Dr]:i.LINEAR_MIPMAP_LINEAR},B={[Mp]:i.NEVER,[Ap]:i.ALWAYS,[bp]:i.LESS,[pf]:i.LEQUAL,[Sp]:i.EQUAL,[Ep]:i.GEQUAL,[wp]:i.GREATER,[Tp]:i.NOTEQUAL};function C(P,A,q){if(q?(i.texParameteri(P,i.TEXTURE_WRAP_S,G[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,G[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,G[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,W[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,W[A.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==zn||A.wrapT!==zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,S(A.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,S(A.minFilter)),A.minFilter!==cn&&A.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let rt=t.get("EXT_texture_filter_anisotropic");if(A.magFilter===cn||A.minFilter!==ac&&A.minFilter!==Dr||A.type===Pi&&t.has("OES_texture_float_linear")===!1||a===!1&&A.type===Nr&&t.has("OES_texture_half_float_linear")===!1)return;(A.anisotropy>1||n.get(A).__currentAnisotropy)&&(i.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy)}}function V(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",E));let rt=A.source,it=f.get(rt);it===void 0&&(it={},f.set(rt,it));let at=U(A);if(at!==P.__cacheKey){it[at]===void 0&&(it[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),it[at].usedTimes++;let Et=it[P.__cacheKey];Et!==void 0&&(it[P.__cacheKey].usedTimes--,Et.usedTimes===0&&b(A)),P.__cacheKey=at,P.__webglTexture=it[at].texture}return q}function J(P,A,q){let rt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=i.TEXTURE_3D);let it=V(P,A),at=A.source;e.bindTexture(rt,P.__webglTexture,i.TEXTURE0+q);let Et=n.get(at);if(at.version!==Et.__version||it===!0){e.activeTexture(i.TEXTURE0+q);let pt=oe.getPrimaries(oe.workingColorSpace),vt=A.colorSpace===En?null:oe.getPrimaries(A.colorSpace),Nt=A.colorSpace===En||pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let qt=m(A)&&g(A.image)===!1,ot=x(A.image,qt,!1,s.maxTextureSize);ot=Bt(A,ot);let se=g(ot)||a,Kt=r.convert(A.format,A.colorSpace),kt=r.convert(A.type),Pt=v(A.internalFormat,Kt,kt,A.colorSpace,A.isVideoTexture);C(rt,A,se);let wt,Wt=A.mipmaps,ne=a&&A.isVideoTexture!==!0&&Pt!==uf,Se=Et.__version===void 0||it===!0,Jt=T(A,ot,se);if(A.isDepthTexture)Pt=i.DEPTH_COMPONENT,a?A.type===Pi?Pt=i.DEPTH_COMPONENT32F:A.type===Ri?Pt=i.DEPTH_COMPONENT24:A.type===ji?Pt=i.DEPTH24_STENCIL8:Pt=i.DEPTH_COMPONENT16:A.type===Pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Qi&&Pt===i.DEPTH_COMPONENT&&A.type!==Ul&&A.type!==Ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=Ri,kt=r.convert(A.type)),A.format===Zs&&Pt===i.DEPTH_COMPONENT&&(Pt=i.DEPTH_STENCIL,A.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=ji,kt=r.convert(A.type))),Se&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Pt,ot.width,ot.height,0,Kt,kt,null));else if(A.isDataTexture)if(Wt.length>0&&se){ne&&Se&&e.texStorage2D(i.TEXTURE_2D,Jt,Pt,Wt[0].width,Wt[0].height);for(let ht=0,O=Wt.length;ht<O;ht++)wt=Wt[ht],ne?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,wt.width,wt.height,Kt,kt,wt.data):e.texImage2D(i.TEXTURE_2D,ht,Pt,wt.width,wt.height,0,Kt,kt,wt.data);A.generateMipmaps=!1}else ne?(Se&&e.texStorage2D(i.TEXTURE_2D,Jt,Pt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Kt,kt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,ot.width,ot.height,0,Kt,kt,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ne&&Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Pt,Wt[0].width,Wt[0].height,ot.depth);for(let ht=0,O=Wt.length;ht<O;ht++)wt=Wt[ht],A.format!==Bn?Kt!==null?ne?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,ot.depth,Kt,wt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Pt,wt.width,wt.height,ot.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,wt.width,wt.height,ot.depth,Kt,kt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Pt,wt.width,wt.height,ot.depth,0,Kt,kt,wt.data)}else{ne&&Se&&e.texStorage2D(i.TEXTURE_2D,Jt,Pt,Wt[0].width,Wt[0].height);for(let ht=0,O=Wt.length;ht<O;ht++)wt=Wt[ht],A.format!==Bn?Kt!==null?ne?e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,wt.width,wt.height,Kt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Pt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,wt.width,wt.height,Kt,kt,wt.data):e.texImage2D(i.TEXTURE_2D,ht,Pt,wt.width,wt.height,0,Kt,kt,wt.data)}else if(A.isDataArrayTexture)ne?(Se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,Pt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Kt,kt,ot.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,Kt,kt,ot.data);else if(A.isData3DTexture)ne?(Se&&e.texStorage3D(i.TEXTURE_3D,Jt,Pt,ot.width,ot.height,ot.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Kt,kt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,Kt,kt,ot.data);else if(A.isFramebufferTexture){if(Se)if(ne)e.texStorage2D(i.TEXTURE_2D,Jt,Pt,ot.width,ot.height);else{let ht=ot.width,O=ot.height;for(let mt=0;mt<Jt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Pt,ht,O,0,Kt,kt,null),ht>>=1,O>>=1}}else if(Wt.length>0&&se){ne&&Se&&e.texStorage2D(i.TEXTURE_2D,Jt,Pt,Wt[0].width,Wt[0].height);for(let ht=0,O=Wt.length;ht<O;ht++)wt=Wt[ht],ne?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Kt,kt,wt):e.texImage2D(i.TEXTURE_2D,ht,Pt,Kt,kt,wt);A.generateMipmaps=!1}else ne?(Se&&e.texStorage2D(i.TEXTURE_2D,Jt,Pt,ot.width,ot.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,kt,ot)):e.texImage2D(i.TEXTURE_2D,0,Pt,Kt,kt,ot);y(A,se)&&_(rt),Et.__version=at.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function tt(P,A,q){if(A.image.length!==6)return;let rt=V(P,A),it=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let at=n.get(it);if(it.version!==at.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let Et=oe.getPrimaries(oe.workingColorSpace),pt=A.colorSpace===En?null:oe.getPrimaries(A.colorSpace),vt=A.colorSpace===En||Et===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,qt=A.image[0]&&A.image[0].isDataTexture,ot=[];for(let ht=0;ht<6;ht++)!Nt&&!qt?ot[ht]=x(A.image[ht],!1,!0,s.maxCubemapSize):ot[ht]=qt?A.image[ht].image:A.image[ht],ot[ht]=Bt(A,ot[ht]);let se=ot[0],Kt=g(se)||a,kt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),wt=v(A.internalFormat,kt,Pt,A.colorSpace),Wt=a&&A.isVideoTexture!==!0,ne=at.__version===void 0||rt===!0,Se=T(A,se,Kt);C(i.TEXTURE_CUBE_MAP,A,Kt);let Jt;if(Nt){Wt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,wt,se.width,se.height);for(let ht=0;ht<6;ht++){Jt=ot[ht].mipmaps;for(let O=0;O<Jt.length;O++){let mt=Jt[O];A.format!==Bn?kt!==null?Wt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O,wt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O,0,0,mt.width,mt.height,kt,Pt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O,wt,mt.width,mt.height,0,kt,Pt,mt.data)}}}else{Jt=A.mipmaps,Wt&&ne&&(Jt.length>0&&Se++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,wt,ot[0].width,ot[0].height));for(let ht=0;ht<6;ht++)if(qt){Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,ot[ht].width,ot[ht].height,kt,Pt,ot[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,wt,ot[ht].width,ot[ht].height,0,kt,Pt,ot[ht].data);for(let O=0;O<Jt.length;O++){let gt=Jt[O].image[ht].image;Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O+1,0,0,gt.width,gt.height,kt,Pt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O+1,wt,gt.width,gt.height,0,kt,Pt,gt.data)}}else{Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,kt,Pt,ot[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,wt,kt,Pt,ot[ht]);for(let O=0;O<Jt.length;O++){let mt=Jt[O];Wt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O+1,0,0,kt,Pt,mt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,O+1,wt,kt,Pt,mt.image[ht])}}}y(A,Kt)&&_(i.TEXTURE_CUBE_MAP),at.__version=it.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function et(P,A,q,rt,it,at){let Et=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),vt=v(q.internalFormat,Et,pt,q.colorSpace);if(!n.get(A).__hasExternalTextures){let qt=Math.max(1,A.width>>at),ot=Math.max(1,A.height>>at);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,at,vt,qt,ot,A.depth,0,Et,pt,null):e.texImage2D(it,at,vt,qt,ot,0,Et,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,it,n.get(q).__webglTexture,0,Ct(A)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,it,n.get(q).__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(P,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer&&!A.stencilBuffer){let rt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(q||bt(A)){let it=A.depthTexture;it&&it.isDepthTexture&&(it.type===Pi?rt=i.DEPTH_COMPONENT32F:it.type===Ri&&(rt=i.DEPTH_COMPONENT24));let at=Ct(A);bt(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,rt,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,at,rt,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(A.depthBuffer&&A.stencilBuffer){let rt=Ct(A);q&&bt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,A.width,A.height):bt(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let rt=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let it=0;it<rt.length;it++){let at=rt[it],Et=r.convert(at.format,at.colorSpace),pt=r.convert(at.type),vt=v(at.internalFormat,Et,pt,at.colorSpace),Nt=Ct(A);q&&bt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,A.width,A.height):bt(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,vt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,vt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),z(A.depthTexture,0);let rt=n.get(A.depthTexture).__webglTexture,it=Ct(A);if(A.depthTexture.format===Qi)bt(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(A.depthTexture.format===Zs)bt(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function nt(P){let A=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Z(A.__webglFramebuffer,P)}else if(q){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]=i.createRenderbuffer(),ct(A.__webglDepthbuffer[rt],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),ct(A.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,A,q){let rt=n.get(P);A!==void 0&&et(rt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&nt(P)}function H(P){let A=P.texture,q=n.get(P),rt=n.get(A);P.addEventListener("dispose",L),P.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=A.version,o.memory.textures++);let it=P.isWebGLCubeRenderTarget===!0,at=P.isWebGLMultipleRenderTargets===!0,Et=g(P)||a;if(it){q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[pt]=[];for(let vt=0;vt<A.mipmaps.length;vt++)q.__webglFramebuffer[pt][vt]=i.createFramebuffer()}else q.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(a&&A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let pt=0;pt<A.mipmaps.length;pt++)q.__webglFramebuffer[pt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(at)if(s.drawBuffers){let pt=P.texture;for(let vt=0,Nt=pt.length;vt<Nt;vt++){let qt=n.get(pt[vt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&bt(P)===!1){let pt=at?A:[A];q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<pt.length;vt++){let Nt=pt[vt];q.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);let qt=r.convert(Nt.format,Nt.colorSpace),ot=r.convert(Nt.type),se=v(Nt.internalFormat,qt,ot,Nt.colorSpace,P.isXRRenderTarget===!0),Kt=Ct(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),C(i.TEXTURE_CUBE_MAP,A,Et);for(let pt=0;pt<6;pt++)if(a&&A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)et(q.__webglFramebuffer[pt][vt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else et(q.__webglFramebuffer[pt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);y(A,Et)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){let pt=P.texture;for(let vt=0,Nt=pt.length;vt<Nt;vt++){let qt=pt[vt],ot=n.get(qt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),C(i.TEXTURE_2D,qt,Et),et(q.__webglFramebuffer,P,qt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),y(qt,Et)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?pt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,rt.__webglTexture),C(pt,A,Et),a&&A.mipmaps&&A.mipmaps.length>0)for(let vt=0;vt<A.mipmaps.length;vt++)et(q.__webglFramebuffer[vt],P,A,i.COLOR_ATTACHMENT0,pt,vt);else et(q.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,pt,0);y(A,Et)&&_(pt),e.unbindTexture()}P.depthBuffer&&nt(P)}function Qt(P){let A=g(P)||a,q=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let rt=0,it=q.length;rt<it;rt++){let at=q[rt];if(y(at,A)){let Et=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,pt=n.get(at).__webglTexture;e.bindTexture(Et,pt),_(Et),e.unbindTexture()}}}function Mt(P){if(a&&P.samples>0&&bt(P)===!1){let A=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],q=P.width,rt=P.height,it=i.COLOR_BUFFER_BIT,at=[],Et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(P),vt=P.isWebGLMultipleRenderTargets===!0;if(vt)for(let Nt=0;Nt<A.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){at.push(i.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&at.push(Et);let qt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(qt===!1&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),vt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Nt]),qt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Et]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Et])),vt){let ot=n.get(A[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,it,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Nt=0;Nt<A.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[Nt]);let qt=n.get(A[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function Ct(P){return Math.min(s.maxSamples,P.samples)}function bt(P){let A=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ae(P){let A=o.render.frame;l.get(P)!==A&&(l.set(P,A),P.update())}function Bt(P,A){let q=P.colorSpace,rt=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Jc||q!==gi&&q!==En&&(oe.getTransfer(q)===fe?a===!1?t.has("EXT_sRGB")===!0&&rt===Bn?(P.format=Jc,P.minFilter=Tn,P.generateMipmaps=!1):A=oa.sRGBToLinear(A):(rt!==Bn||it!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}this.allocateTextureUnit=w,this.resetTextureUnits=Y,this.setTexture2D=z,this.setTexture2DArray=$,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=ft,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=bt}function P_(i,t,e){let n=e.isWebGL2;function s(r,o=En){let a,c=oe.getTransfer(o);if(r===Ni)return i.UNSIGNED_BYTE;if(r===of)return i.UNSIGNED_SHORT_4_4_4_4;if(r===af)return i.UNSIGNED_SHORT_5_5_5_1;if(r===hp)return i.BYTE;if(r===up)return i.SHORT;if(r===Ul)return i.UNSIGNED_SHORT;if(r===rf)return i.INT;if(r===Ri)return i.UNSIGNED_INT;if(r===Pi)return i.FLOAT;if(r===Nr)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fp)return i.ALPHA;if(r===Bn)return i.RGBA;if(r===dp)return i.LUMINANCE;if(r===pp)return i.LUMINANCE_ALPHA;if(r===Qi)return i.DEPTH_COMPONENT;if(r===Zs)return i.DEPTH_STENCIL;if(r===Jc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===mp)return i.RED;if(r===cf)return i.RED_INTEGER;if(r===gp)return i.RG;if(r===lf)return i.RG_INTEGER;if(r===hf)return i.RGBA_INTEGER;if(r===cc||r===lc||r===hc||r===uc)if(c===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===lc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===uc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Th||r===Eh||r===Ah||r===Ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Th)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Eh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ah)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rh||r===Ph)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Rh)return c===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Ph)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ih||r===Lh||r===Uh||r===Dh||r===Nh||r===Fh||r===Oh||r===zh||r===Bh||r===kh||r===Vh||r===Gh||r===Hh||r===Wh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ih)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Lh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Nh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Oh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Hh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wh)return c===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===Xh||r===qh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===fc)return c===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===qh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xp||r===Yh||r===Zh||r===Jh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===fc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Yh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Zh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Jh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ll=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},At=class extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},I_={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hl=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,p=null,x=e.getContextAttributes(),g=null,m=null,y=[],_=[],v=new dt,T=null,S=new Ke;S.layers.enable(1),S.viewport=new Ve;let E=new Ke;E.layers.enable(2),E.viewport=new Ve;let L=[S,E],M=new ll;M.layers.enable(1),M.layers.enable(2);let b=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let V=y[C];return V===void 0&&(V=new Rr,y[C]=V),V.getTargetRaySpace()},this.getControllerGrip=function(C){let V=y[C];return V===void 0&&(V=new Rr,y[C]=V),V.getGripSpace()},this.getHand=function(C){let V=y[C];return V===void 0&&(V=new Rr,y[C]=V),V.getHandSpace()};function D(C){let V=_.indexOf(C.inputSource);if(V===-1)return;let J=y[V];J!==void 0&&(J.update(C.inputSource,C.frame,h||o),J.dispatchEvent({type:C.type,data:C.inputSource}))}function Y(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",w);for(let C=0;C<y.length;C++){let V=_[C];V!==null&&(_[C]=null,y[C].disconnect(V))}b=null,N=null,t.setRenderTarget(g),d=null,f=null,u=null,s=null,m=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(C){h=C},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",w),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let V={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new xi(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,J=null,tt=null;x.depth&&(tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=x.stencil?Zs:Qi,J=x.stencil?ji:Ri);let et={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),m=new xi(f.textureWidth,f.textureHeight,{format:Bn,type:Ni,depthTexture:new ma(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let ct=t.properties.get(m);ct.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function w(C){for(let V=0;V<C.removed.length;V++){let J=C.removed[V],tt=_.indexOf(J);tt>=0&&(_[tt]=null,y[tt].disconnect(J))}for(let V=0;V<C.added.length;V++){let J=C.added[V],tt=_.indexOf(J);if(tt===-1){for(let ct=0;ct<y.length;ct++)if(ct>=_.length){_.push(J),tt=ct;break}else if(_[ct]===null){_[ct]=J,tt=ct;break}if(tt===-1)break}let et=y[tt];et&&et.connect(J)}}let U=new I,z=new I;function $(C,V,J){U.setFromMatrixPosition(V.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);let tt=U.distanceTo(z),et=V.projectionMatrix.elements,ct=J.projectionMatrix.elements,Z=et[14]/(et[10]-1),nt=et[14]/(et[10]+1),ft=(et[9]+1)/et[5],H=(et[9]-1)/et[5],Qt=(et[8]-1)/et[0],Mt=(ct[8]+1)/ct[0],Ct=Z*Qt,bt=Z*Mt,ae=tt/(-Qt+Mt),Bt=ae*-Qt;V.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(Bt),C.translateZ(ae),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert();let P=Z+ae,A=nt+ae,q=Ct-Bt,rt=bt+(tt-Bt),it=ft*nt/A*P,at=H*nt/A*P;C.projectionMatrix.makePerspective(q,rt,it,at,P,A),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}function F(C,V){V===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(V.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;M.near=E.near=S.near=C.near,M.far=E.far=S.far=C.far,(b!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),b=M.near,N=M.far);let V=C.parent,J=M.cameras;F(M,V);for(let tt=0;tt<J.length;tt++)F(J[tt],V);J.length===2?$(M,S,E):M.projectionMatrix.copy(S.projectionMatrix),k(C,M,V)};function k(C,V,J){J===null?C.matrix.copy(V.matrixWorld):(C.matrix.copy(J.matrixWorld),C.matrix.invert(),C.matrix.multiply(V.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(V.projectionMatrix),C.projectionMatrixInverse.copy(V.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Fr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(C){c=C,f!==null&&(f.fixedFoveation=C),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=C)};let G=null;function W(C,V){if(l=V.getViewerPose(h||o),p=V,l!==null){let J=l.views;d!==null&&(t.setRenderTargetFramebuffer(m,d.framebuffer),t.setRenderTarget(m));let tt=!1;J.length!==M.cameras.length&&(M.cameras.length=0,tt=!0);for(let et=0;et<J.length;et++){let ct=J[et],Z=null;if(d!==null)Z=d.getViewport(ct);else{let ft=u.getViewSubImage(f,ct);Z=ft.viewport,et===0&&(t.setRenderTargetTextures(m,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(m))}let nt=L[et];nt===void 0&&(nt=new Ke,nt.layers.enable(et),nt.viewport=new Ve,L[et]=nt),nt.matrix.fromArray(ct.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ct.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Z.x,Z.y,Z.width,Z.height),et===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),tt===!0&&M.cameras.push(nt)}}for(let J=0;J<y.length;J++){let tt=_[J],et=y[J];tt!==null&&et!==void 0&&et.update(tt,V,h||o)}G&&G(C,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let B=new _f;B.setAnimationLoop(W),this.setAnimationLoop=function(C){G=C},this.dispose=function(){}}};function L_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,xf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),l(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m).envMap;if(y&&(g.envMap.value=y,g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function l(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),T=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=v.length;S<E;S++){let L=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,b=L.length;M<b;M++){let N=L[M];if(d(N,S,M,T)===!0){let D=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],w=0;for(let U=0;U<Y.length;U++){let z=Y[U],$=x(z);typeof z=="number"||typeof z=="boolean"?(N.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+w,N.__data)):z.isMatrix3?(N.__data[0]=z.elements[0],N.__data[1]=z.elements[1],N.__data[2]=z.elements[2],N.__data[3]=0,N.__data[4]=z.elements[3],N.__data[5]=z.elements[4],N.__data[6]=z.elements[5],N.__data[7]=0,N.__data[8]=z.elements[6],N.__data[9]=z.elements[7],N.__data[10]=z.elements[8],N.__data[11]=0):(z.toArray(N.__data,w),w+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,T){let S=y.value,E=_+"_"+v;if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:T[E]=S.clone(),!0;{let L=T[E];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return T[E]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function p(y){let _=y.uniforms,v=0,T=16;for(let E=0,L=_.length;E<L;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,N=M.length;b<N;b++){let D=M[b],Y=Array.isArray(D.value)?D.value:[D.value];for(let w=0,U=Y.length;w<U;w++){let z=Y[w],$=x(z),F=v%T;F!==0&&T-F<$.boundary&&(v+=T-F),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=$.storage}}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Br=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),p=new Int32Array(4),x=null,g=null,m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ge,this._useLegacyLights=!1,this.toneMapping=Di,this.toneMappingExposure=1;let _=this,v=!1,T=0,S=0,E=null,L=-1,M=null,b=new Ve,N=new Ve,D=null,Y=new Ft(0),w=0,U=e.width,z=e.height,$=1,F=null,k=null,G=new Ve(0,0,U,z),W=new Ve(0,0,U,z),B=!1,C=new zr,V=!1,J=!1,tt=null,et=new te,ct=new dt,Z=new I,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ft(){return E===null?$:1}let H=n;function Qt(R,X){for(let j=0;j<R.length;j++){let Q=R[j],K=e.getContext(Q,X);if(K!==null)return K}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",mt,!1),H===null){let X=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&X.shift(),H=Qt(X,R),H===null)throw Qt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Mt,Ct,bt,ae,Bt,P,A,q,rt,it,at,Et,pt,vt,Nt,qt,ot,se,Kt,kt,Pt,wt,Wt,ne;function Se(){Mt=new jg(H),Ct=new qg(H,Mt,t),Mt.init(Ct),wt=new P_(H,Mt,Ct),bt=new C_(H,Mt,Ct),ae=new ex(H),Bt=new g_,P=new R_(H,Mt,bt,Bt,Ct,wt,ae),A=new Zg(_),q=new Kg(_),rt=new lm(H,Ct),Wt=new Wg(H,Mt,rt,Ct),it=new Qg(H,rt,ae,Wt),at=new rx(H,it,rt,ae),Kt=new sx(H,Ct,P),qt=new Yg(Bt),Et=new m_(_,A,q,Mt,Ct,Wt,qt),pt=new L_(_,Bt),vt=new __,Nt=new w_(Mt,Ct),se=new Hg(_,A,q,bt,at,f,c),ot=new A_(_,at,Ct),ne=new U_(H,ae,Ct,bt),kt=new Xg(H,Mt,ae,Ct),Pt=new tx(H,Mt,ae,Ct),ae.programs=Et.programs,_.capabilities=Ct,_.extensions=Mt,_.properties=Bt,_.renderLists=vt,_.shadowMap=ot,_.state=bt,_.info=ae}Se();let Jt=new hl(_,H);this.xr=Jt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(U,z,!1))},this.getSize=function(R){return R.set(U,z)},this.setSize=function(R,X,j=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,z=X,e.width=Math.floor(R*$),e.height=Math.floor(X*$),j===!0&&(e.style.width=R+"px",e.style.height=X+"px"),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(U*$,z*$).floor()},this.setDrawingBufferSize=function(R,X,j){U=R,z=X,$=j,e.width=Math.floor(R*j),e.height=Math.floor(X*j),this.setViewport(0,0,R,X)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(G)},this.setViewport=function(R,X,j,Q){R.isVector4?G.set(R.x,R.y,R.z,R.w):G.set(R,X,j,Q),bt.viewport(b.copy(G).multiplyScalar($).floor())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,X,j,Q){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,X,j,Q),bt.scissor(N.copy(W).multiplyScalar($).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(R){bt.setScissorTest(B=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){k=R},this.getClearColor=function(R){return R.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(R=!0,X=!0,j=!0){let Q=0;if(R){let K=!1;if(E!==null){let yt=E.texture.format;K=yt===hf||yt===lf||yt===cf}if(K){let yt=E.texture.type,Rt=yt===Ni||yt===Ri||yt===Ul||yt===ji||yt===of||yt===af,Ut=se.getClearColor(),zt=se.getClearAlpha(),Yt=Ut.r,Vt=Ut.g,Ht=Ut.b;Rt?(d[0]=Yt,d[1]=Vt,d[2]=Ht,d[3]=zt,H.clearBufferuiv(H.COLOR,0,d)):(p[0]=Yt,p[1]=Vt,p[2]=Ht,p[3]=zt,H.clearBufferiv(H.COLOR,0,p))}else Q|=H.COLOR_BUFFER_BIT}X&&(Q|=H.DEPTH_BUFFER_BIT),j&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),vt.dispose(),Nt.dispose(),Bt.dispose(),A.dispose(),q.dispose(),at.dispose(),Wt.dispose(),ne.dispose(),Et.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",sn),Jt.removeEventListener("sessionend",he),tt&&(tt.dispose(),tt=null),rn.stop()};function ht(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let R=ae.autoReset,X=ot.enabled,j=ot.autoUpdate,Q=ot.needsUpdate,K=ot.type;Se(),ae.autoReset=R,ot.enabled=X,ot.autoUpdate=j,ot.needsUpdate=Q,ot.type=K}function mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){let X=R.target;X.removeEventListener("dispose",gt),Ot(X)}function Ot(R){It(R),Bt.remove(R)}function It(R){let X=Bt.get(R).programs;X!==void 0&&(X.forEach(function(j){Et.releaseProgram(j)}),R.isShaderMaterial&&Et.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,j,Q,K,yt){X===null&&(X=nt);let Rt=K.isMesh&&K.matrixWorld.determinant()<0,Ut=Ed(R,X,j,Q,K);bt.setMaterial(Q,Rt);let zt=j.index,Yt=1;if(Q.wireframe===!0){if(zt=it.getWireframeAttribute(j),zt===void 0)return;Yt=2}let Vt=j.drawRange,Ht=j.attributes.position,Ae=Vt.start*Yt,mn=(Vt.start+Vt.count)*Yt;yt!==null&&(Ae=Math.max(Ae,yt.start*Yt),mn=Math.min(mn,(yt.start+yt.count)*Yt)),zt!==null?(Ae=Math.max(Ae,0),mn=Math.min(mn,zt.count)):Ht!=null&&(Ae=Math.max(Ae,0),mn=Math.min(mn,Ht.count));let Be=mn-Ae;if(Be<0||Be===1/0)return;Wt.setup(K,Q,Ut,j,zt);let ai,ye=kt;if(zt!==null&&(ai=rt.get(zt),ye=Pt,ye.setIndex(ai)),K.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*ft()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(K.isLine){let $t=Q.linewidth;$t===void 0&&($t=1),bt.setLineWidth($t*ft()),K.isLineSegments?ye.setMode(H.LINES):K.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else K.isPoints?ye.setMode(H.POINTS):K.isSprite&&ye.setMode(H.TRIANGLES);if(K.isBatchedMesh)ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)ye.renderInstances(Ae,Be,K.count);else if(j.isInstancedBufferGeometry){let $t=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ic=Math.min(j.instanceCount,$t);ye.renderInstances(Ae,Be,ic)}else ye.render(Ae,Be)};function ce(R,X,j){R.transparent===!0&&R.side===xe&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,mo(R,X,j),R.side=Fi,R.needsUpdate=!0,mo(R,X,j),R.side=xe):mo(R,X,j)}this.compile=function(R,X,j=null){j===null&&(j=R),g=Nt.get(j),g.init(),y.push(g),j.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),R!==j&&R.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights(_._useLegacyLights);let Q=new Set;return R.traverse(function(K){let yt=K.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let Ut=yt[Rt];ce(Ut,j,K),Q.add(Ut)}else ce(yt,j,K),Q.add(yt)}),y.pop(),g=null,Q},this.compileAsync=function(R,X,j=null){let Q=this.compile(R,X,j);return new Promise(K=>{function yt(){if(Q.forEach(function(Rt){Bt.get(Rt).currentProgram.isReady()&&Q.delete(Rt)}),Q.size===0){K(R);return}setTimeout(yt,10)}Mt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let le=null;function ze(R){le&&le(R)}function sn(){rn.stop()}function he(){rn.start()}let rn=new _f;rn.setAnimationLoop(ze),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(R){le=R,Jt.setAnimationLoop(R),R===null?rn.stop():rn.start()},Jt.addEventListener("sessionstart",sn),Jt.addEventListener("sessionend",he),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(X),X=Jt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,X,E),g=Nt.get(R,y.length),g.init(),y.push(g),et.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),C.setFromProjectionMatrix(et),J=this.localClippingEnabled,V=qt.init(this.clippingPlanes,J),x=vt.get(R,m.length),x.init(),m.push(x),qn(R,X,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(F,k),this.info.render.frame++,V===!0&&qt.beginShadows();let j=g.state.shadowsArray;if(ot.render(j,R,X),V===!0&&qt.endShadows(),this.info.autoReset===!0&&this.info.reset(),se.render(x,R),g.setupLights(_._useLegacyLights),X.isArrayCamera){let Q=X.cameras;for(let K=0,yt=Q.length;K<yt;K++){let Rt=Q[K];dh(x,R,Rt,Rt.viewport)}}else dh(x,R,X);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,X),Wt.resetDefaultState(),L=-1,M=null,y.pop(),y.length>0?g=y[y.length-1]:g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function qn(R,X,j,Q){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||C.intersectsSprite(R)){Q&&Z.setFromMatrixPosition(R.matrixWorld).applyMatrix4(et);let Rt=at.update(R),Ut=R.material;Ut.visible&&x.push(R,Rt,Ut,j,Z.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||C.intersectsObject(R))){let Rt=at.update(R),Ut=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Z.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Z.copy(Rt.boundingSphere.center)),Z.applyMatrix4(R.matrixWorld).applyMatrix4(et)),Array.isArray(Ut)){let zt=Rt.groups;for(let Yt=0,Vt=zt.length;Yt<Vt;Yt++){let Ht=zt[Yt],Ae=Ut[Ht.materialIndex];Ae&&Ae.visible&&x.push(R,Rt,Ae,j,Z.z,Ht)}}else Ut.visible&&x.push(R,Rt,Ut,j,Z.z,null)}}let yt=R.children;for(let Rt=0,Ut=yt.length;Rt<Ut;Rt++)qn(yt[Rt],X,j,Q)}function dh(R,X,j,Q){let K=R.opaque,yt=R.transmissive,Rt=R.transparent;g.setupLightsView(j),V===!0&&qt.setGlobalState(_.clippingPlanes,j),yt.length>0&&Td(K,yt,X,j),Q&&bt.viewport(b.copy(Q)),K.length>0&&po(K,X,j),yt.length>0&&po(yt,X,j),Rt.length>0&&po(Rt,X,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Td(R,X,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let yt=Ct.isWebGL2;tt===null&&(tt=new xi(1,1,{generateMipmaps:!0,type:Mt.has("EXT_color_buffer_half_float")?Nr:Ni,minFilter:Dr,samples:yt?4:0})),_.getDrawingBufferSize(ct),yt?tt.setSize(ct.x,ct.y):tt.setSize(sa(ct.x),sa(ct.y));let Rt=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(Y),w=_.getClearAlpha(),w<1&&_.setClearColor(16777215,.5),_.clear();let Ut=_.toneMapping;_.toneMapping=Di,po(R,j,Q),P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt);let zt=!1;for(let Yt=0,Vt=X.length;Yt<Vt;Yt++){let Ht=X[Yt],Ae=Ht.object,mn=Ht.geometry,Be=Ht.material,ai=Ht.group;if(Be.side===xe&&Ae.layers.test(Q.layers)){let ye=Be.side;Be.side=fn,Be.needsUpdate=!0,ph(Ae,j,Q,mn,Be,ai),Be.side=ye,Be.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(tt),P.updateRenderTargetMipmap(tt)),_.setRenderTarget(Rt),_.setClearColor(Y,w),_.toneMapping=Ut}function po(R,X,j){let Q=X.isScene===!0?X.overrideMaterial:null;for(let K=0,yt=R.length;K<yt;K++){let Rt=R[K],Ut=Rt.object,zt=Rt.geometry,Yt=Q===null?Rt.material:Q,Vt=Rt.group;Ut.layers.test(j.layers)&&ph(Ut,X,j,zt,Yt,Vt)}}function ph(R,X,j,Q,K,yt){R.onBeforeRender(_,X,j,Q,K,yt),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(_,X,j,Q,R,yt),K.transparent===!0&&K.side===xe&&K.forceSinglePass===!1?(K.side=fn,K.needsUpdate=!0,_.renderBufferDirect(j,X,Q,K,R,yt),K.side=Fi,K.needsUpdate=!0,_.renderBufferDirect(j,X,Q,K,R,yt),K.side=xe):_.renderBufferDirect(j,X,Q,K,R,yt),R.onAfterRender(_,X,j,Q,K,yt)}function mo(R,X,j){X.isScene!==!0&&(X=nt);let Q=Bt.get(R),K=g.state.lights,yt=g.state.shadowsArray,Rt=K.state.version,Ut=Et.getParameters(R,K.state,yt,X,j),zt=Et.getProgramCacheKey(Ut),Yt=Q.programs;Q.environment=R.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(R.isMeshStandardMaterial?q:A).get(R.envMap||Q.environment),Yt===void 0&&(R.addEventListener("dispose",gt),Yt=new Map,Q.programs=Yt);let Vt=Yt.get(zt);if(Vt!==void 0){if(Q.currentProgram===Vt&&Q.lightsStateVersion===Rt)return gh(R,Ut),Vt}else Ut.uniforms=Et.getUniforms(R),R.onBuild(j,Ut,_),R.onBeforeCompile(Ut,_),Vt=Et.acquireProgram(Ut,zt),Yt.set(zt,Vt),Q.uniforms=Ut.uniforms;let Ht=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=qt.uniform),gh(R,Ut),Q.needsLights=Cd(R),Q.lightsStateVersion=Rt,Q.needsLights&&(Ht.ambientLightColor.value=K.state.ambient,Ht.lightProbe.value=K.state.probe,Ht.directionalLights.value=K.state.directional,Ht.directionalLightShadows.value=K.state.directionalShadow,Ht.spotLights.value=K.state.spot,Ht.spotLightShadows.value=K.state.spotShadow,Ht.rectAreaLights.value=K.state.rectArea,Ht.ltc_1.value=K.state.rectAreaLTC1,Ht.ltc_2.value=K.state.rectAreaLTC2,Ht.pointLights.value=K.state.point,Ht.pointLightShadows.value=K.state.pointShadow,Ht.hemisphereLights.value=K.state.hemi,Ht.directionalShadowMap.value=K.state.directionalShadowMap,Ht.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ht.spotShadowMap.value=K.state.spotShadowMap,Ht.spotLightMatrix.value=K.state.spotLightMatrix,Ht.spotLightMap.value=K.state.spotLightMap,Ht.pointShadowMap.value=K.state.pointShadowMap,Ht.pointShadowMatrix.value=K.state.pointShadowMatrix),Q.currentProgram=Vt,Q.uniformsList=null,Vt}function mh(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=Xs.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function gh(R,X){let j=Bt.get(R);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Ed(R,X,j,Q,K){X.isScene!==!0&&(X=nt),P.resetTextureUnits();let yt=X.fog,Rt=Q.isMeshStandardMaterial?X.environment:null,Ut=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gi,zt=(Q.isMeshStandardMaterial?q:A).get(Q.envMap||Rt),Yt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Vt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!j.morphAttributes.position,Ae=!!j.morphAttributes.normal,mn=!!j.morphAttributes.color,Be=Di;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Be=_.toneMapping);let ai=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=ai!==void 0?ai.length:0,$t=Bt.get(Q),ic=g.state.lights;if(V===!0&&(J===!0||R!==M)){let Sn=R===M&&Q.id===L;qt.setState(Q,R,Sn)}let we=!1;Q.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==ic.state.version||$t.outputColorSpace!==Ut||K.isBatchedMesh&&$t.batching===!1||!K.isBatchedMesh&&$t.batching===!0||K.isInstancedMesh&&$t.instancing===!1||!K.isInstancedMesh&&$t.instancing===!0||K.isSkinnedMesh&&$t.skinning===!1||!K.isSkinnedMesh&&$t.skinning===!0||K.isInstancedMesh&&$t.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&$t.instancingColor===!1&&K.instanceColor!==null||$t.envMap!==zt||Q.fog===!0&&$t.fog!==yt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==qt.numPlanes||$t.numIntersection!==qt.numIntersection)||$t.vertexAlphas!==Yt||$t.vertexTangents!==Vt||$t.morphTargets!==Ht||$t.morphNormals!==Ae||$t.morphColors!==mn||$t.toneMapping!==Be||Ct.isWebGL2===!0&&$t.morphTargetsCount!==ye)&&(we=!0):(we=!0,$t.__version=Q.version);let Hi=$t.currentProgram;we===!0&&(Hi=mo(Q,X,K));let xh=!1,xr=!1,sc=!1,Ze=Hi.getUniforms(),Wi=$t.uniforms;if(bt.useProgram(Hi.program)&&(xh=!0,xr=!0,sc=!0),Q.id!==L&&(L=Q.id,xr=!0),xh||M!==R){Ze.setValue(H,"projectionMatrix",R.projectionMatrix),Ze.setValue(H,"viewMatrix",R.matrixWorldInverse);let Sn=Ze.map.cameraPosition;Sn!==void 0&&Sn.setValue(H,Z.setFromMatrixPosition(R.matrixWorld)),Ct.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,xr=!0,sc=!0)}if(K.isSkinnedMesh){Ze.setOptional(H,K,"bindMatrix"),Ze.setOptional(H,K,"bindMatrixInverse");let Sn=K.skeleton;Sn&&(Ct.floatVertexTextures?(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ze.setValue(H,"boneTexture",Sn.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Ze.setOptional(H,K,"batchingTexture"),Ze.setValue(H,"batchingTexture",K._matricesTexture,P));let rc=j.morphAttributes;if((rc.position!==void 0||rc.normal!==void 0||rc.color!==void 0&&Ct.isWebGL2===!0)&&Kt.update(K,j,Hi),(xr||$t.receiveShadow!==K.receiveShadow)&&($t.receiveShadow=K.receiveShadow,Ze.setValue(H,"receiveShadow",K.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Wi.envMap.value=zt,Wi.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),xr&&(Ze.setValue(H,"toneMappingExposure",_.toneMappingExposure),$t.needsLights&&Ad(Wi,sc),yt&&Q.fog===!0&&pt.refreshFogUniforms(Wi,yt),pt.refreshMaterialUniforms(Wi,Q,$,z,tt),Xs.upload(H,mh($t),Wi,P)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Xs.upload(H,mh($t),Wi,P),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ze.setValue(H,"center",K.center),Ze.setValue(H,"modelViewMatrix",K.modelViewMatrix),Ze.setValue(H,"normalMatrix",K.normalMatrix),Ze.setValue(H,"modelMatrix",K.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Sn=Q.uniformsGroups;for(let oc=0,Rd=Sn.length;oc<Rd;oc++)if(Ct.isWebGL2){let _h=Sn[oc];ne.update(_h,Hi),ne.bind(_h,Hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hi}function Ad(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function Cd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,X,j){Bt.get(R.texture).__webglTexture=X,Bt.get(R.depthTexture).__webglTexture=j;let Q=Bt.get(R);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||Mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,X){let j=Bt.get(R);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,j=0){E=R,T=X,S=j;let Q=!0,K=null,yt=!1,Rt=!1;if(R){let zt=Bt.get(R);zt.__useDefaultFramebuffer!==void 0?(bt.bindFramebuffer(H.FRAMEBUFFER,null),Q=!1):zt.__webglFramebuffer===void 0?P.setupRenderTarget(R):zt.__hasExternalTextures&&P.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);let Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Rt=!0);let Vt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[X])?K=Vt[X][j]:K=Vt[X],yt=!0):Ct.isWebGL2&&R.samples>0&&P.useMultisampledRTT(R)===!1?K=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?K=Vt[j]:K=Vt,b.copy(R.viewport),N.copy(R.scissor),D=R.scissorTest}else b.copy(G).multiplyScalar($).floor(),N.copy(W).multiplyScalar($).floor(),D=B;if(bt.bindFramebuffer(H.FRAMEBUFFER,K)&&Ct.drawBuffers&&Q&&bt.drawBuffers(R,K),bt.viewport(b),bt.scissor(N),bt.setScissorTest(D),yt){let zt=Bt.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,zt.__webglTexture,j)}else if(Rt){let zt=Bt.get(R.texture),Yt=X||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,j||0,Yt)}L=-1},this.readRenderTargetPixels=function(R,X,j,Q,K,yt,Rt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ut=Ut[Rt]),Ut){bt.bindFramebuffer(H.FRAMEBUFFER,Ut);try{let zt=R.texture,Yt=zt.format,Vt=zt.type;if(Yt!==Bn&&wt.convert(Yt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Vt===Nr&&(Mt.has("EXT_color_buffer_half_float")||Ct.isWebGL2&&Mt.has("EXT_color_buffer_float"));if(Vt!==Ni&&wt.convert(Vt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Vt===Pi&&(Ct.isWebGL2||Mt.has("OES_texture_float")||Mt.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-Q&&j>=0&&j<=R.height-K&&H.readPixels(X,j,Q,K,wt.convert(Yt),wt.convert(Vt),yt)}finally{let zt=E!==null?Bt.get(E).__webglFramebuffer:null;bt.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.copyFramebufferToTexture=function(R,X,j=0){let Q=Math.pow(2,-j),K=Math.floor(X.image.width*Q),yt=Math.floor(X.image.height*Q);P.setTexture2D(X,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,R.x,R.y,K,yt),bt.unbindTexture()},this.copyTextureToTexture=function(R,X,j,Q=0){let K=X.image.width,yt=X.image.height,Rt=wt.convert(j.format),Ut=wt.convert(j.type);P.setTexture2D(j,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,j.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,j.unpackAlignment),X.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Q,R.x,R.y,K,yt,Rt,Ut,X.image.data):X.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Q,R.x,R.y,X.mipmaps[0].width,X.mipmaps[0].height,Rt,X.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,Q,R.x,R.y,Rt,Ut,X.image),Q===0&&j.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,X,j,Q,K=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=R.max.x-R.min.x+1,Rt=R.max.y-R.min.y+1,Ut=R.max.z-R.min.z+1,zt=wt.convert(Q.format),Yt=wt.convert(Q.type),Vt;if(Q.isData3DTexture)P.setTexture3D(Q,0),Vt=H.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)P.setTexture2DArray(Q,0),Vt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ht=H.getParameter(H.UNPACK_ROW_LENGTH),Ae=H.getParameter(H.UNPACK_IMAGE_HEIGHT),mn=H.getParameter(H.UNPACK_SKIP_PIXELS),Be=H.getParameter(H.UNPACK_SKIP_ROWS),ai=H.getParameter(H.UNPACK_SKIP_IMAGES),ye=j.isCompressedTexture?j.mipmaps[K]:j.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,ye.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ye.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,R.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,R.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,R.min.z),j.isDataTexture||j.isData3DTexture?H.texSubImage3D(Vt,K,X.x,X.y,X.z,yt,Rt,Ut,zt,Yt,ye.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),H.compressedTexSubImage3D(Vt,K,X.x,X.y,X.z,yt,Rt,Ut,zt,ye.data)):H.texSubImage3D(Vt,K,X.x,X.y,X.z,yt,Rt,Ut,zt,Yt,ye),H.pixelStorei(H.UNPACK_ROW_LENGTH,Ht),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ae),H.pixelStorei(H.UNPACK_SKIP_PIXELS,mn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Be),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ai),K===0&&Q.generateMipmaps&&H.generateMipmap(Vt),bt.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){T=0,S=0,E=null,bt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Dl?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===Fa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ge?ts:ff}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ts?ge:gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ul=class extends Br{};ul.prototype.isWebGL1Renderer=!0;var ga=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new I,kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new de(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vr=class extends Kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,br=new I,Fs=new I,Os=new I,zs=new dt,Sr=new dt,wf=new te,zo=new I,wr=new I,Bo=new I,Bu=new dt,Fc=new dt,ku=new dt,_a=class extends pe{constructor(t=new Vr){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new jt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xa(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new kr(n,3,0,!1)),Ns.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ko(zo.set(-.5,-.5,0),Os,o,Fs,s,r),ko(wr.set(.5,-.5,0),Os,o,Fs,s,r),ko(Bo.set(.5,.5,0),Os,o,Fs,s,r),Bu.set(0,0),Fc.set(1,0),ku.set(1,1);let a=t.ray.intersectTriangle(zo,wr,Bo,!1,br);if(a===null&&(ko(wr.set(-.5,.5,0),Os,o,Fs,s,r),Fc.set(0,1),a=t.ray.intersectTriangle(zo,Bo,wr,!1,br),a===null))return;let c=t.ray.origin.distanceTo(br);c<t.near||c>t.far||e.push({distance:c,point:br.clone(),uv:Ii.getInterpolation(br,zo,wr,Bo,Bu,Fc,ku,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*zs.x-s*zs.y,Sr.y=s*zs.x+r*zs.y):Sr.copy(zs),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(wf)}var Gr=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new te,Vu=new te,Vo=[],Gu=new Cn,D_=new te,Tr=new Lt,Er=new $n,es=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,D_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Gu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Er.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Vu.multiplyMatrices(n,Bs),Tr.matrixWorld=Vu,Tr.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let c=Vo[o];c.instanceId=r,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Rn=class extends Kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hu=new I,Wu=new I,Xu=new te,Oc=new _i,Go=new $n,Ks=class extends pe{constructor(t=new jt,e=new Rn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Hu.fromBufferAttribute(e,s-1),Wu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Hu.distanceTo(Wu);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;Xu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=new I,l=new I,u=new I,f=new I,d=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let m=Math.max(0,o.start),y=Math.min(p.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=d){let T=p.getX(_),S=p.getX(_+1);if(h.fromBufferAttribute(g,T),l.fromBufferAttribute(g,S),Oc.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let L=t.ray.origin.distanceTo(f);L<t.near||L>t.far||e.push({distance:L,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let _=m,v=y-1;_<v;_+=d){if(h.fromBufferAttribute(g,_),l.fromBufferAttribute(g,_+1),Oc.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},qu=new I,Yu=new I,jn=class extends Ks{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qu.fromBufferAttribute(e,s),Yu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qu.distanceTo(Yu);t.setAttribute("lineDistance",new Dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vi=class extends An{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let l=n[s],f=n[s+1]-l,d=(o-l)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,c=new te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(qe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new dt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,d*=l,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ho=new I,zc=new Ol,Bc=new Ol,kc=new Ol,Wr=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),h=Ho);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(l),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),zc.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,p,x,g),Bc.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,p,x,g),kc.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,p,x,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),Bc.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),kc.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return n.set(zc.calc(c),Bc.calc(c),kc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function N_(i,t){let e=1-i;return e*e*t}function F_(i,t){return 2*(1-i)*i*t}function O_(i,t){return i*i*t}function Pr(i,t,e,n){return N_(i,t)+F_(i,e)+O_(i,n)}function z_(i,t){let e=1-i;return e*e*e*t}function B_(i,t){let e=1-i;return 3*e*e*i*t}function k_(i,t){return 3*(1-i)*i*i*t}function V_(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return z_(i,t)+B_(i,e)+k_(i,n)+V_(i,s)}var ya=class extends Pn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends Pn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Pn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Pn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Pn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Pn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(a,c.x,h.x,l.x,u.x),Zu(a,c.y,h.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Wr,CubicBezierCurve:ya,CubicBezierCurve3:dl,EllipseCurve:Hr,LineCurve:va,LineCurve3:pl,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:ba,SplineCurve:Sa}),gl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this}},wa=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new va(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ma(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ya(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let h=new Hr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Qe=class i extends jt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function y(){let v=new I,T=new I,S=0,E=(e-t)/n;for(let L=0;L<=r;L++){let M=[],b=L/r,N=b*(e-t)+t;for(let D=0;D<=s;D++){let Y=D/s,w=Y*c+a,U=Math.sin(w),z=Math.cos(w);T.x=N*U,T.y=-b*n+g,T.z=N*z,u.push(T.x,T.y,T.z),v.set(U,E,z).normalize(),f.push(v.x,v.y,v.z),d.push(Y,1-b),M.push(p++)}x.push(M)}for(let L=0;L<s;L++)for(let M=0;M<r;M++){let b=x[M][L],N=x[M+1][L],D=x[M+1][L+1],Y=x[M][L+1];l.push(b,N,Y),l.push(N,D,Y),S+=6}h.addGroup(m,S,0),m+=S}function _(v){let T=p,S=new dt,E=new I,L=0,M=v===!0?t:e,b=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let N=p;for(let D=0;D<=s;D++){let w=D/s*c+a,U=Math.cos(w),z=Math.sin(w);E.x=M*z,E.y=g*b,E.z=M*U,u.push(E.x,E.y,E.z),f.push(0,b,0),S.x=U*.5+.5,S.y=z*.5*b+.5,d.push(S.x,S.y),p++}for(let D=0;D<s;D++){let Y=T+D,w=N+D;v===!0?l.push(w,w+1,Y):l.push(w+1,w,Y),L+=3}h.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class i extends Qe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class i extends jt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),h(n),l(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new I,v=new I,T=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],v),d(e[S+2],T),c(_,v,T,y)}function c(y,_,v,T){let S=T+1,E=[];for(let L=0;L<=S;L++){E[L]=[];let M=y.clone().lerp(v,L/S),b=_.clone().lerp(v,L/S),N=S-L;for(let D=0;D<=N;D++)D===0&&L===S?E[L][D]=M:E[L][D]=M.clone().lerp(b,D/N)}for(let L=0;L<S;L++)for(let M=0;M<2*(S-L)-1;M++){let b=Math.floor(M/2);M%2===0?(f(E[L][b+1]),f(E[L+1][b]),f(E[L][b])):(f(E[L][b+1]),f(E[L+1][b+1]),f(E[L+1][b]))}}function h(y){let _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function l(){let y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=g(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;o.push(v,1-T)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],T=o[y+4],S=Math.max(_,v,T),E=Math.min(_,v,T);S>.9&&E<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){let y=new I,_=new I,v=new I,T=new I,S=new dt,E=new dt,L=new dt;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),T.copy(y).add(_).add(v).divideScalar(3);let N=g(T);x(S,b+0,y,N),x(E,b+2,_,N),x(L,b+4,v,N)}}function x(y,_,v,T){T<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wo=new I,Xo=new I,Vc=new I,qo=new Ii,Aa=class extends jt{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Hs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],l=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){o?(h[0]=o.getX(p),h[1]=o.getX(p+1),h[2]=o.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:x,b:g,c:m}=qo;if(x.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),qo.getNormal(Vc),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=u[y],T=u[_],S=qo[l[y]],E=qo[l[_]],L=`${v}_${T}`,M=`${T}_${v}`;M in f&&f[M]?(Vc.dot(f[M].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(E.x,E.y,E.z)),f[M]=null):L in f||(f[L]={index0:h[y],index1:h[_],normal:Vc.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];Wo.fromBufferAttribute(a,x),Xo.fromBufferAttribute(a,g),d.push(Wo.x,Wo.y,Wo.z),d.push(Xo.x,Xo.y,Xo.z)}this.setAttribute("position",new Dt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ns=class extends wa{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}},G_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,u,f,d;if(n&&(r=Y_(i,t,r,e)),i.length>80*e){a=h=i[0],c=l=i[1];for(let p=e;p<s;p+=e)u=i[p],f=i[p+1],u<a&&(a=u),f<c&&(c=f),u>h&&(h=u),f>l&&(l=f);d=Math.max(h-a,l-c),d=d!==0?32767/d:0}return Xr(r,o,e,a,c,d,0),o}};function Tf(i,t,e,n,s){let r,o;if(s===sy(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ju(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ju(r,i[r],i[r+1],o);return o&&za(o,o.next)&&(Yr(o),o=o.next),o}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(za(e,e.next)||ve(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&j_(i,n,s,r);let a=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?W_(i,n,s,r):H_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Yr(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=X_(is(i),t,e),Xr(i,t,e,n,s,r,2)):o===2&&q_(i,t,e,n,s,r):Xr(is(i),t,e,n,s,r,1);break}}}function H_(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,l=s<r?s<o?s:o:r<o?r:o,u=a<c?a<h?a:h:c<h?c:h,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>h?a:h:c>h?c:h,p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=f&&p.y>=u&&p.y<=d&&Gs(s,a,r,c,o,h,p.x,p.y)&&ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function W_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,u=r.y,f=o.y,d=a<c?a<h?a:h:c<h?c:h,p=l<u?l<f?l:f:u<f?u:f,x=a>c?a>h?a:h:c>h?c:h,g=l>u?l>f?l:f:u>f?u:f,m=xl(d,p,t,e,n),y=xl(x,g,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,l,c,u,h,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Gs(a,l,c,u,h,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Gs(a,l,c,u,h,f,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==o&&Gs(a,l,c,u,h,f,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function X_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!za(s,r)&&Ef(s,n,n.next,r)&&qr(s,r)&&qr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Yr(n),Yr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function q_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ey(o,a)){let c=Af(o,a);o=is(o,o.next),c=is(c,c.next),Xr(o,t,e,n,s,r,0),Xr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Y_(i,t,e,n){let s=[],r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Tf(i,a,c,n,!1),h===h.next&&(h.steiner=!0),s.push(ty(h));for(s.sort(Z_),r=0;r<s.length;r++)e=J_(s[r],e);return e}function Z_(i,t){return i.x-t.x}function J_(i,t){let e=$_(i,t);if(!e)return t;let n=Af(e,i);return is(n,n.next),is(e,e.next)}function $_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,h=s.y,l=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),qr(e,i)&&(u<l||u===l&&(e.x>s.x||e.x===s.x&&K_(s,e)))&&(s=e,l=u)),e=e.next;while(e!==a);return s}function K_(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function j_(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q_(s)}function Q_(i){let t,e,n,s,r,o,a,c,h=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(o>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ty(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ey(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ny(i,t)&&(qr(i,t)&&qr(t,i)&&iy(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||za(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function za(i,t){return i.x===t.x&&i.y===t.y}function Ef(i,t,e,n){let s=Zo(ve(i,t,e)),r=Zo(ve(i,t,n)),o=Zo(ve(e,n,i)),a=Zo(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Yo(i,e,t)||r===0&&Yo(i,n,t)||o===0&&Yo(e,i,n)||a===0&&Yo(e,t,n))}function Yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zo(i){return i>0?1:i<0?-1:0}function ny(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function iy(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){let e=new _l(i.i,i.x,i.y),n=new _l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=new _l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _l(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sy(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$u(t),Ku(n,t);let o=t.length;e.forEach($u);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ku(n,e[c]);let a=G_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends Ea{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ca=class i extends Ea{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ra=class i extends jt{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],l=[],u=t,f=(e-t)/s,d=new I,p=new dt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,l.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,v=y+n+1,T=y+n+2,S=y+1;a.push(_,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qs=class i extends jt{constructor(t=new ns([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let l=0;l<t.length;l++)h(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(o,2));function h(l){let u=s.length/3,f=l.extractPoints(e),d=f.shape,p=f.holes;Lr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];Lr.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=Lr.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];d=d.concat(y)}for(let g=0,m=d.length;g<m;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],_=y[0]+u,v=y[1]+u,T=y[2]+u;n.push(_,v,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ry(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ry(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Pa=class i extends jt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+v,1-_),y.push(h++)}l.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let _=l[m][y+1],v=l[m][y],T=l[m+1][y],S=l[m+1][y+1];(m!==0||o>0)&&d.push(_,v,S),(m!==n-1||c<Math.PI)&&d.push(v,T,S)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Bi=class i extends jt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],l=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),l.x=t*Math.cos(x),l.y=t*Math.sin(x),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(p/s),h.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ia=class i extends jt{constructor(t=new ba(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,c=new I,h=new dt,l=new I,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){l=t.getPointAt(_/e,l);let v=o.normals[_],T=o.binormals[_];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,L=Math.sin(E),M=-Math.cos(E);c.x=M*v.x+L*T.x,c.y=M*v.y+L*T.y,c.z=M*v.z+L*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let T=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),E=(s+1)*_+v,L=(s+1)*(_-1)+v;p.push(T,S,L),p.push(S,E,L)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)h.x=_/e,h.y=v/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var La=class extends Kn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ft(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Pe=class extends Kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tr=class extends Rn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Jo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kh:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kh:o=t,c=2*n-e;break;case jh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let h=(n-e)*.5,l=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-n),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=m*o[l+T]+y*o[h+T]+_*o[c+T]+v*o[u+T];return r}},vl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,l=(n-e)/(s-e),u=1-l;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[c+f]*l;return r}},Ml=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(e,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&oy(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],l=t[a+1];if(h!==l&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Qo;var ss=class extends kn{};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=jo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends kn{};bl.prototype.ValueTypeName="color";var Sl=class extends kn{};Sl.prototype.ValueTypeName="number";var wl=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),h=t*a;for(let l=h+a;h!==l;h+=4)_n.slerpFlat(r,0,o,h-a,o,h,c);return r}},Zr=class extends kn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.DefaultInterpolation=Qo;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends kn{};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=jo;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends kn{};Tl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return p}return null}}},ay=new El,Al=class{constructor(t){this.manager=t!==void 0?t:ay,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},nr=class extends Ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gc=new te,ju=new I,Qu=new I,Cl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),Gc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rl=class extends Cl{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zl="\\[\\]\\.:\\/",cy=new RegExp("["+zl+"]","g"),Bl="[^"+zl+"]",ly="[^"+zl.replace("\\.","")+"]",hy=/((?:WC+[\/:])*)/.source.replace("WC",Bl),uy=/(WCOD+)?/.source.replace("WCOD",ly),fy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),dy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),py=new RegExp("^"+hy+uy+fy+dy+"$"),my=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cy,"")}static parseTrackName(t){let e=py.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);my.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===h){h=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Pl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hv=new Float32Array(1);var Da=class{constructor(t,e,n=0,s=1/0){this.ray=new _i(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Il(t,this,n,e),n.sort(tf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Il(t[s],this,n,e);return n.sort(tf),n}};function tf(i,t){return i.distance-t.distance}function Il(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Il(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var $r=[{x:-8,z:0,name:"\u949F\u697C\u7ACB\u9762",action:"\u62CD\u6444\u949F\u697C",hint:"\u5728\u949F\u697C\u524D\u7684\u8857\u53E3\u505C\u8F66\uFF0C\u6536\u5F55\u4E00\u5F20\u7ACB\u9762\u7167\u3002"},{x:6,z:0,mapX:0,name:"\u77F3\u677F\u5DF7\u51F8\u53F0",action:"\u91C7\u96C6\u8F6E\u8FF9",hint:"\u6CBF\u8857\u5411\u4E1C\u9A76\u8FC7\u6D45\u8272\u77F3\u677F\uFF0C\u8BA9\u4E00\u4FA7\u5C65\u5E26\u538B\u4E0A\u51F8\u53F0\u3002"},{x:8,z:15.5,name:"\u55B7\u6CC9\u5E7F\u573A",action:"\u5F00\u59CB\u73AF\u89C6",hint:"\u5728\u5E7F\u573A\u5357\u4FA7\u505C\u4E0B\uFF0C\u4F9D\u6B21\u91C7\u96C6\u4E09\u4E2A\u65B9\u5411\u7684\u666F\u89C2\u3002"}],Kr={x:-26,z:0,a:0},Jr={x:-6,z:0},kl="fieldworks.survey.active.v1",Cf="fieldworks.survey.sheet.v1",Rf=i=>Math.floor(i/60)+":"+String(Math.floor(i)%60).padStart(2,"0");function Pf(i,t){try{let e=JSON.parse(window[t].getItem(i));if(!e||!Number.isInteger(e.step)||e.step<0||e.step>3||!Array.isArray(e.trace)||!e.trace.length||!e.last||!Array.isArray(e.photos)||!Array.isArray(e.models)||!e.models.every(n=>typeof n=="string")||!Number.isFinite(e.distance)||!Number.isFinite(e.elapsed)||![e.last.x,e.last.z,e.last.a].every(Number.isFinite)||e.photos.some(n=>typeof n?.src!="string"||!n.src.startsWith("data:image/jpeg;base64,")))return null;if(e.clip){let n={atlas:6,ft:9,sherman:6,type59:5,abrams:7}[e.clip.id];if(!n||![0,1].includes(e.clip.side)||!Array.isArray(e.clip.frames)||e.clip.frames.length<2||e.clip.frames.length>400||e.clip.frames.some(s=>![s.t,s.pitch,s.roll,s.x,s.z,s.a,s.base,s.speed].every(Number.isFinite)||s.travel?.length!==2||s.offsets?.length!==2||s.offsets.some(r=>r.length!==n)))return null}return e}catch{return null}}function Vl(i,t,e){try{t?window[e].setItem(i,JSON.stringify(t)):window[e].removeItem(i)}catch{}}var gy=[[-15,-15,14,12],[-4,-2.7,9,5.4],[3,3,10,10]];function Gl(i,t,e,n){gy.forEach(([s,r,o,a],c)=>{if(c<n)return;let h=t(s),l=e(r),u=t(s+o)-h,f=e(r+a)-l;i.save(),i.beginPath(),i.rect(h,l,u,f),i.clip(),i.fillStyle="#dedac7",i.fill(),i.strokeStyle="#b3b49f",i.lineWidth=.9,i.beginPath();for(let d=-f;d<u;d+=7)i.moveTo(h+d,l+f),i.lineTo(h+d+f,l);i.stroke(),i.restore()})}function If(i,t){let e=i.getContext("2d"),n=i.width,s=i.height,r=Math.min((n-60)/64,(s-38)/37),o=h=>n/2+(h+2)*r,a=h=>s/2+(h-1)*r,c=(h,l,u,f,d)=>{e.fillStyle=d,e.fillRect(o(h),a(l),u*r,f*r)};e.fillStyle="#e5e3d2",e.fillRect(0,0,n,s),e.save();for(let h=-48;h<=48;h+=16)c(h-2.8,-48,5.6,96,"#f6f3e8"),c(-48,h-2.8,96,5.6,"#f6f3e8");for(let h=-40;h<=40;h+=16)for(let l=-40;l<=40;l+=16){if(h===8&&l===8){c(3.1,3.1,9.8,9.8,"#bcc9ad"),e.fillStyle="#829b88",e.beginPath(),e.arc(o(8),a(8),r*1.6,0,Math.PI*2),e.fill();continue}c(h-3.1,l-2.9,6.2,5.8,"#a9b4a0"),e.strokeStyle="#82917f",e.lineWidth=.8,e.strokeRect(o(h-3.1),a(l-2.9),6.2*r,5.8*r),c(h-2.5,l-2.1,1.6,.8,"#92a08d")}e.lineWidth=1;for(let h=-32;h<=32;h+=16)for(let l=-32;l<=32;l+=16){for(let u of[5.2,8.6])c(h+u,l-.07,1.7,.14,"#c8b58b"),c(h-.07,l+u,.14,1.7,"#c8b58b");for(let u=0;u<5;u++)c(h+3.2,l-2.1+u*.85,.66,.29,"#d1cdb9"),c(h-2.1+u*.85,l+3.2,.29,.66,"#d1cdb9");for(let u of[0,1]){let f=h+4.35,d=l+5.4+u*2.1;e.fillStyle="#91a38c",e.beginPath(),e.arc(o(f),a(d),r*.48,0,Math.PI*2),e.fill()}}e.strokeStyle="#80917a2e",e.beginPath();for(let h=-32;h<36;h+=4)for(let l=-24;l<24;l+=4){let u=o(h),f=a(l);e.moveTo(u-1.8,f),e.lineTo(u+1.8,f),e.moveTo(u,f-1.8),e.lineTo(u,f+1.8)}e.stroke(),Gl(e,o,a,t?.step??0),e.setLineDash([4,6]),e.lineWidth=2,e.strokeStyle="#8d9686",e.beginPath(),e.moveTo(o(Kr.x),a(0));for(let h of $r)e.lineTo(o(h.mapX??h.x),a(h.z));e.stroke(),e.setLineDash([]),t?.trace.length&&(e.strokeStyle="#b75d34",e.lineWidth=3.5,e.lineJoin="round",e.beginPath(),t.trace.forEach(([h,l],u)=>u?e.lineTo(o(h),a(l)):e.moveTo(o(h),a(l))),e.stroke());for(let[h,l]of $r.entries()){let u=h<(t?.step??0),f=o(l.mapX??l.x),d=a(l.z);e.fillStyle=u?"#385e4e":"#f8f4e6",e.strokeStyle=u?"#385e4e":"#a86840",e.lineWidth=2,e.beginPath(),e.arc(f,d,11,0,Math.PI*2),e.fill(),e.stroke(),e.font="bold 12px monospace",e.textAlign="center",e.fillStyle=u?"#fff8e5":"#865233",e.fillText(String(h+1),f,d+4)}e.textAlign="left",e.font="bold 13px sans-serif",e.fillStyle="#394e41",e.fillText("\u949F\u697C",o(-12),a(-4)),e.fillText("\u77F3\u677F\u5DF7",o(-3),a(-4)),e.fillText("\u55B7\u6CC9\u5E7F\u573A",o(6),a(5)),e.fillStyle="#566858",e.font="12px monospace",e.fillText("N \u2191",n-35,19),e.fillRect(14,s-21,8*r,2),e.fillText("8 m",14,s-6),e.restore()}function xy(i){return{step:0,last:{...Kr},trace:[[Kr.x,Kr.z]],distance:0,elapsed:0,models:[i],photos:[],clip:null,date:new Date().toLocaleDateString("zh-CN")}}function Lf({navigate:i,place:t,modelName:e,driveMode:n,inCity:s,photograph:r,replay:o,freeDrive:a,park:c,onDialog:h}){let l=B=>document.getElementById(B),u=l("field-book"),f=l("field-camera"),d=Pf(kl,"sessionStorage")||Pf(Cf,"localStorage"),p=!1,x=!1,g=!1,m=!1,y=0,_=[],v=null,T=!1,S=()=>!!d&&d.step<3,E=()=>$r[d?.step]||$r[0];function L(){S()&&Vl(kl,d,"sessionStorage")}function M(){let B=d?.step??0,C=S(),V=C&&p;l("field-progress").textContent=d?B===3?"\u5DF2\u5F52\u6863":B+" / 3 \u5DF2\u6D4B":"\u4E09\u7AD9\u57CE\u5E02\u59D4\u6258",l("field-enter").textContent=B===3?"\u67E5\u770B\u6D4B\u7ED8\u56FE":C?"\u6253\u5F00\u624B\u518C":"\u9886\u53D6\u6D4B\u7ED8\u56FE",l("field-hud").hidden=!V,l("field-hud-title").textContent=B+1+" / 3 \xB7 "+E().name,l("field-hud-action").textContent=x?E().action:"\u6D4B\u7ED8\u624B\u518C",l("field-hud-replay").hidden=!V||!d?.clip,l("field-start-drive").hidden=!!d&&B!==3,l("field-book-title").textContent=B===3?"\u65E7\u57CE\u6D4B\u7ED8\u56FE":"\u65E7\u57CE\u6D4B\u7ED8\u7EBF",l("field-book-status").textContent=B===3?"\u4E09\u7AD9\u5DF2\u5F52\u6863":C?"\u5DF2\u91C7\u96C6 "+B+" / 3 \u7AD9":"\u5F85\u9886\u53D6",l("field-primary").textContent=d?B===3?"\u4FDD\u5B58\u6D4B\u7ED8\u56FE":p?x?E().action:"\u5BFC\u822A\u81F3\u6D4B\u70B9":"\u8FD4\u56DE\u65E7\u57CE":"\u9886\u53D6\u5E76\u51FA\u53D1",l("field-suspend").hidden=!V,l("field-restart").hidden=B!==3,l("field-book-replay").hidden=!d?.clip,l("field-metrics").textContent=d?d.models.join(" / ")+" \xB7 "+d.distance.toFixed(1)+" m \xB7 "+Rf(d.elapsed):"\u949F\u697C\u7559\u5F71 \u2192 \u5355\u4FA7\u5C65\u5E26\u91C7\u6837 \u2192 \u5E7F\u573A\u73AF\u89C6";for(let[J,tt]of[...l("field-stops").children].entries())tt.dataset.status=J<B?"done":J===B?"next":"later",tt.querySelector("small").textContent=J<B?"\u5DF2\u91C7\u96C6":J===B?"\u5F53\u524D\u6D4B\u70B9":"\u5F85\u6D4B";u.open&&b()}function b(){If(l("field-map"),d);let B=l("field-album");B.replaceChildren();for(let C of d?.photos??[]){let V=document.createElement("figure"),J=document.createElement("img"),tt=document.createElement("figcaption");J.src=C.src,J.alt=tt.textContent=C.label,V.append(J,tt),B.append(V)}}function N(){u.showModal(),M(),h()}function D(){d=xy(e()),d.driver=document.querySelector('[name="field-drive"]:checked').value,p=!1,x=!1,m=!1,y=0,u.close(),t(Kr),p=!0,i(E(),d.driver),L(),M()}function Y(){u.close();let B=!p;B&&(t(d.last),p=!0),m=d.step===1&&d.last.x>-4.5,i(m?Jr:E(),B&&d.driver||"auto"),M()}let w=["\u5E7F\u573A\u6B63\u9762","\u4E1C\u8857\u8857\u666F","\u897F\u8857\u8857\u666F"];function U(){let B=d.step===2,C=_.length;v=r(B?C:-1),l("field-photo").src=v,l("field-photo").alt=B?w[C]:"\u949F\u697C\u7ACB\u9762",l("field-photo-title").textContent=B?w[C]:"\u949F\u697C\u7ACB\u9762",l("field-photo-count").textContent=B?C+1+" / 3 \u4E2A\u65B9\u5411":"\u7ACB\u9762\u91C7\u96C6",l("field-shutter").textContent=B?"\u8BB0\u5F55\u6B64\u65B9\u5411":"\u6309\u4E0B\u5FEB\u95E8"}function z(){!S()||!x||!p||d.step===1||(T=u.open,u.open&&u.close(),_=[],f.showModal(),U(),h())}function $(){d.step++,x=!1,m=!1,g=!1,d.step===3?(Vl(Cf,d,"localStorage"),Vl(kl,null,"sessionStorage"),p=!1,N()):(i(E()),L()),M()}l("field-shutter").onclick=()=>{if(_.push({label:d.step===0?"\u949F\u697C\u7ACB\u9762":w[_.length],src:v}),d.step===2&&_.length<3){U();return}d.photos.push(..._),T=!1,f.close(),$()},l("field-camera-close").onclick=()=>f.close(),f.addEventListener("close",()=>{T&&!u.open&&(T=!1,N()),h()}),l("field-book-close").onclick=()=>u.close(),u.addEventListener("close",h),l("field-enter").onclick=N,l("field-hud-action").onclick=()=>x?z():N();function F(){d?.clip&&(u.open&&u.close(),o(d.clip))}l("field-book-replay").onclick=l("field-hud-replay").onclick=F,l("field-suspend").onclick=()=>{W(),u.close(),a()},l("field-restart").onclick=D,l("field-primary").onclick=()=>{d?d.step===3?k():p&&x?z():Y():D()};async function k(){let B=l("field-primary");B.disabled=!0;try{let C=document.createElement("canvas");C.width=1e3,C.height=815;let V=C.getContext("2d");V.fillStyle="#f3f0e3",V.fillRect(0,0,1e3,815),V.fillStyle="#a3512e",V.font="bold 17px monospace",V.fillText("FIELDWORKS / CITY SURVEY",38,43),V.fillStyle="#314b3b",V.font="bold 38px sans-serif",V.fillText("\u65E7\u57CE\u6D4B\u7ED8\u56FE",36,96),V.font="18px sans-serif",V.fillText(d.models.join(" / ")+"     "+d.distance.toFixed(1)+" m     "+Rf(d.elapsed)+"     "+d.date,38,132);let J=document.createElement("canvas");J.width=924,J.height=396,If(J,d),V.drawImage(J,38,156);let tt=await Promise.all(d.photos.map(async ct=>{let Z=new Image;return Z.src=ct.src,await Z.decode(),Z}));for(let[ct,Z]of tt.entries()){let nt=38+ct*233;V.drawImage(Z,nt,578,223,133),V.fillText(d.photos[ct].label,nt,743)}V.font="15px sans-serif",V.fillText("\u949F\u697C\u7ACB\u9762   \u2713      \u77F3\u677F\u5DF7\u51F8\u53F0   \u2713      \u55B7\u6CC9\u5E7F\u573A   \u2713",38,788);let et=document.createElement("a");et.href=C.toDataURL("image/png"),et.download="\u65E7\u57CE\u6D4B\u7ED8\u56FE.png",et.click()}finally{B.disabled=!1}}function G(B,C,V){if(!S()||!p||!s()||!B)return;d.driver=n();let J=d.last;d.distance+=Math.hypot(C.x-J.x,C.z-J.z),d.elapsed+=B,d.last={x:C.x,z:C.z,a:C.a};let tt=d.trace.at(-1);Math.hypot(C.x-tt[0],C.z-tt[1])>.38&&d.trace.push([C.x,C.z]),d.trace.length>2400&&(d.trace=d.trace.filter((Z,nt)=>!(nt%2)||nt===d.trace.length-1));let et=e();if(d.models.includes(et)||d.models.push(et),V&&d.step===1){d.clip=V,$();return}d.step===1&&d.driver==="auto"&&(m&&Math.hypot(C.x-Jr.x,C.z-Jr.z)<.8?(m=!1,i(E())):!m&&Math.hypot(C.x-E().x,C.z-E().z)<.7&&(m=!0,i(Jr)));let ct=d.step!==1&&Math.hypot(C.x-E().x,C.z-E().z)<2.2;ct||(g=!1),ct&&!g&&d.driver==="auto"&&Math.hypot(C.x-E().x,C.z-E().z)<.7&&Math.abs(C.speed)<.55&&(g=!0,c(),L()),ct!==x&&(x=ct,M()),d.elapsed-y>5&&(y=d.elapsed,L())}function W(){S()&&p&&(p=!1,x=!1,g=!1,L(),M())}return window.addEventListener("pagehide",L),M(),{showBook:N,update:G,leave:W,goal:()=>m?Jr:E(),get running(){return S()&&p},get dialogOpen(){return u.open||f.open},get record(){return d?.clip},get step(){return d?.step},get trace(){return d?.trace},get stops(){return $r}}}var Fe={x:0,z:1.13,rx:1.25,rz:.91,height:.36};function sr(i,t){let e=(i-Fe.x)/Fe.rx,n=(t-Fe.z)/Fe.rz;return Math.abs(e)<1&&Math.abs(n)<1?Fe.height*(1-e*e)**2*(1-n*n)**2:0}function Hl(i,t,e){let n=Math.cos(t.a),s=Math.sin(t.a),r=(l,u)=>e(t.x+n*l-s*u,t.z+s*l+n*u),o=Math.atan2((r(1.8,-1)+r(1.8,1)-r(-1.8,-1)-r(-1.8,1))*.5,3.6),a=-Math.atan2((r(-1.5,1.18)+r(1.5,1.18)-r(-1.5,-1.18)-r(1.5,-1.18))*.5,2.36),c=(r(-1.6,-1)+r(1.6,-1)+r(-1.6,1)+r(1.6,1)+2*r(0,0))/6,h=i.tracks.map(l=>l.xs.map(u=>{let f=l.side*l.offset;return Math.max(-.2,Math.min(.2,r(u,f)-c-u*Math.sin(o)+f*Math.sin(a)))}));return{base:c,pitch:o,roll:a,offsets:h}}function Uf(i,t){return Math.max(...i.offsets[t].map(Math.abs))}function Df(){let i=[],t=[],e=0,n=0,s=0,r=0,o=0,a=1;function c(){i=[],t=[],e=n=s=r=o=0}function h(l,u,f,d,p,x){if(!l||Math.abs(p.speed)<.06||(n+=l,n<s))return;let g=s?n-s+.045:l;s=n+.045;let m={t:n,x:p.x,z:p.z,a:p.a,base:x.base,pitch:x.pitch,roll:x.roll,offsets:x.offsets,travel:u.tracks.map(T=>T.travel),speed:p.speed},y=Math.cos(p.a),_=Math.sin(p.a),v=u.tracks.map(T=>T.xs.some(S=>{let E=T.side*T.offset;return sr(p.x+S*y-E*_,p.z+S*_+E*y)>.032}));if(v.some(Boolean)){t.length||(t=i.slice(),r=0,o=0),r+=g,e=n;for(let T=0;T<2;T++)v[T]&&Uf(m,T)>o&&(a=T,o=Uf(m,T))}for(i.push(m);i.length&&i[0].t<n-.6;)i.shift();if(t.length&&(t.push(m),t.length>=400||n-e>.48)){let T=t;if(t=[],i=[],o<.055||r<.2||T.length<5)return;let S=T[0].t,E=T[0].travel;return{id:f,name:d,side:a,frames:T.map(L=>({...L,t:L.t-S,travel:L.travel.map((M,b)=>M-E[b])}))}}}return{sample:h,reset:c}}function Nf(i,t,e){let n=[];for(let s=0;s<=120;s++){let r=s/20,o=-4.6+r*1.53,a=Hl(i,{x:o,z:0,a:0},sr);n.push({t:r,x:o,z:0,a:0,base:a.base,offsets:a.offsets,pitch:a.pitch,roll:a.roll,travel:[o+4.6,o+4.6],speed:1.53})}return{id:t,name:e,side:1,frames:n}}function Ff(i,t){let e=0,n=i.length-1;for(;e+1<n;){let c=e+n>>1;i[c].t<=t?e=c:n=c}let s=i[e],r=i[n],o=Math.min(1,Math.max(0,(t-s.t)/(r.t-s.t||1))),a=(c,h)=>c+(h-c)*o;return{x:a(s.x,r.x),z:a(s.z,r.z),a:s.a+Math.atan2(Math.sin(r.a-s.a),Math.cos(r.a-s.a))*o,base:a(s.base,r.base),offsets:s.offsets.map((c,h)=>c.map((l,u)=>a(l,r.offsets[h][u]))),travel:s.travel.map((c,h)=>a(c,r.travel[h])),pitch:a(s.pitch,r.pitch),roll:a(s.roll,r.roll),speed:a(s.speed,r.speed)}}var Of=[{id:"atlas",title:["ATLAS","T-07"],name:"ATLAS T-07",origin:"\u5730\u5F62\u7814\u7A76\u6240",era:"\u539F\u521B",subtitle:"\u5168\u5730\u5F62\u52D8\u6D4B\u5766\u514B",story:"T-07 \u662F\u8BD5\u9A8C\u573A\u7684\u539F\u521B\u52D8\u6D4B\u8F66\u3002\u8F66\u8EAB\u4E24\u4FA7\u7684\u6A59\u8272\u8BC6\u522B\u6761\u3001\u70AE\u5854\u4E0A\u7684\u5168\u666F\u89C2\u6D4B\u4EEA\u548C\u5916\u9732\u7684\u72EC\u7ACB\u60AC\u6302\uFF0C\u90FD\u662F\u8FD9\u8F86\u8F66\u7684\u8FA8\u8BC6\u70B9\u3002"},{id:"ft",title:["Renault","FT"],name:"\u96F7\u8BFA FT",origin:"\u6CD5\u56FD",era:"\u4E00\u6218",subtitle:"\u96F7\u8BFA FT \u8F7B\u578B\u5766\u514B",story:"1917 \u5E74\uFF0C\u6CD5\u56FD\u96F7\u8BFA\u7814\u5236\u51FA FT\u3002\u9A7E\u9A76\u5458\u5728\u524D\uFF0C\u53D1\u52A8\u673A\u5728\u540E\uFF0C\u4E2D\u95F4\u662F\u4E00\u5EA7\u53EF\u65CB\u8F6C\u7684\u5355\u4EBA\u70AE\u5854\u3002\u7ED5\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u5230\u9AD8\u9AD8\u7FD8\u8D77\u7684\u5C65\u5E26\u524D\u7AEF\u548C\u8F66\u5C3E\u4F38\u51FA\u7684\u77ED\u67B6\u3002",source:["\u6FB3\u5927\u5229\u4E9A\u6218\u4E89\u7EAA\u5FF5\u9986","https://www.awm.gov.au/collection/C954821"]},{id:"sherman",title:["M4","Sherman"],name:"M4 \u8C22\u5C14\u66FC",origin:"\u7F8E\u56FD",era:"\u4E8C\u6218",subtitle:"M4 \u8C22\u5C14\u66FC\u4E2D\u578B\u5766\u514B",story:"\u7F8E\u56FD M4 \u4E8E 1942 \u5E74\u6295\u5165\u751F\u4EA7\u3002\u6E38\u620F\u6A21\u578B\u9009\u53D6\u710A\u63A5\u8F66\u4F53\u7684\u5916\u5F62\uFF0C\u8F66\u8EAB\u9AD8\uFF0C\u70AE\u5854\u8F6E\u5ED3\u5706\u6DA6\u3002\u5207\u5230\u4FA7\u89C6\uFF0C\u516D\u4E2A\u8D1F\u91CD\u8F6E\u5206\u6210\u4E09\u5BF9\uFF0C\u4E00\u773C\u5C31\u80FD\u8BA4\u51FA\u6765\u3002",source:["\u82F1\u56FD\u5766\u514B\u535A\u7269\u9986","https://tankmuseum.org/tank-nuts/tank-collection/m4-sherman"]},{id:"type59",title:["Type","59"],name:"59 \u5F0F",origin:"\u4E2D\u56FD",era:"1950 \u5E74\u4EE3",subtitle:"59 \u5F0F\u4E2D\u578B\u5766\u514B",story:"1959 \u5E74\uFF0C\u56FD\u4EA7 59 \u5F0F\u5766\u514B\u9996\u6B21\u53C2\u52A0\u56FD\u5E86\u9605\u5175\u3002\u4F4E\u77EE\u7684\u5706\u5F62\u94F8\u9020\u70AE\u5854\u662F\u5B83\u7684\u5916\u89C2\u6807\u5FD7\u3002\u6A21\u578B\u4FDD\u7559\u4E86\u4E94\u4E2A\u5927\u8D1F\u91CD\u8F6E\uFF0C\u4EE5\u53CA\u8F66\u5C3E\u6A2A\u7F6E\u7684\u5706\u7B52\u5F62\u6CB9\u6876\u3002",source:["\u56FD\u9632\u90E8 \xB7 \u9605\u5175\u5F71\u50CF\u6863\u6848","https://www.mod.gov.cn/gfbw/tp_214132/jskj/4827567_3.html"]},{id:"abrams",title:["M1","Abrams"],name:"M1 \u827E\u5E03\u62C9\u59C6\u65AF",origin:"\u7F8E\u56FD",era:"1980 \u5E74\u4EE3",subtitle:"M1 \u827E\u5E03\u62C9\u59C6\u65AF\u4E3B\u6218\u5766\u514B",story:"\u7F8E\u56FD\u9646\u519B\u4ECE 1980 \u5E74\u5F00\u59CB\u63A5\u6536 M1\u3002\u5B83\u7684\u526A\u5F71\u7531\u5BBD\u9614\u7684\u6954\u5F62\u70AE\u5854\u548C\u4F4E\u5E73\u8F66\u4F53\u6784\u6210\u3002\u6A21\u578B\u7528\u4E86\u6C99\u8272\u6D82\u88C5\uFF0C\u4ECE\u4E0A\u65B9\u8FD8\u80FD\u770B\u5230\u70AE\u5854\u540E\u90E8\u7684\u50A8\u7269\u67B6\u3002",source:["\u7F8E\u56FD\u56FD\u9632\u90E8 \xB7 M1 \u9879\u76EE\u8BB0\u5F55\uFF08PDF\uFF09","https://media.defense.gov/1992/Jun/16/2001714609/-1/-1/1/92-104.pdf#page=9"]}];function zf(i,t){let e=c=>document.getElementById(c),n=e("garage"),s=e("garage-list"),r=Of[0],o=r;function a(c){o=c;for(let l of s.children)l.setAttribute("aria-pressed",String(l.dataset.model===c.id));e("garage-art").src="./vehicles/"+c.id+".webp",e("garage-art").alt=c.name+" \u6E38\u620F\u6A21\u578B",e("garage-era").textContent=c.origin+" / "+c.era,e("garage-name").textContent=c.name,e("garage-story").textContent=c.story,e("garage-drive").textContent=c===r?"\u8FD4\u56DE\u9A7E\u9A76":"\u9A7E\u9A76\u8FD9\u8F86\u8F66";let h=e("garage-source");h.hidden=!c.source,c.source?(h.textContent=c.source[0]+" \u2197",h.href=c.source[1]):h.removeAttribute("href")}for(let c of Of){let h=document.createElement("button"),l=document.createElement("b"),u=document.createElement("small");h.type="button",h.dataset.model=c.id,l.textContent=c.name,u.textContent=c.origin+" \xB7 "+c.era,h.append(l,u),s.append(h),h.onclick=()=>a(c)}return e("open-garage").onclick=()=>{a(r),n.showModal(),s.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})},e("close-garage").onclick=()=>n.close(),e("garage-drive").onclick=()=>{r!==o&&(i(o.id),r=o,e("model-title").firstElementChild.textContent=r.title[0],e("model-title").lastElementChild.textContent=r.title[1],e("model-subtitle").textContent=r.subtitle,e("visor-model").textContent=r.title.join(" "),document.querySelector(".drawing-code").textContent="DWG. "+r.title.at(-1).toUpperCase()),n.close()},n.addEventListener("close",t),n}var jr=new I;function In(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;jr.copy(t),jr[n]=0,jr.normalize();let h=.5*o/(o+a),l=1-jr.angleTo(i)/c;return Math.sign(jr[e])===1?l*h:a/(o+a)+h+h*(1-l)}var rr=class extends je{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=l.length/6,p=new I,x=.5/s;for(let g=0,m=0;g<l.length;g+=3,m+=2)switch(a.fromArray(l,g),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[g+0]=h.x*Math.sign(a.x)+c.x*r,l[g+1]=h.y*Math.sign(a.y)+c.y*r,l[g+2]=h.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:p.set(1,0,0),f[m+0]=In(p,c,"z","y",r,n),f[m+1]=1-In(p,c,"y","z",r,e);break;case 1:p.set(-1,0,0),f[m+0]=1-In(p,c,"z","y",r,n),f[m+1]=1-In(p,c,"y","z",r,e);break;case 2:p.set(0,1,0),f[m+0]=1-In(p,c,"x","z",r,t),f[m+1]=In(p,c,"z","x",r,n);break;case 3:p.set(0,-1,0),f[m+0]=1-In(p,c,"x","z",r,t),f[m+1]=1-In(p,c,"z","x",r,n);break;case 4:p.set(0,0,1),f[m+0]=1-In(p,c,"x","y",r,t),f[m+1]=1-In(p,c,"y","x",r,e);break;case 5:p.set(0,0,-1),f[m+0]=In(p,c,"x","y",r,t),f[m+1]=1-In(p,c,"y","x",r,e);break}}};function as(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new jt,h=0;for(let l=0;l<i.length;++l){let u=i[l],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,l),h+=d}}if(e){let l=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(let l in r){let u=Bf(r[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[l].length;++x)d.push(o[l][x][f]);let p=Bf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(p)}}return c}function Bf(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let l=i[h];if(l.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.array.length}let o=new t(r),a=0;for(let h=0;h<i.length;++h)o.set(i[h].array,a),a+=i[h].array.length;let c=new de(o,e,n);return s!==void 0&&(c.gpuType=s),c}var _y={atlas:["\u5168\u666F\u89C2\u6D4B\u4EEA","\u72EC\u7ACB\u60AC\u6302","\u524D\u7167\u706F","\u8F66\u9876\u8231\u76D6"],ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E","\u89C2\u5BDF\u7A97","\u9876\u76D6"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u8D1F\u91CD\u8F6E","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F","\u524D\u7167\u706F","\u5706\u5F62\u8231\u76D6"]};function Qr(i,t){let e=_y[t],n=i.tracks[0],s=i.root.userData.plateProfile.at(-1),r=(c,h,l,u,f)=>({num:c,title:h,body:l,node:u,p:new I(...f)}),o={ft:[0,1.02,0],atlas:[-.38,1.08,-.29],sherman:[-.27,1.14,.2],type59:[-.29,.95,-.43],abrams:[-.28,1.06,.43]}[t],a={atlas:[2.2,1.73,-.9],ft:[1.32,1.44,0],sherman:[2.3,1.42,-.83],type59:[2.1,1.51,-.82],abrams:[2.68,1.42,-1.12]}[t];return[r("01",e[0],t==="atlas"?"\u8F66\u9876\u7684\u5C0F\u7A97\u7528\u4E86\u84DD\u7EFF\u8272\u73BB\u7483\uFF0C\u8F6C\u52A8\u6A21\u578B\u53EF\u4EE5\u770B\u5230\u5916\u5708\u652F\u67B6\u3002":"\u4ECE\u4FA7\u89C6\u8F6C\u5230\u4FEF\u89C6\uFF0C\u53EF\u4EE5\u6CBF\u7740\u70AE\u5854\u9876\u9762\u8FA8\u8BA4\u8FD9\u8F86\u8F66\u7279\u6709\u7684\u8F6E\u5ED3\u3002",i.turret,i.anchors[0].p.toArray()),r("02",e[1],t==="abrams"?"\u957F\u6761\u88D9\u677F\u5206\u6210\u6570\u6BB5\uFF0C\u6CBF\u5C65\u5E26\u4E0A\u7F18\u6392\u5217\u3002":"\u5207\u5230\u4FA7\u9762\uFF0C\u53EF\u4EE5\u770B\u6E05\u8F6E\u7EC4\u7684\u4F4D\u7F6E\u548C\u8F6E\u7F18\u8F6E\u5ED3\u3002",t==="abrams"?i.root:n.group,t==="abrams"?[.3,1.16,-1.6]:i.anchors[1].p.toArray()),r("03","\u5C65\u5E26\u677F","\u4E00\u7247\u7247\u5C65\u5E26\u677F\u6CBF\u8F6E\u7EC4\u9996\u5C3E\u76F8\u63A5\uFF0C\u5728\u9A7E\u9A76\u65F6\u968F\u8F66\u8F6E\u8F6C\u52A8\u3002",n.group,[-2.55,1.15,-.25]),r("04",e[2],t==="ft"?"\u524D\u8231\u51F8\u8D77\u9762\u677F\u4E0A\u7684\u7A84\u7A97\uFF0C\u662F\u8FA8\u8BA4\u8F66\u5934\u65B9\u5411\u7684\u7EBF\u7D22\u3002":"\u8F66\u5934\u4E24\u4FA7\u7684\u5C0F\u706F\u7531\u706F\u7F69\u4E0E\u652F\u67B6\u7EC4\u6210\u3002",i.root,a),r("05",e[3],"\u9876\u76D6\u5728\u70AE\u5854\u8F6E\u5ED3\u4E0A\u65B9\u7565\u5FAE\u51F8\u8D77\uFF0C\u4FEF\u89C6\u65F6\u6700\u5BB9\u6613\u8FA8\u8BA4\u3002",i.turret,o),r("06","\u540E\u90E8\u683C\u6805","\u6210\u6392\u7684\u683C\u6805\u5728\u8F66\u8EAB\u540E\u90E8\u5F62\u6210\u4E00\u5757\u5E26\u6761\u7EB9\u7684\u76D6\u677F\u3002",i.root,[{ft:-1.1,atlas:-1.9,sherman:-1.54,type59:-1.87,abrams:-2.15}[t],s[0][1]+.05,0]),r("07","\u70AE\u7BA1\u5916\u7B52","\u89C2\u5BDF\u5916\u7B52\u7684\u957F\u77ED\u3001\u8F6E\u5ED3\u4E0E\u8272\u5E26\uFF0C\u53EF\u4EE5\u6BD4\u8F83\u4E0D\u540C\u8F66\u578B\u7684\u5916\u89C2\u3002",i.slide,[i.mouth.position.x*.73,0,0])]}var St=(i,t,e)=>new I(i,t,e),Wl=(i,t={})=>new Pe({color:i,roughness:.79,...t}),Ie=5466214,to=14210751,cs=3426116,yy=5540483,ln=12875848;function Zt(i,t,e,n,s,r,o,a){let c=new Lt(new je(s,r,o),new Ge({color:a}));return c.position.set(t,e,n),i.add(c),c}function kf(i,t,e,n,s,r,o,a){let c=new Lt(new rr(s,r,o,2,Math.min(s,r,o)*.29),new Ge({color:a}));return c.position.set(t,e,n),i.add(c),c}function Ln(i,t,e,n,s,r,o,a="z",c=16){let h=new Lt(new Qe(s,s,r,c),new Ge({color:o}));return a==="z"&&(h.rotation.x=Math.PI/2),a==="x"&&(h.rotation.z=Math.PI/2),h.position.set(t,e,n),i.add(h),h}function hn(i,t,e,n,s){let r=e.clone().sub(t),o=Ln(i,0,0,0,n,r.length(),s,"y",8);return o.position.copy(t).lerp(e,.5),o.quaternion.setFromUnitVectors(St(0,1,0),r.normalize()),o}function Gf(i){let t=[],e=[];for(let s of[...i.children]){s.updateMatrix();let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(s.matrix),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3);for(let a=0;a<o.length;a+=3)s.material.color.toArray(o,a);r.setAttribute("color",new de(o,3)),e.push(r),t.push(s.material),s.geometry.dispose(),i.remove(s)}let n=new Lt(as(e),Wl(16777215,{vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),i.add(n),n}function vy(i){let t=new At,e=.46,n=i.root.userData.plateProfile,s=n.at(-1),r=s.map(h=>h[0]),o=Math.max(...s.map(h=>h[2]));t.scale.set((Math.max(...r)-Math.min(...r))/4.85,(i.turretY-e)/1.22,o/1.06),t.position.set((Math.max(...r)+Math.min(...r))/2,e,0);let a=[];function c(h,l,u,f,d,p,x){let g=new At;g.position.copy(f),t.add(g),x(g);let m=Gf(g);a.push({num:h,title:l,body:u,node:g,p:d,origin:f,travel:p,mesh:m})}return c("08","\u9A7E\u9A76\u5EA7\u6905","\u76AE\u9762\u9760\u80CC\u548C\u5750\u57AB\u4E4B\u95F4\u7559\u7740\u4E00\u9053\u6298\u7F1D\u3002\u4FA7\u9762\u80FD\u770B\u5230\u5EA7\u6905\u4E0B\u65B9\u7684\u4E24\u6761\u6ED1\u8F68\u3002",St(.65,.08,.22),St(-.13,.52,.23),St(.35,.58,1.06),h=>{for(let u of[-.22,.22])Zt(h,0,.04,u,.68,.07,.065,Ie),Zt(h,-.03,.15,u,.41,.21,.055,to);kf(h,0,.29,0,.61,.14,.58,9392956);let l=kf(h,-.28,.57,0,.12,.56,.58,10444866);l.rotation.z=.13;for(let u of[-.18,0,.18])Zt(h,.03,.367,u,.45,.015,.013,13142882),hn(h,St(-.18,.39,u),St(-.246,.77,u),.009,12683366);for(let u of[-.33,.33])hn(h,St(-.12,.19,u),St(-.12,.48,u),.027,Ie),Zt(h,-.05,.5,u,.28,.055,.07,cs)}),c("09","\u4EEA\u8868\u53F0","\u6D45\u8272\u8868\u76D8\u914D\u6709\u72EC\u7ACB\u6307\u9488\u3002\u65CB\u8F6C\u5230\u5EA7\u6905\u4E00\u4FA7\uFF0C\u53EF\u4EE5\u770B\u5230\u4EEA\u8868\u9762\u677F\u671D\u5411\u9A7E\u9A76\u4F4D\u3002",St(1.48,.12,.16),St(0,.7,.1),St(.94,.46,.24),h=>{for(let u of[-.34,.34])hn(h,St(.24,.03,u),St(-.03,.66,u),.045,Ie);let l=new At;l.position.set(0,.64,0),l.rotation.z=-.45,Zt(l,0,0,0,.12,.36,.9,Ie);for(let[u,f]of[[-.28,.078],[-.065,.116],[.2,.087]]){Ln(l,-.072,.025,u,f,.035,cs,"x",24),Ln(l,-.096,.025,u,f*.83,.025,15196872,"x",24);for(let d=0;d<9;d++){let p=(-.8+d*.2)*Math.PI,x=.025+Math.cos(p)*f*.65,g=u+Math.sin(p)*f*.65,m=Zt(l,-.112,x,g,.007,f*.22,.01,d===8?ln:cs);m.rotation.x=p}Ln(l,-.118,.025,u,.012,.014,cs,"x",10),hn(l,St(-.115,.025,u),St(-.115,.025+f*.51,u+f*.36),.009,ln)}for(let u of[-.25,-.09,.07,.23])Ln(l,-.085,-.115,u,.025,.035,ln,"x",8);l.updateMatrix();for(let u of[...l.children])u.applyMatrix4(l.matrix),h.add(u)}),c("10","\u52A8\u529B\u6A21\u5757","\u9752\u7EFF\u8272\u5916\u7F69\u628A\u52A8\u529B\u5355\u5143\u6807\u6210\u4E00\u4E2A\u6574\u4F53\uFF0C\u9876\u9762\u80FD\u770B\u5230\u4E24\u6392\u6563\u70ED\u7B4B\u548C\u63D0\u73AF\u3002",St(-1.23,.13,.13),St(0,.62,.2),St(-.88,.54,.43),h=>{Zt(h,0,.09,0,1.04,.17,.74,cs),Zt(h,0,.31,0,.99,.4,.7,yy);for(let l of[-.21,.21]){Zt(h,0,.55,l,1.05,.15,.27,3701621);for(let u=0;u<9;u++)Zt(h,-.43+u*.106,.65,l,.042,.083,.32,10006946)}for(let l of[-.42,.39]){for(let u of[-.2,.2])Ln(h,l,.721,u,.035,.027,12828326,"y",8);hn(h,St(l,.65,-.07),St(l,.79,-.07),.022,ln),hn(h,St(l,.79,-.07),St(l,.79,.07),.022,ln),hn(h,St(l,.79,.07),St(l,.65,.07),.022,ln)}Ln(h,.08,.34,.39,.16,.11,Ie),Ln(h,.08,.34,.46,.1,.05,ln)}),c("11","\u51B7\u5374\u98CE\u6247","\u53F6\u7247\u3001\u5916\u5708\u548C\u8F90\u6761\u5206\u6210\u4E09\u5C42\u3002\u8F6C\u5230\u8F66\u4FA7\uFF0C\u53EF\u4EE5\u900F\u8FC7\u62A4\u5708\u770B\u5230\u6247\u53F6\u3002",St(-1.84,.15,.45),St(0,.36,.13),St(-1.05,.15,1.25),h=>{Zt(h,0,.05,0,.7,.09,.25,Ie);let l=St(0,.38,.055),u=new Lt(new Bi(.31,.038,6,36),new Ge({color:Ie}));u.position.copy(l),h.add(u);for(let f=0;f<7;f++){let d=f*Math.PI*2/7,p=Zt(h,.17*Math.cos(d),.38+.17*Math.sin(d),.06,.245,.082,.065,11172177);p.rotation.z=d+.4}Ln(h,0,.38,.12,.086,.1,to);for(let f=0;f<3;f++){let d=f*Math.PI/3;hn(h,St(-.29*Math.cos(d),.38-.29*Math.sin(d),.15),St(.29*Math.cos(d),.38+.29*Math.sin(d),.15),.012,Ie)}}),c("12","\u68C0\u4FEE\u5730\u677F","\u6D45\u8272\u5E95\u677F\u628A\u5404\u4E2A\u6A21\u5757\u8FDE\u5728\u4E00\u8D77\u3002\u6A59\u8272\u5207\u8FB9\u6807\u51FA\u6A21\u578B\u6253\u5F00\u7684\u4E00\u4FA7\u3002",St(0,0,0),St(0,.09,.69),St(0,0,0),h=>{Zt(h,0,0,0,4.22,.1,1.46,Ie),Zt(h,0,.072,0,4.16,.06,1.43,to),Zt(h,0,.095,.72,4.18,.055,.046,ln),Zt(h,0,.27,-.69,4.15,.41,.055,12239534);for(let l=0;l<15;l++){let u=-1.93+l*.274;Zt(h,u,.115,.51,.16,.018,.053,10988185)}for(let l of[-.65,.68]){let u=l>0?.15:.49;Zt(h,0,u/2,l,4.28,u,.06,Ie),Zt(h,0,u+.025,l,4.28,.045,.074,l>0?ln:to);for(let f of[-1.72,-.82,.18,.96,1.74])Zt(h,f,u/2,l+.039,.052,u,.036,10792859);for(let f of[-1,1])hn(h,St(f*2.05,.095,l),St(f*2.26,.33,l*.8),.045,ln),hn(h,St(f*2.26,.33,l*.8),St(f*2.1,.59,l*.6),.035,to)}for(let l of[-.58,.1])Zt(h,l,.26,-.12,.055,.32,.96,12042410),Zt(h,l,.44,-.12,.068,.038,.99,ln);for(let l of[.31,.38]){hn(h,St(-1.87,l,-.57),St(.79,l,-.57),.021,9729626);for(let u of[-1.65,-.96,-.08,.65])Zt(h,u,l,-.55,.044,.09,.047,Ie)}for(let l of[-1.96,-.59,.17,1.89])Zt(h,l,.109,0,.025,.02,1.26,Ie),Ln(h,l,.12,.61,.026,.022,cs,"y",8)}),c("13","\u8231\u5185\u7167\u660E","\u4E73\u767D\u8272\u706F\u7F69\u7531\u4E24\u4E2A\u5C0F\u652F\u67B6\u6258\u8D77\uFF0C\u80CC\u540E\u80FD\u770B\u5230\u6CBF\u58C1\u5EF6\u4F38\u7684\u7EBF\u675F\u3002",St(-.05,.16,-.51),St(.02,.75,0),St(-.03,.76,-.32),h=>{for(let l of[-.31,.31])Zt(h,l,.4,0,.05,.8,.058,Ie);Zt(h,0,.75,0,.87,.13,.15,cs),Zt(h,0,.74,.092,.73,.078,.051,16770215);for(let l of[-.27,.27])Zt(h,l,.75,.1,.025,.12,.06,ln);hn(h,St(-.31,.61,.015),St(-.31,.31,.015),.019,ln),hn(h,St(-.31,.31,.015),St(-.67,.31,.015),.019,ln)}),c("14","\u968F\u8F66\u5DE5\u5177\u7BB1","\u5E26\u6263\u56FA\u5B9A\u7740\u7BB1\u76D6\uFF0C\u9876\u9762\u7559\u6709\u6298\u53E0\u63D0\u624B\u3002\u5C55\u5F00\u5206\u89E3\u56FE\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7BB1\u5B50\u4E0E\u5E95\u677F\u4E4B\u95F4\u7684\u95F4\u9694\u3002",St(-.29,.12,.32),St(0,.28,.2),St(.05,.47,1.48),h=>{Zt(h,0,.15,0,.49,.29,.34,10717523),Zt(h,0,.32,0,.52,.065,.37,12691057);for(let l of[-.16,.16])Zt(h,l,.24,.19,.045,.13,.034,Ie);for(let l of[-.09,.09])Zt(h,l,.38,0,.03,.07,.035,Ie);Zt(h,0,.41,0,.2,.03,.035,Ie)}),{base:t,list:a}}function Vf(i,t){let e=new At,n=[],s=[],r=[],o=[],a=new Gt,c=new I,h=new I,l=new Ft,u=new te,f=new I,d=new I;function p(y,_){y.updateMatrix();let v=new te().multiplyMatrices(_,y.matrix);if(y.isMesh&&(!y.material.map||y.material.vertexColors)){let{position:T,normal:S,color:E}=y.geometry.attributes,L=y.geometry.index;a.getNormalMatrix(v);for(let M=0,b=L?L.count:T.count;M<b;M+=3){let N=[];for(let w=0;w<3;w++){let U=L?L.getX(M+w):M+w;c.fromBufferAttribute(T,U).applyMatrix4(v),h.fromBufferAttribute(S,U).applyNormalMatrix(a),E?l.fromBufferAttribute(E,U):l.copy(y.material.color),N.push([...c.toArray(),...h.toArray(),...l.toArray()])}let D=[],Y=[];for(let w=0;w<3;w++){let U=N[w],z=N[(w+1)%3],$=U[2]<=t,F=z[2]<=t;if($&&D.push(U),$!==F){let k=(t-U[2])/(z[2]-U[2]),G=U.map((W,B)=>W+(z[B]-W)*k);D.push(G),Y.push(G)}}for(let w=1;w+1<D.length;w++)for(let U of[D[0],D[w],D[w+1]])n.push(...U.slice(0,3)),s.push(...U.slice(3,6)),r.push(...U.slice(6,9));if(Y.length===2){let w=St(...Y[0].slice(0,3)),U=St(...Y[1].slice(0,3));f.fromArray(Y[0],3),d.set(f.x,f.y,0).normalize().multiplyScalar(-.038),w.z=U.z=t+.002;let z=w.clone().add(d),$=U.clone().add(d);for(let F of[w,U,$,w,$,z])o.push(...F.toArray())}}}if(!y.isLine)for(let T of y.children)p(T,v)}for(let y of i.children)p(y,u);let x=new jt;x.setAttribute("position",new Dt(n,3)),x.setAttribute("normal",new Dt(s,3)),x.setAttribute("color",new Dt(r,3));let g=new Lt(x,Wl(16777215,{vertexColors:!0,side:xe}));g.castShadow=g.receiveShadow=!0,e.add(g);let m=new jt;return m.setAttribute("position",new Dt(o,3)),m.computeVertexNormals(),e.add(new Lt(m,Wl(14122565,{side:xe}))),e}function Hf(i,t){let e=new At,n=new At,s=new At,r=new At,o=new At;e.add(n,s),n.add(r),s.add(o);let a=i.tracks.map(w=>{let U=w.group.clone();return U.position.set(0,0,w.side*w.offset),e.add(U),U});for(let w of i.root.children)w!==i.turret&&!i.tracks.some(U=>U.group===w)&&r.add(w.clone());for(let w of i.turret.children)w!==i.boom&&o.add(w.clone());let c=i.boom.clone();c.rotation.set(0,0,.035),c.children[i.boom.children.indexOf(i.slide)].position.x=0,s.add(c);let h=Vf(r,-.22*i.tracks[0].offset),l=Vf(o,-.12*i.tracks[0].offset);n.add(h),s.add(l);let u=vy(i);e.add(u.base);let f=a.map((w,U)=>i.tracks[U].bindCopy(w)),d=Qr(i,t).map(w=>{let U=w.node===i.turret?s:w.node===i.slide?c:w.node===i.tracks[0].group?a[1]:n,z=w.p.clone();return U===a[1]&&(z.z=-z.z),{...w,node:U,p:z}}),p=new At,x=i.turret.userData.plateProfile[0],g=Math.max(...x.map(w=>w[2]));p.scale.setScalar(Math.min(1,g/.83)),s.add(p),Zt(p,-.12,.16,.03,.83,.09,.46,Ie),Ln(p,-.32,.31,.09,.093,.25,Ie,"y"),Ln(p,-.32,.47,.09,.2,.08,10775625,"y",24),Zt(p,-.5,.59,.09,.059,.22,.34,10250315),Zt(p,.15,.44,-.055,.075,.47,.07,Ie);let m=Zt(p,.16,.67,0,.36,.042,.45,11112813);m.rotation.z=.13,Zt(p,.15,.699,.04,.25,.011,.31,15261631).rotation.z=.13;for(let w=0;w<4;w++)Zt(p,.11+w*.035,.71+w*.004,.04,.008,.013,.22,9671810);for(let w of[-.56,.32])hn(p,St(w,.15,-.16),St(w,.78,-.16),.025,Ie);hn(p,St(-.56,.78,-.16),St(.32,.78,-.16),.03,ln);let y=Gf(p),_={num:"15",title:"\u89C2\u5BDF\u53F0",body:"\u4E0A\u5C42\u7684\u5C0F\u5750\u57AB\u65C1\u6709\u4E00\u5F20\u8BB0\u5F55\u53F0\u3002\u653E\u5927\u540E\uFF0C\u53EF\u4EE5\u770B\u5230\u7EB8\u9875\u3001\u538B\u6761\u548C\u6CBF\u53F0\u8FB9\u7ED5\u8FC7\u7684\u6276\u624B\u3002",node:p,p:St(.15,.7,.04),mesh:y},v=[...u.list,_],T=[d[0],d[2],d[5],...v.filter(w=>["08","09","10","11","12","14","15"].includes(w.num))],S=new jn(new jt,new tr({color:9731428,dashSize:.1,gapSize:.09,transparent:!0,opacity:.72})),E=new Float32Array((5+u.list.length)*2),L=new Float32Array((5+u.list.length)*6);S.geometry.setAttribute("lineDistance",new de(E,1)),S.geometry.setAttribute("position",new de(L,3)),e.add(S);let M,b;function N(w,U){if(w===M&&U===b)return;M==="motion"&&(e.rotation.set(0,0,0),f.forEach((W,B)=>W(0,i.tracks[B].xs.map(()=>0)))),M=w,b=U;let z=w==="exploded",$=w==="cut"||w==="motion",F=z?U:0;r.visible=!$,h.visible=$,o.visible=!$,l.visible=$,a[1].visible=!$||w==="motion",u.base.visible=w!=="outside",S.visible=F>.03,n.position.set(-2.4*F,1.95*F,-.72*F),s.position.set(i.turret.position.x+2.1*F,i.turretY+3.85*F,-.2*F),p.visible=w!=="outside",p.position.set(.08+.44*F,-.72*F,.03+1.02*F),a.forEach((W,B)=>{W.position.z=i.tracks[B].side*(i.tracks[B].offset+1.8*F),W.position.x=(B?.3:-.84)*F});let k=0,G=(W,B)=>{W.toArray(L,k*3),B.toArray(L,(k+1)*3),E[k]=0,E[k+1]=W.distanceTo(B),k+=2};G(St(0,.82,0),St(n.position.x,.82+n.position.y,n.position.z)),G(St(s.position.x,i.turretY,0),s.position),G(St(s.position.x,s.position.y,0),p.position.clone().add(s.position)),a.forEach((W,B)=>G(St(0,.52,i.tracks[B].side*i.tracks[B].offset),St(W.position.x,.52,W.position.z)));for(let W of u.list){W.node.position.copy(W.origin).addScaledVector(W.travel,F);let B=W.origin.clone().multiply(u.base.scale).add(u.base.position),C=W.node.position.clone().multiply(u.base.scale).add(u.base.position);G(B,C)}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.lineDistance.needsUpdate=!0,S.geometry.computeBoundingSphere(),e.updateMatrixWorld(!0)}function D(w){for(let U of v)U.mesh.material.emissive.setHex(U.num===w?5125659:0)}function Y(w){e.rotation.set(w.roll,0,w.pitch,"YZX"),f.forEach((U,z)=>U(w.travel[z],w.offsets[z])),e.updateMatrixWorld(!0)}return{root:e,pose:N,highlight:D,playback:Y,parts:{outside:d,cut:v,exploded:T}}}function My(){let i=Fe.rx*2,t=Fe.rz*2,e=new yn(i,t,24,16);e.rotateX(-Math.PI/2);let n=e.attributes.position,s=[],r=new Ft;for(let c=0;c<n.count;c++){let h=n.getX(c),l=n.getZ(c);n.setY(c,sr(h+Fe.x,l+Fe.z)+.009),r.setHex(c%25%5===0?9995628:11837570),s.push(r.r,r.g,r.b)}e.setAttribute("color",new Dt(s,3)),e.computeVertexNormals();let o=new Lt(e,new Pe({vertexColors:!0,roughness:.92,side:xe}));o.receiveShadow=!0;let a=new At;a.add(o);for(let c of[-1.55,1.55]){let h=new Lt(new je(.1,.018,t),new Pe({color:11434311}));h.position.x=c,a.add(h)}return a}function Wf(i,t){let e=My(),n=L=>document.getElementById(L),s=n("motion-time"),r=n("motion-play"),o=n("motion-graph"),a=o.getContext("2d"),c,h,l,u=1,f=0,d=!1,p=.5,x=1,g=[],m,y=L=>L.toFixed(1)+" s";function _(L){c=L,f=0,u=L.side,x=L.frames.at(-1).t,s.max=x,s.value=0,d=!matchMedia("(prefers-reduced-motion: reduce)").matches,n("clip-type").textContent=L===h?"\u5B9E\u8F66\u8BB0\u5F55":"\u51F8\u53F0\u6F14\u793A",n("motion-source").value=L===h?"record":"demo",T(u),v()}function v(){r.textContent=d?"\u6682\u505C":f>=x?"\u91CD\u64AD":"\u64AD\u653E",r.setAttribute("aria-pressed",String(d))}function T(L){u=L,t(L);for(let D of document.querySelectorAll("[data-wheel-side]"))D.setAttribute("aria-pressed",String(+D.dataset.wheelSide===L));n("wheel-readings").replaceChildren(),g=c.frames[0].offsets[u].map((D,Y)=>{let w=document.createElement("div"),U=document.createElement("i"),z=document.createElement("small");return z.textContent=String(Y+1).padStart(2,"0"),w.append(U,z),n("wheel-readings").append(w),U}),m=document.createElement("canvas"),m.width=o.width,m.height=o.height;let M=m.getContext("2d"),b=o.width,N=o.height;M.fillStyle="#eeeee2",M.fillRect(0,0,b,N),M.strokeStyle="#bdc4af",M.lineWidth=1,M.beginPath();for(let D=0;D<=8;D++)M.moveTo(D*b/8,0),M.lineTo(D*b/8,N);M.moveTo(0,N-5),M.lineTo(b,N-5),M.stroke(),M.beginPath(),c.frames.forEach((D,Y)=>{let w=Math.max(...D.offsets[u].map(Math.abs)),U=D.t/x*b,z=N-5-w/.2*(N-10);Y?M.lineTo(U,z):M.moveTo(U,z)}),M.strokeStyle="#37685a",M.lineWidth=2,M.stroke(),i()}function S(L,M,b,N,D){h=N?.id===M?N:null,l=Nf(L,M,b),n("motion-record-option").disabled=!h,_(D&&h?h:l)}n("motion-source").onchange=L=>_(L.target.value==="record"&&h?h:l);for(let L of document.querySelectorAll("[data-wheel-side]"))L.onclick=()=>T(+L.dataset.wheelSide);r.onclick=()=>{f>=x&&(f=0),d=!d,v(),i()},s.oninput=L=>{f=+L.target.value,d=!1,v(),i()},n("motion-rate").oninput=L=>{p=+L.target.value,n("motion-rate-value").textContent=p+"\xD7",i()};function E(L,M){d&&(f=Math.min(x,f+L*p),f>=x&&(d=!1,v()));let b=Ff(c.frames,f);if(M.playback(b),e.visible=Number.isFinite(b.x)&&Number.isFinite(b.z),e.visible){let D=Fe.x-b.x,Y=Fe.z-b.z,w=Math.cos(b.a),U=Math.sin(b.a);e.position.set(D*w+Y*U,-(b.base||0),Y*w-D*U),e.rotation.y=b.a}let N=Math.abs(b.speed)*3.6;n("motion-speed").textContent=N.toFixed(1)+" km/h",n("speed-needle").style.transform="rotate("+(-65+Math.min(1,N/10)*130)+"deg)",s.value=f,n("motion-clock").textContent=y(f)+" / "+y(x),a.drawImage(m,0,0),a.fillStyle="#ad572d",a.fillRect(f/x*(o.width-3),0,3,o.height),b.offsets[u].forEach((D,Y)=>{g[Y].style.height=3+Math.abs(D)*110+"px",g[Y].style.background=D<0?"#63908b":"#b36743"})}return{init:S,draw:E,road:e,get side(){return u},get playing(){return d}}}function Ba(i,t){let e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");n.setAttribute("aria-hidden","true"),i.append(n);let s=new I,r=[];function o(h){for(let{button:l,group:u}of r)l.remove(),u.remove();r=h.map(l=>{let u=document.createElementNS(e,"g"),f=document.createElementNS(e,"path"),d=document.createElementNS(e,"circle"),p=document.createElementNS(e,"circle");p.setAttribute("r","6.5"),p.classList.add("pin-halo"),d.setAttribute("r","2.5"),u.append(f,p,d),n.append(u);let x=document.createElement("button");x.type="button",x.className="part-pin";let g=document.createElement("b"),m=document.createElement("span");return g.textContent=l.num,m.textContent=l.title,x.append(g,m),x.setAttribute("aria-label",l.num+" "+l.title),x.title=l.title,x.onclick=()=>t(l.num),i.append(x),{part:l,group:u,line:f,dot:d,halo:p,button:x}})}function a(h){for(let l of r)l.button.setAttribute("aria-pressed",String(l.part.num===h)),l.group.classList.toggle("picked",l.part.num===h)}function c(h,l,u,f){let d=l<(f?610:640);i.classList.toggle("compact-pins",d);let p=[];for(let m of r){s.copy(m.part.p).applyMatrix4(m.part.node.matrixWorld).project(h),m.x=(s.x+1)*l/2,m.y=(1-s.y)*u/2;let y=Math.abs(s.x)>1||Math.abs(s.y)>1||Math.abs(s.z)>1;m.button.hidden=y,m.group.style.display=y?"none":"",y||p.push(m)}p.sort((m,y)=>m.x-y.x);let x=Math.ceil(p.length/2),g=d?7:15;for(let[m,y]of[p.slice(0,x),p.slice(x)].entries()){y.sort((E,L)=>E.y-L.y);let _=f?24:Math.min(u*.34,136),v=u-(f?22:Math.min(u*.25,83)),T=Math.min(d?34:32,(v-_)/Math.max(1,y.length-1)),S=_-T;for(let E=0;E<y.length;E++){let L=y[E],M=d?29:L.button.offsetWidth,b=Te.clamp(L.y,Math.max(_,S+T),v-(y.length-1-E)*T);S=b;let N=m?l-g-M:g,D=f?N:Te.clamp(m?Math.max(l*.66,L.x+32):Math.min(l*.26-M,L.x-M-32),g,l-M-g);L.button.style.transform="translate("+Math.round(D)+"px,"+Math.round(b-L.button.offsetHeight/2)+"px)";let Y=m?D:D+M,w=Y+(m?-1:1)*9;L.line.setAttribute("d","M"+L.x.toFixed(1)+" "+L.y.toFixed(1)+" L"+w.toFixed(1)+" "+b.toFixed(1)+" H"+Y.toFixed(1));for(let U of[L.dot,L.halo])U.setAttribute("cx",L.x),U.setAttribute("cy",L.y)}}}return{set:o,select:a,draw:c}}function Xf(i,t,e){let n=Z=>document.getElementById(Z),s=n("inspection"),r=n("section-stage"),o=n("part-index"),a=new $s,c=new zi(-5,5,4,-4,.1,60);a.add(new nr(16775390,11646381,1.9));let h=new os(16774367,2.1);h.position.set(3,9,5),a.add(h);let l=new os(15989759,.95);l.position.set(-4,3,5),a.add(l);let u=new Lt(new yn(80,80),new La({opacity:.11}));u.rotation.x=-Math.PI/2,u.position.y=-.16,u.receiveShadow=!0,a.add(u),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-8,right:8,bottom:-8,top:8}),h.shadow.normalBias=.035;let f=new WeakMap,d=new Map,p=new I,x=new te,g,m,y="cut",_="08",v=!1,T=1.31,S=.31,E=1,L=.82,M=.82,b=0,N=0,D=[0,0],Y=matchMedia("(prefers-reduced-motion: reduce)"),w,U,z,$,F=Wf(W,Z=>{T=Z?1.55:-1.55,S=.18,E=1,W()}),k=new At;a.add(k),k.add(F.road);let G=Ba(n("section-pins"),B);function W(){!b&&s.open&&!document.hidden&&(b=requestAnimationFrame(tt))}function B(Z){let nt=m.parts[y].find(H=>H.num===Z);if(!nt)return;_=Z,m.highlight(Z),n("wheel-inspect").hidden=Z!=="02"&&Z!=="03";let ft=v?nt:m.parts[y];g!==ft&&(G.set(v?[nt]:m.parts[y]),g=ft),G.select(Z),v&&(T=Z==="09"?2.42:1.37,S=.31),n("part-focus").textContent=v?"\u8FD4\u56DE\u5168\u8F66":"\u90E8\u4EF6\u7279\u5199",n("part-focus").setAttribute("aria-pressed",String(v));for(let H of o.children)H.setAttribute("aria-pressed",String(H.dataset.num===Z));n("part-number").textContent=Z,n("part-name").textContent=nt.title,n("part-description").textContent=nt.body,W()}function C(Z,nt){y=Z,v=!1;let ft=y==="motion";F.road.visible=ft,s.classList.toggle("motion-mode",ft),n("motion-tools").hidden=!ft,n("motion-panel").hidden=!ft,n("section-pins").hidden=ft;for(let Qt of s.querySelectorAll("[data-section]"))Qt.setAttribute("aria-pressed",String(Qt.dataset.section===y));if(n("spread-row").hidden=y!=="exploded",n("section-key").hidden=y!=="cut",y==="exploded"&&(M=+n("spread").value/100,L=Y.matches?M:0),ft){F.init(w,U,z,$,!0),W();return}let H=m.parts[y];o.replaceChildren();for(let Qt of H){let Mt=document.createElement("button"),Ct=document.createElement("span");Ct.textContent=Qt.num,Mt.type="button",Mt.dataset.num=Qt.num,Mt.append(Ct,document.createTextNode(Qt.title)),Mt.onclick=()=>B(Qt.num),o.append(Mt)}B(H.some(Qt=>Qt.num===nt)?nt:H[0].num)}function V(){if(y==="motion"){T=F.side?1.55:-1.55,S=.18,E=1,W();return}v&&(v=!1,B(_)),T=y==="exploded"?1.84:1.32,S=y==="exploded"?.44:.3,E=1,W()}function J(Z,nt,ft,H="cut",Qt,Mt){w=Z,U=nt,z=ft,$=Mt;let Ct=f.get(Z);Ct||(Ct=Hf(Z,nt),f.set(Z,Ct)),m&&k.remove(m.root),m=Ct,k.add(m.root),n("section-vehicle").textContent=ft,s.showModal(),r.prepend(i.domElement),D=[0,0],N=0,C(H,Qt),V(),W()}function tt(Z){if(b=0,!s.open||document.hidden)return;let nt=r.clientWidth,ft=r.clientHeight;if(!nt||!ft)return;if((nt!==D[0]||ft!==D[1])&&(i.setSize(nt,ft,!1),D=[nt,ft]),y==="exploded"){let q=N?Math.min(.09,(Z-N)/1e3):.016666666666666666;L=Y.matches?M:Te.damp(L,M,11,q),Math.abs(L-M)<.002&&(L=M)}m.pose(y,L),y==="motion"&&F.draw(N?Math.min(.12,(Z-N)/1e3):0,m),N=Z,c.position.set(20*Math.cos(T)*Math.cos(S),20*Math.sin(S),20*Math.sin(T)*Math.cos(S)),c.lookAt(0,0,0),c.updateMatrixWorld();let H=1/0,Qt=-1/0,Mt=1/0,Ct=-1/0;m.root.traverseVisible(q=>{if(!q.isMesh)return;let rt=q.isInstancedMesh?q:q.geometry;rt.boundingBox||rt.computeBoundingBox();let{min:it,max:at}=rt.boundingBox;x.multiplyMatrices(c.matrixWorldInverse,q.matrixWorld);for(let Et of[it.x,at.x])for(let pt of[it.y,at.y])for(let vt of[it.z,at.z])p.set(Et,pt,vt).applyMatrix4(x),H=Math.min(H,p.x),Qt=Math.max(Qt,p.x),Mt=Math.min(Mt,p.y),Ct=Math.max(Ct,p.y)});let bt=nt/ft,ae=Math.max((Qt-H)/(bt*(nt>610?1.53:1.63)),(Ct-Mt)/(y==="exploded"?1.74:1.56))/E,Bt=(H+Qt)/2,P=(Mt+Ct)/2,A=ae;if(y==="motion"&&(p.set(0,.9,0).applyMatrix4(c.matrixWorldInverse),Bt=p.x,P=p.y,A=Math.max(1.48,w.tracks[0].group.scale.x*3.6/bt)/E),v){let q=m.parts[y].find(rt=>rt.num===_);p.copy(q.p).applyMatrix4(q.node.matrixWorld).applyMatrix4(c.matrixWorldInverse),Bt=p.x,P=p.y,A=Math.min(ae,Math.max(.76,1.32/bt)/E)}c.left=Bt-A*bt,c.right=Bt+A*bt,c.bottom=P-A,c.top=P+A,c.updateProjectionMatrix(),i.isPaper?i.drawModel(c,k):i.render(a,c),y!=="motion"&&G.draw(c,nt,ft,!0),y==="motion"&&F.playing&&W(),y==="exploded"&&L!==M&&W()}function et(Z){E=Te.clamp(E*Z,.65,2.4),W()}let ct=()=>{let[Z,nt]=d.values();return Z&&nt?Math.hypot(Z.x-nt.x,Z.y-nt.y):0};r.addEventListener("pointerdown",Z=>{Z.target.closest("button")||Z.button!==0||(r.setPointerCapture(Z.pointerId),d.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}))}),r.addEventListener("pointermove",Z=>{let nt=d.get(Z.pointerId);if(!nt)return;let ft=ct(),H=Z.clientX-nt.x,Qt=Z.clientY-nt.y;if(nt.x=Z.clientX,nt.y=Z.clientY,d.size===2){ft>0&&et(ct()/ft);return}T+=H*.009,S=Te.clamp(S+Qt*.008,-.32,1.47),W()}),r.addEventListener("lostpointercapture",Z=>d.delete(Z.pointerId)),r.addEventListener("wheel",Z=>{Z.preventDefault(),et(Math.exp(-Z.deltaY*.0014))},{passive:!1}),r.addEventListener("keydown",Z=>{let nt={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(!nt[Z.key])return;Z.preventDefault();let[ft,H]=nt[Z.key];T+=ft,S=Te.clamp(S+H,-.32,1.47),W()}),n("part-focus").onclick=()=>{v=!v,E=1,B(_),v||V()},n("wheel-inspect").onclick=()=>{C("motion"),V()},n("section-home").onclick=V,n("section-in").onclick=()=>et(1.18),n("section-out").onclick=()=>et(1/1.18);for(let Z of s.querySelectorAll("[data-section]"))Z.onclick=()=>{y!==Z.dataset.section&&(C(Z.dataset.section,_),V())};return n("spread").oninput=Z=>{M=+Z.target.value/100,n("spread-value").textContent=Z.target.value+"%",W()},n("section-close").onclick=()=>s.close(),s.addEventListener("keydown",Z=>{Z.key.toLowerCase()==="e"&&!Z.repeat&&(Z.preventDefault(),Z.stopPropagation(),y==="exploded"?s.close():(C("exploded",_),V()))}),s.addEventListener("close",()=>{cancelAnimationFrame(b),b=0,d.clear(),t.prepend(i.domElement),e()}),document.addEventListener("visibilitychange",()=>{s.open&&(N=0,document.hidden?(cancelAnimationFrame(b),b=0):W())}),new ResizeObserver(W).observe(r),{open:J,get active(){return s.open}}}function by(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createImageData(256,256),n=137,s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);for(let o=0;o<e.data.length;o+=4){let a=230+s()*25;e.data.set([a,a,a-2,255],o)}t.putImageData(e,0,0);for(let o=0;o<350;o++){let a=s()*256,c=s()*256;t.fillStyle=o%4?"#685f4930":"#f8f0d76a",t.fillRect(a,c,.6+s()*4,.5+s())}let r=new vi(i);return r.wrapS=r.wrapT=Ur,r.colorSpace=ge,r.anisotropy=4,r}var Sy=by(),qf=!1;function io(i){let t=new Map,e=[];for(let n of[...i.children]){if(n.isGroup){io(n);continue}if(!n.isMesh||n.isInstancedMesh||n.userData.articulated||n.material.map)continue;n.updateMatrix();for(let l of n.children)l.isLineSegments&&e.push(l.geometry.clone().applyMatrix4(n.matrix));let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrix);let r=s.attributes.position,o=s.attributes.normal,a=new Float32Array(r.count*2);for(let l=0;l<r.count;l++){let u=Math.abs(o.getX(l)),f=Math.abs(o.getY(l)),d=Math.abs(o.getZ(l));a[l*2]=(u>f&&u>d?r.getZ(l):r.getX(l))*1.2,a[l*2+1]=(f>d&&f>u?r.getZ(l):r.getY(l))*1.2}s.setAttribute("uv",new de(a,2));let c=new Float32Array(s.attributes.position.count*3);for(let l=0;l<c.length;l+=3)n.material.color.toArray(c,l);s.setAttribute("color",new de(c,3));let h=n.material.side;t.has(h)||t.set(h,[]),t.get(h).push(s),i.remove(n)}for(let[n,s]of t){let r=new Lt(as(s),new Pe({vertexColors:!0,side:n,map:Sy,roughness:.72,metalness:.14}));r.castShadow=r.receiveShadow=!0,i.add(r),s.forEach(o=>o.dispose())}e.length&&(i.add(new jn(as(e),new Rn({color:3423282,transparent:!0,opacity:.49}))),e.forEach(n=>n.dispose()))}var Oe=3423282,ls=8488806,Mi=11974816;var Le=5134919,Xl=3291446,ue=6712925,eo=13857851,ti=14802375,ql=new Map,Yl=new Map;function Jl(i){return ql.has(i)||ql.set(i,new Pe({color:i,roughness:.86,metalness:.08})),ql.get(i)}function Ga(i,t){return Yl.has(i)||Yl.set(i,t()),Yl.get(i)}function or(i,t,e,n=0,s=0,r=0,o=!1){let a=new Lt(t,Jl(e));if(a.position.set(n,s,r),a.castShadow=!0,a.receiveShadow=!0,i.add(a),o){let c=new jn(Ga("edge"+t.uuid,()=>new Aa(t,25)),new Rn({color:Oe,transparent:!0,opacity:.49}));a.add(c)}return a}function xt(i,t,e,n,s,r,o,a,c=!1){return or(i,Ga([s,r,o].join("/"),()=>!qf&&Math.min(s,r,o)>.035?new rr(s,r,o,1,Math.min(.043,s*.12,r*.14,o*.12)):new je(s,r,o)),a,t,e,n,c)}function _t(i,t,e,n,s,r,o,a,c="y",h=16){let l=or(i,Ga([s,r,o,h].join(":"),()=>new Qe(s,r,o,h)),a,t,e,n);return c==="x"&&(l.rotation.z=-Math.PI/2),c==="z"&&(l.rotation.x=Math.PI/2),l}function ei(i,t,e,n,s){let r=new I(...t),o=new I(...e),a=o.clone().sub(r),c=_t(i,0,0,0,n,n,a.length(),s,"y",8);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new I(0,1,0),a.normalize()),c}function Vn(i,t,e){i.userData.plateProfile??=t;let n=t[0].length,s=[],r=[];for(let h of t)for(let l of h)s.push(...l);for(let h=0;h<t.length-1;h++)for(let l=0;l<n;l++){let u=(l+1)%n,f=h*n+l,d=h*n+u;r.push(f,d,d+n,f,d+n,f+n)}for(let h=1;h<n-1;h++){r.push(0,h+1,h);let l=(t.length-1)*n;r.push(l,l+h,l+h+1)}let o=new jt;o.setAttribute("position",new Dt(s,3)),o.setIndex(r);let a=o.toNonIndexed();a.computeVertexNormals();let c=or(i,a,e,0,0,0,!0);return c.material=Jl(e).clone(),c.material.side=xe,c}function Me(i,t,e,n,s){return[[i-s,n,-e],[t+s,n,-e],[t,n,-e+s],[t,n,e-s],[t+s,n,e],[i-s,n,e],[i,n,e-s],[i,n,-e+s]]}function Zl(i,t,e,n,s,r,o){let a=document.createElement("canvas");a.width=384,a.height=112;let c=a.getContext("2d");c.fillStyle="#e8e7cf",c.font="bold 78px monospace",c.fillText(t,4,83);let h=new vi(a);h.colorSpace=ge;let l=new Lt(new yn(r,r*112/384),new Ge({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));return l.position.set(e,n,s),o<0&&(l.rotation.y=Math.PI),i.add(l),l}function hs(i,t,e){for(let n=1;n<t.length;n++)ei(i,t[n-1],t[n],.023,e)}function no(i,t,e,n){let s=new Wr(t.map(r=>new I(...r)));return or(i,new Ia(s,Math.max(8,t.length*3),e,6,!1),n)}function vn(i,t,e,n,s,r,o,a="z"){let c=or(i,Ga(["hoop",s,r].join("/"),()=>new Bi(s,r,6,32)),o,t,e,n);return a==="x"&&(c.rotation.y=Math.PI/2),a==="y"&&(c.rotation.x=Math.PI/2),c}function ka(i,t,e={}){let n=e.offset??1.22,s=t*n,r=new At;i.add(r),r.position.z=s;let o=[],a=e.wheels??[-1.91,-1.15,-.39,.39,1.15,1.91],c=[],h=e.radius??.43,l=h+.08,u=e.frontLift??0;r.scale.set(e.length??1,1,e.width??1);function f(b,N,D,Y=!1){let w=new At;w.position.set(b,N,0),r.add(w),_t(w,0,0,0,D,D,.35,Xl,"z",24),_t(w,0,0,t*.19,D*.85,D*.85,.06,Le,"z",20),_t(w,0,0,t*.23,D*.66,D*.66,.055,e.paint??ls,"z",20),_t(w,0,0,t*.272,D*.29,D*.34,.07,ue,"z",12);for(let U=0;U<(Y?9:6);U++){let z=U*2*Math.PI/(Y?9:6);_t(w,Math.cos(z)*D*.51,Math.sin(z)*D*.51,t*.268,Y?.058:.029,Y?.058:.029,.014,Y?Xl:ti,"z",6)}vn(w,0,0,t*.236,D*.78,.013,10658698),vn(w,0,0,t*.281,D*.31,.016,Oe),_t(w,0,0,t*.302,D*.16,D*.22,.051,9344125,"z",8);for(let U=0;U<(Y?14:6);U++){let z=2*Math.PI*U/(Y?14:6);if(Y){let $=xt(w,D*.95*Math.cos(z),D*.95*Math.sin(z),0,D*.22,D*.22,.29,ue);$.rotation.z=z}else{let $=D*.46,F=xt(w,$*Math.cos(z),$*Math.sin(z),t*.255,D*.31,.035,.035,10264967);F.rotation.z=z;let k=z+.51;_t(w,D*.46*Math.cos(k),D*.46*Math.sin(k),t*.263,.043,.043,.014,Le,"z",10)}}return io(w),w}function d(b,N){return N.map((D,Y)=>{let w=Y?b.clone():b;return w.position.x=D,Y&&r.add(w),w})}o.push(...d(f(a[0],l,h),a));let p=d(f(-2.52,.84,.37,!0),[-2.52,2.52]);p[1].position.y+=u;for(let b=0;b<a.length;b++)c.push(ei(r,[a[b]-.27,.96,-t*.04],[a[b],l,-t*.04],.075,ue));c.forEach(b=>b.userData.articulated=!0);let x=80,g=new es(new je(.152,.12,.52),Jl(Xl),x),m=new At;xt(m,0,-.04,0,.118,.06,.34,3751224);for(let b of[-1,1]){let N=xt(m,0,-.06,b*.165,.038,.043,.19,9539966);N.rotation.y=b*.27,_t(m,.042,.013,b*.25,.043,.043,.046,7830896,"z",8),_t(m,.042,.013,b*.279,.021,.021,.014,11184018,"z",6)}io(m);let y=m.children.find(b=>b.isMesh),_=new es(y.geometry,y.material,x);_.userData.fineTrackDetails=!0,xt(r,-.05,1.075,0,4.75,.1,.23,Oe);for(let b of[-1.45,-.48,.48,1.45])_t(r,b,.99,t*.04,.13,.13,.27,ue,"z",18);g.castShadow=!0,g.receiveShadow=!0,r.add(g,_);let v=new pe,T=0;function S(b,N,D){let{links:Y,pads:w,wheels:U,suspension:z,sprockets:$}=D,F=[];function k(C,V){F.push(new dt(C,V))}k(-2.52-.39,.84),k(-2.8,.52),k(a[0],.09+N[0]);for(let C=1;C<a.length;C++)k(a[C],.09+N[C]);k(2.8,.52+u),k(2.91,.84+u),k(2.86,1.06+u),k(2.69,1.2+u),k(2.49,1.24+u),k(1.2,1.18),k(0,1.16),k(-1.2,1.18),k(-2.52,1.24),k(-2.75,1.15),k(-2.88,1.02),F.push(F[0]);let G=[0];for(let C=1;C<F.length;C++)G.push(G[C-1]+F[C].distanceTo(F[C-1]));let W=G.at(-1),B=(-b%W+W)%W;for(let C=0;C<x;C++){let V=(B+C*W/x)%W,J=1;for(;G[J]<V;)J++;let tt=F[J-1],et=F[J],ct=(V-G[J-1])/(G[J]-G[J-1]),Z=Math.atan2(et.y-tt.y,et.x-tt.x),nt=tt.x+(et.x-tt.x)*ct,ft=tt.y+(et.y-tt.y)*ct;v.position.set(nt,ft,0),v.rotation.set(0,0,Z),v.updateMatrix(),Y.setMatrixAt(C,v.matrix),v.position.set(nt+Math.sin(Z)*.05,ft-Math.cos(Z)*.05,0),v.updateMatrix(),w.setMatrixAt(C,v.matrix)}Y.instanceMatrix.needsUpdate=w.instanceMatrix.needsUpdate=!0,U.forEach((C,V)=>{C.position.y=l+N[V],C.rotation.z=-b/h,z[V].position.y=(.96+l+N[V])/2}),$.forEach(C=>C.rotation.z=-b/.37)}let E={links:g,pads:_,wheels:o,suspension:c,sprockets:p};function L(b,N,D){T+=b*N,S(T,D,E)}function M(b){let N=Y=>b.children[r.children.indexOf(Y)],D={links:N(g),pads:N(_),wheels:o.map(N),suspension:c.map(N),sprockets:p.map(N)};return(Y,w)=>S(Y,w,D)}return{group:r,xs:a.map(b=>b*r.scale.x),side:t,offset:n,update:L,bindCopy:M,get travel(){return T}}}function Ha(i=!1,t="atlas"){if(qf=i,t!=="atlas")return Py(t);let e=new At,n=[ka(e,-1),ka(e,1)];Vn(e,[Me(2.62,-2.38,.91,.64,.27),Me(2.91,-2.67,1.12,1.28,.19),Me(2.25,-2.49,1.06,1.68,.24)],ls);for(let p of[-1,1]){xt(e,-.06,1.35,p*1.24,5.3,.13,.58,Le,!0);for(let[x,g]of[-1.92,-1.17,-.42,.33,1.08,1.83].entries()){xt(e,g,1.46,p*1.27,.71,.11,.51,x%3===1?Mi:ls,!0),xt(e,g,1.3,p*1.52,.71,.25,.08,x<2?Le:ls,!0);for(let m of[-.24,.24])_t(e,g+m,1.36,p*1.57,.024,.024,.021,ti,"z",6)}for(let x of[2.55,-2.44]){let g=xt(e,x,1.16,p*1.24,.37,.1,.56,Le,!0);g.rotation.z=x>0?-.3:.3}for(let x of[1.68,-2.11])xt(e,x,1.68,p*.88,.21,.16,.17,Le),xt(e,x+.11,1.69,p*.88,.018,.105,.125,ti);for(let x of[-1.83,-1.4])xt(e,x,1.74,p*1.16,.37,.38,.44,Mi,!0),xt(e,x,1.95,p*1.16,.41,.06,.48,Le,!0),xt(e,x,1.74,p*1.4,.06,.24,.025,ue)}for(let p of[-1,1]){for(let[x,g]of[-1.89,-1.16,-.42,.33,1.08,1.84].entries()){xt(e,g,1.528,p*1.26,.59,.022,.36,x%2?8620402:10133378);for(let m of[1.14,1.37])_t(e,g-.23,1.546,p*m,.027,.027,.024,ue,"y",6);for(let m of[-.17,.17])xt(e,g+m,1.42,p*1.565,.09,.1,.035,ue),_t(e,g+m,1.46,p*1.585,.028,.028,.1,Mi,"x",8)}vn(e,2.67,1.3,p*.76,.107,.034,5593676,"x"),no(e,[[2.45,1.54,p*.7],[2.14,1.7,p*.69],[1.71,1.73,p*.8],[1.48,1.73,p*.87]],.024,6054225),_t(e,2.14,1.72,p*.9,.13,.14,.18,Oe,"x",20),_t(e,2.241,1.72,p*.9,.096,.102,.035,14863500,"x",20),vn(e,2.26,1.72,p*.9,.106,.015,ue,"x"),no(e,[[2.17,1.62,p*1.03],[2.22,1.86,p*1.02],[2.22,1.91,p*.88],[2.22,1.84,p*.78],[2.16,1.64,p*.78]],.018,Le),no(e,[[-2.37,1.57,p*1.47],[-1.84,1.59,p*1.53],[-.94,1.62,p*1.51],[.12,1.63,p*1.49],[.83,1.6,p*1.48]],.034,5791570);for(let x of[-1.73,-.72,.42])xt(e,x,1.61,p*1.51,.062,.095,.086,11118479);for(let x of[2.19,2.37,2.55])_t(e,x,1.61-(x-2.19)*.62,p*.96,.035,.035,.032,11645597,"y",6)}for(let p of[-1,1]){let x=xt(e,2.43,1.57,p*.6,.92,.054,.35,9607034,!0);x.rotation.z=-.53;let g=xt(e,2.45,1.597,p*.59,.72,.017,.082,14273968);g.rotation.z=-.53;for(let y of[2.22,2.56]){let _=xt(e,y,1.64-(y-2.22)*.55,p*.67,.1,.037,.12,ue);_.rotation.z=-.5}let m=Zl(e,"FIELDWORKS",.4,1.32,p*1.57,.68,p);m.position.z+=p*.008}xt(e,1.53,1.76,.64,.4,.2,.32,Le,!0),xt(e,1.74,1.8,.64,.03,.065,.23,5732217);let s=xt(e,2.2,1.58,0,.76,.052,1.57,9738878,!0);s.rotation.z=-.47,Zl(e,"FW  /  07",2.48,1.56,-.07,.83,1).rotation.set(-Math.PI/2+.47,0,-Math.PI/2,"ZXY");for(let p of[-.49,.48]){let x=xt(e,-2.33,1.72,p,.29,.032,.52,Oe);for(let g=0;g<6;g++)xt(e,-2.45+g*.046,1.75,p,.018,.03,.47,Mi)}xt(e,-1.88,1.704,0,1.02,.055,1.32,Oe,!0);for(let p=0;p<12;p++)xt(e,-2.32+p*.079,1.755,0,.033,.047,1.22,ue);_t(e,1.8,1.735,-.12,.36,.36,.09,Le),_t(e,1.8,1.8,-.12,.32,.34,.045,Mi);for(let p of[-1,1])hs(e,[[2.25,1.64,p*.69],[2.43,1.56,p*.58],[2.64,1.44,p*.68]],ti),_t(e,-2.45,1.62,p*.77,.15,.15,.46,ue,"z",12);let o=new At;o.position.set(.16,1.7,0),e.add(o),_t(o,0,.06,0,.91,.9,.17,Oe,"y",32),Vn(o,[Me(1.21,-1.3,.84,.13,.36),Me(1.27,-1.36,1.01,.31,.29),Me(.95,-1.18,.78,.93,.29)],ls);let a=new At;a.position.set(1.04,.54,0),o.add(a),_t(o,1.08,.54,0,.27,.27,.69,ue,"z",30);let c=new At;a.add(c),xt(a,.05,0,0,.53,.48,.59,Le,!0),_t(c,.43,0,0,.178,.2,.58,Le,"x",12),_t(c,1.3,0,0,.103,.155,1.5,Mi,"x",12),_t(c,2.34,0,0,.079,.104,.82,ls,"x",12);for(let[p,x,g,m]of[[.53,.19,.15,ue],[.66,.185,.065,eo],[1.36,.145,.21,Le],[2.65,.114,.22,Le],[2.7,.116,.06,eo],[2.86,.145,.24,ue]])_t(c,p,0,0,x,x,g,m,"x",12);_t(c,2.984,0,0,.106,.106,.012,Oe,"x",24),vn(c,2.991,0,0,.11,.014,10067596,"x");for(let p of[.34,.41,.48,.75,1.08,1.5,1.59,2.16,2.32])vn(c,p,0,0,p<.54?.183:p<1.6?.14:.103,.012,5331274,"x");for(let p of[-1,1])_t(a,.05,0,p*.31,.17,.17,.042,ls,"z",24),_t(a,.05,0,p*.34,.073,.073,.04,ue,"z",8);let h=new pe;h.position.set(3.03,0,0),c.add(h);let l=new pe;l.position.set(-.71,.83,-1.01),o.add(l);let u=new At;u.position.copy(l.position),o.add(u),xt(u,0,0,0,.41,.19,.04,Oe,!0);let f=new At;f.position.y=.1,u.add(f),xt(f,0,-.09,-.035,.44,.19,.055,ue,!0);for(let p of[-1,1]){xt(o,-.24,.53,p*.933,1.09,.26,.09,Le,!0);for(let g of[0,.1]){let m=xt(o,-.68+g,.53,p*.983,.046,.225,.015,eo);m.rotation.z=-.22}xt(o,-.91,.63,p*.9,.4,.25,.15,Mi,!0);for(let g of[-.12,.12])xt(o,-.91+g,.63,p*.982,.029,.24,.027,ue);for(let g of[.53,.69,.85])_t(o,g,.46,p*.976,.035,.035,.034,ti,"z",6);let x=Zl(o,"T-07",-.25,.54,p*.982,.7,p);x.rotation.z=0;for(let g of[-.92,-.65,.44]){let m=p*(.85-(g>.4?.04:0));hs(o,[[g,.67,m],[g,.77,m+p*.1],[g+.19,.77,m+p*.1],[g+.19,.67,m]],ue)}}_t(o,-.38,.98,-.29,.44,.47,.1,Le,"y",24),_t(o,-.38,1.05,-.29,.395,.4,.09,Mi,"y",24);for(let p=0;p<8;p++){let x=p*Math.PI/4;_t(o,-.38+Math.cos(x)*.34,1.107,-.29+Math.sin(x)*.34,.026,.026,.02,Oe,"y",6)}hs(o,[[-.48,1.1,-.29],[-.48,1.19,-.29],[-.24,1.19,-.29],[-.24,1.1,-.29]],Oe),_t(o,.34,.99,.32,.23,.26,.12,Le),xt(o,.36,1.15,.32,.41,.2,.34,Mi,!0),xt(o,.573,1.15,.32,.025,.11,.26,2636343),_t(o,-.85,1.03,.39,.13,.16,.17,Oe),_t(o,-.85,1.18,.39,.11,.12,.18,eo),_t(o,-.85,1.28,.39,.09,.115,.036,ti);for(let[p,x,g]of[[-.97,-.48,1.19],[-1.07,.53,.82]])_t(o,p,.98,x,.075,.1,.13,Le),ei(o,[p,1.02,x],[p-.14,1.02+g,x],.012,Oe),ei(o,[p-.134,.98+g,x],[p-.143,1.05+g,x],.019,eo);for(let p of[-1,1]){let x=xt(o,.3,.62,p*.914,.59,.3,.055,10659210,!0);x.rotation.x=-p*.31;for(let m of[.1,.5])_t(o,m,.64,p*.95,.031,.031,.025,ue,"z",6);let g=xt(o,.3,.62,p*.952,.073,.23,.011,14735286);g.rotation.x=-p*.31}xt(o,-.83,.976,.03,.32,.055,.39,ue,!0);for(let p=0;p<7;p++)xt(o,-.94+p*.036,1.008,.03,.012,.018,.3,Oe);vn(o,-.38,1.095,-.29,.387,.016,7962217,"y");for(let p of[-.52,-.28])_t(o,p,1.092,.091,.043,.043,.15,ue,"x",10);for(let p of[-1,1]){no(o,[[.84,.94,p*.53],[.57,.953,p*.68],[-.38,.956,p*.72],[-.96,.95,p*.62]],.015,10790795);for(let x=0;x<7;x++)_t(o,-.84+x*.24,.953,p*.66,.026,.026,.025,ue,"y",6);for(let x=0;x<2;x++){let g=.05+x*.32;xt(o,g,.999,p*.58,.21,.13,.12,Le,!0),xt(o,g+.11,1.018,p*.58,.017,.065,.095,4813425)}}_t(o,.59,1.16,.32,.087,.1,.06,Oe,"x",20),_t(o,.624,1.16,.32,.066,.071,.018,4815739,"x",20),_t(o,.638,1.182,.338,.016,.018,.008,12704201,"x",10);for(let p of[-.42,.29]){_t(o,-1.37,.73,p,.235,.23,.64,10326385,"z",24);for(let x of[-.21,.18])_t(o,-1.37,.73,p+x,.246,.244,.059,5461831,"z",24),xt(o,-1.38,.965,p+x,.09,.04,.075,ue);for(let x of[.16,.11,.065])vn(o,-1.37,.73,p-.322,x,.011,8156254)}for(let p of[.37,.67])hs(o,[[-1.17,p,-.71],[-1.63,p,-.71],[-1.63,p,.71],[-1.17,p,.71]],ue);for(let p of[-.7,-.24,.24,.7])ei(o,[-1.63,.37,p],[-1.63,.67,p],.018,ue);xt(o,-1.44,.46,0,.27,.29,1.18,Le,!0);let d=[{node:o,p:new I(.36,1.22,.32),cn:"\u5168\u666F\u89C2\u6D4B\u4EEA",id:"01"},{node:n[0].group,p:new I(-1.14,.61,-.3),cn:"\u72EC\u7ACB\u60AC\u6302\u5C65\u5E26",id:"02"}];return io(e),{root:e,turret:o,boom:a,slide:c,mouth:h,ejection:l,portLid:f,tracks:n,anchors:d,turretY:1.7,eye:new I(.44,1.2,-.16)}}var wy={ft:{paint:7831649,trim:5398093,offset:.77,length:.77,width:.78,radius:.25,frontLift:.64,wheels:[-1.93,-1.45,-.97,-.49,-.01,.47,.95,1.43,1.91],turretX:.26,turretY:1.57,gunX:.5,gunY:.48,barrel:.72,roof:1.02,portZ:.53},sherman:{paint:7435855,trim:5199423,offset:1.08,length:.91,width:.86,radius:.35,wheels:[-1.98,-1.32,-.33,.33,1.32,1.98],turretX:.19,turretY:1.93,gunX:.88,gunY:.61,barrel:1.95,roof:1.04,portZ:.85},type59:{paint:6649420,trim:4807232,offset:1.2,length:1,width:1,radius:.5,wheels:[-1.98,-1.02,-.06,.9,2.06],turretX:.17,turretY:1.5,gunX:1.02,gunY:.44,barrel:3,roof:.9,portZ:.95},abrams:{paint:11706490,trim:8616279,offset:1.32,length:1.1,width:1.1,radius:.36,wheels:[-2.1,-1.4,-.7,0,.7,1.4,2.1],turretX:.1,turretY:1.55,gunX:1.32,gunY:.54,barrel:2.95,roof:.93,portZ:1.06}};function Un(i,t,e,n,s=20){return Array.from({length:s},(r,o)=>{let a=o*2*Math.PI/s;return[i+t*Math.cos(a),n,e*Math.sin(a)]})}function Va(i,t,e,n,s,r){_t(i,t,e+.045,n,s,s*1.05,.09,r.trim,"y",20),_t(i,t,e+.105,n,s*.9,s*.92,.042,r.paint,"y",20),hs(i,[[t-.09,e+.12,n],[t-.09,e+.18,n],[t+.09,e+.18,n],[t+.09,e+.12,n]],Oe)}function Wa(i,t,e,n,s){xt(i,t,e,0,.78,.045,n,s.trim);for(let r=0;r<8;r++)xt(i,t-.32+r*.09,e+.035,0,.035,.032,n*.9,s.paint)}function Yf(i,t,e,n,s,r,o){let a=new ns;for(let h=0;h<10;h++){let l=Math.PI/2+h*Math.PI/5,u=h%2?s*.42:s,f=Math.cos(l)*u,d=Math.sin(l)*u;h?a.lineTo(f,d):a.moveTo(f,d)}a.closePath();let c=or(i,new Qs(a),o,t,e,n);r<0&&(c.rotation.y=Math.PI)}function Ty(i,t,e,n){Vn(i,[Me(1.64,-1.88,.55,.48,.19),Me(1.76,-1.87,.63,1.07,.14),Me(.94,-1.52,.56,1.56,.14)],n.paint);for(let s of e){let r=s.group,o=s.side;Vn(r,[Me(2.48,-2.4,.13,.58,.07),Me(2.48,-2.5,.13,1.04,.07)],n.trim);for(let a=0;a<12;a++)_t(r,-2.28+a*.39,.93,o*.15,.034,.034,.039,ti,"z",8);for(let a of[-1.65,-.4,.85])ei(r,[a,.97,o*.18],[a+.38,.59,o*.18],.058,n.paint);vn(r,2.51,1.47,o*.24,.32,.038,n.paint),ei(i,[-1.44,.65,o*.45],[-2.51,.74,o*.36],.065,n.trim),ei(i,[-2.51,.74,o*.36],[-2.86,1.03,o*.3],.059,n.trim)}xt(i,-2.7,.9,0,.5,.1,.68,n.trim).rotation.z=-.5,Vn(t,[Un(0,.61,.55,.01,8),Un(0,.62,.55,.22,8),Un(-.03,.51,.45,.85,8)],n.paint),_t(t,0,.9,0,.28,.34,.19,n.trim,"y",12),_t(t,0,1.04,0,.2,.28,.11,n.paint,"y",12);for(let s=0;s<8;s++){let r=s*Math.PI/4;for(let o of[.27,.65])_t(t,.56*Math.cos(r),o,.5*Math.sin(r),.032,.032,.04,11642502)}xt(i,1.14,1.38,0,.32,.36,.72,n.paint,!0),xt(i,1.315,1.44,0,.035,.065,.42,Oe);for(let s of[-1,1]){let r=s*.54;xt(t,-.01,.48,r,.39,.32,.035,n.trim,!0),xt(t,-.01,.55,r+s*.025,.23,.042,.02,Oe);for(let o of[-.16,.14])for(let a of[.35,.63])_t(t,o,a,r+s*.029,.021,.021,.018,12628365,"z",8);for(let o of[-1.4,-.92,-.45])xt(i,o,1.34,s*.58,.29,.08,.035,n.trim)}Wa(i,-1.1,1.54,.63,n)}function Ey(i,t,e,n){Vn(i,[Me(2.17,-2.2,.87,.6,.22),Me(2.49,-2.31,1.05,1.18,.16),Me(1.5,-2.08,.84,1.92,.17)],n.paint);for(let s of e){let r=s.group,o=s.side;for(let a of[-1.65,0,1.65]){_t(r,a,.89,o*.28,.23,.23,.13,n.trim,"z",12),xt(r,a,.94,o*.27,.45,.27,.17,n.paint,!0);for(let c of[-1,1])ei(r,[a,.94,o*.32],[a+.34*c,.47,o*.32],.067,n.paint)}_t(i,1.57,1.83,o*.66,.24,.32,.19,n.paint),xt(i,1.72,1.93,o*.66,.15,.08,.16,n.trim),_t(i,2.24,1.42,o*.83,.115,.12,.15,n.trim,"x"),_t(i,2.325,1.42,o*.83,.093,.093,.025,ti,"x")}Vn(t,[Un(-.16,1.11,.89,.04),Un(-.14,1.13,.92,.43),Un(-.18,.95,.78,.85),Un(-.22,.73,.58,1.01)],n.paint);for(let s of[-1,1]){xt(t,-.15,.48,s*.9,.6,.45,.032,n.paint),Yf(t,-.15,.49,s*.925,.2,s,15328461);for(let o of[-.78,.27])vn(t,o,.82,s*.62,.065,.018,n.trim);vn(i,2.06,1.6,s*.84,.13,.023,n.trim,"x");let r=xt(i,-1.58,1.43,s*1.02,.71,.29,.22,8484954,!0);r.rotation.z=.04;for(let o of[-1.8,-1.36])xt(i,o,1.44,s*1.14,.043,.28,.025,n.trim)}xt(t,-1.06,.47,0,.52,.48,.98,n.paint,!0),_t(t,.9,.59,0,.33,.33,.82,n.trim,"z",20),Va(t,-.27,1.01,.2,.31,n),Wa(i,-1.54,1.93,1.18,n)}function Ay(i,t,e,n){Vn(i,[Me(2.5,-2.46,.95,.55,.18),Me(2.77,-2.57,1.15,1.09,.15),Me(1.98,-2.48,1.06,1.49,.16)],n.paint),Vn(t,[Un(-.06,1.24,1.05,.01,28),Un(-.08,1.29,1.08,.24,28),Un(-.12,1.13,.95,.58,28),Un(-.16,.83,.69,.82,28),Un(-.2,.43,.38,.9,28)],n.paint);for(let s of[-1,1]){xt(i,0,1.31,s*1.19,5.43,.09,.52,n.trim,!0);for(let r of[-1.7,-.98])xt(i,r,1.48,s*1.22,.61,.25,.43,n.paint,!0),xt(i,r,1.62,s*1.22,.63,.035,.45,n.trim);_t(i,-2.76,1.24,s*.67,.24,.24,.84,5792580,"z",18);for(let r of[-.27,.27])vn(i,-2.76,1.24,s*.67+r,.245,.021,n.trim);no(t,[[-.8,.43,s*.8],[-.79,.48,s*.95],[-.13,.49,s*1.1],[.39,.45,s*1.02]],.023,4279356),xt(t,-.09,.4,s*1.043,.46,.3,.032,n.paint),Yf(t,-.09,.4,s*1.073,.145,s,10699826);for(let r of[.52,1.28])xt(i,r,1.4,s*1.21,.59,.075,.43,n.paint,!0);_t(i,2.03,1.51,s*.82,.115,.12,.15,n.trim,"x",16),_t(i,2.11,1.51,s*.82,.091,.091,.024,ti,"x",16),Va(t,-.29,.83,s*.43,.27,n)}Wa(i,-1.87,1.5,1.45,n)}function Cy(i,t,e,n){Vn(i,[Me(2.96,-2.89,1,.54,.26),Me(3.04,-2.87,1.32,1.13,.21),Me(1.96,-2.73,1.25,1.54,.16)],n.paint),Vn(t,[Me(1.55,-1.91,.91,.07,.43),Me(1.48,-2.02,1.19,.34,.47),Me(.91,-1.86,1.01,.92,.39)],n.paint);for(let s of[-1,1]){for(let r=0;r<7;r++){let o=-2.45+r*.78;xt(i,o,1.13,s*1.55,.75,.62,.115,r%3===0?n.trim:n.paint,!0);for(let a of[-.24,.24])_t(i,o+a,1.38,s*1.62,.032,.032,.024,ue,"z",6)}xt(i,2.51,1.41,s*1.12,.36,.14,.26,n.trim,!0),xt(i,2.7,1.42,s*1.12,.024,.085,.19,ti),hs(t,[[-.89,.51,s*1.17],[-1.02,.54,s*1.4],[-2.19,.54,s*1.4],[-2.19,.54,s*.7]],n.trim),hs(t,[[-1,.76,s*1.12],[-1.03,.78,s*1.4],[-2.19,.78,s*1.4],[-2.19,.78,s*.7]],n.trim);for(let r of[-1.86,-1.38])xt(t,r,.65,s*1.19,.39,.26,.31,9536612,!0),xt(t,r,.67,s*1.35,.055,.24,.024,n.trim);for(let r of[-.6,-.3,0])xt(t,r,.65,s*1.1,.14,.19,.085,n.trim,!0);for(let r of[-2.18,-1.63,-1.04])ei(t,[r,.5,s*1.4],[r,.8,s*1.4],.025,n.trim)}Va(t,-.28,.94,.43,.34,n),Va(t,-.61,.94,-.41,.26,n),xt(t,.42,1.06,-.48,.45,.3,.37,n.paint,!0),xt(t,.653,1.08,-.48,.018,.12,.25,3755600),Wa(i,-2.15,1.55,1.88,n)}var Ry={ft:Ty,sherman:Ey,type59:Ay,abrams:Cy};function Py(i){let t=wy[i],e=new At,n=new At,s=new At,r=new At,o=[ka(e,-1,t),ka(e,1,t)];n.position.set(t.turretX,t.turretY,0),e.add(n),n.add(s),s.position.set(t.gunX,t.gunY,0),s.add(r),_t(n,0,.05,0,t.portZ*.89,t.portZ*.85,.15,t.trim,"y",24),Ry[i](e,n,o,t);let a=t.barrel;xt(s,.035,0,0,.35,.32,i==="ft"?.3:.49,t.trim,!0),_t(r,a*.51,0,0,.077,.13,a,t.paint,"x",18),_t(r,a*.13,0,0,.155,.178,a*.25,t.trim,"x",16),i==="abrams"&&_t(r,a*.58,0,0,.135,.155,.65,t.paint,"x",16),i==="type59"&&_t(r,a*.89,0,0,.119,.119,.4,t.paint,"x",18),_t(r,a+.02,0,0,.079,.079,.028,Oe,"x",18),vn(r,a+.038,0,0,.08,.012,t.trim,"x");let c=new pe;r.add(c),c.position.x=a+.06;let h=new pe,l=new At;n.add(h),h.position.set(-.35,t.gunY,-t.portZ),h.add(l),xt(l,0,0,-.028,.28,.13,.05,t.trim,!0);let u={ft:["\u94C6\u63A5\u70AE\u5854","\u9AD8\u4F4D\u5BFC\u8F6E"],sherman:["\u94F8\u9020\u70AE\u5854","\u6210\u5BF9\u8F6E\u7EC4"],type59:["\u5706\u9876\u70AE\u5854","\u5927\u76F4\u5F84\u8D1F\u91CD\u8F6E"],abrams:["\u6954\u5F62\u70AE\u5854","\u5206\u6BB5\u4FA7\u88D9\u677F"]},f=[{node:n,p:new I(.17,t.roof*.8,-t.portZ*.46),cn:u[i][0],id:"01"},{node:o[0].group,p:new I(i==="ft"?2.5:-1.25,i==="ft"?1.47:.65,-.3),cn:u[i][1],id:"02"}];return io(e),{root:e,turret:n,boom:s,slide:r,mouth:c,ejection:h,portLid:l,tracks:o,anchors:f,turretY:t.turretY,eye:new I(.48,t.roof+.35,-.11)}}var tn=32,dn=48,Gn=dn*2,Iy=(i,t,e)=>Math.max(t,Math.min(e,i)),Zf={city:{seed:7,colors:[186,188,174],line:"#7d877c",stone:[],rocks:0},ridge:{seed:24,amplitude:.91,colors:[224,221,205],line:"#81866d",stone:[10264205,11644053,9540224],rocks:136},dune:{seed:69,amplitude:1.23,colors:[228,216,190],line:"#9e8965",stone:[11837825,12627084,11115910],rocks:48},basalt:{seed:91,amplitude:.61,colors:[216,217,202],line:"#7c8476",stone:[8554366,10658969,9606794],rocks:270}};function Jf(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Xa(i,t,e){let n=Math.sin,s=Math.cos;if(i==="city")return sr(t,e);let r=(o,a,c,h)=>{let l=(t-o)**2/(c*c)+(e-a)**2/(h*h);return Math.max(0,1-l)**2};return i==="dune"?3.8*r(12,16,15,9)+2.4*r(-19,-19,11,14)+.94*n(t*.3+e*.12+.68*n(e*.16))+.31*n(t*.57+e*.24+.85*n(e*.15))+.32*s(e*.17):i==="basalt"?3.2*r(-17,15,12,13)+2*r(22,-18,12,10)+.44*n(t*.31+e*.1)*s(e*.27)+.29*n(t*.53-e*.28)+.12*s(t*.81+e*.39)+.43*n(e*.095):4.3*r(-14,-18,14,12)+2.8*r(18,18,14,10)+.93*n(t*.19+.85*n(e*.17))+.6*s(e*.22-t*.13)+.26*n(t*.41+e*.18)+.12*s(e*.59+t*.14)}function Ly(i,t){i.save(),i.scale(t,t),i.translate(dn,dn);let e=(n,s,r,o,a)=>{i.fillStyle=a,i.fillRect(n,s,r,o)};for(let n=-48;n<48;n+=16)for(let s=-48;s<48;s+=16)e(n+3.1,s+3.1,9.8,9.8,"#b9baa9"),e(n+3.32,s+3.32,9.36,9.36,"#d9d6c4"),e(n+4.25,s+4.25,7.5,7.5,"#c0c3ac");for(let n=-48;n<=48;n+=16)e(n-3.1,-48,6.2,96,"#969e96"),e(-48,n-3.1,96,6.2,"#969e96");for(let n=-48;n<48;n+=16)for(let s=-48;s<48;s+=16){for(let r of[5.3,8.5])e(n+r,s-.055,1.55,.11,"#e6dbab"),e(n-.055,s+r,.11,1.55,"#e6dbab");for(let r=0;r<6;r++)for(let o of[-1,1])e(n+o*3.65-.36,s-2.36+r*.87,.72,.3,"#eee8d3"),e(n-2.36+r*.87,s+o*3.65-.36,.3,.72,"#eee8d3")}e(Fe.x-Fe.rx,Fe.z-Fe.rz,2*Fe.rx,2*Fe.rz,"#b7a890");for(let n=0;n<5;n++)e(-1.1+n*.5,.3,.075,1.66,"#877b69");for(let n of[-3.4,3.1])e(n,.33,.23,1.64,"#ead9ab");e(3.15,3.15,9.7,9.7,"#ccc5ac"),i.restore()}function Uy(i){let t=Zf[i],e=Jf(t.seed),n=240,s=1536,r=document.createElement("canvas");r.width=r.height=s;let o=document.createElement("canvas");o.width=o.height=n+1;let a=o.getContext("2d"),c=a.createImageData(n+1,n+1),h=new Float32Array((n+1)*(n+1));for(let y=0;y<=n;y++)for(let _=0;_<=n;_++){let v=_/n*Gn-dn,T=y/n*Gn-dn,S=Xa(i,v,T),E=y*(n+1)+_;h[E]=S;let L=S*3+(S-Xa(i,v-.4,T-.35))*12+(e()-.5)*2;for(let M=0;M<3;M++)c.data[E*4+M]=t.colors[M]+L;c.data[E*4+3]=255}a.putImageData(c,0,0);let l=r.getContext("2d");l.drawImage(o,0,0,s,s);let u=o;i==="city"&&(Ly(l,s/Gn),u=document.createElement("canvas"),u.width=u.height=s,u.getContext("2d").drawImage(r,0,0));let f=[[],[]],d=s/Gn;l.strokeStyle="rgba(90,101,79,.14)",l.lineWidth=.85,l.beginPath();for(let y=0;y<=s;y+=2*d)l.moveTo(y,0),l.lineTo(y,s),l.moveTo(0,y),l.lineTo(s,y);l.stroke(),l.strokeStyle="rgba(83,90,73,.29)",l.lineWidth=1,l.beginPath();for(let y=4;y<Gn;y+=8)for(let _=4;_<Gn;_+=8){let v=y*d,T=_*d;l.moveTo(v-3,T),l.lineTo(v+3,T),l.moveTo(v,T-3),l.lineTo(v,T+3)}l.stroke();for(let y=0;y<16500;y++){let _=e()*s,v=e()*s,T=e()*1.25+.2;l.fillStyle=e()>.5?"#5f67501f":"#fffbe239",l.fillRect(_,v,T,T*.6)}let p=document.createElement("canvas");p.width=p.height=s,p.getContext("2d").drawImage(r,0,0);let x=s/n,g=new Map,m=i==="basalt"?.085:.13;for(let y=0;y<n&&i!=="city";y++)for(let _=0;_<n;_++){let v=y*(n+1)+_,T=[h[v],h[v+1],h[v+n+2],h[v+n+1]],S=[_,_+1,_+1,_],E=[y,y,y+1,y+1],L=Math.ceil(Math.min(...T)/m),M=Math.floor(Math.max(...T)/m);for(let b=L;b<=M;b++){let N=b*m,D=[];for(let w=0;w<4;w++){let U=(w+1)%4;if(T[w]<N==T[U]<N)continue;let z=(N-T[w])/(T[U]-T[w]);D.push([(S[w]+z*(S[U]-S[w]))*x,(E[w]+z*(E[U]-E[w]))*x])}g.has(b)||g.set(b,new Path2D);let Y=g.get(b);for(let w=1;w<D.length;w+=2){Y.moveTo(...D[w-1]),Y.lineTo(...D[w]);for(let U of[D[w-1],D[w]]){let z=U[0]/d-dn,$=U[1]/d-dn;f[b%4===0?1:0].push(z,Xa(i,z,$)+.022,$)}}}}l.strokeStyle=t.line;for(let[y,_]of g)l.globalAlpha=y%4===0?.65:.4,l.lineWidth=y%4===0?1.65:.88,l.stroke(_);return l.globalAlpha=1,{chart:r,plain:p,surface:u,vectorLines:f}}function Dy(i){let t=new vi(i);return t.colorSpace=ge,t.anisotropy=4,t}function $f(i){let t=Zf[i],e=Jf(t.seed+18),n=(_,v)=>Xa(i,_,v),s=new At,r=Uy(i),o=new yn(Gn,Gn,192,192);o.rotateX(-Math.PI/2);let a=o.attributes.position,c=o.attributes.uv;for(let _=0;_<a.count;_++){let v=a.getX(_),T=a.getZ(_);a.setY(_,n(v,T)),c.setXY(_,(v+dn)/Gn,1-(T+dn)/Gn)}o.computeVertexNormals();let h=[Dy(r.surface)],l=new Lt(o,new Pe({map:h[0],roughness:1}));l.receiveShadow=!0,s.add(l);let u=new At;s.add(u);for(let _=0;_<2;_++){let v=new jt;v.setAttribute("position",new Dt(r.vectorLines[_],3)),u.add(new jn(v,new Rn({color:_?9077866:10788224,transparent:!0,opacity:_?.66:.4,depthWrite:!1})))}let f=[];for(let _=-dn;_<=dn&&i!=="city";_+=4)for(let v=-dn;v<dn;v+=.5)f.push(_,n(_,v)+.016,v,_,n(_,v+.5)+.016,v+.5,v,n(v,_)+.016,_,v+.5,n(v+.5,_)+.016,_);let d=new jt;d.setAttribute("position",new Dt(f,3)),s.add(new jn(d,new Rn({color:9213052,transparent:!0,opacity:.19,depthWrite:!1})));let p=[],x=new pe,g=new js(1,0),m=new es(g,new Pe({color:16777215,roughness:1,flatShading:!0}),t.rocks*4),y=0;for(let _=0;_<t.rocks;_++){let v=(e()-.5)*78,T=(e()-.5)*78;for(let S=0;S<4;S++){let E=v+(e()-.5)*2.7,L=T+(e()-.5)*2.7;if(Math.hypot(E,L)<4.3)continue;let M=(S===0?.28+e()*.4:.07+e()*.19)*(i==="dune"?.75:1);x.position.set(E,n(E,L)+M*.14,L),x.rotation.set(e()*.45,e()*6,e()*.35),x.scale.set(M*(1.1+e()*.7),M*(.5+e()*.45),M*.86),x.updateMatrix(),m.setMatrixAt(y,x.matrix),m.setColorAt(y,new Ft(t.stone[Math.floor(e()*3)])),y++,M>.5&&p.push({x:E,z:L,r:M*1.4})}}return m.count=y,m.castShadow=!0,m.receiveShadow=!0,s.add(m),{group:s,ground:l,charts:{chart:r.chart,plain:r.plain},stones:p,he:n,extent:dn,span:Gn,setContours(_){u.visible=_},dispose(){s.traverse(_=>{_.geometry?.dispose(),_.material?.dispose()}),h.forEach(_=>_.dispose())}}}function ro(i,t,e){if(!i.hx)return Math.hypot(t-i.x,e-i.z)-i.r;let n=Math.abs(t-i.x)-i.hx,s=Math.abs(e-i.z)-i.hz;return Math.hypot(Math.max(n,0),Math.max(s,0))+Math.min(Math.max(n,s),0)}function Ny(i,t,e,n){let s=0,r=1;for(let[o,a]of[["x",i.hx],["z",i.hz]]){let c=e[o]-t[o],h=t[o]-i[o],l=a+n;if(Math.abs(c)<1e-8){if(Math.abs(h)>=l)return!1;continue}let u=(-l-h)/c,f=(l-h)/c;if(s=Math.max(s,Math.min(u,f)),r=Math.min(r,Math.max(u,f)),s>r)return!1}return!0}var ar=2,so=2*tn/ar+1;function qa(i,t,e,n=!1){let s=e.x-t.x,r=e.z-t.z,o=s*s+r*r;for(let a of i){if(a.hx){if(Ny(a,t,e,1.85))return!1;continue}let c=a.r+1.5,h=t.x-a.x,l=t.z-a.z,u=o?Iy(-(h*s+l*r)/o,0,1):0;if(!(n&&u===0&&o&&(e.x-a.x)**2+(e.z-a.z)**2>h*h+l*l)&&(h+u*s)**2+(l+u*r)**2<c*c)return!1}return!0}function Kf(i,t){let e=Array.from({length:so*so},(n,s)=>{let r=s%so*ar-tn,o=Math.floor(s/so)*ar-tn,a={x:r,z:o,id:s,height:i.he(r,o),neighbors:[]};return a.open=qa(t,a,a),a.rough=i.stones.some(c=>Math.hypot(c.x-r,c.z-o)<c.r+1.3),a});for(let n of e)if(n.open)for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){if(!s&&!r||Math.abs(n.x+s*ar)>tn||Math.abs(n.z+r*ar)>tn)continue;let o=e[n.id+r*so+s];if(!o.open||!qa(t,n,o))continue;let a=Math.hypot(s,r)*ar,c=(o.height-n.height)/a;n.neighbors.push({id:o.id,cost:a*(1+c*c*5)+(o.rough?13:0)})}return{cells:e,obstacles:t}}function jf(i,t,e){let{cells:n,obstacles:s}=i;function r(m,y){let _=null,v=1/0;for(let T of n){let S=(T.x-m.x)**2+(T.z-m.z)**2;S>=v||!T.open||y&&!qa(s,m,T,!0)||(_=T,v=S)}return _}let o=r(t,!0),a=qa(s,e,e),c=r(e,a),h={x:t.x,z:t.z};if(!o||!c)return[h];let l=new Set([o.id]),u=new Int16Array(n.length).fill(-1),f=new Float64Array(n.length).fill(1/0);f[o.id]=0;let d=m=>Math.hypot(n[m].x-c.x,n[m].z-c.z),p=o;for(;l.size;){let m=-1,y=1/0;for(let v of l){let T=f[v]+d(v);T<y&&(m=v,y=T)}let _=n[m];if(l.delete(m),d(m)<d(p.id)&&(p=_),m===c.id)break;for(let v of _.neighbors){let T=f[m]+v.cost;T>=f[v.id]||(f[v.id]=T,u[v.id]=m,l.add(v.id))}}let x=[];for(let m=p.id;m!==-1;m=u[m])x.push({x:n[m].x,z:n[m].z});let g=[h,...x.reverse()];return p===c&&a&&g.push(e),g.filter((m,y,_)=>!y||Math.hypot(m.x-_[y-1].x,m.z-_[y-1].z)>.001)}var $l=new Map;function Fy(i){return $l.has(i)||$l.set(i,new Pe({color:i,roughness:.82})),$l.get(i)}function jl(i,t,e,n,s,r){let o=new Lt(t,Fy(e));return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Tt(i,t,e,n,s,r,o,a){return jl(i,new je(s,r,o),a,t,e,n)}function Ue(i,t,e,n,s,r,o,a,c=16){return jl(i,new Qe(s,r,o,c),a,t,e,n)}function Kl(i,t,e,n,s){let r=new I(...t),o=new I(...e),a=o.clone().sub(r),c=Ue(i,0,0,0,n,n,a.length(),s,6);return c.position.copy(r).add(o).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new I(0,1,0),a.normalize()),c}function us(i){let t=[];for(let n of[...i.children]){if(!n.isMesh)continue;n.updateMatrix();let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrix),s.deleteAttribute("uv");let r=new Float32Array(s.attributes.position.count*3);for(let o=0;o<r.length;o+=3)n.material.color.toArray(r,o);s.setAttribute("color",new de(r,3)),t.push(s),n.geometry.dispose(),i.remove(n)}if(!t.length)return;let e=new Lt(as(t),new Pe({vertexColors:!0,roughness:.86}));e.castShadow=e.receiveShadow=!0,i.add(e),t.forEach(n=>n.dispose())}function Oy(i,t){let e=t==="dune"?12626052:t==="basalt"?9805465:12040098,n=5858905;Tt(i,0,-.17,0,3.4,1.12,2.63,9540999),Tt(i,0,1.17,0,3.15,1.76,2.34,e);for(let s=0;s<15;s++)for(let r of[-1,1])Tt(i,-1.5+s*.214,1.15,r*1.186,.032,1.67,.032,10527634);for(let s of[-1.23,1.23])Tt(i,0,1.8,s,3.2,.12,.06,n),Tt(i,0,.54,s,3.23,.15,.055,n);Tt(i,0,2.085,0,3.52,.15,2.68,n);for(let s=0;s<17;s++)Tt(i,-1.64+s*.202,2.18,0,.06,.038,2.57,9542019);for(let s of[-.72,.72])Tt(i,s,1.27,-1.23,.75,.62,.075,n),Tt(i,s,1.28,-1.277,.62,.44,.025,4809316),Tt(i,s,1.28,-1.298,.032,.44,.018,e),Tt(i,s,.93,-1.28,.85,.075,.15,n);Tt(i,1.596,1.1,.11,.07,1.51,.78,n),Tt(i,1.64,1.45,.11,.05,.37,.6,5137763),Tt(i,1.7,.4,.1,.52,.17,.95,10987930),Tt(i,-.75,2.38,.35,.75,.35,.73,e);for(let s=0;s<6;s++)Tt(i,-.99+s*.1,2.57,.35,.032,.026,.6,n);Ue(i,1.24,2.82,.8,.029,.034,1.42,n),Ue(i,1.24,3.55,.8,.057,.057,.1,13992008)}function zy(i){for(let e of[-.64,.64])for(let n of[-.64,.64])Tt(i,e,1.25,n,.1,2.5,.1,7635051),Tt(i,e,.1,n,.32,.2,.32,11184534);for(let e of[-.64,.64])Kl(i,[-.64,.25,e],[.64,2.2,e],.033,7635051),Kl(i,[.64,.25,e],[-.64,2.2,e],.033,7635051);Tt(i,0,2.39,0,1.86,.16,1.84,5858646),Ue(i,0,2.94,0,.7,.72,.99,12696996,24),Ue(i,0,3.49,0,.23,.72,.16,7635051,24),Ue(i,0,2.57,0,.74,.74,.08,7635051,24);for(let e=0;e<9;e++)Tt(i,.87,.24+e*.255,0,.036,.042,.39,7635051);for(let e of[-.22,.22])Tt(i,.87,1.31,e,.05,2.56,.047,7635051)}function Qf(i,t,e,n){Tt(i,t,n*.5,e,n,n,n*.82,10852987);for(let s of[-.32,.32])Tt(i,t+s*n,n*.51,e,n*.065,n*1.03,n*.85,6581851)}function By(i,t,e,n,s){let r=new At;r.position.set(e,i.he(e,n),n),t.add(r),r.rotation.y=Math.atan2(-e,-n),Tt(r,0,.12,0,1.19,.22,.78,7831148);for(let c of[-1,1])Tt(r,c*.32,.88,0,.09,1.5,.12,6056025),Kl(r,[c*.33,.2,-.33],[c*.33,.96,0],.038,7370852);let o=new At;o.position.y=1.37,r.add(o);for(let c of[-1,1])for(let[h,l,u]of[[.68,0,4870983],[.6,.04,14595966],[.47,.061,13137986],[.34,.079,15787196],[.2,.097,12543800],[.085,.115,15851433]]){let f=Ue(o,0,.41,c*l,h,h,.035,u,32);f.rotation.x=Math.PI/2}us(o),us(r);let a=new I(e,r.position.y+1.78,n);return{x:e,z:n,index:s,center:a,pivot:o,down:0}}function ky(i,t,e,n,s,r){let o=[13082239,11843489,13220251,10926512],a=[10246209,5731694,12160082,6913673],c=r%4,h=[2,3,2,4][c],l=[6,5.6,6.45,5.05][c],u=[5.3,6.1,4.7,5.4][c],f=.48+h*1.5,d=new At,p=o[c],x=14866364,g=5401449;d.position.set(n,0,s),i.add(d),Tt(d,0,.14,0,l+.4,.28,u+.4,8752254),Tt(d,0,f/2+.22,0,l,f,u,p);for(let v of[-1,1]){for(let S=0;S<h;S++){let E=1.12+S*1.5;for(let L=-1;L<=1;L++){let M=L*l*.31;S===0&&L===0?(Tt(d,M,.95,v*(u/2+.045),.98,1.37,.09,5532e3),Tt(d,M,1.14,v*(u/2+.1),.73,.68,.04,g)):(Tt(d,M,E,v*(u/2+.035),1.01,.87,.07,x),Tt(d,M,E,v*(u/2+.085),.83,.69,.04,g),Tt(d,M,E,v*(u/2+.12),.045,.7,.035,x))}for(let L of[-u*.26,u*.26])Tt(d,v*(l/2+.035),E,L,.07,.85,.96,x),Tt(d,v*(l/2+.08),E,L,.035,.68,.76,g)}if(c===0||c===3)for(let S of[-l*.3,l*.3])Tt(d,S,.99,v*(u/2+.1),1.34,1.1,.09,x),Tt(d,S,.99,v*(u/2+.16),1.19,.96,.038,g),Tt(d,S,1.23,v*(u/2+.19),1.2,.04,.025,x);else if(c===1)for(let S of[-l*.31,l*.31]){Tt(d,S,2.2,v*(u/2+.18),1.28,.1,.5,x),Tt(d,S,2.55,v*(u/2+.42),1.29,.06,.07,5860707);for(let E of[-.55,-.18,.18,.55])Tt(d,S+E,2.4,v*(u/2+.42),.034,.32,.035,5860707)}let T=Tt(d,0,1.98,v*(u*.5+.24),l*.86,.1,.48,a[c]);if(T.rotation.x=v*.16,Tt(d,0,1.89,v*(u*.5+.46),l*.86,.14,.055,a[c]),c===0)for(let S=-3;S<=3;S++){let E=Tt(d,S*l*.108,2.033,v*(u*.5+.24),l*.052,.02,.46,x);E.rotation.x=v*.16,Tt(d,S*l*.108,1.89,v*(u*.5+.5),l*.052,.14,.018,x)}if(c===2){Tt(d,0,f+.02,v*(u*.5+.09),l+.08,.19,.17,x);let S=Ue(d,0,f-.4,v*(u*.5+.11),.34,.34,.1,x,24);S.rotation.x=Math.PI/2,Tt(d,.045,f-.39,v*(u*.5+.17),.14,.035,.025,g),Tt(d,0,f-.32,v*(u*.5+.17),.032,.18,.025,g)}}if(Tt(d,0,f+.25,0,l+.24,.17,u+.24,x),Tt(d,0,f+.36,0,l-.2,.12,u-.2,8423290),Tt(d,-l*.23,f+.62,u*.16,.98,.45,.78,10658451),(c===1||c===3)&&(Ue(d,l*.2,f+.67,-u*.18,.42,.42,.58,9607564),Ue(d,l*.2,f+.99,-u*.18,.22,.48,.12,7568497)),n===-8&&s===-8){let v=f+.42;Tt(d,0,v+1.3,.65,1.72,2.6,1.55,13285277),Tt(d,0,v+2.59,.65,1.92,.18,1.76,x);let T=Ue(d,0,v+3.25,.65,.08,1.38,1.22,6849655,4);T.rotation.y=Math.PI/4;for(let S of[-1,1]){let E=.65+S*.805;for(let[L,M,b]of[[.68,0,5795425],[.59,.04,15524029]]){let N=Ue(d,0,v+1.6,E+S*M,L,L,.06,b,32);N.rotation.x=Math.PI/2}for(let L=0;L<12;L++){let M=L*Math.PI/6,b=Tt(d,Math.sin(M)*.49,v+1.6+Math.cos(M)*.49,E+S*.09,.035,.083,.032,5465689);b.rotation.z=-M}Tt(d,.12,v+1.62,E+S*.12,.28,.044,.027,g),Tt(d,-.035,v+1.78,E+S*.12,.042,.37,.027,g).rotation.z=.18}}us(d);let m=new Cn().setFromObject(d),y={x:n,z:s,hx:l/2+.16,hz:u/2+.3,r:Math.hypot(l,u)/2,height:m.max.y,object:d,bounds:m};t.push(y),e.push(y);let _=new At;if(_.position.set(n+l*.5+.55,0,s+u*.26),i.add(_),Ue(_,0,1.26,0,.047,.064,2.52,5860448,8),Tt(_,.18,2.52,0,.44,.08,.09,5860448),Tt(_,.38,2.48,0,.31,.11,.2,15062697),c===0||c===2){let v=-u*.65;Tt(_,-.3,.12,v,.95,.24,1.1,9933955),Ue(_,-.3,.72,v,.085,.1,1.02,7629394,8),jl(_,new js(.67,1),c===2?8557436:8885621,-.3,1.59,v).scale.set(.86,1.3,.9)}us(_)}function Vy(i,t,e){let n=new At;n.position.set(8,0,8),i.add(n),Ue(n,0,.12,0,1.52,1.62,.22,11050112,16),Ue(n,0,.26,0,1.34,1.4,.16,14273712,16),Ue(n,0,.35,0,1.18,1.18,.05,7774107,24),Ue(n,0,.89,0,.22,.34,1.1,11970948,8),Ue(n,0,1.5,0,.7,.2,.25,13813415,16),Ue(n,0,1.82,0,.09,.15,.46,7838865,12),us(n);let s={x:8,z:8,r:1.6,height:2.05,object:n};t.push(s),e.push(s);for(let r of[-3.35,3.35]){let o=new At;o.position.set(8+r,0,8),i.add(o);for(let a of[-.64,.64])Tt(o,0,.26,a,.34,.5,.15,6649448);for(let a of[-.18,0,.18])Tt(o,a,.51,0,.14,.085,1.79,10518878);Tt(o,Math.sign(r)*.25,.76,0,.08,.32,1.8,10518878),us(o),e.push({x:8+r,z:8,r:.83})}}function td(i,t){let e=new At,n=[],s=[],r=[];if(t==="city"){let h=0;for(let l of[-24,-8,8,24])for(let u of[-24,-8,8,24]){let f=(h+++(l+24)/16)%4;l===8&&u===8?Vy(e,s,n):ky(e,s,n,l,u,f)}}(t==="city"?[]:t==="dune"?[[-7,12,0],[19,-11,1],[-22,-13,0],[9,23,0]]:t==="basalt"?[[-5,11,1],[17,-13,0],[-21,-12,0],[12,24,0]]:[[-5,12,0],[18,-10,1],[-21,-13,0],[10,24,1]]).forEach(([h,l,u],f)=>{let d=new At;d.position.set(h,i.he(h,l)-.06,l),d.rotation.y=.4+f*.83,u?zy(d):Oy(d,t),u||(Qf(d,-2.08,.85,.64),Qf(d,-2.57,.45,.42)),us(d),e.add(d);let p=u?1.25:2.3;n.push({x:h,z:l,r:p}),s.push({x:h,z:l,r:p,height:u?3.58:2.45,base:d.position.y,object:d})}),(t==="city"?[[12,.2],[-15,11],[18,-4],[-3,-20],[3,18],[30,19],[-24,3]]:[[7,.3],[15,-5],[5,13],[-14,2],[-8,-15],[20,15],[-21,17]]).forEach(([h,l],u)=>{let f=By(i,e,h,l,u+1);r.push(f),n.push({x:h,z:l,r:.82})});for(let h of s)h.bounds??=new Cn().setFromObject(h.object);i.stones.push(...n);function c(h){let l=!1;for(let u of r){u.down=Math.max(0,u.down-h);let f=u.down>.55?-1.4:0,d=Te.damp(u.pivot.rotation.x,f,10,h);u.pivot.rotation.x=Math.abs(d-f)<.001?f:d,(u.down>0||u.pivot.rotation.x!==f)&&(l=!0)}return l}return{group:e,targets:r,buildings:s,obstacles:n,update:c,dispose(){e.traverse(h=>{h.geometry?.dispose(),h.material?.vertexColors&&h.material.dispose()})}}}function ed(){let i=new At;for(let t=0;t<2;t++){let e=[],n=[];for(let o=0;o<=112;o++){let a=o/112*Math.PI*2,c=t?68:88,h=(t?2:5)+Math.sin(a*7+.6)*2+Math.sin(a*17+1.1)*1.5+Math.sin(a*31)*.6;e.push(c*Math.cos(a),-9,c*Math.sin(a),c*Math.cos(a),h,c*Math.sin(a)),o&&n.push(2*o-2,2*o,2*o-1,2*o,2*o+1,2*o-1)}let r=new jt;r.setAttribute("position",new Dt(e,3)),r.setIndex(n),i.add(new Lt(r,new Ge({color:t?12040097:13224118,side:xe,fog:!1})))}return i}var cr=new I(0,1,0),fs=(i,t=1)=>new Ge({color:i,transparent:t<1,opacity:t,depthWrite:t===1}),nd=new Pe({color:12949068,metalness:.32,roughness:.49}),Gy=fs(6703663),Hy=fs(15979401);function Wy(){let i=new At,t=new Lt(new Qe(.071,.089,.27,12,1,!0),nd);i.add(t);let e=new Lt(new Qe(.094,.094,.034,12),nd);e.position.y=-.14,i.add(e);let n=new Lt(new Qe(.057,.057,.013,12),Gy);n.position.y=.126,i.add(n);let s=new Lt(new Bi(.064,.009,5,14),Hy);return s.rotation.x=Math.PI/2,s.position.y=.135,i.add(s),i}function Xy(){let i=document.createElement("canvas");i.width=i.height=96;let t=i.getContext("2d");for(let n=0;n<12;n++){let s=n*2.4,r=n?10+n%4*3:0,o=48+Math.cos(s)*r,a=48+Math.sin(s)*r,c=19+n%3*4,h=t.createRadialGradient(o,a,0,o,a,c);h.addColorStop(0,"rgba(255,255,255,.78)"),h.addColorStop(.52,"rgba(255,255,255,.46)"),h.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=h,t.fillRect(o-c,a-c,c*2,c*2)}let e=new vi(i);return e.colorSpace=ge,e}function id(i,t,e){let n=new At;i.add(n);let s=new Pa(.11,10,8),r=new Qe(.042,.005,.8,7),o=new Ca(1),a=new Ta(1,1,7),c=new Ra(.77,1,36),h=new yn(1,1),l=Xy(),u=Wy(),f=fs(16771493),d=fs(16166229),p=[],x=[],g=[],m=matchMedia("(prefers-reduced-motion: reduce)"),y=9,_=!0,v=0,T=0,S=!1;function E(F,k,G,W,B,C,V,J=!1){let tt=new Vr({map:l,color:G,transparent:!0,opacity:V,depthWrite:!1,rotation:Math.random()*6.28,blending:J?$o:Ui}),et=new _a(tt);et.position.copy(F),et.scale.setScalar(W),n.add(et),g.push({o:et,v:k,life:C,size:W,growth:B,alpha:V,age:0})}function L(F,k,G,W,B,C){let V=new Lt(a,fs(B,.98));V.quaternion.setFromUnitVectors(cr,k),V.position.copy(F).addScaledVector(k,G*.45),V.scale.set(W,G,W),n.add(V),g.push({o:V,v:k.clone().multiplyScalar(.8),age:0,life:C,alpha:.98})}function M(F,k,G,W){let B=new I,C=new _n().setFromUnitVectors(cr,k);for(let V=0;V<(m.matches?Math.ceil(G*.45):G);V++){let J=V*2.4+Math.random()*.38,tt=(.4+Math.random())*W;B.set(Math.cos(J)*tt,1.5+Math.random()*3,Math.sin(J)*tt).applyQuaternion(C);let et=new Lt(o,fs(V%2?16757067:16770977,.95));et.position.copy(F),et.scale.set(.035,.14+Math.random()*.17,.035),et.quaternion.setFromUnitVectors(cr,B.clone().normalize()),n.add(et),g.push({o:et,v:B.clone(),age:0,life:.27+Math.random()*.27,gravity:4,alpha:.95})}}function b(F,k){let G=F.clone().addScaledVector(k,.27),W=new _n().setFromUnitVectors(cr,k);for(let B=0;B<5;B++){let C=B*Math.PI*.4,V=new I(Math.cos(C)*.45,1,Math.sin(C)*.45).normalize().applyQuaternion(W);L(F,V,.58+B*.08,.16,16749110,.15)}L(F,k,1.38,.2,16771236,.12),E(G,k.clone().multiplyScalar(2.4),16750653,1.2,5,.18,.96),E(G,k.clone().multiplyScalar(3.5),16770716,.9,2,.13,1,!0),M(G,k,14,2.05);for(let B=0;B<(m.matches?3:6);B++){let C=k.clone().multiplyScalar(.7+B*.38);C.y+=.45+Math.random()*.35,C.z+=Math.random()*.52-.26,E(G,C,B%2?8423038:11118488,.56+B*.05,1.54,1+B*.12,.67)}}function N(F,k){let G=F.orb.position,W=F.kind==="ground",B=W?new I(k.he(G.x-.15,G.z)-k.he(G.x+.15,G.z),.3,k.he(G.x,G.z-.15)-k.he(G.x,G.z+.15)).normalize():F.axis.clone().negate(),C=G.clone().addScaledVector(B,.08),V=new _n().setFromUnitVectors(cr,B);for(let tt=0;tt<5;tt++){let et=tt*2.4,ct=new I(Math.cos(et)*.8,.67+tt%2*.35,Math.sin(et)*.8).normalize().applyQuaternion(V),Z=C.clone().addScaledVector(ct,.17);L(Z,ct,.72+tt%3*.3,.2,16163648,.18),E(Z,ct.clone().multiplyScalar(1.45),tt%2?16756034:15168297,1.28,2.9,.37,.97)}E(C,new I(0,.8,0),15964731,1.5,5.5,.33,.98),E(C,new I(0,.64,0),16769957,.88,4,.19,1,!0),M(C,B,W?19:14,3.8);let J=m.matches?5:11;for(let tt=0;tt<J;tt++){let et=tt/J*Math.PI*2,ct=.56+Math.random()*1.4,Z=new I(Math.cos(et)*ct,.54+Math.random()*1.55,Math.sin(et)*ct);E(C,Z,tt%3===0?6975593:W?11574141:10658971,.67+Math.random()*.44,2.1,1.25+Math.random()*.73,.77)}if(W){let tt=new Lt(h,new Ge({map:l,color:5328195,transparent:!0,depthWrite:!1,opacity:.54}));tt.position.set(G.x,k.he(G.x,G.z)+.042,G.z),tt.quaternion.setFromUnitVectors(new I(0,0,1),B),tt.scale.setScalar(2.15),n.add(tt),g.push({o:tt,v:new I,age:0,life:3.6,alpha:.54});let et=new Lt(c,fs(11113843,.46));et.material.side=xe,et.position.copy(G),et.position.y=k.he(G.x,G.z)+.05,et.quaternion.setFromUnitVectors(new I(0,0,1),B),n.add(et),g.push({o:et,v:new I,size:.2,growth:3.6,age:0,life:.59,alpha:.46})}}function D(F,k,G,W){let B=C=>{let V=F.x+C*k.x,J=F.z+C*k.z;return Math.abs(V)<=G.extent&&Math.abs(J)<=G.extent&&F.y+C*k.y<=G.he(V,J)+.025};for(let C=.28;C<=W+.28;C+=.28){let V=Math.min(W,C);if(!B(V))continue;let J=Math.max(0,V-.28);for(let tt=0;tt<5;tt++){let et=(V+J)/2;B(et)?V=et:J=et}return V}return 1/0}function Y(F,k){let G=t.mouth.getWorldPosition(new I),W=new I(1,0,0).transformDirection(t.mouth.matrixWorld),B=new _i(G,W),C=D(G,W,k,43),V=new I,J=Math.min(43,C),tt=Number.isFinite(C)?"ground":"miss",et;for(let ct of F.buildings)if(B.intersectBox(ct.bounds,V)){let Z=V.distanceTo(G);Z<J&&(J=Z,tt="building")}for(let ct of F.targets)if(ct.down<=.18&&B.intersectSphere(new $n(ct.center,.72),V)){let Z=V.distanceTo(G);Z<J&&(J=Z,tt="target",et=ct)}return{start:G,axis:W,dist:J,kind:tt,hit:et}}function w(F,k){if(y<.62)return!1;let G=Y(F,k),W=new Lt(s,f),B=new Lt(r,d);return W.position.copy(G.start),B.position.copy(G.start),B.quaternion.setFromUnitVectors(cr,G.axis),n.add(W,B),p.push({...G,orb:W,trail:B,d:0,number:++v}),y=0,_=!1,S=!1,b(G.start,G.axis),e("\u53D1\u5C04",v,T),!0}function U(){let F=u.clone();F.position.copy(t.ejection.getWorldPosition(new I)),n.add(F);let k=new I(-.72,1.8,-2.65).applyQuaternion(t.turret.getWorldQuaternion(new _n));x.push({o:F,v:k,age:0,bounce:0}),S||e("\u5DF2\u629B\u58F3",v,T)}function z(F,k,G){y+=F;let W=y<.07?y/.07:y<.42?Math.pow(1-(y-.07)/.35,2):0;t.slide.position.x=-Math.min(.34,t.mouth.position.x*.22)*W,t.portLid.rotation.x=y>.1&&y<.49?Math.sin((y-.1)/.39*Math.PI)*1.6:0,!_&&y>=.19&&(U(),_=!0);for(let B=p.length-1;B>=0;B--){let C=p[B];C.d=Math.min(C.dist,C.d+F*23),C.orb.position.copy(C.start).addScaledVector(C.axis,C.d),C.trail.position.copy(C.orb.position).addScaledVector(C.axis,-.4),!(C.d<C.dist)&&(C.number===v&&(S=!0),C.kind!=="miss"&&N(C,G),C.hit&&C.hit.down===0&&(C.hit.down=3.8,T++),e(C.hit?"\u547D\u4E2D\u9776\u6807 "+String(C.hit.index).padStart(2,"0"):{ground:"\u5730\u9762\u7206\u70B9",building:"\u547D\u4E2D\u5EFA\u7B51",miss:"\u98DE\u51FA\u8BD5\u9A8C\u533A"}[C.kind],v,T),n.remove(C.orb,C.trail),p.splice(B,1))}for(let B=x.length-1;B>=0;B--){let C=x[B];if(C.age+=F,C.bounce<2){C.v.y-=F*5.6,C.o.position.addScaledVector(C.v,F),C.o.rotation.x+=F*8,C.o.rotation.z+=F*5;let V=G.he(C.o.position.x,C.o.position.z)+.08;C.o.position.y<V&&(C.o.position.y=V,C.v.y=Math.abs(C.v.y)*.24,C.v.x*=.45,C.v.z*=.45,C.bounce++,C.bounce===2&&(C.o.rotation.z=Math.PI/2))}C.age>4&&(C.o.scale.setScalar(Math.max(0,1-(C.age-4)*2)),C.age>4.5&&(n.remove(C.o),x.splice(B,1)))}for(let B=g.length-1;B>=0;B--){let C=g[B];if(C.age+=F,C.age>=C.life){n.remove(C.o),C.o.material.dispose(),g.splice(B,1);continue}C.gravity&&(C.v.y-=C.gravity*F),C.o.position.addScaledVector(C.v,F),C.o.material.opacity=C.alpha*(1-C.age/C.life),C.size&&C.o.scale.setScalar(C.size+C.age*C.growth)}}function $(){for(let F of p)n.remove(F.orb,F.trail);for(let F of x)n.remove(F.o);for(let F of g)n.remove(F.o),F.o.material.dispose();p.length=x.length=g.length=0,_=!0,y=9,t.slide.position.x=t.portLid.rotation.x=0}return{fire:w,update:z,clear:$,group:n,useMachine(F){$(),t=F},get active(){return y<.62||p.length>0||x.length>0||g.length>0},get lastCase(){return x.at(-1)?.o},get recoil(){return y<.3?Math.max(0,1-y/.3):0},get age(){return y}}}function sd(){let i=document.createElement("canvas"),t=i.getContext("2d"),e=new I,n=new te,s=new te,r=new te,o=new te,a=new I,c=new Gt,h=new I(-.4,.9,-.6).normalize(),l=new Ft,u=1,f=1,d=-1e3,p=new WeakMap,x=(v,T,S)=>(e.set(v,T,S).applyMatrix4(n),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]);function g(v){if(p.has(v))return p.get(v);let T=v.attributes.position,S=v.index,E=v.attributes.color,L=S?S.count:T.count,M=[];for(let b=0;b<L;b+=3){let N=[0,1,2].map(Y=>S?S.getX(b+Y):b+Y),D=N.map(Y=>new I().fromBufferAttribute(T,Y));a.subVectors(D[1],D[0]).cross(e.subVectors(D[2],D[0])).normalize(),M.push({pts:D,normal:a.clone(),col:E?new Ft().fromBufferAttribute(E,N[0]):null})}return p.set(v,M),M}function m(v,T,S,E,L){if(!L.force&&performance.now()-d<48)return;d=performance.now(),v.updateMatrixWorld(!0),n.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),t.clearRect(0,0,u,f);let{p:M,route:b,cursor:N,target:D,showRoute:Y,showContours:w,field:U,effects:z}=L,$=E.he(M.x,M.z),F=w?E.charts.chart:E.charts.plain,k=T.isPerspectiveCamera;if(k){let J=t.createLinearGradient(0,0,0,f);J.addColorStop(0,"#bdcdc6"),J.addColorStop(.6,"#e8e8d6"),J.addColorStop(1,"#e5dfc7"),t.fillStyle=J,t.fillRect(0,0,u,f);let tt=new I;T.getWorldDirection(tt);let et=x(T.position.x+tt.x*100,T.position.y,T.position.z+tt.z*100)[1];t.beginPath(),t.moveTo(0,f);for(let ct=0;ct<=40;ct++){let Z=ct/40;t.lineTo(Z*u,et-f*(.035+.022*Math.sin(Z*22+M.a*2)+.014*Math.cos(Z*47+M.a*5)))}t.lineTo(u,f),t.fillStyle="#b7b9a5",t.fill(),t.fillStyle="#e2ddc7",t.fillRect(0,et,u,f-et)}let G=k?32:16,W=E.span/G,B=F.width/G;function C(J,tt,et,ct,Z,nt){t.save(),t.beginPath(),t.moveTo(J[0],J[1]),t.lineTo(tt[0],tt[1]),t.lineTo(et[0],et[1]),t.closePath(),t.clip();let ft=nt?-1:1;t.transform(ft*(tt[0]-J[0])/B,ft*(tt[1]-J[1])/B,ft*(et[0]-J[0])/B,ft*(et[1]-J[1])/B,J[0],J[1]);let H=nt?-B:0;t.drawImage(F,ct+H,Z+H,B,B,H,H,B,B),t.restore()}let V=Array.from({length:G+1},(J,tt)=>Array.from({length:G+1},(et,ct)=>{let Z=ct*W-E.extent,nt=tt*W-E.extent;return x(Z,E.he(Z,nt),nt)}));for(let J=0;J<G;J++)for(let tt=0;tt<G;tt++){let et=V[J][tt],ct=V[J][tt+1],Z=V[J+1][tt],nt=V[J+1][tt+1];k&&[et,ct,Z,nt].some(ft=>ft[2]<=-1||ft[2]>1)||[et,ct,Z,nt].every(ft=>ft[0]<-1)||[et,ct,Z,nt].every(ft=>ft[0]>u+1)||[et,ct,Z,nt].every(ft=>ft[1]<-1)||[et,ct,Z,nt].every(ft=>ft[1]>f+1)||(C(et,ct,Z,tt*B,J*B,!1),C(nt,Z,ct,(tt+1)*B,(J+1)*B,!0))}if(Y&&!k){t.beginPath();let J=x(M.x,$+.07,M.z);t.moveTo(J[0],J[1]);for(let et=N;et<b.length;et++){let ct=b[et],Z=x(ct.x,E.he(ct.x,ct.z)+.07,ct.z);t.lineTo(Z[0],Z[1])}t.strokeStyle="#ad612e",t.setLineDash([5,4]),t.lineWidth=1.3,t.stroke(),t.setLineDash([]);let tt=x(D.x,E.he(D.x,D.z),D.z);t.fillStyle="#ac542e",t.fillRect(tt[0],tt[1]-16,1.5,16),t.beginPath(),t.moveTo(tt[0],tt[1]-16),t.lineTo(tt[0]+9,tt[1]-13),t.lineTo(tt[0],tt[1]-10),t.fill()}if(!k){let J=x(M.x,$,M.z);t.beginPath(),t.ellipse(J[0],J[1],2.5*f/(T.top-T.bottom),.75*f/(T.top-T.bottom),0,0,Math.PI*2),t.fillStyle="#3f462e34",t.fill()}_([U.group,S.root,z.group],k,U.group,M)}function y(v,T){T.updateMatrixWorld(!0),n.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),t.clearRect(0,0,u,f),_([T],!1)}function _(v,T,S,E){let L=[];for(let M of v)M.traverseVisible(b=>{if(!S&&b.isLineSegments&&b.material.isLineDashedMaterial){let w=b.geometry.attributes.position;r.multiplyMatrices(n,b.matrixWorld);for(let U=0;U+1<w.count;U+=2){let z=[U,U+1].map($=>(e.fromBufferAttribute(w,$).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]));L.push([z,(z[0][2]+z[1][2])/2,b.material.color.getStyle(),b.material.opacity])}return}if(b.isSprite){let w=b.getWorldPosition(new I),U=x(w.x,w.y,w.z);if(U[2]<-1||U[2]>1)return;let z=new I().setFromMatrixColumn(camera.matrixWorld,0),$=w.clone().addScaledVector(z,b.scale.x*.5),F=Math.abs(x($.x,$.y,$.z)[0]-U[0]);F>.1&&L.push([null,U[2],b.material.color.getStyle(),b.material.opacity,U,F]);return}if(!b.isMesh||b.userData.fineTrackDetails||b.material.map&&!b.material.vertexColors)return;let N=b.getWorldPosition(e);if(M===S&&Math.hypot(N.x-E.x,N.z-E.z)>(T?45:23))return;let D=g(b.geometry),Y=b.isInstancedMesh?b.count:1;for(let w=0;w<Y;w++){b.isInstancedMesh?(b.getMatrixAt(w,o),s.multiplyMatrices(b.matrixWorld,o)):s.copy(b.matrixWorld),r.multiplyMatrices(n,s),c.getNormalMatrix(s);for(let U of D){let z=U.pts.map(F=>(e.copy(F).applyMatrix4(r),[(e.x+1)*u*.5,(1-e.y)*f*.5,e.z]));if(T&&z.some(F=>F[2]<=-1||F[2]>1)||z.every(F=>F[0]<0)||z.every(F=>F[0]>u)||z.every(F=>F[1]<0)||z.every(F=>F[1]>f))continue;let $=(z[1][0]-z[0][0])*(z[2][1]-z[0][1])-(z[1][1]-z[0][1])*(z[2][0]-z[0][0])>=0;$&&b.material.side!==xe||(a.copy(U.normal).applyNormalMatrix(c),$&&a.negate(),l.copy(U.col||b.material.color).multiplyScalar(.72+.62*Math.max(0,a.dot(h))),L.push([z,(z[0][2]+z[1][2]+z[2][2])/3,l.getStyle(),b.material.opacity]))}}});L.sort((M,b)=>b[1]-M[1]);for(let[M,,b,N,D,Y]of L){if(t.globalAlpha=N,!M){let w=t.createRadialGradient(D[0],D[1],0,D[0],D[1],Y);w.addColorStop(0,b),w.addColorStop(1,"transparent"),t.fillStyle=w,t.fillRect(D[0]-Y,D[1]-Y,2*Y,2*Y);continue}if(M.length===2){t.strokeStyle=b,t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(...M[0].slice(0,2)),t.lineTo(...M[1].slice(0,2)),t.stroke(),t.setLineDash([]);continue}t.fillStyle=t.strokeStyle=b,t.lineWidth=.43,t.beginPath(),t.moveTo(M[0][0],M[0][1]),t.lineTo(M[1][0],M[1][1]),t.lineTo(M[2][0],M[2][1]),t.closePath(),t.fill(),t.stroke()}t.globalAlpha=1}return{isPaper:!0,domElement:i,draw:m,drawModel:y,setSize(v,T){u=v,f=T,i.width=u,i.height=f}}}var lt=i=>document.getElementById(i),nn=lt("stage"),th=lt("map"),qy=lt("profile"),_e=new $s,dd=new zi(-6,6,5,-5,.1,115),un=new Ke(67,1,.045,180),Ce=dd,lo=0,bi=null,eh=!0,rd=lt("loading-view");function pd(){!lo&&!document.hidden&&(lo=requestAnimationFrame(lv))}function Xe(){eh=!0,pd()}var He;try{He=new Br({alpha:!0,antialias:!0,powerPreference:"high-performance"}),He.setPixelRatio(Math.min(devicePixelRatio||1,2)),He.shadowMap.enabled=!0,He.shadowMap.type=Ll,He.setClearColor(15657694,0)}catch{He=sd()}nn.appendChild(He.domElement);_e.fog=new ga(15657694,25.5,44);_e.add(new nr(16776432,9672331,1.8));var ii=new os(16775919,2);ii.castShadow=!0;ii.shadow.mapSize.set(1536,1536);Object.assign(ii.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:48});ii.shadow.normalBias=.025;ii.shadow.bias=-22e-5;_e.add(ii,ii.target);var ja=Df(),Qa=new Map,Vi="atlas",ee=Ha(!!He.isPaper),hr=new Map([["atlas",ee]]);_e.add(ee.root);var ur=ed();ur.visible=!1;_e.add(ur);var en,md,Hn=3,Dn=0,Mn=id(_e,ee,(i,t,e)=>{lt("shot-count").textContent="\u53D1\u5C04 "+t+" \xB7 \u4E2D\u9776 "+e,lt("shot-notice").textContent=i});function gd(){en&&Mn.fire(en,Ee)&&Xe()}function pr(i,t){Xe(),Dn=Math.round(i>=-180&&i<=180?i:((i+180)%360+360)%360-180),Hn=Te.clamp(Math.round(t),-12,30),lt("angle").value=Hn,lt("traverse").value=Dn,lt("angle-out").textContent=(Hn>0?"+":"")+Hn+"\xB0",lt("traverse-out").textContent=(Dn>0?"+":"")+Dn+"\xB0",lt("visor-angle").textContent=lt("angle-out").textContent,ee.boom.rotation.z=Te.degToRad(Hn),ee.turret.rotation.y=-Te.degToRad(Dn),ee.root.updateMatrixWorld(!0)}var Ee,si="ridge",Xn="auto",oi=matchMedia("(prefers-reduced-motion: reduce)").matches,st={x:-8,z:1.6,a:-.09,speed:0,turn:0,pitch:0,roll:0},xd=0,_d=0,be,pn=[],ki=1,od=0,Ya=-1,Yy=[{x:21,z:-4},{x:20,z:-23},{x:-8,z:-22},{x:-23,z:2},{x:-9,z:24},{x:23,z:17}],_s=new At;_e.add(_s);var ds,tc=new At,yd=new Lt(new Qe(.025,.032,1.47,7),new Pe({color:5331007}));yd.position.y=.72;tc.add(yd);var fo=new ns;fo.moveTo(0,0);fo.lineTo(.7,-.17);fo.lineTo(0,-.37);fo.closePath();var vd=new Lt(new Qs(fo),new Ge({color:12934444,side:xe}));vd.position.y=1.45;tc.add(vd);_s.add(tc);var Zy=new tr({color:12345388,dashSize:.34,gapSize:.22,transparent:!0,opacity:.83}),sh=new At;_e.add(sh);var ms=[[],[]],lr,Jy=new Rn({color:6645574,transparent:!0,opacity:.35}),nh=ms.map(()=>{let i=new Ks(new jt,Jy);return sh.add(i),i}),ie={az:-1.05,el:.46,zoom:1,view:"iso"},gs=lt("driving-screen"),ec=nn.closest(".drawing"),$y=ec.parentNode,Ky=ec.nextElementSibling,ao=null,Ye=new Set,bn=new Map,ni={w:1,h:1,span:8},Za=0,ho=!1,oo={t:0,x:0,y:0},ad=0,xs=0,ri=Te.clamp,cd=i=>Math.atan2(Math.sin(i),Math.cos(i)),mr=(i,t,e)=>document.querySelectorAll(i).forEach(n=>n.setAttribute("aria-pressed",String(n.dataset[t]===e))),Ja=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0,ld={iso:[-1.05,.46,"ISO / 01"],side:[-Math.PI/2,.12,"SIDE / 02"],top:[-Math.PI/2,1.56,"PLAN / 03"]};function rh(i){Xe();let t=i==="seat";ie.view=i,Ce=t?un:dd,ur.visible=t,document.querySelector(".drawing").classList.toggle("in-seat",t),lt("cockpit").hidden=!t,gr(),t||([ie.az,ie.el]=ld[i]),mr("[data-view]","view",i),lt("view-code").textContent=t?"CAB / 04":ld[i][2],lt("view-hint").textContent=t?Ja?"\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u70B9\u6309\u94AE\u5F00\u70AE":"\u62D6\u52A8\u65CB\u8F6C\u70AE\u5854\u548C\u8C03\u6574\u4FEF\u4EF0 \xB7 F \u5F00\u70AE":Ja?"\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9":"\u62D6\u52A8\u65CB\u8F6C \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9",_e.fog.near=t?26:25.5,_e.fog.far=t?85:44}function gr(){let i=gs.open;document.querySelector(".touchpad").hidden=!(Ja&&(Xn==="manual"||i)),lt("quick-fire").hidden=!(ie.view==="seat"||i),lt("drive-strip").hidden=!i,lt("screen-drive").textContent=Xn==="auto"?"\u5207\u5230\u624B\u52A8":"\u6062\u590D\u5DE1\u822A",lt("screen-pause").textContent=oi?"\u7EE7\u7EED":"\u6682\u505C"}function Md(){let i=gs.open,t=lt("expand-drive");t.setAttribute("aria-expanded",String(i)),t.querySelector("span").textContent=i?"\u8FD4\u56DE\u56FE\u7EB8":"\u653E\u5927\u9A7E\u9A76",t.querySelector("use").setAttribute("href",i?"#icon-contract":"#icon-expand"),document.documentElement.classList.toggle("drive-expanded",i),gr(),nc()}lt("expand-drive").onclick=()=>{if(gs.open){gs.close();return}ao={left:window.scrollX,top:window.scrollY},gs.append(ec),gs.showModal(),Md(),nn.focus({preventScroll:!0})};gs.addEventListener("close",()=>{$y.insertBefore(ec,Ky),Ye.clear(),bn.clear(),Md(),lt("expand-drive").focus({preventScroll:!0}),ao&&window.scrollTo(ao.left,ao.top),ao=null});lt("screen-drive").onclick=()=>oh(Xn==="auto"?"manual":"auto");lt("screen-pause").onclick=()=>Si(!oi);function oh(i){Xe(),Xn=i,Ye.clear(),mr("[data-drive]","drive",i),gr(),i==="auto"&&be&&fr(be,!1)}function Si(i){Xe(),oi=i,lt("pause").querySelector("use").setAttribute("href",i?"#icon-play":"#icon-pause"),lt("pause").querySelector("span").textContent=i?"\u7EE7\u7EED":"\u6682\u505C",lt("pause").setAttribute("aria-pressed",String(i)),gr()}function fr(i,t=!0){Xe();let e={x:ri(i.x,-tn,tn),z:ri(i.z,-tn,tn)};t&&od++,pn=jf(md,st,e),be=pn.at(-1),ki=Math.min(1,pn.length-1);let n=[];for(let s=1;s<pn.length;s++){let r=pn[s-1],o=pn[s],a=Math.max(1,Math.ceil(Math.hypot(r.x-o.x,r.z-o.z)/.33));for(let c=0;c<=a;c++){let h=c/a,l=Te.lerp(r.x,o.x,h),u=Te.lerp(r.z,o.z,h);n.push(new I(l,Ee.he(l,u)+.055,u))}}ds&&(_s.remove(ds),ds.geometry.dispose()),n.length>1?(ds=new Ks(new jt().setFromPoints(n),Zy),ds.computeLineDistances(),_s.add(ds)):ds=null,tc.position.set(be.x,Ee.he(be.x,be.z),be.z),lt("wp").textContent="WP-"+String(od).padStart(2,"0"),xs=-1}var jy=[{x:25,z:0},{x:32,z:16},{x:0,z:16},{x:0,z:-16},{x:-24,z:-16},{x:-16,z:12}];function dr(){if(We.running){fr(We.goal());return}let i=si==="city"?jy:Yy;Ya=(Ya+1)%i.length,fr(i[Ya])}var hd;function bd(i){Xn="auto",Ye.clear(),mr("[data-drive]","drive",Xn),gr(),fr(i),Si(!1);let t=lt("nav-notice");clearTimeout(hd),t.hidden=Math.hypot(i.x-be.x,i.z-be.z)<.02,t.hidden||(hd=setTimeout(()=>{t.hidden=!0},3200))}function ah(i){i!==si&&(We.leave(),ja.reset()),Ee&&(Mn.clear(),_e.remove(en.group),en.dispose(),_e.remove(Ee.group),Ee.dispose());let t=si;si=i,Ee=$f(i),_e.add(Ee.group),en=td(Ee,i),_e.add(en.group),md=Kf(Ee,en.obstacles),mr("[data-terrain]","terrain",i),Ee.setContours(lt("layer-contour").checked),ms.forEach(e=>e.length=0),lr=null,nh.forEach(e=>{e.geometry.dispose(),e.geometry=new jt}),en.obstacles.some(e=>ro(e,st.x,st.z)<2.8)&&(st.x=-8,st.z=1.6,st.a=-.09,st.speed=st.turn=0),t==="city"||i==="city"?(Ya=-1,dr()):be?fr(be,!1):dr(),xs=-1,lt("shot-notice").textContent="\u5DF2\u5C31\u7EEA",Xe()}function ch(i,t){return{x:st.x+Math.cos(st.a)*i-Math.sin(st.a)*t,z:st.z+Math.sin(st.a)*i+Math.cos(st.a)*t}}function Qy(i,t){let e=ch(i,t);return Ee.he(e.x,e.z)}function tv(i){if(!i)return;let t=0,e=0;if(Xn==="auto"){let r=Math.hypot(be.x-st.x,be.z-st.z);for(r<.76&&!We.running&&dr();ki<pn.length-1&&Math.hypot(pn[ki].x-st.x,pn[ki].z-st.z)<1.12;)ki++;let o=pn[ki]||be,a=cd(Math.atan2(o.z-st.z,o.x-st.x)-st.a);e=ri(a*2.35,-1.12,1.12),t=1.42*Math.max(0,Math.cos(a))*(1-Math.min(.35,Math.abs(st.pitch)*.7)),Math.abs(a)>1.2&&(t=0),We.running&&(t=Math.min(t,Math.max(0,r-.35)*1.5),r<.55&&(e=0))}else t=(Number(Ye.has("w"))-Number(Ye.has("s")))*2.3,e=(Number(Ye.has("d"))-Number(Ye.has("a")))*1.12;st.speed=Te.damp(st.speed,t,5,i),st.turn=Te.damp(st.turn,e,7,i),Math.abs(st.speed)<.003&&(st.speed=0),st.a=cd(st.a+st.turn*i);let n=st.x,s=st.z;st.x=ri(st.x+st.speed*Math.cos(st.a)*i,-tn,tn),st.z=ri(st.z+st.speed*Math.sin(st.a)*i,-tn,tn),en.obstacles.some(r=>ro(r,st.x,st.z)<(r.hx?1.72:.68)&&ro(r,st.x,st.z)<ro(r,n,s))&&(st.x=n,st.z=s,st.speed=0),xd+=Math.hypot(st.x-n,st.z-s),(Math.abs(st.x)===tn||Math.abs(st.z)===tn)&&Math.hypot(st.x-n,st.z-s)<1e-4&&(st.speed=0),_d+=i}function lh(i){let t=Hl(ee,st,Ee.he),{base:e,pitch:n,roll:s}=t;st.pitch=n,st.roll=s,ee.root.position.set(st.x,e+.015,st.z),ee.root.rotation.set(s,-st.a,n,"YZX"),ee.turret.rotation.y=-Te.degToRad(Dn),ee.boom.rotation.z=Te.degToRad(Hn),ee.tracks.forEach((o,a)=>o.update(i,st.speed-o.side*st.turn*o.offset,t.offsets[a]));let r;if(si==="city"&&i&&(r=ja.sample(i,ee,Vi,lt("model-title").textContent,st,t),r&&(Qa.set(Vi,r),lt("recent-motion").hidden=We.running)),We.update(i,st,r),ee.root.updateMatrixWorld(!0),!lr||Math.hypot(st.x-lr.x,st.z-lr.z)>.25){lr={x:st.x,z:st.z};for(let o=0;o<2;o++){let a=ee.tracks[o],c=ch(-2.3*a.group.scale.x,a.side*a.offset);ms[o].push(new I(c.x,Ee.he(c.x,c.z)+.024,c.z)),ms[o].length>160&&ms[o].shift(),nh[o].geometry.dispose(),nh[o].geometry=new jt().setFromPoints(ms[o])}}ii.position.set(st.x-5,e+12,st.z-7),ii.target.position.set(st.x,e,st.z),ii.target.updateMatrixWorld()}var ps=new _i,Ql=new I,ud=new I;function ev(){if(si!=="city")return;Ql.copy(ee.root.position),Ql.y+=1.15,ps.origin.copy(Ce.position),ps.direction.subVectors(Ql,ps.origin);let i=ps.direction.length();ps.direction.normalize();for(let t of en.buildings){let e=t.object.children[0].material,n=Ce!==un&&ps.intersectBox(t.bounds,ud)&&ud.distanceTo(ps.origin)<i;!!n!==e.transparent&&(e.transparent=!!n,e.depthWrite=!n,e.opacity=n?.19:1,e.needsUpdate=!0)}}function nc(){if(uo.active)return;let i=nn.clientWidth,t=nn.clientHeight;i<1||t<1||(ni.w=i,ni.h=t,He.setSize(i,t,!1),Xe())}new ResizeObserver(nc).observe(nn);function hh(){if(Ce===un){let u=ee.turret.localToWorld(ee.eye.clone()),f=new I(1,0,0).transformDirection(ee.boom.matrixWorld);un.position.copy(u).addScaledVector(f,-Mn.recoil*.07),un.up.set(0,1,0);let d=un.position.clone().addScaledVector(f,25);d.y-=.9,un.lookAt(d),un.fov=67/Math.sqrt(ie.zoom),un.aspect=ni.w/ni.h,un.updateProjectionMatrix(),un.updateMatrixWorld();let p=ee.mouth.getWorldPosition(new I).addScaledVector(f,20).project(un),x=document.querySelector(".visor-center");x.style.left=50+p.x*50+"%",x.style.top=50-p.y*50+"%",lt("visor-heading").textContent=String(Math.round((90+st.a*180/Math.PI+Dn+360)%360)%360).padStart(3,"0")+"\xB0";return}let{w:i,h:t}=ni,e=Math.max(7.15,12.4/(i/t))/ie.zoom;ni.span=e,Ce.left=-e*i/t/2,Ce.right=-Ce.left,Ce.top=e/2,Ce.bottom=-e/2;let n=ie.az+st.a,s=ch(.47,0),r=ee.root.position.y+(i<550?1.32:1.35),o=24;Ce.position.set(s.x+Math.cos(n)*Math.cos(ie.el)*o,r+Math.sin(ie.el)*o,s.z+Math.sin(n)*Math.cos(ie.el)*o),Ce.lookAt(s.x,r,s.z),Ce.updateProjectionMatrix(),Ce.updateMatrixWorld();let a=new I(0,0,-1).applyQuaternion(Ce.quaternion.clone().invert()),c=Math.atan2(a.x,a.y)*180/Math.PI;lt("needle").setAttribute("transform","rotate("+c+" 24 24)");let h=i<550?32:61,l=h*e/t>=2?2:h*e/t>=1?1:.5;lt("scale-ruler").style.width=l*t/e+"px",lt("scale-text").textContent=l+" m"}var uo=Xf(He,nn,()=>{bi=null,Ye.clear(),nc(),Xe()});function Gi(i="cut",t,e){Ye.clear(),bn.clear(),bi=null,lt("layer-panel").hidden=!0,lt("layers").setAttribute("aria-expanded","false");let n=e||Qa.get(Vi)||(We.record?.id===Vi?We.record:null),s=e?.id||Vi;hr.has(s)||hr.set(s,Ha(!!He.isPaper,s)),uo.open(hr.get(s),s,e?.name||lt("model-title").textContent,i,t,n)}function ih(i,t){He.isPaper?He.draw(_e,i,ee,Ee,{p:st,route:pn,cursor:ki,target:be,showRoute:_s.visible,showContours:lt("layer-contour").checked,field:en,effects:Mn,force:t}):He.render(_e,i)}function nv(i){let n=-Math.PI/2+Math.max(0,i)*Math.PI*2/3,s=i<0,r=new Ke(s?66:Te.radToDeg(2*Math.atan(Math.tan(Math.PI/3)*360/600)),600/360,.06,160);r.position.set(st.x,Ee.he(st.x,st.z)+2.38,st.z),s?r.lookAt(-8,4.9,-7.3):r.lookAt(st.x+Math.cos(n)*22,2.1,st.z+Math.sin(n)*22),r.updateMatrixWorld();let o=document.createElement("canvas");o.width=600,o.height=360;let a=o.getContext("2d"),c=[ee.root,_s,sh,Mn.group],h=c.map(p=>p.visible),l=ur.visible,u=en.buildings.map(p=>p.object.children[0].material),f=u.filter(p=>p.transparent),d=[_e.fog.near,_e.fog.far];try{return c.forEach(p=>p.visible=!1),ur.visible=!0,f.forEach(p=>{p.transparent=!1,p.opacity=1,p.depthWrite=!0,p.needsUpdate=!0}),_e.fog.near=28,_e.fog.far=85,He.setSize(600,360,!1),ih(r,!0),a.fillStyle="#cfdcd3",a.fillRect(0,0,600,360),a.drawImage(He.domElement,0,0,600,360),o.toDataURL("image/jpeg",.84)}finally{c.forEach((p,x)=>p.visible=h[x]),ur.visible=l,f.forEach(p=>{p.transparent=!0,p.opacity=.19,p.depthWrite=!1,p.needsUpdate=!0}),[_e.fog.near,_e.fog.far]=d,He.setSize(ni.w,ni.h,!1),ih(Ce,!0),Xe()}}var We=Lf({navigate:(i,t)=>{t&&(Xn=t,Ye.clear()),mr("[data-drive]","drive",Xn),gr(),fr(i),Si(!1)},place:i=>{si!=="city"&&ah("city"),ja.reset(),Object.assign(st,i,{speed:0,turn:0}),lr=null,ms.forEach(t=>t.length=0),Mn.clear(),lh(0),hh()},park:()=>Si(!0),freeDrive:()=>{dr(),Si(!1)},modelName:()=>lt("model-title").textContent,driveMode:()=>Xn,inCity:()=>si==="city",photograph:nv,replay:i=>Gi("motion",null,i),onDialog:()=>{Ye.clear(),bn.clear(),bi=null,Xe()}});lt("recent-motion").onclick=()=>{let i=Qa.get(Vi);i&&Gi("motion",null,i)};var uh=Ba(lt("annotations"),i=>Gi("outside",i));uh.set(Qr(ee,Vi));var $a=zf(i=>{hr.has(i)||hr.set(i,Ha(!!He.isPaper,i)),ja.reset(),_e.remove(ee.root),ee=hr.get(i),Vi=i,lt("recent-motion").hidden=!Qa.has(i)||We.running,Mn.useMachine(ee),_e.add(ee.root),uh.set(Qr(ee,i)),pr(Dn,Hn),lh(0),hh(),lt("shot-notice").textContent="\u5DF2\u5C31\u7EEA"},Xe);$a.addEventListener("close",()=>Ye.clear());function iv(){let i=lt("layer-parts").checked&&Ce!==un;lt("annotations").hidden=!i,i&&uh.draw(Ce,ni.w,ni.h,!1)}lt("open-section").onclick=()=>Gi();lt("layer-explode").onclick=()=>Gi("exploded");function fh(i){let t=Math.max(1,i.clientWidth),e=Math.max(1,i.clientHeight),n=Math.min(devicePixelRatio||1,2);(i.width!==Math.round(t*n)||i.height!==Math.round(e*n))&&(i.width=Math.round(t*n),i.height=Math.round(e*n));let s=i.getContext("2d");return s.setTransform(n,0,0,n,0,0),{ctx:s,w:t,h:e}}var co={};function sv(){let{ctx:i,w:t,h:e}=fh(th),n=Math.max(.17,(Math.abs(st.x-be.x)+14)/t,(Math.abs(st.z-be.z)+14)/e),s=t*n,r=e*n,o=(st.x+be.x)/2,a=(st.z+be.z)/2;co={ww:s,hh:r,cx:o,cz:a},i.imageSmoothingQuality="high",i.fillStyle="#dedfcf",i.fillRect(0,0,t,e);let c=lt("layer-contour").checked?Ee.charts.chart:Ee.charts.plain,h=Ee.span/n;i.drawImage(c,(t-h)/2-o/n,(e-h)/2-a/n,h,h);let l=f=>t*.5+(f-o)/n,u=f=>e*.5+(f-a)/n;for(let f of en.buildings){let d=f.hx?f.hx/n:3,p=f.hz?f.hz/n:2.5;i.fillStyle=f.hx?"#899388":"#65715e",i.fillRect(l(f.x)-d,u(f.z)-p,2*d,2*p)}for(let f of en.targets)i.beginPath(),i.arc(l(f.x),u(f.z),2.6,0,Math.PI*2),i.strokeStyle=f.down?"#91947f":"#a7512f",i.lineWidth=1.1,i.stroke();if(We.running){Gl(i,l,u,We.step),i.beginPath();for(let[f,d]of We.trace.entries())f?i.lineTo(l(d[0]),u(d[1])):i.moveTo(l(d[0]),u(d[1]));i.strokeStyle="#497b71",i.lineWidth=2,i.stroke();for(let[f,d]of We.stops.entries()){let p=l(d.mapX??d.x),x=u(d.z);i.fillStyle=f<We.step?"#54806a":"#a86139",i.beginPath(),i.arc(p,x,5.5,0,Math.PI*2),i.fill(),i.fillStyle="#fff7dc",i.textAlign="center",i.font="8px monospace",i.fillText(String(f+1),p,x+2.5),i.textAlign="start"}}if(lt("layer-route").checked){i.beginPath(),i.moveTo(l(st.x),u(st.z));for(let f=ki;f<pn.length;f++)i.lineTo(l(pn[f].x),u(pn[f].z));i.setLineDash([3,2]),i.lineWidth=1.5,i.strokeStyle="#b55628",i.stroke(),i.setLineDash([]),i.save(),i.translate(l(be.x),u(be.z)),i.rotate(Math.PI/4),i.fillStyle="#c46330",i.fillRect(-3,-3,6,6),i.restore()}i.save(),i.translate(l(st.x),u(st.z)),i.rotate(st.a),i.fillStyle="#324d3b",i.strokeStyle="#f9f6e9",i.lineWidth=1.4,i.beginPath(),i.moveTo(7,0),i.lineTo(-4,4),i.lineTo(-2,0),i.lineTo(-4,-4),i.closePath(),i.fill(),i.stroke(),i.restore(),document.querySelector(".map-scale").style.width=10/n+"px"}function rv(){let i=lt("eject-watch");if(i.hidden=Mn.age>1.58,i.hidden)return;let{ctx:t,w:e,h:n}=fh(lt("eject-drawing")),s=e/3.3;t.fillStyle="#ece9da",t.fillRect(0,0,e,n),t.strokeStyle="#d2d3c2",t.lineWidth=.7,t.beginPath();for(let a=0;a<e;a+=e/8)t.moveTo(a,0),t.lineTo(a,n);for(let a=0;a<n;a+=n/4)t.moveTo(0,a),t.lineTo(e,a);t.stroke();let r=e*.14,o=n*.63;if(t.fillStyle="#81896d",t.beginPath(),t.moveTo(0,n*.2),t.lineTo(r+7,n*.35),t.lineTo(r+7,n*.78),t.lineTo(0,n),t.fill(),t.fillStyle="#343f38",t.fillRect(r-5,o-5,12,10),t.save(),t.translate(r-4,o-6),t.rotate(-ee.portLid.rotation.x),t.fillStyle="#8b9582",t.fillRect(0,0,12,3),t.restore(),Mn.lastCase){let a=ee.turret.worldToLocal(Mn.lastCase.getWorldPosition(new I)).sub(ee.ejection.position),c=r-a.z*s,h=o-a.y*s;t.save(),t.translate(c,h),t.rotate(Mn.lastCase.rotation.z+.3);let l=t.createLinearGradient(-3,0,4,0);l.addColorStop(0,"#7a5534"),l.addColorStop(.38,"#dcbb77"),l.addColorStop(.7,"#c79c55"),l.addColorStop(1,"#946d3d"),t.fillStyle=l,t.fillRect(-3.2,-5.8,6.4,11.6),t.fillRect(-3.8,4.4,7.6,2),t.fillStyle="#67533a",t.beginPath(),t.ellipse(0,-5.8,3.2,1.1,0,0,Math.PI*2),t.fill(),t.restore()}}function ov(){let{ctx:i,w:t,h:e}=fh(qy);i.clearRect(0,0,t,e),i.strokeStyle="#c7cab8",i.lineWidth=.7,i.beginPath();for(let s=0;s<=5;s++)i.moveTo(s*t/5,0),i.lineTo(s*t/5,e);for(let s=1;s<=3;s++)i.moveTo(0,s*e/4),i.lineTo(t,s*e/4);i.stroke();let n=Array.from({length:73},(s,r)=>e*(.52-Qy(r/72*20,0)/5.2*.88));i.beginPath(),n.forEach((s,r)=>r?i.lineTo(t*r/72,s):i.moveTo(0,s)),i.strokeStyle="#8a5e36",i.lineWidth=1.5,i.stroke(),i.lineTo(t,e),i.lineTo(0,e),i.closePath(),i.fillStyle="#a4935c35",i.fill(),i.beginPath(),i.arc(2,n[0],2.7,0,Math.PI*2),i.fillStyle="#b45529",i.fill()}function av(){let i=180/Math.PI,t=Math.floor(_d);lt("speed").textContent=(Math.abs(oi?0:st.speed)*3.6).toFixed(1),lt("live-speed").textContent=lt("speed").textContent+" km/h",lt("odo").textContent=xd.toFixed(1),lt("heading").textContent=String(Math.round((90+st.a*i+360)%360)%360).padStart(3,"0"),lt("clock").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"),lt("pitch").textContent=(st.pitch*i).toFixed(1),lt("distance").textContent=Math.hypot(be.x-st.x,be.z-st.z).toFixed(1)+" m",ov()}document.querySelectorAll("[data-view]").forEach(i=>i.onclick=()=>rh(i.dataset.view));document.querySelectorAll("[data-drive]").forEach(i=>i.onclick=()=>oh(i.dataset.drive));document.querySelectorAll("[data-terrain]").forEach(i=>i.onclick=()=>{i.dataset.terrain!==si&&ah(i.dataset.terrain)});lt("recenter").onclick=()=>{ie.zoom=1,rh("iso")};lt("pause").onclick=()=>Si(!oi);lt("next").onclick=dr;lt("layers").onclick=()=>{let i=lt("layer-panel");i.hidden=!i.hidden,lt("layers").setAttribute("aria-expanded",String(!i.hidden))};document.addEventListener("pointerdown",i=>{i.target.closest(".viewbar")||(lt("layer-panel").hidden=!0,lt("layers").setAttribute("aria-expanded","false"))});lt("layer-panel").addEventListener("change",Xe);lt("layer-route").onchange=i=>{_s.visible=i.target.checked,xs=-1};lt("layer-contour").onchange=i=>{Ee.setContours(i.target.checked),xs=-1};lt("angle").oninput=i=>pr(Dn,+i.target.value);lt("traverse").oninput=i=>pr(+i.target.value,Hn);lt("fire").onclick=lt("quick-fire").onclick=gd;var Wn=lt("guide");Wn.addEventListener("close",Xe);lt("help").onclick=()=>Wn.showModal();lt("close-guide").onclick=()=>Wn.close();Wn.onclick=i=>{if(i.target===Wn){let t=Wn.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&Wn.close()}};th.onclick=i=>{let t=th.getBoundingClientRect(),e={x:co.cx+((i.clientX-t.left)/t.width-.5)*co.ww,z:co.cz+((i.clientY-t.top)/t.height-.5)*co.hh};bd(e)};var fd=new Da;function cv(i,t){let e=nn.getBoundingClientRect();fd.setFromCamera(new dt((i-e.left)/e.width*2-1,1-(t-e.top)/e.height*2),Ce);let n=fd.intersectObject(Ee.ground,!1)[0];n&&bd(n.point)}function Sd(){let[i,t]=bn.values();return i&&t?Math.hypot(i.x-t.x,i.y-t.y):0}nn.onpointerdown=i=>{i.button===0&&(nn.focus({preventScroll:!0}),bn.size||(ho=!1,ie.dragYaw=Dn,ie.dragPitch=Hn),bn.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY}),nn.setPointerCapture(i.pointerId),bn.size===2&&(Za=Sd(),ho=!0))};nn.onpointermove=i=>{let t=bn.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,bn.size===2){Xe();let s=Sd();Za>0&&(ie.zoom=ri(ie.zoom*s/Za,.55,1.85)),Za=s;return}if(Math.hypot(t.x-t.sx,t.y-t.sy)>3&&(ho=!0),!!ho){if(Ce===un){ie.dragYaw=(ie.dragYaw??Dn)+e*.34,ie.dragPitch=(ie.dragPitch??Hn)-n*.2,ie.dragPitch=ri(ie.dragPitch,-12,30),pr(ie.dragYaw,ie.dragPitch);return}Xe(),ie.az+=e*.009,ie.el=ri(ie.el+n*.007,.1,1.56),ie.view="orbit",mr("[data-view]","view","orbit"),lt("view-code").textContent="ORBIT / 3D"}};nn.onpointerup=i=>{if(bn.has(i.pointerId)&&(bn.delete(i.pointerId),!ho)){let t=performance.now();Ce!==un&&t-oo.t<340&&Math.hypot(i.clientX-oo.x,i.clientY-oo.y)<18?(cv(i.clientX,i.clientY),oo.t=0):oo={t,x:i.clientX,y:i.clientY}}};nn.onpointercancel=i=>bn.delete(i.pointerId);nn.addEventListener("wheel",i=>{Xe(),i.preventDefault(),ie.zoom=ri(ie.zoom*Math.exp(-i.deltaY*.0014),.55,1.85)},{passive:!1});var Ka={w:"w",s:"s",a:"a",d:"d",arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};function wd(i){Xn!=="manual"&&oh("manual"),oi&&Si(!1),Ye.add(i)}window.addEventListener("keydown",i=>{if(We.dialogOpen||uo.active||$a.open||Wn.open||i.metaKey||i.ctrlKey||i.altKey||i.target.matches("textarea,select")||i.target.matches("input")&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," ","Home","End"].includes(i.key))return;let t=i.key.toLowerCase();if(t==="f"){i.preventDefault(),i.repeat||gd();return}if(["i","k","j","l"].includes(t)){i.preventDefault(),pr(Dn+(t==="l"?3:t==="j"?-3:0),Hn+(t==="i"?1:t==="k"?-1:0));return}if(Ka[t]){i.preventDefault(),wd(Ka[t]);return}if(!i.repeat)if(t===" "){if(i.target.closest("button"))return;i.preventDefault(),Si(!oi)}else t==="e"?Gi("exploded"):t==="n"?dr():t==="?"?Wn.showModal():["1","2","3","4"].includes(t)&&rh(["iso","side","top","seat"][Number(t)-1])});window.addEventListener("keyup",i=>{Ka[i.key.toLowerCase()]&&Ye.delete(Ka[i.key.toLowerCase()])});window.addEventListener("blur",()=>Ye.clear());document.querySelectorAll("[data-key]").forEach(i=>{i.onpointerdown=t=>{t.preventDefault(),i.setPointerCapture(t.pointerId),wd(i.dataset.key)},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>Ye.delete(i.dataset.key)});Ja&&(lt("view-hint").textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u53CC\u51FB\u5730\u9762\u8BBE\u5B9A\u822A\u70B9");document.addEventListener("visibilitychange",()=>{bi=null,document.hidden?(cancelAnimationFrame(lo),lo=0,Ye.clear(),bn.clear()):Xe()});ah(si);Si(oi);pr(0,3);nc();function lv(i){if(lo=0,document.hidden||Wn.open||$a.open||uo.active||We.dialogOpen){bi=null;return}let t=bi===null?0:ri((i-bi)/1e3,0,.08),e=eh,n=oi?0:t;eh=!1,bi=i,tv(n),lh(n),Mn.update(t,en,Ee);let s=en.update(t);hh(),ev();let r=!oi||Mn.active||s;ih(Ce,e||!r),rd.hidden||(rd.hidden=!0,nn.setAttribute("aria-busy","false"),lt("system-status").textContent="\u7CFB\u7EDF\u5728\u7EBF",location.hash==="#survey"&&requestAnimationFrame(()=>We.showBook()),location.hash==="#suspension"&&requestAnimationFrame(()=>Gi("motion")),location.hash==="#cutaway"&&requestAnimationFrame(()=>{!uo.active&&!Wn.open&&!$a.open&&Gi()})),iv(),rv(),(e||i-ad>100)&&(av(),ad=i),(e||xs<0||i-xs>100)&&(sv(),xs=i),r?pd():bi=null}})();
/*! For license information please see atlas.js.LEGAL.txt */
