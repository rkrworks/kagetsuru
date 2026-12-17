var kl="169";var ud=0,xh=1,fd=2;var Tc=1,Ll=2,Cn=3,qn=0,Lt=1,ht=2,Mn=0,Oi=1,un=2,_h=3,vh=4,pd=5,oi=100,md=101,gd=102,yd=103,xd=104,_d=200,vd=201,Md=202,bd=203,lo=204,ho=205,wd=206,Sd=207,Ed=208,Td=209,Ad=210,Rd=211,Cd=212,Id=213,Pd=214,co=0,uo=1,fo=2,Vi=3,po=4,mo=5,go=6,yo=7,Ac=0,kd=1,Ld=2,Yn=0,Dd=1,Ud=2,Nd=3,Dl=4,Bd=5,Hd=6,Od=7;var Rc=300,Wi=301,Xi=302,xo=303,_o=304,na=306,fn=1e3,ci=1001,vo=1002,Vt=1003,Fd=1004;var Gs=1005;var cn=1006,Aa=1007;var di=1008;var kn=1009,Cc=1010,Ic=1011,ws=1012,Ul=1013,ui=1014,vn=1015,mn=1016,Nl=1017,Bl=1018,Yi=1020,Pc=35902,kc=1021,Lc=1022,dn=1023,Dc=1024,Uc=1025,Fi=1026,qi=1027,Hl=1028,Ol=1029,Nc=1030,Fl=1031;var Gl=1033,mr=33776,gr=33777,yr=33778,xr=33779,Mo=35840,bo=35841,wo=35842,So=35843,Eo=36196,To=37492,Ao=37496,Ro=37808,Co=37809,Io=37810,Po=37811,ko=37812,Lo=37813,Do=37814,Uo=37815,No=37816,Bo=37817,Ho=37818,Oo=37819,Fo=37820,Go=37821,_r=36492,zo=36494,Vo=36495,Bc=36283,Wo=36284,Xo=36285,Yo=36286;var Mr=2300,qo=2301,Ra=2302,Mh=2400,bh=2401,wh=2402;var Gd=3200,zd=3201;var Hc=0,Vd=1,_n="",zt="srgb",Zn="srgb-linear",zl="display-p3",ia="display-p3-linear",br="linear",ft="srgb",wr="rec709",Sr="p3";var bi=7680;var Sh=519,Wd=512,Xd=513,Yd=514,Oc=515,qd=516,Kd=517,$d=518,Zd=519,Eh=35044;var Th="300 es",Pn=2e3,Er=2001,Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,xs=Math.PI/180,Ss=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function Vl(i,e){return(i%e+e)%e}function Jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qd(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function jd(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function eu(i,e=1){return e-Math.abs(Vl(i,e*2)-e)}function tu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function iu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function su(i,e){return i+Math.random()*(e-i)}function ru(i){return i*(.5-Math.random())}function au(i){i!==void 0&&(Ah=i);let e=Ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ou(i){return i*xs}function lu(i){return i*Ss}function hu(i){return(i&i-1)===0&&i!==0}function cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),l=r((e+n)/2),c=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*c,h*d,h*f,o*l);break;case"YZY":i.set(h*f,o*c,h*d,o*l);break;case"ZXZ":i.set(h*d,h*f,o*c,o*l);break;case"XZX":i.set(o*c,h*g,h*u,o*l);break;case"YXY":i.set(h*u,o*c,h*g,o*l);break;case"ZYZ":i.set(h*g,h*u,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dt={DEG2RAD:xs,RAD2DEG:Ss,generateUUID:Qi,clamp:bt,euclideanModulo:Vl,mapLinear:Jd,inverseLerp:Qd,lerp:_s,damp:jd,pingpong:eu,smoothstep:tu,smootherstep:nu,randInt:iu,randFloat:su,randFloatSpread:ru,seededRandom:au,degToRad:ou,radToDeg:lu,isPowerOfTwo:hu,ceilPowerOfTwo:cu,floorPowerOfTwo:du,setQuaternionFromProperEuler:uu,normalize:Ut,denormalize:Bi},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class i{constructor(e,t,n,s,r,a,o,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],d=n[7],f=n[2],u=n[5],g=n[8],y=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],R=s[2],E=s[5],T=s[8];return r[0]=a*y+o*x+h*R,r[3]=a*m+o*_+h*E,r[6]=a*p+o*v+h*T,r[1]=l*y+c*x+d*R,r[4]=l*m+c*_+d*E,r[7]=l*p+c*v+d*T,r[2]=f*y+u*x+g*R,r[5]=f*m+u*_+g*E,r[8]=f*p+u*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],d=c*a-o*l,f=o*h-c*r,u=l*r-a*h,g=t*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-c*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(c*t-s*h)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(n*h-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new Ge;function Fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fu(){let i=Tr("canvas");return i.style.display="block",i}var Rh={};function vr(i){i in Rh||(Rh[i]=!0,console.warn(i))}function pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function mu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function gu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ch=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ih=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[Zn]:{transfer:br,primaries:wr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[zt]:{transfer:ft,primaries:wr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ia]:{transfer:br,primaries:Sr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Ih),fromReference:i=>i.applyMatrix3(Ch)},[zl]:{transfer:ft,primaries:Sr,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ih),fromReference:i=>i.applyMatrix3(Ch).convertLinearToSRGB()}},yu=new Set([Zn,ia]),at={enabled:!0,_workingColorSpace:Zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!yu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ls[e].toReference,s=ls[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ls[i].primaries},getTransfer:function(i){return i===_n?br:ls[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ls[e].luminanceCoefficients)}};function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wi,Ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=Tr("canvas")),wi.width=e.width,wi.height=e.height;let n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xu=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _u=0,Wt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=cn,a=di,o=dn,h=kn,l=i.DEFAULT_ANISOTROPY,c=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Qi(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Rc;Wt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],c=h[4],d=h[8],f=h[1],u=h[5],g=h[9],y=h[2],m=h[6],p=h[10];if(Math.abs(c-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(u+1)/2,R=(p+1)/2,E=(c+f)/4,T=(d+y)/4,P=(g+m)/4;return _>v&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=P/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=P/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-c)*(f-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(f-c)/x,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Kn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ar(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zo=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=y;return}if(d!==y||h!==f||l!==u||c!==g){let m=1-o,p=h*f+l*u+c*g+d*y,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),E=Math.atan2(R,p*x);m=Math.sin(m*E)/R,o=Math.sin(o*E)/R}let v=o*x;if(h=h*m+f*v,l=l*m+u*v,c=c*m+g*v,d=d*m+y*v,m===1-o){let R=1/Math.sqrt(h*h+l*l+c*c+d*d);h*=R,l*=R,c*=R,d*=R}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+c*d+h*u-l*f,e[t+1]=h*g+c*f+l*d-o*u,e[t+2]=l*g+c*u+o*f-h*d,e[t+3]=c*g-o*d-h*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),d=o(r/2),f=h(n/2),u=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=f*c*d+l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d-f*u*g;break;case"YXZ":this._x=f*c*d+l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d+f*u*g;break;case"ZXY":this._x=f*c*d-l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d-f*u*g;break;case"ZYX":this._x=f*c*d-l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d+f*u*g;break;case"YZX":this._x=f*c*d+l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d-f*u*g;break;case"XZY":this._x=f*c*d-l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],c=t[6],d=t[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(c-h)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),d=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),c=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+h*l+a*d-o*c,this.y=n+h*c+o*l-r*d,this.z=s+h*d+r*c-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new A,Ph=new Jt,Ln=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zs.copy(n.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),Vs.subVectors(this.max,hs),Si.subVectors(e.a,hs),Ei.subVectors(e.b,hs),Ti.subVectors(e.c,hs),Fn.subVectors(Ei,Si),Gn.subVectors(Ti,Ei),ei.subVectors(Si,Ti);let t=[0,-Fn.z,Fn.y,0,-Gn.z,Gn.y,0,-ei.z,ei.y,Fn.z,0,-Fn.x,Gn.z,0,-Gn.x,ei.z,0,-ei.x,-Fn.y,Fn.x,0,-Gn.y,Gn.x,0,-ei.y,ei.x,0];return!La(t,Si,Ei,Ti,Vs)||(t=[1,0,0,0,1,0,0,0,1],!La(t,Si,Ei,Ti,Vs))?!1:(Ws.crossVectors(Fn,Gn),t=[Ws.x,Ws.y,Ws.z],La(t,Si,Ei,Ti,Vs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sn=[new A,new A,new A,new A,new A,new A,new A,new A],on=new A,zs=new Ln,Si=new A,Ei=new A,Ti=new A,Fn=new A,Gn=new A,ei=new A,hs=new A,Vs=new A,Ws=new A,ti=new A;function La(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),h=e.dot(ti),l=t.dot(ti),c=n.dot(ti);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var vu=new Ln,cs=new A,Da=new A,Dn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Da.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(Da)),this.expandByPoint(cs.copy(e.center).sub(Da))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new A,Ua=new A,Xs=new A,zn=new A,Na=new A,Ys=new A,Ba=new A,Es=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(Ua);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=zn.dot(this.direction),h=-zn.dot(Xs),l=zn.lengthSq(),c=Math.abs(1-a*a),d,f,u,g;if(c>0)if(d=a*h-o,f=a*o-h,g=r*c,d>=0)if(f>=-g)if(f<=g){let y=1/c;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*h)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+f*(f+2*h)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-h),r),u=f*(f+2*h)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+f*(f+2*h)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ua).addScaledVector(Xs,f),u}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),s=En.dot(En)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,h=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,h=(e.min.z-f.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,s,r){Na.subVectors(t,e),Ys.subVectors(n,e),Ba.crossVectors(Na,Ys);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);let h=o*this.direction.dot(Ys.crossVectors(zn,Ys));if(h<0)return null;let l=o*this.direction.dot(Na.cross(zn));if(l<0||h+l>a)return null;let c=-o*zn.dot(Ba);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class i{constructor(e,t,n,s,r,a,o,h,l,c,d,f,u,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,c,d,f,u,g,y,m)}set(e,t,n,s,r,a,o,h,l,c,d,f,u,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ai.setFromMatrixColumn(e,0).length(),r=1/Ai.setFromMatrixColumn(e,1).length(),a=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*c,u=a*d,g=o*c,y=o*d;t[0]=h*c,t[4]=-h*d,t[8]=l,t[1]=u+g*l,t[5]=f-y*l,t[9]=-o*h,t[2]=y-f*l,t[6]=g+u*l,t[10]=a*h}else if(e.order==="YXZ"){let f=h*c,u=h*d,g=l*c,y=l*d;t[0]=f+y*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=u*o-g,t[6]=y+f*o,t[10]=a*h}else if(e.order==="ZXY"){let f=h*c,u=h*d,g=l*c,y=l*d;t[0]=f-y*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*c,t[9]=y-f*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let f=a*c,u=a*d,g=o*c,y=o*d;t[0]=h*c,t[4]=g*l-u,t[8]=f*l+y,t[1]=h*d,t[5]=y*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let f=a*h,u=a*l,g=o*h,y=o*l;t[0]=h*c,t[4]=y-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=a*h,u=a*l,g=o*h,y=o*l;t[0]=h*c,t[4]=-d,t[8]=l*c,t[1]=f*d+y,t[5]=a*c,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*c,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mu,e,bu)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Vn.crossVectors(n,$t),Vn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Vn.crossVectors(n,$t)),Vn.normalize(),qs.crossVectors($t,Vn),s[0]=Vn.x,s[4]=qs.x,s[8]=$t.x,s[1]=Vn.y,s[5]=qs.y,s[9]=$t.y,s[2]=Vn.z,s[6]=qs.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],d=n[5],f=n[9],u=n[13],g=n[2],y=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],R=n[15],E=s[0],T=s[4],P=s[8],W=s[12],M=s[1],S=s[5],O=s[9],H=s[13],V=s[2],Q=s[6],k=s[10],$=s[14],B=s[3],ae=s[7],oe=s[11],me=s[15];return r[0]=a*E+o*M+h*V+l*B,r[4]=a*T+o*S+h*Q+l*ae,r[8]=a*P+o*O+h*k+l*oe,r[12]=a*W+o*H+h*$+l*me,r[1]=c*E+d*M+f*V+u*B,r[5]=c*T+d*S+f*Q+u*ae,r[9]=c*P+d*O+f*k+u*oe,r[13]=c*W+d*H+f*$+u*me,r[2]=g*E+y*M+m*V+p*B,r[6]=g*T+y*S+m*Q+p*ae,r[10]=g*P+y*O+m*k+p*oe,r[14]=g*W+y*H+m*$+p*me,r[3]=x*E+_*M+v*V+R*B,r[7]=x*T+_*S+v*Q+R*ae,r[11]=x*P+_*O+v*k+R*oe,r[15]=x*W+_*H+v*$+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],c=e[2],d=e[6],f=e[10],u=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*h*d-s*l*d-r*o*f+n*l*f+s*o*u-n*h*u)+y*(+t*h*u-t*l*f+r*a*f-s*a*u+s*l*c-r*h*c)+m*(+t*l*d-t*o*u-r*a*d+n*a*u+r*o*c-n*l*c)+p*(-s*o*c-t*h*d+t*o*f+s*a*d-n*a*f+n*h*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],d=e[9],f=e[10],u=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=d*m*l-y*f*l+y*h*u-o*m*u-d*h*p+o*f*p,_=g*f*l-c*m*l-g*h*u+a*m*u+c*h*p-a*f*p,v=c*y*l-g*d*l+g*o*u-a*y*u-c*o*p+a*d*p,R=g*d*h-c*y*h-g*o*f+a*y*f+c*o*m-a*d*m,E=t*x+n*_+s*v+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=x*T,e[1]=(y*f*r-d*m*r-y*s*u+n*m*u+d*s*p-n*f*p)*T,e[2]=(o*m*r-y*h*r+y*s*l-n*m*l-o*s*p+n*h*p)*T,e[3]=(d*h*r-o*f*r-d*s*l+n*f*l+o*s*u-n*h*u)*T,e[4]=_*T,e[5]=(c*m*r-g*f*r+g*s*u-t*m*u-c*s*p+t*f*p)*T,e[6]=(g*h*r-a*m*r-g*s*l+t*m*l+a*s*p-t*h*p)*T,e[7]=(a*f*r-c*h*r+c*s*l-t*f*l-a*s*u+t*h*u)*T,e[8]=v*T,e[9]=(g*d*r-c*y*r-g*n*u+t*y*u+c*n*p-t*d*p)*T,e[10]=(a*y*r-g*o*r+g*n*l-t*y*l-a*n*p+t*o*p)*T,e[11]=(c*o*r-a*d*r-c*n*l+t*d*l+a*n*u-t*o*u)*T,e[12]=R*T,e[13]=(c*y*s-g*d*s+g*n*f-t*y*f-c*n*m+t*d*m)*T,e[14]=(g*o*s-a*y*s-g*n*h+t*y*h+a*n*m-t*o*m)*T,e[15]=(a*d*s-c*o*s+c*n*h-t*d*h-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,c=a+a,d=o+o,f=r*l,u=r*c,g=r*d,y=a*c,m=a*d,p=o*d,x=h*l,_=h*c,v=h*d,R=n.x,E=n.y,T=n.z;return s[0]=(1-(y+p))*R,s[1]=(u+v)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(u-v)*E,s[5]=(1-(f+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+_)*T,s[9]=(m-x)*T,s[10]=(1-(f+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ln.copy(this);let l=1/r,c=1/a,d=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=d,ln.elements[9]*=d,ln.elements[10]*=d,t.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Pn){let h=this.elements,l=2*r/(t-e),c=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),u,g;if(o===Pn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Er)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Pn){let h=this.elements,l=1/(t-e),c=1/(n-s),d=1/(a-r),f=(t+e)*l,u=(n+s)*c,g,y;if(o===Pn)g=(a+r)*d,y=-2*d;else if(o===Er)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*l,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-u,h[2]=0,h[6]=0,h[10]=y,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ai=new A,ln=new Ye,Mu=new A(0,0,0),bu=new A(1,1,1),Vn=new A,qs=new A,$t=new A,kh=new Ye,Lh=new Jt,Ht=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ht.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wu=0,Dh=new A,Ri=new Jt,Tn=new Ye,Ks=new A,ds=new A,Su=new A,Eu=new Jt,Uh=new A(1,0,0),Nh=new A(0,1,0),Bh=new A(0,0,1),Hh={type:"added"},Tu={type:"removed"},Ci={type:"childadded",child:null},Ha={type:"childremoved",child:null},Ke=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Ht,n=new Jt,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Ge}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ks.copy(e):Ks.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ds,Ks,this.up):Tn.lookAt(Ks,ds,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ri.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tu),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,Su),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let d=h[l];r(e.shapes,d)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),l=a(e.textures),c=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new A(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new A,An=new A,Oa=new A,Rn=new A,Ii=new A,Pi=new A,Oh=new A,Fa=new A,Ga=new A,za=new A,Va=new lt,Wa=new lt,Xa=new lt,li=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),An.subVectors(n,t),Oa.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(An),h=hn.dot(Oa),l=An.dot(An),c=An.dot(Oa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*h-o*c)*f,g=(a*c-o*h)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,Rn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Rn.x),h.addScaledVector(a,Rn.y),h.addScaledVector(o,Rn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Va.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Va.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),An.subVectors(e,t),hn.cross(An).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ii.subVectors(s,n),Pi.subVectors(r,n),Fa.subVectors(e,n);let h=Ii.dot(Fa),l=Pi.dot(Fa);if(h<=0&&l<=0)return t.copy(n);Ga.subVectors(e,s);let c=Ii.dot(Ga),d=Pi.dot(Ga);if(c>=0&&d<=c)return t.copy(s);let f=h*d-c*l;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(n).addScaledVector(Ii,a);za.subVectors(e,r);let u=Ii.dot(za),g=Pi.dot(za);if(g>=0&&u<=g)return t.copy(r);let y=u*l-h*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Pi,o);let m=c*g-u*d;if(m<=0&&d-c>=0&&u-g>=0)return Oh.subVectors(r,s),o=(d-c)/(d-c+(u-g)),t.copy(s).addScaledVector(Oh,o);let p=1/(m+y+f);return a=y*p,o=f*p,t.copy(n).addScaledVector(Ii,a).addScaledVector(Pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Vl(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ya(a,r,e+1/3),this.g=Ya(a,r,e),this.b=Ya(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Gc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return at.fromWorkingColorSpace(Pt.copy(this),e),Math.round(bt(Pt.r*255,0,255))*65536+Math.round(bt(Pt.g*255,0,255))*256+Math.round(bt(Pt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,s=Pt.g,r=Pt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let d=a-o;switch(l=c<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=zt){at.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,s=Pt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL($s);let n=_s(Wn.h,$s.h,t),s=_s(Wn.s,$s.s,t),r=_s(Wn.l,$s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Ie;Ie.NAMES=Gc;var Au=0,Un=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Oi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new A,Zs=new de,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eh&&(e.usage=this.usage),e}};var Ir=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pr=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ru=0,en=new Ye,qa=new Ke,ki=new A,Zt=new Ln,us=new Ln,Tt=new A,gt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Pr:Ir)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return qa.lookAt(e),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(Zt.min,us.min),Zt.expandByPoint(Tt),Tt.addVectors(Zt.max,us.max),Zt.expandByPoint(Tt)):(Zt.expandByPoint(us.min),Zt.expandByPoint(us.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Tt.fromBufferAttribute(o,l),h&&(ki.fromBufferAttribute(e,l),Tt.add(ki)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let P=0;P<n.count;P++)o[P]=new A,h[P]=new A;let l=new A,c=new A,d=new A,f=new de,u=new de,g=new de,y=new A,m=new A;function p(P,W,M){l.fromBufferAttribute(n,P),c.fromBufferAttribute(n,W),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,W),g.fromBufferAttribute(r,M),c.sub(l),d.sub(l),u.sub(f),g.sub(f);let S=1/(u.x*g.y-g.x*u.y);isFinite(S)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(S),m.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(S),o[P].add(y),o[W].add(y),o[M].add(y),h[P].add(m),h[W].add(m),h[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,W=x.length;P<W;++P){let M=x[P],S=M.start,O=M.count;for(let H=S,V=S+O;H<V;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new A,v=new A,R=new A,E=new A;function T(P){R.fromBufferAttribute(s,P),E.copy(R);let W=o[P];_.copy(W),_.sub(R.multiplyScalar(R.dot(W))).normalize(),v.crossVectors(E,W);let S=v.dot(h[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,S)}for(let P=0,W=x.length;P<W;++P){let M=x[P],S=M.start,O=M.count;for(let H=S,V=S+O;H<V;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,h=new A,l=new A,c=new A,d=new A;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,h){let l=o.array,c=o.itemSize,d=o.normalized,f=new l.constructor(h.length*c),u=0,g=0;for(let y=0,m=h.length;y<m;y++){o.isInterleavedBufferAttribute?u=h[y]*o.data.stride+o.offset:u=h[y]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new At(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=e(h,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,d=l.length;c<d;c++){let f=l[c],u=e(f,n);h.push(u)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];c.push(u.toJSON(e.data))}c.length>0&&(s[h]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],d=r[l];for(let f=0,u=d.length;f<u;f++)c.push(d[f].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fh=new Ye,ni=new Es,Js=new Dn,Gh=new A,Qs=new A,js=new A,er=new A,Ka=new A,tr=new A,zh=new A,nr=new A,ee=class extends Ke{constructor(e=new gt,t=new nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],d=r[h];c!==0&&(Ka.fromBufferAttribute(d,e),a?tr.addScaledVector(Ka,c):tr.addScaledVector(Ka.sub(t),c))}t.add(tr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),ni.copy(e.ray).recast(e.near),!(Js.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Js,Gh)===null||ni.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Fh.copy(r).invert(),ni.copy(e.ray).applyMatrix4(Fh),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,R=_;v<R;v+=3){let E=o.getX(v),T=o.getX(v+1),P=o.getX(v+2);s=ir(this,p,e,n,l,c,d,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=ir(this,a,e,n,l,c,d,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(h.count,Math.min(m.start+m.count,u.start+u.count));for(let v=x,R=_;v<R;v+=3){let E=v,T=v+1,P=v+2;s=ir(this,p,e,n,l,c,d,E,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(h.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let x=m,_=m+1,v=m+2;s=ir(this,a,e,n,l,c,d,x,_,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cu(i,e,t,n,s,r,a,o){let h;if(e.side===Lt?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===qn,o),h===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(nr);return l<t.near||l>t.far?null:{distance:l,point:nr.clone(),object:i}}function ir(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,Qs),i.getVertexPosition(h,js),i.getVertexPosition(l,er);let c=Cu(i,e,t,n,Qs,js,er,zh);if(c){let d=new A;li.getBarycoord(zh,Qs,js,er,d),s&&(c.uv=li.getInterpolatedAttribute(s,o,h,l,d,new de)),r&&(c.uv1=li.getInterpolatedAttribute(r,o,h,l,d,new de)),a&&(c.normal=li.getInterpolatedAttribute(a,o,h,l,d,new A),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new A,materialIndex:0};li.getNormal(Qs,js,er,f.normal),c.face=f,c.barycoord=d}return c}var Y=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(d,2));function g(y,m,p,x,_,v,R,E,T,P,W){let M=v/T,S=R/P,O=v/2,H=R/2,V=E/2,Q=T+1,k=P+1,$=0,B=0,ae=new A;for(let oe=0;oe<k;oe++){let me=oe*S-H;for(let I=0;I<Q;I++){let Pe=I*M-O;ae[y]=Pe*x,ae[m]=me*_,ae[p]=V,l.push(ae.x,ae.y,ae.z),ae[y]=0,ae[m]=0,ae[p]=E>0?1:-1,c.push(ae.x,ae.y,ae.z),d.push(I/T),d.push(1-oe/P),$+=1}}for(let oe=0;oe<P;oe++)for(let me=0;me<T;me++){let I=f+me+Q*oe,Pe=f+me+Q*(oe+1),q=f+(me+1)+Q*(oe+1),te=f+(me+1)+Q*oe;h.push(I,Pe,te),h.push(Pe,q,te),B+=6}o.addGroup(u,B,W),u+=B,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Nt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Iu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var ji={clone:Ki,merge:Nt},Pu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=Iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xn=new A,Vh=new de,Wh=new de,kt=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,Wh),t.subVectors(Wh,Vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Li=-90,Di=1,Jo=class extends Ke{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(Li,Di,e,t);s.layers=this.layers,this.add(s);let r=new kt(Li,Di,e,t);r.layers=this.layers,this.add(r);let a=new kt(Li,Di,e,t);a.layers=this.layers,this.add(a);let o=new kt(Li,Di,e,t);o.layers=this.layers,this.add(o);let h=new kt(Li,Di,e,t);h.layers=this.layers,this.add(h);let l=new kt(Li,Di,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(d,f,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lr=class extends Wt{constructor(e,t,n,s,r,a,o,h,l,c){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qo=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Mn});r.uniforms.tEquirect.value=t;let a=new ee(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=cn),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$a=new A,Lu=new A,Du=new Ge,In=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$a.subVectors(n,t).cross(Lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($a),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Du.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ii=new Dn,sr=new A,Ts=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],h=s[3],l=s[4],c=s[5],d=s[6],f=s[7],u=s[8],g=s[9],y=s[10],m=s[11],p=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(h-r,f-l,m-u,v-p).normalize(),n[1].setComponents(h+r,f+l,m+u,v+p).normalize(),n[2].setComponents(h+a,f+c,m+g,v+x).normalize(),n[3].setComponents(h-a,f-c,m-g,v-x).normalize(),n[4].setComponents(h-o,f-d,m-y,v-_).normalize(),t===Pn)n[5].setComponents(h+o,f+d,m+y,v+_).normalize();else if(t===Er)n[5].setComponents(o,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sr.x=s.normal.x>0?e.max.x:e.min.x,sr.y=s.normal.y>0?e.max.y:e.min.y,sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uu(i){let e=new WeakMap;function t(o,h){let l=o.array,c=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,l){let c=h.array,d=h.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,c);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],y=d[u];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let y=d[u];i.bufferSubData(l,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var bn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,d=e/o,f=t/h,u=[],g=[],y=[],m=[];for(let p=0;p<c;p++){let x=p*f-a;for(let _=0;_<l;_++){let v=_*d-r;g.push(v,-x,0),y.push(0,0,1),m.push(_/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let x=0;x<o;x++){let _=x+l*p,v=x+l*(p+1),R=x+1+l*(p+1),E=x+1+l*p;u.push(_,v,E),u.push(v,R,E)}this.setIndex(u),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Nu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zu=`#ifdef USE_AOMAP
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
#endif`,Vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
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
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$u=`#ifdef USE_IRIDESCENCE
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
#endif`,Zu=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`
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
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Uf=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,hm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,dm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Nu,alphahash_pars_fragment:Bu,alphamap_fragment:Hu,alphamap_pars_fragment:Ou,alphatest_fragment:Fu,alphatest_pars_fragment:Gu,aomap_fragment:zu,aomap_pars_fragment:Vu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:Yu,beginnormal_vertex:qu,bsdfs:Ku,iridescence_fragment:$u,bumpmap_pars_fragment:Zu,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:ef,color_fragment:tf,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:af,cube_uv_reflection_fragment:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:hf,displacementmap_vertex:cf,emissivemap_fragment:df,emissivemap_pars_fragment:uf,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:yf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Cf,envmap_vertex:_f,fog_vertex:vf,fog_pars_vertex:Mf,fog_fragment:bf,fog_pars_fragment:wf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:Ef,lights_lambert_fragment:Tf,lights_lambert_pars_fragment:Af,lights_pars_begin:Rf,lights_toon_fragment:If,lights_toon_pars_fragment:Pf,lights_phong_fragment:kf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Uf,lights_fragment_begin:Nf,lights_fragment_maps:Bf,lights_fragment_end:Hf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Ff,logdepthbuf_pars_vertex:Gf,logdepthbuf_vertex:zf,map_fragment:Vf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:Yf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:jf,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:hp,opaque_fragment:cp,packing:dp,premultiplied_alpha_fragment:up,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:vp,shadowmask_pars_fragment:Mp,skinbase_vertex:bp,skinning_pars_vertex:wp,skinning_vertex:Sp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:Ap,tonemapping_fragment:Rp,tonemapping_pars_fragment:Cp,transmission_fragment:Ip,transmission_pars_fragment:Pp,uv_pars_fragment:kp,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Up,background_vert:Np,background_frag:Bp,backgroundCube_vert:Hp,backgroundCube_frag:Op,cube_vert:Fp,cube_frag:Gp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:qp,linedashed_vert:Kp,linedashed_frag:$p,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:jp,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:hm,points_vert:cm,points_frag:dm,shadow_vert:um,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},fe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},xn={basic:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Nt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Nt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Nt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Nt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Nt([fe.points,fe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Nt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Nt([fe.common,fe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Nt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Nt([fe.sprite,fe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Nt([fe.common,fe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Nt([fe.lights,fe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};xn.physical={uniforms:Nt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var rr={r:0,b:0,g:0},si=new Ht,gm=new Ye;function ym(i,e,t,n,s,r,a){let o=new Ie(0),h=r===!0?0:1,l,c,d=null,f=0,u=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,v=g(x);v===null?p(o,h):v&&v.isColor&&(p(v,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===na)?(c===void 0&&(c=new ee(new Y(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:Ki(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),si.copy(_.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(si)),c.material.toneMapped=at.getTransfer(v.colorSpace)!==ft,(d!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ee(new bn(2,2),new Rt({name:"BackgroundMaterial",uniforms:Ki(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=at.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(rr,zc(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),h=_,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(x){h=x,p(o,h)},render:y,addToRenderList:m}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,S,O,H,V){let Q=!1,k=d(H,O,S);r!==k&&(r=k,l(r.object)),Q=u(M,H,O,V),Q&&g(M,H,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(M,S,O,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function h(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function d(M,S,O){let H=O.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let Q=V[S.id];Q===void 0&&(Q={},V[S.id]=Q);let k=Q[H];return k===void 0&&(k=f(h()),Q[H]=k),k}function f(M){let S=[],O=[],H=[];for(let V=0;V<t;V++)S[V]=0,O[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:O,attributeDivisors:H,object:M,attributes:{},index:null}}function u(M,S,O,H){let V=r.attributes,Q=S.attributes,k=0,$=O.getAttributes();for(let B in $)if($[B].location>=0){let oe=V[B],me=Q[B];if(me===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function g(M,S,O,H){let V={},Q=S.attributes,k=0,$=O.getAttributes();for(let B in $)if($[B].location>=0){let oe=Q[B];oe===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor));let me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),V[B]=me,k++}r.attributes=V,r.attributesNum=k,r.index=H}function y(){let M=r.newAttributes;for(let S=0,O=M.length;S<O;S++)M[S]=0}function m(M){p(M,0)}function p(M,S){let O=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;O[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),V[M]!==S&&(i.vertexAttribDivisor(M,S),V[M]=S)}function x(){let M=r.newAttributes,S=r.enabledAttributes;for(let O=0,H=S.length;O<H;O++)S[O]!==M[O]&&(i.disableVertexAttribArray(O),S[O]=0)}function _(M,S,O,H,V,Q,k){k===!0?i.vertexAttribIPointer(M,S,O,V,Q):i.vertexAttribPointer(M,S,O,H,V,Q)}function v(M,S,O,H){y();let V=H.attributes,Q=O.getAttributes(),k=S.defaultAttributeValues;for(let $ in Q){let B=Q[$];if(B.location>=0){let ae=V[$];if(ae===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){let oe=ae.normalized,me=ae.itemSize,I=e.get(ae);if(I===void 0)continue;let Pe=I.buffer,q=I.type,te=I.bytesPerElement,ue=q===i.INT||q===i.UNSIGNED_INT||ae.gpuType===Ul;if(ae.isInterleavedBufferAttribute){let ge=ae.data,De=ge.stride,K=ae.offset;if(ge.isInstancedInterleavedBuffer){for(let ne=0;ne<B.locationSize;ne++)p(B.location+ne,ge.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ne=0;ne<B.locationSize;ne++)_(B.location+ne,me/B.locationSize,q,oe,De*te,(K+me/B.locationSize*ne)*te,ue)}else{if(ae.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)p(B.location+ge,ae.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ge=0;ge<B.locationSize;ge++)m(B.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ge=0;ge<B.locationSize;ge++)_(B.location+ge,me/B.locationSize,q,oe,me*te,me/B.locationSize*ge*te,ue)}}else if(k!==void 0){let oe=k[$];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(B.location,oe);break;case 3:i.vertexAttrib3fv(B.location,oe);break;case 4:i.vertexAttrib4fv(B.location,oe);break;default:i.vertexAttrib1fv(B.location,oe)}}}}x()}function R(){P();for(let M in n){let S=n[M];for(let O in S){let H=S[O];for(let V in H)c(H[V].object),delete H[V];delete S[O]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let S=n[M.id];for(let O in S){let H=S[O];for(let V in H)c(H[V].object),delete H[V];delete S[O]}delete n[M.id]}function T(M){for(let S in n){let O=n[S];if(O[M.id]===void 0)continue;let H=O[M.id];for(let V in H)c(H[V].object),delete H[V];delete O[M.id]}}function P(){W(),a=!0,r!==s&&(r=s,l(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:W,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function _m(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];t.update(u,n,1)}function h(l,c,d,f){if(d===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],c[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=c[y];for(let y=0;y<f.length;y++)t.update(g,n,f[y])}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let P=T===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==vn&&!P)}function h(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let T=e.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function Mm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new Ge,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=c(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):l();else{let x=r?0:n,_=x*4,v=p.clippingState||null;h.value=v,v=c(g,f,_,u);for(let R=0;R!==_;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,f,u,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=h.value,g!==!0||m===null){let p=u+y*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=u;_!==y;++_,v+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function bm(i){let e=new WeakMap;function t(a,o){return o===xo?a.mapping=Wi:o===_o&&(a.mapping=Xi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===xo||o===_o)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new Qo(h.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var $i=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hi=4,Xh=[.125,.215,.35,.446,.526,.582],hi=20,Za=new $i,Yh=new Ie,Ja=null,Qa=0,ja=0,eo=!1,ai=(1+Math.sqrt(5))/2,Ui=1/ai,qh=[new A(-ai,Ui,0),new A(ai,Ui,0),new A(-Ui,0,ai),new A(Ui,0,ai),new A(0,ai,-Ui),new A(0,ai,Ui),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,Qa,ja),this._renderer.xr.enabled=eo,e.scissorTest=!1,ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),ja=this._renderer.getActiveMipmapLevel(),eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:mn,format:dn,colorSpace:Zn,depthBuffer:!1},s=Kh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Sm(r,e,t)}return s}_compileMaterial(e){let t=new ee(this._lodPlanes[0],e);this._renderer.compile(t,Za)}_sceneToCubeUV(e,t,n,s){let o=new kt(90,1,t,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(Yh),c.toneMapping=Yn,c.autoClear=!1;let u=new nt({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),g=new ee(new Y,u),y=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,y=!0):(u.color.copy(Yh),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,h[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,h[p]),o.lookAt(0,l[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,l[p]));let _=this._cubeSize;ar(s,x*_,p>2?_:0,_,_),c.setRenderTarget(s),y&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Wi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let h=this._cubeSize;ar(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Za)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=qh[(s-r-1)%qh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new ee(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*hi-1),y=r/g,m=isFinite(r)?1+Math.floor(c*y):hi;m>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hi}`);let p=[],x=0;for(let T=0;T<hi;++T){let P=T/y,W=Math.exp(-P*P/2);p.push(W),T===0?x+=W:T<m&&(x+=2*W)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],R=3*v*(s>_-Hi?s-_+Hi:0),E=4*(this._cubeSize-v);ar(t,R,E,3*v,2*v),h.setRenderTarget(t),h.render(d,Za)}};function wm(i){let e=[],t=[],n=[],s=i,r=i-Hi+1+Xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let h=1/o;a>i-Hi?h=Xh[a-i+Hi-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),c=-l,d=1+l,f=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*u),_=new Float32Array(m*g*u),v=new Float32Array(p*g*u);for(let E=0;E<u;E++){let T=E%3*2/3-1,P=E>2?0:-1,W=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];x.set(W,y*g*E),_.set(f,m*g*E);let M=[E,E,E,E,E,E];v.set(M,p*g*E)}let R=new gt;R.setAttribute("position",new At(x,y)),R.setAttribute("uv",new At(_,m)),R.setAttribute("faceIndex",new At(v,p)),e.push(R),s>Hi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kh(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sm(i,e,t){let n=new Float32Array(hi),s=new A(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function $h(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Zh(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Em(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===xo||h===_o,c=h===Wi||h===Xi;if(l||c){let d=e.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Dr(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(t===null&&(t=new Dr(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,e,t,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function h(d){let f=d.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let y=u[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,y=0;if(u!==null){let x=u.array;y=u.version;for(let _=0,v=x.length;_<v;_+=3){let R=x[_+0],E=x[_+1],T=x[_+2];f.push(R,E,E,T,T,R)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let R=_+0,E=_+1,T=_+2;f.push(R,E,E,T,T,R)}}else return;let m=new(Fc(f)?Pr:Ir)(f,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function c(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:c}}function Rm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function c(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];t.update(m,n,1)}function d(f,u,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=u[x];for(let x=0;x<y.length;x++)t.update(p,n,y[x])}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Cm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new lt;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==d){let W=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",W)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*R*4*d),T=new Rr(E,v,R,d);T.type=vn,T.needsUpdate=!0;let P=_*4;for(let M=0;M<d;M++){let S=m[M],O=p[M],H=x[M],V=v*R*4*M;for(let Q=0;Q<S.count;Q++){let k=Q*P;u===!0&&(s.fromBufferAttribute(S,Q),E[V+k+0]=s.x,E[V+k+1]=s.y,E[V+k+2]=s.z,E[V+k+3]=0),g===!0&&(s.fromBufferAttribute(O,Q),E[V+k+4]=s.x,E[V+k+5]=s.y,E[V+k+6]=s.z,E[V+k+7]=0),y===!0&&(s.fromBufferAttribute(H,Q),E[V+k+8]=s.x,E[V+k+9]=s.y,E[V+k+10]=s.z,E[V+k+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new de(v,R)},n.set(o,f),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<l.length;y++)u+=l[y];let g=o.morphTargetsRelative?1:1-u;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pm(i,e,t,n){let s=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,d=e.get(h,c);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Ur=class extends Wt{constructor(e,t,n,s,r,a,o,h,l,c=Fi){if(c!==Fi&&c!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Fi&&(n=ui),n===void 0&&c===qi&&(n=Yi),super(null,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vt,this.minFilter=h!==void 0?h:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wc=new Wt,Jh=new Ur(1,1),Xc=new Rr,Yc=new Zo,qc=new Lr,Qh=[],jh=[],ec=new Float32Array(16),tc=new Float32Array(9),nc=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sa(i,e){let t=jh[e];t===void 0&&(t=new Int32Array(e),jh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),St(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;tc.set(n),i.uniformMatrix3fv(this.addr,!1,tc),St(t,n)}}function Hm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(wt(t,n))return;ec.set(n),i.uniformMatrix4fv(this.addr,!1,ec),St(t,n)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jh.compareFunction=Oc,r=Jh):r=Wc,t.setTexture2D(e||r,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yc,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qc,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Xc,s)}function Jm(i){switch(i){case 5126:return km;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Nm;case 35675:return Bm;case 35676:return Hm;case 5124:case 35670:return Om;case 35667:case 35671:return Fm;case 35668:case 35672:return Gm;case 35669:case 35673:return zm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Zm}}function Qm(i,e){i.uniform1fv(this.addr,e)}function jm(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function e0(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function t0(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function n0(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i0(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s0(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r0(i,e){i.uniform1iv(this.addr,e)}function a0(i,e){i.uniform2iv(this.addr,e)}function o0(i,e){i.uniform3iv(this.addr,e)}function l0(i,e){i.uniform4iv(this.addr,e)}function h0(i,e){i.uniform1uiv(this.addr,e)}function c0(i,e){i.uniform2uiv(this.addr,e)}function d0(i,e){i.uniform3uiv(this.addr,e)}function u0(i,e){i.uniform4uiv(this.addr,e)}function f0(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wc,r[a])}function p0(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yc,r[a])}function m0(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qc,r[a])}function g0(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Xc,r[a])}function y0(i){switch(i){case 5126:return Qm;case 35664:return jm;case 35665:return e0;case 35666:return t0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return h0;case 36294:return c0;case 36295:return d0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}var jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jm(t.type)}},el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y0(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},to=/(\w+)(\])?(\[|\.)?/g;function ic(i,e){i.seq.push(e),i.map[e.id]=e}function x0(i,e,t){let n=i.name,s=n.length;for(to.lastIndex=0;;){let r=to.exec(n),a=to.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){ic(t,l===void 0?new jo(o,i,e):new el(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new tl(o),ic(t,d)),t=d}}}var zi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);x0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _0=37297,v0=0;function M0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function b0(i){let e=at.getPrimaries(at.workingColorSpace),t=at.getPrimaries(i),n;switch(e===t?n="":e===Sr&&t===wr?n="LinearDisplayP3ToLinearSRGB":e===wr&&t===Sr&&(n="LinearSRGBToLinearDisplayP3"),i){case Zn:case ia:return[n,"LinearTransferOETF"];case zt:case zl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function rc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+M0(i.getShaderSource(e),a)}else return s}function w0(i,e){let t=b0(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function S0(i,e){let t;switch(e){case Dd:t="Linear";break;case Ud:t="Reinhard";break;case Nd:t="Cineon";break;case Dl:t="ACESFilmic";break;case Hd:t="AgX";break;case Od:t="Neutral";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var or=new A;function E0(){at.getLuminanceCoefficients(or);let i=or.x.toFixed(4),e=or.y.toFixed(4),t=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ys).join(`
`)}function A0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ys(i){return i!==""}function ac(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(C0,P0)}var I0=new Map;function P0(i,e){let t=Fe[e];if(t===void 0){let n=I0.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(i){return i.replace(k0,L0)}function L0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function D0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function U0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xi:e="ENVMAP_MODE_REFRACTION";break}return e}function B0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:e="ENVMAP_BLENDING_MULTIPLY";break;case kd:e="ENVMAP_BLENDING_MIX";break;case Ld:e="ENVMAP_BLENDING_ADD";break}return e}function H0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function O0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=D0(t),l=U0(t),c=N0(t),d=B0(t),f=H0(t),u=T0(t),g=A0(r),y=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ys).join(`
`),p.length>0&&(p+=`
`)):(m=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ys).join(`
`),p=[hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?S0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),E0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ys).join(`
`)),a=nl(a),a=ac(a,t),a=oc(a,t),o=nl(o),o=ac(o,t),o=oc(o,t),a=lc(a),o=lc(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,v=x+p+o,R=sc(s,s.VERTEX_SHADER,_),E=sc(s,s.FRAGMENT_SHADER,v);s.attachShader(y,R),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(S){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(y).trim(),H=s.getShaderInfoLog(R).trim(),V=s.getShaderInfoLog(E).trim(),Q=!0,k=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,R,E);else{let $=rc(s,R,"vertex"),B=rc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+$+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||V==="")&&(k=!1);k&&(S.diagnostics={runnable:Q,programLog:O,vertexShader:{log:H,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(R),s.deleteShader(E),P=new zi(s,y),W=R0(s,y)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let W;this.getAttributes=function(){return W===void 0&&T(this),W};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,_0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=E,this}var F0=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sl(e),t.set(e,n)),n}},sl=class{constructor(e){this.id=F0++,this.code=e,this.usedTimes=0}};function G0(i,e,t,n,s,r,a){let o=new Cr,h=new il,l=new Set,c=[],d=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,u=s.vertexTextures,g=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,S,O,H,V){let Q=H.fog,k=V.geometry,$=M.isMeshStandardMaterial?H.environment:null,B=(M.isMeshStandardMaterial?t:e).get(M.envMap||$),ae=B&&B.mapping===na?B.image.height:null,oe=y[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let me=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,I=me!==void 0?me.length:0,Pe=0;k.morphAttributes.position!==void 0&&(Pe=1),k.morphAttributes.normal!==void 0&&(Pe=2),k.morphAttributes.color!==void 0&&(Pe=3);let q,te,ue,ge;if(oe){let Gt=xn[oe];q=Gt.vertexShader,te=Gt.fragmentShader}else q=M.vertexShader,te=M.fragmentShader,h.update(M),ue=h.getVertexShaderID(M),ge=h.getFragmentShaderID(M);let De=i.getRenderTarget(),K=V.isInstancedMesh===!0,ne=V.isBatchedMesh===!0,ze=!!M.map,Ve=!!M.matcap,L=!!B,Et=!!M.aoMap,We=!!M.lightMap,Qe=!!M.bumpMap,Ue=!!M.normalMap,dt=!!M.displacementMap,He=!!M.emissiveMap,C=!!M.metalnessMap,b=!!M.roughnessMap,F=M.anisotropy>0,J=M.clearcoat>0,ie=M.dispersion>0,Z=M.iridescence>0,Ae=M.sheen>0,pe=M.transmission>0,Me=F&&!!M.anisotropyMap,je=J&&!!M.clearcoatMap,le=J&&!!M.clearcoatNormalMap,be=J&&!!M.clearcoatRoughnessMap,Ne=Z&&!!M.iridescenceMap,Be=Z&&!!M.iridescenceThicknessMap,we=Ae&&!!M.sheenColorMap,Xe=Ae&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,ct=!!M.specularColorMap,D=!!M.specularIntensityMap,_e=pe&&!!M.transmissionMap,X=pe&&!!M.thicknessMap,j=!!M.gradientMap,ye=!!M.alphaMap,ve=M.alphaTest>0,Ze=!!M.alphaHash,_t=!!M.extensions,Ft=Yn;M.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Ft=i.toneMapping);let tt={shaderID:oe,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:te,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ne,batchingColor:ne&&V._colorsTexture!==null,instancing:K,instancingColor:K&&V.instanceColor!==null,instancingMorph:K&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Zn,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:Ve,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:ae,aoMap:Et,lightMap:We,bumpMap:Qe,normalMap:Ue,displacementMap:u&&dt,emissiveMap:He,normalMapObjectSpace:Ue&&M.normalMapType===Vd,normalMapTangentSpace:Ue&&M.normalMapType===Hc,metalnessMap:C,roughnessMap:b,anisotropy:F,anisotropyMap:Me,clearcoat:J,clearcoatMap:je,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:ie,iridescence:Z,iridescenceMap:Ne,iridescenceThicknessMap:Be,sheen:Ae,sheenColorMap:we,sheenRoughnessMap:Xe,specularMap:Oe,specularColorMap:ct,specularIntensityMap:D,transmission:pe,transmissionMap:_e,thicknessMap:X,gradientMap:j,opaque:M.transparent===!1&&M.blending===Oi&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:ve,alphaHash:Ze,combine:M.combine,mapUv:ze&&m(M.map.channel),aoMapUv:Et&&m(M.aoMap.channel),lightMapUv:We&&m(M.lightMap.channel),bumpMapUv:Qe&&m(M.bumpMap.channel),normalMapUv:Ue&&m(M.normalMap.channel),displacementMapUv:dt&&m(M.displacementMap.channel),emissiveMapUv:He&&m(M.emissiveMap.channel),metalnessMapUv:C&&m(M.metalnessMap.channel),roughnessMapUv:b&&m(M.roughnessMap.channel),anisotropyMapUv:Me&&m(M.anisotropyMap.channel),clearcoatMapUv:je&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&m(M.sheenRoughnessMap.channel),specularMapUv:Oe&&m(M.specularMap.channel),specularColorMapUv:ct&&m(M.specularColorMap.channel),specularIntensityMapUv:D&&m(M.specularIntensityMap.channel),transmissionMapUv:_e&&m(M.transmissionMap.channel),thicknessMapUv:X&&m(M.thicknessMap.channel),alphaMapUv:ye&&m(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ue||F),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!k.attributes.uv&&(ze||ye),fog:!!Q,useFog:M.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:f,skinning:V.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:Pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ht,flipSided:M.side===Lt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:_t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&M.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=l.has(1),tt.vertexUv2s=l.has(2),tt.vertexUv3s=l.has(3),l.clear(),tt}function x(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)S.push(O),S.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(_(S,M),v(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),M.push(o.mask)}function R(M){let S=y[M.type],O;if(S){let H=xn[S];O=ji.clone(H.uniforms)}else O=M.uniforms;return O}function E(M,S){let O;for(let H=0,V=c.length;H<V;H++){let Q=c[H];if(Q.cacheKey===S){O=Q,++O.usedTimes;break}}return O===void 0&&(O=new O0(i,S,M,r),c.push(O)),O}function T(M){if(--M.usedTimes===0){let S=c.indexOf(M);c[S]=c[c.length-1],c.pop(),M.destroy()}}function P(M){h.remove(M)}function W(){h.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:R,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:W}}function z0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,u,g,y,m){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,f,u,g,y,m){let p=a(d,f,u,g,y,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function h(d,f,u,g,y,m){let p=a(d,f,u,g,y,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||V0),n.length>1&&n.sort(f||cc),s.length>1&&s.sort(f||cc)}function c(){for(let d=e,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:c,sort:l}}function W0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dc,i.set(n,[a])):s>=r.length?(a=new dc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function X0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ie};break;case"SpotLight":t={position:new A,direction:new A,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new X0,t=Y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);let s=new A,r=new Ye,a=new Ye;function o(l){let c=0,d=0,f=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let u=0,g=0,y=0,m=0,p=0,x=0,_=0,v=0,R=0,E=0,T=0;l.sort(K0);for(let W=0,M=l.length;W<M;W++){let S=l[W],O=S.color,H=S.intensity,V=S.distance,Q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)c+=O.r*H,d+=O.g*H,f+=O.b*H;else if(S.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(S.sh.coefficients[k],H);T++}else if(S.isDirectionalLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let $=S.shadow,B=t.get(S);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=S.shadow.matrix,x++}n.directional[u]=k,u++}else if(S.isSpotLight){let k=e.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(O).multiplyScalar(H),k.distance=V,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,n.spot[y]=k;let $=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,$.updateMatrices(S),S.castShadow&&E++),n.spotLightMatrix[y]=$.matrix,S.castShadow){let B=t.get(S);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=Q,v++}y++}else if(S.isRectAreaLight){let k=e.get(S);k.color.copy(O).multiplyScalar(H),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=k,m++}else if(S.isPointLight){let k=e.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){let $=S.shadow,B=t.get(S);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=S.shadow.matrix,_++}n.point[g]=k,g++}else if(S.isHemisphereLight){let k=e.get(S);k.skyColor.copy(S.color).multiplyScalar(H),k.groundColor.copy(S.groundColor).multiplyScalar(H),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==u||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==R||P.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,P.directionalLength=u,P.pointLength=g,P.spotLength=y,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=R,P.numLightProbes=T,n.version=q0++)}function h(l,c){let d=0,f=0,u=0,g=0,y=0,m=c.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:o,setupView:h,state:n}}function uc(i){let e=new $0(i),t=[],n=[];function s(c){l.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function h(c){e.setupView(t,c)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function Z0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new uc(i),e.set(s,[o])):r>=a.length?(o=new uc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rl=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function j0(i,e,t){let n=new Ts,s=new de,r=new de,a=new lt,o=new rl({depthPacking:zd}),h=new al,l={},c=t.maxTextureSize,d={[qn]:Lt,[Lt]:qn,[ht]:ht},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:J0,fragmentShader:Q0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let p=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let W=i.getRenderTarget(),M=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Mn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Cn&&this.type===Cn,V=p===Cn&&this.type!==Cn;for(let Q=0,k=E.length;Q<k;Q++){let $=E[Q],B=$.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ae=B.getFrameExtents();if(s.multiply(ae),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ae.x),s.x=r.x*ae.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ae.y),s.y=r.y*ae.y,B.mapSize.y=r.y)),B.map===null||H===!0||V===!0){let me=this.type!==Cn?{minFilter:Vt,magFilter:Vt}:{};B.map!==null&&B.map.dispose(),B.map=new Bt(s.x,s.y,me),B.map.texture.name=$.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let oe=B.getViewportCount();for(let me=0;me<oe;me++){let I=B.getViewport(me);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),O.viewport(a),B.updateMatrices($,me),n=B.getFrustum(),v(T,P,B.camera,$,this.type)}B.isPointLightShadow!==!0&&this.type===Cn&&x(B,P),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(W,M,S)};function x(E,T){let P=e.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Bt(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,y,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,P,u,y,null)}function _(E,T,P,W){let M=null,S=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)M=S;else if(M=P.isPointLight===!0?h:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=M.uuid,H=T.uuid,V=l[O];V===void 0&&(V={},l[O]=V);let Q=V[H];Q===void 0&&(Q=M.clone(),V[H]=Q,T.addEventListener("dispose",R)),M=Q}if(M.visible=T.visible,M.wireframe=T.wireframe,W===Cn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=P}return M}function v(E,T,P,W,M){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Cn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let H=e.update(E),V=E.material;if(Array.isArray(V)){let Q=H.groups;for(let k=0,$=Q.length;k<$;k++){let B=Q[k],ae=V[B.materialIndex];if(ae&&ae.visible){let oe=_(E,ae,W,M);E.onBeforeShadow(i,E,T,P,H,oe,B),i.renderBufferDirect(P,null,H,oe,E,B),E.onAfterShadow(i,E,T,P,H,oe,B)}}}else if(V.visible){let Q=_(E,V,W,M);E.onBeforeShadow(i,E,T,P,H,Q,null),i.renderBufferDirect(P,null,H,Q,E,null),E.onAfterShadow(i,E,T,P,H,Q,null)}}let O=E.children;for(let H=0,V=O.length;H<V;H++)v(O[H],T,P,W,M)}function R(E){E.target.removeEventListener("dispose",R);for(let P in l){let W=l[P],M=E.target.uuid;M in W&&(W[M].dispose(),delete W[M])}}}var eg={[co]:uo,[fo]:go,[po]:yo,[Vi]:mo,[uo]:co,[go]:fo,[yo]:po,[mo]:Vi};function tg(i){function e(){let D=!1,_e=new lt,X=null,j=new lt(0,0,0,0);return{setMask:function(ye){X!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),X=ye)},setLocked:function(ye){D=ye},setClear:function(ye,ve,Ze,_t,Ft){Ft===!0&&(ye*=_t,ve*=_t,Ze*=_t),_e.set(ye,ve,Ze,_t),j.equals(_e)===!1&&(i.clearColor(ye,ve,Ze,_t),j.copy(_e))},reset:function(){D=!1,X=null,j.set(-1,0,0,0)}}}function t(){let D=!1,_e=!1,X=null,j=null,ye=null;return{setReversed:function(ve){_e=ve},setTest:function(ve){ve?ue(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(ve){X!==ve&&!D&&(i.depthMask(ve),X=ve)},setFunc:function(ve){if(_e&&(ve=eg[ve]),j!==ve){switch(ve){case co:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ve}},setLocked:function(ve){D=ve},setClear:function(ve){ye!==ve&&(i.clearDepth(ve),ye=ve)},reset:function(){D=!1,X=null,j=null,ye=null}}}function n(){let D=!1,_e=null,X=null,j=null,ye=null,ve=null,Ze=null,_t=null,Ft=null;return{setTest:function(tt){D||(tt?ue(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(tt){_e!==tt&&!D&&(i.stencilMask(tt),_e=tt)},setFunc:function(tt,Gt,wn){(X!==tt||j!==Gt||ye!==wn)&&(i.stencilFunc(tt,Gt,wn),X=tt,j=Gt,ye=wn)},setOp:function(tt,Gt,wn){(ve!==tt||Ze!==Gt||_t!==wn)&&(i.stencilOp(tt,Gt,wn),ve=tt,Ze=Gt,_t=wn)},setLocked:function(tt){D=tt},setClear:function(tt){Ft!==tt&&(i.clearStencil(tt),Ft=tt)},reset:function(){D=!1,_e=null,X=null,j=null,ye=null,ve=null,Ze=null,_t=null,Ft=null}}}let s=new e,r=new t,a=new n,o=new WeakMap,h=new WeakMap,l={},c={},d=new WeakMap,f=[],u=null,g=!1,y=null,m=null,p=null,x=null,_=null,v=null,R=null,E=new Ie(0,0,0),T=0,P=!1,W=null,M=null,S=null,O=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,k=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec($)[1]),Q=k>=1):$.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Q=k>=2);let B=null,ae={},oe=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),I=new lt().fromArray(oe),Pe=new lt().fromArray(me);function q(D,_e,X,j){let ye=new Uint8Array(4),ve=i.createTexture();i.bindTexture(D,ve),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<X;Ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(_e+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ve}let te={};te[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),r.setFunc(Vi),We(!1),Qe(xh),ue(i.CULL_FACE),L(Mn);function ue(D){l[D]!==!0&&(i.enable(D),l[D]=!0)}function ge(D){l[D]!==!1&&(i.disable(D),l[D]=!1)}function De(D,_e){return c[D]!==_e?(i.bindFramebuffer(D,_e),c[D]=_e,D===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=_e),D===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function K(D,_e){let X=f,j=!1;if(D){X=d.get(_e),X===void 0&&(X=[],d.set(_e,X));let ye=D.textures;if(X.length!==ye.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ze=ye.length;ve<Ze;ve++)X[ve]=i.COLOR_ATTACHMENT0+ve;X.length=ye.length,j=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,j=!0);j&&i.drawBuffers(X)}function ne(D){return u!==D?(i.useProgram(D),u=D,!0):!1}let ze={[oi]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};ze[yd]=i.MIN,ze[xd]=i.MAX;let Ve={[_d]:i.ZERO,[vd]:i.ONE,[Md]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[wd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,_e,X,j,ye,ve,Ze,_t,Ft,tt){if(D===Mn){g===!0&&(ge(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),D!==pd){if(D!==y||tt!==P){if((m!==oi||_!==oi)&&(i.blendEquation(i.FUNC_ADD),m=oi,_=oi),tt)switch(D){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}p=null,x=null,v=null,R=null,E.set(0,0,0),T=0,y=D,P=tt}return}ye=ye||_e,ve=ve||X,Ze=Ze||j,(_e!==m||ye!==_)&&(i.blendEquationSeparate(ze[_e],ze[ye]),m=_e,_=ye),(X!==p||j!==x||ve!==v||Ze!==R)&&(i.blendFuncSeparate(Ve[X],Ve[j],Ve[ve],Ve[Ze]),p=X,x=j,v=ve,R=Ze),(_t.equals(E)===!1||Ft!==T)&&(i.blendColor(_t.r,_t.g,_t.b,Ft),E.copy(_t),T=Ft),y=D,P=!1}function Et(D,_e){D.side===ht?ge(i.CULL_FACE):ue(i.CULL_FACE);let X=D.side===Lt;_e&&(X=!X),We(X),D.blending===Oi&&D.transparent===!1?L(Mn):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let j=D.stencilWrite;a.setTest(j),j&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),dt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(D){W!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),W=D)}function Qe(D){D!==ud?(ue(i.CULL_FACE),D!==M&&(D===xh?i.cullFace(i.BACK):D===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),M=D}function Ue(D){D!==S&&(Q&&i.lineWidth(D),S=D)}function dt(D,_e,X){D?(ue(i.POLYGON_OFFSET_FILL),(O!==_e||H!==X)&&(i.polygonOffset(_e,X),O=_e,H=X)):ge(i.POLYGON_OFFSET_FILL)}function He(D){D?ue(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function C(D){D===void 0&&(D=i.TEXTURE0+V-1),B!==D&&(i.activeTexture(D),B=D)}function b(D,_e,X){X===void 0&&(B===null?X=i.TEXTURE0+V-1:X=B);let j=ae[X];j===void 0&&(j={type:void 0,texture:void 0},ae[X]=j),(j.type!==D||j.texture!==_e)&&(B!==X&&(i.activeTexture(X),B=X),i.bindTexture(D,_e||te[D]),j.type=D,j.texture=_e)}function F(){let D=ae[B];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(D){I.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),I.copy(D))}function we(D){Pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Pe.copy(D))}function Xe(D,_e){let X=h.get(_e);X===void 0&&(X=new WeakMap,h.set(_e,X));let j=X.get(D);j===void 0&&(j=i.getUniformBlockIndex(_e,D.name),X.set(D,j))}function Oe(D,_e){let j=h.get(_e).get(D);o.get(_e)!==j&&(i.uniformBlockBinding(_e,j,D.__bindingPointIndex),o.set(_e,j))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},B=null,ae={},c={},d=new WeakMap,f=[],u=null,g=!1,y=null,m=null,p=null,x=null,_=null,v=null,R=null,E=new Ie(0,0,0),T=0,P=!1,W=null,M=null,S=null,O=null,H=null,I.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:ue,disable:ge,bindFramebuffer:De,drawBuffers:K,useProgram:ne,setBlending:L,setMaterial:Et,setFlipSided:We,setCullFace:Qe,setLineWidth:Ue,setPolygonOffset:dt,setScissorTest:He,activeTexture:C,bindTexture:b,unbindTexture:F,compressedTexImage2D:J,compressedTexImage3D:ie,texImage2D:be,texImage3D:Ne,updateUBOMapping:Xe,uniformBlockBinding:Oe,texStorage2D:je,texStorage3D:le,texSubImage2D:Z,texSubImage3D:Ae,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:Be,viewport:we,reset:ct}}function fc(i,e,t,n){let s=ng(n);switch(t){case kc:return i*e;case Dc:return i*e;case Uc:return i*e*2;case Hl:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case Nc:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case Gl:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case So:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _r:case zo:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bc:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(i){switch(i){case kn:case Cc:return{byteLength:1,components:1};case ws:case Ic:case mn:return{byteLength:2,components:1};case Nl:case Bl:return{byteLength:2,components:4};case ui:case Ul:case vn:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ig(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,c=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return u?new OffscreenCanvas(C,b):Tr("canvas")}function y(C,b,F){let J=1,ie=He(C);if((ie.width>F||ie.height>F)&&(J=F/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(J*ie.width),Ae=Math.floor(J*ie.height);d===void 0&&(d=g(Z,Ae));let pe=b?g(Z,Ae):d;return pe.width=Z,pe.height=Ae,pe.getContext("2d").drawImage(C,0,0,Z,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Ae+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps&&C.minFilter!==Vt&&C.minFilter!==cn}function p(C){i.generateMipmap(C)}function x(C,b,F,J,ie=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=b;if(b===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8)),b===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),b===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8)),b===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),b===i.RGBA){let Ae=ie?br:at.getTransfer(J);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=Ae===ft?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,b){let F;return C?b===null||b===ui||b===Yi?F=i.DEPTH24_STENCIL8:b===vn?F=i.DEPTH32F_STENCIL8:b===ws&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ui||b===Yi?F=i.DEPTH_COMPONENT24:b===vn?F=i.DEPTH_COMPONENT32F:b===ws&&(F=i.DEPTH_COMPONENT16),F}function v(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vt&&C.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=C.target;b.removeEventListener("dispose",R),T(b),b.isVideoTexture&&c.delete(b)}function E(C){let b=C.target;b.removeEventListener("dispose",E),W(b)}function T(C){let b=n.get(C);if(b.__webglInit===void 0)return;let F=C.source,J=f.get(F);if(J){let ie=J[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&P(C),Object.keys(J).length===0&&f.delete(F)}n.remove(C)}function P(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let F=C.source,J=f.get(F);delete J[b.__cacheKey],a.memory.textures--}function W(C){let b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let ie=0;ie<b.__webglFramebuffer[J].length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[J][ie]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let F=C.textures;for(let J=0,ie=F.length;J<ie;J++){let Z=n.get(F[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(F[J])}n.remove(C)}let M=0;function S(){M=0}function O(){let C=M;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),M+=1,C}function H(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function V(C,b){let F=n.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(F,C,b);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+b)}function Q(C,b){let F=n.get(C);if(C.version>0&&F.__version!==C.version){Pe(F,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+b)}function k(C,b){let F=n.get(C);if(C.version>0&&F.__version!==C.version){Pe(F,C,b);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+b)}function $(C,b){let F=n.get(C);if(C.version>0&&F.__version!==C.version){q(F,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b)}let B={[fn]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},ae={[Vt]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[Gs]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},oe={[Wd]:i.NEVER,[Zd]:i.ALWAYS,[Xd]:i.LESS,[Oc]:i.LEQUAL,[Yd]:i.EQUAL,[$d]:i.GEQUAL,[qd]:i.GREATER,[Kd]:i.NOTEQUAL};function me(C,b){if(b.type===vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===Aa||b.magFilter===Gs||b.magFilter===di||b.minFilter===cn||b.minFilter===Aa||b.minFilter===Gs||b.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,B[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,B[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,B[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ae[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ae[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,oe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==Gs&&b.minFilter!==di||b.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function I(C,b){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R));let J=b.source,ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));let Z=H(b);if(Z!==C.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ie[Z].usedTimes++;let Ae=ie[C.__cacheKey];Ae!==void 0&&(ie[C.__cacheKey].usedTimes--,Ae.usedTimes===0&&P(b)),C.__cacheKey=Z,C.__webglTexture=ie[Z].texture}return F}function Pe(C,b,F){let J=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=i.TEXTURE_3D);let ie=I(C,b),Z=b.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+F);let Ae=n.get(Z);if(Z.version!==Ae.__version||ie===!0){t.activeTexture(i.TEXTURE0+F);let pe=at.getPrimaries(at.workingColorSpace),Me=b.colorSpace===_n?null:at.getPrimaries(b.colorSpace),je=b.colorSpace===_n||pe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let le=y(b.image,!1,s.maxTextureSize);le=dt(b,le);let be=r.convert(b.format,b.colorSpace),Ne=r.convert(b.type),Be=x(b.internalFormat,be,Ne,b.colorSpace,b.isVideoTexture);me(J,b);let we,Xe=b.mipmaps,Oe=b.isVideoTexture!==!0,ct=Ae.__version===void 0||ie===!0,D=Z.dataReady,_e=v(b,le);if(b.isDepthTexture)Be=_(b.format===qi,b.type),ct&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Be,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Be,le.width,le.height,0,be,Ne,null));else if(b.isDataTexture)if(Xe.length>0){Oe&&ct&&t.texStorage2D(i.TEXTURE_2D,_e,Be,Xe[0].width,Xe[0].height);for(let X=0,j=Xe.length;X<j;X++)we=Xe[X],Oe?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,be,Ne,we.data):t.texImage2D(i.TEXTURE_2D,X,Be,we.width,we.height,0,be,Ne,we.data);b.generateMipmaps=!1}else Oe?(ct&&t.texStorage2D(i.TEXTURE_2D,_e,Be,le.width,le.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,be,Ne,le.data)):t.texImage2D(i.TEXTURE_2D,0,Be,le.width,le.height,0,be,Ne,le.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Oe&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Be,Xe[0].width,Xe[0].height,le.depth);for(let X=0,j=Xe.length;X<j;X++)if(we=Xe[X],b.format!==dn)if(be!==null)if(Oe){if(D)if(b.layerUpdates.size>0){let ye=fc(we.width,we.height,b.format,b.type);for(let ve of b.layerUpdates){let Ze=we.data.subarray(ve*ye/we.data.BYTES_PER_ELEMENT,(ve+1)*ye/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ve,we.width,we.height,1,be,Ze,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,le.depth,be,we.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Be,we.width,we.height,le.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,le.depth,be,Ne,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Be,we.width,we.height,le.depth,0,be,Ne,we.data)}else{Oe&&ct&&t.texStorage2D(i.TEXTURE_2D,_e,Be,Xe[0].width,Xe[0].height);for(let X=0,j=Xe.length;X<j;X++)we=Xe[X],b.format!==dn?be!==null?Oe?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,be,we.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Be,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,be,Ne,we.data):t.texImage2D(i.TEXTURE_2D,X,Be,we.width,we.height,0,be,Ne,we.data)}else if(b.isDataArrayTexture)if(Oe){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Be,le.width,le.height,le.depth),D)if(b.layerUpdates.size>0){let X=fc(le.width,le.height,b.format,b.type);for(let j of b.layerUpdates){let ye=le.data.subarray(j*X/le.data.BYTES_PER_ELEMENT,(j+1)*X/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,le.width,le.height,1,be,Ne,ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Ne,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,le.width,le.height,le.depth,0,be,Ne,le.data);else if(b.isData3DTexture)Oe?(ct&&t.texStorage3D(i.TEXTURE_3D,_e,Be,le.width,le.height,le.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Ne,le.data)):t.texImage3D(i.TEXTURE_3D,0,Be,le.width,le.height,le.depth,0,be,Ne,le.data);else if(b.isFramebufferTexture){if(ct)if(Oe)t.texStorage2D(i.TEXTURE_2D,_e,Be,le.width,le.height);else{let X=le.width,j=le.height;for(let ye=0;ye<_e;ye++)t.texImage2D(i.TEXTURE_2D,ye,Be,X,j,0,be,Ne,null),X>>=1,j>>=1}}else if(Xe.length>0){if(Oe&&ct){let X=He(Xe[0]);t.texStorage2D(i.TEXTURE_2D,_e,Be,X.width,X.height)}for(let X=0,j=Xe.length;X<j;X++)we=Xe[X],Oe?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,be,Ne,we):t.texImage2D(i.TEXTURE_2D,X,Be,be,Ne,we);b.generateMipmaps=!1}else if(Oe){if(ct){let X=He(le);t.texStorage2D(i.TEXTURE_2D,_e,Be,X.width,X.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ne,le)}else t.texImage2D(i.TEXTURE_2D,0,Be,be,Ne,le);m(b)&&p(J),Ae.__version=Z.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function q(C,b,F){if(b.image.length!==6)return;let J=I(C,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);let Z=n.get(ie);if(ie.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+F);let Ae=at.getPrimaries(at.workingColorSpace),pe=b.colorSpace===_n?null:at.getPrimaries(b.colorSpace),Me=b.colorSpace===_n||Ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let je=b.isCompressedTexture||b.image[0].isCompressedTexture,le=b.image[0]&&b.image[0].isDataTexture,be=[];for(let j=0;j<6;j++)!je&&!le?be[j]=y(b.image[j],!0,s.maxCubemapSize):be[j]=le?b.image[j].image:b.image[j],be[j]=dt(b,be[j]);let Ne=be[0],Be=r.convert(b.format,b.colorSpace),we=r.convert(b.type),Xe=x(b.internalFormat,Be,we,b.colorSpace),Oe=b.isVideoTexture!==!0,ct=Z.__version===void 0||J===!0,D=ie.dataReady,_e=v(b,Ne);me(i.TEXTURE_CUBE_MAP,b);let X;if(je){Oe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Xe,Ne.width,Ne.height);for(let j=0;j<6;j++){X=be[j].mipmaps;for(let ye=0;ye<X.length;ye++){let ve=X[ye];b.format!==dn?Be!==null?Oe?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ve.width,ve.height,Be,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Xe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,0,0,ve.width,ve.height,Be,we,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye,Xe,ve.width,ve.height,0,Be,we,ve.data)}}}else{if(X=b.mipmaps,Oe&&ct){X.length>0&&_e++;let j=He(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(le){Oe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,be[j].width,be[j].height,Be,we,be[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,be[j].width,be[j].height,0,Be,we,be[j].data);for(let ye=0;ye<X.length;ye++){let Ze=X[ye].image[j].image;Oe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,Ze.width,Ze.height,Be,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Xe,Ze.width,Ze.height,0,Be,we,Ze.data)}}else{Oe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Be,we,be[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Be,we,be[j]);for(let ye=0;ye<X.length;ye++){let ve=X[ye];Oe?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,0,0,Be,we,ve.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ye+1,Xe,Be,we,ve.image[j])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Z.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function te(C,b,F,J,ie,Z){let Ae=r.convert(F.format,F.colorSpace),pe=r.convert(F.type),Me=x(F.internalFormat,Ae,pe,F.colorSpace);if(!n.get(b).__hasExternalTextures){let le=Math.max(1,b.width>>Z),be=Math.max(1,b.height>>Z);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,Me,le,be,b.depth,0,Ae,pe,null):t.texImage2D(ie,Z,Me,le,be,0,Ae,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Qe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ie,n.get(F).__webglTexture,0,We(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ie,n.get(F).__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,b,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let J=b.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Z=_(b.stencilBuffer,ie),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=We(b);Qe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Z,b.width,b.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,C)}else{let J=b.textures;for(let ie=0;ie<J.length;ie++){let Z=J[ie],Ae=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Me=x(Z.internalFormat,Ae,pe,Z.colorSpace),je=We(b);F&&Qe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Me,b.width,b.height):Qe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);let J=n.get(b.depthTexture).__webglTexture,ie=We(b);if(b.depthTexture.format===Fi)Qe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(b.depthTexture.format===qi)Qe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(C){let b=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=J}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ge(b.__webglFramebuffer,C)}else if(F){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=i.createRenderbuffer(),ue(b.__webglDepthbuffer[J],C,!1);else{let ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ue(b.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(C,b,F){let J=n.get(C);b!==void 0&&te(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&De(C)}function ne(C){let b=C.texture,F=n.get(C),J=n.get(b);C.addEventListener("dispose",E);let ie=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ae=ie.length>1;if(Ae||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=b.version,a.memory.textures++),Z){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let Me=0;Me<b.mipmaps.length;Me++)F.__webglFramebuffer[pe][Me]=i.createFramebuffer()}else F.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)F.__webglFramebuffer[pe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let pe=0,Me=ie.length;pe<Me;pe++){let je=n.get(ie[pe]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Qe(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let Me=ie[pe];F.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[pe]);let je=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),be=x(Me.internalFormat,je,le,Me.colorSpace,C.isXRRenderTarget===!0),Ne=We(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,F.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(F.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),me(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)te(F.__webglFramebuffer[pe][Me],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else te(F.__webglFramebuffer[pe],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let pe=0,Me=ie.length;pe<Me;pe++){let je=ie[pe],le=n.get(je);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),me(i.TEXTURE_2D,je),te(F.__webglFramebuffer,C,je,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(je)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,J.__webglTexture),me(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)te(F.__webglFramebuffer[Me],C,b,i.COLOR_ATTACHMENT0,pe,Me);else te(F.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,pe,0);m(b)&&p(pe),t.unbindTexture()}C.depthBuffer&&De(C)}function ze(C){let b=C.textures;for(let F=0,J=b.length;F<J;F++){let ie=b[F];if(m(ie)){let Z=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ae=n.get(ie).__webglTexture;t.bindTexture(Z,Ae),p(Z),t.unbindTexture()}}}let Ve=[],L=[];function Et(C){if(C.samples>0){if(Qe(C)===!1){let b=C.textures,F=C.width,J=C.height,ie=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(C),pe=b.length>1;if(pe)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let je=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,ie,i.NEAREST),h===!0&&(Ve.length=0,L.length=0,Ve.push(i.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ve.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let je=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function We(C){return Math.min(s.maxSamples,C.samples)}function Qe(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ue(C){let b=a.render.frame;c.get(C)!==b&&(c.set(C,b),C.update())}function dt(C,b){let F=C.colorSpace,J=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Zn&&F!==_n&&(at.getTransfer(F)===ft?(J!==dn||ie!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),b}function He(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=S,this.setTexture2D=V,this.setTexture2DArray=Q,this.setTexture3D=k,this.setTextureCube=$,this.rebindTextures=K,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Qe}function sg(i,e){function t(n,s=_n){let r,a=at.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===kc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===dn)return i.RGBA;if(n===Dc)return i.LUMINANCE;if(n===Uc)return i.LUMINANCE_ALPHA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===mr||n===gr||n===yr||n===xr)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===bo||n===wo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===To)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Co||n===Io||n===Po||n===ko||n===Lo||n===Do||n===Uo||n===No||n===Bo||n===Ho||n===Oo||n===Fo||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ko)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_r||n===zo||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_r)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Wo||n===Xo||n===Yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_r)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ol=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ce=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=c.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:ag,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ee(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,d=null,f=null,u=null,g=null,y=new ll,m=t.getContextAttributes(),p=null,x=null,_=[],v=[],R=new de,E=null,T=new kt;T.layers.enable(1),T.viewport=new lt;let P=new kt;P.layers.enable(2),P.viewport=new lt;let W=[T,P],M=new ol;M.layers.enable(1),M.layers.enable(2);let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=_[q];return te===void 0&&(te=new vs,_[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=_[q];return te===void 0&&(te=new vs,_[q]=te),te.getGripSpace()},this.getHand=function(q){let te=_[q];return te===void 0&&(te=new vs,_[q]=te),te.getHandSpace()};function H(q){let te=v.indexOf(q.inputSource);if(te===-1)return;let ue=_[te];ue!==void 0&&(ue.update(q.inputSource,q.frame,l||a),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<_.length;q++){let te=v[q];te!==null&&(v[q]=null,_[q].disconnect(te))}S=null,O=null,y.reset(),e.setRenderTarget(p),u=null,f=null,d=null,s=null,x=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Bt(u.framebufferWidth,u.framebufferHeight,{format:dn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,ue=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?qi:Fi,ue=m.stencil?Yi:ui);let De={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Bt(f.textureWidth,f.textureHeight,{format:dn,type:kn,depthTexture:new Ur(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Q(q){for(let te=0;te<q.removed.length;te++){let ue=q.removed[te],ge=v.indexOf(ue);ge>=0&&(v[ge]=null,_[ge].disconnect(ue))}for(let te=0;te<q.added.length;te++){let ue=q.added[te],ge=v.indexOf(ue);if(ge===-1){for(let K=0;K<_.length;K++)if(K>=v.length){v.push(ue),ge=K;break}else if(v[K]===null){v[K]=ue,ge=K;break}if(ge===-1)break}let De=_[ge];De&&De.connect(ue)}}let k=new A,$=new A;function B(q,te,ue){k.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(ue.matrixWorld);let ge=k.distanceTo($),De=te.projectionMatrix.elements,K=ue.projectionMatrix.elements,ne=De[14]/(De[10]-1),ze=De[14]/(De[10]+1),Ve=(De[9]+1)/De[5],L=(De[9]-1)/De[5],Et=(De[8]-1)/De[0],We=(K[8]+1)/K[0],Qe=ne*Et,Ue=ne*We,dt=ge/(-Et+We),He=dt*-Et;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(He),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let C=ne+dt,b=ze+dt,F=Qe-He,J=Ue+(ge-He),ie=Ve*ze/b*C,Z=L*ze/b*C;q.projectionMatrix.makePerspective(F,J,ie,Z,C,b),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ae(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let te=q.near,ue=q.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(ue=y.depthFar)),M.near=P.near=T.near=te,M.far=P.far=T.far=ue,(S!==M.near||O!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,O=M.far);let ge=q.parent,De=M.cameras;ae(M,ge);for(let K=0;K<De.length;K++)ae(De[K],ge);De.length===2?B(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),oe(q,M,ge)};function oe(q,te,ue){ue===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ss*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return h},this.setFoveation=function(q){h=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let me=null;function I(q,te){if(c=te.getViewerPose(l||a),g=te,c!==null){let ue=c.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let ge=!1;ue.length!==M.cameras.length&&(M.cameras.length=0,ge=!0);for(let K=0;K<ue.length;K++){let ne=ue[K],ze=null;if(u!==null)ze=u.getViewport(ne);else{let L=d.getViewSubImage(f,ne);ze=L.viewport,K===0&&(e.setRenderTargetTextures(x,L.colorTexture,f.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(x))}let Ve=W[K];Ve===void 0&&(Ve=new kt,Ve.layers.enable(K),Ve.viewport=new lt,W[K]=Ve),Ve.matrix.fromArray(ne.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(ne.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ze.x,ze.y,ze.width,ze.height),K===0&&(M.matrix.copy(Ve.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ge===!0&&M.cameras.push(Ve)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){let K=d.getDepthInformation(ue[0]);K&&K.isValid&&K.texture&&y.init(e,K,s.renderState)}}for(let ue=0;ue<_.length;ue++){let ge=v[ue],De=_[ue];ge!==null&&De!==void 0&&De.update(ge,te,l||a)}me&&me(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Pe=new Vc;Pe.setAnimationLoop(I),this.setAnimationLoop=function(q){me=q},this.dispose=function(){}}},ri=new Ht,lg=new Ye;function hg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Lt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Lt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,ri.copy(v),ri.x*=-1,ri.y*=-1,ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(ri)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Lt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(x,_){let v=_.program;n.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(x,R);let E=e.render.frame;r[x.id]!==E&&(f(x),r[x.id]=E)}function c(x){let _=d();x.__bindingPointIndex=_;let v=i.createBuffer(),R=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],v=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let W=0,M=P.length;W<M;W++){let S=P[W];if(u(S,E,W,R)===!0){let O=S.__offset,H=Array.isArray(S.value)?S.value:[S.value],V=0;for(let Q=0;Q<H.length;Q++){let k=H[Q],$=y(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,O+V,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,V),V+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,_,v,R){let E=x.value,T=_+"_"+v;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{let P=R[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(x){let _=x.uniforms,v=0,R=16;for(let T=0,P=_.length;T<P;T++){let W=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,S=W.length;M<S;M++){let O=W[M],H=Array.isArray(O.value)?O.value:[O.value];for(let V=0,Q=H.length;V<Q;V++){let k=H[V],$=y(k),B=v%R,ae=B%$.boundary,oe=B+ae;v+=ae,oe!==0&&R-oe<$.storage&&(v+=R-oe),O.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=$.storage}}}let E=v%R;return E>0&&(v+=R-E),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:h,update:l,dispose:p}}var Nr=class{constructor(e={}){let{canvas:t=fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let u=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Yn,this.toneMappingExposure=1;let _=this,v=!1,R=0,E=0,T=null,P=-1,W=null,M=new lt,S=new lt,O=null,H=new Ie(0),V=0,Q=t.width,k=t.height,$=1,B=null,ae=null,oe=new lt(0,0,Q,k),me=new lt(0,0,Q,k),I=!1,Pe=new Ts,q=!1,te=!1,ue=new Ye,ge=new Ye,De=new A,K=new lt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Ve(){return T===null?$:1}let L=n;function Et(w,U){return t.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${kl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),L===null){let U="webgl2";if(L=Et(U,w),L===null)throw Et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let We,Qe,Ue,dt,He,C,b,F,J,ie,Z,Ae,pe,Me,je,le,be,Ne,Be,we,Xe,Oe,ct,D;function _e(){We=new Tm(L),We.init(),Oe=new sg(L,We),Qe=new vm(L,We,e,Oe),Ue=new tg(L),Qe.reverseDepthBuffer&&Ue.buffers.depth.setReversed(!0),dt=new Cm(L),He=new z0,C=new ig(L,We,Ue,He,Qe,Oe,dt),b=new bm(_),F=new Em(_),J=new Uu(L),ct=new xm(L,J),ie=new Am(L,J,dt,ct),Z=new Pm(L,ie,J,dt),Be=new Im(L,Qe,C),le=new Mm(He),Ae=new G0(_,b,F,We,Qe,ct,le),pe=new hg(_,He),Me=new W0,je=new Z0(We),Ne=new ym(_,b,F,Ue,Z,f,h),be=new j0(_,Z,Qe),D=new cg(L,dt,Qe,Ue),we=new _m(L,We,dt),Xe=new Rm(L,We,dt),dt.programs=Ae.programs,_.capabilities=Qe,_.extensions=We,_.properties=He,_.renderLists=Me,_.shadowMap=be,_.state=Ue,_.info=dt}_e();let X=new hl(_,L);this.xr=X,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=We.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=We.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(Q,k,!1))},this.getSize=function(w){return w.set(Q,k)},this.setSize=function(w,U,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,k=U,t.width=Math.floor(w*$),t.height=Math.floor(U*$),G===!0&&(t.style.width=w+"px",t.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Q*$,k*$).floor()},this.setDrawingBufferSize=function(w,U,G){Q=w,k=U,$=G,t.width=Math.floor(w*G),t.height=Math.floor(U*G),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(M)},this.getViewport=function(w){return w.copy(oe)},this.setViewport=function(w,U,G,z){w.isVector4?oe.set(w.x,w.y,w.z,w.w):oe.set(w,U,G,z),Ue.viewport(M.copy(oe).multiplyScalar($).round())},this.getScissor=function(w){return w.copy(me)},this.setScissor=function(w,U,G,z){w.isVector4?me.set(w.x,w.y,w.z,w.w):me.set(w,U,G,z),Ue.scissor(S.copy(me).multiplyScalar($).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(w){Ue.setScissorTest(I=w)},this.setOpaqueSort=function(w){B=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(w=!0,U=!0,G=!0){let z=0;if(w){let N=!1;if(T!==null){let he=T.texture.format;N=he===Gl||he===Fl||he===Ol}if(N){let he=T.texture.type,xe=he===kn||he===ui||he===ws||he===Yi||he===Nl||he===Bl,Se=Ne.getClearColor(),Ee=Ne.getClearAlpha(),ke=Se.r,Le=Se.g,Re=Se.b;xe?(u[0]=ke,u[1]=Le,u[2]=Re,u[3]=Ee,L.clearBufferuiv(L.COLOR,0,u)):(g[0]=ke,g[1]=Le,g[2]=Re,g[3]=Ee,L.clearBufferiv(L.COLOR,0,g))}else z|=L.COLOR_BUFFER_BIT}U&&(z|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),je.dispose(),He.dispose(),b.dispose(),F.dispose(),Z.dispose(),ct.dispose(),D.dispose(),Ae.dispose(),X.dispose(),X.removeEventListener("sessionstart",ch),X.removeEventListener("sessionend",dh),jn.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let w=dt.autoReset,U=be.enabled,G=be.autoUpdate,z=be.needsUpdate,N=be.type;_e(),dt.autoReset=w,be.enabled=U,be.autoUpdate=G,be.needsUpdate=z,be.type=N}function ve(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let U=w.target;U.removeEventListener("dispose",Ze),_t(U)}function _t(w){Ft(w),He.remove(w)}function Ft(w){let U=He.get(w).programs;U!==void 0&&(U.forEach(function(G){Ae.releaseProgram(G)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,G,z,N,he){U===null&&(U=ne);let xe=N.isMesh&&N.matrixWorld.determinant()<0,Se=ld(w,U,G,z,N);Ue.setMaterial(z,xe);let Ee=G.index,ke=1;if(z.wireframe===!0){if(Ee=ie.getWireframeAttribute(G),Ee===void 0)return;ke=2}let Le=G.drawRange,Re=G.attributes.position,ot=Le.start*ke,ut=(Le.start+Le.count)*ke;he!==null&&(ot=Math.max(ot,he.start*ke),ut=Math.min(ut,(he.start+he.count)*ke)),Ee!==null?(ot=Math.max(ot,0),ut=Math.min(ut,Ee.count)):Re!=null&&(ot=Math.max(ot,0),ut=Math.min(ut,Re.count));let yt=ut-ot;if(yt<0||yt===1/0)return;ct.setup(N,z,Se,G,Ee);let qt,st=we;if(Ee!==null&&(qt=J.get(Ee),st=Xe,st.setIndex(qt)),N.isMesh)z.wireframe===!0?(Ue.setLineWidth(z.wireframeLinewidth*Ve()),st.setMode(L.LINES)):st.setMode(L.TRIANGLES);else if(N.isLine){let Ce=z.linewidth;Ce===void 0&&(Ce=1),Ue.setLineWidth(Ce*Ve()),N.isLineSegments?st.setMode(L.LINES):N.isLineLoop?st.setMode(L.LINE_LOOP):st.setMode(L.LINE_STRIP)}else N.isPoints?st.setMode(L.POINTS):N.isSprite&&st.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)st.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))st.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ce=N._multiDrawStarts,Ct=N._multiDrawCounts,rt=N._multiDrawCount,an=Ee?J.get(Ee).bytesPerElement:1,Mi=He.get(z).currentProgram.getUniforms();for(let Kt=0;Kt<rt;Kt++)Mi.setValue(L,"_gl_DrawID",Kt),st.render(Ce[Kt]/an,Ct[Kt])}else if(N.isInstancedMesh)st.renderInstances(ot,yt,N.count);else if(G.isInstancedBufferGeometry){let Ce=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ct=Math.min(G.instanceCount,Ce);st.renderInstances(ot,yt,Ct)}else st.render(ot,yt)};function tt(w,U,G){w.transparent===!0&&w.side===ht&&w.forceSinglePass===!1?(w.side=Lt,w.needsUpdate=!0,Fs(w,U,G),w.side=qn,w.needsUpdate=!0,Fs(w,U,G),w.side=ht):Fs(w,U,G)}this.compile=function(w,U,G=null){G===null&&(G=w),m=je.get(G),m.init(U),x.push(m),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==G&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let z=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let he=N.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let Se=he[xe];tt(Se,G,N),z.add(Se)}else tt(he,G,N),z.add(he)}),x.pop(),m=null,z},this.compileAsync=function(w,U,G=null){let z=this.compile(w,U,G);return new Promise(N=>{function he(){if(z.forEach(function(xe){He.get(xe).currentProgram.isReady()&&z.delete(xe)}),z.size===0){N(w);return}setTimeout(he,10)}We.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Gt=null;function wn(w){Gt&&Gt(w)}function ch(){jn.stop()}function dh(){jn.start()}let jn=new Vc;jn.setAnimationLoop(wn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){Gt=w,X.setAnimationLoop(w),w===null?jn.stop():jn.start()},X.addEventListener("sessionstart",ch),X.addEventListener("sessionend",dh),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,U,T),m=je.get(w,x.length),m.init(U),x.push(m),ge.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Pe.setFromProjectionMatrix(ge),te=this.localClippingEnabled,q=le.init(this.clippingPlanes,te),y=Me.get(w,p.length),y.init(),p.push(y),X.enabled===!0&&X.isPresenting===!0){let he=_.xr.getDepthSensingMesh();he!==null&&wa(he,U,-1/0,_.sortObjects)}wa(w,U,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(B,ae),ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ze&&Ne.addToRenderList(y,w),this.info.render.frame++,q===!0&&le.beginShadows();let G=m.state.shadowsArray;be.render(G,w,U),q===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=y.opaque,N=y.transmissive;if(m.setupLights(),U.isArrayCamera){let he=U.cameras;if(N.length>0)for(let xe=0,Se=he.length;xe<Se;xe++){let Ee=he[xe];fh(z,N,w,Ee)}ze&&Ne.render(w);for(let xe=0,Se=he.length;xe<Se;xe++){let Ee=he[xe];uh(y,w,Ee,Ee.viewport)}}else N.length>0&&fh(z,N,w,U),ze&&Ne.render(w),uh(y,w,U);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,U),ct.resetDefaultState(),P=-1,W=null,x.pop(),x.length>0?(m=x[x.length-1],q===!0&&le.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function wa(w,U,G,z){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Pe.intersectsSprite(w)){z&&K.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ge);let xe=Z.update(w),Se=w.material;Se.visible&&y.push(w,xe,Se,G,K.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Pe.intersectsObject(w))){let xe=Z.update(w),Se=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),K.copy(w.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),K.copy(xe.boundingSphere.center)),K.applyMatrix4(w.matrixWorld).applyMatrix4(ge)),Array.isArray(Se)){let Ee=xe.groups;for(let ke=0,Le=Ee.length;ke<Le;ke++){let Re=Ee[ke],ot=Se[Re.materialIndex];ot&&ot.visible&&y.push(w,xe,ot,G,K.z,Re)}}else Se.visible&&y.push(w,xe,Se,G,K.z,null)}}let he=w.children;for(let xe=0,Se=he.length;xe<Se;xe++)wa(he[xe],U,G,z)}function uh(w,U,G,z){let N=w.opaque,he=w.transmissive,xe=w.transparent;m.setupLightsView(G),q===!0&&le.setGlobalState(_.clippingPlanes,G),z&&Ue.viewport(M.copy(z)),N.length>0&&Os(N,U,G),he.length>0&&Os(he,U,G),xe.length>0&&Os(xe,U,G),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function fh(w,U,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Bt(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?mn:kn,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=m.state.transmissionRenderTarget[z.id],xe=z.viewport||M;he.setSize(xe.z,xe.w);let Se=_.getRenderTarget();_.setRenderTarget(he),_.getClearColor(H),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),ze&&Ne.render(G);let Ee=_.toneMapping;_.toneMapping=Yn;let ke=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),q===!0&&le.setGlobalState(_.clippingPlanes,z),Os(w,G,z),C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he),We.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Re=0,ot=U.length;Re<ot;Re++){let ut=U[Re],yt=ut.object,qt=ut.geometry,st=ut.material,Ce=ut.group;if(st.side===ht&&yt.layers.test(z.layers)){let Ct=st.side;st.side=Lt,st.needsUpdate=!0,ph(yt,G,z,qt,st,Ce),st.side=Ct,st.needsUpdate=!0,Le=!0}}Le===!0&&(C.updateMultisampleRenderTarget(he),C.updateRenderTargetMipmap(he))}_.setRenderTarget(Se),_.setClearColor(H,V),ke!==void 0&&(z.viewport=ke),_.toneMapping=Ee}function Os(w,U,G){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,he=w.length;N<he;N++){let xe=w[N],Se=xe.object,Ee=xe.geometry,ke=z===null?xe.material:z,Le=xe.group;Se.layers.test(G.layers)&&ph(Se,U,G,Ee,ke,Le)}}function ph(w,U,G,z,N,he){w.onBeforeRender(_,U,G,z,N,he),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,U,G,z,w,he),N.transparent===!0&&N.side===ht&&N.forceSinglePass===!1?(N.side=Lt,N.needsUpdate=!0,_.renderBufferDirect(G,U,z,N,w,he),N.side=qn,N.needsUpdate=!0,_.renderBufferDirect(G,U,z,N,w,he),N.side=ht):_.renderBufferDirect(G,U,z,N,w,he),w.onAfterRender(_,U,G,z,N,he)}function Fs(w,U,G){U.isScene!==!0&&(U=ne);let z=He.get(w),N=m.state.lights,he=m.state.shadowsArray,xe=N.state.version,Se=Ae.getParameters(w,N.state,he,U,G),Ee=Ae.getProgramCacheKey(Se),ke=z.programs;z.environment=w.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(w.isMeshStandardMaterial?F:b).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",Ze),ke=new Map,z.programs=ke);let Le=ke.get(Ee);if(Le!==void 0){if(z.currentProgram===Le&&z.lightsStateVersion===xe)return gh(w,Se),Le}else Se.uniforms=Ae.getUniforms(w),w.onBeforeCompile(Se,_),Le=Ae.acquireProgram(Se,Ee),ke.set(Ee,Le),z.uniforms=Se.uniforms;let Re=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=le.uniform),gh(w,Se),z.needsLights=cd(w),z.lightsStateVersion=xe,z.needsLights&&(Re.ambientLightColor.value=N.state.ambient,Re.lightProbe.value=N.state.probe,Re.directionalLights.value=N.state.directional,Re.directionalLightShadows.value=N.state.directionalShadow,Re.spotLights.value=N.state.spot,Re.spotLightShadows.value=N.state.spotShadow,Re.rectAreaLights.value=N.state.rectArea,Re.ltc_1.value=N.state.rectAreaLTC1,Re.ltc_2.value=N.state.rectAreaLTC2,Re.pointLights.value=N.state.point,Re.pointLightShadows.value=N.state.pointShadow,Re.hemisphereLights.value=N.state.hemi,Re.directionalShadowMap.value=N.state.directionalShadowMap,Re.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Re.spotShadowMap.value=N.state.spotShadowMap,Re.spotLightMatrix.value=N.state.spotLightMatrix,Re.spotLightMap.value=N.state.spotLightMap,Re.pointShadowMap.value=N.state.pointShadowMap,Re.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Le,z.uniformsList=null,Le}function mh(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=zi.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function gh(w,U){let G=He.get(w);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function ld(w,U,G,z,N){U.isScene!==!0&&(U=ne),C.resetTextureUnits();let he=U.fog,xe=z.isMeshStandardMaterial?U.environment:null,Se=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Zn,Ee=(z.isMeshStandardMaterial?F:b).get(z.envMap||xe),ke=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Le=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Re=!!G.morphAttributes.position,ot=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,yt=Yn;z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(yt=_.toneMapping);let qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,st=qt!==void 0?qt.length:0,Ce=He.get(z),Ct=m.state.lights;if(q===!0&&(te===!0||w!==W)){let jt=w===W&&z.id===P;le.setState(z,w,jt)}let rt=!1;z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Ct.state.version||Ce.outputColorSpace!==Se||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Ee||z.fog===!0&&Ce.fog!==he||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==le.numPlanes||Ce.numIntersection!==le.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==Le||Ce.morphTargets!==Re||Ce.morphNormals!==ot||Ce.morphColors!==ut||Ce.toneMapping!==yt||Ce.morphTargetsCount!==st)&&(rt=!0):(rt=!0,Ce.__version=z.version);let an=Ce.currentProgram;rt===!0&&(an=Fs(z,U,N));let Mi=!1,Kt=!1,Sa=!1,xt=an.getUniforms(),On=Ce.uniforms;if(Ue.useProgram(an.program)&&(Mi=!0,Kt=!0,Sa=!0),z.id!==P&&(P=z.id,Kt=!0),Mi||W!==w){Qe.reverseDepthBuffer?(ue.copy(w.projectionMatrix),mu(ue),gu(ue),xt.setValue(L,"projectionMatrix",ue)):xt.setValue(L,"projectionMatrix",w.projectionMatrix),xt.setValue(L,"viewMatrix",w.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(L,De.setFromMatrixPosition(w.matrixWorld)),Qe.logarithmicDepthBuffer&&xt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&xt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Kt=!0,Sa=!0)}if(N.isSkinnedMesh){xt.setOptional(L,N,"bindMatrix"),xt.setOptional(L,N,"bindMatrixInverse");let jt=N.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),xt.setValue(L,"boneTexture",jt.boneTexture,C))}N.isBatchedMesh&&(xt.setOptional(L,N,"batchingTexture"),xt.setValue(L,"batchingTexture",N._matricesTexture,C),xt.setOptional(L,N,"batchingIdTexture"),xt.setValue(L,"batchingIdTexture",N._indirectTexture,C),xt.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&xt.setValue(L,"batchingColorTexture",N._colorsTexture,C));let Ea=G.morphAttributes;if((Ea.position!==void 0||Ea.normal!==void 0||Ea.color!==void 0)&&Be.update(N,G,an),(Kt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,xt.setValue(L,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(On.envMap.value=Ee,On.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(On.envMapIntensity.value=U.environmentIntensity),Kt&&(xt.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ce.needsLights&&hd(On,Sa),he&&z.fog===!0&&pe.refreshFogUniforms(On,he),pe.refreshMaterialUniforms(On,z,$,k,m.state.transmissionRenderTarget[w.id]),zi.upload(L,mh(Ce),On,C)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(zi.upload(L,mh(Ce),On,C),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&xt.setValue(L,"center",N.center),xt.setValue(L,"modelViewMatrix",N.modelViewMatrix),xt.setValue(L,"normalMatrix",N.normalMatrix),xt.setValue(L,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jt=z.uniformsGroups;for(let Ta=0,dd=jt.length;Ta<dd;Ta++){let yh=jt[Ta];D.update(yh,an),D.bind(yh,an)}}return an}function hd(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function cd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,U,G){He.get(w.texture).__webglTexture=U,He.get(w.depthTexture).__webglTexture=G;let z=He.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=G===void 0,z.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let G=He.get(w);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,G=0){T=w,R=U,E=G;let z=!0,N=null,he=!1,xe=!1;if(w){let Ee=He.get(w);if(Ee.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(L.FRAMEBUFFER,null),z=!1;else if(Ee.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Ee.__hasExternalTextures)C.rebindTextures(w,He.get(w.texture).__webglTexture,He.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Re=w.depthTexture;if(Ee.__boundDepthTexture!==Re){if(Re!==null&&He.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);let Le=He.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?N=Le[U][G]:N=Le[U],he=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?N=He.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?N=Le[G]:N=Le,M.copy(w.viewport),S.copy(w.scissor),O=w.scissorTest}else M.copy(oe).multiplyScalar($).floor(),S.copy(me).multiplyScalar($).floor(),O=I;if(Ue.bindFramebuffer(L.FRAMEBUFFER,N)&&z&&Ue.drawBuffers(w,N),Ue.viewport(M),Ue.scissor(S),Ue.setScissorTest(O),he){let Ee=He.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,G)}else if(xe){let Ee=He.get(w.texture),ke=U||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,G||0,ke)}P=-1},this.readRenderTargetPixels=function(w,U,G,z,N,he,xe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){Ue.bindFramebuffer(L.FRAMEBUFFER,Se);try{let Ee=w.texture,ke=Ee.format,Le=Ee.type;if(!Qe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-z&&G>=0&&G<=w.height-N&&L.readPixels(U,G,z,N,Oe.convert(ke),Oe.convert(Le),he)}finally{let Ee=T!==null?He.get(T).__webglFramebuffer:null;Ue.bindFramebuffer(L.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(w,U,G,z,N,he,xe){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=He.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){let Ee=w.texture,ke=Ee.format,Le=Ee.type;if(!Qe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-z&&G>=0&&G<=w.height-N){Ue.bindFramebuffer(L.FRAMEBUFFER,Se);let Re=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(U,G,z,N,Oe.convert(ke),Oe.convert(Le),0);let ot=T!==null?He.get(T).__webglFramebuffer:null;Ue.bindFramebuffer(L.FRAMEBUFFER,ot);let ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await pu(L,ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Re),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.deleteBuffer(Re),L.deleteSync(ut),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,G=0){w.isTexture!==!0&&(vr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-G),N=Math.floor(w.image.width*z),he=Math.floor(w.image.height*z),xe=U!==null?U.x:0,Se=U!==null?U.y:0;C.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,xe,Se,N,he),Ue.unbindTexture()},this.copyTextureToTexture=function(w,U,G=null,z=null,N=0){w.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,G=null);let he,xe,Se,Ee,ke,Le;G!==null?(he=G.max.x-G.min.x,xe=G.max.y-G.min.y,Se=G.min.x,Ee=G.min.y):(he=w.image.width,xe=w.image.height,Se=0,Ee=0),z!==null?(ke=z.x,Le=z.y):(ke=0,Le=0);let Re=Oe.convert(U.format),ot=Oe.convert(U.type);C.setTexture2D(U,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let ut=L.getParameter(L.UNPACK_ROW_LENGTH),yt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qt=L.getParameter(L.UNPACK_SKIP_PIXELS),st=L.getParameter(L.UNPACK_SKIP_ROWS),Ce=L.getParameter(L.UNPACK_SKIP_IMAGES),Ct=w.isCompressedTexture?w.mipmaps[N]:w.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Se),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ee),w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,N,ke,Le,he,xe,Re,ot,Ct.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,N,ke,Le,Ct.width,Ct.height,Re,Ct.data):L.texSubImage2D(L.TEXTURE_2D,N,ke,Le,he,xe,Re,ot,Ct),L.pixelStorei(L.UNPACK_ROW_LENGTH,ut),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qt),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ce),N===0&&U.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),Ue.unbindTexture()},this.copyTextureToTexture3D=function(w,U,G=null,z=null,N=0){w.isTexture!==!0&&(vr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,z=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0);let he,xe,Se,Ee,ke,Le,Re,ot,ut,yt=w.isCompressedTexture?w.mipmaps[N]:w.image;G!==null?(he=G.max.x-G.min.x,xe=G.max.y-G.min.y,Se=G.max.z-G.min.z,Ee=G.min.x,ke=G.min.y,Le=G.min.z):(he=yt.width,xe=yt.height,Se=yt.depth,Ee=0,ke=0,Le=0),z!==null?(Re=z.x,ot=z.y,ut=z.z):(Re=0,ot=0,ut=0);let qt=Oe.convert(U.format),st=Oe.convert(U.type),Ce;if(U.isData3DTexture)C.setTexture3D(U,0),Ce=L.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)C.setTexture2DArray(U,0),Ce=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Ct=L.getParameter(L.UNPACK_ROW_LENGTH),rt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),an=L.getParameter(L.UNPACK_SKIP_PIXELS),Mi=L.getParameter(L.UNPACK_SKIP_ROWS),Kt=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,yt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ee),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Le),w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ce,N,Re,ot,ut,he,xe,Se,qt,st,yt.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(Ce,N,Re,ot,ut,he,xe,Se,qt,yt.data):L.texSubImage3D(Ce,N,Re,ot,ut,he,xe,Se,qt,st,yt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,an),L.pixelStorei(L.UNPACK_SKIP_ROWS,Mi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt),N===0&&U.generateMipmaps&&L.generateMipmap(Ce),Ue.unbindTexture()},this.initRenderTarget=function(w){He.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){R=0,E=0,T=null,Ue.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===zl?"display-p3":"srgb",t.unpackColorSpace=at.workingColorSpace===ia?"display-p3":"srgb"}},Br=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hr=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ht,this.environmentIntensity=1,this.environmentRotation=new Ht,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var cl=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,h,l=Vt,c=Vt,d,f){super(null,a,o,h,l,c,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new Ye,pc=new Ye,lr=[],mc=new Ln,dg=new Ye,fs=new ee,ps=new Dn,$n=class extends ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),mc.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(mc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),ps.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ni),pc.multiplyMatrices(n,Ni),fs.matrixWorld=pc,fs.raycast(e,lr);for(let a=0,o=lr.length;a<o;a++){let h=lr[a];h.instanceId=r,h.object=this,t.push(h)}lr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cl(new Float32Array(s*this.count),s,this.count,Hl,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var As=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fr=new A,Gr=new A,gc=new Ye,ms=new Es,hr=new Dn,no=new A,yc=new A,zr=class extends Ke{constructor(e=new gt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fr.fromBufferAttribute(t,s-1),Gr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fr.distanceTo(Gr);e.setAttribute("lineDistance",new qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;gc.copy(s).invert(),ms.copy(e.ray).applyMatrix4(gc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let y=u,m=g-1;y<m;y+=l){let p=c.getX(y),x=c.getX(y+1),_=cr(this,e,ms,h,p,x);_&&t.push(_)}if(this.isLineLoop){let y=c.getX(g-1),m=c.getX(u),p=cr(this,e,ms,h,y,m);p&&t.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=u,m=g-1;y<m;y+=l){let p=cr(this,e,ms,h,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=cr(this,e,ms,h,g-1,u);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Fr.fromBufferAttribute(a,s),Gr.fromBufferAttribute(a,r),t.distanceSqToSegment(Fr,Gr,no,yc)>n)return;no.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(no);if(!(h<e.near||h>e.far))return{distance:h,point:yc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Rs=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xc=new Ye,dl=new Es,dr=new Dn,ur=new A,Vr=class extends Ke{constructor(e=new gt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;xc.copy(s).invert(),dl.copy(e.ray).applyMatrix4(xc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,y=u;g<y;g++){let m=l.getX(g);ur.fromBufferAttribute(d,m),_c(ur,m,h,s,e,t,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,y=u;g<y;g++)ur.fromBufferAttribute(d,g),_c(ur,g,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _c(i,e,t,n,s,r,a){let o=dl.distanceSqToPoint(i);if(o<t){let h=new A;dl.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Zi=class extends Wt{constructor(e,t,n,s,r,a,o,h,l){super(e,t,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,u=(a-c)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=t||(a.isVector2?new de:new A);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,s=[],r=[],a=[],o=new A,h=new Ye;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let l=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=l&&(l=c,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(bt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(h.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(bt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends tn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,h=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=h-this.aX,u=l-this.aY;h=f*c-u*d+this.aX,l=f*d+u*c+this.aY}return n.set(h,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Cs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xl(){let i=0,e=0,t=0,n=0;function s(r,a,o,h){i=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){s(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,d){let f=(a-r)/l-(o-r)/(l+c)+(o-a)/c,u=(o-a)/c-(h-a)/(c+d)+(h-o)/d;f*=c,u*=c,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var fr=new A,io=new Xl,so=new Xl,ro=new Xl,fl=class extends tn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,c;this.closed||o>0?l=s[(o-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),l=fr);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=fr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(c),u);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),io.initNonuniformCatmullRom(l.x,d.x,f.x,c.x,g,y,m),so.initNonuniformCatmullRom(l.y,d.y,f.y,c.y,g,y,m),ro.initNonuniformCatmullRom(l.z,d.z,f.z,c.z,g,y,m)}else this.curveType==="catmullrom"&&(io.initCatmullRom(l.x,d.x,f.x,c.x,this.tension),so.initCatmullRom(l.y,d.y,f.y,c.y,this.tension),ro.initCatmullRom(l.z,d.z,f.z,c.z,this.tension));return n.set(io.calc(h),so.calc(h),ro.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,h=i*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*i+t}function ug(i,e){let t=1-i;return t*t*e}function fg(i,e){return 2*(1-i)*i*e}function pg(i,e){return i*i*e}function Ms(i,e,t,n){return ug(i,e)+fg(i,t)+pg(i,n)}function mg(i,e){let t=1-i;return t*t*t*e}function gg(i,e){let t=1-i;return 3*t*t*i*e}function yg(i,e){return 3*(1-i)*i*i*e}function xg(i,e){return i*i*i*e}function bs(i,e,t,n,s){return mg(i,e)+gg(i,t)+yg(i,n)+xg(i,s)}var Wr=class extends tn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,s.x,r.x,a.x,o.x),bs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends tn{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bs(e,s.x,r.x,a.x,o.x),bs(e,s.y,r.y,a.y,o.y),bs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends tn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends tn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends tn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends tn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ms(e,s.x,r.x,a.x),Ms(e,s.y,r.y,a.y),Ms(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],l=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vc(o,h.x,l.x,c.x,d.x),vc(o,h.y,l.y,c.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Mc=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:Wr,CubicBezierCurve3:pl,EllipseCurve:Cs,LineCurve:Xr,LineCurve3:ml,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:gl,SplineCurve:qr}),yl=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),l=h===0?0:1-a/h;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,h=a.getPoints(o);for(let l=0;l<h.length;l++){let c=h[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}},xl=class extends yl{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yr(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+o,t+h,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,h){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,s,r,a,o,h),this}absellipse(e,t,n,s,r,a,o,h){let l=new Cs(e,t,n,s,r,a,o,h);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_l=class i extends gt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);let r=[],a=[],o=[],h=[],l=[],c=1/t,d=new A,f=new de,u=new A,g=new A,y=new A,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,u.x=p*1,u.y=-m,u.z=p*0,y.copy(u),u.normalize(),h.push(u.x,u.y,u.z);break;case e.length-1:h.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),h.push(u.x,u.y,u.z),y.copy(g)}for(let x=0;x<=t;x++){let _=n+x*c*s,v=Math.sin(_),R=Math.cos(_);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*R,a.push(d.x,d.y,d.z),f.x=x/t,f.y=E/(e.length-1),o.push(f.x,f.y);let T=h[3*E+0]*v,P=h[3*E+1],W=h[3*E+0]*R;l.push(T,P,W)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let v=_+x*e.length,R=v,E=v+e.length,T=v+e.length+1,P=v+1;r.push(R,E,P),r.push(T,P,E)}this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(o,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Kr=class i extends _l{constructor(e=1,t=1,n=4,s=8){let r=new xl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Is=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],h=[],l=new A,c=new de;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,h.push(c.x,c.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},se=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],f=[],u=[],g=0,y=[],m=n/2,p=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(u,2));function x(){let v=new A,R=new A,E=0,T=(t-e)/n;for(let P=0;P<=r;P++){let W=[],M=P/r,S=M*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,V=H*h+o,Q=Math.sin(V),k=Math.cos(V);R.x=S*Q,R.y=-M*n+m,R.z=S*k,d.push(R.x,R.y,R.z),v.set(Q,T,k).normalize(),f.push(v.x,v.y,v.z),u.push(H,1-M),W.push(g++)}y.push(W)}for(let P=0;P<s;P++)for(let W=0;W<r;W++){let M=y[W][P],S=y[W+1][P],O=y[W+1][P+1],H=y[W][P+1];e>0&&(c.push(M,S,H),E+=3),t>0&&(c.push(S,O,H),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){let R=g,E=new de,T=new A,P=0,W=v===!0?e:t,M=v===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*M,0),f.push(0,M,0),u.push(.5,.5),g++;let S=g;for(let O=0;O<=s;O++){let V=O/s*h+o,Q=Math.cos(V),k=Math.sin(V);T.x=W*k,T.y=m*M,T.z=W*Q,d.push(T.x,T.y,T.z),f.push(0,M,0),E.x=Q*.5+.5,E.y=k*.5*M+.5,u.push(E.x,E.y),g++}for(let O=0;O<s;O++){let H=R+O,V=S+O;v===!0?c.push(V,V+1,H):c.push(V+1,V,H),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Je=class i extends se{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$r=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(r.slice(),3)),this.setAttribute("uv",new qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new A,v=new A,R=new A;for(let E=0;E<t.length;E+=3)u(t[E+0],_),u(t[E+1],v),u(t[E+2],R),h(_,v,R,x)}function h(x,_,v,R){let E=R+1,T=[];for(let P=0;P<=E;P++){T[P]=[];let W=x.clone().lerp(v,P/E),M=_.clone().lerp(v,P/E),S=E-P;for(let O=0;O<=S;O++)O===0&&P===E?T[P][O]=W:T[P][O]=W.clone().lerp(M,O/S)}for(let P=0;P<E;P++)for(let W=0;W<2*(E-P)-1;W++){let M=Math.floor(W/2);W%2===0?(f(T[P][M+1]),f(T[P+1][M]),f(T[P][M])):(f(T[P][M+1]),f(T[P+1][M+1]),f(T[P+1][M]))}}function l(x){let _=new A;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){let x=new A;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=m(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;a.push(v,1-R)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let _=a[x+0],v=a[x+2],R=a[x+4],E=Math.max(_,v,R),T=Math.min(_,v,R);E>.9&&T<.1&&(_<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,_){let v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let x=new A,_=new A,v=new A,R=new A,E=new de,T=new de,P=new de;for(let W=0,M=0;W<r.length;W+=9,M+=6){x.set(r[W+0],r[W+1],r[W+2]),_.set(r[W+3],r[W+4],r[W+5]),v.set(r[W+6],r[W+7],r[W+8]),E.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),P.set(a[M+4],a[M+5]),R.copy(x).add(_).add(v).divideScalar(3);let S=m(R);y(E,M+0,x,S),y(T,M+2,_,S),y(P,M+4,v,S)}}function y(x,_,v,R){R<0&&x.x===1&&(a[_]=x.x-1),v.x===0&&v.z===0&&(a[_]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ps=class i extends $r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Nn=class i extends $r{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qt=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],h=[],l=[],c=[],d=e,f=(t-e)/s,u=new A,g=new de;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),h.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}d+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let x=p+m,_=x,v=x+n+1,R=x+n+2,E=x+1;o.push(_,v,E),o.push(v,R,E)}}this.setIndex(o),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var it=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),l=0,c=[],d=new A,f=new A,u=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,v=0;p===0&&a===0?v=.5/t:p===n&&h===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let E=R/t;d.x=-e*Math.cos(s+E*r)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(E+v,1-_),x.push(l++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let _=c[p][x+1],v=c[p][x],R=c[p+1][x],E=c[p+1][x+1];(p!==0||a>0)&&u.push(_,v,E),(p!==n-1||h<Math.PI)&&u.push(v,R,E)}this.setIndex(u),this.setAttribute("position",new qe(g,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mt=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],h=[],l=[],c=new A,d=new A,f=new A;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let y=g/s*r,m=u/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),f.subVectors(d,c).normalize(),h.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let y=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,x=(s+1)*u+g;a.push(y,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Te=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ht,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zr=class extends Te{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function pr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=e,o=2*t-n;break;case wh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case bh:a=e,h=2*n-t;break;case wh:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*y+.5*g,v=u*m-u*y;for(let R=0;R!==o;++R)r[R]=p*a[c+R]+x*a[l+R]+_*a[h+R]+v*a[d+R];return r}},Ml=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=(n-t)/(s-t),d=1-c;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[h+f]*c;return r}},bl=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pr(t,this.TimeBufferType),this.values=pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pr(e.times,Array),values:pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&_g(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(s)h=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[u+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)t[h+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=qo;var fi=class extends pn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Mr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends pn{};wl.prototype.ValueTypeName="color";var Sl=class extends pn{};Sl.prototype.ValueTypeName="number";var El=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(s-t),l=e*o;for(let c=l+o;l!==c;l+=4)Jt.slerpFlat(r,0,a,l-o,a,l,h);return r}},Jr=class extends pn{InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends pn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Mr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends pn{};Tl.prototype.ValueTypeName="vector";var Al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null}}},vg=new Al,Rl=class{constructor(e){this.manager=e!==void 0?e:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Ke{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qr=class extends ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ao=new Ye,bc=new A,wc=new A,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ao)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sc=new Ye,gs=new A,oo=new A,Cl=class extends jr{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(gs),oo.copy(n.position),oo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oo),n.updateMatrixWorld(),s.makeTranslation(-gs.x,-gs.y,-gs.z),Sc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc)}},nn=class extends ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Il=class extends jr{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ec(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ec();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ec(){return performance.now()}var Yl="\\[\\]\\.:\\/",Mg=new RegExp("["+Yl+"]","g"),ql="[^"+Yl+"]",bg="[^"+Yl.replace("\\.","")+"]",wg=/((?:WC+[\/:])*)/.source.replace("WC",ql),Sg=/(WCOD+)?/.source.replace("WCOD",bg),Eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Ag=new RegExp("^"+wg+Sg+Eg+Tg+"$"),Rg=["material","materials","bones","map"],Pl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Pl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);var ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Cg=new $i(-1,1,1,-1,0,1),Kl=class extends gt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}},Ig=new Kl,ns=class{constructor(e){this._mesh=new ee(Ig,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var aa=class extends gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new Rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ls=class extends gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oa=class extends gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var la=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new aa(ra),this.copyPass.material.blending=Mn,this.clock=new ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ls!==void 0&&(a instanceof Ls?n=!0:a instanceof oa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ha=class extends gn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Kc={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var is=class i extends gn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new Ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new Bt(r,a,{type:mn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Bt(r,a,{type:mn});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Kc;this.highPassUniforms=ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let h=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=ra;this.copyUniforms=ji.clone(c.uniforms),this.blendMaterial=new Rt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:un,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ie,this.oldClearAlpha=1,this.basic=new nt,this.fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[h].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};is.BlurDirectionX=new de(1,0);is.BlurDirectionY=new de(0,1);var Xt={0:{id:0,name:"VERY LOW",desc:"Older Integrated Graphics (Intel HD / UHD) \u2014 Max FPS",renderScale:.65,shadows:!1,shadowMapSize:512,antialias:!1,bloom:!1,bloomStrength:0,particleScale:.25,foliageScale:.35,textureQuality:0,fogEnabled:!0,maxLights:2,lodBias:.5},1:{id:1,name:"LOW",desc:"Integrated Graphics (Intel UHD / Older GPUs)",renderScale:.8,shadows:!0,shadowMapSize:512,antialias:!1,bloom:!1,bloomStrength:0,particleScale:.5,foliageScale:.55,textureQuality:1,fogEnabled:!0,maxLights:4,lodBias:.7},2:{id:2,name:"MEDIUM",desc:"Intel Iris Xe / Entry Dedicated GPUs (1080p 30\u201360 FPS)",renderScale:.9,shadows:!0,shadowMapSize:1024,antialias:!0,bloom:!0,bloomStrength:.32,particleScale:.75,foliageScale:.8,textureQuality:2,fogEnabled:!0,maxLights:6,lodBias:.85},3:{id:3,name:"HIGH",desc:"Mid-Range Dedicated GPUs \u2014 Full Atmospheric PBR",renderScale:1,shadows:!0,shadowMapSize:2048,antialias:!0,bloom:!0,bloomStrength:.45,particleScale:1,foliageScale:1,textureQuality:2,fogEnabled:!0,maxLights:8,lodBias:1},4:{id:4,name:"ULTRA",desc:"High-End Hardware \u2014 Maximum Detail & Shadows",renderScale:1,shadows:!0,shadowMapSize:2048,antialias:!0,bloom:!0,bloomStrength:.55,particleScale:1.35,foliageScale:1.2,textureQuality:3,fogEnabled:!0,maxLights:10,lodBias:1.2}};var ca=[{id:0,name:"STORY (ASHEN PATH)",desc:"50% incoming damage, wider deflection window, generous healing.",incomingDmgPct:50,enemyHpScale:.72,enemyAggro:0,timingAssist:!0,generousHealing:!0},{id:1,name:"NORMAL (RONIN)",desc:"Balanced dark-fantasy action RPG challenge.",incomingDmgPct:100,enemyHpScale:1,enemyAggro:1,timingAssist:!1,generousHealing:!1},{id:2,name:"VETERAN (KAGETSURU)",desc:"125% incoming damage, aggressive foes, unforgiving timing.",incomingDmgPct:125,enemyHpScale:1.25,enemyAggro:2,timingAssist:!1,generousHealing:!1}],$l={moveForward:"KeyW",moveBack:"KeyS",moveLeft:"KeyA",moveRight:"KeyD",sprint:"ShiftLeft",jump:"Space",lightAttack:"KeyJ",heavyAttack:"KeyI",deflect:"KeyL",dodge:"KeyK",spirit:"KeyU",heal:"KeyH",interact:"KeyE",lockOn:"KeyQ",inventory:"Tab",worldMap:"KeyM",journal:"KeyN",pause:"Escape"},$c="kagetsuru_3d_settings_v3",da=class{constructor(){this.preset=2,this.resolutionIdx=2,this.renderScale=Xt[2].renderScale,this.dynamicResolution=!1,this.vsync=!0,this.fpsLimit=60,this.showFps=!0,this.shadows=Xt[2].shadows,this.shadowMapSize=Xt[2].shadowMapSize,this.antialias=Xt[2].antialias,this.bloom=Xt[2].bloom,this.bloomStrength=Xt[2].bloomStrength,this.particleScale=Xt[2].particleScale,this.foliageScale=Xt[2].foliageScale,this.textureQuality=Xt[2].textureQuality,this.fogEnabled=!0,this.cameraDistance=5.4,this.cameraSensitivity=1,this.cameraShakeScale=.85,this.invertY=!1,this.masterVol=85,this.musicVol=65,this.sfxVol=85,this.ambVol=70,this.voiceVol=92,this.subtitles=!0,this.subtitleSize="medium",this.difficulty=1,this.incomingDmgPct=100,this.timingAssist=!1,this.generousHealing=!1,this.flashIntensity=1,this.keys={...$l}}applyPreset(e){let t=Xt[e]||Xt[2];this.preset=t.id,this.renderScale=t.renderScale,this.shadows=t.shadows,this.shadowMapSize=t.shadowMapSize,this.antialias=t.antialias,this.bloom=t.bloom,this.bloomStrength=t.bloomStrength,this.particleScale=t.particleScale,this.foliageScale=t.foliageScale,this.textureQuality=t.textureQuality,this.fogEnabled=t.fogEnabled}applyDifficulty(e){let t=ca[e]||ca[1];this.difficulty=t.id,this.incomingDmgPct=t.incomingDmgPct,this.timingAssist=t.timingAssist,this.generousHealing=t.generousHealing}resetKeys(){this.keys={...$l}}save(){try{return typeof localStorage<"u"&&localStorage.setItem($c,JSON.stringify(this)),!0}catch{return!1}}load(){try{if(typeof localStorage>"u")return!1;let e=localStorage.getItem($c);if(!e)return!1;let t=JSON.parse(e);return Object.assign(this,t),this.keys={...$l,...t.keys||{}},!0}catch{return!1}}};function Zc(i){return i?i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):{ShiftLeft:"L-SHIFT",ShiftRight:"R-SHIFT",ControlLeft:"L-CTRL",Space:"SPACE",Escape:"ESC",Tab:"TAB",Enter:"ENTER"}[i]||i.toUpperCase():"---"}var Zl="3.0.0";function Jc(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t)&255,e=Math.imul(e,16777619)>>>0;return e>>>0}function Jl(){let i=new Date,e=t=>String(t).padStart(2,"0");return`${i.getFullYear()}-${e(i.getMonth()+1)}-${e(i.getDate())} ${e(i.getHours())}:${e(i.getMinutes())}`}function Ds(){return{schemaVersion:3,gameVersion:Zl,timestamp:Jl(),playtimeSec:0,deaths:0,region:0,difficulty:1,px:-38,py:0,pz:0,checkpointRegion:0,checkpointX:-38,checkpointY:0,checkpointZ:0,hp:100,maxHp:100,spirit:45,maxSpirit:100,healsLeft:3,maxHeals:3,koku:50,katanaLevel:1,airDash:!0,galeStep:!1,spiritSlash:!0,veilDive:!1,storyComplete:!1,endingChosen:0,regionsVisited:[!0,!1,!1,!1,!1,!1,!1,!1,!1],talismansUnlocked:[!0,!1,!1,!1,!1,!1],talismansEquipped:[!0,!1,!1,!1,!1,!1],relics:[!1,!1,!1,!1,!1,!1],bossesDefeated:[!1,!1,!1,!1,!1,!1],cutscenesSeen:new Array(18).fill(!1),loreUnlocked:new Array(24).fill(!1),questStage:new Array(9).fill(0),achievements:new Array(12).fill(!1),secretsBroken:[!1,!1,!1,!1]}}function Pg(i){let e=0,t=48;for(let n of i.bossesDefeated||[])n&&(e+=3);for(let n of i.talismansUnlocked||[])n&&(e+=1);for(let n of i.relics||[])n&&(e+=1);for(let n of i.questStage||[])n>=2&&(e+=1);for(let n of i.secretsBroken||[])n&&(e+=1);for(let n of(i.loreUnlocked||[]).slice(0,12))n&&(e+=.5);return Math.min(100,Math.round(e/t*100))}function kg(i){let e=Ds(),t=Number(i.schemaVersion||1),n={...e};if(n.schemaVersion=3,n.gameVersion=Zl,n.timestamp=i.timestamp||Jl(),n.playtimeSec=Number(i.playtimeSec||0),n.deaths=Number(i.deaths||0),n.region=Math.max(0,Math.min(8,Number(i.region||0))),n.difficulty=Math.max(0,Math.min(2,Number(i.difficulty??1))),t<=2){let a=Number(i.maxHp||6),o=Number(i.hp||a);n.maxHp=Math.max(100,Math.round(a/6*100)),n.hp=Math.min(n.maxHp,Math.max(15,Math.round(o/a*n.maxHp))),n.px=-38,n.py=0,n.pz=0,n.checkpointRegion=n.region,n.checkpointX=-38,n.checkpointY=0,n.checkpointZ=0}else n.px=Number(i.px??e.px),n.py=Number(i.py??e.py),n.pz=Number(i.pz??e.pz),n.checkpointRegion=Number(i.checkpointRegion??n.region),n.checkpointX=Number(i.checkpointX??e.checkpointX),n.checkpointY=Number(i.checkpointY??e.checkpointY),n.checkpointZ=Number(i.checkpointZ??e.checkpointZ),n.maxHp=Number(i.maxHp||100),n.hp=Math.min(n.maxHp,Number(i.hp||n.maxHp));n.spirit=Number(i.spirit??e.spirit),n.maxSpirit=Number(i.maxSpirit??e.maxSpirit),n.healsLeft=Number(i.healsLeft??e.healsLeft),n.maxHeals=Number(i.maxHeals??e.maxHeals),n.koku=Number(i.koku??e.koku),n.katanaLevel=Math.max(1,Math.min(4,Number(i.katanaLevel||1))),n.airDash=!!(i.airDash??!0),n.galeStep=!!(i.galeStep??!1),n.spiritSlash=!!(i.spiritSlash??!0),n.veilDive=!!(i.veilDive??!1),n.storyComplete=!!(i.storyComplete??!1),n.endingChosen=Number(i.endingChosen||0);let s=(a,o,h)=>{let l=[...h];if(Array.isArray(a))for(let c=0;c<Math.min(a.length,o);c++)l[c]=!!a[c];return l},r=(a,o,h)=>{let l=[...h];if(Array.isArray(a))for(let c=0;c<Math.min(a.length,o);c++)l[c]=Number(a[c]||0);return l};n.regionsVisited=s(i.regionsVisited,9,e.regionsVisited),n.regionsVisited[n.region]=!0;for(let a=0;a<=n.region;a++)n.regionsVisited[a]=!0;return n.talismansUnlocked=s(i.talismansUnlocked,6,e.talismansUnlocked),n.talismansEquipped=s(i.talismansEquipped,6,e.talismansEquipped),n.relics=s(i.relics,6,e.relics),n.bossesDefeated=s(i.bossesDefeated,6,e.bossesDefeated),n.cutscenesSeen=s(i.cutscenesSeen,18,e.cutscenesSeen),n.loreUnlocked=s(i.loreUnlocked,24,e.loreUnlocked),n.questStage=r(i.questStage,9,e.questStage),n.achievements=s(i.achievements,12,e.achievements),n.secretsBroken=s(i.secretsBroken,4,e.secretsBroken),n}function Ql(i){let e={...i,schemaVersion:3,gameVersion:Zl,timestamp:Jl()},t=JSON.stringify(e,null,2);return`{
  "checksum": ${Jc(t)},
  "payload": ${t}
}`}function ua(i){if(typeof i!="string"||!i.trim())return{ok:!1,error:"Empty save file"};let e=i.indexOf('"payload"');if(e===-1)return{ok:!1,error:"Missing payload field"};let t=i.indexOf("{",e);if(t===-1)return{ok:!1,error:"Malformed payload object"};let n=0,s=!1,r=!1,a=-1;for(let f=t;f<i.length;f++){let u=i[f];if(s)r?r=!1:u==="\\"?r=!0:u==='"'&&(s=!1);else if(u==='"')s=!0;else if(u==="{")n++;else if(u==="}"&&(n--,n===0)){a=f;break}}if(a===-1)return{ok:!1,error:"Unterminated payload object"};let o=i.slice(t,a+1),h;try{h=JSON.parse(i)}catch(f){return{ok:!1,error:`Invalid JSON: ${f.message}`}}let l=Number(h.checksum)>>>0,c=Jc(o);if(l!==c)return{ok:!1,error:`Checksum mismatch (expected ${l}, computed ${c})`};let d=kg(h.payload);return{ok:!0,migratedFrom:Number(h.payload.schemaVersion||1),data:d}}var fa=class{constructor(e="kagetsuru_3d_slot_"){this.prefix=e}_key(e){return`${this.prefix}${e}`}_bakKey(e){return`${this.prefix}${e}_bak`}saveSlot(e,t){let n=Ql(t);try{if(typeof localStorage<"u"){let s=localStorage.getItem(this._key(e));s&&localStorage.setItem(this._bakKey(e),s),localStorage.setItem(this._key(e),n)}return{ok:!0,json:n}}catch(s){return{ok:!1,error:s.message}}}loadSlot(e){if(typeof localStorage>"u")return{ok:!1,error:"No storage"};let t=localStorage.getItem(this._key(e));if(t){let s=ua(t);if(s.ok)return s}let n=localStorage.getItem(this._bakKey(e));if(n){let s=ua(n);if(s.ok)return{...s,recoveredFromBackup:!0}}return{ok:!1,error:"Slot empty or corrupted"}}deleteSlot(e){typeof localStorage>"u"||(localStorage.removeItem(this._key(e)),localStorage.removeItem(this._bakKey(e)))}listSlots(){let e=[];for(let t=1;t<=3;t++){let n=this.loadSlot(t);n.ok?e.push({slot:t,occupied:!0,region:n.data.region,timestamp:n.data.timestamp,playtimeSec:n.data.playtimeSec,completion:Pg(n.data),difficulty:n.data.difficulty,katanaLevel:n.data.katanaLevel}):e.push({slot:t,occupied:!1})}return e}};var Qc={cs_01:"assets/voice/cs_01_ashen_awakening.ogg",cs_03:"assets/voice/cs_03_lanterns_mist.ogg",cs_06:"assets/voice/cs_06_mask_cracks.ogg",cs_07:"assets/voice/cs_07_crimson_ideology.ogg",cs_09:"assets/voice/cs_09_shattered_oath.ogg",cs_10:"assets/voice/cs_10_tadashi_last_stand.ogg",cs_11:"assets/voice/cs_11_throne_last_sun.ogg",cs_12:"assets/voice/cs_12_dawn_aokigahara.ogg"},pa=class{constructor(e){this.settings=e,this.ctx=null,this.unlocked=!1,this.buffers=new Map,this.voiceBuffers=new Map,this.loadingPromises=new Map,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.ambGain=null,this.voiceGain=null,this.currentMusicKey=null,this.currentMusicNode=null,this.currentAmbKey=null,this.currentAmbNode=null,this.currentVoiceNode=null,this.lastVoiceKey=null,this.voicePlaying=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.ambGain=this.ctx.createGain(),this.voiceGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.ambGain.connect(this.masterGain),this.voiceGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this.unlocked=!0,this.preloadCoreClips())}applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime,t=(this.settings.masterVol??85)/100;this.masterGain.gain.setTargetAtTime(t,e,.04),this.musicGain.gain.setTargetAtTime((this.settings.musicVol??65)/100*.45,e,.08),this.sfxGain.gain.setTargetAtTime((this.settings.sfxVol??85)/100*.78,e,.04),this.ambGain.gain.setTargetAtTime((this.settings.ambVol??70)/100*.35,e,.08),this.voiceGain.gain.setTargetAtTime((this.settings.voiceVol??92)/100*.95,e,.04)}async _loadBuffer(e,t,n){if(!this.ctx)return null;if(t.has(n))return t.get(n);if(this.loadingPromises.has(e))return this.loadingPromises.get(e);let s=fetch(e).then(r=>r.ok?r.arrayBuffer():null).then(r=>r&&this.ctx?this.ctx.decodeAudioData(r):null).then(r=>(r&&t.set(n,r),this.loadingPromises.delete(e),r)).catch(()=>(this.loadingPromises.delete(e),null));return this.loadingPromises.set(e,s),s}preloadCoreClips(){let e=["katana1","katana2","katana3","parry","dash","hit_flesh","hit_armor","footstep","mus_explore","amb_wind"];for(let t of e)this._loadBuffer(`assets/audio/${t}.wav`,this.buffers,t)}updateListener(e,t,n){if(!this.ctx||!this.ctx.listener)return;let s=this.ctx.listener,r=this.ctx.currentTime;s.positionX&&(s.positionX.setTargetAtTime(e.x,r,.02),s.positionY.setTargetAtTime(e.y,r,.02),s.positionZ.setTargetAtTime(e.z,r,.02),s.forwardX.setTargetAtTime(t.x,r,.02),s.forwardY.setTargetAtTime(t.y,r,.02),s.forwardZ.setTargetAtTime(t.z,r,.02),s.upX.setTargetAtTime(n.x,r,.02),s.upY.setTargetAtTime(n.y,r,.02),s.upZ.setTargetAtTime(n.z,r,.02))}async playSfx(e,t={}){if(!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});let n=this.buffers.get(e);if(n||(n=await this._loadBuffer(`assets/audio/${e}.wav`,this.buffers,e)),!n){this._playSynthFallback(e,t.volume??.4);return}let s=this.ctx.createBufferSource();s.buffer=n,s.playbackRate.value=(t.pitch??1)+(Math.random()-.5)*(t.pitchJitter??.06);let r=this.ctx.createGain();if(r.gain.value=t.volume??.85,s.connect(r),t.position){let a=this.ctx.createPanner();a.panningModel="equalpower",a.distanceModel="inverse",a.refDistance=4,a.maxDistance=48,a.rolloffFactor=1.2,a.positionX.value=t.position.x,a.positionY.value=t.position.y,a.positionZ.value=t.position.z,r.connect(a),a.connect(this.sfxGain)}else r.connect(this.sfxGain);s.start()}_playSynthFallback(e,t=.25){if(!this.ctx)return;let n=this.ctx.createOscillator(),s=this.ctx.createGain(),r=this.ctx.currentTime;n.type=e.includes("parry")?"triangle":"sine",n.frequency.setValueAtTime(e.includes("parry")?880:220,r),n.frequency.exponentialRampToValueAtTime(110,r+.14),s.gain.setValueAtTime(t*.3,r),s.gain.exponentialRampToValueAtTime(.001,r+.16),n.connect(s),s.connect(this.sfxGain),n.start(r),n.stop(r+.17)}async setMusic(e){if(!this.ctx||this.currentMusicKey===e)return;this.currentMusicKey=e;let t=this.buffers.get(e);if(t||(t=await this._loadBuffer(`assets/audio/${e}.wav`,this.buffers,e)),!t||this.currentMusicKey!==e)return;let n=this.ctx.currentTime;if(this.currentMusicNode){let a=this.currentMusicNode;try{a.gain.gain.setTargetAtTime(1e-4,n,.35),setTimeout(()=>{try{a.src.stop()}catch{}},1200)}catch{}}let s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0;let r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.setTargetAtTime(1,n,.45),s.connect(r),r.connect(this.musicGain),s.start(),this.currentMusicNode={src:s,gain:r}}async setAmbience(e){if(!this.ctx||this.currentAmbKey===e)return;this.currentAmbKey=e;let t=this.buffers.get(e);if(t||(t=await this._loadBuffer(`assets/audio/${e}.wav`,this.buffers,e)),!t||this.currentAmbKey!==e)return;let n=this.ctx.currentTime;if(this.currentAmbNode){let a=this.currentAmbNode;try{a.gain.gain.setTargetAtTime(1e-4,n,.3),setTimeout(()=>{try{a.src.stop()}catch{}},1e3)}catch{}}let s=this.ctx.createBufferSource();s.buffer=t,s.loop=!0;let r=this.ctx.createGain();r.gain.setValueAtTime(.001,n),r.gain.setTargetAtTime(1,n,.4),s.connect(r),r.connect(this.ambGain),s.start(),this.currentAmbNode={src:s,gain:r}}async playVoice(e,t=null){this.stopVoice(),this.lastVoiceKey=e;let n=Qc[e];if(!this.ctx||!n)return!1;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});let s=this.voiceBuffers.get(e);if(s||(s=await this._loadBuffer(n,this.voiceBuffers,e)),!s)return!1;let r=this.ctx.currentTime;this.musicGain.gain.setTargetAtTime((this.settings.musicVol??65)/100*.18,r,.15);let a=this.ctx.createBufferSource();return a.buffer=s,a.connect(this.voiceGain),a.onended=()=>{this.voicePlaying=!1,this.currentVoiceNode=null,this.applyVolumes(),t&&t()},this.currentVoiceNode=a,this.voicePlaying=!0,a.start(),!0}replayLastVoice(){return this.lastVoiceKey?this.playVoice(this.lastVoiceKey):Promise.resolve(!1)}stopVoice(){if(this.currentVoiceNode){try{this.currentVoiceNode.onended=null,this.currentVoiceNode.stop()}catch{}this.currentVoiceNode=null}this.voicePlaying=!1,this.applyVolumes()}getAvailableVoiceClips(){return Object.keys(Qc)}};var Bn=[{id:0,name:"THE ASHEN VILLAGE",subtitle:"Where the Solar Bell Fell Silent",chapterTitle:"Chapter I: Embers Without Names",chapterNum:1,atmosphere:"Charred cedar beams lean beneath a bruised twilight sky. Fine grey ash drifts like winter snow across collapsed torii gates, settling over hearths that have been cold for twelve winters.",palette:{sky:"#1d171a",fog:"#2c2326",sun:"#d98a5f",accent:"#78c6e7"},zCenter:0,bounds:{minX:-60,maxX:60,minZ:-60,maxZ:60},bossId:-1},{id:1,name:"CRIMSON BAMBOO EXPANSE",subtitle:"Whispers Among Scarlet Stalks",chapterTitle:"Chapter II: Rain on Iron Leaves",chapterNum:2,atmosphere:"Towering groves of lacquer-red bamboo creak in a cold drizzle. Mist curls around moss-eaten boundary stones where hollow patrols still march along roads no living merchant walks.",palette:{sky:"#221318",fog:"#351c22",sun:"#c94a3d",accent:"#e29d63"},zCenter:120,bounds:{minX:-60,maxX:60,minZ:60,maxZ:180},bossId:0},{id:2,name:"THE SUNKEN SHRINE",subtitle:"Submerged Prayers of the Forgotten",chapterTitle:"Chapter III: The Bell Beneath the Water",chapterNum:3,atmosphere:"Half-drowned cedar walkways wind through black mirror-ponds choked with pale lotus blossoms. Weather-worn steles stand knee-deep in water, their carved names smoothed away as if wiped by a wet palm.",palette:{sky:"#101b24",fog:"#192b38",sun:"#7aa9c2",accent:"#6ae0d4"},zCenter:240,bounds:{minX:-60,maxX:60,minZ:180,maxZ:300},bossId:1},{id:3,name:"THE SHATTERED SHOGUNATE",subtitle:"Ruins of Kurogane Dynasty",chapterTitle:"Chapter IV: Vermilion Seals and Cinders",chapterNum:4,atmosphere:"Sunken courtyards of cracked basalt and rusted iron banners mark the administrative heart of the old regime. Brass gears still turn inside collapsed clock-towers, measuring hours no citizen remembers.",palette:{sky:"#1e1915",fog:"#302820",sun:"#c9974c",accent:"#b83b2d"},zCenter:360,bounds:{minX:-60,maxX:60,minZ:300,maxZ:420},bossId:2},{id:4,name:"THE SNOWBOUND PASS",subtitle:"Frozen Crest Above the Clouds",chapterTitle:"Chapter V: Cedar Wings in the Wind",chapterNum:5,atmosphere:"A razor ridge suspended above a sea of pale cloud. Wind-scoured prayer flags snap beside frozen watchfires, and footprints vanish into powder before the traveler can look back.",palette:{sky:"#202b38",fog:"#394b5e",sun:"#d8e6f2",accent:"#91d3f2"},zCenter:480,bounds:{minX:-60,maxX:60,minZ:420,maxZ:540},bossId:3},{id:5,name:"THOUSAND LANTERN CITY",subtitle:"Warm Light Over Hollow Streets",chapterTitle:"Chapter VI: The Price of Warmth",chapterNum:6,atmosphere:"Tiered timber eaves glow with thousands of oiled-paper lanterns reflected in rain-slick canals. The market stalls stand stocked and swept, yet half the doorways sit unnervingly silent.",palette:{sky:"#1b1420",fog:"#2d2029",sun:"#f29f4b",accent:"#ff6b3d"},zCenter:600,bounds:{minX:-60,maxX:60,minZ:540,maxZ:660},bossId:4},{id:6,name:"BLOOD-MOON BATTLEFIELD",subtitle:"A Thousand Blades Remember",chapterTitle:"Chapter VII: Where the Crane Fell",chapterNum:7,atmosphere:"A vast mud plain bristling with planted katana and tattered clan sashimono under a swollen crimson moon. When the wind shifts, the rusted hilts hum a single low chord.",palette:{sky:"#240c10",fog:"#3d1419",sun:"#d43535",accent:"#f0b86e"},zCenter:720,bounds:{minX:-60,maxX:60,minZ:660,maxZ:780},bossId:-1},{id:7,name:"REALM BENEATH THE VEIL",subtitle:"Yomi-no-Kage Unbound",chapterTitle:"Chapter VIII: Still Water, Unmasked",chapterNum:8,atmosphere:"An inverted horizon of obsidian water and drifting blue embers where Utsushiyo bleeds into Yomi-no-Kage. Gravity feels hesitant here, and every ripple shows a face from twelve winters ago.",palette:{sky:"#0c0d1a",fog:"#171930",sun:"#6b7de8",accent:"#63e6ff"},zCenter:840,bounds:{minX:-60,maxX:60,minZ:780,maxZ:900},bossId:-1},{id:8,name:"PALACE OF THE LAST SUN",subtitle:"Throne of Kurogane Munetaka",chapterTitle:"Chapter IX: Oath of the Last Sun",chapterNum:9,atmosphere:"Gilded timber rafters rise beneath a fractured golden eclipse hung immobile over the keep. The cracked bronze Bell of Amaterasu-no-Kagami looms above the dais, humming with stolen dusk.",palette:{sky:"#261a0e",fog:"#3d2a16",sun:"#f5c25b",accent:"#ff8a3d"},zCenter:960,bounds:{minX:-60,maxX:60,minZ:900,maxZ:1020},bossId:5}],Hn=[{id:0,key:"oni_kabuto",name:"Oni-Kabuto Warden",title:"Sentinel of the Scarlet Grove",regionId:1,maxHp:210,maxStagger:80,phases:2,introLine:"None pass the boundary stones. The Shogun decreed the dead stay where they fell.",phase2Line:"Your stance... I know that draw. Why does a hound of Kurogane bare teeth at its own gate?!",defeatLine:"At last... the iron helm loosens. Tell the village... I only obeyed the horn...",rewardDesc:"Restores the First Solar Seal fragment and unlocks three lost village names for Hotaru.",loreSummary:"Once a sworn gate-captain of the Crimson Bamboo outpost, the Warden refused to abandon his post when the Eclipse froze death. His armor fused to his bones, leaving only the last order shouted before the smoke cleared."},{id:1,key:"kitsune_no_kage",name:"Kitsune-no-Kage",title:"Nine-Tailed Echo of the Drowned Nave",regionId:2,maxHp:240,maxStagger:80,phases:2,introLine:"So many names sank into this pond, little swordsman. Shall I wear yours next?",phase2Line:"Ah\u2014there is fire behind that ash mask! You are not a pilgrim; you are the match that lit the pyre!",defeatLine:"Clever blade... even in pieces, the water remembers what you tried to drown.",rewardDesc:"Cleanses the Sunken Shrine chimes and grants Miko Ren\u2019s Spirit Blessing.",loreSummary:"Born from the uncollected grief of civilians whose names washed off the shrine steles, Kitsune-no-Kage mimics the voices of the forgotten to lure travelers beneath the black pond."},{id:2,key:"iron_karakuri",name:"Iron Shogunate Karakuri",title:"Automaton of the Sealed Vault",regionId:3,maxHp:290,maxStagger:95,phases:2,introLine:"DIRECTIVE SEVEN: PRESERVE THE VERMILION ARCHIVE. ALL UNAUTHORIZED MEMORY WILL BE EXPUNGED.",phase2Line:"CORE FURNACE AT MAXIMUM DRAW. AUTHORIZATION OVERRIDE RECOGNIZED\u2014DESIGNATION: KAGETSURU. TERMINATING DEFECTOR.",defeatLine:"Archive... seal... broken. Twelve winters... without oil... without dawn...",rewardDesc:"Unlocks the Shattered Shogunate vault and reveals the Vermilion Purge Edict.",loreSummary:"Engineered by Shogunate clockmakers to guard the secret records of the Eclipse, the colossal Karakuri runs on spirit-ash distilled from the First Solar Seal."},{id:3,key:"yuki_no_kenshi",name:"Yuki-no-Kenshi",title:"The Frostbound Duelist of the Crest",regionId:4,maxHp:270,maxStagger:85,phases:2,introLine:"Step into the drift, wanderer. If your steel is honest, the wind will carry your name.",phase2Line:"That third-step feint... only the Shadow Crane drew like that. Come\u2014let winter judge us both!",defeatLine:"Warmth... after twelve years of sleet. Remember the refugees, Kagetsuru... I could not save them all.",rewardDesc:"Frees Yuki-no-Kenshi\u2019s frozen spirit and tempers Hoshikiri with Alpine Steel.",loreSummary:"A master swordsman who defied Imperial orders to cut down fleeing villagers on the pass. He sat down in the blizzard with his blade across his knees and chose eternal frost over obedience."},{id:4,key:"lord_akatsuki",name:"Lord Akatsuki",title:"Commander of the Crimson Bamboo Clan",regionId:5,maxHp:320,maxStagger:95,phases:2,introLine:"You carry the Shogun\u2019s seals like a faithful courier. Draw, blind fool\u2014I will break them on your ribs.",phase2Line:"Look at the lanterns dimming down the canal! Every swing you take buys Munetaka another stolen winter!",defeatLine:"Heh... sharp as ever. Go see the furnace for yourself, ronin. Then tell me who the monster is.",rewardDesc:"Breaks the illusion of the Solar Seals and opens the road to the Blood-Moon Battlefield.",loreSummary:'Branded a ruthless insurgent by the Shogunate, Akatsuki discovered that every "restored" Solar Seal drains the lifeforce of Thousand Lantern City to feed the Palace furnace. He fights to stop a second purge.'},{id:5,key:"kurogane_munetaka",name:"Kurogane Munetaka",title:"The Undying Shogun of the Last Sun",regionId:8,maxHp:420,maxStagger:110,phases:3,introLine:"My Shadow Crane returns at last. Set down that borrowed guilt, Kagetsuru, and kneel beneath a sun that never sets.",phase2Line:"You call this cruelty? I stole the sting from every grave in the realm! Let the Bell answer your ingratitude!",phase3Line:"Enough! If you insist on dragging this kingdom back into grief, then bleed beneath the Last Sun as my First Blade once did!",defeatLine:"The gold... is cooling. Perhaps... a father who cannot bury his dead... was never fit to rule the living.",rewardDesc:"Shatters the Eclipse over the Palace and determines the fate of Utsushiyo and Yomi-no-Kage.",loreSummary:"First Shogun of the Kurogane Dynasty. Twelve winters ago, broken by a memory-wasting blight, he struck the Solar Bell of Amaterasu-no-Kagami during a solar eclipse\u2014stopping death, but trapping the realm in hollow amnesia."}],ma=[{id:0,name:"Ashen Bell",desc:"A soot-darkened bronze charm cast from the ruined village belfry. Gain +50% Spirit Energy per katana strike.",effectKey:"spirit_gain",regionId:0},{id:1,name:"Swift Wind",desc:"Braided from pale silk torn off a messenger\u2019s standard. Grants faster 3-hit katana combos and crisp air recovery.",effectKey:"combo_speed",regionId:0},{id:2,name:"Crimson Flame",desc:"Lacquer seal consecrated in the drowned altar of the Sunken Shrine. Spirit techniques deal +55% bonus damage.",effectKey:"spirit_damage",regionId:2},{id:3,name:"Solar Edge",desc:"A sliver of gilded eclipse glass set in black iron. Extends katana reach and widens the perfect deflection window.",effectKey:"deflect_window",regionId:5},{id:4,name:"Iron Crane",desc:"Tadashi\u2019s old clan crest, bent by an arrow that never found his heart. Grants longer invulnerability and +45% stagger power.",effectKey:"stagger_invuln",regionId:0},{id:5,name:"Wisteria Thorn",desc:"Dried blossom bound in copper wire from the Shogunate courtyard. Unleashes retaliatory spirit thorns whenever you are struck.",effectKey:"thorn_counter",regionId:3}],Us=[{id:0,name:"Charred Village Bell-Clapper",desc:"The iron tongue of Ashen Village\u2019s dusk bell, half-fused by Imperial fire-lance heat. Faint names still vibrate along its rim when held near Hotaru\u2019s lantern.",regionId:0,questId:0},{id:1,name:"Vermilion Purge Seal",desc:"An ivory stamp stained with cinnabar wax from the Shattered Shogunate vault. Its inscription authorizes the burning of Ashen Village to forge the First Solar Seal.",regionId:3,questId:6},{id:2,name:"Child\u2019s Wooden Crane",desc:"A small origami crane whittled from fragrant cedar with practiced, steady cuts. Holding it stirs an involuntary memory of teaching small fingers how to fold paper wings.",regionId:4,questId:4},{id:3,name:"Undelivered Lantern Letters",desc:"Three rain-spotted envelopes tied with hemp twine, addressed to families in Thousand Lantern City who forgot they ever had sons stationed at the border.",regionId:5,questId:3},{id:4,name:"Tadashi\u2019s Brother\u2019s Sash",desc:"A torn indigo sash bearing the Iron Crane emblem, knotted around a broken spear shaft on the Blood-Moon Battlefield. The fabric still smells of pine smoke and rain.",regionId:6,questId:1},{id:5,name:"The Seventh Seal",desc:"A cracked obsidian disc hidden behind a false wall in Yomi-no-Kage. Unlike the Six Solar Seals, it bears no Imperial crest\u2014only the kiln mark of the Ash Mask itself.",regionId:7,questId:5}],ss=[{id:0,title:"Lanterns for the Unnamed",giver:"Hotaru",regionId:0,stages:["Hotaru waits by the charred torii of Ashen Village, her cold-blue lantern flickering with half-heard syllables.","Speak with Hotaru and defeat the Oni-Kabuto Warden in the Crimson Bamboo Expanse to recover the three lost village names.","The Warden\u2019s helm has shattered, releasing three drifting embers of memory. Return their names to Hotaru\u2019s lantern.","Three village names burn steadily inside Hotaru\u2019s cold flame once more. She bows in quiet gratitude. (+150 Koku)"],rewardDesc:"+150 Koku & Hotaru\u2019s Lantern Resonance",kokuReward:150},{id:1,title:"The Crane\u2019s Fallen Banner",giver:"Tadashi",regionId:1,stages:["Tadashi sits beside a sputtering brazier in the Crimson Bamboo Expanse, gripping an empty scabbard.","Cross the Blood-Moon Battlefield and retrieve Tadashi\u2019s brother\u2019s torn Iron Crane sash from among the planted blades.","You hold the indigo sash of Tadashi\u2019s fallen brother. Carry it back to Tadashi before the Veil closes.","Tadashi ties his brother\u2019s sash around his wrist and swears to hold the bridge until you cross into the Veil. (+1 Max Heal)"],rewardDesc:"+1 Max Heal Flask & +160 Koku",kokuReward:160},{id:2,title:"Echoes of the Bell-Hammer",giver:"Miko Ren",regionId:2,stages:["Miko Ren kneels beside the smoothed steles of the Sunken Shrine, hiding her scarred palms inside her sleeves.","Cleanse the corrupted chimes of the Sunken Shrine by defeating Kitsune-no-Kage in the drowned nave.","Kitsune-no-Kage has dissolved into clear water. Speak with Miko Ren so she may finally unburden her secret.","Miko Ren confesses her role in forging the Eclipse ritual and bestows her Spirit Blessing upon Hoshikiri."],rewardDesc:"Miko Ren\u2019s Spirit Blessing & +175 Koku",kokuReward:175},{id:3,title:"Letters Never Delivered",giver:"Lantern Courier",regionId:5,stages:["A rain-soaked courier stands beneath the canal eaves of Thousand Lantern City, staring at a satchel of names he can no longer read.","Search the upper rooftops of Thousand Lantern City to recover the Undelivered Lantern Letters relic.","You have recovered the three sealed letters. Return them to the Lantern Courier so the households may remember.","The undelivered letters reach their families. Across three quiet windows, fresh incense rises into the rain. (+180 Koku)"],rewardDesc:"+180 Koku & City Remembrance",kokuReward:180},{id:4,title:"The Frostbound Blade",giver:"Mountain Hermit",regionId:4,stages:["Beside a shelter of stacked slate on Snowbound Pass, an old smith listens to the wind whistle through a frozen crest.","Best Yuki-no-Kenshi atop the Snowbound Pass in honorable single combat to release his frostbound spirit.","Yuki-no-Kenshi\u2019s blade rests peacefully in the snow. Bring word of his release to the Mountain Hermit.","The Mountain Hermit tempers Hoshikiri with folded Alpine Steel, sharpening its edge against armored foes."],rewardDesc:"Alpine Steel Tempering & +200 Koku",kokuReward:200},{id:5,title:"The Seventh Seal",giver:"Veil Memory",regionId:7,stages:["Beneath the inverted sky of Yomi-no-Kage, a crack in the obsidian masonry hums with the same cadence as your mask.","Shatter the hidden wall beneath the Veil and recover the Seventh Seal from the forgotten memory shrine.","The Seventh Seal rests in your palm, cold as winter ash. Bring its truth with you to the Palace of the Last Sun.","The hidden truth of Kagetsuru is laid bare\u2014unlocking the final resonance needed to free every bound name."],rewardDesc:"Unlocks Secret Ending Path & +250 Koku",kokuReward:250},{id:6,title:"Ashes of the Forge",giver:"Mountain Hermit",regionId:3,stages:["The Mountain Hermit noticed the black-gold fuller of Hoshikiri and murmured a name he refused to finish.","Recover the Vermilion Purge Seal and quenched crucible slag from the Shattered Shogunate armory.","The crucible records prove Hoshikiri and the Ash Mask were forged in the same kiln. Confront the Hermit with the evidence.","The Hermit admits he once apprenticed under the Shogun\u2019s master smith\u2014and rebalances Hoshikiri\u2019s guard for the battle ahead. (+220 Koku)"],rewardDesc:"Hoshikiri Guard Rebalance & +220 Koku",kokuReward:220},{id:7,title:"The Bell-Maker\u2019s Lullaby",giver:"Miko Ren",regionId:2,stages:["Beneath the surface of the Sunken Shrine, a dissonant hum prevents passing spirits from sleeping.","Locate the three bronze tuning forks cast by the shrine\u2019s last bell-founder before the Eclipse.","All three tuning forks resonate in clean fifths. Deliver them to Miko Ren at the flooded altar.","Miko Ren strikes the triad over the water. For the first time in twelve winters, the drowned nave falls gently quiet. (+190 Koku)"],rewardDesc:"+190 Koku & Calmed Shrine Spirits",kokuReward:190},{id:8,title:"Oath of the Blood-Moon",giver:"Tadashi",regionId:6,stages:["Tadashi speaks softly of three Iron Crane captains who broke formation rather than burn Ashen Village.","Recover the three broken crest-plates scattered across the Blood-Moon Battlefield where the dissenters were cut down.","Three iron crests rest against your belt, each scored by an Imperial blade. Plant them beside Tadashi\u2019s vigil.","Tadashi pours a cup of rainwater over the planted crests. Their names will not be erased from the field again. (+240 Koku)"],rewardDesc:"+240 Koku & Iron Crane Resolve",kokuReward:240}],Ns=[{id:0,title:"Edict of the Eclipse",regionId:0,author:"Chancery of the Kurogane Shogunate",body:"Twelve winters past, when the memory-wasting blight hollowed whole provinces, First Shogun Kurogane Munetaka ascended the belfry during a solar eclipse and struck the Solar Bell of Amaterasu-no-Kagami out of season. The chime split into Six Solar Seals. Death halted across the realm\u2014yet release halted with it. No spirit could cross into Yomi-no-Kage, and the living slowly forgot the faces of everyone they had ever mourned."},{id:1,title:"Ashen Village Ledger",regionId:3,author:"Quartermaster\u2019s Burned Folio",body:"Imperial fire-lances marched down the cedar road at dusk under closed banners. No yokai set Ashen Village ablaze; no bandit clan breached its gate. The tally sheet records forty-two hearths, one belfry, and a single directive stamped in vermilion: harvest the heat of a living parish to quench the First Solar Seal before the eclipse waned."},{id:2,title:"Hotaru\u2019s Cold Flame",regionId:0,author:"Marginalia of a Blind Pilgrim",body:"A lantern that burns without oil does not warm the hands; it chills the bone because it feeds on memory too heavy for the living to carry. When a town\u2019s names are erased from stone and speech alike, they gather where a promise was left unbroken\u2014and wait in blue fire for the one who broke it."},{id:3,title:"Tadashi\u2019s Shame",regionId:1,author:"Confession Torn from an Iron Crane Journal",body:"He dropped his clan banner in the mud the night orders came to bar the village gates from the outside. His younger brother refused the command and drew steel against his own officers. Tadashi lived because he hesitated a single heartbeat too long\u2014and has carried that heartbeat like a stone in his chest ever since."},{id:4,title:"Miko Ren\u2019s Penance",regionId:2,author:"Private Prayer of the Sunken Shrine",body:"She engraved the Eclipse rune onto the Imperial Bell-Hammer with her own chisel, believing one stolen dusk would buy enough time to cure her dying sister. The blight spared her sister\u2019s breath, only to leave her a hollow shell who could no longer recognize Ren\u2019s voice. Since that night, Ren has kept her burned palms hidden inside her sleeves."},{id:5,title:"Lord Akatsuki\u2019s Warning",regionId:5,author:"Broadsheet Pinned to the Canal Bridge",body:'Every Solar Seal "restored" to the Palace does not mend the sky\u2014it stokes the furnace beneath Munetaka\u2019s throne. Watch the lantern-makers of Thousand Lantern City: each month another workshop goes dark, its owner standing awake at noon with eyes like frosted glass. To feed the Seals is to pay for one man\u2019s eternity with a city\u2019s soul.'},{id:6,title:"Hoshikiri\u2019s Inscription",regionId:3,author:"Imperial Swordsmith\u2019s Tang Rubbing",body:'Hidden beneath the braided silk wrap of the hilt lies an inscription inlaid in gold wire: "Forged in obsidian ash for the Shogun\u2019s First Blade\u2014Kagetsuru, the Shadow Crane." The fuller was designed not to draw blood cleanly, but to sever spirit-tethers without letting the bell chime.'},{id:7,title:"The Blinded Archive",regionId:3,author:"Anonymous Scribe of the Shattered Shogunate",body:"History records heroes, treaties, and the dates of coronations; ash remembers who held the torch. When the Palace ordered all provincial chronicles scraped clean after the Eclipse, three scribes hid their iron styluses inside the drainage grates so the rust would keep writing after their hands stopped."},{id:8,title:"Snowbound Duel",regionId:4,author:"Pass-Keeper\u2019s Slate Record",body:"When refugees from the southern valleys climbed the Snowbound Pass, the Shogunate dispatched Yuki-no-Kenshi to seal the ridge. Instead of cutting down the column, he turned his blade on his own escort, let the families pass into the clouds, and sat down in the blizzard until frost sealed his armor shut."},{id:9,title:"Blood-Moon Prophecy",regionId:6,author:"Oral Verse of the Field Watchers",body:"When a thousand rusted blades sing beneath a red moon, the bearer of the Ash Mask must remember the weight of his own footsteps. No bridge into Yomi-no-Kage will hold a liar; only the man who names his sin aloud may cross the dark water intact."},{id:10,title:"The Seventh Seal",regionId:7,author:"Carved in Obsidian Beneath the Veil",body:"The Seventh Seal was never lost to thieves or swallowed by the sea. When the Shadow Crane realized what his sword had bought at Ashen Village, he hammered a seventh disc from the village hearth-ash and bound his own memory behind a mask\u2014swearing that if he could not undo the Eclipse, he would at least forget how to serve it."},{id:11,title:"Oath of the Last Sun",regionId:8,author:"Final Line of the Bell-Founder\u2019s Liturgy",body:"Peace built on forgotten graves is only delayed grief. The dusk bell was never meant to conquer death; it was cast so the living might speak a loved one\u2019s name one last time before letting the wind take the ash."},{id:12,title:"Ledger of the Unburned Torii",regionId:0,author:"Village Elder\u2019s Cedar Tablet",body:"Of all the timbers in Ashen Village, only the western torii refused to catch fire. Children used to tie paper cranes to its lower crossbar before the autumn equinox. Even now, when the wind drops, the charred grain smells faintly of fresh cedar shavings."},{id:13,title:"Notes on Crimson Bamboo Sap",regionId:1,author:"Traveling Herbalist\u2019s Notebook",body:"The bamboo of the eastern expanse did not grow scarlet before the Eclipse. Its roots drink from runoff that flows down from the Blood-Moon ridge; cut a stalk at midnight and the sap beads dark as lacquer before hardening like iron."},{id:14,title:"The Bell-Founder\u2019s Last Letter",regionId:2,author:"Master Caster Genbei",body:"To Miko Ren: bronze remembers the hand that strikes it. If the Shogun commands the Bell rung during an eclipse, the alloy will fracture along its oldest seam and swallow every prayer cast into it since the first dynasty. Break my hammer before you let him lift it."},{id:15,title:"Blueprints of the Iron Karakuri",regionId:3,author:"Chief Artificer\u2019s Draft",body:"Standard spring-steel fails after thirty winters of damp. By packing the chest crucible with ash from the First Solar Seal, the guardian retains motive force indefinitely\u2014though its wax-cylinder voicebox occasionally repeats screams recorded during the harvest."},{id:16,title:"Rations of the Snowbound Garrison",regionId:4,author:"Watchtower Tally",body:"Salt fish: none. Lamp oil: two gills. Charcoal: spent three nights ago. Yet the scouts report a lone swordsman still seated at the upper bend, his breath making no mist in the gale. None of us dare ask whether he is alive or waiting for a challenger."},{id:17,title:"The Lantern-Makers\u2019 Guild Decree",regionId:5,author:"Master of the Oiled-Paper Guild",body:"By order of the Magistrate, every household along the canal must hang two lit lanterns from dusk until dawn, whether anyone sleeps inside or not. The Palace says darkness invites melancholy; the guild knows an empty street looks less empty when painted orange."},{id:18,title:"Epitaph of the Thousand Blades",regionId:6,author:"Unknown Survivor",body:"We did not have enough timber for grave markers after the mutiny, so we drove each soldier\u2019s katana point-first into the mud where he fell. Twelve years later the hilts are still upright. Only the rain washes them clean."},{id:19,title:"Cartography of the Still Water",regionId:7,author:"Miko Ren\u2019s Field Notes",body:"Yomi-no-Kage is not a cavern beneath the earth; it is the thin reflection pooled inside every memory a person refuses to face. Step lightly upon its surface: whatever you buried in Utsushiyo stands waiting beneath your boots."},{id:20,title:"Chime-Keeper\u2019s Almanac of the Eclipse",regionId:2,author:"Shrine Observatory Log",body:"The sun vanished at the Hour of the Monkey and never fully returned. Since that afternoon, shadows in the courtyard point two degrees west of where the sky claims the light hangs\u2014as though the world itself flinched when the bell cracked."},{id:21,title:"Testimony of a Deserted Fire-Lancer",regionId:5,author:"Confession Left in a Tea House",body:"The commander in the black-gold armor never shouted once during the raid on Ashen Village. He moved from gate to gate like a shadow folding over snow. When a child dropped a wooden crane at his boots, he stopped\u2014and that was the night he vanished from the Palace."},{id:22,title:"The Ash Mask\u2019s Kiln Mark",regionId:7,author:"Smithy Fragment",body:"Ceramic mixed with bone-ash and quenched in cold pond water yields a mask that cannot be removed by ordinary force. Its wearer trades his past for stillness\u2014until someone speaks the name he tried to burn away."},{id:23,title:"Last Decree of the Undying Throne",regionId:8,author:"Kurogane Munetaka",body:"Let no bell toll for mourning while I hold this seat. If memory is the blade that cuts the living twice, then I will bear the weight of every forgotten grave alone beneath the Last Sun."}],jl=[{id:0,name:"Ashen Awakening",desc:"Begin the pilgrimage in the Ashen Village beneath Hotaru\u2019s cold-blue lantern."},{id:1,name:"Iron Deflection",desc:"Deflect an enemy strike with perfect timing to shatter their posture."},{id:2,name:"Warden of Bamboo",desc:"Defeat the Oni-Kabuto Warden in the Crimson Bamboo Expanse."},{id:3,name:"Fox of the Shrine",desc:"Defeat Kitsune-no-Kage and quiet the drowned nave of the Sunken Shrine."},{id:4,name:"Clockwork Fall",desc:"Defeat the Iron Shogunate Karakuri guarding the Shattered Shogunate vault."},{id:5,name:"Silent Snow",desc:"Defeat Yuki-no-Kenshi atop the Snowbound Pass in honorable combat."},{id:6,name:"Crimson Ideal",desc:"Defeat Lord Akatsuki amid the rain-lit rooftops of Thousand Lantern City."},{id:7,name:"Unseen Paths",desc:"Discover a hidden wall or secret chamber concealed from Imperial maps."},{id:8,name:"Keeper of Oaths",desc:"Complete any character side quest and honor a forgotten promise."},{id:9,name:"Last Sun Shattered",desc:"Defeat Kurogane Munetaka atop the Palace of the Last Sun and finish the campaign."},{id:10,name:"Archive of the Living",desc:"Uncover all twenty-four lore entries and environmental chronicles across the nine realms."},{id:11,name:"Unbroken Vigil",desc:"Complete every character side quest and recover the Seventh Seal beneath the Veil."}],ga=[{id:0,key:"ashen_awakening",title:"I. Ashen Awakening",subtitle:"The Ashen Village",chapterNum:1,regionId:0,emotionalMusic:!0,voiceClip:"cs_01",lines:[{portraitId:-1,speaker:"NARRATION",text:"Ash drifts like winter snow over charred torii gates. Twelve years of silence hang in the eaves where the dusk bell once swung.",cameraMood:"wide_establishing"},{portraitId:-1,speaker:"NARRATION",text:"A masked swordsman rises from the cinders, black-gold steel still warm in his grip. Beyond the broken gate, a single blue flame refuses to flicker.",cameraMood:"slow_pan"},{portraitId:1,speaker:"HOTARU",text:"You woke again, wanderer. Every time the wind turns west, your mask still smells of cedar smoke.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"The village is gone. Nothing left to guard.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"Not nothing. Ashes keep better records than ink. Look at your own hand\u2014you reached for the hilt before you even drew breath.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Six Solar Seals were stolen from the Shogunate. Until they are returned, the dead will not rest. That is enough reason to walk.",cameraMood:"low_dramatic"},{portraitId:1,speaker:"HOTARU",text:"Then carry my lantern along the road, Kagenori. Its flame holds no oil\u2014only the names the living were made to forget.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"Remember this before the mist takes us: when the sun forgets the living, the dead remember every oath.",cameraMood:"horizon_dawn"}]},{id:1,key:"kiln_of_forgotten_names",title:"II. The Kiln of Forgotten Names",subtitle:"The Ashen Village",chapterNum:1,regionId:0,emotionalMusic:!0,voiceClip:"cs_02",lines:[{portraitId:-1,speaker:"NARRATION",text:"Beside the collapsed village well lies the iron clapper of the old dusk bell, its metal blistered by heat far hotter than any hearth fire.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"Timber does not melt bronze like this. Whatever burned this parish brought furnace-fire.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"Listen closely when your thumb crosses the seam. Do you hear how it hums against your blade?",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Hoshikiri is only iron. Steel does not mourn.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"No\u2014but hands do. Your wrist flinched the moment the ash brushed your sleeve.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"...A survivor\u2019s habit. Keep your lantern close, Hotaru. The bamboo road ahead is watching us.",cameraMood:"wide_establishing"}]},{id:2,key:"lanterns_at_the_edge_of_mist",title:"III. Lanterns at the Edge of Mist",subtitle:"Crimson Bamboo Expanse",chapterNum:2,regionId:1,emotionalMusic:!0,voiceClip:"cs_03",lines:[{portraitId:-1,speaker:"NARRATION",text:"Rain ticks steadily off scarlet bamboo leaves. Beneath a lean-to of split cedar, a weathered samurai tends an iron kettle over dying coals.",cameraMood:"wide_establishing"},{portraitId:2,speaker:"TADASHI",text:"Sit by the brazier, ronin. Even cursed blades grow stiff in this drizzle, and I have no stomach left for fighting strangers before tea.",cameraMood:"over_shoulder"},{portraitId:0,speaker:"KAGENORI",text:"You wear the Iron Crane crest. Most of your clan fell twelve winters ago.",cameraMood:"confrontation_tight"},{portraitId:2,speaker:"TADASHI",text:"Most of the honest ones did. The rest of us learned how to stare at a kettle and pretend the steam is morning mist.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"Your hands tremble when the wind rattles the stalks, Tadashi. The cup is spilling.",cameraMood:"close_intimate"},{portraitId:2,speaker:"TADASHI",text:"A coward\u2019s hands always remember what his sword failed to protect. My brother marched toward the Blood-Moon ridge and never turned back.",cameraMood:"low_dramatic"},{portraitId:0,speaker:"KAGENORI",text:"If the road takes me to that field, I will look for his banner.",cameraMood:"over_shoulder"},{portraitId:2,speaker:"TADASHI",text:"Hmph. Careful with promises you make to old ghosts, masked man. Around here, oaths have a habit of collecting interest.",cameraMood:"slow_pan"}]},{id:3,key:"iron_beneath_the_stalks",title:"IV. Iron Beneath the Stalks",subtitle:"Crimson Bamboo Expanse",chapterNum:2,regionId:1,emotionalMusic:!1,voiceClip:"cs_04",lines:[{portraitId:-1,speaker:"NARRATION",text:"The Oni-Kabuto Warden collapses into the scarlet mud. Its horned visor splits in two, revealing an Imperial brass seal riveted inside the brow.",cameraMood:"low_dramatic"},{portraitId:0,speaker:"KAGENORI",text:"It bore the Shogun\u2019s own garrison mark. Why would a Kurogane gate-warden slaughter villagers trying to cross into the shrine road?",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"Look at the embers rising from its chest. Three names\u2014a weaver, a carpenter, a child who fed sparrows by the well.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"It called me a hound of Kurogane. Said it knew my draw.",cameraMood:"confrontation_tight"},{portraitId:1,speaker:"HOTARU",text:"Every sword school leaves a signature in the air, Kagenori. Even when the mind forgets, the shoulder remembers who taught it to cut.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Then the Sunken Shrine will give us answers. Lead on, Hotaru.",cameraMood:"wide_establishing"}]},{id:4,key:"the_forgotten_bell",title:"V. The Forgotten Bell",subtitle:"The Sunken Shrine",chapterNum:3,regionId:2,emotionalMusic:!0,voiceClip:"cs_05",lines:[{portraitId:-1,speaker:"NARRATION",text:"Knee-deep in black mirror-water, rows of granite memorial steles lean beneath pale lotus stems. A shrine maiden traces a finger across blank stone.",cameraMood:"wide_establishing"},{portraitId:3,speaker:"MIKO REN",text:"Look closely at the granite, traveler. Every carved name has been worn smooth\u2014not by rain, not by moss, but by silence.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Who were these people? Why do the spirits here weep instead of attacking?",cameraMood:"over_shoulder"},{portraitId:3,speaker:"MIKO REN",text:"Neighbors. Daughters. Rice-farmers. Soldiers who came home with no wars left to fight. They are not monsters\u2014they are civilians begging someone to speak their names aloud.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"When the Shogun struck the Solar Bell during the eclipse, he broke the ferryman\u2019s chime into six pieces.",cameraMood:"reflection_still"},{portraitId:3,speaker:"MIKO REN",text:"We stopped death, yes. And in exchange, the realm began paying in memory. First the distant cousins faded. Then the faces of our own dead.",cameraMood:"low_dramatic"},{portraitId:0,speaker:"KAGENORI",text:"You speak of the Eclipse as if you stood beneath the bell yourself.",cameraMood:"confrontation_tight"},{portraitId:3,speaker:"MIKO REN",text:"...Cleanse the drowned nave of Kitsune-no-Kage, swordsman. If you survive the water, I will show you my hands.",cameraMood:"slow_pan"}]},{id:5,key:"the_mask_cracks",title:"VI. The Mask Cracks",subtitle:"The Sunken Shrine",chapterNum:3,regionId:2,emotionalMusic:!0,voiceClip:"cs_06",lines:[{portraitId:-1,speaker:"NARRATION",text:"With Kitsune-no-Kage quieted, the shrine pond stills to polished obsidian. Miko Ren draws back her white sleeves, revealing twin burn scars shaped like ritual runes.",cameraMood:"reflection_still"},{portraitId:3,speaker:"MIKO REN",text:"Forgive me. Twelve years ago, I carved the Eclipse sigil onto the Imperial Bell-Hammer and stood beside Munetaka when he struck it.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"You were the shrine keeper. You knew what breaking the chime would do.",cameraMood:"confrontation_tight"},{portraitId:3,speaker:"MIKO REN",text:"My sister was dying of the blight. Her fever had already taken our mother\u2019s name from her tongue. I traded half the kingdom\u2019s grief for one more morning with her\u2014and left her hollow instead.",cameraMood:"close_intimate"},{portraitId:-1,speaker:"NARRATION",text:'Kagenori steps to the water\u2019s edge. For a heartbeat, his reflection wears no Ash Mask\u2014only a bloodied officer\u2019s brow\u2014and a distant sovereign voice echoes across the pond: "Kagetsuru."',cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"That voice... why did the water call me Shadow Crane? My own chest feels heavy, as if I stood beside that hammer too.",cameraMood:"low_dramatic"},{portraitId:3,speaker:"MIKO REN",text:"Go to the Shattered Shogunate vault, Kagenori. Do not trust the story the ash told you when you woke.",cameraMood:"slow_pan"}]},{id:6,key:"the_imperial_pyre",title:"VII. The Imperial Pyre",subtitle:"The Shattered Shogunate",chapterNum:4,regionId:3,emotionalMusic:!1,voiceClip:"cs_07",lines:[{portraitId:-1,speaker:"NARRATION",text:"Inside the cracked basalt archive of the Kurogane Dynasty, bronze scroll tubes lie scattered across ash-dusted flagstones.",cameraMood:"wide_establishing"},{portraitId:0,speaker:"KAGENORI",text:"This dispatch ledger... it is dated the night of the Eclipse. Ashen Village was not raided by yokai.",cameraMood:"over_shoulder"},{portraitId:0,speaker:"KAGENORI",text:"Imperial fire-lances ringed the valley at dusk. And at the bottom\u2014stamped in fresh cinnabar\u2014is the vermilion seal of Kurogane Munetaka himself.",cameraMood:"confrontation_tight"},{portraitId:1,speaker:"HOTARU",text:"Do not look away now, Kagenori. Read the next line aloud.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:'"To quench the First Solar Seal, forty-two living hearths must be offered before the eclipse recedes." ...He burned my home to forge the very seal I swore to restore.',cameraMood:"low_dramatic"},{portraitId:1,speaker:"HOTARU",text:"The flame in my lantern has been cold for twelve winters because it was lit from that pyre. Every name inside it died under Imperial banners.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"The line naming the field commander has been scraped off with a knife. Someone wanted that name buried even deeper than the village.",cameraMood:"reflection_still"},{portraitId:1,speaker:"HOTARU",text:"Keep walking, Kagenori. Truth does not stay scraped off forever.",cameraMood:"slow_pan"}]},{id:7,key:"clockwork_ghosts",title:"VIII. Clockwork Ghosts",subtitle:"The Shattered Shogunate",chapterNum:4,regionId:3,emotionalMusic:!1,voiceClip:"cs_08",lines:[{portraitId:-1,speaker:"NARRATION",text:"Steam hisses from the shattered chassis of the Iron Shogunate Karakuri. Inside its split chest, a brass wax cylinder spins slower and slower, rasping a twelve-year-old recording.",cameraMood:"low_dramatic"},{portraitId:5,speaker:"MUNETAKA",text:'"Seal the western road. Let no witness reach the capital. Kagetsuru has his orders."',cameraMood:"confrontation_tight"},{portraitId:0,speaker:"KAGENORI",text:"That name again. It called me defector when its furnace flared.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"Machines do not lie, and they do not forgive. It recognized the weight of your footsteps before your sword even cleared the scabbard.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"If I served him once, why would I wake in the ashes of the village he destroyed?",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"Perhaps because guilt is the one blade even the First Blade could not parry.",cameraMood:"slow_pan"}]},{id:8,key:"the_childs_wooden_crane",title:"IX. The Child\u2019s Wooden Crane",subtitle:"The Snowbound Pass",chapterNum:5,regionId:4,emotionalMusic:!0,voiceClip:"cs_09",lines:[{portraitId:-1,speaker:"NARRATION",text:"Above the cloudline, snow falls without sound. Beside a cairn of slate stones, a small translucent spirit kneels over a half-buried wooden origami crane.",cameraMood:"wide_establishing"},{portraitId:0,speaker:"KAGENORI",text:"Wait. Do not bolt into the drift. Here\u2014the wing is unbroken.",cameraMood:"close_intimate"},{portraitId:-1,speaker:"NARRATION",text:"Kagenori brushes frost from the carved cedar wings and sets the crane gently in the child\u2019s cupped palms. His gloved fingers hesitate over the bevel of the neck.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"It is only whittled cedar... yet my thumb remembers the exact notch beneath the wing. I folded these once. Before the smoke.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"See how the child\u2019s silhouette stopped shivering? Even a nameless spirit knows kindness when it is offered without fear.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Whatever I was under the Shogun\u2019s banner... I did not always hate the morning.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"Hold onto small kindnesses like this, Kagenori. Before the road ends, you will need an anchor heavier than steel.",cameraMood:"horizon_dawn"}]},{id:9,key:"oath_in_the_frost",title:"X. Oath in the Frost",subtitle:"The Snowbound Pass",chapterNum:5,regionId:4,emotionalMusic:!0,voiceClip:"cs_10",lines:[{portraitId:-1,speaker:"NARRATION",text:"Yuki-no-Kenshi lowers his frosted katana and sinks to one knee as the blizzard parts, revealing the distant orange glow of Thousand Lantern City below.",cameraMood:"wide_establishing"},{portraitId:-1,speaker:"YUKI-NO-KENSHI",text:"A clean deflection. Twelve winters of ice, and it took the Shadow Crane\u2019s own draw to thaw my fingers.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"You refused to cut down the refugees on this ridge. Why did you stay frozen here?",cameraMood:"over_shoulder"},{portraitId:-1,speaker:"YUKI-NO-KENSHI",text:"Because someone had to keep the pass open\u2014and because I wondered if you would ever climb back up this mountain without the Shogun\u2019s leash.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Tell me who I was, swordsman. Do not leave me with riddles.",cameraMood:"confrontation_tight"},{portraitId:-1,speaker:"YUKI-NO-KENSHI",text:"Ask the man in crimson waiting among the lanterns below. He remembers the night you broke your oath... and why.",cameraMood:"slow_pan"},{portraitId:-1,speaker:"NARRATION",text:"With a soft exhale, Yuki-no-Kenshi\u2019s armor crumbles into bright snow, leaving only his blade planted upright toward the valley.",cameraMood:"horizon_dawn"}]},{id:10,key:"ideologies_in_crimson",title:"XI. Ideologies in Crimson",subtitle:"Thousand Lantern City",chapterNum:6,regionId:5,emotionalMusic:!1,voiceClip:"cs_11",lines:[{portraitId:-1,speaker:"NARRATION",text:"Rain hisses over tiled roofs lit amber by rows of paper lanterns. Lord Akatsuki stands atop the canal bridge, crimson haori snapping in the wind.",cameraMood:"low_dramatic"},{portraitId:4,speaker:"LORD AKATSUKI",text:"Stop right there, courier. You carry restored Solar Seals at your belt like a monk bringing alms\u2014and you have no idea what you are feeding.",cameraMood:"confrontation_tight"},{portraitId:0,speaker:"KAGENORI",text:"You are the one shattering the Seals. Without them, the Veil collapses and Yomi-no-Kage swallows the living.",cameraMood:"confrontation_tight"},{portraitId:4,speaker:"LORD AKATSUKI",text:"Look down at the street, blind fool! Count how many doors open when the watchman calls the hour. Half these houses are empty!",cameraMood:"wide_establishing"},{portraitId:4,speaker:"LORD AKATSUKI",text:"Every Seal you rekindle siphons living townsfolk straight into Munetaka\u2019s Palace furnace\u2014the exact same way Ashen Village was burned to kindle the first!",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Then you are not an insurgent... you are trying to stop a second purge.",cameraMood:"over_shoulder"},{portraitId:4,speaker:"LORD AKATSUKI",text:"Words are cheap beneath a golden lie. If your blade truly serves the living, prove you have the strength to break the throne\u2014not patch its chains!",cameraMood:"low_dramatic"}]},{id:11,key:"silent_tea_after_rain",title:"XII. Silent Tea After Rain",subtitle:"Thousand Lantern City",chapterNum:6,regionId:5,emotionalMusic:!0,voiceClip:"cs_12",lines:[{portraitId:-1,speaker:"NARRATION",text:"The rain thins to mist. Warm orange paper lanterns drift slowly down the canal below the eaves as Kagenori, Hotaru, and Miko Ren share a quiet wooden veranda.",cameraMood:"wide_establishing"},{portraitId:1,speaker:"HOTARU",text:"Lord Akatsuki was never cruel. He simply refused to let another city pay the bill for the Shogun\u2019s grief.",cameraMood:"close_intimate"},{portraitId:3,speaker:"MIKO REN",text:"When I poured the bronze for the Eclipse ritual, Munetaka promised no living soul would ever suffer loss again. We both pretended the furnace ran on air.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"I fought Akatsuki to protect a lie I didn\u2019t even remember swearing. Every step closer to the Palace, the dead step back when I pass.",cameraMood:"over_shoulder"},{portraitId:0,speaker:"KAGENORI",text:"Tell me plainly, Hotaru. Why do the hollow spirits bow in terror when they see my mask?",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"Not here, Kagenori. Drink your tea while it is still warm. Beyond the canal lies the Blood-Moon Battlefield\u2014and there, the steel will speak for itself.",cameraMood:"slow_pan"},{portraitId:3,speaker:"MIKO REN",text:"Whatever waits for you under that red moon, do not mistake penance for despair. You are still holding the blade.",cameraMood:"horizon_dawn"}]},{id:12,key:"a_thousand_blades_remember",title:"XIII. A Thousand Blades Remember",subtitle:"Blood-Moon Battlefield",chapterNum:7,regionId:6,emotionalMusic:!1,voiceClip:"cs_13",lines:[{portraitId:-1,speaker:"NARRATION",text:"A swollen crimson moon hangs low over churned mud bristling with a thousand planted katana. As Kagenori walks the narrow causeway, every rusted hilt begins to hum.",cameraMood:"wide_establishing"},{portraitId:0,speaker:"KAGENORI",text:"Hoshikiri is vibrating so hard my teeth ache. These are not enemy weapons\u2014half these scabbards bear Iron Crane lacquer.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"They broke ranks the night of the Eclipse. They stood between the Imperial fire-lances and the road to Ashen Village.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Wait... I see the ridge in flashes. Black smoke. A banner falling into the creek. A voice shouting my name through the fire\u2014",cameraMood:"low_dramatic"},{portraitId:0,speaker:"KAGENORI",text:"My sword was already drawn. And it was wet before the first yokai ever crossed the Veil.",cameraMood:"reflection_still"},{portraitId:1,speaker:"HOTARU",text:"Look ahead to the stone bridge. Someone has been waiting there with the last piece of your memory.",cameraMood:"slow_pan"}]},{id:13,key:"tadashis_last_stand",title:"XIV. Tadashi\u2019s Last Stand",subtitle:"Blood-Moon Battlefield",chapterNum:7,regionId:6,emotionalMusic:!1,voiceClip:"cs_14",lines:[{portraitId:-1,speaker:"NARRATION",text:"At the mouth of the Veil bridge, hollow Imperial legionnaires surge from the crimson fog. Tadashi stands square in the arch, his brother\u2019s indigo sash knotted tight around his wrist.",cameraMood:"low_dramatic"},{portraitId:2,speaker:"TADASHI",text:"So the mask finally cracked, eh? Look at you\u2014standing tall under the red moon without flinching.",cameraMood:"confrontation_tight"},{portraitId:0,speaker:"KAGENORI",text:"Tadashi\u2014step back. There are too many. We hold the bridge together.",cameraMood:"over_shoulder"},{portraitId:2,speaker:"TADASHI",text:"Save your breath! You were Kagetsuru\u2014Munetaka\u2019s own First Blade. You led the march on Ashen Village, and my brother died trying to stop your column.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"...Then why are you standing between them and me instead of cutting me down?",cameraMood:"reflection_still"},{portraitId:2,speaker:"TADASHI",text:"Because you forged that Ash Mask to tear yourself away from him when nobody else had the spine to! You brought my brother\u2019s sash home. That squares our ledger.",cameraMood:"low_dramatic"},{portraitId:2,speaker:"TADASHI",text:"Now cross into the Veil before I lose my footing! Go finish what my brother started!",cameraMood:"confrontation_tight"},{portraitId:0,speaker:"KAGENORI",text:"I will not waste your courage, Tadashi. Keep the bridge\u2014I will break the Bell.",cameraMood:"wide_establishing"}]},{id:14,key:"the_shattered_oath",title:"XV. The Shattered Oath",subtitle:"Realm Beneath the Veil",chapterNum:8,regionId:7,emotionalMusic:!0,voiceClip:"cs_15",lines:[{portraitId:-1,speaker:"NARRATION",text:"Beneath the inverted sky of Yomi-no-Kage, every step sends pale blue ripples across endless dark water. Hotaru stops and lifts her lantern to Kagenori\u2019s face.",cameraMood:"reflection_still"},{portraitId:1,speaker:"HOTARU",text:"Look inside the glass, Kagenori. Not at the flame\u2014at the names drifting inside it.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"These aren\u2019t only the villagers. There are dates... troop movements... the sound of a child dropping a cedar crane at my boots.",cameraMood:"low_dramatic"},{portraitId:1,speaker:"HOTARU",text:"They are your own sealed memories. Twelve winters ago, you knelt in the smoking ruin of Ashen Village and tore your own past out so you could never obey Munetaka again.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"I am not a pilgrim, Kagenori. I am the bound oath-echo of Ashen Village itself\u2014tethered to your shadow until you could bear to remember what you did.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"No... my hands... the blood on Hoshikiri was never yokai blood. I was the torch.",cameraMood:"low_dramatic"},{portraitId:1,speaker:"HOTARU",text:"You were the torch\u2014and you were also the only soldier who threw down his crest and wept in the ashes. Both truths belong to you.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"Then give me back the weight of it, Hotaru. Every name. I will not hide behind ash any longer.",cameraMood:"horizon_dawn"}]},{id:15,key:"the_seventh_seal_truth",title:"XVI. The Seventh Seal",subtitle:"Realm Beneath the Veil",chapterNum:8,regionId:7,emotionalMusic:!0,voiceClip:"cs_16",lines:[{portraitId:-1,speaker:"NARRATION",text:"At the foot of the obsidian staircase leading up to the Palace, the still water shows two silhouettes: the First Blade Kagetsuru in lacquer armor, and the scarred wanderer Kagenori.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"Six Seals on the Shogun\u2019s altar. And the Seventh locked behind my own face.",cameraMood:"over_shoulder"},{portraitId:1,speaker:"HOTARU",text:"If you shatter the Last Sun above us, the Eclipse ends. Death will return to Utsushiyo\u2014and my lantern will go out with the morning.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"You will vanish.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"I will cross. Along with forty-two hearths, Tadashi\u2019s brother, and every quiet soul who waited twelve winters to hear their name spoken in daylight.",cameraMood:"horizon_dawn"},{portraitId:0,speaker:"KAGENORI",text:"Then I will carry your name first, Hotaru\u2014until the bell rings for us all.",cameraMood:"low_dramatic"}]},{id:16,key:"throne_of_the_last_sun",title:"XVII. Throne of the Last Sun",subtitle:"Palace of the Last Sun",chapterNum:9,regionId:8,emotionalMusic:!1,voiceClip:"cs_17",lines:[{portraitId:-1,speaker:"NARRATION",text:"Above the gilded courtyard hangs a fractured golden eclipse, frozen mid-collapse. Kurogane Munetaka rises from his lacquered seat beside the cracked Solar Bell.",cameraMood:"wide_establishing"},{portraitId:5,speaker:"MUNETAKA",text:"My Shadow Crane returns at last. Twelve winters I watched you wander in a beggar\u2019s mask, chasing ghosts I already buried for your sake.",cameraMood:"low_dramatic"},{portraitId:0,speaker:"KAGENORI",text:"You did not bury them, my lord. You locked them in the dark and fed the living to the furnace to keep the doors shut.",cameraMood:"confrontation_tight"},{portraitId:5,speaker:"MUNETAKA",text:"Look at the realm before the Eclipse\u2014plague, weeping mothers, empty cradles! A kingdom wrapped in a comforting lie is gentler than one forced to bleed over every grave.",cameraMood:"close_intimate"},{portraitId:5,speaker:"MUNETAKA",text:"Put away that borrowed guilt, Kagetsuru. Stand beside me as my First Blade once more, and no one in Utsushiyo will ever weep again.",cameraMood:"confrontation_tight"},{portraitId:0,speaker:"KAGENORI",text:"A peace that forgets the dead is only a prison for the living. You stole their grief because you could not bear your own.",cameraMood:"low_dramatic"},{portraitId:1,speaker:"HOTARU",text:"Strike the Bell, Kagenori. Not to silence it\u2014to let it finish the note it began twelve years ago.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"My oath to the Shogunate burned with Ashen Village. Draw your blade, Munetaka.",cameraMood:"confrontation_tight"}]},{id:17,key:"dawn_over_aokigahara",title:"XVIII. Dawn Over Aokigahara",subtitle:"Palace of the Last Sun",chapterNum:9,regionId:8,emotionalMusic:!0,voiceClip:"cs_18",lines:[{portraitId:-1,speaker:"NARRATION",text:"Hoshikiri cleaves the fractured golden eclipse. A single clear bronze note rolls across mountains, bamboo groves, drowned shrines, and lantern-lit canals.",cameraMood:"wide_establishing"},{portraitId:-1,speaker:"NARRATION",text:"The Ash Mask cracks down the center and falls away in pale dust. Hotaru\u2019s cold-blue flame lifts from her lantern, turning warm gold as it meets the first true sunrise in twelve years.",cameraMood:"horizon_dawn"},{portraitId:1,speaker:"HOTARU",text:"Listen... the Solar Bell rings in season once more. Down in the valley, people are waking with tears on their cheeks\u2014and names back on their tongues.",cameraMood:"close_intimate"},{portraitId:0,speaker:"KAGENORI",text:"It hurts to remember. Every face, every fire.",cameraMood:"close_intimate"},{portraitId:1,speaker:"HOTARU",text:"That ache is how you know they were loved. Thank you for walking all the way to morning, Kagenori.",cameraMood:"reflection_still"},{portraitId:0,speaker:"KAGENORI",text:"Rest well, Hotaru. We will carry the weight of morning\u2014together.",cameraMood:"horizon_dawn"},{portraitId:-1,speaker:"NARRATION",text:"Wind moves through the cedars of Aokigahara. For the first time in a decade, the ash settles\u2014and green shoots push through the black soil.",cameraMood:"wide_establishing"}]}],jc={0:{name:"Hotaru",title:"Blind Lantern-Bearer of the Ash",portraitId:1,greetings:["Your footsteps sound lighter than yesterday, Kagenori. The mist is giving way.","Hold near the blue flame if the road grows cold. It cannot warm your cloak, but it keeps the silence from taking your name.","Listen to the wind through the torii. Even charred cedar remembers the shape of the forest."],questLines:{start:"Three voices from Ashen Village are still pinned beneath the Oni-Kabuto Warden\u2019s helm in the scarlet bamboo. Bring them back to my lantern, Kagenori.",progress:"The Warden still guards the eastern grove. Do not rush his halberd\u2014wait for the iron chime before you deflect.",complete:"All three names are home inside the glass. Hear how quietly they burn now? Thank you, wanderer."},loreRemarks:["A lantern without oil is only a promise kept past dusk.","People think forgetting is mercy until they stand beside an empty chair and cannot remember whose laugh belonged to it.","Never be ashamed of the cedar crane in your pack. Hands that remember how to build are never wholly lost to steel."]},1:{name:"Tadashi",title:"Disgraced Samurai of the Iron Crane",portraitId:2,greetings:["Rain again. Sit down, ronin\u2014the kettle is hot even if the tea tastes like wet bark.","Still wearing that ash mask? Good. Means you haven\u2019t grown soft enough to smile for the Shogun.","Watch your footing past the bamboo. The mud remembers every man who slipped in it."],questLines:{start:"If your road carries you across the Blood-Moon Battlefield, keep an eye out for an indigo Iron Crane sash. My younger brother wore it the night he refused the purge order.",progress:"A thousand blades stand upright in that mud. Look near the broken standard\u2014my brother never dropped his spear even when his knees gave out.",complete:"That\u2019s his knot... clumsy double-hitch he learned from our father. You did an old coward a great kindness, Kagenori. Take this flask\u2014you\u2019ll need it at the Palace."},loreRemarks:["The Iron Crane clan used to guard the border roads before Munetaka turned us into jailers.","Lord Akatsuki? Stubborn bastard, sharp sword\u2014and the only noble left with eyes open.","When the time comes at the Veil bridge, don\u2019t look back. Just run straight through."]},2:{name:"Miko Ren",title:"Keeper of the Sunken Shrine",portraitId:3,greetings:["Tread softly on the cedar planks. The pond remembers every hurried step.","Each morning I wipe moss from the steles, though no ink can restore what the Eclipse erased.","Your spirit flame burns steadier now, traveler. The shrine water no longer recoils from your shadow."],questLines:{start:"Kitsune-no-Kage has nested in the drowned nave, twisting the prayers of the forgotten into snares. Cleanse the shrine, and I will hide nothing more from you.",progress:"Beware the fox\u2019s mirror illusions. Listen for the true chime beneath the water before you strike.",complete:"The nave is still at last. Look upon my scarred palms and know the truth: I helped strike the Eclipse Bell. Take my Spirit Blessing\u2014use it to undo what I began."},loreRemarks:["My sister still breathes in the inner sanctuary, yet when I speak her name she only tilts her head toward the window.","Master Genbei begged me to break the bell-hammer before the eclipse. I was too terrified of grief to listen.","Yomi-no-Kage is not an enemy realm. It was simply the quiet shore every soul was meant to reach at dusk."]},3:{name:"Mountain Hermit",title:"Exiled Smith of the Snowbound Pass",portraitId:-1,greetings:["Hmph. Another fool climbing above the clouds without a fur collar. Warm your knuckles by the charcoal.","I know the ring of folded obsidian steel when I hear it in a scabbard. That blade of yours was not bought from a peddler.","Up here the wind strips away titles. Only steel and honesty survive the crest."],questLines:{start:"Yuki-no-Kenshi still waits at the upper ridge, frozen in his own honor. Cross blades with him cleanly and let him rest\u2014do that, and I will temper your katana with Alpine Steel.",progress:"Do not fight Yuki-no-Kenshi with rage. Match his cadence, deflect his frost draw, and show him respect.",complete:"So the frost finally broke. Hand me Hoshikiri. There\u2014Alpine Steel along the edge. Now it will bite through Shogunate lacquer like dry reed."},loreRemarks:["Twelve winters ago, I saw refugees stumble over this pass while snow turned red behind them. Yuki-no-Kenshi stood alone so they could live.","The Shogun\u2019s master smith forged two things in secret that autumn: a black-gold katana, and a ceramic mask quenched in ash.","Steel does not choose its master, traveler. It only remembers whether the hand was steady."]},4:{name:"Lantern Courier",title:"Runner of Thousand Lantern City",portraitId:-1,greetings:["Keep your hood down, friend\u2014the Magistrate\u2019s watch hates anyone walking faster than a funeral.","Two thousand paper lanterns along the canal, and still half the addresses in my satchel belong to people no one admits knowing.","You smell of mountain snow and shrine incense. Must be a long road from wherever you started."],questLines:{start:"I dropped my sealed pouch on the upper canal roofs when the crimson patrols clashed with the Shogun\u2019s guard. Find those three Undelivered Lantern Letters for me\u2014families are waiting without knowing why.",progress:"Check the tiled eaves above the eastern sluice gate. The hemp twine glows faintly when the mist rises.",complete:"Every seal intact! By sunrise these three doors will finally know where their sons marched. Take this koku\u2014it\u2019s all I have, and worth twice as much to see ink mean something again."},loreRemarks:["Notice how the orange lanterns burn brightest on streets where nobody answers the knock? That\u2019s no accident.","Lord Akatsuki\u2019s runners never steal from the tea houses. They only tear down the Shogun\u2019s furnace ledgers.","If you make it up to the Palace, tell the bell-keeper the city is tired of eternal dusk."]}},eh=[{id:0,key:"shatter_the_sun",title:"Dawn Over Aokigahara",subtitle:"Ending I \u2014 The Shattered Eclipse",requirement:"Defeat Kurogane Munetaka and choose to shatter the Solar Bell of the Last Sun.",epilogueLines:[{portraitId:-1,speaker:"NARRATION",text:"With a single upward cut of Hoshikiri, the fractured golden eclipse splits apart. Bronze rain falls over the Palace courtyard as the twelve-year dusk finally breaks."},{portraitId:1,speaker:"HOTARU",text:"The weight is lifting, Kagenori. Across every province, the steles are remembering their letters\u2014and the dead are hearing their names called home."},{portraitId:0,speaker:"KAGENORI",text:"The Ash Mask is gone. For the first time since the fire, the morning air feels cold on my face."},{portraitId:1,speaker:"HOTARU",text:"Live well beneath the real sun. Do not let them forget what this dawn cost."},{portraitId:-1,speaker:"NARRATION",text:"In Thousand Lantern City, oil lamps are snuffed as true sunlight spills down the canals. At the Sunken Shrine, Miko Ren weeps beside her sister\u2019s peaceful grave\u2014grateful at last to remember her voice."}]},{id:1,key:"crown_of_ash",title:"The Quiet Eclipse",subtitle:"Ending II \u2014 Throne of Merciful Lies",requirement:"Defeat Kurogane Munetaka and choose to mend the Solar Seals, claiming the Undying Throne.",epilogueLines:[{portraitId:-1,speaker:"NARRATION",text:"You sheath Hoshikiri and press the Six Solar Seals back into the cracked bronze rim. The golden eclipse steadies, bathing the Palace in motionless amber."},{portraitId:5,speaker:"MUNETAKA",text:"So even my Shadow Crane could not bear the sound of a kingdom weeping... Sit upon the dais, Kagetsuru. Keep them safe from memory."},{portraitId:1,speaker:"HOTARU",text:"No... my flame is dimming without a dawn to meet it. If you close the Bell again, we will wander this twilight forever."},{portraitId:0,speaker:"KAGENORI",text:"Better one masked keeper in the dark than a realm torn open by grief. Rest, Hotaru\u2014I will carry the silence alone."},{portraitId:-1,speaker:"NARRATION",text:"No one dies in Utsushiyo that winter, nor the next. Lanterns glow warm over hollow streets, and nobody remembers why a lone black-gold swordsman sits motionless beneath a sun that never sets."}]},{id:2,key:"seventh_oath",title:"The Bell That Remembers Every Name",subtitle:"True Ending III \u2014 Oath of the Seventh Seal",requirement:"Recover the Seventh Seal beneath the Veil, complete at least six character side quests, and shatter the Last Sun.",epilogueLines:[{portraitId:-1,speaker:"NARRATION",text:"Before striking the Eclipse, you press the obsidian Seventh Seal against the cracked bronze of Amaterasu-no-Kagami. Instead of shattering into ruin, the Bell rings a complete, resonant dusk chime that bridges Utsushiyo and Yomi-no-Kage."},{portraitId:1,speaker:"HOTARU",text:"Every single name... not one lost to the river! Look, Kagenori\u2014the forty-two hearths of Ashen Village, Tadashi\u2019s brother, Yuki-no-Kenshi, even Ren\u2019s sister\u2014crossing together in warm gold light."},{portraitId:2,speaker:"TADASHI",text:"Heh... told you to break the Bell, didn\u2019t I? Look at that sunrise over the bamboo. Worth every bruised rib."},{portraitId:3,speaker:"MIKO REN",text:"The harmony is restored\u2014not by erasing death, nor by surrendering to despair, but by speaking every truth aloud."},{portraitId:0,speaker:"KAGENORI",text:"I was Kagetsuru, who brought fire to Ashen Village. And I am Kagenori, who walked its ashes home to morning. Neither name will be hidden again."},{portraitId:-1,speaker:"NARRATION",text:"Beside the unburned western torii of Ashen Village, a lone wanderer hangs a fresh wooden origami crane in the breeze. At dusk, the new bronze bell tolls once\u2014clear, unhurried, and remembered."}]}];function sn(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function mi(i,e=16){let t=sn(i),n=new Float32Array(e*e);for(let s=0;s<n.length;s++)n[s]=t();return function(r,a){let o=(r%1+1)%1*e,h=(a%1+1)%1*e,l=Math.floor(o)%e,c=Math.floor(h)%e,d=(l+1)%e,f=(c+1)%e,u=o-Math.floor(o),g=h-Math.floor(h),y=u*u*(3-2*u),m=g*g*(3-2*g),p=n[c*e+l],x=n[c*e+d],_=n[f*e+l],v=n[f*e+d],R=p+(x-p)*y,E=_+(v-_)*y;return R+(E-R)*m}}function rn(i){if(typeof document<"u"&&document.createElement){let e=document.createElement("canvas");return e.width=i,e.height=i,e}return{width:i,height:i,getContext:()=>null}}function Ot(i,e,t=!1,n=1,s=1){let r=new Zi(i);return r.wrapS=fn,r.wrapT=fn,r.repeat.set(n,s),r.anisotropy=e,r.colorSpace=t?_n:zt,r.needsUpdate=!0,r}function th(i,e){let{seed:t,baseColor:n,grainDark:s,grainLight:r,plankCount:a=4,lacquer:o=!1,soot:h=!1}=e,l=rn(i),c=l.getContext("2d");if(!c)return l;let d=sn(t),f=mi(t+17,16);c.fillStyle=n,c.fillRect(0,0,i,i);let u=Math.floor(i*1.4);for(let y=0;y<u;y++){let m=d()*i,p=.6+d()*1.8,x=d()>.55;c.strokeStyle=x?r:s,c.globalAlpha=o?.14+d()*.12:.18+d()*.25,c.lineWidth=p,c.beginPath();let _=1.5+d()*5,v=1+Math.floor(d()*3),R=d()*Math.PI*2;for(let E=0;E<=i;E+=Math.max(4,i/32)){let T=E/i,P=f(T*2,m/i)*4,W=m+Math.sin(T*Math.PI*2*v+R)*_+P;E===0?c.moveTo(E,W):c.lineTo(E,W)}c.stroke()}let g=o?1:3;for(let y=0;y<g;y++){let m=(.15+d()*.7)*i,p=(.15+d()*.7)*i,x=i*(.03+d()*.04),_=x*.45;c.globalAlpha=o?.15:.32,c.fillStyle=s,c.beginPath(),c.ellipse(m,p,x,_,(d()-.5)*.2,0,Math.PI*2),c.fill(),c.strokeStyle=r,c.lineWidth=1,c.beginPath(),c.ellipse(m,p,x*1.35,_*1.35,0,0,Math.PI*2),c.stroke()}if(a>0){c.globalAlpha=o?.22:.45;let y=i/a;for(let m=0;m<a;m++){let p=Math.floor(m*y);c.fillStyle="#0e0a08",c.fillRect(0,p,i,Math.max(1,i/180)),c.fillStyle=r,c.globalAlpha=.12,c.fillRect(0,p+Math.max(1,i/180),i,Math.max(1,i/220)),c.globalAlpha=o?.22:.45}}if(h)for(let y=0;y<18;y++){let m=d()*i,p=d()*i,x=i*(.08+d()*.18),_=c.createRadialGradient(m,p,0,m,p,x);_.addColorStop(0,"rgba(6, 5, 8, 0.45)"),_.addColorStop(1,"rgba(6, 5, 8, 0)"),c.globalAlpha=1,c.fillStyle=_,c.fillRect(m-x,p-x,x*2,x*2)}else if(o){let y=c.createLinearGradient(0,0,i,i);y.addColorStop(0,"rgba(255, 195, 165, 0.10)"),y.addColorStop(.5,"rgba(120, 12, 8, 0.08)"),y.addColorStop(1,"rgba(255, 210, 180, 0.12)"),c.globalAlpha=1,c.fillStyle=y,c.fillRect(0,0,i,i)}return c.globalAlpha=1,l}function ed(i,e=!1){let t=rn(i),n=t.getContext("2d");if(!n)return t;let s=sn(404);n.fillStyle=e?"#222222":"#2a2b30",n.fillRect(0,0,i,i);let r=4,a=i/r,o=Math.max(2,Math.floor(i*.014));for(let l=0;l<r;l++){let c=2+l%2,d=l%2*(i/(c*2)),f=i/c;for(let u=-1;u<=c;u++){let g=u*f+d,y=l*a,m=Math.floor((e?155:74)+(s()-.5)*34),p=Math.floor((s()-.5)*10);n.fillStyle=e?`rgb(${m},${m},${m})`:`rgb(${m+p},${m+2},${m+6})`,n.fillRect(g+o,y+o,f-o*2,a-o*2),n.fillStyle=e?"rgba(235,235,235,0.28)":"rgba(180,185,195,0.14)",n.fillRect(g+o,y+o,f-o*2,Math.max(1,o)),n.fillStyle=e?"rgba(40,40,40,0.4)":"rgba(14,15,18,0.28)",n.fillRect(g+o,y+a-o*2,f-o*2,Math.max(1,o))}}let h=Math.floor(i*3.5);for(let l=0;l<h;l++){let c=s()*i,d=s()*i,f=.6+s()*2.2,u=s()>.45;e?n.fillStyle=u?"rgba(40,40,40,0.22)":"rgba(235,235,235,0.18)":n.fillStyle=u?"rgba(16,18,22,0.22)":"rgba(150,156,162,0.14)",n.fillRect(c,d,f,f)}n.strokeStyle=e?"rgba(15,15,15,0.75)":"rgba(15,16,20,0.55)",n.lineWidth=Math.max(1,i/280);for(let l=0;l<10;l++){let c=s()*i,d=s()*i;n.beginPath(),n.moveTo(c,d);for(let f=0;f<5;f++)c+=(s()-.5)*i*.14,d+=(s()-.5)*i*.14,n.lineTo(c,d);n.stroke()}if(!e)for(let l=0;l<16;l++){let c=s()*i,d=s()*i,f=i*(.03+s()*.06),u=n.createRadialGradient(c,d,0,c,d,f);u.addColorStop(0,"rgba(48, 72, 42, 0.34)"),u.addColorStop(1,"rgba(48, 72, 42, 0)"),n.fillStyle=u,n.fillRect(c-f,d-f,f*2,f*2)}return t}function Lg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(909);t.fillStyle="#1f221d",t.fillRect(0,0,i,i);let s=6,r=6,a=i/r,o=i/s;for(let h=0;h<s;h++)for(let l=0;l<r;l++){let c=(l+.5+h%2*.35+(n()-.5)*.16)*a,d=(h+.5+(n()-.5)*.16)*o,f=a*(.36+n()*.09),u=o*(.34+n()*.09),g=72+Math.floor(n()*44),y=Math.floor((n()-.5)*14),m=(p,x)=>{let _=t.createRadialGradient(p-f*.25,x-u*.25,f*.1,p,x,Math.max(f,u));_.addColorStop(0,`rgb(${g+24+y},${g+22},${g+20-y})`),_.addColorStop(.75,`rgb(${g+y},${g},${g-y})`),_.addColorStop(1,`rgb(${g-24},${g-24},${g-22})`),t.fillStyle=_,t.beginPath(),t.ellipse(p,x,f,u,(n()-.5)*.4,0,Math.PI*2),t.fill()};m(c,d),c+f>i&&m(c-i,d),c-f<0&&m(c+i,d),d+u>i&&m(c,d-i),d-u<0&&m(c,d+i)}for(let h=0;h<i*1.4;h++){let l=n()*i,c=n()*i;t.fillStyle=n()>.5?"rgba(54, 84, 46, 0.24)":"rgba(20, 22, 24, 0.22)",t.fillRect(l,c,2,2)}return e}function Dg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(1337),s=mi(1338,16),r=t.createImageData(i,i),a=r.data;for(let o=0;o<i;o++){let h=o/i;for(let l=0;l<i;l++){let c=l/i,d=s(c,h),f=s(c*3,h*3),u=s(c*7,h*7),g=d*.55+f*.3+u*.15,y=Math.floor(34+g*44),m=(o*i+l)*4;a[m]=y+4,a[m+1]=y+2,a[m+2]=y+3,a[m+3]=255}}t.putImageData(r,0,0);for(let o=0;o<24;o++){let h=n()*i,l=n()*i,c=i*(.05+n()*.14),d=t.createRadialGradient(h,l,0,h,l,c);d.addColorStop(0,"rgba(135, 132, 136, 0.24)"),d.addColorStop(1,"rgba(135, 132, 136, 0)"),t.fillStyle=d,t.fillRect(h-c,l-c,c*2,c*2)}for(let o=0;o<Math.floor(i*.22);o++){let h=n()*i,l=n()*i;t.fillStyle=n()>.4?"rgba(255, 102, 34, 0.65)":"rgba(255, 180, 75, 0.55)",t.fillRect(h,l,1.8,1.8)}return e}function Ug(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(2025),s=mi(2026,16),r=t.createImageData(i,i),a=r.data;for(let o=0;o<i;o++){let h=o/i;for(let l=0;l<i;l++){let c=l/i,d=s(c*2,h*1.2)*.65+s(c*5,h*5)*.35,f=216+Math.floor(d*34),u=(o*i+l)*4;a[u]=Math.min(255,f-4),a[u+1]=Math.min(255,f+1),a[u+2]=Math.min(255,f+10),a[u+3]=255}}t.putImageData(r,0,0),t.strokeStyle="rgba(168, 192, 224, 0.22)",t.lineWidth=Math.max(1,i/90);for(let o=0;o<18;o++){let h=n()*i;t.beginPath();for(let l=0;l<=i;l+=i/16){let c=h+Math.sin(l/i*Math.PI*2+o)*(i*.03);l===0?t.moveTo(l,c):t.lineTo(l,c)}t.stroke()}for(let o=0;o<Math.floor(i*1.1);o++){let h=n()*i,l=n()*i;t.fillStyle=n()>.3?"rgba(255, 255, 255, 0.9)":"rgba(205, 235, 255, 0.85)",t.fillRect(h,l,1.5,1.5)}return e}function Ng(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(3141),s=t.createLinearGradient(0,0,i,0);s.addColorStop(0,"#9aa88a"),s.addColorStop(.25,"#cfd8be"),s.addColorStop(.55,"#eef3e0"),s.addColorStop(.85,"#b6c2a4"),s.addColorStop(1,"#9aa88a"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<i*.9;a++){let o=n()*i;t.fillStyle=n()>.5?"rgba(255,255,255,0.14)":"rgba(40,52,32,0.16)",t.fillRect(o,0,1+n()*1.5,i)}let r=4;for(let a=0;a<r;a++){let o=Math.floor((a+.5)*(i/r)),h=Math.max(3,Math.floor(i*.025));t.fillStyle="rgba(35, 42, 28, 0.65)",t.fillRect(0,o-h,i,h),t.fillStyle="rgba(245, 245, 225, 0.55)",t.fillRect(0,o,i,Math.max(2,Math.floor(h*.65))),t.fillStyle="rgba(30, 36, 24, 0.35)",t.fillRect(0,o+Math.floor(h*.65),i,Math.max(1,Math.floor(h*.45)))}return e}function Bg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(5505);t.fillStyle="#c5b27a",t.fillRect(0,0,i,i);let s=Math.max(2,Math.floor(i/96));for(let o=0;o<i;o+=s){let h=(n()-.5)*18;t.fillStyle=`rgb(${Math.floor(194+h)}, ${Math.floor(176+h)}, ${Math.floor(120+h)})`,t.fillRect(0,o,i,s),t.fillStyle="rgba(92, 78, 42, 0.18)",t.fillRect(0,o,i,1)}t.fillStyle="rgba(110, 96, 52, 0.14)";for(let o=0;o<i;o+=Math.max(4,Math.floor(i/32)))t.fillRect(o,0,1,i);let r=Math.max(6,Math.floor(i*.065));t.fillStyle="#1d222e",t.fillRect(0,0,i,r),t.fillRect(0,i-r,i,r),t.strokeStyle="rgba(196, 158, 72, 0.45)",t.lineWidth=1;let a=Math.max(8,Math.floor(r*.9));for(let o=0;o<i;o+=a)t.strokeRect(o+2,2,a-4,r-4),t.strokeRect(o+2,i-r+2,a-4,r-4);return e}function Hg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(7777),s=t.createLinearGradient(0,0,i,i);s.addColorStop(0,"#a87d28"),s.addColorStop(.35,"#e8c258"),s.addColorStop(.65,"#cfa037"),s.addColorStop(1,"#f4d576"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let o=0;o<i;o++){let h=n()*i;t.fillStyle=n()>.5?"rgba(255,248,210,0.12)":"rgba(92,62,12,0.14)",t.fillRect(0,h,i,1)}let r=i/8;t.lineWidth=Math.max(1.2,i/180);for(let o=-1;o<=9;o++)for(let h=-1;h<=9;h++){let l=h*r+o%2*(r*.5),c=o*(r*.5);for(let d=3;d>=1;d--){let f=r*.46*(d/3);t.strokeStyle=d===3?"rgba(96, 62, 10, 0.55)":"rgba(255, 240, 175, 0.55)",t.beginPath(),t.arc(l,c,f,Math.PI,Math.PI*2),t.stroke()}}let a=Math.max(4,i*.04);return t.strokeStyle="rgba(84, 52, 8, 0.65)",t.lineWidth=a*.4,t.strokeRect(a,a,i-a*2,i-a*2),e}function Og(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=mi(8801,16),s=mi(8802,32),r=t.createImageData(i,i),a=r.data,o=(l,c)=>{let d=Math.sin((l*4+c*2)*Math.PI*2)*.25,f=Math.cos((l*3-c*5)*Math.PI*2)*.2,u=n(l*2,c*2)*.35+s(l*4,c*4)*.2;return d+f+u},h=1/i;for(let l=0;l<i;l++){let c=l/i;for(let d=0;d<i;d++){let f=d/i,u=o(f-h,c),g=o(f+h,c),y=o(f,c-h),m=o(f,c+h),p=(u-g)*2.2,x=(y-m)*2.2,_=1,v=1/Math.sqrt(p*p+x*x+_*_),R=(l*i+d)*4;a[R]=Math.floor((p*v*.5+.5)*255),a[R+1]=Math.floor((x*v*.5+.5)*255),a[R+2]=Math.floor((_*v*.5+.5)*255),a[R+3]=255}}return t.putImageData(r,0,0),e}function Fg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(6661),s=mi(6662,16),r=t.createImageData(i,i),a=r.data;for(let o=0;o<i;o++){let h=o/i;for(let l=0;l<i;l++){let c=l/i,d=s(c*2,h*2)*.6+s(c*6,h*6)*.4,f=(o*i+l)*4;a[f]=Math.floor(12+d*24),a[f+1]=Math.floor(10+d*20),a[f+2]=Math.floor(20+d*38),a[f+3]=255}}t.putImageData(r,0,0);for(let o=0;o<22;o++){let h=n()*i,l=n()*i;t.strokeStyle=n()>.35?"rgba(130, 95, 220, 0.32)":"rgba(85, 200, 255, 0.28)",t.lineWidth=.8+n()*1.4,t.beginPath(),t.moveTo(h,l);for(let c=0;c<4;c++)h+=(n()-.5)*i*.25,l+=(n()-.5)*i*.25,t.lineTo(h,l);t.stroke()}return e}function Gg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(9911),s=mi(9912,16),r=t.createImageData(i,i),a=r.data;for(let o=0;o<i;o++){let h=o/i;for(let l=0;l<i;l++){let c=l/i,d=s(c*2,h*2),f=s(c*5,h*5),u=d*.65+f*.35,g=Math.max(0,u-.54)*2.1,y=(o*i+l)*4;a[y]=Math.min(255,Math.floor(42+u*28+g*85)),a[y+1]=Math.floor(26+u*18),a[y+2]=Math.floor(24+u*16),a[y+3]=255}}t.putImageData(r,0,0);for(let o=0;o<14;o++){let h=n()*i,l=n()*i,c=i*(.04+n()*.11),d=t.createRadialGradient(h,l,0,h,l,c);d.addColorStop(0,"rgba(92, 12, 16, 0.45)"),d.addColorStop(1,"rgba(92, 12, 16, 0)"),t.fillStyle=d,t.fillRect(h-c,l-c,c*2,c*2)}return e}function zg(i){let e=rn(i),t=e.getContext("2d");if(!t)return e;let n=sn(1212),s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#f2b862"),s.addColorStop(.5,"#fff0cc"),s.addColorStop(1,"#e8a24b"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let o=0;o<i*1.1;o++){let h=n()*i,l=n()*i,c=4+n()*14,d=n()*Math.PI*2;t.strokeStyle=n()>.5?"rgba(255,255,245,0.35)":"rgba(185,130,68,0.22)",t.lineWidth=.8,t.beginPath(),t.moveTo(h,l),t.lineTo(h+Math.cos(d)*c,l+Math.sin(d)*c),t.stroke()}let r=10;for(let o=0;o<r;o++){let h=Math.floor((o+.5)*(i/r));t.fillStyle="rgba(72, 34, 14, 0.45)",t.fillRect(0,h,i,Math.max(1.5,i/140))}let a=Math.floor(i*.08);return t.fillStyle="rgba(162, 26, 20, 0.72)",t.fillRect(0,0,i,a),t.fillRect(0,i-a,i,a),t.strokeStyle="rgba(130, 22, 16, 0.65)",t.lineWidth=Math.max(2,i/64),t.beginPath(),t.arc(i*.5,i*.5,i*.16,0,Math.PI*2),t.stroke(),t.beginPath(),t.arc(i*.5,i*.5,i*.08,0,Math.PI*2),t.stroke(),e}function nh(i=2){let e=Math.max(0,Math.min(3,Math.floor(i))),t=e===0?128:e===1?256:512,n=e===0?1:e===1?2:e===2?4:8;return{wood:Ot(th(t,{seed:101,baseColor:"#6d4c34",grainDark:"#472f1e",grainLight:"#8e6748",plankCount:4}),n),woodDark:Ot(th(t,{seed:102,baseColor:"#2a201b",grainDark:"#120d0a",grainLight:"#46372e",plankCount:4,soot:!0}),n),vermilion:Ot(th(t,{seed:103,baseColor:"#b9261b",grainDark:"#7c140e",grainLight:"#df4634",plankCount:2,lacquer:!0}),n),stone:Ot(ed(t,!1),n),stoneBump:Ot(ed(t,!0),n,!0),cobble:Ot(Lg(t),n),ashGround:Ot(Dg(t),n),snow:Ot(Ug(t),n),bamboo:Ot(Ng(t),n),tatami:Ot(Bg(t),n),goldFiligree:Ot(Hg(t),n),waterNormal:Ot(Og(t),n,!0),obsidian:Ot(Fg(t),n),bloodGround:Ot(Gg(t),n),paperLantern:Ot(zg(t),n)}}function ih(i){if(i)for(let e of Object.keys(i)){let t=i[e];t&&typeof t.dispose=="function"&&t.dispose()}}function gi(i){let e=i>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Jn(i,e,t){return i<e?e:i>t?t:i}function Bs(i,e,t){let n=Jn((t-i)/(e-i),0,1);return n*n*(3-2*n)}var ya=["The Ashen Village","Crimson Bamboo Expanse","The Sunken Shrine","The Shattered Shogunate","The Snowbound Pass","Thousand Lantern City","Blood-Moon Battlefield","Realm Beneath the Veil","Palace of the Last Sun"],xa={minX:-62,maxX:62,minZ:-52,maxZ:52},_a=class{constructor(e,t){this.scene=e,this.renderer=t,this.regionId=-1,this.regionGroup=null,this.bossGateLocked=!1,this.bossArena=null,this.settings=this._normalizeSettings({quality:2}),this.textures=nh(this.settings.quality),this._heightFn=()=>0,this._colliders=[],this._interactables=[],this._enemySpawns=[],this._spawns={},this._secretWalls=new Map,this._dirLight=null,this._hemiLight=null,this._flickerLights=[],this._animatedBanners=[],this._animatedLanterns=[],this._floatingProps=[],this._pickupMeshes=[],this._waterMaterials=[],this._swayInstanced=[],this._foliageInstanced=[],this._particleSystems=[],this._debrisPieces=[],this._bossBarrierGroup=null,this._celestialProps=[],this._fogConfig=null,this._tmpMatrix=new Ye,this._tmpPos=new A,this._tmpQuat=new Jt,this._tmpScale=new A,this._tmpEuler=new Ht,this._debrisDummyPos=new A}_normalizeSettings(e){let t=2;typeof e=="number"?t=Jn(Math.floor(e),0,3):typeof e=="string"?t={low:0,medium:1,high:2,ultra:3}[e.toLowerCase()]??2:e&&typeof e=="object"&&(typeof e.quality=="number"?t=Jn(Math.floor(e.quality),0,3):typeof e.preset=="string"&&(t={low:0,medium:1,high:2,ultra:3}[e.preset.toLowerCase()]??2));let n=[{shadowMapSize:512,shadows:!1,particleScale:.35,foliageScale:.45,fogScale:1.15,exposure:1.05},{shadowMapSize:1024,shadows:!0,particleScale:.65,foliageScale:.72,fogScale:1.05,exposure:1.08},{shadowMapSize:1024,shadows:!0,particleScale:1,foliageScale:1,fogScale:1,exposure:1.1},{shadowMapSize:2048,shadows:!0,particleScale:1,foliageScale:1,fogScale:.92,exposure:1.12}][t],s=e&&typeof e=="object"?e:{};return{quality:t,shadowMapSize:s.shadowMapSize??n.shadowMapSize,shadows:s.shadows??n.shadows,particleScale:Jn(s.particleScale??s.particles??n.particleScale,.1,1),foliageScale:Jn(s.foliageScale??s.foliageDensity??n.foliageScale,.25,1),fogEnabled:s.fog??!0,fogScale:s.fogScale??n.fogScale,exposure:s.toneMappingExposure??s.exposure??n.exposure}}_unloadRegion(){if(this.regionGroup){let e=new Set,t=new Set;this.regionGroup.traverse(n=>{if(n.geometry&&!e.has(n.geometry)&&(n.geometry.dispose(),e.add(n.geometry)),n.material){let s=Array.isArray(n.material)?n.material:[n.material];for(let r of s)r&&!t.has(r)&&(r.userData&&r.userData.ownedMap&&r.map&&r.map.dispose(),r.userData&&r.userData.ownedNormalMap&&r.normalMap&&r.normalMap.dispose(),r.dispose(),t.add(r))}}),this.scene.remove(this.regionGroup),this.regionGroup=null}this._colliders=[],this._interactables=[],this._enemySpawns=[],this._spawns={},this._secretWalls.clear(),this._dirLight=null,this._hemiLight=null,this._flickerLights=[],this._animatedBanners=[],this._animatedLanterns=[],this._floatingProps=[],this._pickupMeshes=[],this._waterMaterials=[],this._swayInstanced=[],this._foliageInstanced=[],this._particleSystems=[],this._debrisPieces=[],this._bossBarrierGroup=null,this._celestialProps=[],this._fogConfig=null,this.bossArena=null,this.bossGateLocked=!1}loadRegion(e,t){let n=Jn(Math.floor(e??0),0,8);if(t!==void 0){let a=this._normalizeSettings(t);a.quality!==this.settings.quality&&(ih(this.textures),this.textures=nh(a.quality)),this.settings=a}switch(this._unloadRegion(),this.regionId=n,this.regionGroup=new ce,this.regionGroup.name=`Region_${n}_${ya[n]}`,this.scene.add(this.regionGroup),n){case 0:this._buildRegion0AshenVillage();break;case 1:this._buildRegion1CrimsonBamboo();break;case 2:this._buildRegion2SunkenShrine();break;case 3:this._buildRegion3ShatteredShogunate();break;case 4:this._buildRegion4SnowboundPass();break;case 5:this._buildRegion5ThousandLanternCity();break;case 6:this._buildRegion6BloodMoonBattlefield();break;case 7:this._buildRegion7YomiNoKage();break;case 8:this._buildRegion8PalaceOfTheLastSun();break}this._addRegionPortals(n);let s=this.getGroundHeight(this._spawns.start?.x??-42,this._spawns.start?.z??0);this._spawns.start?this._spawns.start.y=this.getGroundHeight(this._spawns.start.x,this._spawns.start.z):this._spawns.start={x:-42,y:s,z:0,yaw:Math.PI/2},this._spawns.west={x:-50,y:this.getGroundHeight(-50,0),z:0,yaw:Math.PI/2},this._spawns.east={x:50,y:this.getGroundHeight(50,0),z:0,yaw:-Math.PI/2};let r=this._interactables.find(a=>a.type==="hokora");if(r){let a=r.x,o=r.z+3.6;this._spawns.hokora={x:a,y:this.getGroundHeight(a,o),z:o,yaw:Math.PI}}else this._spawns.hokora={...this._spawns.start};if(this.bossArena){let a=this.bossArena.center.x-Math.max(8,this.bossArena.radius*.55),o=this.bossArena.center.z;this._spawns.boss={x:a,y:this.getGroundHeight(a,o),z:o,yaw:Math.PI/2}}else this._spawns.boss={...this._spawns.start};return this.applyGraphicsSettings(this.settings),this.regionId}applyGraphicsSettings(e){e!==void 0&&(this.settings=this._normalizeSettings(e));let t=this.settings;this.renderer&&(this.renderer.shadowMap&&(this.renderer.shadowMap.enabled=!!t.shadows,this.renderer.shadowMap.needsUpdate=!0),typeof this.renderer.toneMappingExposure=="number"&&(this.renderer.toneMappingExposure=t.exposure)),this._dirLight&&(this._dirLight.castShadow=!!t.shadows,this._dirLight.shadow&&this._dirLight.shadow.mapSize&&this._dirLight.shadow.mapSize.width!==t.shadowMapSize&&(this._dirLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this._dirLight.shadow.map&&(this._dirLight.shadow.map.dispose(),this._dirLight.shadow.map=null))),this._fogConfig&&(t.fogEnabled?this.scene.fog=new Br(this._fogConfig.color,this._fogConfig.density*t.fogScale):this.scene.fog=null);for(let n of this._foliageInstanced)n.mesh.count=Math.max(1,Math.floor(n.maxCount*t.foliageScale));for(let n of this._swayInstanced)n.mesh.count=Math.max(1,Math.floor(n.maxCount*t.foliageScale));for(let n of this._particleSystems){let s=Math.max(8,Math.floor(n.maxCount*t.particleScale));n.points.geometry.setDrawRange(0,s)}}getGroundHeight(e,t){return this._heightFn(e,t)}resolveCollision(e,t=.65){let n=!1,s=0,r=0,a=xa.minX+t,o=xa.maxX-t,h=xa.minZ+t,l=xa.maxZ-t;e.x<a?(e.x=a,s+=1,n=!0):e.x>o&&(e.x=o,s-=1,n=!0),e.z<h?(e.z=h,r+=1,n=!0):e.z>l&&(e.z=l,r-=1,n=!0);for(let d=0;d<this._colliders.length;d++){let f=this._colliders[d];if(f.active){if(f.type==="box"){let u=f.w*.5,g=f.d*.5,y=Jn(e.x,f.x-u,f.x+u),m=Jn(e.z,f.z-g,f.z+g),p=e.x-y,x=e.z-m,_=p*p+x*x;if(_<t*t)if(n=!0,_>1e-6){let v=Math.sqrt(_),R=t-v,E=p/v,T=x/v;e.x+=E*R,e.z+=T*R,s+=E,r+=T}else{let v=u+t-Math.abs(e.x-f.x),R=g+t-Math.abs(e.z-f.z);if(v<R){let E=e.x>=f.x?1:-1;e.x+=E*v,s+=E}else{let E=e.z>=f.z?1:-1;e.z+=E*R,r+=E}}}else if(f.type==="circle"){let u=e.x-f.x,g=e.z-f.z,y=f.r+t,m=u*u+g*g;if(m<y*y){n=!0;let p=Math.sqrt(m)||.001,x=u/p,_=g/p,v=y-p;e.x+=x*v,e.z+=_*v,s+=x,r+=_}}}}if(this.bossGateLocked&&this.bossArena){let d=this.bossArena.center.x,f=this.bossArena.center.z,u=Math.max(2,this.bossArena.radius-t),g=e.x-d,y=e.z-f,m=Math.sqrt(g*g+y*y);if(m>u){n=!0;let p=g/(m||1),x=y/(m||1);e.x=d+p*u,e.z=f+x*u,s-=p,r-=x}}let c=Math.hypot(s,r);return{collided:n,wallNormal:c>1e-5?{x:s/c,z:r/c}:{x:0,z:0}}}getInteractables(){return this._interactables}breakSecretWall(e){let t=this._secretWalls.get(e);if(!t||t.broken)return!1;t.broken=!0,t.collider&&(t.collider.active=!1),t.interactable&&(t.interactable.collected=!0),t.group&&(t.group.visible=!1);let n=gi(800+e*37),s=new Ps(.45,0),r=new Te({map:this.textures.obsidian,color:2498618,roughness:.4,metalness:.3,emissive:3874670,emissiveIntensity:.4});for(let a=0;a<16;a++){let o=new ee(s,r);o.position.set(t.x+(n()-.5)*t.w*.85,t.y+.5+n()*t.h*.8,t.z+(n()-.5)*1.4),o.scale.setScalar(.5+n()*.9),this.regionGroup.add(o),this._debrisPieces.push({mesh:o,vx:(n()-.5)*7.5,vy:2.5+n()*5.5,vz:(n()-.5)*7.5,rx:(n()-.5)*8,ry:(n()-.5)*8,life:3.2})}return!0}setBossGateLocked(e){this.bossGateLocked=!!e,this._bossBarrierGroup&&(this._bossBarrierGroup.visible=this.bossGateLocked)}getEnemySpawns(){return this._enemySpawns}getPlayerSpawn(e="start"){let t=this._spawns[e]||this._spawns.start||{x:-42,y:0,z:0,yaw:Math.PI/2};return{x:t.x,y:t.y,z:t.z,yaw:t.yaw}}getBossArena(){return this.bossArena?{center:{x:this.bossArena.center.x,z:this.bossArena.center.z},radius:this.bossArena.radius,bossId:this.bossArena.bossId}:null}getStats(){let e=0;this.regionGroup&&this.regionGroup.traverse(()=>{e++});let t=this.renderer&&this.renderer.info&&this.renderer.info.render?this.renderer.info.render:{calls:0,triangles:0};return{drawCalls:t.calls,triangles:t.triangles,objectCount:e,regionId:this.regionId}}update(e,t,n){let s=Math.min(e||.016,.05),r=t??performance.now()*.001;for(let h=0;h<this._flickerLights.length;h++){let l=this._flickerLights[h],c=Math.sin(r*7.3+l.phase)*.14+Math.sin(r*17.1+l.phase*2.1)*.07;l.light.intensity=l.baseIntensity*(1+c),l.flame&&(l.flame.scale.y=.85+Math.sin(r*11+l.phase)*.22,l.flame.rotation.y=r*2.2+l.phase)}for(let h=0;h<this._animatedBanners.length;h++){let l=this._animatedBanners[h];l.mesh.rotation.z=l.baseRotZ+Math.sin(r*2.8+l.phase)*.12,l.mesh.rotation.x=Math.cos(r*2.1+l.phase)*.08}for(let h=0;h<this._animatedLanterns.length;h++){let l=this._animatedLanterns[h];l.mesh.rotation.z=Math.sin(r*1.9+l.phase)*.14,l.mesh.rotation.x=Math.cos(r*1.4+l.phase)*.08}for(let h=0;h<this._waterMaterials.length;h++){let l=this._waterMaterials[h];l.normalMap&&(l.normalMap.offset.x=r*.028%1,l.normalMap.offset.y=r*.019%1)}for(let h=0;h<this._floatingProps.length;h++){let l=this._floatingProps[h];l.mesh.position.y=l.baseY+Math.sin(r*l.speed+l.phase)*l.amp,l.rotSpeed&&(l.mesh.rotation.y+=l.rotSpeed*s)}for(let h=0;h<this._pickupMeshes.length;h++){let l=this._pickupMeshes[h];if(l.interactable.collected){l.mesh.visible=!1;continue}l.mesh.position.y=l.baseY+Math.sin(r*2.6+l.phase)*.22,l.mesh.rotation.y=r*1.5+l.phase}for(let h=0;h<this._swayInstanced.length;h++){let l=this._swayInstanced[h],c=l.mesh.count;for(let d=0;d<c;d++){l.baseMatrices[d].decompose(this._tmpPos,this._tmpQuat,this._tmpScale);let f=l.phases[d],u=Math.sin(r*1.65+f)*l.swayAmp,g=Math.cos(r*1.25+f*1.3)*l.swayAmp*.7;this._tmpEuler.set(u,f,g),this._tmpQuat.setFromEuler(this._tmpEuler),this._tmpMatrix.compose(this._tmpPos,this._tmpQuat,this._tmpScale),l.mesh.setMatrixAt(d,this._tmpMatrix)}l.mesh.instanceMatrix.needsUpdate=!0}for(let h=0;h<this._celestialProps.length;h++){let l=this._celestialProps[h];if(l.rotZ&&(l.mesh.rotation.z=r*l.rotZ),l.pulseScale){let c=1+Math.sin(r*1.4)*l.pulseScale;l.mesh.scale.setScalar(c)}}this._bossBarrierGroup&&this._bossBarrierGroup.visible&&(this._bossBarrierGroup.rotation.y=r*.22);for(let h=this._debrisPieces.length-1;h>=0;h--){let l=this._debrisPieces[h];if(l.life-=s,l.life<=0){this.regionGroup.remove(l.mesh),this._debrisPieces.splice(h,1);continue}l.vy-=14*s,l.mesh.position.x+=l.vx*s,l.mesh.position.y+=l.vy*s,l.mesh.position.z+=l.vz*s;let c=this.getGroundHeight(l.mesh.position.x,l.mesh.position.z)+.2;l.mesh.position.y<c&&(l.mesh.position.y=c,l.vy*=-.3,l.vx*=.72,l.vz*=.72),l.mesh.rotation.x+=l.rx*s,l.mesh.rotation.y+=l.ry*s,l.life<.7&&l.mesh.scale.multiplyScalar(.94)}let a=n?n.x:0,o=n?n.z:0;for(let h=0;h<this._particleSystems.length;h++){let l=this._particleSystems[h],c=l.points.geometry.attributes.position,d=c.array,f=l.points.geometry.drawRange.count,u=l.spreadX*.5,g=l.spreadZ*.5;for(let y=0;y<f;y++){let m=y*3,p=l.velocities[m],x=l.velocities[m+1],_=l.velocities[m+2];d[m]+=(p+Math.sin(r*1.3+y)*l.swirl)*s,d[m+1]+=x*s,d[m+2]+=(_+Math.cos(r*1.1+y*.7)*l.swirl)*s,x<0&&d[m+1]<l.minY?(d[m+1]=l.maxY,d[m]=a+(Math.random()-.5)*l.spreadX,d[m+2]=o+(Math.random()-.5)*l.spreadZ):x>=0&&d[m+1]>l.maxY&&(d[m+1]=l.minY,d[m]=a+(Math.random()-.5)*l.spreadX,d[m+2]=o+(Math.random()-.5)*l.spreadZ),d[m]>a+u?d[m]-=l.spreadX:d[m]<a-u&&(d[m]+=l.spreadX),d[m+2]>o+g?d[m+2]-=l.spreadZ:d[m+2]<o-g&&(d[m+2]+=l.spreadZ)}c.needsUpdate=!0}}dispose(){this._unloadRegion(),ih(this.textures),this.textures=null}_addBoxCollider(e,t,n,s){let r={type:"box",x:e,z:t,w:n,d:s,active:!0};return this._colliders.push(r),r}_addCircleCollider(e,t,n){let s={type:"circle",x:e,z:t,r:n,active:!0};return this._colliders.push(s),s}_buildSkyDome(e,t,n,s={}){let r=typeof document<"u"?document.createElement("canvas"):null,a=null;if(r){r.width=256,r.height=256;let c=r.getContext("2d"),d=c.createLinearGradient(0,0,0,256);if(d.addColorStop(0,e),d.addColorStop(.48,t),d.addColorStop(.76,n),d.addColorStop(1,s.bottomHex||n),c.fillStyle=d,c.fillRect(0,0,256,256),s.stars){let f=gi(s.starSeed||42);for(let u=0;u<160;u++){let g=f()*256,y=f()*120;c.fillStyle=`rgba(255,248,235,${.25+f()*.7})`,c.fillRect(g,y,1.3,1.3)}}a=new Zi(r),a.colorSpace=zt}let o=new it(185,24,16),h=new nt({map:a,color:a?16777215:new Ie(t),side:Lt,fog:!1,depthWrite:!1});h.userData={ownedMap:!0};let l=new ee(o,h);return this.regionGroup.add(l),l}_setupLighting({skyColor:e,groundColor:t,hemiIntensity:n=.7,dirColor:s=16772054,dirIntensity:r=1.4,dirPos:a=[32,46,22],fogColor:o=1446938,fogDensity:h=.011}){let l=new Qr(e,t,n);this.regionGroup.add(l),this._hemiLight=l;let c=new ea(s,r);c.position.set(a[0],a[1],a[2]),c.castShadow=this.settings.shadows,c.shadow.camera.left=-68,c.shadow.camera.right=68,c.shadow.camera.top=60,c.shadow.camera.bottom=-60,c.shadow.camera.near=2,c.shadow.camera.far=160,c.shadow.bias=-5e-4,this.regionGroup.add(c),this._dirLight=c,this._fogConfig={color:o,density:h}}_buildTerrain(e,t,n,s={}){let r=new bn(150,130,84,72);r.rotateX(-Math.PI/2);let a=r.attributes.position;for(let c=0;c<a.count;c++){let d=a.getX(c),f=a.getZ(c);a.setY(c,this._heightFn(d,f))}r.computeVertexNormals();let o=e?e.clone():null;o&&(o.wrapS=fn,o.wrapT=fn,o.repeat.set(t,n),o.needsUpdate=!0);let h=new Te({map:o,color:s.color??16777215,roughness:s.roughness??.92,metalness:s.metalness??.04,bumpMap:s.bumpMap||null,bumpScale:s.bumpScale??.15});o&&(h.userData={ownedMap:!0});let l=new ee(r,h);return l.receiveShadow=!0,this.regionGroup.add(l),l}_buildWaterPlane(e,t,n,s,r,a,o=0,h=.86){let l=this.textures.waterNormal.clone();l.wrapS=fn,l.wrapT=fn,l.repeat.set(Math.max(2,s/10),Math.max(2,r/10)),l.needsUpdate=!0;let c=new bn(s,r,1,1);c.rotateX(-Math.PI/2);let d=new Te({color:a,emissive:o,emissiveIntensity:o?.45:0,normalMap:l,normalScale:new de(.55,.55),roughness:.14,metalness:.52,transparent:h<1,opacity:h});d.userData={ownedNormalMap:!0},this._waterMaterials.push(d);let f=new ee(c,d);return f.position.set(e,t,n),f.receiveShadow=!0,this.regionGroup.add(f),f}_buildTorii(e,t,n=0,s=1,r={}){let a=new ce,o=r.y!==void 0?r.y:this.getGroundHeight(e,t);a.position.set(e,o,t),a.rotation.y=n,r.leanZ&&(a.rotation.z=r.leanZ),r.inverted&&(a.rotation.z=Math.PI),a.scale.setScalar(s);let h=new Te({map:r.obsidian?this.textures.obsidian:this.textures.vermilion,color:r.color??(r.frozen?13658216:16777215),roughness:r.obsidian?.35:.42,metalness:r.obsidian?.3:.08}),l=new Te({map:this.textures.woodDark,color:r.frozen?7308440:2235160,roughness:.78}),c=new se(.28,.34,6.2,10),d=new se(.45,.52,.7,10);for(let m of[-2.4,2.4]){let p=new ee(c,h);p.position.set(m,3.1,0),p.castShadow=!0,p.receiveShadow=!0,a.add(p);let x=new ee(d,l);x.position.set(m,.35,0),a.add(x)}let f=new ee(new Y(6.8,.36,.34),h);f.position.set(0,4.9,0),f.castShadow=!0,a.add(f);let u=new ee(new Y(7.8,.46,.62),h);u.position.set(0,6.1,0),u.castShadow=!0,a.add(u);let g=new ee(new Y(8.2,.24,.74),l);g.position.set(0,6.42,0),a.add(g);let y=new ee(new Y(.45,1,.32),l);if(y.position.set(0,5.45,0),a.add(y),r.frozen){let m=new ee(new Y(8.1,.22,.76),new Te({map:this.textures.snow,roughness:.7}));m.position.set(0,6.62,0),a.add(m)}if(r.portalGlowColor){let m=new ee(new bn(4.2,4.7),new nt({color:r.portalGlowColor,transparent:!0,opacity:.22,side:ht,depthWrite:!1}));m.position.set(0,2.5,0),a.add(m)}if(r.collide!==!1&&!r.inverted){let m=Math.cos(n),p=Math.sin(n);for(let x of[-2.4*s,2.4*s])this._addCircleCollider(e+x*m,t-x*p,.55*s)}return this.regionGroup.add(a),a}_buildMinkaHouse(e,t,n=0,s={}){let r=s.w||7.2,a=s.d||5.4,o=s.h||3.4,h=new ce,l=this.getGroundHeight(e,t);h.position.set(e,l,t),h.rotation.y=n;let c=new Te({map:s.charred?this.textures.woodDark:this.textures.wood,color:s.charred?3878954:9136719,roughness:.88}),d=new Te({map:this.textures.woodDark,color:s.snowRoof?14543090:s.charred?1972764:2762284,roughness:.84}),f=new Te({map:this.textures.paperLantern,color:s.litWindows?16768930:5393220,emissive:s.litWindows?16751931:0,emissiveIntensity:s.litWindows?.75:0,roughness:.7}),u=new ee(new Y(r+.5,.5,a+.5),new Te({map:this.textures.stone,roughness:.9}));u.position.y=.25,u.receiveShadow=!0,h.add(u);let g=new ee(new Y(r,o,a),c);g.position.y=.5+o*.5,g.castShadow=!0,g.receiveShadow=!0,h.add(g);let y=new ee(new Y(r*.52,o*.44,a+.08),f);y.position.y=.5+o*.52,h.add(y);let m=new ee(new Je(Math.max(r,a)*.78,o*.88,4),d);m.rotation.y=Math.PI*.25,m.scale.set(r/Math.max(r,a)*1.15,1,a/Math.max(r,a)*1.15),m.position.y=.5+o+o*.42,m.castShadow=!0,m.receiveShadow=!0,h.add(m);let p=new ee(new Y(r*.78,.26,.34),c);if(p.position.y=.5+o+o*.82,h.add(p),this.regionGroup.add(h),s.collide!==!1){let x=Math.abs(Math.cos(n))*r+Math.abs(Math.sin(n))*a,_=Math.abs(Math.sin(n))*r+Math.abs(Math.cos(n))*a;this._addBoxCollider(e,t,x+.4,_+.4)}return h}_buildHokora(e,t,n){let s=new ce,r=this.getGroundHeight(e,t);s.position.set(e,r,t);let a=new Te({map:this.textures.stone,bumpMap:this.textures.stoneBump,bumpScale:.12,roughness:.86}),o=new Te({map:this.textures.vermilion,roughness:.45}),h=new Te({map:this.textures.woodDark,roughness:.75}),l=new ee(new Y(2.6,.6,2.6),a);l.position.y=.3,l.receiveShadow=!0,s.add(l);let c=new ee(new Y(1.4,1.5,1.3),o);c.position.y=1.35,c.castShadow=!0,s.add(c);let d=new ee(new Je(1.65,1.05,4),h);d.rotation.y=Math.PI*.25,d.position.y=2.6,d.castShadow=!0,s.add(d);let f=new ee(new it(.24,12,10),new nt({color:16766330}));f.position.set(0,1.4,.72),s.add(f);let u=new nn(16757836,2.2,13,1.7);return u.position.set(0,1.9,.9),s.add(u),this._flickerLights.push({light:u,baseIntensity:2.2,phase:e*.3+t*.2}),this.regionGroup.add(s),this._addBoxCollider(e,t,2.4,2.4),this._interactables.push({id:`hokora_${n}`,type:"hokora",label:`Hokora Shrine \u2014 ${ya[n]}`,x:e,y:r,z:t,radius:3.4,data:{regionId:n},mesh:s,collected:!1}),s}_buildStoneLantern(e,t,n=1,s=16762980,r=!1){let a=new ce,o=this.getGroundHeight(e,t);a.position.set(e,o,t),a.scale.setScalar(n);let h=new Te({map:this.textures.stone,bumpMap:this.textures.stoneBump,bumpScale:.1,roughness:.9}),l=new ee(new se(.55,.72,.45,6),h);l.position.y=.22,a.add(l);let c=new ee(new se(.22,.28,1.85,6),h);c.position.y=1.35,c.castShadow=!0,a.add(c);let d=new ee(new se(.38,.38,.62,6),new Te({color:s,emissive:s,emissiveIntensity:1.5,roughness:.4}));d.position.y=2.55,a.add(d);let f=new ee(new Je(.95,.68,6),h);if(f.position.y=3.18,f.castShadow=!0,a.add(f),r){let u=new nn(s,1.8,14,1.8);u.position.set(0,2.55,0),a.add(u),this._flickerLights.push({light:u,baseIntensity:1.8,phase:e+t})}return this.regionGroup.add(a),this._addCircleCollider(e,t,.55*n),a}_buildBrazier(e,t,n=16738847,s=!0,r=1){let a=new ce,o=this.getGroundHeight(e,t);a.position.set(e,o,t),a.scale.setScalar(r);let h=new Te({map:this.textures.obsidian,color:2893867,roughness:.5,metalness:.65}),l=new ee(new se(.32,.52,.85,8),h);l.position.y=.42,a.add(l);let c=new ee(new se(.75,.42,.45,8),h);c.position.y=1.05,c.castShadow=!0,a.add(c);let d=new ee(new Je(.42,.95,7),new nt({color:n}));if(d.position.y=1.65,a.add(d),s){let f=new nn(n,2.4,15,1.7);f.position.set(0,2,0),a.add(f),this._flickerLights.push({light:f,flame:d,baseIntensity:2.4,phase:e*.7-t*.4})}else this._flickerLights.push({light:{intensity:0},flame:d,baseIntensity:0,phase:e*.7-t*.4});return this.regionGroup.add(a),this._addCircleCollider(e,t,.65*r),a}_buildBanner(e,t,n=0,s=10361627,r=5.4){let a=new ce,o=this.getGroundHeight(e,t);a.position.set(e,o,t),a.rotation.y=n;let h=new Te({map:this.textures.woodDark,roughness:.8}),l=new ee(new se(.07,.09,r,6),h);l.position.y=r*.5,a.add(l);let c=new ee(new Y(1.5,.08,.08),h);c.position.set(.65,r-.3,0),a.add(c);let d=new Te({color:s,roughness:.88,side:ht}),f=new ee(new bn(1.25,r*.58),d);return f.position.set(.65,r-.3-r*.29,0),a.add(f),this._animatedBanners.push({mesh:f,baseRotZ:0,phase:e*.4+t*.3}),this.regionGroup.add(a),a}_buildNPC(e,t,n,s,r,a,o=null){let h=new ce,l=this.getGroundHeight(n,s);h.position.set(n,l,s);let c=new Te({color:r,roughness:.82}),d=new Te({color:a,roughness:.65}),f=new Te({color:14598822,roughness:.7}),u=new ee(new se(.28,.46,1.38,10),c);u.position.y=.69,u.castShadow=!0,h.add(u);let g=new ee(new se(.35,.37,.24,10),d);g.position.y=.85,h.add(g);let y=new ee(new it(.2,10,8),f);y.position.y=1.56,h.add(y);let m=new ee(new Je(.52,.26,12),d);if(m.position.y=1.76,h.add(m),o){let p=new ee(new it(.16,10,8),new nt({color:o}));p.position.set(.48,1.28,.35),h.add(p);let x=new nn(o,2,12,1.6);x.position.set(.48,1.35,.35),h.add(x),this._flickerLights.push({light:x,baseIntensity:2,phase:n})}return this.regionGroup.add(h),this._addCircleCollider(n,s,.55),this._interactables.push({id:`npc_${e}`,type:"npc",label:t,x:n,y:l,z:s,radius:3.2,data:{npcId:e},mesh:h,collected:!1}),h}_buildStele(e,t,n,s,r=0){let a=new ce,o=this.getGroundHeight(n,s);a.position.set(n,o,s);let h=new Te({map:this.textures.stone,bumpMap:this.textures.stoneBump,bumpScale:.14,roughness:.85}),l=new ee(new Y(1.1,2.5,.38),h);l.position.y=1.25,l.castShadow=!0,a.add(l);let c=new ee(new bn(.55,1.6),new nt({color:8050687,transparent:!0,opacity:.72}));return c.position.set(0,1.35,.21),a.add(c),this.regionGroup.add(a),this._addBoxCollider(n,s,1.2,.6),this._interactables.push({id:`stele_${e}`,type:"stele",label:t,x:n,y:o,z:s,radius:2.8,data:{loreIndex:r},mesh:a,collected:!1}),a}_buildPickup(e,t,n,s,r,a,o={}){let h=this.getGroundHeight(s,r)+1.1,l=new ce;l.position.set(s,h,r);let c=new ee(new Nn(.32,0),new Te({color:a,emissive:a,emissiveIntensity:1.4,roughness:.2,metalness:.5}));l.add(c);let d=new ee(new mt(.52,.04,8,24),new nt({color:a,transparent:!0,opacity:.75}));d.rotation.x=Math.PI*.35,l.add(d),this.regionGroup.add(l);let f={id:e,type:t,label:n,x:s,y:h-1.1,z:r,radius:2.2,data:o,mesh:l,collected:!1};return this._interactables.push(f),this._pickupMeshes.push({mesh:l,baseY:h,phase:s*.5+r*.3,interactable:f}),l}_buildForge(e,t,n,s,r=!1){let a=new ce,o=this.getGroundHeight(n,s);a.position.set(n,o,s);let h=new Te({map:this.textures.stone,roughness:.88}),l=new Te({map:this.textures.obsidian,color:3158588,roughness:.4,metalness:.75}),c=new ee(new Y(2.6,1.1,1.8),h);c.position.set(0,.55,-.6),c.castShadow=!0,a.add(c);let d=r?16726866:16739100,f=new ee(new Y(1.7,.18,1),new nt({color:d}));f.position.set(0,1.15,-.6),a.add(f);let u=new ee(new Y(1.1,.72,.52),l);u.position.set(0,.36,1.05),u.castShadow=!0,a.add(u);let g=new nn(d,2.8,16,1.6);return g.position.set(0,1.8,-.4),a.add(g),this._flickerLights.push({light:g,baseIntensity:2.8,phase:1.7}),this.regionGroup.add(a),this._addBoxCollider(n,s-.6,2.7,1.9),this._interactables.push({id:e,type:"forge",label:t,x:n,y:o,z:s+.8,radius:3.4,data:{isMemoryForge:r},mesh:a,collected:!1}),a}_buildSecretWall(e,t,n,s=0,r=5.4,a=4.6){let o=new ce,h=this.getGroundHeight(t,n);o.position.set(t,h,n),o.rotation.y=s;let l=new Te({map:this.textures.obsidian,color:2498357,roughness:.45,metalness:.25}),c=new ee(new Y(r,a,1.1),l);c.position.y=a*.5,c.castShadow=!0,c.receiveShadow=!0,o.add(c);let d=new nt({color:10841855}),f=new ee(new Y(.12,a*.68,1.16),d);f.position.set(-.4,a*.52,0),f.rotation.z=.22,o.add(f);let u=new ee(new Y(.1,a*.45,1.16),d);u.position.set(.6,a*.44,0),u.rotation.z=-.35,o.add(u),this.regionGroup.add(o);let g=Math.abs(Math.cos(s))*r+Math.abs(Math.sin(s))*1.2,y=Math.abs(Math.sin(s))*r+Math.abs(Math.cos(s))*1.2,m=this._addBoxCollider(t,n,g,y),p={id:`secret_wall_${e}`,type:"secret_wall",label:"Cracked Obsidian Wall",x:t,y:h,z:n,radius:3.4,data:{secretId:e},mesh:o,collected:!1};return this._interactables.push(p),this._secretWalls.set(e,{secretId:e,group:o,collider:m,interactable:p,x:t,y:h,z:n,w:r,h:a,broken:!1}),o}_buildBossArena(e,t,n,s,r,a=16722492){this.bossArena={center:{x:e,z:t},radius:n,bossId:s};let o=this.getGroundHeight(e,t),h=new ee(new Qt(n-.55,n+.15,48),new nt({color:a,transparent:!0,opacity:.28,side:ht}));h.rotation.x=-Math.PI/2,h.position.set(e,o+.06,t),this.regionGroup.add(h);let l=new ce;l.position.set(e,o,t),l.visible=!1;let c=12,d=new se(.18,.24,5.2,6),f=new nt({color:a,transparent:!0,opacity:.72});for(let y=0;y<c;y++){let m=y/c*Math.PI*2,p=new ee(d,f);p.position.set(Math.cos(m)*n,2.6,Math.sin(m)*n),l.add(p)}let u=new ee(new mt(n,.14,8,48),new nt({color:a,transparent:!0,opacity:.65}));u.rotation.x=Math.PI/2,u.position.y=1.6,l.add(u);let g=u.clone();g.position.y=3.6,l.add(g),this.regionGroup.add(l),this._bossBarrierGroup=l,this._enemySpawns.push({kind:r,x:e+n*.3,z:t,isBoss:!0,bossId:s})}_buildParticles({count:e=320,color:t=16777215,size:n=.22,opacity:s=.75,vx:r=.4,vy:a=-1.2,vz:o=.2,swirl:h=.35,minY:l=.2,maxY:c=18,spreadX:d=76,spreadZ:f=68,seed:u=101}){let g=gi(u),y=new Float32Array(e*3),m=new Float32Array(e*3);for(let v=0;v<e;v++){let R=v*3;y[R]=(g()-.5)*d,y[R+1]=l+g()*(c-l),y[R+2]=(g()-.5)*f,m[R]=r*(.65+g()*.7),m[R+1]=a*(.7+g()*.6),m[R+2]=o*(.65+g()*.7)}let p=new gt;p.setAttribute("position",new At(y,3)),p.setDrawRange(0,e);let x=new Rs({color:t,size:n,transparent:!0,opacity:s,depthWrite:!1,blending:un}),_=new Vr(p,x);return _.frustumCulled=!1,this.regionGroup.add(_),this._particleSystems.push({points:_,velocities:m,swirl:h,minY:l,maxY:c,spreadX:d,spreadZ:f,maxCount:e}),_}_addRegionPortals(e){if(e>0){let s=this.getGroundHeight(-56,0),r=this._buildTorii(-56,0,Math.PI/2,1.05,{portalGlowColor:7133439,collide:!1});this._interactables.push({id:`portal_prev_${e}`,type:"portal_prev",label:`Travel West to ${ya[e-1]}`,x:-56,y:s,z:0,radius:3.8,data:{targetRegion:e-1,entrySide:"east"},mesh:r,collected:!1})}if(e<8){let s=this.getGroundHeight(56,0),r=this._buildTorii(56,0,Math.PI/2,1.05,{portalGlowColor:16756290,collide:!1});this._interactables.push({id:`portal_next_${e}`,type:"portal_next",label:`Travel East to ${ya[e+1]}`,x:56,y:s,z:0,radius:3.8,data:{targetRegion:e+1,entrySide:"west"},mesh:r,collected:!1})}}_buildRegion0AshenVillage(){this._heightFn=(r,a)=>{let o=Math.hypot((r-10)/9.5,a/15.5),h=Math.sin(r*.05)*.35+Math.cos(a*.06)*.35;if(o<1.15){let l=(1-Bs(.45,1.15,o))*1.4;h-=l}if(r>=1&&r<=19&&Math.abs(a)<=3.3){let l=(r-1)/18,c=Math.sin(l*Math.PI)*1.15+.15;return Math.max(h,c)}return h},this._buildSkyDome("#110d14","#2a181d","#5a2b22",{stars:!0,starSeed:10}),this._setupLighting({skyColor:7227200,groundColor:1840408,hemiIntensity:.72,dirColor:16754805,dirIntensity:1.35,dirPos:[30,38,18],fogColor:2102552,fogDensity:.012}),this._buildTerrain(this.textures.ashGround,18,16,{roughness:.94}),this._buildWaterPlane(10,-.58,0,22,32,791580,329998,.9);let e=new ce,t=new Te({map:this.textures.wood,roughness:.82}),n=new Te({map:this.textures.vermilion,roughness:.55});for(let r=0;r<18;r++){let a=1.5+r,o=this.getGroundHeight(a,0),h=new ee(new Y(.92,.22,6.2),t);if(h.position.set(a,o-.1,0),h.receiveShadow=!0,e.add(h),r%3===0)for(let l of[-3,3]){let c=new ee(new Y(.24,1.2,.24),n);c.position.set(a,o+.55,l),e.add(c)}}this.regionGroup.add(e),this._buildTorii(-22,-2,.18,1.55,{leanZ:-.11}),this._buildMinkaHouse(-34,-22,.15,{charred:!0,w:8,d:6}),this._buildMinkaHouse(-18,-26,-.1,{charred:!0,w:7.4,d:5.5}),this._buildMinkaHouse(-32,22,-.2,{charred:!0,w:7.6,d:5.6,litWindows:!1}),this._buildMinkaHouse(30,-24,.12,{charred:!0,w:8.2,d:5.8}),this._buildMinkaHouse(34,24,-.18,{charred:!0,w:7.5,d:5.5}),this._buildBrazier(-30,-6,16736798,!0),this._buildBrazier(-12,6,16738847,!0),this._buildBrazier(24,-7,16734746,!0),this._buildBrazier(42,6,16738847,!1),this._buildHokora(-38,-8,0),this._buildStoneLantern(-28,12,1.1,6281471,!0),this._buildNPC("hotaru","Hotaru \u2014 Keeper of Blue Flame",-25,12,1910328,5023960,6479103),this._buildSecretWall(0,12,-34,0,5.6,4.6);let s=new Te({map:this.textures.stone,roughness:.9});for(let[r,a,o,h]of[[7,-41,1.4,14],[17,-41,1.4,14],[12,-48,11.4,1.4]]){let l=new ee(new Y(o,5,h),s);l.position.set(r,this.getGroundHeight(r,a)+2.5,a),this.regionGroup.add(l),this._addBoxCollider(r,a,o,h)}this._buildPickup("relic_ashen_secret","relic","Ember-Heart Magatama",12,-42,16751932,{relicId:0}),this._buildStele("ashen_0","Charred Village Stele",-8,-14,0),this._buildPickup("talisman_ashen_0","talisman","Talisman of Soot",28,12,16755268,{talismanId:0}),this._buildParticles({count:280,color:12367546,size:.18,vy:-.65,vx:.9,swirl:.45,seed:100}),this._buildParticles({count:140,color:16739876,size:.22,vy:.9,vx:.5,swirl:.55,seed:101}),this._enemySpawns.push({kind:"ash_ronin",x:-6,z:10,isBoss:!1,bossId:null},{kind:"ash_ronin",x:26,z:-4,isBoss:!1,bossId:null},{kind:"ash_archer",x:34,z:10,isBoss:!1,bossId:null},{kind:"ash_brute",x:44,z:-6,isBoss:!1,bossId:null}),this._spawns.start={x:-44,y:0,z:0,yaw:Math.PI/2}}_buildRegion1CrimsonBamboo(){this._heightFn=(x,_)=>x>=20&&x<=55&&Math.abs(_)<=21?.2:Math.sin(x*.06)*.45+Math.cos(_*.07)*.4,this._buildSkyDome("#140c12","#33141c","#63262e"),this._setupLighting({skyColor:8144980,groundColor:1975323,hemiIntensity:.78,dirColor:16757414,dirIntensity:1.3,dirPos:[-24,42,26],fogColor:2495772,fogDensity:.014}),this._buildTerrain(this.textures.cobble,16,14,{color:7371620,roughness:.9});let e=new Te({map:this.textures.cobble,roughness:.85});for(let x=-52;x<=22;x+=4.5){let _=Math.sin(x*.09)*5,v=new ee(new se(2.1,2.3,.14,8),e);v.position.set(x,this.getGroundHeight(x,_)+.05,_),v.receiveShadow=!0,this.regionGroup.add(v)}let t=gi(1111),n=240,s=new se(.14,.21,13.5,7);s.translate(0,6.75,0);let r=new Te({map:this.textures.bamboo,roughness:.62,metalness:.05}),a=new $n(s,r,n);a.castShadow=!0,a.receiveShadow=!0;let o=[],h=new Float32Array(n),l=new Ie,c=0,d=0;for(;c<n&&d<2e3;){d++;let x=(t()-.5)*116,_=(t()-.5)*96;if(x>18&&x<57&&Math.abs(_)<23||Math.abs(_-Math.sin(x*.09)*5)<5.2&&x<24||Math.hypot(x+18,_+14)<8.5||Math.hypot(x+42,_-10)<7)continue;let v=this.getGroundHeight(x,_),R=.8+t()*.65,E=.85+t()*.55,T=new Ye;T.compose(new A(x,v-.2,_),new Jt().setFromEuler(new Ht(0,t()*Math.PI*2,0)),new A(R,E,R)),a.setMatrixAt(c,T),o.push(T),h[c]=t()*Math.PI*2,t()>.42?l.setHex(12069684).offsetHSL(0,0,(t()-.5)*.1):l.setHex(3829319).offsetHSL(0,0,(t()-.5)*.1),a.setColorAt(c,l),c++}a.count=c,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.regionGroup.add(a),this._swayInstanced.push({mesh:a,baseMatrices:o,phases:h,swayAmp:.048,maxCount:c});let f=new ce,u=this.getGroundHeight(-18,-14);f.position.set(-18,u,-14);let g=new Te({map:this.textures.wood,roughness:.86}),y=new ee(new Y(5.6,.26,4.4),g);y.position.set(0,3.2,0),y.rotation.x=.18,y.castShadow=!0,f.add(y);for(let[x,_]of[[-2.3,-1.8],[2.3,-1.8],[-2.3,1.8],[2.3,1.8]]){let v=new ee(new se(.14,.16,3.2,6),g);v.position.set(x,1.6,_),f.add(v)}this.regionGroup.add(f),this._buildBrazier(-14.5,-12,16741926,!0,.85),this._buildNPC("tadashi","Tadashi \u2014 Wandering Ronin",-17.5,-13.5,3877925,10037288);let m=new Te({map:this.textures.stone,bumpMap:this.textures.stoneBump,bumpScale:.12,roughness:.86}),p=[[38,-19,30,1.4],[38,19,30,1.4],[23,-12,1.4,13],[23,12,1.4,13],[53,-12,1.4,13],[53,12,1.4,13]];for(let[x,_,v,R]of p){let E=new ee(new Y(v,4.2,R),m);E.position.set(x,2.1,_),E.castShadow=!0,E.receiveShadow=!0,this.regionGroup.add(E),this._addBoxCollider(x,_,v,R)}this._buildBrazier(26,-14,16731172,!0),this._buildBrazier(26,14,16731172,!1),this._buildBrazier(50,-14,16731172,!1),this._buildBrazier(50,14,16731172,!1),this._buildBossArena(38,0,16,0,"oni_kabuto_warden",16726831),this._buildHokora(-42,10,1),this._buildStele("bamboo_1","Blade-Master Stele",-2,14,1),this._buildPickup("talisman_bamboo_1","talisman","Crimson Leaf Talisman",6,-24,16731498,{talismanId:1}),this._buildParticles({count:240,color:15087942,size:.28,vy:-1.4,vx:1.4,swirl:.9,seed:201}),this._buildParticles({count:260,color:10074324,size:.12,vy:-11.5,vx:-1.2,swirl:.05,opacity:.45,seed:202}),this._enemySpawns.push({kind:"bamboo_stalker",x:-24,z:6,isBoss:!1,bossId:null},{kind:"bamboo_stalker",x:-4,z:-6,isBoss:!1,bossId:null},{kind:"crimson_archer",x:10,z:8,isBoss:!1,bossId:null})}_buildRegion2SunkenShrine(){this._heightFn=(h,l)=>{let c=Math.abs(l)<=4.2,d=Math.hypot(h+6,l)<=13.5,f=Math.hypot(h-36,l)<=17.5,u=h<=-44&&Math.abs(l)<=14,g=h>=48&&Math.abs(l)<=10;return d?1.1:f?.9:c||u||g?.55:-.75},this._buildSkyDome("#081224","#132a46","#1e5068",{stars:!0,starSeed:22}),this._setupLighting({skyColor:5154504,groundColor:1057848,hemiIntensity:.8,dirColor:11464959,dirIntensity:1.25,dirPos:[18,44,-22],fogColor:1190975,fogDensity:.013}),this._buildTerrain(this.textures.stone,18,16,{color:8164774,bumpMap:this.textures.stoneBump,bumpScale:.14}),this._buildWaterPlane(0,.05,0,140,120,1332078,535101,.84);let e=new ce,t=this.getGroundHeight(-6,0);e.position.set(-6,t,0);let n=new ee(new se(9.5,10.2,.5,8),new Te({map:this.textures.tatami,roughness:.85}));n.position.y=.25,n.receiveShadow=!0,e.add(n);let s=new Te({map:this.textures.vermilion,roughness:.45});for(let h=0;h<6;h++){let l=h/6*Math.PI*2+Math.PI/6,c=new ee(new se(.24,.28,5.4,8),s);c.position.set(Math.cos(l)*7.2,2.9,Math.sin(l)*7.2),c.castShadow=!0,e.add(c),this._addCircleCollider(-6+Math.cos(l)*7.2,Math.sin(l)*7.2,.45)}let r=new ee(new Je(10.8,3.2,8),new Te({map:this.textures.woodDark,roughness:.78}));r.position.y=7.1,r.castShadow=!0,e.add(r);let a=new ee(new se(.85,1.35,2.2,14),new Te({map:this.textures.goldFiligree,color:12755546,roughness:.35,metalness:.72}));a.position.set(0,3.3,-2.2),e.add(a),this.regionGroup.add(e),this._buildNPC("ren","Miko Ren \u2014 Shrine Maiden",-6,3.2,15920872,12067876,7792895),[[-34,-5.2],[-34,5.2],[-20,-5.2],[-20,5.2],[14,-5.2],[14,5.2],[24,-15],[24,15]].forEach(([h,l],c)=>{this._buildStoneLantern(h,l,1.35,7137535,c%3===0)}),this._buildBossArena(36,0,15.5,1,"kitsune_no_kage",5428479),this._buildHokora(-46,-8,2),this._buildStele("shrine_2","Sunken Bell Inscription",-6,-8.5,2),this._buildPickup("relic_shrine_2","relic","Tide-Mirror Relic",-6,9.2,5824767,{relicId:1}),this._buildParticles({count:260,color:9169407,size:.32,vy:.25,vx:.45,swirl:.5,opacity:.45,maxY:8,seed:301}),this._enemySpawns.push({kind:"shrine_wraith",x:-24,z:0,isBoss:!1,bossId:null},{kind:"shrine_wraith",x:14,z:0,isBoss:!1,bossId:null},{kind:"kitsune_acolyte",x:18,z:-3,isBoss:!1,bossId:null})}_buildRegion3ShatteredShogunate(){this._heightFn=(a,o)=>{let h=Bs(-28,-22,a)*1.1,l=Bs(10,16,a)*1.2;return h+l},this._buildSkyDome("#121118","#2a2029","#5e2e2a"),this._setupLighting({skyColor:8086384,groundColor:2235684,hemiIntensity:.72,dirColor:16760988,dirIntensity:1.45,dirPos:[36,48,24],fogColor:2235428,fogDensity:.011}),this._buildTerrain(this.textures.stone,20,18,{color:9342100,bumpMap:this.textures.stoneBump,bumpScale:.16});let e=new Te({map:this.textures.stone,bumpMap:this.textures.stoneBump,bumpScale:.15,roughness:.88}),t=new Te({map:this.textures.woodDark,color:2434608,roughness:.75});for(let a of[-36,36])for(let o=-46;o<=46;o+=18){let h=6.2+o*7%3,l=new ee(new Y(15,h,3.2),e);l.position.set(o,this.getGroundHeight(o,a)+h*.5,a),l.castShadow=!0,l.receiveShadow=!0,this.regionGroup.add(l),this._addBoxCollider(o,a,15,3.2)}let n=new ce;n.position.set(4,this.getGroundHeight(4,-46),-46);let s=[{w:22,h:7,d:14,y:3.5},{w:16,h:6,d:11,y:10},{w:10,h:5,d:8,y:15.5}];for(let a of s){let o=new ee(new Y(a.w,a.h,a.d),e);o.position.y=a.y,n.add(o);let h=new ee(new Y(a.w+3.4,.7,a.d+3.4),t);h.position.y=a.y+a.h*.5,n.add(h)}this.regionGroup.add(n),this._buildForge("forge_shogunate","Imperial Katana Forge",-12,-16,!1);let r=[[-32,-10],[-32,10],[-8,-12],[-8,12],[18,-14],[18,14]];for(let[a,o]of r)this._buildBanner(a,o,o>0?Math.PI:0,11017250,5.8);this._buildSecretWall(1,-12,28,Math.PI,5.6,4.6),this._buildPickup("relic_shogunate_secret","relic","Shogunate War-Seal",-12,34,16762954,{relicId:2}),this._buildBrazier(24,-14,16736798,!0),this._buildBrazier(24,14,16736798,!0),this._buildBossArena(36,0,16,2,"iron_shogunate_karakuri",16742436),this._buildHokora(-42,-12,3),this._buildStele("shogunate_3","Fallen Clan Decree",2,16,3),this._buildPickup("talisman_shogunate_3","talisman","Iron Will Talisman",-26,20,16747586,{talismanId:2}),this._buildParticles({count:220,color:16742963,size:.2,vy:.7,vx:.8,swirl:.4,seed:401}),this._enemySpawns.push({kind:"samurai_guard",x:-18,z:4,isBoss:!1,bossId:null},{kind:"samurai_guard",x:-2,z:-6,isBoss:!1,bossId:null},{kind:"karakuri_scout",x:10,z:8,isBoss:!1,bossId:null})}_buildRegion4SnowboundPass(){this._heightFn=(u,g)=>{let y=Math.hypot(u-36,g),m=Math.sin(u*.055)*1.15+Math.cos(g*.065)*.95+Math.max(0,Math.abs(g)-24)*.14,p=Bs(14,22,y);return m*p+.8*(1-p)},this._buildSkyDome("#142034","#314764","#7a94b0"),this._setupLighting({skyColor:12113138,groundColor:3886435,hemiIntensity:.92,dirColor:15135487,dirIntensity:1.45,dirPos:[-28,46,30],fogColor:6454424,fogDensity:.013}),this._buildTerrain(this.textures.snow,18,16,{roughness:.82}),this._buildTorii(-26,0,Math.PI/2,1.35,{frozen:!0});let e=gi(4444),t=100,n=new se(.24,.38,3.2,6);n.translate(0,1.6,0);let s=new Te({map:this.textures.woodDark,roughness:.9}),r=new Je(2.1,6.2,7);r.translate(0,5.2,0);let a=new Te({map:this.textures.snow,color:12769494,roughness:.78}),o=new $n(n,s,t),h=new $n(r,a,t);h.castShadow=!0,h.receiveShadow=!0;let l=0,c=0;for(;l<t&&c<1500;){c++;let u=(e()-.5)*116,g=(e()-.5)*94;if(Math.abs(g)<7.5||Math.hypot(u-36,g)<20||Math.hypot(u+12,g+18)<9)continue;let y=this.getGroundHeight(u,g),m=.8+e()*.75,p=new Ye().compose(new A(u,y-.2,g),new Jt().setFromEuler(new Ht(0,e()*Math.PI*2,0)),new A(m,m,m));o.setMatrixAt(l,p),h.setMatrixAt(l,p),l++}o.count=l,h.count=l,o.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,this.regionGroup.add(o,h),this._foliageInstanced.push({mesh:o,maxCount:l},{mesh:h,maxCount:l});let d=new Te({map:this.textures.stone,color:6451328,roughness:.92});for(let u of[-44,44])for(let g=-48;g<=48;g+=16){let y=new ee(new Ps(6.5,1),d);y.scale.set(1.5,1.35,.9),y.position.set(g,this.getGroundHeight(g,u)+3.2,u),this.regionGroup.add(y),this._addCircleCollider(g,u,6.2)}this._buildMinkaHouse(-12,-20,.25,{w:6.2,d:4.8,snowRoof:!0,litWindows:!0}),this._buildStoneLantern(-6,-15,1.1,16765562,!0),this._buildNPC("hermit","Mountain Hermit",-9.5,-14.5,4936542,14213868,16763764);let f=new ee(new Nn(.65,0),new Te({color:16249576,roughness:.45}));f.scale.set(1.5,.7,.8),f.position.set(-4,this.getGroundHeight(-4,-15)+1.8,-15),this.regionGroup.add(f),this._floatingProps.push({mesh:f,baseY:f.position.y,amp:.16,speed:2,phase:.5,rotSpeed:.6}),this._buildBossArena(36,0,15.5,3,"yuki_no_kenshi",10085119),this._buildHokora(-42,12,4),this._buildStele("snow_4","Frost-Bitten Vow",8,16,4),this._buildPickup("talisman_snow_4","talisman","Crane Feather Talisman",2,-24,12120319,{talismanId:3}),this._buildParticles({count:380,color:15792127,size:.22,vy:-2.6,vx:2.8,vz:.8,swirl:1.2,opacity:.82,seed:501}),this._enemySpawns.push({kind:"frost_ronin",x:-12,z:4,isBoss:!1,bossId:null},{kind:"frost_ronin",x:8,z:-4,isBoss:!1,bossId:null},{kind:"snow_archer",x:16,z:10,isBoss:!1,bossId:null})}_buildRegion5ThousandLanternCity(){this._heightFn=(d,f)=>{if(d>=-9&&d<=9&&Math.abs(f)<=4.3){let u=(d+9)/18;return Math.sin(u*Math.PI)*1.85+.25}return Math.abs(d)<8.5?-1.35:.25},this._buildSkyDome("#080814","#16142a","#352236",{stars:!0,starSeed:55}),this._setupLighting({skyColor:4339810,groundColor:1709084,hemiIntensity:.68,dirColor:16763018,dirIntensity:1.15,dirPos:[20,40,-28],fogColor:1315362,fogDensity:.013}),this._buildTerrain(this.textures.cobble,20,18,{color:6051940,roughness:.86}),this._buildWaterPlane(0,-.45,0,18,120,792104,658716,.9);let e=new Te({map:this.textures.wood,roughness:.78}),t=new Te({map:this.textures.vermilion,roughness:.45});for(let d=0;d<18;d++){let f=-8.5+d,u=this.getGroundHeight(f,0),g=new ee(new Y(.95,.24,8.2),e);if(g.position.set(f,u-.1,0),g.receiveShadow=!0,this.regionGroup.add(g),d%3===0)for(let y of[-3.9,3.9]){let m=new ee(new Y(.24,1.35,.24),t);m.position.set(f,u+.6,y),this.regionGroup.add(m)}}let n=[[-34,-22,0],[-20,-22,0],[-34,22,Math.PI],[-20,22,Math.PI],[18,-26,0],[18,26,Math.PI]];for(let[d,f,u]of n){this._buildMinkaHouse(d,f,u,{w:10.5,d:7.2,h:4.8,litWindows:!0});let g=f+(f<0?4.2:-4.2);this._buildBanner(d-1.5,g,u,2504808,3.4),this._buildBanner(d+1.5,g,u,9184292,3.4)}let s=64,r=new se(.34,.34,.82,10),a=new Te({map:this.textures.paperLantern,color:16765576,emissive:16751150,emissiveIntensity:1.35,roughness:.5}),o=new $n(r,a,s),h=new As({color:2366758}),l=0,c=[-14,-7,7,14];for(let d of c){let f=[];for(let g=0;g<16&&l<s;g++){let y=-42+g*5.2,p=6.8-Math.sin(g/15*Math.PI)*1.4;f.push(new A(y,p+.45,d));let x=new Ye().makeTranslation(y,p,d);o.setMatrixAt(l++,x)}let u=new gt().setFromPoints(f);this.regionGroup.add(new zr(u,h))}o.instanceMatrix.needsUpdate=!0,this.regionGroup.add(o),this._foliageInstanced.push({mesh:o,maxCount:l});for(let[d,f]of[[-26,0],[0,-5],[0,5],[22,0]]){let u=new nn(16753724,2.8,22,1.5);u.position.set(d,5.8,f),this.regionGroup.add(u),this._flickerLights.push({light:u,baseIntensity:2.8,phase:d*.2+f});let g=new ee(r,a);g.position.set(d,5.2,f),this.regionGroup.add(g),this._animatedLanterns.push({mesh:g,phase:d*.3+f})}this._buildBossArena(36,0,15.5,4,"lord_akatsuki",16752430),this._buildHokora(-44,-10,5),this._buildNPC("lantern_keeper","Lantern Keeper",-24,-11,2497844,14195516,16758860),this._buildStele("lantern_5","Festival of Thousand Lights",-16,12,5),this._buildPickup("talisman_lantern_5","talisman","Amber Glow Talisman",14,-16,16760394,{talismanId:4}),this._buildParticles({count:220,color:16762467,size:.22,vy:.55,vx:.3,swirl:.65,maxY:14,seed:601}),this._enemySpawns.push({kind:"night_shinobi",x:-20,z:4,isBoss:!1,bossId:null},{kind:"night_shinobi",x:14,z:-4,isBoss:!1,bossId:null},{kind:"lantern_assassin",x:18,z:8,isBoss:!1,bossId:null})}_buildRegion6BloodMoonBattlefield(){this._heightFn=(f,u)=>{if(f>=12&&f<=28&&Math.abs(u)<=4.2){let y=(f-12)/16;return Math.sin(y*Math.PI)*.9+.25}let g=Math.exp(-Math.pow((f-20)/5.5,2))*2.2;return Math.sin(f*.05)*.55+Math.cos(u*.06)*.45-g},this._buildSkyDome("#140408","#3c0b14","#7a161e",{stars:!0,starSeed:66}),this._setupLighting({skyColor:10234936,groundColor:2231312,hemiIntensity:.72,dirColor:16734810,dirIntensity:1.5,dirPos:[45,36,-40],fogColor:2820624,fogDensity:.013}),this._buildTerrain(this.textures.bloodGround,18,16,{roughness:.92});let e=new ce;e.position.set(62,46,-98);let t=new ee(new it(22,24,18),new nt({color:14228523,fog:!1}));e.add(t);let n=new ee(new Qt(22.5,32,36),new nt({color:16726843,transparent:!0,opacity:.24,side:ht,fog:!1}));n.lookAt(0,0,0),e.add(n),this.regionGroup.add(e),this._celestialProps.push({mesh:n,pulseScale:.04});let s=gi(6666),r=200,a=new Y(.08,2.2,.16);a.translate(0,1.1,0);let o=new Te({color:13159638,roughness:.28,metalness:.88}),h=new $n(a,o,r);h.castShadow=!0;let l=0,c=0;for(;l<r&&c<1800;){c++;let f=(s()-.5)*110,u=(s()-.5)*90;if(Math.abs(u)<5.5||Math.abs(f-20)<9||Math.hypot(f+22,u+14)<7)continue;let g=this.getGroundHeight(f,u),y=new Ye().compose(new A(f,g-.2,u),new Jt().setFromEuler(new Ht((s()-.5)*.55,s()*Math.PI*2,(s()-.5)*.55)),new A(1,.75+s()*.6,1));h.setMatrixAt(l++,y)}h.count=l,h.instanceMatrix.needsUpdate=!0,this.regionGroup.add(h),this._foliageInstanced.push({mesh:h,maxCount:l});let d=new Te({map:this.textures.woodDark,roughness:.86});for(let f=0;f<16;f++){let u=12.5+f,g=this.getGroundHeight(u,0),y=new ee(new Y(.92,.22,7.6),d);y.position.set(u,g-.1,0),y.receiveShadow=!0,this.regionGroup.add(y)}this._buildWaterPlane(20,-1.6,0,12,110,4852498,2491657,.88);for(let[f,u]of[[-32,-12],[-10,12],[6,-10],[34,10],[42,-12]])this._buildBanner(f,u,u>0?Math.PI:0,8196118,6.2);this._buildForge("forge_memory","Memory Forge of the Fallen",-22,-14,!0),this._buildHokora(-42,10,6),this._buildNPC("tadashi_echo","Tadashi \u2014 Last Stand",20,0,4201500,14168626,16731220),this._buildStele("blood_6","Oath of the Blood-Moon",-4,-14,6),this._buildPickup("relic_blood_6","relic","Scarlet Blade Fragment",40,18,16726862,{relicId:3}),this._buildParticles({count:300,color:16726080,size:.24,vy:1.1,vx:1.2,swirl:.7,seed:701}),this._enemySpawns.push({kind:"blood_samurai",x:-12,z:6,isBoss:!1,bossId:null},{kind:"blood_samurai",x:4,z:-4,isBoss:!1,bossId:null},{kind:"crimson_oni",x:36,z:0,isBoss:!1,bossId:null},{kind:"blood_archer",x:44,z:-8,isBoss:!1,bossId:null})}_buildRegion7YomiNoKage(){this._heightFn=(n,s)=>{let r=Math.sin(n*.06)*10,a=Math.abs(s-r);return Math.abs(s)<=5.5?.35:a<8?-1.1:.4+Math.sin(n*.08+s*.08)*.4},this._buildSkyDome("#050512","#101230","#182c52",{stars:!0,starSeed:77}),this._setupLighting({skyColor:4880584,groundColor:723738,hemiIntensity:.75,dirColor:8836351,dirIntensity:1.2,dirPos:[-22,42,-26],fogColor:725030,fogDensity:.014}),this._buildTerrain(this.textures.obsidian,16,14,{roughness:.48,metalness:.28}),this._buildWaterPlane(0,-.4,0,140,115,1460856,2267391,.82);let e=gi(7771),t=new Te({map:this.textures.obsidian,color:2104376,emissive:1714264,emissiveIntensity:.55,roughness:.35,metalness:.4});for(let n=0;n<24;n++){let s=(e()-.5)*108,r=(e()>.5?1:-1)*(12+e()*34),a=4.5+e()*11,o=new ee(new Nn(1.4+e()*2.2,0),t);o.scale.set(.75,1.8+e()*1.1,.75),o.position.set(s,a,r),this.regionGroup.add(o),this._floatingProps.push({mesh:o,baseY:a,amp:.55+e()*.65,speed:.8+e()*.9,phase:e()*Math.PI*2,rotSpeed:(e()-.5)*.35})}for(let[n,s,r]of[[-18,-14,13.5],[14,15,14.5],[34,-18,12.5]]){let a=this._buildTorii(n,s,.4,1.15,{y:r,obsidian:!0,inverted:!0,collide:!1});this._floatingProps.push({mesh:a,baseY:r,amp:.45,speed:1,phase:n*.2,rotSpeed:0})}this._buildSecretWall(2,6,-26,0,5.8,4.8),this._buildPickup("relic_seventh_seal","relic","The Seventh Seal",6,-33,7402751,{relicId:4});for(let n of[-30,-10,10,30])this._buildStoneLantern(n,-5.8,1.15,5434623,n===-10||n===30),this._buildStoneLantern(n,5.8,1.15,5434623,!1);this._buildHokora(-42,10,7),this._buildNPC("yomi_guide","Veil-Walker Spirit",-22,9,1451076,7137535,5697791),this._buildStele("yomi_7","Tablet of Yomi-no-Kage",22,12,7),this._buildPickup("talisman_yomi_7","talisman","Soul-Veil Talisman",-2,22,6485247,{talismanId:5}),this._buildParticles({count:320,color:6484223,size:.28,vy:.65,vx:.2,swirl:.85,maxY:16,seed:801}),this._enemySpawns.push({kind:"yomi_phantom",x:-14,z:0,isBoss:!1,bossId:null},{kind:"yomi_phantom",x:12,z:-2,isBoss:!1,bossId:null},{kind:"void_oni",x:34,z:2,isBoss:!1,bossId:null})}_buildRegion8PalaceOfTheLastSun(){this._heightFn=(l,c)=>Bs(-24,4,l)*3.2,this._buildSkyDome("#0d080c","#2c1814","#7a4818",{stars:!0,starSeed:88}),this._setupLighting({skyColor:16765562,groundColor:2364946,hemiIntensity:.85,dirColor:16768150,dirIntensity:1.65,dirPos:[50,42,0],fogColor:2496530,fogDensity:.0095}),this._buildTerrain(this.textures.obsidian,20,18,{color:2958384,roughness:.34,metalness:.38});let e=new Te({color:9310744,roughness:.84,metalness:.08});for(let l=-48;l<=44;l+=2){let c=this.getGroundHeight(l,0),d=this.getGroundHeight(l+2,0),f=Math.atan2(d-c,2),u=new ee(new Y(2.15,.08,7.2),e);u.position.set(l+1,(c+d)*.5+.04,0),u.rotation.z=f,u.receiveShadow=!0,this.regionGroup.add(u)}let t=new Te({map:this.textures.goldFiligree,roughness:.28,metalness:.78}),n=new Te({map:this.textures.obsidian,roughness:.35,metalness:.4});for(let l of[-34,-18,-2,14,48])for(let c of[-15,15]){let d=this.getGroundHeight(l,c),f=new ee(new se(.92,1.08,14,12),t);f.position.set(l,d+7,c),f.castShadow=!0,this.regionGroup.add(f);let u=new ee(new Y(2.8,.9,2.8),n);u.position.set(l,d+14.2,c),this.regionGroup.add(u),this._addCircleCollider(l,c,1.15)}this._buildBrazier(-24,-8,16755240,!0,1.25),this._buildBrazier(-24,8,16755240,!1,1.25),this._buildBrazier(6,-10,16758832,!0,1.3),this._buildBrazier(6,10,16758832,!0,1.3),this._buildBrazier(46,-12,16758832,!1,1.3),this._buildBrazier(46,12,16758832,!1,1.3);let s=new ce;s.position.set(96,38,0),s.lookAt(0,12,0);let r=new ee(new Is(19,36),new nt({color:460042,fog:!1}));s.add(r);let a=new ee(new Qt(19.2,23.8,48),new nt({color:16763724,side:ht,fog:!1}));s.add(a);let o=new ee(new Qt(24.5,31.5,48),new nt({color:16747546,transparent:!0,opacity:.42,side:ht,fog:!1}));s.add(o);let h=new nt({color:16769144,side:ht,fog:!1});for(let l=0;l<6;l++){let c=new ee(new Qt(21,26,8,1,l*1.05,.55),h);c.position.z=.2,s.add(c)}this.regionGroup.add(s),this._celestialProps.push({mesh:o,pulseScale:.05},{mesh:s,rotZ:.04}),this._buildBossArena(30,0,17,5,"kurogane_munetaka",16762940),this._buildHokora(-42,-10,8),this._buildStele("palace_8","Oath of the Last Sun",-30,10,8),this._buildPickup("relic_last_sun","relic","Crown of the Eclipse",-14,-18,16767066,{relicId:5}),this._buildParticles({count:320,color:16766571,size:.24,vy:.85,vx:-.35,swirl:.55,maxY:22,seed:901})}};var _i=new A,vi=new A;function $e(i,e,t){return i<e?e:i>t?t:i}function re(i,e,t){return i+(e-i)*t}function et(i,e,t,n){return re(i,e,1-Math.exp(-t*n))}function rs(i,e,t,n){let s=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return s<-Math.PI&&(s+=Math.PI*2),i+s*(1-Math.exp(-t*n))}function Mt(i,e,t){let n=$e((t-i)/(e-i),0,1);return n*n*(3-2*n)}function yn(){let i=new Set,e=new Set,t=new Set,n=[];function s(y){return i.add(y),y}function r(y,m=!0){return e.add(y),m&&y.emissive&&typeof y.emissiveIntensity=="number"&&n.push({mat:y,baseEmissive:y.emissive.clone(),baseIntensity:y.emissiveIntensity}),y}function a(y,m=!0){let p=new Te(y);return r(p,m)}function o(y,m=!0){let p=new Zr(y);return r(p,m)}function h(y){let m=new nt(y);return r(m,!1)}function l(y,m,p={}){s(y),e.has(m)||r(m,!m.transparent&&m.isMeshStandardMaterial);let x=new ee(y,m),_=p.castShadow!==void 0?p.castShadow:!m.transparent,v=p.receiveShadow!==void 0?p.receiveShadow:!m.transparent;return x.castShadow=_,x.receiveShadow=v,p.pos&&x.position.set(p.pos[0],p.pos[1],p.pos[2]),p.rot&&x.rotation.set(p.rot[0],p.rot[1],p.rot[2]),p.scale&&(Array.isArray(p.scale)?x.scale.set(p.scale[0],p.scale[1],p.scale[2]):x.scale.setScalar(p.scale)),p.name&&(x.name=p.name),x}let c=new Ie(16773350),d=0;function f(y){let m=$e(Number(y)||0,0,1);if(!(Math.abs(m-d)<.001&&m===0)){d=m;for(let p=0;p<n.length;p++){let x=n[p];m<=.001?(x.mat.emissive.copy(x.baseEmissive),x.mat.emissiveIntensity=x.baseIntensity):(x.mat.emissive.copy(x.baseEmissive).lerp(c,m),x.mat.emissiveIntensity=Math.max(x.baseIntensity,m*2.1))}}}function u(y,m,p){y.emissive.setHex(m),y.emissiveIntensity=p;for(let x=0;x<n.length;x++)if(n[x].mat===y){n[x].baseEmissive.setHex(m),n[x].baseIntensity=p;break}}function g(){for(let y of i)y.dispose();for(let y of e)y.dispose();for(let y of t)y.dispose();i.clear(),e.clear(),t.clear(),n.length=0}return{trackGeo:s,trackMat:r,stdMat:a,physMat:o,basicMat:h,makeMesh:l,setHitFlash:f,updateBaseEmissive:u,dispose:g,textures:t}}function Qn(i,e,t=16){let n=new Float32Array(t*2*3),s=new Float32Array(t*2*3),r=[];for(let p=0;p<t-1;p++){let x=p*2,_=x+1,v=x+2,R=x+3;r.push(x,_,v,_,R,v)}let a=new gt;a.setAttribute("position",new At(n,3)),a.setAttribute("color",new At(s,3)),a.setIndex(r),i.trackGeo(a);let o=i.basicMat({vertexColors:!0,transparent:!0,opacity:.88,blending:un,side:ht,depthWrite:!1}),h=new ee(a,o);h.frustumCulled=!1,h.visible=!1,h.name="weaponSlashTrail",e.add(h);let l=[],c=new Ie(16770728),d=new Ie(16742178),f=!1,u=0;function g(p,x){c.setHex(p),d.setHex(x)}function y(){l.length=0,h.visible=!1,u=0}function m(p,x,_,v){if(p&&!f&&(l.length=0),f=p,p){u=Math.min(1,u+v*16);let P=e.worldToLocal(_i.copy(x)).clone(),W=e.worldToLocal(vi.copy(_)).clone();l.unshift({tip:P,base:W}),l.length>t&&l.pop()}else{if(u=Math.max(0,u-v*9),u<=.01){l.length=0,h.visible=!1;return}l.length>2&&l.pop()}if(l.length<2){h.visible=!1;return}h.visible=!0;let R=l.length,E=a.attributes.position,T=a.attributes.color;for(let P=0;P<t;P++){let W=Math.min(P,R-1),M=l[W],S=P/Math.max(1,R-1),O=Math.pow(Math.max(0,1-S),1.6)*u,H=re(c.r,d.r,S)*O,V=re(c.g,d.g,S)*O,Q=re(c.b,d.b,S)*O,k=P*2;E.setXYZ(k,M.tip.x,M.tip.y,M.tip.z),E.setXYZ(k+1,M.base.x,M.base.y,M.base.z),T.setXYZ(k,H,V,Q),T.setXYZ(k+1,H*.45,V*.45,Q*.45)}E.needsUpdate=!0,T.needsUpdate=!0,a.setDrawRange(0,(R-1)*6)}return{mesh:h,setPalette:g,update:m,reset:y}}function as(i,e={}){let{bladeLength:t=1.02,bladeWidth:n=.032,hiltLength:s=.27,curvature:r=.045,bladeColor:a=1711656,edgeColor:o=14201956,edgeEmissive:h=5585680,edgeEmissiveIntensity:l=.45,tsubaColor:c=13212734,hiltColor:d=8131612,wrapColor:f=1708565}=e,u=new ce;u.name="katana";let g=i.stdMat({color:d,roughness:.72,metalness:.1}),y=i.stdMat({color:f,roughness:.85,metalness:.05}),m=i.stdMat({color:c,roughness:.3,metalness:.88}),p=i.physMat({color:a,metalness:.88,roughness:.22,clearcoat:.5}),x=i.stdMat({color:o,metalness:.92,roughness:.14,emissive:h,emissiveIntensity:l}),_=i.makeMesh(new se(.015,.013,s,8),g,{pos:[0,-s*.5,0]});u.add(_);let v=6;for(let H=0;H<v;H++){let V=-.025-H/v*(s-.04),Q=i.makeMesh(new mt(.0155,.0032,6,10),y,{pos:[0,V,0],rot:[Math.PI*.5+(H%2===0?.22:-.22),0,0]});u.add(Q)}u.add(i.makeMesh(new se(.016,.014,.02,8),m,{pos:[0,-s,0]})),u.add(i.makeMesh(new se(.017,.016,.018,8),m,{pos:[0,-.008,0]}));let R=i.makeMesh(new se(.046,.046,.009,16),m,{pos:[0,.005,0]});R.scale.set(1,1,.84),u.add(R),u.add(i.makeMesh(new Y(.014,.028,.032),m,{pos:[0,.024,0]}));let E=6,T=t/E;for(let H=0;H<E;H++){let V=H/E,Q=(H+1)/E,k=(V+Q)*.5,$=r*k*k,B=2*r*k/t,ae=1-k*.42,oe=n*ae,me=.035+k*t,I=i.makeMesh(new Y(.0075*ae,T*1.03,oe*.62),p,{pos:[0,me,$-oe*.16],rot:[-Math.atan(B),0,0]}),Pe=i.makeMesh(new Y(.0038*ae,T*1.03,oe*.44),x,{pos:[0,me,$+oe*.28],rot:[-Math.atan(B),0,0]});u.add(I,Pe)}let P=r,W=.035+t,M=i.makeMesh(new Je(n*.28,.075,4),x,{pos:[0,W+.032,P+.004],rot:[-.08,Math.PI*.25,0],scale:[.35,1,1]});u.add(M);let S=new Ke;S.position.set(0,.06,.01);let O=new Ke;return O.position.set(0,W+.065,P+.008),u.add(S,O),{group:u,bladeBase:S,bladeTip:O,edgeMat:x,spineMat:p}}function Vg(i,e={}){let{length:t=1.04,curvature:n=.042,lacquerColor:s=1118744,trimColor:r=13212734,cordColor:a=9312032}=e,o=new ce;o.name="scabbard";let h=i.physMat({color:s,metalness:.25,roughness:.24,clearcoat:.75}),l=i.stdMat({color:r,metalness:.85,roughness:.28}),c=i.stdMat({color:a,roughness:.82,metalness:.05}),d=5,f=t/d;for(let u=0;u<d;u++){let g=(u+.5)/d,y=n*g*g,m=2*n*g/t,p=i.makeMesh(new Y(.022,f*1.04,.044),h,{pos:[0,-g*t,y],rot:[Math.atan(m),0,0]});o.add(p)}return o.add(i.makeMesh(new Y(.026,.024,.048),l,{pos:[0,-.01,0]})),o.add(i.makeMesh(new Y(.024,.032,.045),l,{pos:[0,-t,n]})),o.add(i.makeMesh(new Y(.029,.075,.052),c,{pos:[0,-.22,n*.05]})),o}function Hs(i,e,t,n,s=1,r=1){let a=new ce;for(let o=0;o<3;o++){let h=(.14+o*.018)*r,l=.052*r,c=i.makeMesh(new Y(.024*r,l,h),e,{pos:[s*(.045+o*.012)*r,-o*.048*r,0],rot:[0,0,-s*(.28+o*.08)]}),d=i.makeMesh(new Y(.027*r,.008*r,h*1.02),t,{pos:[s*(.045+o*.012)*r,-o*.048*r-l*.42,0],rot:[0,0,-s*(.28+o*.08)]}),f=i.makeMesh(new Y(.028*r,.011*r,h*.72),n,{pos:[s*(.045+o*.012)*r,-o*.048*r+l*.35,0],rot:[0,0,-s*(.28+o*.08)]});a.add(c,d,f)}return a}function sh(i,e=.36,t=.14,n,s=null){let r=new ce,a=i.makeMesh(new Je(e,t,20,1,!1),n,{pos:[0,t*.5,0]});if(r.add(a),s){let o=i.makeMesh(new mt(e*.99,.012,8,24),s,{pos:[0,.004,0],rot:[Math.PI*.5,0,0]});r.add(o)}return r}function id(i,e,t,n,s,r){let a=new ce,o=i.makeMesh(new se(e*.82,e*.82,n,16),s,{rot:[Math.PI*.5,0,0]}),h=i.makeMesh(new mt(e*.74,n*.45,8,20),s),l=i.makeMesh(new se(e*.24,e*.24,n*1.45,12),r||s,{rot:[Math.PI*.5,0,0]});a.add(o,h,l);let c=Math.PI*2*e*.45/t,d=e*.24;for(let f=0;f<t;f++){let u=f/t*Math.PI*2,g=i.makeMesh(new Y(c,d,n*.92),s,{pos:[Math.cos(u)*e*.9,Math.sin(u)*e*.9,0],rot:[0,0,u-Math.PI*.5]});a.add(g)}return a}function sd(i,e={}){let{shaftLength:t=1.65,bladeLength:n=.62,shaftColor:s=2234902,bladeColor:r=13620962,emissive:a=0,emissiveIntensity:o=0,trimColor:h=13212734}=e,l=new ce,c=i.stdMat({color:s,roughness:.65,metalness:.25}),d=i.stdMat({color:h,roughness:.3,metalness:.88}),f=i.physMat({color:r,metalness:.9,roughness:.16,clearcoat:.5,emissive:a,emissiveIntensity:o});l.add(i.makeMesh(new se(.018,.02,t,8),c,{pos:[0,t*.2,0]}));let u=t*.7;l.add(i.makeMesh(new se(.028,.024,.07,8),d,{pos:[0,u,0]})),l.add(i.makeMesh(new Je(.024,.08,6),d,{pos:[0,-t*.32,0],rot:[Math.PI,0,0]}));for(let m=0;m<4;m++){let p=(m+.5)/4,x=.07*p*p,_=.055*(1-p*.35);l.add(i.makeMesh(new Y(.011,n/4*1.08,_),f,{pos:[0,u+.04+p*n,x],rot:[-.14*p,0,0]}))}l.add(i.makeMesh(new Je(.028,.14,4),f,{pos:[0,u+.04+n+.055,.082],rot:[-.22,Math.PI*.25,0],scale:[.38,1,1]}));let g=new Ke;g.position.set(0,u+.05,0);let y=new Ke;return y.position.set(0,u+n+.14,.09),l.add(g,y),{group:l,bladeBase:g,bladeTip:y,bladeMat:f}}function Wg(i,e=1.85){let t=new ce,n=i.stdMat({color:2500656,metalness:.82,roughness:.42}),s=i.stdMat({color:6054512,metalness:.9,roughness:.28}),r=i.stdMat({color:16733457,emissive:16726792,emissiveIntensity:.9,roughness:.35});t.add(i.makeMesh(new se(.042,.036,e*.34,8),n,{pos:[0,-e*.12,0]}));let a=e*.68;t.add(i.makeMesh(new se(.115,.052,a,8),n,{pos:[0,e*.36,0]})),t.add(i.makeMesh(new it(.115,10,8),n,{pos:[0,e*.7,0]}));for(let l=0;l<3;l++){let c=e*(.22+l*.2),d=re(.068,.112,l/2);t.add(i.makeMesh(new mt(d,.012,6,12),r,{pos:[0,c,0],rot:[Math.PI*.5,0,0]}))}for(let l=0;l<5;l++){let c=l/4,d=e*(.14+c*.52),f=re(.06,.114,c);for(let u=0;u<6;u++){let g=u/6*Math.PI*2+l*.52;t.add(i.makeMesh(new Je(.022,.055,5),s,{pos:[Math.cos(g)*(f+.018),d,Math.sin(g)*(f+.018)],rot:[0,-g,-Math.PI*.5]}))}}let o=new Ke;o.position.set(0,e*.15,0);let h=new Ke;return h.position.set(0,e*.78,0),t.add(o,h),{group:t,bladeBase:o,bladeTip:h,magmaMat:r}}function Yt(i=1,e={}){let t={hipY:(e.hipY??.96)*i,torsoY:(e.torsoY??.14)*i,chestY:(e.chestY??.24)*i,neckY:(e.neckY??.23)*i,headY:(e.headY??.09)*i,shoulderX:(e.shoulderX??.21)*i,shoulderY:(e.shoulderY??.16)*i,upperArmLen:(e.upperArmLen??.28)*i,forearmLen:(e.forearmLen??.26)*i,hipX:(e.hipX??.11)*i,thighLen:(e.thighLen??.44)*i,shinLen:(e.shinLen??.43)*i},n=new ce;n.name="root";let s=new ce;s.name="hips",s.position.set(0,t.hipY,0),n.add(s);let r=new ce;r.name="torso",r.position.set(0,t.torsoY,0),s.add(r);let a=new ce;a.name="chest",a.position.set(0,t.chestY,0),r.add(a);let o=new ce;o.name="neck",o.position.set(0,t.neckY,0),a.add(o);let h=new ce;h.name="head",h.position.set(0,t.headY,0),o.add(h);let l=new ce;l.name="leftShoulder",l.position.set(-t.shoulderX,t.shoulderY,0),a.add(l);let c=new ce;c.name="leftUpperArm",l.add(c);let d=new ce;d.name="leftForearm",d.position.set(0,-t.upperArmLen,0),c.add(d);let f=new ce;f.name="leftHand",f.position.set(0,-t.forearmLen,0),d.add(f);let u=new ce;u.name="rightShoulder",u.position.set(t.shoulderX,t.shoulderY,0),a.add(u);let g=new ce;g.name="rightUpperArm",u.add(g);let y=new ce;y.name="rightForearm",y.position.set(0,-t.upperArmLen,0),g.add(y);let m=new ce;m.name="rightHand",m.position.set(0,-t.forearmLen,0),y.add(m);let p=new ce;p.name="leftThigh",p.position.set(-t.hipX,-.02*i,0),s.add(p);let x=new ce;x.name="leftShin",x.position.set(0,-t.thighLen,0),p.add(x);let _=new ce;_.name="leftFoot",_.position.set(0,-t.shinLen,0),x.add(_);let v=new ce;v.name="rightThigh",v.position.set(t.hipX,-.02*i,0),s.add(v);let R=new ce;R.name="rightShin",R.position.set(0,-t.thighLen,0),v.add(R);let E=new ce;return E.name="rightFoot",E.position.set(0,-t.shinLen,0),R.add(E),{root:n,hips:s,torso:r,chest:a,neck:o,head:h,leftShoulder:l,leftUpperArm:c,leftForearm:d,leftHand:f,rightShoulder:u,rightUpperArm:g,rightForearm:y,rightHand:m,leftThigh:p,leftShin:x,leftFoot:_,rightThigh:v,rightShin:R,rightFoot:E,baseHipY:t.hipY,proportions:t}}var td=["hips","torso","chest","neck","head","leftShoulder","leftUpperArm","leftForearm","leftHand","rightShoulder","rightUpperArm","rightForearm","rightHand","leftThigh","leftShin","leftFoot","rightThigh","rightShin","rightFoot"];function rh(i,e,t,n){for(let o=0;o<td.length;o++){let h=td[o],l=i[h];if(!l)continue;let c=e[h],d=c&&c[0]||0,f=c&&c[1]||0,u=c&&c[2]||0;l.rotation.x=rs(l.rotation.x,d,t,n),l.rotation.y=rs(l.rotation.y,f,t,n),l.rotation.z=rs(l.rotation.z,u,t,n)}let s=i.baseHipY+(e.hipOffsetY||0),r=e.hipOffsetZ||0,a=e.hipOffsetX||0;i.hips.position.y=et(i.hips.position.y,s,t,n),i.hips.position.z=et(i.hips.position.z,r,t,n),i.hips.position.x=et(i.hips.position.x,a,t,n)}function ah(i,e,t,n=.08){let s=Math.sin(e),r=Math.cos(e),a=Math.max(0,s),o=Math.max(0,-s);i.hipOffsetY=(i.hipOffsetY||0)-Math.abs(s)*.048*t+.018*t,i.hips=[0,-s*.14*t,r*.03*t],i.torso=[n*t,s*.18*t,-r*.025*t],i.leftThigh=[-s*.62*t,0,0],i.leftShin=[a*.72*t+.08*t,0,0],i.leftFoot=[-a*.25*t+Math.max(0,-s)*.2*t,0,0],i.rightThigh=[s*.62*t,0,0],i.rightShin=[o*.72*t+.08*t,0,0],i.rightFoot=[-o*.25*t+Math.max(0,s)*.2*t,0,0],i.leftUpperArm=[s*.48*t,0,.12],i.leftForearm=[-.35-o*.3*t,0,0],i.rightUpperArm=[-s*.35*t,0,-.16],i.rightForearm=[-.42-a*.2*t,0,0]}function rd(){let i=yn(),e=Yt(1,{hipY:.96,torsoY:.14,chestY:.24,neckY:.23,headY:.09,shoulderX:.22,shoulderY:.17,upperArmLen:.28,forearmLen:.26,hipX:.11,thighLen:.45,shinLen:.44}),t=i.physMat({color:1382432,metalness:.62,roughness:.26,clearcoat:.72,clearcoatRoughness:.18}),n=i.stdMat({color:2501430,metalness:.78,roughness:.34}),s=i.stdMat({color:13936202,metalness:.9,roughness:.26}),r=i.stdMat({color:10033444,roughness:.78,metalness:.08}),a=i.stdMat({color:1842724,roughness:.9,metalness:.04}),o=i.stdMat({color:2631214,roughness:.88,metalness:.04}),h=i.physMat({color:15262940,roughness:.28,metalness:.05,clearcoat:.58,clearcoatRoughness:.24}),l=i.stdMat({color:1709848,roughness:.95,metalness:0}),c=i.stdMat({color:16751164,emissive:16736792,emissiveIntensity:2.2,roughness:.2},!1),d=i.stdMat({color:10360352,roughness:.82,metalness:.04,side:ht}),f=i.stdMat({color:7034946,roughness:.92,metalness:0});e.hips.add(i.makeMesh(new se(.16,.17,.15,10),a)),e.hips.add(i.makeMesh(new se(.172,.176,.075,12),r,{pos:[0,.045,0]})),e.hips.add(i.makeMesh(new mt(.172,.012,8,16),s,{pos:[0,.045,0],rot:[Math.PI*.5,0,0]}));let u=[],g=[{pos:[-.11,-.02,.13],rot:[.12,-.25,0]},{pos:[.11,-.02,.13],rot:[.12,.25,0]},{pos:[-.18,-.02,0],rot:[0,0,.16]},{pos:[.18,-.02,0],rot:[0,0,-.16]},{pos:[0,-.02,-.15],rot:[-.12,0,0]}];for(let k=0;k<g.length;k++){let $=g[k],B=new ce;B.position.set($.pos[0],$.pos[1],$.pos[2]),B.rotation.set($.rot[0],$.rot[1],$.rot[2]);for(let ae=0;ae<3;ae++){let oe=k===2||k===3?.022:.13+ae*.012,me=k===2||k===3?.14+ae*.012:.022;B.add(i.makeMesh(new Y(oe,.068,me),t,{pos:[0,-.045-ae*.072,0]})),B.add(i.makeMesh(new Y(oe*1.04,.012,me*1.04),r,{pos:[0,-.018-ae*.072,0]})),ae===2&&B.add(i.makeMesh(new Y(oe*1.05,.01,me*1.05),s,{pos:[0,-.078-ae*.072,0]}))}e.hips.add(B),u.push(B)}e.torso.add(i.makeMesh(new se(.175,.148,.24,10),t,{pos:[0,.09,0]}));for(let k=0;k<3;k++)e.torso.add(i.makeMesh(new se(.18+k*.004,.176+k*.004,.022,12),r,{pos:[0,.02+k*.068,0]}));let y=i.makeMesh(new Y(.36,.26,.24),t,{pos:[0,.08,.01]});e.chest.add(y),e.chest.add(i.makeMesh(new Y(.32,.22,.05),t,{pos:[0,.09,.135]})),e.chest.add(i.makeMesh(new Y(.34,.018,.26),s,{pos:[0,.205,.01]})),e.chest.add(i.makeMesh(new Y(.33,.016,.255),s,{pos:[0,-.04,.01]}));for(let k=-.1;k<=.101;k+=.066)e.chest.add(i.makeMesh(new Y(.018,.2,.02),r,{pos:[k,.09,.158]}));e.chest.add(i.makeMesh(new mt(.11,.024,8,16),r,{pos:[0,.22,.01],rot:[Math.PI*.5,0,0]})),e.neck.add(i.makeMesh(new se(.058,.068,.11,10),o,{pos:[0,.04,0]})),e.head.add(i.makeMesh(new it(.112,14,12),n,{pos:[0,.09,-.01],scale:[.94,1.06,1]}));let m=new ce;m.position.set(0,.085,.068),m.add(i.makeMesh(new it(.094,14,12,-Math.PI*.45,Math.PI*.9,.2,Math.PI*.78),h,{scale:[.96,1.15,.68]})),m.add(i.makeMesh(new Je(.068,.09,6),h,{pos:[0,-.072,.015],rot:[Math.PI,0,0],scale:[1,.9,.65]})),m.add(i.makeMesh(new Y(.006,.065,.008),l,{pos:[.032,.038,.054],rot:[0,0,-.34]})),m.add(i.makeMesh(new Y(.005,.045,.008),l,{pos:[-.042,-.028,.051],rot:[0,0,.48]}));for(let k of[-1,1])m.add(i.makeMesh(new Y(.036,.012,.012),l,{pos:[k*.034,.016,.056],rot:[0,k*.25,-k*.14]})),m.add(i.makeMesh(new Y(.024,.0065,.014),c,{pos:[k*.034,.016,.059],rot:[0,k*.25,-k*.14],castShadow:!1}));e.head.add(m),e.head.add(i.makeMesh(new it(.124,14,10,0,Math.PI*2,0,Math.PI*.56),t,{pos:[0,.105,-.012],scale:[1,.96,1.06]}));for(let k of[-1,1])e.head.add(i.makeMesh(new Y(.014,.11,.008),s,{pos:[k*.038,.22,.088],rot:[.18,0,-k*.42]}));e.head.add(i.makeMesh(new se(.026,.034,.09,8),a,{pos:[0,.205,-.095],rot:[-.65,0,0]})),e.head.add(i.makeMesh(new mt(.028,.006,6,10),r,{pos:[0,.18,-.078],rot:[Math.PI*.5-.65,0,0]})),e.head.add(i.makeMesh(new se(.11,.145,.085,12,1,!0,Math.PI*.65,Math.PI*1.7),t,{pos:[0,.055,-.025]})),e.leftShoulder.add(Hs(i,t,s,r,-1,1)),e.rightShoulder.add(Hs(i,t,s,r,1,1));for(let k of[-1,1]){let $=k<0?e.leftUpperArm:e.rightUpperArm,B=k<0?e.leftForearm:e.rightForearm,ae=k<0?e.leftHand:e.rightHand;$.add(i.makeMesh(new se(.056,.048,.26,10),o,{pos:[0,-.14,0]})),B.add(i.makeMesh(new se(.047,.038,.24,10),t,{pos:[0,-.12,0]})),B.add(i.makeMesh(new Y(.02,.18,.06),s,{pos:[k*.038,-.12,0]})),ae.add(i.makeMesh(new Y(.052,.072,.06),n,{pos:[0,-.035,.01]}))}for(let k of[-1,1]){let $=k<0?e.leftThigh:e.rightThigh,B=k<0?e.leftShin:e.rightShin,ae=k<0?e.leftFoot:e.rightFoot;$.add(i.makeMesh(new se(.115,.132,.44,10),a,{pos:[0,-.22,0]})),$.add(i.makeMesh(new Y(.026,.42,.17),a,{pos:[0,-.22,.04]})),B.add(i.makeMesh(new Y(.095,.095,.055),t,{pos:[0,-.01,.075]})),B.add(i.makeMesh(new Y(.07,.014,.06),s,{pos:[0,.035,.076]})),B.add(i.makeMesh(new se(.068,.052,.4,10),t,{pos:[0,-.21,0]})),B.add(i.makeMesh(new mt(.062,.008,6,12),r,{pos:[0,-.12,0],rot:[Math.PI*.5,0,0]})),B.add(i.makeMesh(new mt(.056,.008,6,12),r,{pos:[0,-.3,0],rot:[Math.PI*.5,0,0]})),ae.add(i.makeMesh(new Y(.088,.052,.19),o,{pos:[0,-.024,.045]})),ae.add(i.makeMesh(new Y(.094,.018,.21),f,{pos:[0,-.052,.045]}))}let p=new ce;p.name="katanaMount",p.position.set(0,-.04,.035),p.rotation.set(Math.PI*.48,0,0),e.rightHand.add(p);let x=as(i,{bladeLength:1.04,curvature:.048,bladeColor:1250847,edgeColor:15123304,edgeEmissive:7030800,edgeEmissiveIntensity:.55,tsubaColor:14264901,hiltColor:9377055});p.add(x.group);let _=Vg(i,{length:1.06,lacquerColor:1184538,trimColor:13936202,cordColor:10033444});_.position.set(-.21,.02,-.04),_.rotation.set(.95,.18,.25),e.hips.add(_);let v=[],R=e.chest;for(let k=0;k<6;k++){let $=new ce;$.name=`scarfSegment_${k}`,k===0?$.position.set(0,.2,-.12):$.position.set(0,-.145,-.025);let B=re(.145,.065,k/5),ae=i.makeMesh(new Y(B,.16,.016),d,{pos:[0,-.075,0]});$.add(ae),k===5&&$.add(i.makeMesh(new Y(B*.9,.02,.018),s,{pos:[0,-.15,0]})),R.add($),v.push($),R=$}let E=Qn(i,e.root,18),T="idle",P=0,W=0,M=1,S=new Float32Array(6);function O(k){let $=k||new A;return e.root.updateMatrixWorld(!0),x.bladeTip.getWorldPosition($)}function H(k){let $=k||new A;return e.root.updateMatrixWorld(!0),x.bladeBase.getWorldPosition($)}function V(k){M=$e(Number(k)||1,1,3);let $=M>1?1.45:.55;i.updateBaseEmissive(x.edgeMat,M>1?16755251:7030800,$)}function Q(k="idle",$=.016,B=0,ae=0){let oe=$e($||.016,.001,.05),me=typeof ae=="number"?ae:ae?.moveSpeed??0;k!==T?(T=k,P=0):P+=oe;let I={},Pe=13,q=!1,te=[Math.PI*.48,0,0],ue=.15,ge=Math.sin(B*2.1);switch(k){case"idle":{I.hipOffsetY=ge*.012,I.hips=[0,.14,0],I.torso=[.03+ge*.015,-.1,0],I.chest=[ge*.02,-.04,0],I.head=[Math.sin(B*.9)*.03,Math.sin(B*.65)*.08,0],I.leftUpperArm=[.12,.1,.18],I.leftForearm=[-.45,.12,0],I.rightUpperArm=[.18,-.15,-.2],I.rightForearm=[-.52,-.08,0],I.rightHand=[.12,0,-.08],I.leftThigh=[-.08,-.1,.05],I.leftShin=[.14,0,0],I.rightThigh=[.06,.14,-.05],I.rightShin=[.1,0,0];break}case"walk":case"run":case"sprint":{let K=k==="sprint",ne=k==="run",ze=me>.05?me:K?7.5:ne?4.8:2.2,Ve=$e(ze*1.85,2.2,13.5);W+=oe*Ve;let L=K?1.25:ne?.95:$e(ze/3,.45,.8),Et=K?.34:ne?.2:.08;ah(I,W,L,Et),I.head=[-Et*.55,0,0],K?(I.rightUpperArm=[.65,-.25,-.32],I.rightForearm=[-.25,0,0],te=[Math.PI*.62,0,-.15],ue=1.05):ne?(I.rightUpperArm=[.42,-.18,-.24],I.rightForearm=[-.42,0,0],ue=.72):ue=.35;break}case"jump":{I.hipOffsetY=.06,I.torso=[.18,0,0],I.leftThigh=[-.75,0,.08],I.leftShin=[1.05,0,0],I.rightThigh=[-.32,0,-.08],I.rightShin=[.55,0,0],I.leftUpperArm=[-.6,0,.48],I.leftForearm=[-.65,0,0],I.rightUpperArm=[.35,-.2,-.45],I.rightForearm=[-.5,0,0],ue=.85,Pe=16;break}case"fall":{I.torso=[.1,0,0],I.leftThigh=[-.45,0,.12],I.leftShin=[.65,0,0],I.rightThigh=[-.2,0,-.12],I.rightShin=[.35,0,0],I.leftUpperArm=[-.85,0,.62],I.leftForearm=[-.4,0,0],I.rightUpperArm=[-.35,-.15,-.55],I.rightForearm=[-.55,0,0],ue=1.25;break}case"land":{I.hipOffsetY=-.22,I.torso=[.36,0,0],I.leftThigh=[-.78,0,.12],I.leftShin=[1.22,0,0],I.rightThigh=[-.68,0,-.12],I.rightShin=[1.1,0,0],I.leftUpperArm=[.35,0,.4],I.rightUpperArm=[.45,-.2,-.35],Pe=20;break}case"dodge":case"dash":{let K=k==="dash";I.hipOffsetY=K?-.16:-.24,I.torso=[K?.58:.45,K?-.2:.35,0],I.leftThigh=[-.85,0,.12],I.leftShin=[1.15,0,0],I.rightThigh=[.55,0,-.1],I.rightShin=[.45,0,0],I.leftUpperArm=[.6,.2,.35],I.rightUpperArm=[.85,-.35,-.35],I.rightForearm=[-.25,0,0],te=[Math.PI*.68,0,0],ue=1.35,Pe=22;break}case"atk1":{let K=$e(P/.38,0,1),ne=Mt(.18,.72,K);I.hipOffsetY=-.08,I.hips=[0,re(-.35,.52,ne),0],I.torso=[.16,re(-.42,.58,ne),0],I.rightUpperArm=[re(-2.05,.55,ne),re(-.4,.75,ne),re(-.55,.42,ne)],I.rightForearm=[re(-.45,-.2,ne),0,0],I.leftUpperArm=[re(-.5,.35,ne),.3,.25],I.leftForearm=[-.75,0,0],I.leftThigh=[-.36,0,.08],I.leftShin=[.42,0,0],I.rightThigh=[.28,0,-.08],I.rightShin=[.22,0,0],te=[Math.PI*.45,0,re(-.35,.45,ne)],q=K>.16&&K<.78,E.setPalette(16771240,16747563),Pe=26,ue=.75;break}case"atk2":{let K=$e(P/.38,0,1),ne=Mt(.15,.72,K);I.hipOffsetY=-.1,I.hips=[0,re(.55,-.62,ne),0],I.torso=[.14,re(.52,-.58,ne),0],I.rightUpperArm=[-.72,re(.95,-1.15,ne),re(.35,-.85,ne)],I.rightForearm=[-.25,0,0],I.leftUpperArm=[.25,-.25,.42],I.leftForearm=[-.65,0,0],I.leftThigh=[.24,0,.08],I.leftShin=[.24,0,0],I.rightThigh=[-.38,0,-.08],I.rightShin=[.46,0,0],te=[Math.PI*.5,0,Math.PI*.5],q=K>.14&&K<.78,E.setPalette(16773310,16750899),Pe=26,ue=.85;break}case"atk3":{let K=$e(P/.52,0,1),ne=Mt(0,.45,K)*Math.PI*2,ze=Mt(.42,.82,K);I.hipOffsetY=re(.08,-.16,ze),I.hips=[0,ne,0],I.torso=[re(-.18,.42,ze),0,0],I.rightUpperArm=[re(-2.55,.72,ze),.15,-.12],I.rightForearm=[re(-.55,-.12,ze),0,0],I.leftUpperArm=[re(-2.25,.48,ze),-.25,.18],I.leftForearm=[-.45,0,0],I.leftThigh=[-.46,0,.1],I.leftShin=[.58,0,0],I.rightThigh=[.35,0,-.1],I.rightShin=[.32,0,0],q=K>.25&&K<.86,E.setPalette(16774092,16739098),Pe=28,ue=1.1;break}case"heavy":{let K=$e(P/.65,0,1),ne=Mt(.35,.78,K);I.hipOffsetY=re(-.05,-.18,ne),I.hips=[0,re(-.65,.65,ne),0],I.torso=[re(-.22,.45,ne),re(-.5,.55,ne),0],I.rightUpperArm=[re(-2.35,.8,ne),re(-.45,.55,ne),re(-.6,.25,ne)],I.rightForearm=[re(-.65,-.1,ne),0,0],I.leftUpperArm=[re(-1.9,.55,ne),-.35,.25],I.leftForearm=[-.55,0,0],I.leftThigh=[-.52,0,.1],I.leftShin=[.64,0,0],I.rightThigh=[.42,0,-.1],I.rightShin=[.35,0,0],q=K>.34&&K<.84,E.setPalette(16733474,11144200),Pe=24,ue=.95;break}case"charged":{let K=$e(P/.72,0,1),ne=Mt(.48,.74,K);I.hipOffsetY=re(-.28,-.12,ne),I.hips=[0,re(.55,-.82,ne),0],I.torso=[re(.42,.22,ne),re(.45,-.68,ne),0],I.rightUpperArm=[re(.32,-.85,ne),re(.95,-1.25,ne),re(.4,-.85,ne)],I.rightForearm=[re(-1.15,-.12,ne),0,0],I.leftUpperArm=[.22,.35,.25],I.leftForearm=[-.95,0,0],I.leftThigh=[-.72,0,.12],I.leftShin=[1.05,0,0],I.rightThigh=[.45,0,-.12],I.rightShin=[.55,0,0],te=[Math.PI*.52,0,re(-.2,Math.PI*.45,ne)],q=K>.46&&K<.86,E.setPalette(16775638,16762914),Pe=28,ue=re(.25,1.35,ne);break}case"deflect":{I.hipOffsetY=-.12,I.hips=[0,-.24,0],I.torso=[.1,.2,0],I.rightUpperArm=[-1.12,.52,-.25],I.rightForearm=[-.95,.35,0],I.leftUpperArm=[-.95,-.35,.28],I.leftForearm=[-1.05,-.25,0],I.leftThigh=[-.38,-.1,.1],I.leftShin=[.52,0,0],I.rightThigh=[.25,.12,-.1],I.rightShin=[.35,0,0],te=[.35,.25,.92],Pe=24;break}case"parry_riposte":{let K=$e(P/.52,0,1),ne=Mt(.2,.65,K);I.hipOffsetY=-.14,I.hips=[0,re(-.4,.45,ne),0],I.torso=[re(.05,.34,ne),re(-.35,.48,ne),0],I.rightUpperArm=[re(-.9,-1.48,ne),re(.4,.15,ne),-.12],I.rightForearm=[re(-1.1,-.06,ne),0,0],I.leftUpperArm=[.3,.25,.45],I.leftForearm=[-.6,0,0],I.leftThigh=[-.55,0,.1],I.leftShin=[.68,0,0],I.rightThigh=[.48,0,-.1],I.rightShin=[.35,0,0],te=[Math.PI*.48,0,0],q=K>.18&&K<.78,E.setPalette(7864302,2267647),Pe=28,ue=1;break}case"spirit":{let K=$e(P/.68,0,1),ne=Mt(.28,.78,K);I.hipOffsetY=re(.14,-.08,ne),I.hips=[0,re(-.55,.85,ne),0],I.torso=[re(-.22,.25,ne),re(-.4,.65,ne),0],I.rightUpperArm=[re(-2.2,-.55,ne),re(-.4,1,ne),re(-.5,.55,ne)],I.rightForearm=[-.18,0,0],I.leftUpperArm=[-1.15,.2,.55],I.leftForearm=[-.55,0,0],I.leftThigh=[-.32,0,.08],I.leftShin=[.48,0,0],I.rightThigh=[.22,0,-.08],I.rightShin=[.38,0,0],q=K>.22&&K<.88,E.setPalette(6750192,1734143),Pe=22,ue=1.3;break}case"heal":{I.hipOffsetY=-.14,I.torso=[.16,0,0],I.head=[.18,0,0],I.leftUpperArm=[-.95,-.45,.25],I.leftForearm=[-1.25,0,0],I.rightUpperArm=[.2,-.15,-.22],I.rightForearm=[-.45,0,0],I.leftThigh=[-.35,0,.08],I.leftShin=[.5,0,0],I.rightThigh=[.22,0,-.08],I.rightShin=[.35,0,0];break}case"stagger":case"hurt":{let K=Math.sin(B*16)*(k==="stagger"?.14:.06);I.hipOffsetY=-.1,I.torso=[-.32,K,K*.5],I.head=[-.28,-K,0],I.leftUpperArm=[-.45,0,.55],I.leftForearm=[-.55,0,0],I.rightUpperArm=[-.35,-.2,-.62],I.rightForearm=[-.45,0,0],I.leftThigh=[-.24,0,.1],I.leftShin=[.38,0,0],I.rightThigh=[.22,0,-.1],I.rightShin=[.32,0,0],Pe=22;break}case"death":{let K=Mt(0,.85,P);I.hipOffsetY=re(0,-.78,K),I.hips=[re(0,-1.42,K),.15*K,.18*K],I.torso=[re(-.2,-.15,K),0,0],I.head=[-.25*K,.2*K,0],I.leftUpperArm=[-.2*K,0,.85*K],I.leftForearm=[-.35*K,0,0],I.rightUpperArm=[.15*K,0,-.95*K],I.rightForearm=[-.25*K,0,0],I.leftThigh=[.2*K,0,.15*K],I.leftShin=[.35*K,0,0],I.rightThigh=[.15*K,0,-.18*K],I.rightShin=[.25*K,0,0],Pe=10;break}case"victory":{I.hipOffsetY=ge*.01,I.torso=[-.06,-.18,0],I.head=[-.08,.12,0],I.rightUpperArm=[-1.45,-.25,-.35],I.rightForearm=[-.35,0,0],I.leftUpperArm=[.22,.2,.24],I.leftForearm=[-.65,0,0],I.leftThigh=[-.1,0,.08],I.leftShin=[.14,0,0],I.rightThigh=[.1,0,-.08],I.rightShin=[.12,0,0],te=[Math.PI*.28,0,-.15],ue=.45;break}case"interact":{I.hipOffsetY=-.06,I.torso=[.24,0,0],I.head=[.18,0,0],I.leftUpperArm=[-.72,-.15,.18],I.leftForearm=[-.45,0,0],I.rightUpperArm=[.16,-.1,-.18],I.rightForearm=[-.42,0,0];break}default:break}rh(e,I,Pe,oe),p.rotation.x=rs(p.rotation.x,te[0],Pe,oe),p.rotation.y=rs(p.rotation.y,te[1],Pe,oe),p.rotation.z=rs(p.rotation.z,te[2],Pe,oe),u[0].rotation.x=et(u[0].rotation.x,.12+Math.max(0,-e.leftThigh.rotation.x)*.75,12,oe),u[1].rotation.x=et(u[1].rotation.x,.12+Math.max(0,-e.rightThigh.rotation.x)*.75,12,oe);let De=2.6+me*.9+ue*3;for(let K=0;K<v.length;K++){let ne=v[K],ze=Math.sin(B*De-K*.78),Ve=Math.cos(B*(De*.65)-K*.62),L=(K===0?.35+ue*.7:.08+ue*.12)+ze*(.14+K*.035),Et=Ve*(.07+K*.032)-e.torso.rotation.y*.18,We=(L-ne.rotation.x)*42;S[K]=(S[K]+We*oe)*Math.exp(-7.5*oe),ne.rotation.x=$e(ne.rotation.x+S[K]*oe,-.3,1.55),ne.rotation.z=et(ne.rotation.z,Et,9,oe)}(q||E.mesh.visible)&&(e.root.updateMatrixWorld(!0),x.bladeTip.getWorldPosition(_i),x.bladeBase.getWorldPosition(vi),E.update(q,_i,vi,oe))}return{group:e.root,skeleton:e,scarfSegments:v,katanaMount:p,scabbard:_,slashTrail:E,updateAnimation:Q,setHitFlash:i.setHitFlash,setPhase:V,getWeaponTipWorldPos:O,getWeaponBaseWorldPos:H,dispose:i.dispose}}function os(i,e,t){let n="idle",s=0,r=0,a=1;function o(l){a=$e(Number(l)||1,1,3),t.onPhaseChange&&t.onPhaseChange(a)}function h(l="idle",c=.016,d=0,f=0){let u=$e(c||.016,.001,.05),g=typeof f=="number"?f:f?.moveSpeed??0;l!==n?(n=l,s=0):s+=u;let y={},m=t.blendSpeed||10,p=!1,x=Math.sin(d*1.9);switch(l){case"idle":{y.hipOffsetY=x*.03*(t.scale||1),y.torso=[.04+x*.025,0,0],y.head=[x*.03,Math.sin(d*.7)*.1,0],y.leftUpperArm=[.15,0,.24],y.leftForearm=[-.45,0,0],y.rightUpperArm=[.22,-.15,-.26],y.rightForearm=[-.55,0,0],y.leftThigh=[-.08,0,.08],y.leftShin=[.16,0,0],y.rightThigh=[.08,0,-.08],y.rightShin=[.14,0,0];break}case"walk":case"run":{let _=$e((g>.05?g:3)*(t.strideScale||1.3),1.8,8.5);r+=u*_,ah(y,r,t.gaitAmp||.85,.12);break}case"telegraph":{let _=Math.sin(d*22)*.06;y.hipOffsetY=-.14*(t.scale||1),y.hips=[0,-.45,0],y.torso=[-.24,-.42+_,0],y.head=[.18,.3,0],y.rightUpperArm=[-2.25,-.35,-.48],y.rightForearm=[-.55,0,0],y.leftUpperArm=[-1.2,.25,.55],y.leftForearm=[-.6,0,0],y.leftThigh=[-.42,0,.12],y.leftShin=[.58,0,0],y.rightThigh=[.32,0,-.12],y.rightShin=[.42,0,0],m=14;break}case"attack1":{let _=$e(s/.65,0,1),v=Mt(.22,.72,_);y.hipOffsetY=re(.05,-.18,v)*(t.scale||1),y.hips=[0,re(-.5,.58,v),0],y.torso=[re(-.25,.48,v),re(-.45,.55,v),0],y.rightUpperArm=[re(-2.35,.78,v),re(-.3,.55,v),re(-.5,.3,v)],y.rightForearm=[re(-.5,-.12,v),0,0],y.leftUpperArm=[re(-.8,.45,v),.2,.45],y.leftForearm=[-.5,0,0],y.leftThigh=[-.45,0,.1],y.leftShin=[.6,0,0],y.rightThigh=[.35,0,-.1],y.rightShin=[.35,0,0],p=_>.22&&_<.78,m=20;break}case"attack2":{let _=$e(s/.68,0,1),v=Mt(.18,.76,_);y.hipOffsetY=-.12*(t.scale||1),y.hips=[0,re(.68,-.78,v),0],y.torso=[.22,re(.62,-.72,v),0],y.rightUpperArm=[-.75,re(1.05,-1.25,v),re(.45,-.95,v)],y.rightForearm=[-.2,0,0],y.leftUpperArm=[-.75,re(-.95,1.05,v),re(-.4,.85,v)],y.leftForearm=[-.25,0,0],y.leftThigh=[.32,0,.1],y.leftShin=[.35,0,0],y.rightThigh=[-.48,0,-.1],y.rightShin=[.58,0,0],p=_>.16&&_<.8,m=22;break}case"attack3":{let _=$e(s/.82,0,1),v=Mt(.05,.55,_)*Math.PI*2,R=Mt(.48,.86,_);y.hipOffsetY=re(.12,-.24,R)*(t.scale||1),y.hips=[0,v,0],y.torso=[re(-.28,.55,R),0,0],y.rightUpperArm=[re(-2.5,.85,R),.1,-.25],y.leftUpperArm=[re(-2.5,.85,R),-.1,.25],y.rightForearm=[-.25,0,0],y.leftForearm=[-.25,0,0],y.leftThigh=[-.55,0,.14],y.leftShin=[.75,0,0],y.rightThigh=[.42,0,-.14],y.rightShin=[.48,0,0],p=_>.25&&_<.88,m=20;break}case"leap":{let _=$e(s/.78,0,1),v=Math.sin(_*Math.PI);y.hipOffsetY=(v*.65-.18*(1-v))*(t.scale||1),y.torso=[re(-.25,.52,_),0,0],y.rightUpperArm=[re(-2.4,.75,Mt(.55,.92,_)),0,-.35],y.leftUpperArm=[re(-2.1,.65,Mt(.55,.92,_)),0,.35],y.leftThigh=[-.75*v-.35,0,.14],y.leftShin=[1.05*v+.45,0,0],y.rightThigh=[-.55*v-.25,0,-.14],y.rightShin=[.85*v+.35,0,0],p=_>.52&&_<.94,m=18;break}case"phase_shift":{let _=Math.sin($e(s/1.1,0,1)*Math.PI);y.hipOffsetY=-.12*_*(t.scale||1),y.torso=[-.38*_,0,0],y.head=[-.45*_,Math.sin(d*24)*.08,0],y.leftUpperArm=[-.85*_,-.3,.95*_+.25],y.rightUpperArm=[-.85*_,.3,-.95*_-.25],y.leftForearm=[-.65,0,0],y.rightForearm=[-.65,0,0],y.leftThigh=[-.35*_,0,.15],y.leftShin=[.48*_,0,0],y.rightThigh=[-.35*_,0,-.15],y.rightShin=[.48*_,0,0],m=14;break}case"stagger":case"hurt":{let _=Math.sin(d*15)*(l==="stagger"?.15:.06);y.hipOffsetY=-.15*(t.scale||1),y.torso=[-.3,_,_*.5],y.head=[-.25,-_,0],y.leftUpperArm=[-.3,0,.65],y.rightUpperArm=[-.25,0,-.65],m=18;break}case"death":{let _=Mt(0,1,s);y.hipOffsetY=-i.baseHipY*.82*_,y.hips=[-1.42*_,.2*_,.15*_],y.torso=[-.15*_,0,0],y.leftUpperArm=[0,0,1.05*_],y.rightUpperArm=[0,0,-1.05*_],y.leftThigh=[.2*_,0,.2*_],y.rightThigh=[.15*_,0,-.2*_],m=8;break}default:break}t.onUpdate&&t.onUpdate({state:l,stateTime:s,dt:u,time:d,phaseLevel:a,pose:y,trailActive:p,moveSpeed:g}),rh(i,y,m,u),t.slashTrail&&t.weaponTip&&t.weaponBase&&(p||t.slashTrail.mesh.visible)&&(i.root.updateMatrixWorld(!0),t.weaponTip.getWorldPosition(_i),t.weaponBase.getWorldPosition(vi),t.slashTrail.update(p,_i,vi,u))}return{group:i.root,skeleton:i,updateAnimation:h,setHitFlash:e.setHitFlash,setPhase:o,getWeaponTipWorldPos(l){let c=l||new A;return i.root.updateMatrixWorld(!0),(t.weaponTip||i.rightHand).getWorldPosition(c)},getWeaponBaseWorldPos(l){let c=l||new A;return i.root.updateMatrixWorld(!0),(t.weaponBase||i.rightHand).getWorldPosition(c)},dispose:e.dispose}}function nd(){let i=yn(),e=1.68,t=Yt(e,{hipY:.92,torsoY:.16,chestY:.28,neckY:.26,headY:.1,shoulderX:.31,shoulderY:.2,upperArmLen:.3,forearmLen:.28,hipX:.14}),n=i.physMat({color:1446938,metalness:.65,roughness:.32,clearcoat:.45}),s=i.stdMat({color:3025972,metalness:.82,roughness:.42}),r=i.stdMat({color:15128504,roughness:.45,metalness:.12}),a=i.stdMat({color:16733457,emissive:16726792,emissiveIntensity:1.5,roughness:.25},!1),o=i.stdMat({color:3871252,roughness:.9});t.hips.add(i.makeMesh(new se(.32,.36,.32,10),n));for(let u=0;u<6;u++){let g=u/6*Math.PI*2;t.hips.add(i.makeMesh(new Y(.24,.48,.05),o,{pos:[Math.sin(g)*.35,-.26,Math.cos(g)*.35],rot:[0,g,0]}))}t.torso.add(i.makeMesh(new se(.38,.31,.44,10),n,{pos:[0,.16,0]})),t.chest.add(i.makeMesh(new Y(.84,.56,.54),n,{pos:[0,.18,.02]}));let h=[[0,.22,.3,0,0,.35,.46,.032],[-.14,.14,.3,0,0,-.52,.34,.026],[.16,.28,.3,0,0,.62,.28,.024],[0,.16,-.26,0,0,-.28,.42,.028]];for(let[u,g,y,m,p,x,_,v]of h)t.chest.add(i.makeMesh(new Y(_,v,.025),a,{pos:[u,g,y],rot:[m,p,x],castShadow:!1}));t.head.add(i.makeMesh(new it(.22,12,10),n,{pos:[0,.16,0]})),t.head.add(i.makeMesh(new Y(.34,.28,.14),s,{pos:[0,.14,.17]}));for(let u of[-1,1])t.head.add(i.makeMesh(new Y(.08,.032,.03),a,{pos:[u*.085,.18,.24],rot:[0,0,-u*.2],castShadow:!1})),t.head.add(i.makeMesh(new Je(.055,.44,8),r,{pos:[u*.18,.42,.08],rot:[.35,0,-u*.42]})),t.head.add(i.makeMesh(new Je(.024,.085,5),r,{pos:[u*.075,.06,.24],rot:[0,0,-u*.12]}));for(let u of[-1,1]){let g=u<0?t.leftShoulder:t.rightShoulder;g.add(i.makeMesh(new it(.27,10,8),n,{pos:[u*.12,.06,0],scale:[1.15,.9,1.1]}));for(let R=0;R<3;R++)g.add(i.makeMesh(new Je(.048,.24,6),s,{pos:[u*(.28+R*.04),.22-R*.1,(R-1)*.14],rot:[(R-1)*.25,0,-u*(.65+R*.22)]}));let y=u<0?t.leftUpperArm:t.rightUpperArm,m=u<0?t.leftForearm:t.rightForearm,p=u<0?t.leftHand:t.rightHand;y.add(i.makeMesh(new se(.14,.12,.48,8),s,{pos:[0,-.24,0]})),m.add(i.makeMesh(new se(.13,.11,.44,8),n,{pos:[0,-.22,0]})),p.add(i.makeMesh(new Y(.15,.16,.16),s,{pos:[0,-.07,0]}));let x=u<0?t.leftThigh:t.rightThigh,_=u<0?t.leftShin:t.rightShin,v=u<0?t.leftFoot:t.rightFoot;x.add(i.makeMesh(new se(.17,.15,.7,8),n,{pos:[0,-.35,0]})),_.add(i.makeMesh(new se(.15,.13,.68,8),s,{pos:[0,-.34,0]})),v.add(i.makeMesh(new Y(.22,.12,.38),n,{pos:[0,-.06,.08]}))}let l=Wg(i,1.95);l.group.position.set(0,-.08,.06),l.group.rotation.set(Math.PI*.48,0,0),t.rightHand.add(l.group);let c=i.basicMat({color:16729088,transparent:!0,opacity:0,blending:un,side:ht,depthWrite:!1}),d=i.makeMesh(new Qt(.85,1.35,28),c,{pos:[0,.08,0],rot:[-Math.PI*.5,0,0],castShadow:!1});t.root.add(d);let f=Qn(i,t.root,14);return f.setPalette(16742178,10031360),os(t,i,{scale:e,strideScale:.95,weaponTip:l.bladeTip,weaponBase:l.bladeBase,slashTrail:f,onPhaseChange(u){let g=u>=2;i.updateBaseEmissive(a,g?16737792:16726792,g?3.2:1.5),i.updateBaseEmissive(l.magmaMat,g?16742161:16726792,g?2.6:.9),c.opacity=g?.52:0},onUpdate({time:u,phaseLevel:g}){g>=2&&(d.rotation.z=u*1.4,c.opacity=.42+Math.sin(u*5)*.14)}})}function Xg(){let i=yn(),e=1.28,t=Yt(e,{hipY:1.04,shoulderX:.19,upperArmLen:.27,forearmLen:.26}),n=i.physMat({color:16052200,roughness:.42,metalness:.04,sheen:.6}),s=i.physMat({color:11540520,roughness:.45,metalness:.06,sheen:.5}),r=i.stdMat({color:15122010,metalness:.88,roughness:.24}),a=i.physMat({color:16447474,roughness:.22,clearcoat:.7}),o=i.stdMat({color:8978421,emissive:2285004,emissiveIntensity:1.6,transparent:!0,opacity:.72,roughness:.2},!1),h=i.stdMat({color:16772850,emissive:2276300,emissiveIntensity:.65,transparent:!0,opacity:.76,roughness:.3},!1);t.hips.add(i.makeMesh(new se(.18,.46,1.15,14),s,{pos:[0,-.52,0]})),t.hips.add(i.makeMesh(new se(.21,.34,.55,12),n,{pos:[0,-.22,.03]})),t.hips.add(i.makeMesh(new se(.22,.23,.16,12),r,{pos:[0,.04,0]})),t.torso.add(i.makeMesh(new se(.2,.17,.32,10),n,{pos:[0,.12,0]})),t.chest.add(i.makeMesh(new se(.22,.19,.32,10),n,{pos:[0,.1,0]})),t.chest.add(i.makeMesh(new mt(.14,.032,8,16),s,{pos:[0,.24,.02],rot:[Math.PI*.55,0,0]}));for(let p of[-1,1]){let x=p<0?t.leftUpperArm:t.rightUpperArm,_=p<0?t.leftForearm:t.rightForearm,v=p<0?t.leftHand:t.rightHand;x.add(i.makeMesh(new se(.08,.12,.36,8),n,{pos:[0,-.18,0]})),_.add(i.makeMesh(new Je(.18,.42,10),s,{pos:[0,-.2,-.05],rot:[.15,0,0]})),v.add(i.makeMesh(new it(.055,8,8),o,{castShadow:!1}))}t.head.add(i.makeMesh(new it(.145,14,12),a,{pos:[0,.12,0]})),t.head.add(i.makeMesh(new Je(.072,.16,6),a,{pos:[0,.09,.16],rot:[Math.PI*.5,0,0]}));for(let p of[-1,1])t.head.add(i.makeMesh(new Y(.055,.014,.02),s,{pos:[p*.055,.145,.132],rot:[0,p*.3,-p*.28]})),t.head.add(i.makeMesh(new Je(.055,.24,6),a,{pos:[p*.085,.3,.01],rot:[-.08,0,-p*.22]})),t.head.add(i.makeMesh(new Je(.032,.16,5),s,{pos:[p*.085,.29,.032],rot:[-.08,0,-p*.22]}));let l=[];for(let p=0;p<9;p++){let x=(p-4)/4,_=new ce;_.position.set(x*.14,-.04,-.18),_.rotation.set(.35+Math.abs(x)*.15,x*.25,-x*.95),t.hips.add(_);let v=[],R=_;for(let E=0;E<3;E++){let T=new ce;E>0&&T.position.set(0,.38,-.05);let P=E===2?.015:.095-E*.02,W=E===0?.055:.095-(E-1)*.02,M=E===2?o:h;T.add(i.makeMesh(new se(P,W,.42,8),M,{pos:[0,.21,0],castShadow:!1})),R.add(T),v.push(T),R=T}l.push({basePivot:_,segs:v,frac:x})}let c=new ce;c.position.set(0,1.45,0),t.root.add(c);let d=[],f=i.basicMat({color:16771481}),u=i.basicMat({color:2293742,transparent:!0,opacity:.48,blending:un,depthWrite:!1});for(let p=0;p<4;p++){let x=new ce;x.add(i.makeMesh(new it(.08,10,8),f,{castShadow:!1})),x.add(i.makeMesh(new it(.15,10,8),u,{castShadow:!1})),c.add(x),d.push(x)}let g=new Ke;g.position.set(0,0,0);let y=new Ke;y.position.set(0,-.45,.35),t.rightHand.add(g,y);let m=Qn(i,t.root,16);return m.setPalette(10092526,16763972),os(t,i,{scale:e,weaponTip:y,weaponBase:g,slashTrail:m,onPhaseChange(p){let x=p>=2;i.updateBaseEmissive(o,x?6750190:2285004,x?2.8:1.6),i.updateBaseEmissive(h,x?4517597:2276300,x?1.4:.65)},onUpdate({time:p,phaseLevel:x,pose:_}){_.hipOffsetY=(_.hipOffsetY||0)+.14+Math.sin(p*2.4)*.08;let v=x>=2?3.8:2.2;for(let T=0;T<l.length;T++){let P=l[T];P.basePivot.rotation.x=.45+Math.sin(p*v+T*.55)*.18,P.segs[1].rotation.x=.25+Math.sin(p*v+T*.55-.8)*.26,P.segs[2].rotation.x=.2+Math.sin(p*v+T*.55-1.5)*.32,P.segs[1].rotation.z=Math.cos(p*1.7+T)*.12}let R=x>=2?2.6:1.4,E=x>=2?1.25:.92;for(let T=0;T<d.length;T++){let P=p*R+T/4*Math.PI*2;d[T].position.set(Math.cos(P)*E,Math.sin(p*2.5+T*1.5)*.28,Math.sin(P)*E)}}})}function Yg(){let i=yn(),e=1.78,t=Yt(e,{hipY:.92,shoulderX:.33,shoulderY:.2,upperArmLen:.3,forearmLen:.3,hipX:.16}),n=i.physMat({color:9399102,metalness:.82,roughness:.34,clearcoat:.3}),s=i.stdMat({color:2895670,metalness:.86,roughness:.42}),r=i.stdMat({color:14264652,metalness:.92,roughness:.24}),a=i.stdMat({color:16746530,emissive:16733440,emissiveIntensity:2.2,roughness:.2},!1);t.hips.add(i.makeMesh(new Y(.68,.32,.48),s)),t.torso.add(i.makeMesh(new se(.32,.28,.4,8),s,{pos:[0,.14,0]})),t.chest.add(i.makeMesh(new Y(.92,.68,.62),n,{pos:[0,.22,0]})),t.chest.add(i.makeMesh(new it(.22,12,10),a,{pos:[0,.18,.24],castShadow:!1}));for(let u=-2;u<=2;u++)t.chest.add(i.makeMesh(new Y(.025,.38,.04),s,{pos:[u*.07,.18,.33]}));t.head.add(i.makeMesh(new Y(.32,.34,.34),n,{pos:[0,.18,0]})),t.head.add(i.makeMesh(new Y(.24,.045,.04),a,{pos:[0,.2,.17],castShadow:!1})),t.head.add(i.makeMesh(new Y(.04,.26,.04),r,{pos:[0,.42,.08],rot:[-.2,0,0]}));let o=[],h=[{pos:[-.22,.28,-.36],r:.26,teeth:10,dir:1},{pos:[.22,.26,-.36],r:.22,teeth:9,dir:-1.12},{pos:[0,.58,-.37],r:.19,teeth:8,dir:-1.25},{pos:[0,-.02,-.37],r:.17,teeth:8,dir:1.4}];for(let u of h){let g=id(i,u.r,u.teeth,.055,r,s);g.position.set(u.pos[0],u.pos[1],u.pos[2]),t.chest.add(g),o.push({mesh:g,dir:u.dir})}let l=[],c=null,d=null;for(let u of[-1,1]){let g=u<0?t.leftShoulder:t.rightShoulder,y=u<0?t.leftUpperArm:t.rightUpperArm,m=u<0?t.leftForearm:t.rightForearm,p=u<0?t.leftHand:t.rightHand;g.add(i.makeMesh(new se(.24,.24,.28,10),n,{pos:[u*.1,.04,0],rot:[0,0,Math.PI*.5]})),y.add(i.makeMesh(new se(.13,.11,.52,8),s,{pos:[0,-.26,0]})),m.add(i.makeMesh(new se(.15,.14,.44,8),n,{pos:[0,-.22,0]}));let x=new ce;x.add(i.makeMesh(new se(.065,.065,.42,8),r,{pos:[0,-.18,0]})),x.add(i.makeMesh(new Y(.32,.34,.46),s,{pos:[0,-.42,.04]})),x.add(i.makeMesh(new Y(.34,.08,.48),a,{pos:[0,-.42,.04],castShadow:!1})),p.add(x),l.push(x),u===1&&(d=new Ke,d.position.set(0,-.2,0),c=new Ke,c.position.set(0,-.58,.2),x.add(d,c));let _=u<0?t.leftThigh:t.rightThigh,v=u<0?t.leftShin:t.rightShin,R=u<0?t.leftFoot:t.rightFoot;_.add(i.makeMesh(new Y(.26,.72,.28),s,{pos:[0,-.36,0]})),v.add(i.makeMesh(new Y(.28,.72,.32),n,{pos:[0,-.36,0]})),R.add(i.makeMesh(new Y(.32,.14,.48),s,{pos:[0,-.07,.08]}))}let f=Qn(i,t.root,12);return f.setPalette(16755251,16729088),os(t,i,{scale:e,strideScale:.85,weaponTip:c,weaponBase:d,slashTrail:f,onPhaseChange(u){let g=u>=2;i.updateBaseEmissive(a,g?16742161:16733440,g?3.8:2.2)},onUpdate({state:u,dt:g,time:y,phaseLevel:m}){let p=(m>=2?3.4:1.45)*(u.startsWith("attack")?2.2:1);for(let _=0;_<o.length;_++)o[_].mesh.rotation.z+=g*p*o[_].dir;let x=u.startsWith("attack")||u==="leap"?-.18:Math.sin(y*3)*.03;for(let _=0;_<l.length;_++)l[_].position.y=et(l[_].position.y,x,14,g)}})}function qg(){let i=yn(),e=1.19,t=Yt(e,{hipY:.98,shoulderX:.21}),n=i.physMat({color:14479103,metalness:.45,roughness:.18,clearcoat:.9,clearcoatRoughness:.1}),s=i.physMat({color:4951748,metalness:.55,roughness:.22,clearcoat:.8}),r=i.physMat({color:11069695,emissive:3389695,emissiveIntensity:1,roughness:.1,metalness:.2,transparent:!0,opacity:.84},!1),a=i.stdMat({color:13427958,roughness:.78,side:ht});t.hips.add(i.makeMesh(new se(.18,.22,.2,10),s)),t.torso.add(i.makeMesh(new se(.2,.17,.28,10),n,{pos:[0,.11,0]})),t.chest.add(i.makeMesh(new Y(.42,.3,.28),n,{pos:[0,.1,0]}));for(let u of[-1,1]){let g=u<0?t.leftShoulder:t.rightShoulder;g.add(Hs(i,n,r,s,u,1.12)),g.add(i.makeMesh(new Je(.055,.26,5),r,{pos:[u*.12,.14,-.02],rot:[.1,0,-u*.45],castShadow:!1}))}t.head.add(i.makeMesh(new it(.125,12,10),s,{pos:[0,.1,0]}));for(let u of[-1,1])t.head.add(i.makeMesh(new Y(.036,.012,.02),r,{pos:[u*.04,.11,.118],castShadow:!1}));let o=sh(i,.46,.17,n,r);o.position.set(0,.17,0),t.head.add(o);let h=[];for(let u=0;u<3;u++){let g=new ce;g.position.set((u-1)*.16,.22,-.15),g.add(i.makeMesh(new Y(.17,1.12,.02),a,{pos:[0,-.56,0]})),t.chest.add(g),h.push(g)}for(let u of[-1,1]){let g=u<0?t.leftUpperArm:t.rightUpperArm,y=u<0?t.leftForearm:t.rightForearm,m=u<0?t.leftThigh:t.rightThigh,p=u<0?t.leftShin:t.rightShin,x=u<0?t.leftFoot:t.rightFoot;g.add(i.makeMesh(new se(.068,.058,.3,8),s,{pos:[0,-.15,0]})),y.add(i.makeMesh(new se(.058,.048,.28,8),n,{pos:[0,-.14,0]})),m.add(i.makeMesh(new se(.12,.14,.5,8),s,{pos:[0,-.25,0]})),p.add(i.makeMesh(new se(.08,.062,.48,8),n,{pos:[0,-.24,0]})),x.add(i.makeMesh(new Y(.11,.06,.24),s,{pos:[0,-.03,.05]}))}let l=as(i,{bladeLength:1.95,bladeWidth:.048,hiltLength:.42,curvature:.09,bladeColor:8378623,edgeColor:15137791,edgeEmissive:4508927,edgeEmissiveIntensity:1.25,tsubaColor:12380415,hiltColor:2115696});l.group.position.set(0,-.05,.04),l.group.rotation.set(Math.PI*.48,0,0),t.rightHand.add(l.group);let c=new ce;c.position.set(0,1.35,0),t.root.add(c);let d=[];for(let u=0;u<6;u++){let g=i.makeMesh(new Nn(.1,0),r,{scale:[.55,1.9,.55],castShadow:!1});c.add(g),d.push(g)}let f=Qn(i,t.root,18);return f.setPalette(14219519,2267647),os(t,i,{scale:e,weaponTip:l.bladeTip,weaponBase:l.bladeBase,slashTrail:f,onPhaseChange(u){let g=u>=2;i.updateBaseEmissive(r,g?6742271:3389695,g?2.4:1)},onUpdate({time:u,phaseLevel:g}){let y=g>=2?3.2:1.35,m=g>=2?1.25:.92;for(let p=0;p<d.length;p++){let x=u*y+p/d.length*Math.PI*2;d[p].position.set(Math.cos(x)*m,Math.sin(u*2.1+p*1.1)*.35,Math.sin(x)*m),d[p].rotation.y=-x,d[p].rotation.z=Math.sin(u*3+p)*.35}for(let p=0;p<h.length;p++)h[p].rotation.x=.22+Math.sin(u*3.1-p*.5)*.14}})}function Kg(){let i=yn(),e=1.16,t=Yt(e,{hipY:.96,shoulderX:.22}),n=i.physMat({color:12066072,metalness:.52,roughness:.26,clearcoat:.72}),s=i.stdMat({color:14856516,metalness:.92,roughness:.22}),r=i.stdMat({color:1708564,roughness:.85}),a=i.stdMat({color:10883608,roughness:.78,side:ht}),o=i.stdMat({color:16737826,emissive:16724736,emissiveIntensity:1.5,roughness:.2},!1);t.hips.add(i.makeMesh(new Y(.42,.22,.34),n)),t.torso.add(i.makeMesh(new Y(.38,.28,.28),n,{pos:[0,.12,0]})),t.chest.add(i.makeMesh(new Y(.46,.32,.32),n,{pos:[0,.1,0]})),t.chest.add(i.makeMesh(new Y(.48,.032,.34),s,{pos:[0,.24,0]})),t.chest.add(i.makeMesh(new Y(.48,.028,.34),s,{pos:[0,-.04,0]})),t.head.add(i.makeMesh(new it(.135,14,12),n,{pos:[0,.11,0]})),t.head.add(i.makeMesh(new Y(.16,.11,.06),r,{pos:[0,.08,.11]}));for(let g of[-1,1])t.head.add(i.makeMesh(new Y(.036,.012,.02),o,{pos:[g*.038,.11,.138],castShadow:!1})),t.head.add(i.makeMesh(new Y(.026,.28,.016),s,{pos:[g*.1,.28,.08],rot:[.15,0,-g*.55]}));let h=[],l=t.chest;for(let g=0;g<3;g++){let y=new ce;y.position.set(0,g===0?.24:-.4,g===0?-.17:0),y.add(i.makeMesh(new Y(.56+g*.08,.42,.02),a,{pos:[0,-.21,0]})),g===2&&y.add(i.makeMesh(new Y(.74,.035,.024),s,{pos:[0,-.41,0]})),l.add(y),h.push(y),l=y}for(let g of[-1,1]){(g<0?t.leftShoulder:t.rightShoulder).add(Hs(i,n,s,r,g,1.15));let m=g<0?t.leftUpperArm:t.rightUpperArm,p=g<0?t.leftForearm:t.rightForearm,x=g<0?t.leftThigh:t.rightThigh,_=g<0?t.leftShin:t.rightShin,v=g<0?t.leftFoot:t.rightFoot;m.add(i.makeMesh(new se(.068,.06,.3,8),r,{pos:[0,-.15,0]})),p.add(i.makeMesh(new se(.062,.05,.28,8),n,{pos:[0,-.14,0]})),x.add(i.makeMesh(new se(.12,.135,.48,8),r,{pos:[0,-.24,0]})),_.add(i.makeMesh(new se(.082,.064,.46,8),n,{pos:[0,-.23,0]})),v.add(i.makeMesh(new Y(.11,.06,.23),r,{pos:[0,-.03,.05]}))}let c=as(i,{bladeLength:1.12,bladeColor:2363410,edgeColor:16733474,edgeEmissive:16720384,edgeEmissiveIntensity:1.35,tsubaColor:14856516,hiltColor:7015954});c.group.position.set(0,-.04,.04),c.group.rotation.set(Math.PI*.48,0,0),t.rightHand.add(c.group);let d=as(i,{bladeLength:1.06,bladeColor:2363410,edgeColor:16733474,edgeEmissive:16720384,edgeEmissiveIntensity:1.35,tsubaColor:14856516,hiltColor:7015954});d.group.position.set(0,-.04,.04),d.group.rotation.set(Math.PI*.48,0,0),t.leftHand.add(d.group);let f=Qn(i,t.root,16);f.setPalette(16737826,13369361);let u=Qn(i,t.root,16);return u.setPalette(16746547,12255249),os(t,i,{scale:e,weaponTip:c.bladeTip,weaponBase:c.bladeBase,slashTrail:f,onPhaseChange(g){let y=g>=2;i.updateBaseEmissive(c.edgeMat,y?16729088:16720384,y?2.6:1.35),i.updateBaseEmissive(d.edgeMat,y?16729088:16720384,y?2.6:1.35)},onUpdate({time:g,dt:y,trailActive:m,phaseLevel:p}){let x=p>=2?4.4:2.8;for(let _=0;_<h.length;_++)h[_].rotation.x=(_===0?.25:.08)+Math.sin(g*x-_*.8)*.16;(m||u.mesh.visible)&&(t.root.updateMatrixWorld(!0),d.bladeTip.getWorldPosition(_i),d.bladeBase.getWorldPosition(vi),u.update(m,_i,vi,y))}})}function $g(){let i=yn(),e=1.48,t=Yt(e,{hipY:.96,shoulderX:.24}),n=i.physMat({color:1118744,metalness:.72,roughness:.22,clearcoat:.85}),s=i.physMat({color:15778379,metalness:.94,roughness:.2,clearcoat:.4}),r=i.stdMat({color:16769143,emissive:16755217,emissiveIntensity:2.2,roughness:.18},!1),a=i.stdMat({color:328968,roughness:.95,metalness:.1}),o=i.stdMat({color:1446426,roughness:.85,side:ht});t.hips.add(i.makeMesh(new se(.24,.28,.26,12),n)),t.hips.add(i.makeMesh(new mt(.26,.024,8,18),s,{pos:[0,.08,0],rot:[Math.PI*.5,0,0]})),t.torso.add(i.makeMesh(new se(.26,.22,.34,12),n,{pos:[0,.14,0]})),t.chest.add(i.makeMesh(new Y(.56,.4,.38),n,{pos:[0,.14,0]})),t.chest.add(i.makeMesh(new mt(.12,.02,8,18),r,{pos:[0,.15,.2],castShadow:!1})),t.head.add(i.makeMesh(new it(.165,14,12),n,{pos:[0,.13,0]})),t.head.add(i.makeMesh(new se(.18,.16,.06,12),s,{pos:[0,.24,0]})),t.head.add(i.makeMesh(new mt(.085,.016,8,16),r,{pos:[0,.36,.1],castShadow:!1}));for(let x of[-1,1])t.head.add(i.makeMesh(new Y(.048,.015,.02),r,{pos:[x*.05,.14,.16],castShadow:!1}));let h=new ce;h.position.set(0,.32,-.34),t.chest.add(h);let l=i.makeMesh(new se(.46,.46,.03,24),a,{rot:[Math.PI*.5,0,0],castShadow:!1}),c=i.makeMesh(new mt(.54,.042,10,32),r,{castShadow:!1}),d=i.makeMesh(new mt(.74,.02,8,36),s,{castShadow:!1});h.add(l,c,d);let f=new ce;h.add(f);for(let x=0;x<12;x++){let _=x/12*Math.PI*2;f.add(i.makeMesh(new Je(.036,.24,4),r,{pos:[Math.cos(_)*.84,Math.sin(_)*.84,0],rot:[0,0,_-Math.PI*.5],castShadow:!1}))}let u=new ce;u.position.set(0,.28,-.2),u.add(i.makeMesh(new Y(.72,1.35,.025),o,{pos:[0,-.68,0]})),t.chest.add(u);for(let x of[-1,1]){(x<0?t.leftShoulder:t.rightShoulder).add(Hs(i,n,s,r,x,1.45));let v=x<0?t.leftUpperArm:t.rightUpperArm,R=x<0?t.leftForearm:t.rightForearm,E=x<0?t.leftThigh:t.rightThigh,T=x<0?t.leftShin:t.rightShin,P=x<0?t.leftFoot:t.rightFoot;v.add(i.makeMesh(new se(.09,.078,.4,8),n,{pos:[0,-.2,0]})),R.add(i.makeMesh(new se(.08,.068,.38,8),s,{pos:[0,-.19,0]})),E.add(i.makeMesh(new se(.15,.165,.62,8),n,{pos:[0,-.31,0]})),T.add(i.makeMesh(new se(.11,.085,.6,8),n,{pos:[0,-.3,0]})),P.add(i.makeMesh(new Y(.15,.08,.3),s,{pos:[0,-.04,.06]}))}let g=sd(i,{shaftLength:1.9,bladeLength:.82,shaftColor:1446938,bladeColor:16770184,emissive:16755217,emissiveIntensity:1.6,trimColor:15778379});g.group.position.set(0,-.06,.06),g.group.rotation.set(Math.PI*.45,0,0),t.rightHand.add(g.group);let y=i.basicMat({color:16759586,transparent:!0,opacity:0,blending:un,side:ht,depthWrite:!1}),m=i.makeMesh(new Qt(.95,1.55,36),y,{pos:[0,.06,0],rot:[-Math.PI*.5,0,0],castShadow:!1});t.root.add(m);let p=Qn(i,t.root,18);return p.setPalette(16774587,16750865),os(t,i,{scale:e,weaponTip:g.bladeTip,weaponBase:g.bladeBase,slashTrail:p,onPhaseChange(x){x>=3?(i.updateBaseEmissive(r,16729105,3.6),i.updateBaseEmissive(g.bladeMat,16733457,2.8),y.color.setHex(16729105),y.opacity=.62,p.setPalette(16772761,16720384)):x===2?(i.updateBaseEmissive(r,16759569,2.9),i.updateBaseEmissive(g.bladeMat,16755217,2.2),y.color.setHex(16759586),y.opacity=.44):(i.updateBaseEmissive(r,16755217,2.2),y.opacity=0)},onUpdate({dt:x,time:_,phaseLevel:v}){let R=v>=3?2.4:v===2?1.35:.65;f.rotation.z+=x*R,h.position.y=.32+Math.sin(_*2)*.04,u.rotation.x=.16+Math.sin(_*2.5)*.1,v>=2&&(m.rotation.z-=x*(v>=3?1.8:.9))}})}function ad(i=0){switch($e(Math.floor(Number(i)||0),0,5)){case 0:return nd();case 1:return Xg();case 2:return Yg();case 3:return qg();case 4:return Kg();case 5:return $g();default:return nd()}}function yi(i,e,t){let n="idle",s=0,r=0;function a(o="idle",h=.016,l=0,c=0){let d=$e(h||.016,.001,.05),f=typeof c=="number"?c:c?.moveSpeed??0;o!==n?(n=o,s=0):s+=d;let u={},g=12,y=Math.sin(l*2.2);switch(o){case"idle":{u.hipOffsetY=y*.015,u.torso=[.06+y*.02,0,0],u.leftUpperArm=[.15,0,.18],u.leftForearm=[-.45,0,0],u.rightUpperArm=[.22,-.1,-.2],u.rightForearm=[-.52,0,0],t.idlePose&&t.idlePose(u,l);break}case"walk":case"run":{let m=f>.05?f:o==="run"?4.5:2.2;r+=d*$e(m*1.8,2,11),ah(u,r,o==="run"?1:.7,o==="run"?.2:.08);break}case"telegraph":{u.hipOffsetY=-.1,u.torso=[-.18,-.38,0],u.rightUpperArm=[-2.05,-.25,-.4],u.rightForearm=[-.5,0,0],u.leftUpperArm=[-.9,.2,.45],t.telegraphPose&&t.telegraphPose(u,s),g=16;break}case"attack":case"attack1":case"attack2":{let m=$e(s/.5,0,1),p=Mt(.18,.72,m);u.hipOffsetY=-.09,u.hips=[0,re(-.42,.52,p),0],u.torso=[re(-.15,.38,p),re(-.35,.48,p),0],u.rightUpperArm=[re(-2.1,.65,p),re(-.2,.5,p),re(-.4,.25,p)],u.rightForearm=[re(-.5,-.12,p),0,0],u.leftUpperArm=[re(-.6,.35,p),.2,.3],t.attackPose&&t.attackPose(u,m,p),g=22;break}case"hurt":case"stagger":{u.torso=[-.32,Math.sin(l*18)*.1,0],u.leftUpperArm=[-.35,0,.55],u.rightUpperArm=[-.3,0,-.55],g=20;break}case"death":{let m=Mt(0,.75,s);u.hipOffsetY=-e.baseHipY*.8*m,u.hips=[-1.42*m,.15*m,.1*m],u.leftUpperArm=[0,0,.9*m],u.rightUpperArm=[0,0,-.9*m],g=10;break}default:break}t.onUpdate&&t.onUpdate({state:o,dt:d,time:l,pose:u}),rh(e,u,g,d)}return{group:e.root,skeleton:e,updateAnimation:a,setHitFlash:i.setHitFlash,setPhase(){},getWeaponTipWorldPos(o){let h=o||new A;return e.root.updateMatrixWorld(!0),(t.weaponTip||e.rightHand).getWorldPosition(h)},getWeaponBaseWorldPos(o){let h=o||new A;return e.root.updateMatrixWorld(!0),(t.weaponBase||e.rightHand).getWorldPosition(h)},dispose:i.dispose}}function xi(i,e,t,n=1){let{armor:s,cloth:r,headMat:a,eyeMat:o}=t;if(e.hips.add(i.makeMesh(new se(.15*n,.16*n,.16*n,8),r)),e.torso.add(i.makeMesh(new se(.17*n,.145*n,.24*n,8),s,{pos:[0,.1*n,0]})),e.chest.add(i.makeMesh(new Y(.35*n,.26*n,.23*n),s,{pos:[0,.08*n,0]})),e.head.add(i.makeMesh(new it(.11*n,10,8),a||s,{pos:[0,.09*n,0]})),o)for(let h of[-1,1])e.head.add(i.makeMesh(new Y(.028*n,.01*n,.015*n),o,{pos:[h*.036*n,.095*n,.105*n],castShadow:!1}));for(let h of[-1,1]){let l=h<0?e.leftUpperArm:e.rightUpperArm,c=h<0?e.leftForearm:e.rightForearm,d=h<0?e.leftThigh:e.rightThigh,f=h<0?e.leftShin:e.rightShin,u=h<0?e.leftFoot:e.rightFoot;l.add(i.makeMesh(new se(.055*n,.048*n,.26*n,8),r,{pos:[0,-.13*n,0]})),c.add(i.makeMesh(new se(.048*n,.04*n,.24*n,8),s,{pos:[0,-.12*n,0]})),d.add(i.makeMesh(new se(.095*n,.085*n,.42*n,8),r,{pos:[0,-.21*n,0]})),f.add(i.makeMesh(new se(.068*n,.052*n,.4*n,8),s,{pos:[0,-.2*n,0]})),u.add(i.makeMesh(new Y(.09*n,.05*n,.19*n),r,{pos:[0,-.025*n,.04*n]}))}}function Zg(){let i=yn(),e=new ce;e.name="spiritFox";let t=i.stdMat({color:10089215,emissive:2276317,emissiveIntensity:1.1,transparent:!0,opacity:.78,roughness:.25},!1),n=i.basicMat({color:16769109}),s=new ce;s.position.set(0,.52,0),e.add(s),s.add(i.makeMesh(new Kr(.16,.56,6,10),t,{rot:[Math.PI*.5,0,0],castShadow:!1}));let r=new ce;r.position.set(0,.12,.42),s.add(r),r.add(i.makeMesh(new it(.13,10,8),t,{castShadow:!1})),r.add(i.makeMesh(new Je(.07,.2,6),t,{pos:[0,-.02,.16],rot:[Math.PI*.5,0,0],castShadow:!1}));for(let g of[-1,1])r.add(i.makeMesh(new Je(.045,.18,5),t,{pos:[g*.075,.16,-.02],rot:[-.1,0,-g*.2],castShadow:!1})),r.add(i.makeMesh(new it(.02,6,6),n,{pos:[g*.055,.03,.11],castShadow:!1}));let a=[],o=[[-.12,-.06,.28],[.12,-.06,.28],[-.12,-.06,-.26],[.12,-.06,-.26]];for(let g of o){let y=new ce;y.position.set(g[0],g[1],g[2]),y.add(i.makeMesh(new se(.042,.028,.44,6),t,{pos:[0,-.22,0],castShadow:!1})),s.add(y),a.push(y)}let h=[],l=s;for(let g=0;g<3;g++){let y=new ce;y.position.set(0,g===0?.04:.06,g===0?-.36:-.24),y.add(i.makeMesh(new Je(.11-g*.025,.28,7),t,{pos:[0,.04,-.12],rot:[-Math.PI*.42,0,0],castShadow:!1})),l.add(y),h.push(y),l=y}let c=new Ke;c.position.set(0,0,.28),r.add(c);let d=0,f=0,u="idle";return{group:e,updateAnimation(g="idle",y=.016,m=0,p=0){let x=$e(y||.016,.001,.05),_=typeof p=="number"?p:p?.moveSpeed??0;if(g!==u?(u=g,f=0):f+=x,g==="walk"||g==="run"){d+=x*$e((_>.1?_:4.2)*2.6,4,15);let v=Math.sin(d);a[0].rotation.x=v*.65,a[1].rotation.x=-v*.65,a[2].rotation.x=-v*.65,a[3].rotation.x=v*.65,s.position.y=et(s.position.y,.54+Math.abs(v)*.08,14,x),s.rotation.x=et(s.rotation.x,Math.cos(d)*.12,12,x)}else if(g==="attack"||g==="attack1"){let v=$e(f/.45,0,1),R=Math.sin(v*Math.PI);s.position.y=et(s.position.y,.52+R*.45,18,x),s.rotation.x=et(s.rotation.x,-.25+v*.45,16,x),a[0].rotation.x=-.8*R,a[1].rotation.x=-.8*R,a[2].rotation.x=.7*R,a[3].rotation.x=.7*R}else if(g==="death"){let v=Mt(0,.6,f);s.position.y=et(s.position.y,.16,8,x),s.rotation.z=et(s.rotation.z,1.45*v,8,x)}else{s.position.y=et(s.position.y,.52+Math.sin(m*3)*.03,10,x),s.rotation.x=et(s.rotation.x,0,10,x);for(let v=0;v<4;v++)a[v].rotation.x=et(a[v].rotation.x,0,10,x)}for(let v=0;v<h.length;v++)h[v].rotation.y=Math.sin(m*4.5-v*.7)*.26},setHitFlash:i.setHitFlash,setPhase(){},getWeaponTipWorldPos(g){let y=g||new A;return e.updateMatrixWorld(!0),c.getWorldPosition(y)},getWeaponBaseWorldPos(g){let y=g||new A;return e.updateMatrixWorld(!0),s.getWorldPosition(y)},dispose:i.dispose}}function Jg(){let i=yn(),e=new ce;e.name="shrineGuardian";let t=i.stdMat({color:7238512,roughness:.92,metalness:.08}),n=i.stdMat({color:3892028,roughness:.95,metalness:0}),s=i.stdMat({color:5636010,emissive:2284919,emissiveIntensity:1.8,roughness:.2},!1),r=new ce;r.position.set(0,1.15,0),e.add(r),r.add(i.makeMesh(new Nn(.42,0),t,{scale:[.95,1.45,.85]})),r.add(i.makeMesh(new Y(.48,.14,.44),n,{pos:[0,.32,0]}));for(let d of[-1,1])r.add(i.makeMesh(new Y(.1,.045,.04),s,{pos:[d*.12,.14,.33],castShadow:!1}));let a=i.makeMesh(new mt(.68,.06,6,16),t);r.add(a);let o=new ce;o.position.set(-.68,-.08,.18),o.add(i.makeMesh(new Y(.24,.3,.26),t)),r.add(o);let h=new ce;h.position.set(.68,-.08,.18),h.add(i.makeMesh(new Y(.24,.3,.26),t)),r.add(h);let l=0,c="idle";return{group:e,updateAnimation(d="idle",f=.016,u=0){let g=$e(f||.016,.001,.05);if(d!==c?(c=d,l=0):l+=g,a.rotation.y+=g*1.1,a.rotation.x=Math.sin(u*1.3)*.35,d==="attack"||d==="attack1"){let y=$e(l/.55,0,1),m=Math.sin(y*Math.PI);h.position.z=et(h.position.z,.18+m*.95,22,g),r.rotation.y=et(r.rotation.y,m*.4,16,g)}else d==="death"?(r.position.y=et(r.position.y,.35,6,g),r.rotation.x=et(r.rotation.x,1.3,6,g)):(r.position.y=et(r.position.y,1.15+Math.sin(u*2.2)*.12,10,g),h.position.z=et(h.position.z,.18+Math.sin(u*2.5)*.06,10,g),o.position.y=-.08+Math.cos(u*2.5)*.07,r.rotation.y=et(r.rotation.y,0,10,g))},setHitFlash:i.setHitFlash,setPhase(){},getWeaponTipWorldPos(d){let f=d||new A;return e.updateMatrixWorld(!0),h.getWorldPosition(f)},getWeaponBaseWorldPos(d){let f=d||new A;return e.updateMatrixWorld(!0),r.getWorldPosition(f)},dispose:i.dispose}}function Qg(){let i=yn(),e=new ce;e.name="veilShadow";let t=i.stdMat({color:1445668,emissive:3806310,emissiveIntensity:.65,transparent:!0,opacity:.86,roughness:.7,side:ht}),n=i.stdMat({color:13395711,emissive:10035967,emissiveIntensity:1.8,roughness:.2},!1),s=new ce;s.position.set(0,1.18,0),e.add(s),s.add(i.makeMesh(new Je(.36,1.15,10,1,!0),t,{pos:[0,-.35,0],castShadow:!1})),s.add(i.makeMesh(new it(.18,10,8),t,{pos:[0,.32,0]}));for(let l of[-1,1])s.add(i.makeMesh(new Y(.048,.014,.02),n,{pos:[l*.055,.34,.165],castShadow:!1}));let r=[];for(let l of[-1,1]){let c=new ce;c.position.set(l*.28,.18,.05),c.add(i.makeMesh(new se(.05,.03,.55,6),t,{pos:[0,-.26,.06],rot:[.35,0,0]}));for(let d=-1;d<=1;d++)c.add(i.makeMesh(new Je(.018,.24,4),n,{pos:[d*.032,-.58,.18],rot:[Math.PI*.82,0,0],castShadow:!1}));s.add(c),r.push(c)}let a=new Ke;a.position.set(0,-.68,.24),r[1].add(a);let o="idle",h=0;return{group:e,updateAnimation(l="idle",c=.016,d=0){let f=$e(c||.016,.001,.05);if(l!==o?(o=l,h=0):h+=f,l==="attack"||l==="attack1"){let u=$e(h/.48,0,1),g=Mt(.15,.72,u);r[1].rotation.x=et(r[1].rotation.x,re(-1.6,.9,g),22,f),r[0].rotation.x=et(r[0].rotation.x,re(-1.2,.7,g),20,f),s.rotation.x=et(s.rotation.x,.28,14,f)}else l==="death"?(s.position.y=et(s.position.y,.25,6,f),s.scale.y=et(s.scale.y,.15,6,f)):(s.position.y=et(s.position.y,1.18+Math.sin(d*2.6)*.12,10,f),s.rotation.x=et(s.rotation.x,l==="walk"||l==="run"?.22:0,10,f),r[0].rotation.x=et(r[0].rotation.x,-.35+Math.sin(d*2.2)*.14,10,f),r[1].rotation.x=et(r[1].rotation.x,-.35+Math.cos(d*2.2)*.14,10,f))},setHitFlash:i.setHitFlash,setPhase(){},getWeaponTipWorldPos(l){let c=l||new A;return e.updateMatrixWorld(!0),a.getWorldPosition(c)},getWeaponBaseWorldPos(l){let c=l||new A;return e.updateMatrixWorld(!0),r[1].getWorldPosition(c)},dispose:i.dispose}}function od(i=0){let e=$e(Math.floor(Number(i)||0),0,9);if(e===4)return Zg();if(e===5)return Jg();if(e===8)return Qg();let t=yn();switch(e){case 0:{let n=Yt(.98),s=t.stdMat({color:4535597,metalness:.55,roughness:.72}),r=t.stdMat({color:2433830,roughness:.92}),a=t.basicMat({color:16733474});xi(t,n,{armor:s,cloth:r,eyeMat:a},.98),n.head.add(t.makeMesh(new it(.125,10,8,0,Math.PI*2,0,Math.PI*.55),s,{pos:[0,.11,0],rot:[.06,0,.14]}));let o=as(t,{bladeLength:.95,bladeColor:5522749,edgeColor:9076082,edgeEmissive:0,edgeEmissiveIntensity:0});return o.group.rotation.set(Math.PI*.48,0,0),n.rightHand.add(o.group),yi(t,n,{weaponTip:o.bladeTip,weaponBase:o.bladeBase})}case 1:{let n=Yt(.95),s=t.stdMat({color:4869202,metalness:.42,roughness:.65}),r=t.stdMat({color:2894640,roughness:.9}),a=t.stdMat({color:6044708,roughness:.78}),o=t.stdMat({color:14275269,roughness:.85});xi(t,n,{armor:s,cloth:r},.95);let h=sh(t,.26,.1,s);h.position.set(0,.15,0),n.head.add(h),n.chest.add(t.makeMesh(new se(.055,.045,.38,8),a,{pos:[.1,.12,-.16],rot:[.1,0,-.32]}));for(let d=0;d<3;d++)n.chest.add(t.makeMesh(new se(.008,.008,.14,5),o,{pos:[.14+d*.018,.34,-.16],rot:[.1,0,-.32]}));let l=new ce;l.add(t.makeMesh(new mt(.62,.016,6,16,Math.PI*.82),a,{pos:[0,.05,-.52],rot:[0,Math.PI*.5,-Math.PI*.41]}));let c=new Ke;return c.position.set(0,.55,.08),l.add(c),n.leftHand.add(l),yi(t,n,{weaponTip:c,weaponBase:n.leftHand,idlePose(d){d.leftUpperArm=[-1.1,.25,.15],d.leftForearm=[-.2,0,0],d.rightUpperArm=[-.9,-.3,-.25],d.rightForearm=[-1.2,0,0]},attackPose(d,f){d.leftUpperArm=[-1.45,.25,.1],d.leftForearm=[-.08,0,0],d.rightUpperArm=[-1.25,-.35,-.4],d.rightForearm=[f<.65?-1.45:-.6,0,0]}})}case 2:{let n=Yt(.94),s=t.stdMat({color:1447453,roughness:.86,metalness:.1}),r=t.stdMat({color:9049376,roughness:.8}),a=t.stdMat({color:11186880,metalness:.9,roughness:.24}),o=t.basicMat({color:16724821});xi(t,n,{armor:s,cloth:s,eyeMat:o},.94),n.chest.add(t.makeMesh(new mt(.11,.025,6,12),r,{pos:[0,.2,0],rot:[Math.PI*.5,0,0]}));let h=null;for(let l of[-1,1]){let c=l<0?n.leftHand:n.rightHand,d=new ce;d.add(t.makeMesh(new Je(.025,.26,4),a,{pos:[0,-.15,.08],rot:[Math.PI*.65,0,0]})),c.add(d),l===1&&(h=new Ke,h.position.set(0,-.24,.18),d.add(h))}return yi(t,n,{weaponTip:h,weaponBase:n.rightHand,idlePose(l){l.hipOffsetY=-.14,l.torso=[.28,0,0],l.leftThigh=[-.4,0,.1],l.leftShin=[.55,0,0],l.rightThigh=[.25,0,-.1],l.rightShin=[.4,0,0]}})}case 3:{let n=Yt(1.02),s=t.stdMat({color:9378334,roughness:.8}),r=t.stdMat({color:1776159,roughness:.88}),a=t.stdMat({color:12755558,roughness:.92});xi(t,n,{armor:s,cloth:r},1.02);let o=sh(t,.38,.13,a);o.position.set(0,.15,0),n.head.add(o);let h=as(t,{bladeLength:1.48,bladeWidth:.038,hiltLength:.34,bladeColor:2500914,edgeColor:14476526,edgeEmissive:0,edgeEmissiveIntensity:0});return h.group.rotation.set(Math.PI*.48,0,0),n.rightHand.add(h.group),yi(t,n,{weaponTip:h.bladeTip,weaponBase:h.bladeBase})}case 6:{let s=Yt(1.28,{shoulderX:.27}),r=t.stdMat({color:9184288,roughness:.68}),a=t.stdMat({color:2763826,metalness:.8,roughness:.42}),o=t.stdMat({color:15128764,roughness:.45}),h=t.basicMat({color:16763938});xi(t,s,{armor:a,cloth:r,headMat:r,eyeMat:h},1.28);for(let d of[-1,1])s.head.add(t.makeMesh(new Je(.038,.22,6),o,{pos:[d*.085,.22,.04],rot:[.2,0,-d*.35]}));let l=new ce;l.add(t.makeMesh(new se(.025,.025,.4,6),a,{pos:[0,-.1,0]})),l.add(t.makeMesh(new Y(.03,.88,.22),a,{pos:[0,.48,.06]}));let c=new Ke;return c.position.set(0,.92,.06),l.add(c),l.rotation.set(Math.PI*.48,0,0),s.rightHand.add(l),yi(t,s,{weaponTip:c,weaponBase:s.rightHand})}case 7:{let n=Yt(1),s=t.stdMat({color:6047272,roughness:.9}),r=t.stdMat({color:13946562,roughness:.86}),a=t.stdMat({color:3875862,roughness:.72});xi(t,n,{armor:s,cloth:s,headMat:r},1);for(let h=0;h<10;h++){let l=h/10*Math.PI*2;n.chest.add(t.makeMesh(new it(.026,6,6),a,{pos:[Math.sin(l)*.14,.2-Math.cos(l)*.04,Math.cos(l)*.14]}))}let o=sd(t,{shaftLength:1.55,bladeLength:.52});return o.group.rotation.set(Math.PI*.46,0,0),n.rightHand.add(o.group),yi(t,n,{weaponTip:o.bladeTip,weaponBase:o.bladeBase})}case 9:default:{let n=Yt(1.04),s=t.stdMat({color:10056770,metalness:.82,roughness:.34}),r=t.stdMat({color:3290170,metalness:.85,roughness:.4}),a=t.stdMat({color:16755234,emissive:16746496,emissiveIntensity:2},!1);xi(t,n,{armor:s,cloth:r,headMat:s},1.04),n.head.add(t.makeMesh(new se(.042,.042,.04,10),a,{pos:[0,.1,.11],rot:[Math.PI*.5,0,0],castShadow:!1}));let o=id(t,.18,8,.04,s,r);o.position.set(0,.12,-.15),n.chest.add(o);let h=t.makeMesh(new Y(.022,.56,.075),r,{pos:[0,-.32,.05]});n.rightHand.add(h);let l=new Ke;return l.position.set(0,-.6,.05),n.rightHand.add(l),yi(t,n,{weaponTip:l,weaponBase:n.rightHand,onUpdate({dt:c}){o.rotation.z+=c*2.4}})}}}var va=class{constructor(e,t){this.camera=e,this.settings=t,this.yaw=Math.PI*.5,this.pitch=.28,this.minPitch=-.35,this.maxPitch=1.05,this.currentPos=new A(-44,3.2,0),this.currentLookAt=new A(-38,1.5,0),this.desiredPos=new A,this.desiredLookAt=new A,this.lockTarget=null,this.bossMode=!1,this.cinematicMode=null,this.shakeTime=0,this.shakeIntensity=0,this.recoilOffset=0,this.fovTarget=55,this.currentFov=55}addInput(e,t){if(this.cinematicMode)return;let n=.0024*(this.settings.cameraSensitivity??1);this.yaw-=e*n;let s=this.settings.invertY?-1:1;this.pitch=Dt.clamp(this.pitch+t*n*s,this.minPitch,this.maxPitch)}addShake(e,t=.22){let n=this.settings.cameraShakeScale??.85;n<=.01||(this.shakeIntensity=Math.max(this.shakeIntensity,e*n),this.shakeTime=Math.max(this.shakeTime,t))}addRecoil(e=.35){this.recoilOffset=Math.min(1.2,this.recoilOffset+e)}pulseFov(e=-5){this.fovTarget=Dt.clamp(55+e,42,68)}setLockTarget(e){this.lockTarget=e}setBossMode(e){this.bossMode=e}setCinematic(e){this.cinematicMode=e}snapToPlayer(e,t=null){t!==null&&(this.yaw=t);let n=this.settings.cameraDistance??5.4;this.currentLookAt.set(e.x,e.y+1.5,e.z),this.currentPos.set(e.x-Math.sin(this.yaw)*n,e.y+2.5,e.z-Math.cos(this.yaw)*n),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLookAt)}getForwardFlat(e=new A){return e.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).normalize(),e}getRightFlat(e=new A){return e.set(-Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),e}update(e,t,n,s=0){let r=Math.min(e,.05);if(this.cinematicMode){let x=this.cinematicMode;x.angle=(x.angle??0)+(x.orbitSpeed??.16)*r;let _=x.distance??6.2,v=x.height??2.4;this.desiredPos.set(x.focusPos.x+Math.sin(x.angle)*_,x.focusPos.y+v+Math.sin(s*.6)*.18,x.focusPos.z+Math.cos(x.angle)*_),this.desiredLookAt.set(x.focusPos.x,x.focusPos.y+(x.lookHeight??1.45),x.focusPos.z),this.currentPos.lerp(this.desiredPos,1-Math.exp(-3.5*r)),this.currentLookAt.lerp(this.desiredLookAt,1-Math.exp(-4.5*r)),this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLookAt);return}let a=this.settings.cameraDistance??5.4;if(this.bossMode&&(a+=1.65),this.lockTarget&&this.lockTarget.alive){let x=this.lockTarget.pos.x-t.x,_=this.lockTarget.pos.z-t.z,R=Math.atan2(x,_)-this.yaw;for(;R>Math.PI;)R-=Math.PI*2;for(;R<-Math.PI;)R+=Math.PI*2;this.yaw+=R*(1-Math.exp(-7.5*r)),this.pitch=Dt.lerp(this.pitch,this.bossMode?.24:.28,1-Math.exp(-5*r)),this.desiredLookAt.set(Dt.lerp(t.x,this.lockTarget.pos.x,.34),Dt.lerp(t.y+1.45,this.lockTarget.pos.y+(this.lockTarget.isBoss?1.8:1.2),.32),Dt.lerp(t.z,this.lockTarget.pos.z,.34))}else this.desiredLookAt.set(t.x,t.y+1.55,t.z);this.recoilOffset=Math.max(0,this.recoilOffset-r*2.8);let o=a+this.recoilOffset,h=Math.cos(this.pitch)*o,l=Math.sin(this.pitch)*o+1.65,c=this.lockTarget?.55:.32,d=-Math.cos(this.yaw)*c,f=Math.sin(this.yaw)*c;if(this.desiredPos.set(t.x-Math.sin(this.yaw)*h+d,t.y+l,t.z-Math.cos(this.yaw)*h+f),n){let x=n.getGroundHeight(this.desiredPos.x,this.desiredPos.z);this.desiredPos.y<x+.75&&(this.desiredPos.y=x+.75);let _=62,v=52;(Math.abs(this.desiredPos.x)>_||Math.abs(this.desiredPos.z)>v)&&(this.desiredPos.x=Dt.clamp(this.desiredPos.x,-_,_),this.desiredPos.z=Dt.clamp(this.desiredPos.z,-v,v))}let u=1-Math.exp(-10.5*r),g=1-Math.exp(-13.5*r);this.currentPos.lerp(this.desiredPos,u),this.currentLookAt.lerp(this.desiredLookAt,g),this.fovTarget=Dt.lerp(this.fovTarget,this.bossMode?59:55,1-Math.exp(-5*r)),Math.abs(this.currentFov-this.fovTarget)>.05&&(this.currentFov=Dt.lerp(this.currentFov,this.fovTarget,1-Math.exp(-8*r)),this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix());let y=0,m=0,p=0;if(this.shakeTime>0){this.shakeTime=Math.max(0,this.shakeTime-r);let x=Math.min(1,this.shakeTime*6),_=this.shakeIntensity*x;y=(Math.random()-.5)*_,m=(Math.random()-.5)*_,p=(Math.random()-.5)*_,this.shakeTime<=0&&(this.shakeIntensity=0)}this.camera.position.set(this.currentPos.x+y,this.currentPos.y+m,this.currentPos.z+p),this.camera.lookAt(this.currentLookAt)}};var oh=class{constructor(e){this.scene=e,this.particles=[],this.rings=[],this.projectiles=[],this._sparkGeo=new Y(.08,.08,.28),this._orbGeo=new it(.28,10,10),this._ringGeo=new Qt(.25,.48,24),this._ringGeo.rotateX(-Math.PI/2)}spawnSparks(e,t,n=14,s=7.5){let r=new nt({color:t,transparent:!0,opacity:1});for(let a=0;a<n;a++){let o=new ee(this._sparkGeo,r);o.position.copy(e);let h=Math.random()*Math.PI*2,l=(Math.random()*.7+.2)*s,c=(.35+Math.random()*.85)*s,d=Math.cos(h)*c,f=Math.sin(h)*c;o.lookAt(e.x+d,e.y+l,e.z+f),this.scene.add(o),this.particles.push({mesh:o,mat:r,vx:d,vy:l,vz:f,life:.35+Math.random()*.25,maxLife:.55,sharedMat:a>0})}}spawnShockRing(e,t,n=4.5,s=.42){let r=new nt({color:t,transparent:!0,opacity:.85,side:ht,depthWrite:!1}),a=new ee(this._ringGeo,r);a.position.set(e.x,e.y+.12,e.z),this.scene.add(a),this.rings.push({mesh:a,mat:r,life:s,maxLife:s,maxScale:n})}spawnProjectile({fromPlayer:e,pos:t,vel:n,colorHex:s,damage:r,radius:a=.55,life:o=2.8,kind:h="orb"}){let l=new nt({color:s}),c=h==="wave"?new Y(1.5,.22,.45):this._orbGeo,d=new ee(c,l);d.position.copy(t),h==="wave"&&(d.rotation.y=Math.atan2(n.x,n.z)),this.scene.add(d),this.projectiles.push({mesh:d,mat:l,ownGeo:h==="wave",fromPlayer:e,pos:t.clone(),vel:n.clone(),damage:r,radius:a,life:o,active:!0})}update(e){for(let t=this.particles.length-1;t>=0;t--){let n=this.particles[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.sharedMat||n.mat.dispose(),this.particles.splice(t,1);continue}n.vy-=18*e,n.mesh.position.x+=n.vx*e,n.mesh.position.y+=n.vy*e,n.mesh.position.z+=n.vz*e;let s=n.life/n.maxLife;n.mesh.scale.setScalar(Math.max(.05,s)),n.mat.opacity=s}for(let t=this.rings.length-1;t>=0;t--){let n=this.rings[t];if(n.life-=e,n.life<=0){this.scene.remove(n.mesh),n.mat.dispose(),this.rings.splice(t,1);continue}let s=1-n.life/n.maxLife,r=.5+s*n.maxScale;n.mesh.scale.set(r,r,r),n.mat.opacity=(1-s)*.8}for(let t=this.projectiles.length-1;t>=0;t--){let n=this.projectiles[t];if(n.life-=e,!n.active||n.life<=0){this.scene.remove(n.mesh),n.ownGeo&&n.mesh.geometry.dispose(),n.mat.dispose(),this.projectiles.splice(t,1);continue}n.pos.addScaledVector(n.vel,e),n.mesh.position.copy(n.pos)}}clear(){for(let e of this.particles)this.scene.remove(e.mesh),e.sharedMat||e.mat.dispose();for(let e of this.rings)this.scene.remove(e.mesh),e.mat.dispose();for(let e of this.projectiles)this.scene.remove(e.mesh),e.ownGeo&&e.mesh.geometry.dispose(),e.mat.dispose();this.particles.length=0,this.rings.length=0,this.projectiles.length=0}},lh=class{constructor(e,t,n=1){this.scene=e,this.kind=t.kind,this.isBoss=!!t.isBoss,this.bossId=this.isBoss?t.bossId:-1,this.bossMeta=this.isBoss?Hn[this.bossId]:null,this.spawnPos=new A(t.x,0,t.z),this.pos=new A(t.x,0,t.z),this.vel=new A,this.yaw=Math.PI,this.alive=!0;let s=this.isBoss?{hp:this.bossMeta?this.bossMeta.maxHp:280,stagger:this.bossMeta?this.bossMeta.maxStagger:90,radius:1.15,reach:3.1,speed:4.5,dmg:18+this.bossId*2.5,koku:120+this.bossId*35}:{hp:[55,42,48,82,45,72,110,76,84,98][t.kind%10]||60,stagger:50,radius:.65,reach:2.15,speed:t.kind===2||t.kind===4?5.6:3.9,dmg:11+t.kind%5*2,koku:18+t.kind%6*6};this.maxHp=Math.round(s.hp*n),this.hp=this.maxHp,this.maxStagger=s.stagger,this.stagger=0,this.radius=s.radius,this.reach=s.reach,this.moveSpeed=s.speed,this.damage=Math.round(s.dmg),this.kokuReward=s.koku,this.phase=1,this.state="idle",this.stateTimer=0,this.attackCooldown=.9+Math.random()*.6,this.attackPattern=0,this.attackDidHit=!1,this.hitFlash=0,this.deathTimer=0,this.aggroed=!1,this.phaseShiftTriggered=!1,this.rig=this.isBoss?ad(this.bossId):od(this.kind),this.rig.group.position.copy(this.pos),e.add(this.rig.group)}takeDamage(e,t,n,s=!1){if(!this.alive)return{killed:!1,staggered:!1,phaseChanged:!1};let r=this.state==="stagger"?1.55:1,a=Math.max(1,Math.round(e*r*(s?1.4:1)));if(this.hp=Math.max(0,this.hp-a),this.stagger=Math.min(this.maxStagger,this.stagger+t),this.hitFlash=.22,this.rig.setHitFlash&&this.rig.setHitFlash(1),n){let l=this.isBoss?2.2:5.5;this.vel.x+=n.x*l,this.vel.z+=n.z*l}let o=!1;if(this.isBoss&&this.hp>0){let l=this.hp/this.maxHp,c=this.bossMeta?this.bossMeta.phases:2;this.phase===1&&l<=.58?(this.phase=2,o=!0,this.rig.setPhase&&this.rig.setPhase(2),this.state="phase_shift",this.stateTimer=.9):c>=3&&this.phase===2&&l<=.28&&(this.phase=3,o=!0,this.rig.setPhase&&this.rig.setPhase(3),this.state="phase_shift",this.stateTimer=.9)}let h=!1;return this.hp<=0?(this.alive=!1,this.state="death",this.deathTimer=2,{killed:!0,finalDmg:a,staggered:!1,phaseChanged:o}):(this.stagger>=this.maxStagger&&this.state!=="stagger"&&!o?(this.state="stagger",this.stateTimer=this.isBoss?2.4:2.1,this.stagger=0,h=!0):!this.isBoss&&this.state!=="attack"&&this.state!=="stagger"&&(this.state="hurt",this.stateTimer=.22),{killed:!1,finalDmg:a,staggered:h,phaseChanged:o})}dispose(){this.scene.remove(this.rig.group),this.rig.dispose&&this.rig.dispose()}},Ma=class{constructor(e,t,n,s,r,a={}){this.scene=e,this.world=t,this.audio=n,this.cameraCtrl=s,this.settings=r,this.hooks=a,this.vfx=new oh(e),this.enemies=[],this.activeBoss=null,this.player={pos:new A(-38,0,0),vel:new A,yaw:Math.PI*.5,radius:.48,grounded:!0,coyoteTimer:0,hp:100,maxHp:100,spirit:45,maxSpirit:100,healsLeft:3,maxHeals:3,koku:50,katanaLevel:1,animState:"idle",attackTimer:0,attackDuration:0,attackType:"none",comboStep:0,comboWindow:0,chargeHold:0,hitIdsThisSwing:new Set,dodgeTimer:0,dodgeCooldown:0,dodgeDir:new A(1,0,0),deflectTimer:0,deflectCooldown:0,parryBuffTimer:0,healTimer:0,hurtTimer:0,invulnTimer:0,hitFlash:0,footstepAccum:0,dead:!1},this.hitStopTimer=0,this.slowMoTimer=0,this._tmpVecA=new A,this._tmpVecB=new A,this._tmpForward=new A,this._tmpRight=new A}syncFromSave(e){let t=this.player;t.hp=e.hp,t.maxHp=e.maxHp,t.spirit=e.spirit,t.maxSpirit=e.maxSpirit,t.healsLeft=e.healsLeft,t.maxHeals=e.maxHeals,t.koku=e.koku,t.katanaLevel=e.katanaLevel,t.dead=!1,t.hurtTimer=0,t.invulnTimer=.6}syncToSave(e){let t=this.player;e.px=Math.round(t.pos.x*10)/10,e.py=Math.round(t.pos.y*10)/10,e.pz=Math.round(t.pos.z*10)/10,e.hp=Math.round(t.hp),e.maxHp=Math.round(t.maxHp),e.spirit=Math.round(t.spirit),e.maxSpirit=Math.round(t.maxSpirit),e.healsLeft=t.healsLeft,e.maxHeals=t.maxHeals,e.koku=t.koku,e.katanaLevel=t.katanaLevel}clearEnemies(){for(let e of this.enemies)e.dispose();this.enemies.length=0,this.activeBoss=null,this.cameraCtrl.setBossMode(!1),this.cameraCtrl.setLockTarget(null),this.vfx.clear()}spawnRegionEnemies(e,t,n=-1){this.clearEnemies();let s=this.settings.difficulty===0?.72:this.settings.difficulty===2?1.25:1;for(let r of e){if(n>=0){if(!r.isBoss||r.bossId!==n)continue}else if(r.isBoss&&t&&t[r.bossId])continue;let a=new lh(this.scene,r,s);a.pos.y=this.world.getGroundHeight(a.pos.x,a.pos.z),a.rig.group.position.copy(a.pos),this.enemies.push(a)}}toggleLockOn(){if(this.cameraCtrl.lockTarget&&this.cameraCtrl.lockTarget.alive){let n=this.enemies.filter(s=>s.alive&&s!==this.cameraCtrl.lockTarget&&s.pos.distanceTo(this.player.pos)<28).sort((s,r)=>s.pos.distanceTo(this.player.pos)-r.pos.distanceTo(this.player.pos));n.length>0&&n[0].pos.distanceTo(this.player.pos)<18?this.cameraCtrl.setLockTarget(n[0]):this.cameraCtrl.setLockTarget(null);return}let e=null,t=28;for(let n of this.enemies){if(!n.alive)continue;let s=n.pos.distanceTo(this.player.pos);s<t&&(t=s,e=n)}this.cameraCtrl.setLockTarget(e)}triggerLightAttack(e){let t=this.player;if(t.dead||t.hurtTimer>0||t.dodgeTimer>.08||t.healTimer>0||t.attackTimer>.08)return;let n=e?.talismansEquipped?.[1]?.84:1;if(!t.grounded){t.attackType="aerial",t.attackDuration=.34*n,t.attackTimer=t.attackDuration,t.animState="atk2",t.hitIdsThisSwing.clear(),this.audio.playSfx("katana2");return}t.comboStep=t.comboWindow>0?t.comboStep%3+1:1,t.comboWindow=.72,t.attackType=`light${t.comboStep}`,t.attackDuration=(t.comboStep===3?.42:.3)*n,t.attackTimer=t.attackDuration,t.animState=`atk${t.comboStep}`,t.hitIdsThisSwing.clear();let s=Math.sin(t.yaw),r=Math.cos(t.yaw);t.vel.x+=s*(t.comboStep===3?5.5:3.2),t.vel.z+=r*(t.comboStep===3?5.5:3.2),this.audio.playSfx(`katana${t.comboStep}`)}triggerHeavyAttack(e=!1){let t=this.player;if(t.dead||t.hurtTimer>0||t.dodgeTimer>.08||t.attackTimer>.08)return;t.attackType=e?"charged":"heavy",t.attackDuration=e?.56:.48,t.attackTimer=t.attackDuration,t.animState=e?"charged":"heavy",t.hitIdsThisSwing.clear();let n=Math.sin(t.yaw),s=Math.cos(t.yaw);t.vel.x+=n*(e?9.5:5.8),t.vel.z+=s*(e?9.5:5.8),this.audio.playSfx(e?"charged":"katana3",{pitch:.88}),e&&(this.vfx.spawnShockRing(t.pos,16762967,3.6,.35),this.cameraCtrl.addShake(.22,.2))}triggerDeflect(e){let t=this.player;if(t.dead||t.deflectCooldown>0||t.dodgeTimer>0)return;let n=(this.settings.timingAssist?.14:0)+(e?.talismansEquipped?.[3]?.08:0);t.deflectTimer=.3+n,t.deflectCooldown=.42,t.attackTimer=0,t.animState="deflect",this.audio.playSfx("katana1",{pitch:1.35,volume:.45})}triggerDodge(e){let t=this.player;t.dead||t.dodgeCooldown>0||(t.dodgeTimer=.28,t.dodgeCooldown=.48,t.invulnTimer=Math.max(t.invulnTimer,.32),t.attackTimer=0,e&&e.lengthSq()>.01?(t.dodgeDir.copy(e).normalize(),t.yaw=Math.atan2(t.dodgeDir.x,t.dodgeDir.z)):t.dodgeDir.set(Math.sin(t.yaw),0,Math.cos(t.yaw)),t.animState="dash",this.audio.playSfx("dash"),this.vfx.spawnSparks(new A(t.pos.x,t.pos.y+.8,t.pos.z),9033467,8,4.5))}triggerSpiritTechnique(e){let t=this.player;if(t.dead||t.spirit<28||t.attackTimer>.1)return;t.spirit-=28,t.attackType="spirit",t.attackDuration=.44,t.attackTimer=t.attackDuration,t.animState="spirit";let n=new A(Math.sin(t.yaw),0,Math.cos(t.yaw)),s=e?.talismansEquipped?.[2]?1.55:1,r=(34+t.katanaLevel*9)*s;this.vfx.spawnProjectile({fromPlayer:!0,pos:new A(t.pos.x+n.x*1.1,t.pos.y+1.2,t.pos.z+n.z*1.1),vel:n.multiplyScalar(22),colorHex:7136767,damage:Math.round(r),radius:1.15,life:1.4,kind:"wave"}),this.vfx.spawnShockRing(t.pos,7136767,3.8,.38),this.cameraCtrl.addShake(.18,.16),this.audio.playSfx("spirit")}triggerHeal(){let e=this.player;if(e.dead||e.healsLeft<=0||e.hp>=e.maxHp||e.healTimer>0)return;e.healsLeft--;let t=Math.round(e.maxHp*(this.settings.generousHealing?.65:.48));e.hp=Math.min(e.maxHp,e.hp+t),e.healTimer=.55,e.animState="heal",this.audio.playSfx("heal"),this.vfx.spawnShockRing(e.pos,8320440,2.8,.45),this.vfx.spawnSparks(new A(e.pos.x,e.pos.y+1.1,e.pos.z),8320440,12,4),this.hooks.onFloatingText&&this.hooks.onFloatingText(`+${t} HP`,"#7ef5b8")}update(e,t,n,s,r){if(this.hitStopTimer>0){this.hitStopTimer-=e;return}let a=Math.min(e,.05);this.slowMoTimer>0&&(this.slowMoTimer-=e,a*=.32),this._updatePlayer(a,t,n,s,r),this._updateEnemies(a,t,r),this._updateProjectiles(a,r),this.vfx.update(a)}_updatePlayer(e,t,n,s,r){let a=this.player;if(a.dead){s.updateAnimation("death",e,t,0);return}a.comboWindow=Math.max(0,a.comboWindow-e),a.dodgeCooldown=Math.max(0,a.dodgeCooldown-e),a.deflectTimer=Math.max(0,a.deflectTimer-e),a.deflectCooldown=Math.max(0,a.deflectCooldown-e),a.parryBuffTimer=Math.max(0,a.parryBuffTimer-e),a.healTimer=Math.max(0,a.healTimer-e),a.hurtTimer=Math.max(0,a.hurtTimer-e),a.invulnTimer=Math.max(0,a.invulnTimer-e),a.hitFlash=Math.max(0,a.hitFlash-e),s.setHitFlash&&s.setHitFlash(a.hitFlash>0?1:0);let o=this.cameraCtrl.getForwardFlat(this._tmpForward),h=this.cameraCtrl.getRightFlat(this._tmpRight),l=this._tmpVecA.set(0,0,0);n.moveZ!==0&&l.addScaledVector(o,n.moveZ),n.moveX!==0&&l.addScaledVector(h,n.moveX);let c=l.lengthSq()>.001;c&&l.normalize(),n.dodgePressed&&this.triggerDodge(c?l:null),n.deflectPressed&&this.triggerDeflect(r),n.lightPressed&&this.triggerLightAttack(r),n.heavyPressed&&this.triggerHeavyAttack(!1),n.chargedReleased&&this.triggerHeavyAttack(!0),n.spiritPressed&&this.triggerSpiritTechnique(r),n.healPressed&&this.triggerHeal();let d=0;if(a.dodgeTimer>0){a.dodgeTimer-=e;let u=14.5;a.vel.x=a.dodgeDir.x*u,a.vel.z=a.dodgeDir.z*u}else if(a.attackTimer>0){a.attackTimer-=e,a.vel.x*=Math.exp(-8*e),a.vel.z*=Math.exp(-8*e);let u=1-a.attackTimer/Math.max(.01,a.attackDuration);u>=.22&&u<=.72&&this._checkPlayerWeaponHits(s,r),a.attackTimer<=0&&(a.attackType="none")}else if(a.hurtTimer>0)a.vel.x*=Math.exp(-7*e),a.vel.z*=Math.exp(-7*e);else{let u=n.sprint?9.4:6.2;if(c){let g=a.grounded?18:8;a.vel.x=Dt.lerp(a.vel.x,l.x*u,1-Math.exp(-g*e)),a.vel.z=Dt.lerp(a.vel.z,l.z*u,1-Math.exp(-g*e)),d=Math.hypot(a.vel.x,a.vel.z);let m=(this.cameraCtrl.lockTarget&&this.cameraCtrl.lockTarget.alive?Math.atan2(this.cameraCtrl.lockTarget.pos.x-a.pos.x,this.cameraCtrl.lockTarget.pos.z-a.pos.z):Math.atan2(l.x,l.z))-a.yaw;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;a.yaw+=m*(1-Math.exp(-14*e))}else a.vel.x*=Math.exp(-12*e),a.vel.z*=Math.exp(-12*e),d=Math.hypot(a.vel.x,a.vel.z)}a.grounded?a.coyoteTimer=.14:a.coyoteTimer=Math.max(0,a.coyoteTimer-e),n.jumpPressed&&a.coyoteTimer>0&&a.attackTimer<=0&&(a.vel.y=8.4,a.grounded=!1,a.coyoteTimer=0,this.audio.playSfx("jump")),a.vel.y-=22*e,a.pos.x+=a.vel.x*e,a.pos.y+=a.vel.y*e,a.pos.z+=a.vel.z*e,this.world.resolveCollision(a.pos,a.radius);let f=this.world.getGroundHeight(a.pos.x,a.pos.z);a.pos.y<=f?(!a.grounded&&a.vel.y<-6.5&&(this.audio.playSfx("land"),this.cameraCtrl.addShake(.08,.12)),a.pos.y=f,a.vel.y=0,a.grounded=!0):a.pos.y>f+.12&&(a.grounded=!1),a.grounded&&d>1.8&&a.dodgeTimer<=0&&(a.footstepAccum+=d*e,a.footstepAccum>=2.2&&(a.footstepAccum=0,this.audio.playSfx("footstep",{volume:.35,pitchJitter:.14}))),a.hurtTimer>0?a.animState="hurt":a.healTimer>0?a.animState="heal":a.deflectTimer>0?a.animState="deflect":a.dodgeTimer>0?a.animState="dash":a.attackTimer>0||(a.grounded?d>7.2?a.animState="sprint":d>2.5?a.animState="run":d>.35?a.animState="walk":a.animState="idle":a.animState=a.vel.y>.5?"jump":"fall"),s.group.position.copy(a.pos),s.group.rotation.y=a.yaw,s.updateAnimation(a.animState,e,t,d)}_checkPlayerWeaponHits(e,t){let n=this.player,s=this._tmpVecA,r=this._tmpVecB;e.getWeaponTipWorldPos&&e.getWeaponBaseWorldPos?(e.getWeaponTipWorldPos(s),e.getWeaponBaseWorldPos(r)):(r.set(n.pos.x,n.pos.y+1.1,n.pos.z),s.set(n.pos.x+Math.sin(n.yaw)*2.2,n.pos.y+1.1,n.pos.z+Math.cos(n.yaw)*2.2));let a=t?.talismansEquipped?.[3]?.55:0,o=16+(n.katanaLevel-1)*7,h=n.attackType==="charged"?2.1:n.attackType==="heavy"?1.55:n.attackType==="light3"?1.35:1,l=t?.talismansEquipped?.[4]?1.45:1,c=t?.talismansEquipped?.[0]?15:10;for(let d of this.enemies){if(!d.alive||n.hitIdsThisSwing.has(d))continue;let f=d.pos.x,u=d.pos.y+(d.isBoss?1.35:1),g=d.pos.z,y=(s.x+r.x)*.5,m=(s.y+r.y)*.5,p=(s.z+r.z)*.5,x=Math.hypot(s.x-f,s.y-u,s.z-g),_=Math.hypot(y-f,m-u,p-g),v=d.radius+1.05+a;if(Math.min(x,_)<=v){n.hitIdsThisSwing.add(d);let R=new A(d.pos.x-n.pos.x,0,d.pos.z-n.pos.z).normalize(),E=n.parryBuffTimer>0,T=d.takeDamage(o*h,18*h*l,R,E);n.spirit=Math.min(n.maxSpirit,n.spirit+c);let P=new A(d.pos.x,d.pos.y+1.2,d.pos.z);this.vfx.spawnSparks(P,E||n.attackType==="charged"?16765286:16739146,E?20:12,8.5),this.audio.playSfx(E?"hit_crit":d.isBoss?"hit_armor":"hit_flesh",{position:P}),this.hitStopTimer=n.attackType==="charged"||E?.065:.032,this.cameraCtrl.addShake(n.attackType==="charged"?.24:.11,.15),this.cameraCtrl.addRecoil(.18),this.hooks.onFloatingText&&this.hooks.onFloatingText(E?`CRIT ${T.finalDmg}!`:`${T.finalDmg}`,E?"#ffd166":"#ffece1"),T.staggered&&(this.vfx.spawnShockRing(d.pos,16762967,3.2,.4),this.audio.playSfx("parry",{position:P,pitch:.75}),this.hooks.onFloatingText&&this.hooks.onFloatingText("STAGGERED!","#ffc857")),T.phaseChanged&&this.hooks.onBossPhase&&(this.hooks.onBossPhase(d),this.vfx.spawnShockRing(d.pos,15087942,6,.55),this.audio.playSfx("boss_roar",{position:P}),this.cameraCtrl.addShake(.35,.35)),T.killed&&(n.koku+=d.kokuReward,this.vfx.spawnShockRing(d.pos,16765286,d.isBoss?7.5:3,.55),d.isBoss?(this.slowMoTimer=.85,this.cameraCtrl.addShake(.45,.45),this.audio.playSfx("victory"),this.world.setBossGateLocked(!1),this.cameraCtrl.setBossMode(!1),this.activeBoss=null,this.hooks.onBossDefeat&&this.hooks.onBossDefeat(d)):this.audio.playSfx("hit_crit",{position:P,pitch:.8}),this.cameraCtrl.lockTarget===d&&this.cameraCtrl.setLockTarget(null))}}for(let d of this.world.getInteractables())d.type==="secret_wall"&&!d.collected&&Math.hypot(s.x-d.x,s.z-d.z)<2.6&&(this.world.breakSecretWall(d.data.secretId),this.vfx.spawnSparks(new A(d.x,d.y+1.5,d.z),7653356,24,9),this.audio.playSfx("boss_impact"),this.cameraCtrl.addShake(.28,.25),t&&t.secretsBroken&&(t.secretsBroken[d.data.secretId]=!0),this.hooks.onAchievement&&this.hooks.onAchievement(7),this.hooks.onFloatingText&&this.hooks.onFloatingText("SECRET PATH UNCOVERED!","#74c7ec"))}_updateEnemies(e,t,n){let s=this.player,r=this.settings.difficulty===2?1.25:this.settings.difficulty===0?.78:1;for(let a of this.enemies){if(a.hitFlash>0&&(a.hitFlash=Math.max(0,a.hitFlash-e),a.rig.setHitFlash&&a.rig.setHitFlash(a.hitFlash>0?1:0)),!a.alive){a.deathTimer-=e,a.rig.updateAnimation("death",e,t,0),a.deathTimer<.6&&(a.rig.group.position.y-=e*1.4);continue}let o=s.pos.x-a.pos.x,h=s.pos.z-a.pos.z,l=Math.hypot(o,h);if(a.isBoss&&!a.aggroed&&l<21?(a.aggroed=!0,this.activeBoss=a,this.world.setBossGateLocked(!0),this.cameraCtrl.setBossMode(!0),this.audio.playSfx("boss_roar",{position:a.pos}),this.audio.setMusic("mus_boss"),this.hooks.onBossStart&&this.hooks.onBossStart(a)):!a.isBoss&&l<16?a.aggroed=!0:!a.isBoss&&l>28&&(a.aggroed=!1),a.attackCooldown=Math.max(0,a.attackCooldown-e*r),a.state==="stagger"||a.state==="hurt"||a.state==="phase_shift")a.stateTimer-=e,a.stateTimer<=0&&(a.state="chase");else if(a.state==="telegraph"){if(a.stateTimer-=e,a.yaw=Math.atan2(o,h),a.stateTimer<=0){a.state="attack",a.stateTimer=a.isBoss?.42:.34,a.attackDidHit=!1;let d=l>.01?1/l:0;if(a.vel.x+=o*d*(a.isBoss?8.5:5.5),a.vel.z+=h*d*(a.isBoss?8.5:5.5),this.audio.playSfx(a.isBoss?"boss_impact":"katana2",{position:a.pos,pitch:a.isBoss?.85:1.05}),a.isBoss&&a.attackPattern===2||a.kind===1||a.kind===4||a.kind===7){let f=new A(o*d,0,h*d),u=a.isBoss&&a.phase>=2?3:1;for(let g=0;g<u;g++){let y=(g-(u-1)*.5)*.24,m=f.clone().applyAxisAngle(new A(0,1,0),y).multiplyScalar(13.5);this.vfx.spawnProjectile({fromPlayer:!1,pos:new A(a.pos.x,a.pos.y+1.3,a.pos.z),vel:m,colorHex:a.bossId===5?16762967:a.bossId===3?9033467:15087942,damage:Math.round(a.damage*.85),radius:.6})}}}}else if(a.state==="attack")a.stateTimer-=e,!a.attackDidHit&&l<a.reach+.5&&a.stateTimer<.28&&(a.attackDidHit=!0,this._damagePlayer(a.damage,a,n)),a.stateTimer<=0&&(a.state="recover",a.stateTimer=a.isBoss?a.phase>=2?.45:.68:.65,a.attackCooldown=a.isBoss?a.phase>=2?.85:1.25:1.4,a.attackPattern=(a.attackPattern+1)%3);else if(a.state==="recover")a.stateTimer-=e,a.stateTimer<=0&&(a.state="chase");else if(a.aggroed&&!s.dead){a.state="chase",a.yaw=Math.atan2(o,h);let d=a.kind===1||a.kind===7?9:a.reach*.85;if(l>d){let f=1/Math.max(.01,l),u=a.moveSpeed*(a.isBoss&&a.phase>=2?1.22:1);a.vel.x=Dt.lerp(a.vel.x,o*f*u,1-Math.exp(-6*e)),a.vel.z=Dt.lerp(a.vel.z,h*f*u,1-Math.exp(-6*e))}else a.attackCooldown<=0&&(a.state="telegraph",a.stateTimer=a.isBoss?a.phase>=2?.42:.56:.48,this.vfx.spawnSparks(new A(a.pos.x,a.pos.y+1.6,a.pos.z),16731469,6,3.2))}else a.state="idle",a.vel.x*=Math.exp(-6*e),a.vel.z*=Math.exp(-6*e);a.vel.x*=Math.exp(-4.5*e),a.vel.z*=Math.exp(-4.5*e),a.pos.x+=a.vel.x*e,a.pos.z+=a.vel.z*e,this.world.resolveCollision(a.pos,a.radius),a.pos.y=this.world.getGroundHeight(a.pos.x,a.pos.z),a.rig.group.position.copy(a.pos),a.rig.group.rotation.y=a.yaw;let c=a.state==="chase"?"walk":a.state==="attack"?`attack${a.attackPattern%3+1}`:a.state==="recover"?"idle":a.state;a.rig.updateAnimation(c,e,t,Math.hypot(a.vel.x,a.vel.z))}}_updateProjectiles(e,t){let n=this.player;for(let s of this.vfx.projectiles)if(s.active)if(s.fromPlayer)for(let r of this.enemies){if(!r.alive)continue;if(Math.hypot(s.pos.x-r.pos.x,s.pos.z-r.pos.z)<r.radius+s.radius){s.active=!1;let o=s.vel.clone().setY(0).normalize(),h=r.takeDamage(s.damage,28,o,!1);this.vfx.spawnSparks(s.pos,7136767,14,7.5),this.audio.playSfx("hit_crit",{position:s.pos}),this.hooks.onFloatingText&&this.hooks.onFloatingText(`${h.finalDmg}`,"#6ce5ff"),h.killed&&r.isBoss&&this.hooks.onBossDefeat&&(this.world.setBossGateLocked(!1),this.cameraCtrl.setBossMode(!1),this.activeBoss=null,this.hooks.onBossDefeat(r));break}}else n.dead||Math.hypot(s.pos.x-n.pos.x,s.pos.z-n.pos.z)<n.radius+s.radius&&(s.active=!1,this._damagePlayer(s.damage,null,t))}_damagePlayer(e,t,n){let s=this.player;if(s.dead||s.invulnTimer>0)return;if(s.deflectTimer>0){s.deflectTimer=0,s.parryBuffTimer=1.8,s.spirit=Math.min(s.maxSpirit,s.spirit+22),this.hitStopTimer=.085,this.slowMoTimer=.22,this.audio.playSfx("parry"),this.cameraCtrl.addShake(.24,.2),this.vfx.spawnSparks(new A(s.pos.x,s.pos.y+1.3,s.pos.z),16765286,22,9.5),this.vfx.spawnShockRing(s.pos,16765286,3.2,.32),t&&(t.stagger=Math.min(t.maxStagger,t.stagger+42),t.stagger>=t.maxStagger&&(t.state="stagger",t.stateTimer=2.4,t.stagger=0)),this.hooks.onAchievement&&this.hooks.onAchievement(1),this.hooks.onFloatingText&&this.hooks.onFloatingText("PERFECT DEFLECT!","#ffd166");return}let r=Math.max(1,Math.round(e*((this.settings.incomingDmgPct??100)/100)));s.hp=Math.max(0,s.hp-r),s.hurtTimer=.25,s.invulnTimer=n?.talismansEquipped?.[4]?.95:.65,s.hitFlash=.28,this.audio.playSfx("hit_flesh",{pitch:.75}),this.cameraCtrl.addShake(.26,.22),this.vfx.spawnSparks(new A(s.pos.x,s.pos.y+1.2,s.pos.z),15087942,12,6.5),this.hooks.onFloatingText&&this.hooks.onFloatingText(`-${r}`,"#ff5e5e"),n?.talismansEquipped?.[5]&&t&&t.alive&&(t.takeDamage(18,12,null,!1),this.vfx.spawnShockRing(s.pos,13073919,3.4,.35)),s.hp<=0&&(s.dead=!0,this.audio.playSfx("death"),this.hooks.onPlayerDeath&&this.hooks.onPlayerDeath())}};var ba=class{constructor(e){this.cb=e,this.activeModal=null,this.cutsceneState=null,this.dialogueState=null,this.remappingKey=null,this.el={menu:document.getElementById("main-menu"),hud:document.getElementById("hud"),hpFill:document.getElementById("hp-fill"),hpText:document.getElementById("hp-text"),spFill:document.getElementById("sp-fill"),spText:document.getElementById("sp-text"),healCount:document.getElementById("heal-count"),kokuCount:document.getElementById("koku-count"),katanaLv:document.getElementById("katana-lv"),regionBanner:document.getElementById("region-banner"),regionBannerTitle:document.getElementById("region-banner-title"),regionBannerSub:document.getElementById("region-banner-sub"),regionMini:document.getElementById("region-mini"),objectiveText:document.getElementById("objective-text"),interactPrompt:document.getElementById("interact-prompt"),bossBar:document.getElementById("boss-bar"),bossName:document.getElementById("boss-name"),bossTitle:document.getElementById("boss-title"),bossHpFill:document.getElementById("boss-hp-fill"),bossStaggerFill:document.getElementById("boss-stagger-fill"),bossPhaseBadge:document.getElementById("boss-phase-badge"),fpsOverlay:document.getElementById("fps-overlay"),lockReticle:document.getElementById("lock-reticle"),floatingLayer:document.getElementById("floating-layer"),toast:document.getElementById("toast-banner"),modalBackdrop:document.getElementById("modal-backdrop"),modalTitle:document.getElementById("modal-title"),modalBody:document.getElementById("modal-body"),cinemaOverlay:document.getElementById("cinema-overlay"),cinemaTitle:document.getElementById("cinema-title"),cinemaSpeaker:document.getElementById("cinema-speaker"),cinemaText:document.getElementById("cinema-text"),cinemaVoiceBadge:document.getElementById("cinema-voice-badge"),deathOverlay:document.getElementById("death-overlay")},this._bindMenuButtons()}_bindMenuButtons(){let e=(t,n)=>{let s=document.getElementById(t);s&&s.addEventListener("click",n)};e("btn-new-game",()=>this.cb.onNewGame()),e("btn-continue",()=>this.cb.onContinue()),e("btn-load-menu",()=>this.openModal("saves")),e("btn-boss-practice",()=>this.openModal("boss_practice")),e("btn-story-archive",()=>this.openModal("archive")),e("btn-settings-menu",()=>this.openModal("settings")),e("btn-modal-close",()=>this.closeModal()),e("btn-cinema-next",()=>this.advanceCutscene()),e("btn-cinema-replay",()=>this.cb.onReplayVoice()),e("btn-cinema-skip",()=>this.finishCutscene()),e("btn-respawn",()=>this.cb.onRespawn())}showMainMenu(e){this.el.menu.classList.remove("hidden"),this.el.hud.classList.add("hidden"),this.el.deathOverlay.classList.add("hidden");let t=document.getElementById("btn-continue");t&&(t.style.display=e?"flex":"none")}hideMainMenu(){this.el.menu.classList.add("hidden"),this.el.hud.classList.remove("hidden")}showRegionBanner(e){let t=Bn[e]||Bn[0];this.el.regionBannerTitle.textContent=t.name,this.el.regionBannerSub.textContent=`CHAPTER ${t.chapterNum} \u2014 ${t.subtitle}`,this.el.regionMini.textContent=`${t.name}`,this.el.regionBanner.classList.remove("hidden"),this.el.regionBanner.classList.add("show"),clearTimeout(this._bannerTimeout),this._bannerTimeout=setTimeout(()=>{this.el.regionBanner.classList.remove("show")},3400)}showToast(e,t="#e0b354"){this.el.toast.textContent=e,this.el.toast.style.borderColor=t,this.el.toast.classList.add("show"),clearTimeout(this._toastTimeout),this._toastTimeout=setTimeout(()=>this.el.toast.classList.remove("show"),3200)}spawnFloatingText(e,t="#fff"){let n=document.createElement("div");n.className="float-dmg",n.textContent=e,n.style.color=t,n.style.left=`${48+(Math.random()-.5)*10}%`,n.style.top=`${42+(Math.random()-.5)*8}%`,this.el.floatingLayer.appendChild(n),setTimeout(()=>n.remove(),850)}updateHud(e,t,n,s,r,a){let o=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),h=Math.max(0,Math.min(100,e.spirit/Math.max(1,e.maxSpirit)*100));this.el.hpFill.style.width=`${o}%`,this.el.hpText.textContent=`${Math.ceil(e.hp)} / ${e.maxHp}`,this.el.spFill.style.width=`${h}%`,this.el.spText.textContent=`${Math.floor(e.spirit)} / ${e.maxSpirit}`,this.el.healCount.textContent=`${e.healsLeft}/${e.maxHeals}`,this.el.kokuCount.textContent=`${e.koku}`,this.el.katanaLv.textContent=`Lv.${e.katanaLevel}`;let l=t.bossesDefeated.filter(c=>!c).length;if(t.storyComplete)this.el.objectiveText.textContent="Dawn Achieved \u2014 Explore the Realm or Replay Bosses";else if(n&&n.alive)this.el.objectiveText.textContent=`Defeat ${n.bossMeta?.name||"Boss"}`;else{let c=t.bossesDefeated.findIndex(f=>!f),d=Hn[c]||Hn[5];this.el.objectiveText.textContent=`Solar Seals Remaining: ${l} \u2014 Seek ${d.name} (${Bn[d.regionId].name})`}if(s?(this.el.interactPrompt.textContent=`[${Zc(a.keys.interact)}] ${s.label}`,this.el.interactPrompt.classList.remove("hidden")):this.el.interactPrompt.classList.add("hidden"),n&&n.alive?(this.el.bossBar.classList.remove("hidden"),this.el.bossName.textContent=n.bossMeta?.name||"GUARDIAN",this.el.bossTitle.textContent=n.bossMeta?.title||"",this.el.bossHpFill.style.width=`${Math.max(0,n.hp/n.maxHp*100)}%`,this.el.bossStaggerFill.style.width=`${Math.min(100,n.stagger/n.maxStagger*100)}%`,this.el.bossPhaseBadge.textContent=`PHASE ${n.phase}`):this.el.bossBar.classList.add("hidden"),a.showFps&&r){this.el.fpsOverlay.classList.remove("hidden");let c=Xt[a.preset]?.name||"MED";this.el.fpsOverlay.textContent=`${r.fps} FPS | ${r.frameMs.toFixed(1)} ms | ${r.drawCalls} DC | ${Math.round(r.triangles/1e3)}k tris | ${c}`}else this.el.fpsOverlay.classList.add("hidden")}updateLockReticle(e){if(!e){this.el.lockReticle.classList.add("hidden");return}this.el.lockReticle.classList.remove("hidden"),this.el.lockReticle.style.left=`${e.x}px`,this.el.lockReticle.style.top=`${e.y}px`}showDeathScreen(e){this.el.deathOverlay.classList.toggle("hidden",!e)}startCutscene(e,t,n){this.cutsceneState={cutscene:e,lineIdx:0,onComplete:n,hasVoice:t},this.el.cinemaOverlay.classList.remove("hidden"),this.el.cinemaTitle.textContent=`${e.title} \u2014 ${e.subtitle}`,this.el.cinemaVoiceBadge.textContent=t?"VOICED SCENE (R: Replay)":"SUBTITLED SCENE",this._renderCutsceneLine()}_renderCutsceneLine(){if(!this.cutsceneState)return;let e=this.cutsceneState.cutscene.lines[this.cutsceneState.lineIdx];if(!e){this.finishCutscene();return}this.el.cinemaSpeaker.textContent=e.speaker,this.el.cinemaText.textContent=e.text;let t=document.getElementById("cinema-progress");t&&(t.textContent=`${this.cutsceneState.lineIdx+1} / ${this.cutsceneState.cutscene.lines.length}`)}advanceCutscene(){this.cutsceneState&&(this.cutsceneState.lineIdx++,this.cutsceneState.lineIdx>=this.cutsceneState.cutscene.lines.length?this.finishCutscene():this._renderCutsceneLine())}finishCutscene(){if(!this.cutsceneState)return;let e=this.cutsceneState.onComplete;this.cutsceneState=null,this.el.cinemaOverlay.classList.add("hidden"),this.cb.onStopVoice(),e&&e()}openModal(e){this.activeModal=e,this.el.modalBackdrop.classList.remove("hidden"),this.renderModal()}closeModal(){this.activeModal=null,this.remappingKey=null,this.el.modalBackdrop.classList.add("hidden")}renderModal(){if(!this.activeModal)return;let{save:e,settings:t,saveManager:n}=this.cb.getState(),s=this.el.modalBody;if(s.innerHTML="",this.activeModal==="inventory"){this.el.modalTitle.textContent="ARMORY, TALISMANS & RELICS";let r=e.katanaLevel*120,a=e.katanaLevel<4&&e.koku>=r;s.innerHTML=`
        <div class="modal-grid">
          <div class="panel-card">
            <h3>HOSHIKIRI KATANA (Level ${e.katanaLevel} / 4)</h3>
            <p class="muted">Forged in obsidian ash. Upgrading increases katana damage, stagger power, and spirit resonance.</p>
            <p>Koku Available: <strong class="gold">${e.koku}</strong></p>
            <button class="btn-primary" id="btn-upgrade-katana" ${a?"":"disabled"}>
              ${e.katanaLevel>=4?"MASTERWORK MAXED":`TEMPER BLADE (${r} KOKU)`}
            </button>
          </div>
          <div class="panel-card">
            <h3>EQUIPPED TALISMANS</h3>
            <div class="list-stack" id="talisman-list"></div>
          </div>
          <div class="panel-card">
            <h3>RELICS RECOVERED (${e.relics.filter(Boolean).length} / ${Us.length})</h3>
            <div class="list-stack">
              ${Us.map((l,c)=>`
                <div class="item-row ${e.relics[c]?"unlocked":"locked"}">
                  <span><strong>${e.relics[c]?l.name:"???"}</strong><br><small>${e.relics[c]?l.desc:`Hidden in ${Bn[l.regionId].name}`}</small></span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;let o=document.getElementById("btn-upgrade-katana");o&&(o.onclick=()=>{this.cb.onUpgradeKatana(),this.renderModal()});let h=document.getElementById("talisman-list");ma.forEach((l,c)=>{let d=document.createElement("div"),f=e.talismansUnlocked[c],u=e.talismansEquipped[c];d.className=`item-row ${f?"unlocked":"locked"}`,d.innerHTML=`
          <div><strong>${l.name}</strong><br><small>${l.desc}</small></div>
          ${f?`<button class="btn-small ${u?"active":""}">${u?"EQUIPPED":"EQUIP"}</button>`:'<span class="muted">LOCKED</span>'}
        `,f&&(d.querySelector("button").onclick=()=>{e.talismansEquipped[c]=!e.talismansEquipped[c],this.renderModal()}),h.appendChild(d)})}else if(this.activeModal==="map")this.el.modalTitle.textContent="REALM OF KUROGANE \u2014 WORLD MAP & HOKORA FAST TRAVEL",s.innerHTML=`
        <p class="muted">Travel instantaneously to any Hokora Shrine across the nine regions of Utsushiyo and Yomi-no-Kage.</p>
        <div class="map-grid">
          ${Bn.map(r=>{let a=e.region===r.id,o=r.bossId>=0?e.bossesDefeated[r.bossId]:null;return`
              <div class="map-node ${a?"current":""}">
                <div class="map-ch">CHAPTER ${r.chapterNum}</div>
                <h4>${r.name}</h4>
                <p class="muted">${r.subtitle}</p>
                ${r.bossId>=0?`<div class="boss-tag ${o?"done":""}">${o?"SEAL CLEARED":Hn[r.bossId].name}</div>`:""}
                <button class="btn-small" data-travel="${r.id}">${a?"CURRENT REGION":"FAST TRAVEL"}</button>
              </div>
            `}).join("")}
        </div>
      `,s.querySelectorAll("[data-travel]").forEach(r=>{r.onclick=()=>{let a=Number(r.getAttribute("data-travel"));this.closeModal(),this.cb.onTravelRegion(a)}});else if(this.activeModal==="journal")this.el.modalTitle.textContent="QUEST JOURNAL, LORE CHRONICLES & OATHS",s.innerHTML=`
        <div class="modal-grid">
          <div class="panel-card">
            <h3>CHARACTER SIDE QUESTS (${e.questStage.filter(r=>r>=2).length} / ${ss.length})</h3>
            <div class="list-stack">
              ${ss.map((r,a)=>{let o=e.questStage[a]||0,h=o>=2?"COMPLETED":o===1?"ACTIVE":"UNDISCOVERED",l=r.stages[Math.min(o,r.stages.length-1)]||r.stages[0];return`<div class="item-row ${o>0?"unlocked":""}">
                  <div><strong>${r.title}</strong> <span class="badge">${h}</span><br><small>${r.giver} \u2014 ${l}</small></div>
                </div>`}).join("")}
            </div>
          </div>
          <div class="panel-card">
            <h3>LORE ARCHIVES (${e.loreUnlocked.filter(Boolean).length} / ${Ns.length})</h3>
            <div class="list-stack scroll-pane">
              ${Ns.map((r,a)=>`
                <div class="item-row ${e.loreUnlocked[a]?"unlocked":"locked"}">
                  <div><strong>${e.loreUnlocked[a]?r.title:"UNREAD STELE"}</strong><br><small>${e.loreUnlocked[a]?r.body:`Explore ${Bn[r.regionId].name}`}</small></div>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="panel-card">
            <h3>ACHIEVEMENTS (${e.achievements.filter(Boolean).length} / ${jl.length})</h3>
            <div class="list-stack scroll-pane">
              ${jl.map((r,a)=>`
                <div class="item-row ${e.achievements[a]?"unlocked":"locked"}">
                  <div><strong>${r.name}</strong><br><small>${r.desc}</small></div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;else if(this.activeModal==="archive")this.el.modalTitle.textContent="CINEMATIC STORY ARCHIVE (18 CHAPTER SCENES)",s.innerHTML=`
        <p class="muted">Replay any major cinematic sequence with character voice acting and subtitles.</p>
        <div class="map-grid">
          ${ga.map((r,a)=>`
            <div class="map-node">
              <div class="map-ch">CHAPTER ${r.chapterNum}</div>
              <h4>${r.title}</h4>
              <p class="muted">${r.subtitle} (${r.lines.length} lines)</p>
              <button class="btn-small" data-cs="${a}">WATCH SCENE</button>
            </div>
          `).join("")}
        </div>
      `,s.querySelectorAll("[data-cs]").forEach(r=>{r.onclick=()=>{let a=Number(r.getAttribute("data-cs"));this.closeModal(),this.cb.onPlayCutscene(a)}});else if(this.activeModal==="boss_practice")this.el.modalTitle.textContent="BOSS PRACTICE ARENA \u2014 SIX SOLAR GUARDIANS",s.innerHTML=`
        <p class="muted">Challenge any of the six uniquely modelled 3D bosses immediately in their signature arena.</p>
        <div class="map-grid">
          ${Hn.map(r=>`
            <div class="map-node">
              <div class="map-ch">${Bn[r.regionId].name}</div>
              <h4>${r.name}</h4>
              <p class="muted">${r.title} \u2014 ${r.phases} Phases</p>
              <button class="btn-primary" data-boss="${r.id}">ENTER DUEL</button>
            </div>
          `).join("")}
        </div>
      `,s.querySelectorAll("[data-boss]").forEach(r=>{r.onclick=()=>{let a=Number(r.getAttribute("data-boss"));this.closeModal(),this.cb.onStartBossPractice(a)}});else if(this.activeModal==="saves"){this.el.modalTitle.textContent="SAVE MANAGEMENT (FNV-1A PORTABLE JSON v3 & v2 MIGRATION)";let r=n.listSlots();s.innerHTML=`
        <div class="list-stack">
          ${r.map(o=>`
            <div class="item-row unlocked">
              <div>
                <strong>SLOT ${o.slot}</strong> ${o.occupied?`\u2014 ${Bn[o.region].name} (${o.completion}% Complete)`:"\u2014 EMPTY"}<br>
                <small>${o.occupied?`Saved ${o.timestamp} | Katana Lv.${o.katanaLevel}`:"No save stored"}</small>
              </div>
              <div class="btn-row">
                <button class="btn-small" data-save="${o.slot}">SAVE</button>
                ${o.occupied?`<button class="btn-small" data-load="${o.slot}">LOAD</button>`:""}
                ${o.occupied?`<button class="btn-small" data-export="${o.slot}">EXPORT JSON</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>
        <div class="panel-card" style="margin-top:14px;">
          <h3>IMPORT PORTABLE JSON SAVE (v2 OR v3)</h3>
          <textarea id="import-json-box" rows="4" placeholder="Paste exported KAGETSURO JSON save here..."></textarea>
          <button class="btn-primary" id="btn-import-json" style="margin-top:8px;">VERIFY CHECKSUM & IMPORT</button>
        </div>
      `,s.querySelectorAll("[data-save]").forEach(o=>{o.onclick=()=>{this.cb.onSaveSlot(Number(o.dataset.save)),this.renderModal()}}),s.querySelectorAll("[data-load]").forEach(o=>{o.onclick=()=>{this.closeModal(),this.cb.onLoadSlot(Number(o.dataset.load))}}),s.querySelectorAll("[data-export]").forEach(o=>{o.onclick=()=>{let h=n.loadSlot(Number(o.dataset.export));if(h.ok){let l=Ql(h.data),c=new Blob([l],{type:"application/json"}),d=URL.createObjectURL(c),f=document.createElement("a");f.href=d,f.download=`kagetsuru_slot${o.dataset.export}.json`,f.click(),URL.revokeObjectURL(d),this.showToast("Exported portable JSON save!")}}});let a=document.getElementById("btn-import-json");a&&(a.onclick=()=>{let o=document.getElementById("import-json-box").value;this.cb.onImportSaveJson(o)&&this.closeModal()})}else if(this.activeModal==="settings"){this.el.modalTitle.textContent="GRAPHICS, AUDIO, DIFFICULTY & CONTROLS",s.innerHTML=`
        <div class="modal-grid">
          <div class="panel-card">
            <h3>GRAPHICS & PERFORMANCE</h3>
            <label>Graphics Preset
              <select id="set-preset">
                ${Object.values(Xt).map(a=>`<option value="${a.id}" ${t.preset===a.id?"selected":""}>${a.name} \u2014 ${a.desc}</option>`).join("")}
              </select>
            </label>
            <label>Render Scale: <span id="lbl-rscale">${Math.round(t.renderScale*100)}%</span>
              <input type="range" id="set-rscale" min="50" max="100" step="5" value="${Math.round(t.renderScale*100)}">
            </label>
            <label>FPS Limit
              <select id="set-fps">
                ${[30,60,120,0].map(a=>`<option value="${a}" ${t.fpsLimit===a?"selected":""}>${a===0?"Unlimited":`${a} FPS`}</option>`).join("")}
              </select>
            </label>
            <label class="check-row"><input type="checkbox" id="set-shadows" ${t.shadows?"checked":""}> Real-Time Shadows</label>
            <label class="check-row"><input type="checkbox" id="set-bloom" ${t.bloom?"checked":""}> Atmospheric Bloom</label>
            <label class="check-row"><input type="checkbox" id="set-dynres" ${t.dynamicResolution?"checked":""}> Dynamic Resolution Fallback (30 FPS Target)</label>
            <label class="check-row"><input type="checkbox" id="set-showfps" ${t.showFps?"checked":""}> Show FPS & Performance Overlay</label>
          </div>
          <div class="panel-card">
            <h3>AUDIO, VOICE & CAMERA</h3>
            <label>Master Volume: ${t.masterVol}%<input type="range" id="set-mvol" min="0" max="100" value="${t.masterVol}"></label>
            <label>Music Volume: ${t.musicVol}%<input type="range" id="set-musvol" min="0" max="100" value="${t.musicVol}"></label>
            <label>Voice Acting Volume: ${t.voiceVol}%<input type="range" id="set-vvol" min="0" max="100" value="${t.voiceVol}"></label>
            <label>SFX Volume: ${t.sfxVol}%<input type="range" id="set-sfxvol" min="0" max="100" value="${t.sfxVol}"></label>
            <label>Camera Distance: ${t.cameraDistance.toFixed(1)}m<input type="range" id="set-camdist" min="35" max="85" value="${Math.round(t.cameraDistance*10)}"></label>
            <label>Camera Shake: ${Math.round(t.cameraShakeScale*100)}%<input type="range" id="set-shake" min="0" max="100" value="${Math.round(t.cameraShakeScale*100)}"></label>
          </div>
          <div class="panel-card">
            <h3>DIFFICULTY & ACCESSIBILITY</h3>
            <label>Difficulty Mode
              <select id="set-diff">
                ${ca.map(a=>`<option value="${a.id}" ${t.difficulty===a.id?"selected":""}>${a.name}</option>`).join("")}
              </select>
            </label>
            <label class="check-row"><input type="checkbox" id="set-timing" ${t.timingAssist?"checked":""}> Deflection Timing Assist</label>
            <label class="check-row"><input type="checkbox" id="set-sub" ${t.subtitles?"checked":""}> Show Voice Subtitles</label>
            <h4 style="margin-top:12px;">CONTROLS SUMMARY</h4>
            <p class="muted" style="font-size:12px;line-height:1.5;">
              WASD: Move | Shift: Sprint | Space: Jump | Mouse / Right-Drag: Camera |
              LMB / J: Light Combo | RMB / I: Heavy (Hold: Charged) | L: Deflect/Parry |
              K: Dodge/Dash | U: Spirit Wave | H: Heal | Q: Lock-On | E: Interact |
              Tab: Inventory | M: World Map | N: Journal | Esc: Pause
            </p>
          </div>
        </div>
      `;let r=(a,o,h)=>{let l=document.getElementById(a);l&&l.addEventListener(o,h)};r("set-preset","change",a=>{t.applyPreset(Number(a.target.value)),this.cb.onSettingsChanged(),this.renderModal()}),r("set-rscale","input",a=>{t.renderScale=Number(a.target.value)/100,document.getElementById("lbl-rscale").textContent=`${a.target.value}%`,this.cb.onSettingsChanged()}),r("set-fps","change",a=>{t.fpsLimit=Number(a.target.value),this.cb.onSettingsChanged()}),r("set-shadows","change",a=>{t.shadows=a.target.checked,this.cb.onSettingsChanged()}),r("set-bloom","change",a=>{t.bloom=a.target.checked,this.cb.onSettingsChanged()}),r("set-dynres","change",a=>{t.dynamicResolution=a.target.checked,this.cb.onSettingsChanged()}),r("set-showfps","change",a=>{t.showFps=a.target.checked,this.cb.onSettingsChanged()}),r("set-mvol","input",a=>{t.masterVol=Number(a.target.value),this.cb.onSettingsChanged()}),r("set-musvol","input",a=>{t.musicVol=Number(a.target.value),this.cb.onSettingsChanged()}),r("set-vvol","input",a=>{t.voiceVol=Number(a.target.value),this.cb.onSettingsChanged()}),r("set-sfxvol","input",a=>{t.sfxVol=Number(a.target.value),this.cb.onSettingsChanged()}),r("set-camdist","input",a=>{t.cameraDistance=Number(a.target.value)/10,this.cb.onSettingsChanged()}),r("set-shake","input",a=>{t.cameraShakeScale=Number(a.target.value)/100,this.cb.onSettingsChanged()}),r("set-diff","change",a=>{t.applyDifficulty(Number(a.target.value)),this.cb.onSettingsChanged(),this.renderModal()}),r("set-timing","change",a=>{t.timingAssist=a.target.checked,this.cb.onSettingsChanged()}),r("set-sub","change",a=>{t.subtitles=a.target.checked,this.cb.onSettingsChanged()})}else if(this.activeModal==="pause"){this.el.modalTitle.textContent="PAUSED \u2014 KAGETSURO: OATH OF THE LAST SUN",s.innerHTML=`
        <div class="pause-stack">
          <button class="btn-primary" id="p-resume">RESUME PILGRIMAGE</button>
          <button class="btn-secondary" id="p-inv">INVENTORY & KATANA FORGE</button>
          <button class="btn-secondary" id="p-map">WORLD MAP & FAST TRAVEL</button>
          <button class="btn-secondary" id="p-journal">QUEST JOURNAL & LORE</button>
          <button class="btn-secondary" id="p-archive">STORY CINEMATIC ARCHIVE</button>
          <button class="btn-secondary" id="p-boss">BOSS PRACTICE ARENA</button>
          <button class="btn-secondary" id="p-saves">SAVE / LOAD / EXPORT</button>
          <button class="btn-secondary" id="p-settings">SETTINGS</button>
          <button class="btn-secondary" id="p-title">RETURN TO MAIN MENU</button>
        </div>
      `;let r=(a,o)=>{let h=document.getElementById(a);h&&(h.onclick=o)};r("p-resume",()=>this.closeModal()),r("p-inv",()=>this.openModal("inventory")),r("p-map",()=>this.openModal("map")),r("p-journal",()=>this.openModal("journal")),r("p-archive",()=>this.openModal("archive")),r("p-boss",()=>this.openModal("boss_practice")),r("p-saves",()=>this.openModal("saves")),r("p-settings",()=>this.openModal("settings")),r("p-title",()=>{this.closeModal(),this.cb.onReturnToMenu()})}}};var hh=class{constructor(){this.settings=new da,this.settings.load(),this.saveManager=new fa,this.save=Ds(),this.audio=new pa(this.settings),this.mode="menu",this.practiceBossId=-1,this.currentRegion=0,this.canvas=document.getElementById("game-canvas"),this.renderer=new Nr({canvas:this.canvas,antialias:this.settings.antialias,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)*this.settings.renderScale),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=this.settings.shadows,this.renderer.shadowMap.type=Ll,this.renderer.toneMapping=Dl,this.renderer.toneMappingExposure=1.48,this.scene=new Hr,this.camera=new kt(55,window.innerWidth/window.innerHeight,.15,260),this.composer=new la(this.renderer),this.renderPass=new ha(this.scene,this.camera),this.bloomPass=new is(new de(window.innerWidth,window.innerHeight),this.settings.bloomStrength,.45,.78),this.composer.addPass(this.renderPass),this.composer.addPass(this.bloomPass),this.world=new _a(this.scene,this.renderer),this.playerRig=rd(),this.scene.add(this.playerRig.group);let e=new nn(16768944,1.35,7.5,1.6);e.position.set(.4,2.2,1.4),this.playerRig.group.add(e),this.cameraCtrl=new va(this.camera,this.settings),this.combat=new Ma(this.scene,this.world,this.audio,this.cameraCtrl,this.settings,{onBossStart:t=>this._onBossStart(t),onBossPhase:t=>this.ui.showToast(`${t.bossMeta.name}: "${t.bossMeta.phase2Line}"`,"#e63946"),onBossDefeat:t=>this._onBossDefeat(t),onPlayerDeath:()=>this._onPlayerDeath(),onFloatingText:(t,n)=>this.ui.spawnFloatingText(t,n),onAchievement:t=>this._unlockAchievement(t)}),this.ui=new ba({getState:()=>({save:this.save,settings:this.settings,saveManager:this.saveManager}),onNewGame:()=>this.startNewGame(),onContinue:()=>this.continueGame(),onTravelRegion:t=>this.loadRegion(t,"hokora"),onStartBossPractice:t=>this.startBossPractice(t),onPlayCutscene:t=>this.playCutscene(t),onReplayVoice:()=>this.audio.replayLastVoice(),onStopVoice:()=>this.audio.stopVoice(),onUpgradeKatana:()=>this.upgradeKatana(),onSaveSlot:t=>this._saveToSlot(t),onLoadSlot:t=>this._loadFromSlot(t),onImportSaveJson:t=>this._importSaveJson(t),onSettingsChanged:()=>this.applySettings(),onRespawn:()=>this.respawnAtCheckpoint(),onReturnToMenu:()=>this.enterMainMenu()}),this.keysDown=new Set,this.justPressed=new Set,this.mouseRightDown=!1,this.chargeDownTime=0,this.lastFrameTime=performance.now(),this.elapsedTime=0,this.perf={fps:60,frameMs:16.6,drawCalls:0,triangles:0,frames:0,accumMs:0,dynamicScale:this.settings.renderScale},this._bindEvents(),this.enterMainMenu(),window.__KAGETSURO__=this,requestAnimationFrame(t=>this._loop(t))}_bindEvents(){window.addEventListener("resize",()=>this._onResize()),window.addEventListener("keydown",e=>{if(!(e.target&&(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT"))){if(this.keysDown.has(e.code)||this.justPressed.add(e.code),this.keysDown.add(e.code),this.mode==="cutscene"){e.code==="Space"||e.code==="Enter"?(e.preventDefault(),this.ui.advanceCutscene()):e.code==="KeyR"?this.audio.replayLastVoice():e.code==="Escape"&&this.ui.finishCutscene();return}if(e.code==="Escape"){this.ui.activeModal?this.ui.closeModal():this.mode==="playing"&&this.ui.openModal("pause");return}this.mode==="playing"&&(e.code===this.settings.keys.inventory?(e.preventDefault(),this.ui.activeModal==="inventory"?this.ui.closeModal():this.ui.openModal("inventory")):e.code===this.settings.keys.worldMap?this.ui.activeModal==="map"?this.ui.closeModal():this.ui.openModal("map"):e.code===this.settings.keys.journal&&(this.ui.activeModal==="journal"?this.ui.closeModal():this.ui.openModal("journal")))}}),window.addEventListener("keyup",e=>{this.keysDown.delete(e.code)}),this.canvas.addEventListener("mousedown",e=>{this.audio.init(),!(this.mode!=="playing"||this.ui.activeModal)&&(e.button===0?this.justPressed.add("MOUSE_LMB"):e.button===2?(this.mouseRightDown=!0,this.chargeDownTime=performance.now()):e.button===1&&(e.preventDefault(),this.combat.toggleLockOn()))}),window.addEventListener("mouseup",e=>{if(e.button===2&&this.mouseRightDown){this.mouseRightDown=!1;let t=performance.now()-this.chargeDownTime;this.mode==="playing"&&!this.ui.activeModal&&(t>380?this.justPressed.add("MOUSE_CHARGED"):this.justPressed.add("MOUSE_RMB"))}}),this.canvas.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("mousemove",e=>{this.mode!=="playing"||this.ui.activeModal||(document.pointerLockElement===this.canvas||this.mouseRightDown)&&this.cameraCtrl.addInput(e.movementX,e.movementY)}),this.canvas.addEventListener("dblclick",()=>{this.mode==="playing"&&!this.ui.activeModal&&this.canvas.requestPointerLock&&this.canvas.requestPointerLock()})}_onResize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=this.settings.dynamicResolution?this.perf.dynamicScale:this.settings.renderScale;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)*n),this.renderer.setSize(e,t,!1),this.composer.setSize(e,t)}applySettings(){this.settings.save(),this.renderer.shadowMap.enabled=this.settings.shadows,this.bloomPass.strength=this.settings.bloom?this.settings.bloomStrength:0,this.world.applyGraphicsSettings(this.settings),this.audio.applyVolumes(),this._onResize()}enterMainMenu(){this.mode="menu",this.practiceBossId=-1,this.world.loadRegion(0,this.settings),this.combat.clearEnemies();let e=this.world.getPlayerSpawn("start");this.playerRig.group.position.set(e.x,e.y,e.z),this.playerRig.group.rotation.y=Math.PI*.35,this.cameraCtrl.setCinematic({focusPos:new A(e.x,e.y+.2,e.z),distance:4.8,height:1.9,lookHeight:1.35,orbitSpeed:.14,angle:.9});let t=this.saveManager.listSlots();this.ui.showMainMenu(t.some(n=>n.occupied))}startNewGame(){this.audio.init(),this.save=Ds(),this.save.difficulty=this.settings.difficulty,this.practiceBossId=-1,this.combat.syncFromSave(this.save),this.ui.hideMainMenu(),this.loadRegion(0,"start"),this._unlockAchievement(0),this.playCutscene(0)}continueGame(){this.audio.init();let t=this.saveManager.listSlots().find(n=>n.occupied);t?this._loadFromSlot(t.slot):this.startNewGame()}startBossPractice(e){this.audio.init();let t=Hn[e];t&&(this.practiceBossId=e,this.save=Ds(),this.save.katanaLevel=Math.min(4,1+Math.floor(e/2)),this.save.maxHp=120+e*12,this.save.hp=this.save.maxHp,this.save.healsLeft=4,this.save.maxHeals=4,this.combat.syncFromSave(this.save),this.ui.hideMainMenu(),this.loadRegion(t.regionId,"boss"),this.ui.showToast(`BOSS PRACTICE: ${t.name}`,"#e63946"))}loadRegion(e,t="start"){this.currentRegion=Math.max(0,Math.min(8,e)),this.save.region=this.currentRegion,this.save.regionsVisited[this.currentRegion]=!0,this.world.loadRegion(this.currentRegion,this.settings);let n=this.world.getPlayerSpawn(t);this.combat.player.pos.set(n.x,n.y,n.z),this.combat.player.vel.set(0,0,0),this.combat.player.yaw=n.yaw??Math.PI*.5,this.cameraCtrl.setCinematic(null),this.cameraCtrl.snapToPlayer(this.combat.player.pos,this.combat.player.yaw);for(let r of this.world.getInteractables())r.type==="secret_wall"&&this.save.secretsBroken[r.data.secretId]&&this.world.breakSecretWall(r.data.secretId),r.type==="talisman"&&this.save.talismansUnlocked[r.data.talismanId]&&(r.collected=!0,r.mesh&&(r.mesh.visible=!1)),r.type==="relic"&&this.save.relics[r.data.relicId]&&(r.collected=!0,r.mesh&&(r.mesh.visible=!1));this.combat.spawnRegionEnemies(this.world.getEnemySpawns(),this.save.bossesDefeated,this.practiceBossId),this.mode="playing",this.ui.showRegionBanner(this.currentRegion);let s=this.currentRegion===7?"amb_veil":this.currentRegion===2?"amb_shrine":"amb_wind";this.audio.setAmbience(s),this.audio.setMusic(this.currentRegion===8?"mus_emotional":"mus_explore")}playCutscene(e,t=null){let n=ga[e];if(!n){t&&t();return}this.mode="cutscene",this.save.cutscenesSeen[e]=!0,this.audio.setMusic(n.emotionalMusic?"mus_emotional":"mus_explore"),this.cameraCtrl.setCinematic({focusPos:this.combat.player.pos.clone(),distance:4.5,height:1.85,lookHeight:1.4,orbitSpeed:.12,angle:this.cameraCtrl.yaw+.6});let s=this.audio.getAvailableVoiceClips().includes(n.voiceClip);s&&this.audio.playVoice(n.voiceClip),this.ui.startCutscene(n,s,()=>{this.cameraCtrl.setCinematic(null),this.mode="playing",t&&t()})}_onBossStart(e){let t=e.bossMeta;t&&this.ui.showToast(`${t.name}: "${t.introLine}"`,"#e4ba63")}_onBossDefeat(e){let t=e.bossId,n=e.bossMeta;if(this.save.bossesDefeated[t]=!0,this._unlockAchievement(Math.min(11,2+t)),this.ui.showToast(`SOLAR SEAL CLEARED \u2014 ${n.name} DEFEATED!`,"#7ef5b8"),this.audio.setMusic("mus_explore"),this.practiceBossId>=0){setTimeout(()=>this.enterMainMenu(),2600);return}t===5?(this.save.storyComplete=!0,this.save.endingChosen=this.save.relics[5]?3:1,this._unlockAchievement(9),setTimeout(()=>{this.playCutscene(11,()=>{let s=eh[this.save.endingChosen-1]||eh[0];this.ui.showToast(`CAMPAIGN COMPLETE \u2014 ENDING: ${s.title}`,"#ffd166"),this._saveToSlot(1)})},1500)):this._saveToSlot(1)}_onPlayerDeath(){this.mode="dead",this.save.deaths++,this.ui.showDeathScreen(!0)}respawnAtCheckpoint(){this.ui.showDeathScreen(!1),this.combat.player.hp=this.combat.player.maxHp,this.combat.player.healsLeft=this.combat.player.maxHeals,this.combat.player.spirit=Math.max(40,this.combat.player.spirit),this.combat.player.dead=!1,this.loadRegion(this.save.checkpointRegion??this.currentRegion,"hokora")}upgradeKatana(){let e=this.save.katanaLevel*120;this.save.katanaLevel>=4||this.combat.player.koku<e||(this.combat.player.koku-=e,this.combat.player.katanaLevel++,this.combat.syncToSave(this.save),this.audio.playSfx("parry"),this.ui.showToast(`Hoshikiri tempered to Level ${this.save.katanaLevel}!`,"#ffd166"))}_unlockAchievement(e){this.save.achievements[e]||(this.save.achievements[e]=!0)}_saveToSlot(e){this.combat.syncToSave(this.save);let t=this.saveManager.saveSlot(e,this.save);t.ok?this.ui.showToast(`Progress saved to Slot ${e} (FNV-1a verified)`,"#7ef5b8"):this.ui.showToast(`Save failed: ${t.error}`,"#e63946")}_loadFromSlot(e){let t=this.saveManager.loadSlot(e);if(!t.ok){this.ui.showToast(t.error||"Could not load slot","#e63946");return}this.save=t.data,this.practiceBossId=-1,this.combat.syncFromSave(this.save),this.ui.hideMainMenu(),this.loadRegion(this.save.region,"hokora"),this.ui.showToast(`Loaded Slot ${e}${t.recoveredFromBackup?" (Recovered from .bak)":""}`,"#7ef5b8")}_importSaveJson(e){let t=ua(e);return t.ok?(this.save=t.data,this.saveManager.saveSlot(1,this.save),this.combat.syncFromSave(this.save),this.ui.hideMainMenu(),this.loadRegion(this.save.region,"hokora"),this.ui.showToast(`Imported Schema v${t.migratedFrom} save successfully!`,"#7ef5b8"),!0):(this.ui.showToast(`Import rejected: ${t.error}`,"#e63946"),!1)}_handleInteract(e){if(this.audio.playSfx("interact"),e.type==="hokora")this.combat.player.hp=this.combat.player.maxHp,this.combat.player.healsLeft=this.combat.player.maxHeals,this.combat.player.spirit=this.combat.player.maxSpirit,this.save.checkpointRegion=this.currentRegion,this._saveToSlot(1),this.ui.showToast("Rested at Hokora Shrine \u2014 Vitality & Heals Restored","#7ef5b8");else if(e.type==="portal_next"&&this.currentRegion<8)this.loadRegion(this.currentRegion+1,"west");else if(e.type==="portal_prev"&&this.currentRegion>0)this.loadRegion(this.currentRegion-1,"east");else if(e.type==="stele"){let t=e.data.loreId;this.save.loreUnlocked[t]=!0;let n=Ns[t];n&&this.ui.showToast(`LORE UNLOCKED: ${n.title} \u2014 ${n.body}`,"#89d6fb")}else if(e.type==="talisman"&&!e.collected){e.collected=!0,e.mesh&&(e.mesh.visible=!1);let t=e.data.talismanId;this.save.talismansUnlocked[t]=!0,this.ui.showToast(`TALISMAN OBTAINED: ${ma[t].name}`,"#ffd166")}else if(e.type==="relic"&&!e.collected){e.collected=!0,e.mesh&&(e.mesh.visible=!1);let t=e.data.relicId;this.save.relics[t]=!0;let n=Us[t];this.ui.showToast(`RELIC RECOVERED: ${n.name}`,"#ffd166")}else if(e.type==="forge")this.ui.openModal("inventory");else if(e.type==="npc"){let t=e.data.npcId,n=jc[t];if(n){let s=e.data.questId??t,r=this.save.questStage[s]||0;if(r===0)this.save.questStage[s]=1,this.ui.showToast(`${n.name}: "${n.questLines.start}" [Quest Started: ${ss[s]?.title||""}]`,"#e4ba63");else if(r===1&&(this.save.bossesDefeated[Math.min(5,s)]||this.save.relics[Math.min(5,s)]))this.save.questStage[s]=2,this.combat.player.koku+=ss[s]?.kokuReward||150,this._unlockAchievement(8),this.ui.showToast(`${n.name}: "${n.questLines.complete}"`,"#7ef5b8");else{let a=n.greetings[Math.floor(Math.random()*n.greetings.length)];this.ui.showToast(`${n.name}: "${a}"`,"#e4ba63")}}}}_readInput(){let e=this.settings.keys,t=(this.keysDown.has(e.moveForward)?1:0)-(this.keysDown.has(e.moveBack)?1:0),n=(this.keysDown.has(e.moveRight)?1:0)-(this.keysDown.has(e.moveLeft)?1:0),s=this.keysDown.has(e.sprint),a=(navigator.getGamepads?navigator.getGamepads():[])[0];a&&(Math.abs(a.axes[0])>.18&&(n=a.axes[0]),Math.abs(a.axes[1])>.18&&(t=-a.axes[1]),(Math.abs(a.axes[2])>.18||Math.abs(a.axes[3])>.18)&&this.cameraCtrl.addInput(a.axes[2]*14,a.axes[3]*10),a.buttons[10]?.pressed&&(s=!0));let o={moveX:n,moveZ:t,sprint:s,jumpPressed:this.justPressed.has(e.jump),lightPressed:this.justPressed.has(e.lightAttack)||this.justPressed.has("MOUSE_LMB"),heavyPressed:this.justPressed.has(e.heavyAttack)||this.justPressed.has("MOUSE_RMB"),chargedReleased:this.justPressed.has("MOUSE_CHARGED"),deflectPressed:this.justPressed.has(e.deflect),dodgePressed:this.justPressed.has(e.dodge),spiritPressed:this.justPressed.has(e.spirit),healPressed:this.justPressed.has(e.heal),interactPressed:this.justPressed.has(e.interact),lockPressed:this.justPressed.has(e.lockOn)};return this.justPressed.clear(),o}_loop(e){requestAnimationFrame(s=>this._loop(s));let t=e-this.lastFrameTime;if(this.settings.fpsLimit>0&&t<1e3/this.settings.fpsLimit-1.5)return;this.lastFrameTime=e;let n=Math.min(t/1e3,.05);if(this.elapsedTime+=n,this.perf.frames++,this.perf.accumMs+=t,this.perf.accumMs>=500&&(this.perf.fps=Math.round(this.perf.frames*1e3/this.perf.accumMs),this.perf.frameMs=this.perf.accumMs/this.perf.frames,this.perf.drawCalls=this.renderer.info.render.calls,this.perf.triangles=this.renderer.info.render.triangles,this.perf.frames=0,this.perf.accumMs=0,this.settings.dynamicResolution&&(this.perf.fps<28&&this.perf.dynamicScale>.55?(this.perf.dynamicScale=Math.max(.55,this.perf.dynamicScale-.05),this._onResize()):this.perf.fps>45&&this.perf.dynamicScale<this.settings.renderScale&&(this.perf.dynamicScale=Math.min(this.settings.renderScale,this.perf.dynamicScale+.05),this._onResize()))),this.world.update(n,this.elapsedTime,this.combat.player.pos),this.mode==="menu")this.playerRig.updateAnimation("idle",n,this.elapsedTime,0),this.cameraCtrl.update(n,this.playerRig.group.position,this.world,this.elapsedTime);else if(this.mode==="cutscene")this.playerRig.updateAnimation("idle",n,this.elapsedTime,0),this.cameraCtrl.update(n,this.combat.player.pos,this.world,this.elapsedTime);else if(this.mode==="playing"&&!this.ui.activeModal){this.save.playtimeSec+=n;let s=this._readInput();s.lockPressed&&this.combat.toggleLockOn(),this.combat.update(n,this.elapsedTime,s,this.playerRig,this.save),this.cameraCtrl.update(n,this.combat.player.pos,this.world,this.elapsedTime);let r=new A;this.camera.getWorldDirection(r),this.audio.updateListener(this.camera.position,r,this.camera.up);let a=null,o=3.6;for(let h of this.world.getInteractables()){if(h.collected||h.type==="secret_wall")continue;let l=Math.hypot(h.x-this.combat.player.pos.x,h.z-this.combat.player.pos.z);l<(h.radius||o)&&(o=l,a=h)}if(a&&s.interactPressed&&this._handleInteract(a),this.cameraCtrl.lockTarget&&this.cameraCtrl.lockTarget.alive){let h=this.cameraCtrl.lockTarget.pos.clone();h.y+=this.cameraCtrl.lockTarget.isBoss?1.8:1.2,h.project(this.camera),h.z<1?this.ui.updateLockReticle({x:(h.x*.5+.5)*window.innerWidth,y:(-h.y*.5+.5)*window.innerHeight}):this.ui.updateLockReticle(null)}else this.ui.updateLockReticle(null);this.ui.updateHud(this.combat.player,this.save,this.combat.activeBoss,a,this.perf,this.settings)}this.settings.bloom&&this.settings.bloomStrength>.01?this.composer.render():this.renderer.render(this.scene,this.camera)}};new hh;
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
