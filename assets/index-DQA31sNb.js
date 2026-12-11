(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _u="170",H1=0,Bd=1,V1=2,F0=1,W1=2,Pi=3,as=0,pn=1,On=2,rs=0,yr=1,Vn=2,kd=3,Od=4,X1=5,Es=100,q1=101,Y1=102,j1=103,K1=104,$1=200,Z1=201,J1=202,Q1=203,eh=204,nh=205,t_=206,e_=207,n_=208,i_=209,s_=210,r_=211,o_=212,a_=213,l_=214,ih=0,sh=1,rh=2,Ar=3,oh=4,ah=5,lh=6,ch=7,N0=0,c_=1,h_=2,Ni=0,u_=1,d_=2,f_=3,p_=4,m_=5,g_=6,__=7,B0=300,Cr=301,Pr=302,hh=303,uh=304,hl=306,dh=1e3,Ii=1001,fh=1002,bn=1003,v_=1004,ia=1005,fn=1006,Ol=1007,Di=1008,fi=1009,k0=1010,O0=1011,Fo=1012,vu=1013,Ns=1014,ci=1015,qr=1016,xu=1017,yu=1018,Rr=1020,z0=35902,G0=1021,H0=1022,zn=1023,V0=1024,W0=1025,Sr=1026,Lr=1027,X0=1028,Su=1029,q0=1030,Mu=1031,Eu=1033,za=33776,Ga=33777,Ha=33778,Va=33779,ph=35840,mh=35841,gh=35842,_h=35843,vh=36196,xh=37492,yh=37496,Sh=37808,Mh=37809,Eh=37810,bh=37811,wh=37812,Th=37813,Ah=37814,Ch=37815,Ph=37816,Rh=37817,Lh=37818,Ih=37819,Dh=37820,Uh=37821,Wa=36492,Fh=36494,Nh=36495,Y0=36283,Bh=36284,kh=36285,Oh=36286,x_=3200,y_=3201,S_=0,M_=1,is="",an="srgb",Yr="srgb-linear",ul="linear",re="srgb",Ys=7680,zd=519,E_=512,b_=513,w_=514,j0=515,T_=516,A_=517,C_=518,P_=519,Gd=35044,Xa=35048,Gn="300 es",Ui=2e3,$a=2001;class jr{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hd=1234567;const Ao=Math.PI/180,No=180/Math.PI;function Kr(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[e&255]+Ke[e>>8&255]+Ke[e>>16&255]+Ke[e>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function bu(e,t){return(e%t+t)%t}function R_(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function L_(e,t,n){return e!==t?(n-e)/(t-e):0}function Co(e,t,n){return(1-n)*e+n*t}function I_(e,t,n,i){return Co(e,t,1-Math.exp(-n*i))}function D_(e,t=1){return t-Math.abs(bu(e,t*2)-t)}function U_(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function F_(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function N_(e,t){return e+Math.floor(Math.random()*(t-e+1))}function B_(e,t){return e+Math.random()*(t-e)}function k_(e){return e*(.5-Math.random())}function O_(e){e!==void 0&&(Hd=e);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function z_(e){return e*Ao}function G_(e){return e*No}function H_(e){return(e&e-1)===0&&e!==0}function V_(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function W_(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function X_(e,t,n,i,s){const r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*m,l*f,a*c);break;case"YXY":e.set(l*f,a*h,l*m,a*c);break;case"ZYZ":e.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function sn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Cs={DEG2RAD:Ao,RAD2DEG:No,generateUUID:Kr,clamp:ln,euclideanModulo:bu,mapLinear:R_,inverseLerp:L_,lerp:Co,damp:I_,pingpong:D_,smoothstep:U_,smootherstep:F_,randInt:N_,randFloat:B_,randFloatSpread:k_,seededRandom:O_,degToRad:z_,radToDeg:G_,isPowerOfTwo:H_,ceilPowerOfTwo:V_,floorPowerOfTwo:W_,setQuaternionFromProperEuler:X_,normalize:sn,denormalize:mr};class Gt{constructor(t=0,n=0){Gt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,n,i,s,r,o,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c)}set(t,n,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],w=s[1],x=s[4],v=s[7],C=s[2],S=s[5],E=s[8];return r[0]=o*_+a*w+l*C,r[3]=o*g+a*x+l*S,r[6]=o*p+a*v+l*E,r[1]=c*_+h*w+u*C,r[4]=c*g+h*x+u*S,r[7]=c*p+h*v+u*E,r[2]=d*_+f*w+m*C,r[5]=d*g+f*x+m*S,r[8]=d*p+f*v+m*E,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=n*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*n-s*l)*_,t[5]=(s*r-a*n)*_,t[6]=f*_,t[7]=(i*l-c*n)*_,t[8]=(o*n-i*r)*_,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(zl.makeScale(t,n)),this}rotate(t){return this.premultiply(zl.makeRotation(-t)),this}translate(t,n){return this.premultiply(zl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zl=new kt;function K0(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Za(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function q_(){const e=Za("canvas");return e.style.display="block",e}const Vd={};function So(e){e in Vd||(Vd[e]=!0,console.warn(e))}function Y_(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function j_(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function K_(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const $t={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===re&&(e.r=Bi(e.r),e.g=Bi(e.g),e.b=Bi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===re&&(e.r=Mr(e.r),e.g=Mr(e.g),e.b=Mr(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===is?ul:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function Bi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Mr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}const Wd=[.64,.33,.3,.6,.15,.06],Xd=[.2126,.7152,.0722],qd=[.3127,.329],Yd=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$t.define({[Yr]:{primaries:Wd,whitePoint:qd,transfer:ul,toXYZ:Yd,fromXYZ:jd,luminanceCoefficients:Xd,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Wd,whitePoint:qd,transfer:re,toXYZ:Yd,fromXYZ:jd,luminanceCoefficients:Xd,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});let js;class $_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{js===void 0&&(js=Za("canvas")),js.width=t.width,js.height=t.height;const i=js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=js}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Za("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Bi(n[i]/255)*255):n[i]=Bi(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Z_=0;class $0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gl(s[o].image)):r.push(Gl(s[o]))}else r=Gl(s);i.url=r}return n||(t.images[this.uuid]=i),i}}function Gl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?$_.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let J_=0;class qe extends jr{constructor(t=qe.DEFAULT_IMAGE,n=qe.DEFAULT_MAPPING,i=Ii,s=Ii,r=fn,o=Di,a=zn,l=fi,c=qe.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Kr(),this.name="",this.source=new $0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dh:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case fh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dh:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case fh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=B0;qe.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,n=0,i=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(c+1)/2,v=(f+1)/2,C=(p+1)/2,S=(h+d)/4,E=(u+_)/4,A=(m+g)/4;return x>v&&x>C?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=E/i):v>C?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=A/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=E/r,s=A/r),this.set(i,s,r,n),this}let w=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Q_ extends jr{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new Le(0,0,t,n),this.scissorTest=!1,this.viewport=new Le(0,0,t,n);const s={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},t.texture.image);return this.texture.source=new $0(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends Q_{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Z0 extends qe{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class t2 extends qe{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vo{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u;return}if(a===1){t[n+0]=d,t[n+1]=f,t[n+2]=m,t[n+3]=_;return}if(u!==_||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*_,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),S=Math.atan2(C,p*w);g=Math.sin(g*S)/C,a=Math.sin(a*S)/C}const v=a*w;if(l=l*g+d*v,c=c*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[n]=a*m+h*u+l*f-c*d,t[n+1]=l*m+h*d+c*u-a*f,t[n+2]=c*m+h*f+a*d-l*u,t[n+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ln(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-n;return this._w=f*o+n*this._w,this._x=f*i+n*this._x,this._y=f*s+n*this._y,this._z=f*r+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,n=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Kd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Kd.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*n-r*s),u=2*(r*i-o*n);return this.x=n+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hl=new D,Kd=new Vo;class Wo{constructor(t=new D(1/0,1/0,1/0),n=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(jn.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(jn.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=jn.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(uo),ra.subVectors(this.max,uo),Ks.subVectors(t.a,uo),$s.subVectors(t.b,uo),Zs.subVectors(t.c,uo),Xi.subVectors($s,Ks),qi.subVectors(Zs,$s),fs.subVectors(Ks,Zs);let n=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-fs.z,fs.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,fs.z,0,-fs.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-fs.y,fs.x,0];return!Vl(n,Ks,$s,Zs,ra)||(n=[1,0,0,0,1,0,0,0,1],!Vl(n,Ks,$s,Zs,ra))?!1:(oa.crossVectors(Xi,qi),n=[oa.x,oa.y,oa.z],Vl(n,Ks,$s,Zs,ra))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Mi=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,sa=new Wo,Ks=new D,$s=new D,Zs=new D,Xi=new D,qi=new D,fs=new D,uo=new D,ra=new D,oa=new D,ps=new D;function Vl(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){ps.fromArray(e,r);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=n.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const e2=new Wo,fo=new D,Wl=new D;class dl{constructor(t=new D,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):e2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fo.subVectors(t,this.center);const n=fo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(fo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fo.copy(t.center).add(Wl)),this.expandByPoint(fo.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new D,Xl=new D,aa=new D,Yi=new D,ql=new D,la=new D,Yl=new D;class fl{constructor(t=new D,n=new D(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=Ei.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,n),Ei.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Xl.copy(t).add(n).multiplyScalar(.5),aa.copy(n).sub(t).normalize(),Yi.copy(this.origin).sub(Xl);const r=t.distanceTo(n)*.5,o=-this.direction.dot(aa),a=Yi.dot(this.direction),l=-Yi.dot(aa),c=Yi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xl).addScaledVector(aa,d),f}intersectSphere(t,n){Ei.subVectors(t.center,this.origin);const i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,n,i,s,r){ql.subVectors(n,t),la.subVectors(i,t),Yl.crossVectors(ql,la);let o=this.direction.dot(Yl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,t);const l=a*this.direction.dot(la.crossVectors(Yi,la));if(l<0)return null;const c=a*this.direction.dot(ql.cross(Yi));if(c<0||l+c>o)return null;const h=-a*Yi.dot(Yl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ee{constructor(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g){Ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ee().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+m*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=m+f*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d+_*a,n[4]=m*a-f,n[8]=o*c,n[1]=o*u,n[5]=o*h,n[9]=-a,n[2]=f*a-m,n[6]=_+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,_=c*u;n[0]=d-_*a,n[4]=-o*u,n[8]=m+f*a,n[1]=f+m*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;n[0]=l*h,n[4]=m*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-m,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;n[0]=l*h,n[4]=_-d*u,n[8]=m*u+f,n[1]=u,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=f*u+m,n[10]=d-_*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=o*h,n[9]=f*u-m,n[2]=m*u-f,n[6]=a*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n2,t,i2)}lookAt(t,n,i){const s=this.elements;return _n.subVectors(t,n),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ji.crossVectors(i,_n),ji.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ji.crossVectors(i,_n)),ji.normalize(),ca.crossVectors(_n,ji),s[0]=ji.x,s[4]=ca.x,s[8]=_n.x,s[1]=ji.y,s[5]=ca.y,s[9]=_n.y,s[2]=ji.z,s[6]=ca.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],w=i[3],x=i[7],v=i[11],C=i[15],S=s[0],E=s[4],A=s[8],M=s[12],y=s[1],P=s[5],L=s[9],I=s[13],k=s[2],q=s[6],V=s[10],j=s[14],H=s[3],nt=s[7],ot=s[11],rt=s[15];return r[0]=o*S+a*y+l*k+c*H,r[4]=o*E+a*P+l*q+c*nt,r[8]=o*A+a*L+l*V+c*ot,r[12]=o*M+a*I+l*j+c*rt,r[1]=h*S+u*y+d*k+f*H,r[5]=h*E+u*P+d*q+f*nt,r[9]=h*A+u*L+d*V+f*ot,r[13]=h*M+u*I+d*j+f*rt,r[2]=m*S+_*y+g*k+p*H,r[6]=m*E+_*P+g*q+p*nt,r[10]=m*A+_*L+g*V+p*ot,r[14]=m*M+_*I+g*j+p*rt,r[3]=w*S+x*y+v*k+C*H,r[7]=w*E+x*P+v*q+C*nt,r[11]=w*A+x*L+v*V+C*ot,r[15]=w*M+x*I+v*j+C*rt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+_*(+n*l*f-n*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+n*c*u-n*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-n*l*u+n*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],w=u*g*c-_*d*c+_*l*f-a*g*f-u*l*p+a*d*p,x=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,v=h*_*c-m*u*c+m*a*f-o*_*f-h*a*p+o*u*p,C=m*u*l-h*_*l-m*a*d+o*_*d+h*a*g-o*u*g,S=n*w+i*x+s*v+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/S;return t[0]=w*E,t[1]=(_*d*r-u*g*r-_*s*f+i*g*f+u*s*p-i*d*p)*E,t[2]=(a*g*r-_*l*r+_*s*c-i*g*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,t[4]=x*E,t[5]=(h*g*r-m*d*r+m*s*f-n*g*f-h*s*p+n*d*p)*E,t[6]=(m*l*r-o*g*r-m*s*c+n*g*c+o*s*p-n*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-n*d*c-o*s*f+n*l*f)*E,t[8]=v*E,t[9]=(m*u*r-h*_*r-m*i*f+n*_*f+h*i*p-n*u*p)*E,t[10]=(o*_*r-m*a*r+m*i*c-n*_*c-o*i*p+n*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+n*u*c+o*i*f-n*a*f)*E,t[12]=C*E,t[13]=(h*_*s-m*u*s+m*i*d-n*_*d-h*i*g+n*u*g)*E,t[14]=(m*a*s-o*_*s-m*i*l+n*_*l+o*i*g-n*a*g)*E,t[15]=(o*u*s-h*a*s+h*i*l-n*u*l-o*i*d+n*a*d)*E,this}scale(t){const n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,w=l*c,x=l*h,v=l*u,C=i.x,S=i.y,E=i.z;return s[0]=(1-(_+p))*C,s[1]=(f+v)*C,s[2]=(m-x)*C,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+p))*S,s[6]=(g+w)*S,s[7]=0,s[8]=(m+x)*E,s[9]=(g-w)*E,s[10]=(1-(d+_))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){const s=this.elements;let r=Js.set(s[0],s[1],s[2]).length();const o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const c=1/r,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,n.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=Ui){const l=this.elements,c=2*r/(n-t),h=2*r/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s);let f,m;if(a===Ui)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===$a)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=Ui){const l=this.elements,c=1/(n-t),h=1/(i-s),u=1/(o-r),d=(n+t)*c,f=(i+s)*h;let m,_;if(a===Ui)m=(o+r)*u,_=-2*u;else if(a===$a)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const Js=new D,Kn=new Ee,n2=new D(0,0,0),i2=new D(1,1,1),ji=new D,ca=new D,_n=new D,$d=new Ee,Zd=new Vo;class ki{constructor(t=0,n=0,i=0,s=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ln(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class wu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let s2=0;const Jd=new D,Qs=new Vo,bi=new Ee,ha=new D,po=new D,r2=new D,o2=new Vo,Qd=new D(1,0,0),tf=new D(0,1,0),ef=new D(0,0,1),nf={type:"added"},a2={type:"removed"},tr={type:"childadded",child:null},jl={type:"childremoved",child:null};class cn extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new D,n=new ki,i=new Vo,s=new D(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new kt}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Qs.setFromAxisAngle(t,n),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,n){return Qs.setFromAxisAngle(t,n),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tf,t)}rotateZ(t){return this.rotateOnAxis(ef,t)}translateOnAxis(t,n){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tf,t)}translateZ(t){return this.translateOnAxis(ef,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?ha.copy(t):ha.set(t,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(po,ha,this.up):bi.lookAt(ha,po,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(bi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nf),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(a2),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nf),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,t,r2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,o2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new D(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new D,wi=new D,Kl=new D,Ti=new D,er=new D,nr=new D,sf=new D,$l=new D,Zl=new D,Jl=new D,Ql=new Le,tc=new Le,ec=new Le;class Zn{constructor(t=new D,n=new D,i=new D){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),$n.subVectors(t,n),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){$n.subVectors(s,n),wi.subVectors(i,n),Kl.subVectors(t,n);const o=$n.dot($n),a=$n.dot(wi),l=$n.dot(Kl),c=wi.dot(wi),h=wi.dot(Kl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,n,i,s,r,o,a,l){return this.getBarycoord(t,n,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,n,i,s,r,o){return Ql.setScalar(0),tc.setScalar(0),ec.setScalar(0),Ql.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,i),ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ql,r.x),o.addScaledVector(tc,r.y),o.addScaledVector(ec,r.z),o}static isFrontFacing(t,n,i,s){return $n.subVectors(i,n),wi.subVectors(t,n),$n.cross(wi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Zn.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return Zn.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return Zn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,s=this.b,r=this.c;let o,a;er.subVectors(s,i),nr.subVectors(r,i),$l.subVectors(t,i);const l=er.dot($l),c=nr.dot($l);if(l<=0&&c<=0)return n.copy(i);Zl.subVectors(t,s);const h=er.dot(Zl),u=nr.dot(Zl);if(h>=0&&u<=h)return n.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(er,o);Jl.subVectors(t,r);const f=er.dot(Jl),m=nr.dot(Jl);if(m>=0&&f<=m)return n.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),n.copy(i).addScaledVector(nr,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return sf.subVectors(r,s),a=(u-h)/(u-h+(f-m)),n.copy(s).addScaledVector(sf,a);const p=1/(g+_+d);return o=_*p,a=d*p,n.copy(i).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},ua={h:0,s:0,l:0};function nc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Zt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,n),this}setRGB(t,n,i,s=$t.workingColorSpace){return this.r=t,this.g=n,this.b=i,$t.toWorkingColorSpace(this,s),this}setHSL(t,n,i,s=$t.workingColorSpace){if(t=bu(t,1),n=ln(n,0,1),i=ln(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=nc(o,r,t+1/3),this.g=nc(o,r,t),this.b=nc(o,r,t-1/3)}return $t.toWorkingColorSpace(this,s),this}setStyle(t,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=an){const i=J0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return $t.fromWorkingColorSpace($e.copy(this),t),Math.round(ln($e.r*255,0,255))*65536+Math.round(ln($e.g*255,0,255))*256+Math.round(ln($e.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=$t.workingColorSpace){$t.fromWorkingColorSpace($e.copy(this),n);const i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=$t.workingColorSpace){return $t.fromWorkingColorSpace($e.copy(this),n),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=an){$t.fromWorkingColorSpace($e.copy(this),t);const n=$e.r,i=$e.g,s=$e.b;return t!==an?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+n,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ki),t.getHSL(ua);const i=Co(Ki.h,ua.h,n),s=Co(Ki.s,ua.s,n),r=Co(Ki.l,ua.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $e=new Zt;Zt.NAMES=J0;let l2=0;class Xo extends jr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Kr(),this.name="",this.blending=yr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yr&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==eh&&(i.blendSrc=this.blendSrc),this.blendDst!==nh&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Po extends Xo{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=N0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new D,da=new Gt;class Ht{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Gd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)da.fromBufferAttribute(this,n),da.applyMatrix3(t),this.setXY(n,da.x,da.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ie.fromBufferAttribute(this,n),Ie.applyMatrix3(t),this.setXYZ(n,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ie.fromBufferAttribute(this,n),Ie.applyMatrix4(t),this.setXYZ(n,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ie.fromBufferAttribute(this,n),Ie.applyNormalMatrix(t),this.setXYZ(n,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ie.fromBufferAttribute(this,n),Ie.transformDirection(t),this.setXYZ(n,Ie.x,Ie.y,Ie.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mr(n,this.array)),n}setX(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mr(n,this.array)),n}setY(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mr(n,this.array)),n}setW(t,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=sn(n,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gd&&(t.usage=this.usage),t}}class Q0 extends Ht{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class tm extends Ht{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ge extends Ht{constructor(t,n,i){super(new Float32Array(t),n,i)}}let c2=0;const Un=new Ee,ic=new cn,ir=new D,vn=new Wo,mo=new Wo,He=new D;class Ae extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?tm:Q0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,n,i){return Un.makeTranslation(t,n,i),this.applyMatrix4(Un),this}scale(t,n,i){return Un.makeScale(t,n,i),this.applyMatrix4(Un),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=n.count;i<s;i++){const r=t[i];n.setXYZ(i,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(vn.min,mo.min),vn.expandByPoint(He),He.addVectors(vn.max,mo.max),vn.expandByPoint(He)):(vn.expandByPoint(mo.min),vn.expandByPoint(mo.max))}vn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),He.add(ir)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;const c=new D,h=new D,u=new D,d=new Gt,f=new Gt,m=new Gt,_=new D,g=new D;function p(A,M,y){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(P),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),a[A].add(_),a[M].add(_),a[y].add(_),l[A].add(g),l[M].add(g),l[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let A=0,M=w.length;A<M;++A){const y=w[A],P=y.start,L=y.count;for(let I=P,k=P+L;I<k;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new D,v=new D,C=new D,S=new D;function E(A){C.fromBufferAttribute(s,A),S.copy(C);const M=a[A];x.copy(M),x.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(S,M);const P=v.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,P)}for(let A=0,M=w.length;A<M;++A){const y=w[A],P=y.start,L=y.count;for(let I=P,k=P+L;I<k;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)He.fromBufferAttribute(t,n),He.normalize(),t.setXYZ(n,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Ht(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ae,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rf=new Ee,ms=new fl,fa=new dl,of=new D,pa=new D,ma=new D,ga=new D,sc=new D,_a=new D,af=new D,va=new D;class Xe extends cn{constructor(t=new Ae,n=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(sc.fromBufferAttribute(u,t),o?_a.addScaledVector(sc,h):_a.addScaledVector(sc.sub(n),h))}n.add(_a)}return n}raycast(t,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(fa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(fa,of)===null||ms.origin.distanceToSquared(of)>(t.far-t.near)**2))&&(rf.copy(r).invert(),ms.copy(t.ray).applyMatrix4(rf),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ms)))}_computeIntersections(t,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,C=x;v<C;v+=3){const S=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);s=xa(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);s=xa(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],w=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=w,C=x;v<C;v+=3){const S=v,E=v+1,A=v+2;s=xa(this,p,t,i,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const w=g,x=g+1,v=g+2;s=xa(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function h2(e,t,n,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===as,a),l===null)return null;va.copy(a),va.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(va);return c<n.near||c>n.far?null:{distance:c,point:va.clone(),object:e}}function xa(e,t,n,i,s,r,o,a,l,c){e.getVertexPosition(a,pa),e.getVertexPosition(l,ma),e.getVertexPosition(c,ga);const h=h2(e,t,n,i,pa,ma,ga,af);if(h){const u=new D;Zn.getBarycoord(af,pa,ma,ga,u),s&&(h.uv=Zn.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=Zn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};Zn.getNormal(pa,ma,ga,d.normal),h.face=d,h.barycoord=u}return h}class qo extends Ae{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,n,t,o,r,0),m("z","y","x",1,-1,i,n,-t,o,r,1),m("x","z","y",1,1,t,i,n,s,o,2),m("x","z","y",1,-1,t,i,-n,s,o,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function m(_,g,p,w,x,v,C,S,E,A,M){const y=v/E,P=C/A,L=v/2,I=C/2,k=S/2,q=E+1,V=A+1;let j=0,H=0;const nt=new D;for(let ot=0;ot<V;ot++){const rt=ot*P-I;for(let Tt=0;Tt<q;Tt++){const Ut=Tt*y-L;nt[_]=Ut*w,nt[g]=rt*x,nt[p]=k,c.push(nt.x,nt.y,nt.z),nt[_]=0,nt[g]=0,nt[p]=S>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Tt/E),u.push(1-ot/A),j+=1}}for(let ot=0;ot<A;ot++)for(let rt=0;rt<E;rt++){const Tt=d+rt+q*ot,Ut=d+rt+q*(ot+1),W=d+(rt+1)+q*(ot+1),Z=d+(rt+1)+q*ot;l.push(Tt,Ut,Z),l.push(Ut,W,Z),H+=6}a.addGroup(f,H,M),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ir(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function rn(e){const t={};for(let n=0;n<e.length;n++){const i=Ir(e[n]);for(const s in i)t[s]=i[s]}return t}function u2(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function em(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const d2={clone:Ir,merge:rn};var f2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _e extends Xo{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f2,this.fragmentShader=p2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=u2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class nm extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ui}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new D,lf=new Gt,cf=new Gt;class En extends nm{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,n){return this.getViewBounds(t,lf,cf),n.subVectors(cf,lf)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const sr=-90,rr=1;class m2 extends cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new En(sr,rr,t,n);s.layers=this.layers,this.add(s);const r=new En(sr,rr,t,n);r.layers=this.layers,this.add(r);const o=new En(sr,rr,t,n);o.layers=this.layers,this.add(o);const a=new En(sr,rr,t,n);a.layers=this.layers,this.add(a);const l=new En(sr,rr,t,n);l.layers=this.layers,this.add(l);const c=new En(sr,rr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,l),t.setRenderTarget(i,4,s),t.render(n,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class im extends qe{constructor(t,n,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:Cr,super(t,n,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class g2 extends ls{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new im(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:fn}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qo(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:rs});r.uniforms.tEquirect.value=n;const o=new Xe(s,r),a=n.minFilter;return n.minFilter===Di&&(n.minFilter=fn),new m2(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}}const rc=new D,_2=new D,v2=new kt;class es{constructor(t=new D(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const s=rc.subVectors(i,n).cross(_2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(rc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||v2.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new dl,ya=new D;class sm{constructor(t=new es,n=new es,i=new es,s=new es,r=new es,o=new es){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ui){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],w=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-f,v-p).normalize(),i[1].setComponents(l+r,d+c,g+f,v+p).normalize(),i[2].setComponents(l+o,d+h,g+m,v+w).normalize(),i[3].setComponents(l-o,d-h,g-m,v-w).normalize(),i[4].setComponents(l-a,d-u,g-_,v-x).normalize(),n===Ui)i[5].setComponents(l+a,d+u,g+_,v+x).normalize();else if(n===$a)i[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function rm(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function x2(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=e.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=e.SHORT;else if(c instanceof Uint32Array)f=e.UNSIGNED_INT;else if(c instanceof Int32Array)f=e.INT;else if(c instanceof Int8Array)f=e.BYTE;else if(c instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(e.bindBuffer(c,a),u.length===0)e.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Bs extends Ae{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};const r=t/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=n/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const w=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;m.push(v,-w,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),C=w+1+c*(p+1),S=w+1+c*p;f.push(x,v,S),f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new ge(m,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.width,t.height,t.widthSegments,t.heightSegments)}}var y2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S2=`#ifdef USE_ALPHAHASH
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
#endif`,M2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T2=`#ifdef USE_AOMAP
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
#endif`,A2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C2=`#ifdef USE_BATCHING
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
#endif`,P2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D2=`#ifdef USE_IRIDESCENCE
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
#endif`,U2=`#ifdef USE_BUMPMAP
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
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V2=`#define PI 3.141592653589793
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
} // validated`,W2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X2=`vec3 transformedNormal = objectNormal;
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
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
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
}`,lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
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
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_v=`PhysicalMaterial material;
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
#endif`,vv=`struct PhysicalMaterial {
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
}`,xv=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s3=`float getShadowMask() {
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
}`,r3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,a3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l3=`#ifdef USE_SKINNING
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
#endif`,c3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,p3=`#ifdef USE_TRANSMISSION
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y3=`uniform sampler2D t2D;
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
}`,S3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`#include <common>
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
}`,T3=`#if DEPTH_PACKING == 3200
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
}`,A3=`#define DISTANCE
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
}`,C3=`#define DISTANCE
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
}`,P3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`uniform float scale;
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
}`,I3=`uniform vec3 diffuse;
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
}`,D3=`#include <common>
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
}`,U3=`uniform vec3 diffuse;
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
}`,F3=`#define LAMBERT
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
}`,N3=`#define LAMBERT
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
}`,B3=`#define MATCAP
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
}`,k3=`#define MATCAP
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
}`,O3=`#define NORMAL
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
}`,z3=`#define NORMAL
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
}`,G3=`#define PHONG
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
}`,H3=`#define PHONG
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
}`,V3=`#define STANDARD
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
}`,W3=`#define STANDARD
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
}`,X3=`#define TOON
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
}`,q3=`#define TOON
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
}`,Y3=`uniform float size;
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
}`,j3=`uniform vec3 diffuse;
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
}`,K3=`#include <common>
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
}`,$3=`uniform vec3 color;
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
}`,Z3=`uniform float rotation;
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
}`,J3=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:y2,alphahash_pars_fragment:S2,alphamap_fragment:M2,alphamap_pars_fragment:E2,alphatest_fragment:b2,alphatest_pars_fragment:w2,aomap_fragment:T2,aomap_pars_fragment:A2,batching_pars_vertex:C2,batching_vertex:P2,begin_vertex:R2,beginnormal_vertex:L2,bsdfs:I2,iridescence_fragment:D2,bumpmap_pars_fragment:U2,clipping_planes_fragment:F2,clipping_planes_pars_fragment:N2,clipping_planes_pars_vertex:B2,clipping_planes_vertex:k2,color_fragment:O2,color_pars_fragment:z2,color_pars_vertex:G2,color_vertex:H2,common:V2,cube_uv_reflection_fragment:W2,defaultnormal_vertex:X2,displacementmap_pars_vertex:q2,displacementmap_vertex:Y2,emissivemap_fragment:j2,emissivemap_pars_fragment:K2,colorspace_fragment:$2,colorspace_pars_fragment:Z2,envmap_fragment:J2,envmap_common_pars_fragment:Q2,envmap_pars_fragment:tv,envmap_pars_vertex:ev,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:lv,lights_lambert_fragment:cv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:_v,lights_physical_pars_fragment:vv,lights_fragment_begin:xv,lights_fragment_maps:yv,lights_fragment_end:Sv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:wv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Cv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Iv,morphcolor_vertex:Dv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Fv,morphtarget_vertex:Nv,normal_fragment_begin:Bv,normal_fragment_maps:kv,normal_pars_fragment:Ov,normal_pars_vertex:zv,normal_vertex:Gv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Vv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:qv,opaque_fragment:Yv,packing:jv,premultiplied_alpha_fragment:Kv,project_vertex:$v,dithering_fragment:Zv,dithering_pars_fragment:Jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:t3,shadowmap_pars_fragment:e3,shadowmap_pars_vertex:n3,shadowmap_vertex:i3,shadowmask_pars_fragment:s3,skinbase_vertex:r3,skinning_pars_vertex:o3,skinning_vertex:a3,skinnormal_vertex:l3,specularmap_fragment:c3,specularmap_pars_fragment:h3,tonemapping_fragment:u3,tonemapping_pars_fragment:d3,transmission_fragment:f3,transmission_pars_fragment:p3,uv_pars_fragment:m3,uv_pars_vertex:g3,uv_vertex:_3,worldpos_vertex:v3,background_vert:x3,background_frag:y3,backgroundCube_vert:S3,backgroundCube_frag:M3,cube_vert:E3,cube_frag:b3,depth_vert:w3,depth_frag:T3,distanceRGBA_vert:A3,distanceRGBA_frag:C3,equirect_vert:P3,equirect_frag:R3,linedashed_vert:L3,linedashed_frag:I3,meshbasic_vert:D3,meshbasic_frag:U3,meshlambert_vert:F3,meshlambert_frag:N3,meshmatcap_vert:B3,meshmatcap_frag:k3,meshnormal_vert:O3,meshnormal_frag:z3,meshphong_vert:G3,meshphong_frag:H3,meshphysical_vert:V3,meshphysical_frag:W3,meshtoon_vert:X3,meshtoon_frag:q3,points_vert:Y3,points_frag:j3,shadow_vert:K3,shadow_frag:$3,sprite_vert:Z3,sprite_frag:J3},st={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},li={basic:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:rn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:rn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:rn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Zt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:rn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:rn([st.points,st.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:rn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:rn([st.common,st.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:rn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:rn([st.sprite,st.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:rn([st.common,st.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:rn([st.lights,st.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};li.physical={uniforms:rn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Sa={r:0,b:0,g:0},_s=new ki,Q3=new Ee;function tx(e,t,n,i,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?n:t).get(x)),x}function _(w){let x=!1;const v=m(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);const C=e.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(w,x){const v=m(x);v&&(v.isCubeTexture||v.mapping===hl)?(h===void 0&&(h=new Xe(new qo(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ir(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(x.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Q3.makeRotationFromEuler(_s)),h.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,(u!==v||d!==v.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Xe(new Bs(2,2),new _e({name:"BackgroundMaterial",uniforms:Ir(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$t.getTransfer(v.colorSpace)!==re,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(Sa,em(e)),i.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:_,addToRenderList:g}}function ex(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(y,P,L,I,k){let q=!1;const V=u(I,L,P);r!==V&&(r=V,c(r.object)),q=f(y,I,L,k),q&&m(y,I,L,k),k!==null&&t.update(k,e.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(y,P,L,I),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return e.createVertexArray()}function c(y){return e.bindVertexArray(y)}function h(y){return e.deleteVertexArray(y)}function u(y,P,L){const I=L.wireframe===!0;let k=i[y.id];k===void 0&&(k={},i[y.id]=k);let q=k[P.id];q===void 0&&(q={},k[P.id]=q);let V=q[I];return V===void 0&&(V=d(l()),q[I]=V),V}function d(y){const P=[],L=[],I=[];for(let k=0;k<n;k++)P[k]=0,L[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,P,L,I){const k=r.attributes,q=P.attributes;let V=0;const j=L.getAttributes();for(const H in j)if(j[H].location>=0){const ot=k[H];let rt=q[H];if(rt===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),ot===void 0||ot.attribute!==rt||rt&&ot.data!==rt.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function m(y,P,L,I){const k={},q=P.attributes;let V=0;const j=L.getAttributes();for(const H in j)if(j[H].location>=0){let ot=q[H];ot===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const rt={};rt.attribute=ot,ot&&ot.data&&(rt.data=ot.data),k[H]=rt,V++}r.attributes=k,r.attributesNum=V,r.index=I}function _(){const y=r.newAttributes;for(let P=0,L=y.length;P<L;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const L=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;L[y]=1,I[y]===0&&(e.enableVertexAttribArray(y),I[y]=1),k[y]!==P&&(e.vertexAttribDivisor(y,P),k[y]=P)}function w(){const y=r.newAttributes,P=r.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==y[L]&&(e.disableVertexAttribArray(L),P[L]=0)}function x(y,P,L,I,k,q,V){V===!0?e.vertexAttribIPointer(y,P,L,k,q):e.vertexAttribPointer(y,P,L,I,k,q)}function v(y,P,L,I){_();const k=I.attributes,q=L.getAttributes(),V=P.defaultAttributeValues;for(const j in q){const H=q[j];if(H.location>=0){let nt=k[j];if(nt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const ot=nt.normalized,rt=nt.itemSize,Tt=t.get(nt);if(Tt===void 0)continue;const Ut=Tt.buffer,W=Tt.type,Z=Tt.bytesPerElement,it=W===e.INT||W===e.UNSIGNED_INT||nt.gpuType===vu;if(nt.isInterleavedBufferAttribute){const J=nt.data,dt=J.stride,Pt=nt.offset;if(J.isInstancedInterleavedBuffer){for(let Ft=0;Ft<H.locationSize;Ft++)p(H.location+Ft,J.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)g(H.location+Ft);e.bindBuffer(e.ARRAY_BUFFER,Ut);for(let Ft=0;Ft<H.locationSize;Ft++)x(H.location+Ft,rt/H.locationSize,W,ot,dt*Z,(Pt+rt/H.locationSize*Ft)*Z,it)}else{if(nt.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,nt.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let J=0;J<H.locationSize;J++)g(H.location+J);e.bindBuffer(e.ARRAY_BUFFER,Ut);for(let J=0;J<H.locationSize;J++)x(H.location+J,rt/H.locationSize,W,ot,rt*Z,rt/H.locationSize*J*Z,it)}}else if(V!==void 0){const ot=V[j];if(ot!==void 0)switch(ot.length){case 2:e.vertexAttrib2fv(H.location,ot);break;case 3:e.vertexAttrib3fv(H.location,ot);break;case 4:e.vertexAttrib4fv(H.location,ot);break;default:e.vertexAttrib1fv(H.location,ot)}}}}w()}function C(){A();for(const y in i){const P=i[y];for(const L in P){const I=P[L];for(const k in I)h(I[k].object),delete I[k];delete P[L]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;const P=i[y.id];for(const L in P){const I=P[L];for(const k in I)h(I[k].object),delete I[k];delete P[L]}delete i[y.id]}function E(y){for(const P in i){const L=i[P];if(L[y.id]===void 0)continue;const I=L[y.id];for(const k in I)h(I[k].object),delete I[k];delete L[y.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function nx(e,t,n){let i;function s(c){i=c}function r(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,u){u!==0&&(e.drawArraysInstanced(i,c,h,u),n.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];n.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];n.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ix(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==zn&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fi&&i.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ci&&!A)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:C,maxSamples:S}}function sx(e){const t=this;let n=null,i=0,s=!1,r=!1;const o=new es,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=e.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const w=r?0:i,x=w*4;let v=p.clippingState||null;l.value=v,v=h(m,d,x,f);for(let C=0;C!==x;++C)v[C]=n[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function rx(e){let t=new WeakMap;function n(o,a){return a===hh?o.mapping=Cr:a===uh&&(o.mapping=Pr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===hh||a===uh)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new g2(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",s),n(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class om extends nm{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vr=4,hf=[.125,.215,.35,.446,.526,.582],bs=20,oc=new om,uf=new Zt;let ac=null,lc=0,cc=0,hc=!1;const Ss=(1+Math.sqrt(5))/2,or=1/Ss,df=[new D(-Ss,or,0),new D(Ss,or,0),new D(-or,0,Ss),new D(or,0,Ss),new D(0,Ss,-or),new D(0,Ss,or),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class ff{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100){ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ac,lc,cc),this._renderer.xr.enabled=hc,t.scissorTest=!1,Ma(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Cr||t.mapping===Pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:qr,format:zn,colorSpace:Yr,depthBuffer:!1},s=pf(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,n,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(r)),this._blurMaterial=ax(r,t,n)}return s}_compileMaterial(t){const n=new Xe(this._lodPlanes[0],t);this._renderer.compile(n,oc)}_sceneToCubeUV(t,n,i,s){const a=new En(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(uf),h.toneMapping=Ni,h.autoClear=!1;const f=new Po({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new Xe(new qo,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(uf),_=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ma(s,w*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,n){const i=this._renderer,s=t.mapping===Cr||t.mapping===Pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ma(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,oc)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=df[(s-r-1)%df.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):bs;g>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${bs}`);const p=[];let w=0;for(let E=0;E<bs;++E){const A=E/_,M=Math.exp(-A*A/2);p.push(M),E===0?w+=M:E<g&&(w+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;const v=this._sizeLods[s],C=3*v*(s>x-vr?s-x+vr:0),S=4*(this._cubeSize-v);Ma(n,C,S,3*v,2*v),l.setRenderTarget(n),l.render(u,oc)}}function ox(e){const t=[],n=[],i=[];let s=e;const r=e-vr+1+hf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);n.push(a);let l=1/a;o>e-vr?l=hf[o-e+vr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,w=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let S=0;S<f;S++){const E=S%3*2/3-1,A=S>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];w.set(M,_*m*S),x.set(d,g*m*S);const y=[S,S,S,S,S,S];v.set(y,p*m*S)}const C=new Ae;C.setAttribute("position",new Ht(w,_)),C.setAttribute("uv",new Ht(x,g)),C.setAttribute("faceIndex",new Ht(v,p)),t.push(C),s>vr&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function pf(e,t,n){const i=new ls(e,t,n);return i.texture.mapping=hl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ma(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ax(e,t,n){const i=new Float32Array(bs),s=new D(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function mf(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function gf(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function lx(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===hh||l===uh,h=l===Cr||l===Pr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new ff(e)),u=c?n.fromEquirectangular(a,u):n.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(n===null&&(n=new ff(e)),u=c?n.fromEquirectangular(a):n.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function cx(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hx(e,t,n,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)t.update(d[m],e.ARRAY_BUFFER);const f=u.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],e.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const w=f.array;_=f.version;for(let x=0,v=w.length;x<v;x+=3){const C=w[x+0],S=w[x+1],E=w[x+2];d.push(C,S,S,E,E,C)}}else if(m!==void 0){const w=m.array;_=m.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const C=x+0,S=x+1,E=x+2;d.push(C,S,S,E,E,C)}}else return;const g=new(K0(d)?tm:Q0)(d,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ux(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){e.drawElements(i,f,r,d*o),n.update(f,i,1)}function c(d,f,m){m!==0&&(e.drawElementsInstanced(i,f,r,d*o,m),n.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];n.update(g,i,1)}function u(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,_,0,m);let p=0;for(let w=0;w<m;w++)p+=f[w]*_[w];n.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dx(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function fx(e,t,n){const i=new WeakMap,s=new Le;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let y=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let C=a.attributes.position.count*v,S=1;C>t.maxTextureSize&&(S=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const E=new Float32Array(C*S*4*u),A=new Z0(E,C,S,u);A.type=ci,A.needsUpdate=!0;const M=v*4;for(let P=0;P<u;P++){const L=p[P],I=w[P],k=x[P],q=C*S*4*P;for(let V=0;V<L.count;V++){const j=V*M;m===!0&&(s.fromBufferAttribute(L,V),E[q+j+0]=s.x,E[q+j+1]=s.y,E[q+j+2]=s.z,E[q+j+3]=0),_===!0&&(s.fromBufferAttribute(I,V),E[q+j+4]=s.x,E[q+j+5]=s.y,E[q+j+6]=s.z,E[q+j+7]=0),g===!0&&(s.fromBufferAttribute(k,V),E[q+j+8]=s.x,E[q+j+9]=s.y,E[q+j+10]=s.z,E[q+j+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Gt(C,S)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function px(e,t,n,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:o}}class am extends qe{constructor(t,n,i,s,r,o,a,l,c,h=Sr){if(h!==Sr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sr&&(i=Ns),i===void 0&&h===Lr&&(i=Rr),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const lm=new qe,_f=new am(1,1),cm=new Z0,hm=new t2,um=new im,vf=[],xf=[],yf=new Float32Array(16),Sf=new Float32Array(9),Mf=new Float32Array(4);function $r(e,t,n){const i=e[0];if(i<=0||i>0)return e;const s=t*n;let r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Oe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function ze(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function pl(e,t){let n=xf[t];n===void 0&&(n=new Int32Array(t),xf[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function mx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2fv(this.addr,t),ze(n,t)}}function _x(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Oe(n,t))return;e.uniform3fv(this.addr,t),ze(n,t)}}function vx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4fv(this.addr,t),ze(n,t)}}function xx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ze(n,t)}else{if(Oe(n,i))return;Mf.set(i),e.uniformMatrix2fv(this.addr,!1,Mf),ze(n,i)}}function yx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ze(n,t)}else{if(Oe(n,i))return;Sf.set(i),e.uniformMatrix3fv(this.addr,!1,Sf),ze(n,i)}}function Sx(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Oe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ze(n,t)}else{if(Oe(n,i))return;yf.set(i),e.uniformMatrix4fv(this.addr,!1,yf),ze(n,i)}}function Mx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ex(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2iv(this.addr,t),ze(n,t)}}function bx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3iv(this.addr,t),ze(n,t)}}function wx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4iv(this.addr,t),ze(n,t)}}function Tx(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ax(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Oe(n,t))return;e.uniform2uiv(this.addr,t),ze(n,t)}}function Cx(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Oe(n,t))return;e.uniform3uiv(this.addr,t),ze(n,t)}}function Px(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Oe(n,t))return;e.uniform4uiv(this.addr,t),ze(n,t)}}function Rx(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?(_f.compareFunction=j0,r=_f):r=lm,n.setTexture2D(t||r,s)}function Lx(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||hm,s)}function Ix(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||um,s)}function Dx(e,t,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||cm,s)}function Ux(e){switch(e){case 5126:return mx;case 35664:return gx;case 35665:return _x;case 35666:return vx;case 35674:return xx;case 35675:return yx;case 35676:return Sx;case 5124:case 35670:return Mx;case 35667:case 35671:return Ex;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Tx;case 36294:return Ax;case 36295:return Cx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}function Fx(e,t){e.uniform1fv(this.addr,t)}function Nx(e,t){const n=$r(t,this.size,2);e.uniform2fv(this.addr,n)}function Bx(e,t){const n=$r(t,this.size,3);e.uniform3fv(this.addr,n)}function kx(e,t){const n=$r(t,this.size,4);e.uniform4fv(this.addr,n)}function Ox(e,t){const n=$r(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zx(e,t){const n=$r(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gx(e,t){const n=$r(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hx(e,t){e.uniform1iv(this.addr,t)}function Vx(e,t){e.uniform2iv(this.addr,t)}function Wx(e,t){e.uniform3iv(this.addr,t)}function Xx(e,t){e.uniform4iv(this.addr,t)}function qx(e,t){e.uniform1uiv(this.addr,t)}function Yx(e,t){e.uniform2uiv(this.addr,t)}function jx(e,t){e.uniform3uiv(this.addr,t)}function Kx(e,t){e.uniform4uiv(this.addr,t)}function $x(e,t,n){const i=this.cache,s=t.length,r=pl(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||lm,r[o])}function Zx(e,t,n){const i=this.cache,s=t.length,r=pl(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||hm,r[o])}function Jx(e,t,n){const i=this.cache,s=t.length,r=pl(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||um,r[o])}function Qx(e,t,n){const i=this.cache,s=t.length,r=pl(n,s);Oe(i,r)||(e.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||cm,r[o])}function ty(e){switch(e){case 5126:return Fx;case 35664:return Nx;case 35665:return Bx;case 35666:return kx;case 35674:return Ox;case 35675:return zx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Qx}}class ey{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ux(n.type)}}class ny{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ty(n.type)}}class iy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,n[a.id],i)}}}const uc=/(\w+)(\])?(\[|\.)?/g;function Ef(e,t){e.seq.push(t),e.map[t.id]=t}function sy(e,t,n){const i=e.name,s=i.length;for(uc.lastIndex=0;;){const r=uc.exec(i),o=uc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ef(n,c===void 0?new ey(a,e,t):new ny(a,e,t));break}else{let u=n.map[a];u===void 0&&(u=new iy(a),Ef(n,u)),n=u}}}class qa{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);sy(r,o,this)}}setValue(t,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){const s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,n){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in n&&i.push(o)}return i}}function bf(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const ry=37297;let oy=0;function ay(e,t){const n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const wf=new kt;function ly(e){$t._getMatrix(wf,$t.workingColorSpace,e);const t=`mat3( ${wf.elements.map(n=>n.toFixed(4))} )`;switch($t.getTransfer(e)){case ul:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tf(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=e.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+ay(e.getShaderSource(t),o)}else return s}function cy(e,t){const n=ly(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function hy(e,t){let n;switch(t){case u_:n="Linear";break;case d_:n="Reinhard";break;case f_:n="Cineon";break;case p_:n="ACESFilmic";break;case g_:n="AgX";break;case __:n="Neutral";break;case m_:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ea=new D;function uy(){$t.getLuminanceCoefficients(Ea);const e=Ea.x.toFixed(4),t=Ea.y.toFixed(4),n=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function fy(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function py(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=e.getActiveAttrib(t,s),o=r.name;let a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Mo(e){return e!==""}function Af(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const my=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(e){return e.replace(my,_y)}const gy=new Map;function _y(e,t){let n=zt[t];if(n===void 0){const i=gy.get(t);if(i!==void 0)n=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return zh(n)}const vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(e){return e.replace(vy,xy)}function xy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yy(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===F0?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===W1?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Sy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Cr:case Pr:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function My(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Pr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ey(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case N0:t="ENVMAP_BLENDING_MULTIPLY";break;case c_:t="ENVMAP_BLENDING_MIX";break;case h_:t="ENVMAP_BLENDING_ADD";break}return t}function by(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function wy(e,t,n,i){const s=e.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=yy(n),c=Sy(n),h=My(n),u=Ey(n),d=by(n),f=dy(n),m=fy(r),_=s.createProgram();let g,p,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(g=[Rf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Rf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ni?"#define TONE_MAPPING":"",n.toneMapping!==Ni?zt.tonemapping_pars_fragment:"",n.toneMapping!==Ni?hy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,cy("linearToOutputTexel",n.outputColorSpace),uy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Mo).join(`
`)),o=zh(o),o=Af(o,n),o=Cf(o,n),a=zh(a),a=Af(a,n),a=Cf(a,n),o=Pf(o),a=Pf(a),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",n.glslVersion===Gn?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+g+o,v=w+p+a,C=bf(s,s.VERTEX_SHADER,x),S=bf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,S),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(P){if(e.debug.checkShaderErrors){const L=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(C).trim(),k=s.getShaderInfoLog(S).trim();let q=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,C,S);else{const j=Tf(s,C,"vertex"),H=Tf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+j+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||k==="")&&(V=!1);V&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:I,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(C),s.deleteShader(S),A=new qa(s,_),M=py(s,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,ry)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=oy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=S,this}let Ty=0;class Ay{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Cy(t),n.set(t,i)),i}}class Cy{constructor(t){this.id=Ty++,this.code=t,this.usedTimes=0}}function Py(e,t,n,i,s,r,o){const a=new wu,l=new Ay,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,y,P,L,I){const k=L.fog,q=I.geometry,V=M.isMeshStandardMaterial?L.environment:null,j=(M.isMeshStandardMaterial?n:t).get(M.envMap||V),H=j&&j.mapping===hl?j.image.height:null,nt=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,rt=ot!==void 0?ot.length:0;let Tt=0;q.morphAttributes.position!==void 0&&(Tt=1),q.morphAttributes.normal!==void 0&&(Tt=2),q.morphAttributes.color!==void 0&&(Tt=3);let Ut,W,Z,it;if(nt){const se=li[nt];Ut=se.vertexShader,W=se.fragmentShader}else Ut=M.vertexShader,W=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),it=l.getFragmentShaderID(M);const J=e.getRenderTarget(),dt=e.state.buffers.depth.getReversed(),Pt=I.isInstancedMesh===!0,Ft=I.isBatchedMesh===!0,xe=!!M.map,Yt=!!M.matcap,Pe=!!j,B=!!M.aoMap,In=!!M.lightMap,Vt=!!M.bumpMap,Wt=!!M.normalMap,Rt=!!M.displacementMap,ue=!!M.emissiveMap,Ct=!!M.metalnessMap,R=!!M.roughnessMap,b=M.anisotropy>0,O=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,Et=M.transmission>0,lt=b&&!!M.anisotropyMap,ft=O&&!!M.clearcoatMap,jt=O&&!!M.clearcoatNormalMap,tt=O&&!!M.clearcoatRoughnessMap,mt=Q&&!!M.iridescenceMap,Lt=Q&&!!M.iridescenceThicknessMap,It=Y&&!!M.sheenColorMap,gt=Y&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Ot=!!M.specularColorMap,le=!!M.specularIntensityMap,U=Et&&!!M.transmissionMap,at=Et&&!!M.thicknessMap,X=!!M.gradientMap,$=!!M.alphaMap,ut=M.alphaTest>0,ct=!!M.alphaHash,Nt=!!M.extensions;let we=Ni;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(we=e.toneMapping);const je={shaderID:nt,shaderType:M.type,shaderName:M.name,vertexShader:Ut,fragmentShader:W,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:it,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&I._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&I.instanceColor!==null,instancingMorph:Pt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?e.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Yr,alphaToCoverage:!!M.alphaToCoverage,map:xe,matcap:Yt,envMap:Pe,envMapMode:Pe&&j.mapping,envMapCubeUVHeight:H,aoMap:B,lightMap:In,bumpMap:Vt,normalMap:Wt,displacementMap:d&&Rt,emissiveMap:ue,normalMapObjectSpace:Wt&&M.normalMapType===M_,normalMapTangentSpace:Wt&&M.normalMapType===S_,metalnessMap:Ct,roughnessMap:R,anisotropy:b,anisotropyMap:lt,clearcoat:O,clearcoatMap:ft,clearcoatNormalMap:jt,clearcoatRoughnessMap:tt,dispersion:K,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Lt,sheen:Y,sheenColorMap:It,sheenRoughnessMap:gt,specularMap:Xt,specularColorMap:Ot,specularIntensityMap:le,transmission:Et,transmissionMap:U,thicknessMap:at,gradientMap:X,opaque:M.transparent===!1&&M.blending===yr&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:ut,alphaHash:ct,combine:M.combine,mapUv:xe&&_(M.map.channel),aoMapUv:B&&_(M.aoMap.channel),lightMapUv:In&&_(M.lightMap.channel),bumpMapUv:Vt&&_(M.bumpMap.channel),normalMapUv:Wt&&_(M.normalMap.channel),displacementMapUv:Rt&&_(M.displacementMap.channel),emissiveMapUv:ue&&_(M.emissiveMap.channel),metalnessMapUv:Ct&&_(M.metalnessMap.channel),roughnessMapUv:R&&_(M.roughnessMap.channel),anisotropyMapUv:lt&&_(M.anisotropyMap.channel),clearcoatMapUv:ft&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(M.sheenRoughnessMap.channel),specularMapUv:Xt&&_(M.specularMap.channel),specularColorMapUv:Ot&&_(M.specularColorMap.channel),specularIntensityMapUv:le&&_(M.specularIntensityMap.channel),transmissionMapUv:U&&_(M.transmissionMap.channel),thicknessMapUv:at&&_(M.thicknessMap.channel),alphaMapUv:$&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Wt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(xe||$),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Tt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:xe&&M.map.isVideoTexture===!0&&$t.getTransfer(M.map.colorSpace)===re,decodeVideoTextureEmissive:ue&&M.emissiveMap.isVideoTexture===!0&&$t.getTransfer(M.emissiveMap.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===On,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Nt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&M.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(y,M),x(y,M),y.push(e.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const y=m[M.type];let P;if(y){const L=li[y];P=d2.clone(L.uniforms)}else P=M.uniforms;return P}function C(M,y){let P;for(let L=0,I=h.length;L<I;L++){const k=h[L];if(k.cacheKey===y){P=k,++P.usedTimes;break}}return P===void 0&&(P=new wy(e,y,M,r),h.push(P)),P}function S(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function Ry(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Ly(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Lf(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function If(){const e=[];let t=0;const n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u,d,f,m,_,g){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):n.push(p)}function l(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):n.unshift(p)}function c(u,d){n.length>1&&n.sort(u||Ly),i.length>1&&i.sort(d||Lf),s.length>1&&s.sort(d||Lf)}function h(){for(let u=t,d=e.length;u<d;u++){const f=e[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Iy(){let e=new WeakMap;function t(i,s){const r=e.get(i);let o;return r===void 0?(o=new If,e.set(i,[o])):s>=r.length?(o=new If,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Dy(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new D,color:new Zt};break;case"SpotLight":n={position:new D,direction:new D,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Uy(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Fy=0;function Ny(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function By(e){const t=new Dy,n=Uy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new Ee,o=new Ee;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,w=0,x=0,v=0,C=0,S=0,E=0;c.sort(Ny);for(let M=0,y=c.length;M<y;M++){const P=c[M],L=P.color,I=P.intensity,k=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],I);E++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,H=n.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(L).multiplyScalar(I),V.distance=k,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[_]=V;const j=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,j.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[_]=j.matrix,P.castShadow){const H=n.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=q,v++}_++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(L).multiplyScalar(I),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=V,g++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const j=P.shadow,H=n.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,x++}i.point[m]=V,m++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(I),V.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[p]=V,p++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==w||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==C||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=f,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=w,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=C,A.numLightProbes=E,i.version=Fy++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function Df(e){const t=new By(e),n=[],i=[];function s(h){c.camera=h,n.length=0,i.length=0}function r(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ky(e){let t=new WeakMap;function n(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Df(e),t.set(s,[a])):r>=o.length?(a=new Df(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}class Oy extends Xo{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=x_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zy extends Xo{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`;function Vy(e,t,n){let i=new sm;const s=new Gt,r=new Gt,o=new Le,a=new Oy({depthPacking:y_}),l=new zy,c={},h=n.maxTextureSize,u={[as]:pn,[pn]:as,[On]:On},d=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:Gy,fragmentShader:Hy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let p=this.type;this.render=function(S,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const M=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),L=e.state;L.setBlending(rs),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Pi&&this.type===Pi,k=p===Pi&&this.type!==Pi;for(let q=0,V=S.length;q<V;q++){const j=S[q],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||I===!0||k===!0){const rt=this.type!==Pi?{minFilter:bn,magFilter:bn}:{};H.map!==null&&H.map.dispose(),H.map=new ls(s.x,s.y,rt),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}e.setRenderTarget(H.map),e.clear();const ot=H.getViewportCount();for(let rt=0;rt<ot;rt++){const Tt=H.getViewport(rt);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),L.viewport(o),H.updateMatrices(j,rt),i=H.getFrustum(),v(E,A,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Pi&&w(H,A),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,e.setRenderTarget(M,y,P)};function w(S,E){const A=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ls(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(E,null,A,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(E,null,A,f,_,null)}function x(S,E,A,M){let y=null;const P=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)y=P;else if(y=A.isPointLight===!0?l:a,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=y.uuid,I=E.uuid;let k=c[L];k===void 0&&(k={},c[L]=k);let q=k[I];q===void 0&&(q=y.clone(),k[I]=q,E.addEventListener("dispose",C)),y=q}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Pi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=e.properties.get(y);L.light=A}return y}function v(S,E,A,M,y){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Pi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const I=t.update(S),k=S.material;if(Array.isArray(k)){const q=I.groups;for(let V=0,j=q.length;V<j;V++){const H=q[V],nt=k[H.materialIndex];if(nt&&nt.visible){const ot=x(S,nt,M,y);S.onBeforeShadow(e,S,E,A,I,ot,H),e.renderBufferDirect(A,null,I,ot,S,H),S.onAfterShadow(e,S,E,A,I,ot,H)}}}else if(k.visible){const q=x(S,k,M,y);S.onBeforeShadow(e,S,E,A,I,q,null),e.renderBufferDirect(A,null,I,q,S,null),S.onAfterShadow(e,S,E,A,I,q,null)}}const L=S.children;for(let I=0,k=L.length;I<k;I++)v(L[I],E,A,M,y)}function C(S){S.target.removeEventListener("dispose",C);for(const A in c){const M=c[A],y=S.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const Wy={[ih]:sh,[rh]:lh,[oh]:ch,[Ar]:ah,[sh]:ih,[lh]:rh,[ch]:oh,[ah]:Ar};function Xy(e,t){function n(){let U=!1;const at=new Le;let X=null;const $=new Le(0,0,0,0);return{setMask:function(ut){X!==ut&&!U&&(e.colorMask(ut,ut,ut,ut),X=ut)},setLocked:function(ut){U=ut},setClear:function(ut,ct,Nt,we,je){je===!0&&(ut*=we,ct*=we,Nt*=we),at.set(ut,ct,Nt,we),$.equals(at)===!1&&(e.clearColor(ut,ct,Nt,we),$.copy(at))},reset:function(){U=!1,X=null,$.set(-1,0,0,0)}}}function i(){let U=!1,at=!1,X=null,$=null,ut=null;return{setReversed:function(ct){if(at!==ct){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const we=ut;ut=null,this.setClear(we)}at=ct},getReversed:function(){return at},setTest:function(ct){ct?J(e.DEPTH_TEST):dt(e.DEPTH_TEST)},setMask:function(ct){X!==ct&&!U&&(e.depthMask(ct),X=ct)},setFunc:function(ct){if(at&&(ct=Wy[ct]),$!==ct){switch(ct){case ih:e.depthFunc(e.NEVER);break;case sh:e.depthFunc(e.ALWAYS);break;case rh:e.depthFunc(e.LESS);break;case Ar:e.depthFunc(e.LEQUAL);break;case oh:e.depthFunc(e.EQUAL);break;case ah:e.depthFunc(e.GEQUAL);break;case lh:e.depthFunc(e.GREATER);break;case ch:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$=ct}},setLocked:function(ct){U=ct},setClear:function(ct){ut!==ct&&(at&&(ct=1-ct),e.clearDepth(ct),ut=ct)},reset:function(){U=!1,X=null,$=null,ut=null,at=!1}}}function s(){let U=!1,at=null,X=null,$=null,ut=null,ct=null,Nt=null,we=null,je=null;return{setTest:function(se){U||(se?J(e.STENCIL_TEST):dt(e.STENCIL_TEST))},setMask:function(se){at!==se&&!U&&(e.stencilMask(se),at=se)},setFunc:function(se,qn,yi){(X!==se||$!==qn||ut!==yi)&&(e.stencilFunc(se,qn,yi),X=se,$=qn,ut=yi)},setOp:function(se,qn,yi){(ct!==se||Nt!==qn||we!==yi)&&(e.stencilOp(se,qn,yi),ct=se,Nt=qn,we=yi)},setLocked:function(se){U=se},setClear:function(se){je!==se&&(e.clearStencil(se),je=se)},reset:function(){U=!1,at=null,X=null,$=null,ut=null,ct=null,Nt=null,we=null,je=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,C=null,S=null,E=new Zt(0,0,0),A=0,M=!1,y=null,P=null,L=null,I=null,k=null;const q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const H=e.getParameter(e.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let nt=null,ot={};const rt=e.getParameter(e.SCISSOR_BOX),Tt=e.getParameter(e.VIEWPORT),Ut=new Le().fromArray(rt),W=new Le().fromArray(Tt);function Z(U,at,X,$){const ut=new Uint8Array(4),ct=e.createTexture();e.bindTexture(U,ct),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Nt=0;Nt<X;Nt++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(at,0,e.RGBA,1,1,$,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D(at+Nt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return ct}const it={};it[e.TEXTURE_2D]=Z(e.TEXTURE_2D,e.TEXTURE_2D,1),it[e.TEXTURE_CUBE_MAP]=Z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[e.TEXTURE_2D_ARRAY]=Z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),it[e.TEXTURE_3D]=Z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(e.DEPTH_TEST),o.setFunc(Ar),Vt(!1),Wt(Bd),J(e.CULL_FACE),B(rs);function J(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function dt(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function Pt(U,at){return u[U]!==at?(e.bindFramebuffer(U,at),u[U]=at,U===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=at),U===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=at),!0):!1}function Ft(U,at){let X=f,$=!1;if(U){X=d.get(at),X===void 0&&(X=[],d.set(at,X));const ut=U.textures;if(X.length!==ut.length||X[0]!==e.COLOR_ATTACHMENT0){for(let ct=0,Nt=ut.length;ct<Nt;ct++)X[ct]=e.COLOR_ATTACHMENT0+ct;X.length=ut.length,$=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,$=!0);$&&e.drawBuffers(X)}function xe(U){return m!==U?(e.useProgram(U),m=U,!0):!1}const Yt={[Es]:e.FUNC_ADD,[q1]:e.FUNC_SUBTRACT,[Y1]:e.FUNC_REVERSE_SUBTRACT};Yt[j1]=e.MIN,Yt[K1]=e.MAX;const Pe={[$1]:e.ZERO,[Z1]:e.ONE,[J1]:e.SRC_COLOR,[eh]:e.SRC_ALPHA,[s_]:e.SRC_ALPHA_SATURATE,[n_]:e.DST_COLOR,[t_]:e.DST_ALPHA,[Q1]:e.ONE_MINUS_SRC_COLOR,[nh]:e.ONE_MINUS_SRC_ALPHA,[i_]:e.ONE_MINUS_DST_COLOR,[e_]:e.ONE_MINUS_DST_ALPHA,[r_]:e.CONSTANT_COLOR,[o_]:e.ONE_MINUS_CONSTANT_COLOR,[a_]:e.CONSTANT_ALPHA,[l_]:e.ONE_MINUS_CONSTANT_ALPHA};function B(U,at,X,$,ut,ct,Nt,we,je,se){if(U===rs){_===!0&&(dt(e.BLEND),_=!1);return}if(_===!1&&(J(e.BLEND),_=!0),U!==X1){if(U!==g||se!==M){if((p!==Es||v!==Es)&&(e.blendEquation(e.FUNC_ADD),p=Es,v=Es),se)switch(U){case yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vn:e.blendFunc(e.ONE,e.ONE);break;case kd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Od:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Vn:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case kd:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Od:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,x=null,C=null,S=null,E.set(0,0,0),A=0,g=U,M=se}return}ut=ut||at,ct=ct||X,Nt=Nt||$,(at!==p||ut!==v)&&(e.blendEquationSeparate(Yt[at],Yt[ut]),p=at,v=ut),(X!==w||$!==x||ct!==C||Nt!==S)&&(e.blendFuncSeparate(Pe[X],Pe[$],Pe[ct],Pe[Nt]),w=X,x=$,C=ct,S=Nt),(we.equals(E)===!1||je!==A)&&(e.blendColor(we.r,we.g,we.b,je),E.copy(we),A=je),g=U,M=!1}function In(U,at){U.side===On?dt(e.CULL_FACE):J(e.CULL_FACE);let X=U.side===pn;at&&(X=!X),Vt(X),U.blending===yr&&U.transparent===!1?B(rs):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const $=U.stencilWrite;a.setTest($),$&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):dt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){y!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),y=U)}function Wt(U){U!==H1?(J(e.CULL_FACE),U!==P&&(U===Bd?e.cullFace(e.BACK):U===V1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):dt(e.CULL_FACE),P=U}function Rt(U){U!==L&&(V&&e.lineWidth(U),L=U)}function ue(U,at,X){U?(J(e.POLYGON_OFFSET_FILL),(I!==at||k!==X)&&(e.polygonOffset(at,X),I=at,k=X)):dt(e.POLYGON_OFFSET_FILL)}function Ct(U){U?J(e.SCISSOR_TEST):dt(e.SCISSOR_TEST)}function R(U){U===void 0&&(U=e.TEXTURE0+q-1),nt!==U&&(e.activeTexture(U),nt=U)}function b(U,at,X){X===void 0&&(nt===null?X=e.TEXTURE0+q-1:X=nt);let $=ot[X];$===void 0&&($={type:void 0,texture:void 0},ot[X]=$),($.type!==U||$.texture!==at)&&(nt!==X&&(e.activeTexture(X),nt=X),e.bindTexture(U,at||it[U]),$.type=U,$.texture=at)}function O(){const U=ot[nt];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{e.compressedTexImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{e.compressedTexImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{e.texSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{e.texSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{e.texStorage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{e.texStorage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{e.texImage2D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{e.texImage3D.apply(e,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(U){Ut.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Ut.copy(U))}function gt(U){W.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function Xt(U,at){let X=c.get(at);X===void 0&&(X=new WeakMap,c.set(at,X));let $=X.get(U);$===void 0&&($=e.getUniformBlockIndex(at,U.name),X.set(U,$))}function Ot(U,at){const $=c.get(at).get(U);l.get(at)!==$&&(e.uniformBlockBinding(at,$,U.__bindingPointIndex),l.set(at,$))}function le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},nt=null,ot={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,w=null,x=null,v=null,C=null,S=null,E=new Zt(0,0,0),A=0,M=!1,y=null,P=null,L=null,I=null,k=null,Ut.set(0,0,e.canvas.width,e.canvas.height),W.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:dt,bindFramebuffer:Pt,drawBuffers:Ft,useProgram:xe,setBlending:B,setMaterial:In,setFlipSided:Vt,setCullFace:Wt,setLineWidth:Rt,setPolygonOffset:ue,setScissorTest:Ct,activeTexture:R,bindTexture:b,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:mt,texImage3D:Lt,updateUBOMapping:Xt,uniformBlockBinding:Ot,texStorage2D:jt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:Et,compressedTexSubImage2D:lt,compressedTexSubImage3D:ft,scissor:It,viewport:gt,reset:le}}function Uf(e,t,n,i){const s=qy(i);switch(n){case G0:return e*t;case V0:return e*t;case W0:return e*t*2;case X0:return e*t/s.components*s.byteLength;case Su:return e*t/s.components*s.byteLength;case q0:return e*t*2/s.components*s.byteLength;case Mu:return e*t*2/s.components*s.byteLength;case H0:return e*t*3/s.components*s.byteLength;case zn:return e*t*4/s.components*s.byteLength;case Eu:return e*t*4/s.components*s.byteLength;case za:case Ga:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mh:case _h:return Math.max(e,16)*Math.max(t,8)/4;case ph:case gh:return Math.max(e,8)*Math.max(t,8)/2;case vh:case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Fh:case Nh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Y0:case Bh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case kh:case Oh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function qy(e){switch(e){case fi:case k0:return{byteLength:1,components:1};case Fo:case O0:case qr:return{byteLength:2,components:1};case xu:case yu:return{byteLength:2,components:4};case Ns:case vu:case ci:return{byteLength:4,components:1};case z0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}function Yy(e,t,n,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return f?new OffscreenCanvas(R,b):Za("canvas")}function _(R,b,O){let K=1;const Q=Ct(R);if((Q.width>O||Q.height>O)&&(K=O/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Y=Math.floor(K*Q.width),Et=Math.floor(K*Q.height);u===void 0&&(u=m(Y,Et));const lt=b?m(Y,Et):u;return lt.width=Y,lt.height=Et,lt.getContext("2d").drawImage(R,0,0,Y,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Et+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){e.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(R,b,O,K,Q=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=b;if(b===e.RED&&(O===e.FLOAT&&(Y=e.R32F),O===e.HALF_FLOAT&&(Y=e.R16F),O===e.UNSIGNED_BYTE&&(Y=e.R8)),b===e.RED_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.R8UI),O===e.UNSIGNED_SHORT&&(Y=e.R16UI),O===e.UNSIGNED_INT&&(Y=e.R32UI),O===e.BYTE&&(Y=e.R8I),O===e.SHORT&&(Y=e.R16I),O===e.INT&&(Y=e.R32I)),b===e.RG&&(O===e.FLOAT&&(Y=e.RG32F),O===e.HALF_FLOAT&&(Y=e.RG16F),O===e.UNSIGNED_BYTE&&(Y=e.RG8)),b===e.RG_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RG8UI),O===e.UNSIGNED_SHORT&&(Y=e.RG16UI),O===e.UNSIGNED_INT&&(Y=e.RG32UI),O===e.BYTE&&(Y=e.RG8I),O===e.SHORT&&(Y=e.RG16I),O===e.INT&&(Y=e.RG32I)),b===e.RGB_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),O===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),O===e.UNSIGNED_INT&&(Y=e.RGB32UI),O===e.BYTE&&(Y=e.RGB8I),O===e.SHORT&&(Y=e.RGB16I),O===e.INT&&(Y=e.RGB32I)),b===e.RGBA_INTEGER&&(O===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),O===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),O===e.UNSIGNED_INT&&(Y=e.RGBA32UI),O===e.BYTE&&(Y=e.RGBA8I),O===e.SHORT&&(Y=e.RGBA16I),O===e.INT&&(Y=e.RGBA32I)),b===e.RGB&&O===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),b===e.RGBA){const Et=Q?ul:$t.getTransfer(K);O===e.FLOAT&&(Y=e.RGBA32F),O===e.HALF_FLOAT&&(Y=e.RGBA16F),O===e.UNSIGNED_BYTE&&(Y=Et===re?e.SRGB8_ALPHA8:e.RGBA8),O===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),O===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,b){let O;return R?b===null||b===Ns||b===Rr?O=e.DEPTH24_STENCIL8:b===ci?O=e.DEPTH32F_STENCIL8:b===Fo&&(O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ns||b===Rr?O=e.DEPTH_COMPONENT24:b===ci?O=e.DEPTH_COMPONENT32F:b===Fo&&(O=e.DEPTH_COMPONENT16),O}function C(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==bn&&R.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){const b=R.target;b.removeEventListener("dispose",S),A(b),b.isVideoTexture&&h.delete(b)}function E(R){const b=R.target;b.removeEventListener("dispose",E),y(b)}function A(R){const b=i.get(R);if(b.__webglInit===void 0)return;const O=R.source,K=d.get(O);if(K){const Q=K[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(R),Object.keys(K).length===0&&d.delete(O)}i.remove(R)}function M(R){const b=i.get(R);e.deleteTexture(b.__webglTexture);const O=R.source,K=d.get(O);delete K[b.__cacheKey],o.memory.textures--}function y(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let Q=0;Q<b.__webglFramebuffer[K].length;Q++)e.deleteFramebuffer(b.__webglFramebuffer[K][Q]);else e.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)e.deleteFramebuffer(b.__webglFramebuffer[K]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=R.textures;for(let K=0,Q=O.length;K<Q;K++){const Y=i.get(O[K]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[K])}i.remove(R)}let P=0;function L(){P=0}function I(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function k(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function q(R,b){const O=i.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,R,b);return}}n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+b)}function V(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){W(O,R,b);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+b)}function j(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){W(O,R,b);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+b)}function H(R,b){const O=i.get(R);if(R.version>0&&O.__version!==R.version){Z(O,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+b)}const nt={[dh]:e.REPEAT,[Ii]:e.CLAMP_TO_EDGE,[fh]:e.MIRRORED_REPEAT},ot={[bn]:e.NEAREST,[v_]:e.NEAREST_MIPMAP_NEAREST,[ia]:e.NEAREST_MIPMAP_LINEAR,[fn]:e.LINEAR,[Ol]:e.LINEAR_MIPMAP_NEAREST,[Di]:e.LINEAR_MIPMAP_LINEAR},rt={[E_]:e.NEVER,[P_]:e.ALWAYS,[b_]:e.LESS,[j0]:e.LEQUAL,[w_]:e.EQUAL,[C_]:e.GEQUAL,[T_]:e.GREATER,[A_]:e.NOTEQUAL};function Tt(R,b){if(b.type===ci&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===Ol||b.magFilter===ia||b.magFilter===Di||b.minFilter===fn||b.minFilter===Ol||b.minFilter===ia||b.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,nt[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,nt[b.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,nt[b.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ot[b.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ot[b.minFilter]),b.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bn||b.minFilter!==ia&&b.minFilter!==Di||b.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ut(R,b){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",S));const K=b.source;let Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));const Y=k(b);if(Y!==R.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[Y].usedTimes++;const Et=Q[R.__cacheKey];Et!==void 0&&(Q[R.__cacheKey].usedTimes--,Et.usedTimes===0&&M(b)),R.__cacheKey=Y,R.__webglTexture=Q[Y].texture}return O}function W(R,b,O){let K=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=e.TEXTURE_3D);const Q=Ut(R,b),Y=b.source;n.bindTexture(K,R.__webglTexture,e.TEXTURE0+O);const Et=i.get(Y);if(Y.version!==Et.__version||Q===!0){n.activeTexture(e.TEXTURE0+O);const lt=$t.getPrimaries($t.workingColorSpace),ft=b.colorSpace===is?null:$t.getPrimaries(b.colorSpace),jt=b.colorSpace===is||lt===ft?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let tt=_(b.image,!1,s.maxTextureSize);tt=ue(b,tt);const mt=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type);let It=x(b.internalFormat,mt,Lt,b.colorSpace,b.isVideoTexture);Tt(K,b);let gt;const Xt=b.mipmaps,Ot=b.isVideoTexture!==!0,le=Et.__version===void 0||Q===!0,U=Y.dataReady,at=C(b,tt);if(b.isDepthTexture)It=v(b.format===Lr,b.type),le&&(Ot?n.texStorage2D(e.TEXTURE_2D,1,It,tt.width,tt.height):n.texImage2D(e.TEXTURE_2D,0,It,tt.width,tt.height,0,mt,Lt,null));else if(b.isDataTexture)if(Xt.length>0){Ot&&le&&n.texStorage2D(e.TEXTURE_2D,at,It,Xt[0].width,Xt[0].height);for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],Ot?U&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Lt,gt.data):n.texImage2D(e.TEXTURE_2D,X,It,gt.width,gt.height,0,mt,Lt,gt.data);b.generateMipmaps=!1}else Ot?(le&&n.texStorage2D(e.TEXTURE_2D,at,It,tt.width,tt.height),U&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,Lt,tt.data)):n.texImage2D(e.TEXTURE_2D,0,It,tt.width,tt.height,0,mt,Lt,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ot&&le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,at,It,Xt[0].width,Xt[0].height,tt.depth);for(let X=0,$=Xt.length;X<$;X++)if(gt=Xt[X],b.format!==zn)if(mt!==null)if(Ot){if(U)if(b.layerUpdates.size>0){const ut=Uf(gt.width,gt.height,b.format,b.type);for(const ct of b.layerUpdates){const Nt=gt.data.subarray(ct*ut/gt.data.BYTES_PER_ELEMENT,(ct+1)*ut/gt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,ct,gt.width,gt.height,1,mt,Nt)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,X,It,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?U&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,X,0,0,0,gt.width,gt.height,tt.depth,mt,Lt,gt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,X,It,gt.width,gt.height,tt.depth,0,mt,Lt,gt.data)}else{Ot&&le&&n.texStorage2D(e.TEXTURE_2D,at,It,Xt[0].width,Xt[0].height);for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],b.format!==zn?mt!==null?Ot?U&&n.compressedTexSubImage2D(e.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,gt.data):n.compressedTexImage2D(e.TEXTURE_2D,X,It,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?U&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,gt.width,gt.height,mt,Lt,gt.data):n.texImage2D(e.TEXTURE_2D,X,It,gt.width,gt.height,0,mt,Lt,gt.data)}else if(b.isDataArrayTexture)if(Ot){if(le&&n.texStorage3D(e.TEXTURE_2D_ARRAY,at,It,tt.width,tt.height,tt.depth),U)if(b.layerUpdates.size>0){const X=Uf(tt.width,tt.height,b.format,b.type);for(const $ of b.layerUpdates){const ut=tt.data.subarray($*X/tt.data.BYTES_PER_ELEMENT,($+1)*X/tt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,tt.width,tt.height,1,mt,Lt,ut)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,It,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(b.isData3DTexture)Ot?(le&&n.texStorage3D(e.TEXTURE_3D,at,It,tt.width,tt.height,tt.depth),U&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Lt,tt.data)):n.texImage3D(e.TEXTURE_3D,0,It,tt.width,tt.height,tt.depth,0,mt,Lt,tt.data);else if(b.isFramebufferTexture){if(le)if(Ot)n.texStorage2D(e.TEXTURE_2D,at,It,tt.width,tt.height);else{let X=tt.width,$=tt.height;for(let ut=0;ut<at;ut++)n.texImage2D(e.TEXTURE_2D,ut,It,X,$,0,mt,Lt,null),X>>=1,$>>=1}}else if(Xt.length>0){if(Ot&&le){const X=Ct(Xt[0]);n.texStorage2D(e.TEXTURE_2D,at,It,X.width,X.height)}for(let X=0,$=Xt.length;X<$;X++)gt=Xt[X],Ot?U&&n.texSubImage2D(e.TEXTURE_2D,X,0,0,mt,Lt,gt):n.texImage2D(e.TEXTURE_2D,X,It,mt,Lt,gt);b.generateMipmaps=!1}else if(Ot){if(le){const X=Ct(tt);n.texStorage2D(e.TEXTURE_2D,at,It,X.width,X.height)}U&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,Lt,tt)}else n.texImage2D(e.TEXTURE_2D,0,It,mt,Lt,tt);g(b)&&p(K),Et.__version=Y.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Z(R,b,O){if(b.image.length!==6)return;const K=Ut(R,b),Q=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+O);const Y=i.get(Q);if(Q.version!==Y.__version||K===!0){n.activeTexture(e.TEXTURE0+O);const Et=$t.getPrimaries($t.workingColorSpace),lt=b.colorSpace===is?null:$t.getPrimaries(b.colorSpace),ft=b.colorSpace===is||Et===lt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const jt=b.isCompressedTexture||b.image[0].isCompressedTexture,tt=b.image[0]&&b.image[0].isDataTexture,mt=[];for(let $=0;$<6;$++)!jt&&!tt?mt[$]=_(b.image[$],!0,s.maxCubemapSize):mt[$]=tt?b.image[$].image:b.image[$],mt[$]=ue(b,mt[$]);const Lt=mt[0],It=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),Xt=x(b.internalFormat,It,gt,b.colorSpace),Ot=b.isVideoTexture!==!0,le=Y.__version===void 0||K===!0,U=Q.dataReady;let at=C(b,Lt);Tt(e.TEXTURE_CUBE_MAP,b);let X;if(jt){Ot&&le&&n.texStorage2D(e.TEXTURE_CUBE_MAP,at,Xt,Lt.width,Lt.height);for(let $=0;$<6;$++){X=mt[$].mipmaps;for(let ut=0;ut<X.length;ut++){const ct=X[ut];b.format!==zn?It!==null?Ot?U&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,ct.width,ct.height,It,ct.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Xt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?U&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,0,0,ct.width,ct.height,It,gt,ct.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut,Xt,ct.width,ct.height,0,It,gt,ct.data)}}}else{if(X=b.mipmaps,Ot&&le){X.length>0&&at++;const $=Ct(mt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,at,Xt,$.width,$.height)}for(let $=0;$<6;$++)if(tt){Ot?U&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,mt[$].width,mt[$].height,It,gt,mt[$].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,mt[$].width,mt[$].height,0,It,gt,mt[$].data);for(let ut=0;ut<X.length;ut++){const Nt=X[ut].image[$].image;Ot?U&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,Nt.width,Nt.height,It,gt,Nt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Xt,Nt.width,Nt.height,0,It,gt,Nt.data)}}else{Ot?U&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,It,gt,mt[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xt,It,gt,mt[$]);for(let ut=0;ut<X.length;ut++){const ct=X[ut];Ot?U&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,0,0,It,gt,ct.image[$]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ut+1,Xt,It,gt,ct.image[$])}}}g(b)&&p(e.TEXTURE_CUBE_MAP),Y.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function it(R,b,O,K,Q,Y){const Et=r.convert(O.format,O.colorSpace),lt=r.convert(O.type),ft=x(O.internalFormat,Et,lt,O.colorSpace),jt=i.get(b),tt=i.get(O);if(tt.__renderTarget=b,!jt.__hasExternalTextures){const mt=Math.max(1,b.width>>Y),Lt=Math.max(1,b.height>>Y);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,Y,ft,mt,Lt,b.depth,0,Et,lt,null):n.texImage2D(Q,Y,ft,mt,Lt,0,Et,lt,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),Wt(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,Q,tt.__webglTexture,0,Vt(b)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,Q,tt.__webglTexture,Y),n.bindFramebuffer(e.FRAMEBUFFER,null)}function J(R,b,O){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){const K=b.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=v(b.stencilBuffer,Q),Et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=Vt(b);Wt(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,lt,Y,b.width,b.height):O?e.renderbufferStorageMultisample(e.RENDERBUFFER,lt,Y,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,Y,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Et,e.RENDERBUFFER,R)}else{const K=b.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],Et=r.convert(Y.format,Y.colorSpace),lt=r.convert(Y.type),ft=x(Y.internalFormat,Et,lt,Y.colorSpace),jt=Vt(b);O&&Wt(b)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,jt,ft,b.width,b.height):Wt(b)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,jt,ft,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ft,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const Q=K.__webglTexture,Y=Vt(b);if(b.depthTexture.format===Sr)Wt(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Lr)Wt(b)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Pt(R){const b=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=K}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");dt(b.__webglFramebuffer,R)}else if(O){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=e.createRenderbuffer(),J(b.__webglDepthbuffer[K],R,!1);else{const Q=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,Y)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),J(b.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,Q)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ft(R,b,O){const K=i.get(R);b!==void 0&&it(K.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),O!==void 0&&Pt(R)}function xe(R){const b=R.texture,O=i.get(R),K=i.get(b);R.addEventListener("dispose",E);const Q=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Et=Q.length>1;if(Et||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=b.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let ft=0;ft<b.mipmaps.length;ft++)O.__webglFramebuffer[lt][ft]=e.createFramebuffer()}else O.__webglFramebuffer[lt]=e.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)O.__webglFramebuffer[lt]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Et)for(let lt=0,ft=Q.length;lt<ft;lt++){const jt=i.get(Q[lt]);jt.__webglTexture===void 0&&(jt.__webglTexture=e.createTexture(),o.memory.textures++)}if(R.samples>0&&Wt(R)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<Q.length;lt++){const ft=Q[lt];O.__webglColorRenderbuffer[lt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);const jt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),mt=x(ft.internalFormat,jt,tt,ft.colorSpace,R.isXRRenderTarget===!0),Lt=Vt(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Lt,mt,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=e.createRenderbuffer(),J(O.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),Tt(e.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)it(O.__webglFramebuffer[lt][ft],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ft);else it(O.__webglFramebuffer[lt],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(b)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Et){for(let lt=0,ft=Q.length;lt<ft;lt++){const jt=Q[lt],tt=i.get(jt);n.bindTexture(e.TEXTURE_2D,tt.__webglTexture),Tt(e.TEXTURE_2D,jt),it(O.__webglFramebuffer,R,jt,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,0),g(jt)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let lt=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(lt,K.__webglTexture),Tt(lt,b),b.mipmaps&&b.mipmaps.length>0)for(let ft=0;ft<b.mipmaps.length;ft++)it(O.__webglFramebuffer[ft],R,b,e.COLOR_ATTACHMENT0,lt,ft);else it(O.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,lt,0);g(b)&&p(lt),n.unbindTexture()}R.depthBuffer&&Pt(R)}function Yt(R){const b=R.textures;for(let O=0,K=b.length;O<K;O++){const Q=b[O];if(g(Q)){const Y=w(R),Et=i.get(Q).__webglTexture;n.bindTexture(Y,Et),p(Y),n.unbindTexture()}}}const Pe=[],B=[];function In(R){if(R.samples>0){if(Wt(R)===!1){const b=R.textures,O=R.width,K=R.height;let Q=e.COLOR_BUFFER_BIT;const Y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Et=i.get(R),lt=b.length>1;if(lt)for(let ft=0;ft<b.length;ft++)n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),lt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Et.__webglColorRenderbuffer[ft]);const jt=i.get(b[ft]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,jt,0)}e.blitFramebuffer(0,0,O,K,0,0,O,K,Q,e.NEAREST),l===!0&&(Pe.length=0,B.length=0,Pe.push(e.COLOR_ATTACHMENT0+ft),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Pe.push(Y),B.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,B)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),lt)for(let ft=0;ft<b.length;ft++){n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.RENDERBUFFER,Et.__webglColorRenderbuffer[ft]);const jt=i.get(b[ft]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Et.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ft,e.TEXTURE_2D,jt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Vt(R){return Math.min(s.maxSamples,R.samples)}function Wt(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ue(R,b){const O=R.colorSpace,K=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Yr&&O!==is&&($t.getTransfer(O)===re?(K!==zn||Q!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ft,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Wt}function jy(e,t){function n(i,s=is){let r;const o=$t.getTransfer(s);if(i===fi)return e.UNSIGNED_BYTE;if(i===xu)return e.UNSIGNED_SHORT_4_4_4_4;if(i===yu)return e.UNSIGNED_SHORT_5_5_5_1;if(i===z0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===k0)return e.BYTE;if(i===O0)return e.SHORT;if(i===Fo)return e.UNSIGNED_SHORT;if(i===vu)return e.INT;if(i===Ns)return e.UNSIGNED_INT;if(i===ci)return e.FLOAT;if(i===qr)return e.HALF_FLOAT;if(i===G0)return e.ALPHA;if(i===H0)return e.RGB;if(i===zn)return e.RGBA;if(i===V0)return e.LUMINANCE;if(i===W0)return e.LUMINANCE_ALPHA;if(i===Sr)return e.DEPTH_COMPONENT;if(i===Lr)return e.DEPTH_STENCIL;if(i===X0)return e.RED;if(i===Su)return e.RED_INTEGER;if(i===q0)return e.RG;if(i===Mu)return e.RG_INTEGER;if(i===Eu)return e.RGBA_INTEGER;if(i===za||i===Ga||i===Ha||i===Va)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ph||i===mh||i===gh||i===_h)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ph)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===xh||i===yh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vh||i===xh)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sh||i===Mh||i===Eh||i===bh||i===wh||i===Th||i===Ah||i===Ch||i===Ph||i===Rh||i===Lh||i===Ih||i===Dh||i===Uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Eh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Th)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ah)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ch)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ph)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Fh||i===Nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wa)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Y0||i===Bh||i===kh||i===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Bh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}class Ky extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Fi extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $y={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=n.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($y)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`;class Qy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const s=new qe,r=t.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new _e({vertexShader:Zy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xe(new Bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tS extends jr{constructor(t,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const _=new Qy,g=n.getContextAttributes();let p=null,w=null;const x=[],v=[],C=new Gt;let S=null;const E=new En;E.viewport=new Le;const A=new En;A.viewport=new Le;const M=[E,A],y=new Ky;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=x[W];return Z===void 0&&(Z=new dc,x[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=x[W];return Z===void 0&&(Z=new dc,x[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=x[W];return Z===void 0&&(Z=new dc,x[W]=Z),Z.getHandSpace()};function I(W){const Z=v.indexOf(W.inputSource);if(Z===-1)return;const it=x[Z];it!==void 0&&(it.update(W.inputSource,W.frame,c||o),it.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let W=0;W<x.length;W++){const Z=v[W];Z!==null&&(v[W]=null,x[W].disconnect(Z))}P=null,L=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const Z={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ls(f.framebufferWidth,f.framebufferHeight,{format:zn,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,it=null,J=null;g.depth&&(J=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Z=g.stencil?Lr:Sr,it=g.stencil?Rr:Ns);const dt={colorFormat:n.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,n),d=u.createProjectionLayer(dt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ls(d.textureWidth,d.textureHeight,{format:zn,type:fi,depthTexture:new am(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(W){for(let Z=0;Z<W.removed.length;Z++){const it=W.removed[Z],J=v.indexOf(it);J>=0&&(v[J]=null,x[J].disconnect(it))}for(let Z=0;Z<W.added.length;Z++){const it=W.added[Z];let J=v.indexOf(it);if(J===-1){for(let Pt=0;Pt<x.length;Pt++)if(Pt>=v.length){v.push(it),J=Pt;break}else if(v[Pt]===null){v[Pt]=it,J=Pt;break}if(J===-1)break}const dt=x[J];dt&&dt.connect(it)}}const V=new D,j=new D;function H(W,Z,it){V.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(it.matrixWorld);const J=V.distanceTo(j),dt=Z.projectionMatrix.elements,Pt=it.projectionMatrix.elements,Ft=dt[14]/(dt[10]-1),xe=dt[14]/(dt[10]+1),Yt=(dt[9]+1)/dt[5],Pe=(dt[9]-1)/dt[5],B=(dt[8]-1)/dt[0],In=(Pt[8]+1)/Pt[0],Vt=Ft*B,Wt=Ft*In,Rt=J/(-B+In),ue=Rt*-B;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ue),W.translateZ(Rt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ct=Ft+Rt,R=xe+Rt,b=Vt-ue,O=Wt+(J-ue),K=Yt*xe/R*Ct,Q=Pe*xe/R*Ct;W.projectionMatrix.makePerspective(b,O,K,Q,Ct,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function nt(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,it=W.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(it=_.depthFar)),y.near=A.near=E.near=Z,y.far=A.far=E.far=it,(P!==y.near||L!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,L=y.far),E.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,y.layers.mask=E.layers.mask|A.layers.mask;const J=W.parent,dt=y.cameras;nt(y,J);for(let Pt=0;Pt<dt.length;Pt++)nt(dt[Pt],J);dt.length===2?H(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),ot(W,y,J)};function ot(W,Z,it){it===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(it.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=No*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let rt=null;function Tt(W,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){const it=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let J=!1;it.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let Pt=0;Pt<it.length;Pt++){const Ft=it[Pt];let xe=null;if(f!==null)xe=f.getViewport(Ft);else{const Pe=u.getViewSubImage(d,Ft);xe=Pe.viewport,Pt===0&&(t.setRenderTargetTextures(w,Pe.colorTexture,d.ignoreDepthValues?void 0:Pe.depthStencilTexture),t.setRenderTarget(w))}let Yt=M[Pt];Yt===void 0&&(Yt=new En,Yt.layers.enable(Pt),Yt.viewport=new Le,M[Pt]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(xe.x,xe.y,xe.width,xe.height),Pt===0&&(y.matrix.copy(Yt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push(Yt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const Pt=u.getDepthInformation(it[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let it=0;it<x.length;it++){const J=v[it],dt=x[it];J!==null&&dt!==void 0&&dt.update(J,Z,c||o)}rt&&rt(W,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),m=null}const Ut=new rm;Ut.setAnimationLoop(Tt),this.setAnimationLoop=function(W){rt=W},this.dispose=function(){}}}const vs=new ki,eS=new Ee;function nS(e,t){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,em(e)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(g.envMap.value=x,vs.copy(v),vs.x*=-1,vs.y*=-1,vs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(vs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=x*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iS(e,t,n,i){let s={},r={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;i.uniformBlockBinding(w,v)}function c(w,x){let v=s[w.id];v===void 0&&(m(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",g));const C=x.program;i.updateUBOMapping(w,C);const S=t.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function h(w){const x=u();w.__bindingPointIndex=x;const v=e.createBuffer(),C=w.__size,S=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,C,S),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=s[w.id],v=w.uniforms,C=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let S=0,E=v.length;S<E;S++){const A=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,y=A.length;M<y;M++){const P=A[M];if(f(P,S,M,C)===!0){const L=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let k=0;for(let q=0;q<I.length;q++){const V=I[q],j=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,e.bufferSubData(e.UNIFORM_BUFFER,L+k,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,L,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(w,x,v,C){const S=w.value,E=x+"_"+v;if(C[E]===void 0)return typeof S=="number"||typeof S=="boolean"?C[E]=S:C[E]=S.clone(),!0;{const A=C[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return C[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function m(w){const x=w.uniforms;let v=0;const C=16;for(let E=0,A=x.length;E<A;E++){const M=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,P=M.length;y<P;y++){const L=M[y],I=Array.isArray(L.value)?L.value:[L.value];for(let k=0,q=I.length;k<q;k++){const V=I[k],j=_(V),H=v%C,nt=H%j.boundary,ot=H+nt;v+=nt,ot!==0&&C-ot<j.storage&&(v+=C-ot),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=j.storage}}}const S=v%C;return S>0&&(v+=C-S),w.__size=v,w.__cache={},this}function _(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function g(w){const x=w.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const w in s)e.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class sS{constructor(t={}){const{canvas:n=q_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const w=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Ni,this.toneMappingExposure=1;const v=this;let C=!1,S=0,E=0,A=null,M=-1,y=null;const P=new Le,L=new Le;let I=null;const k=new Zt(0);let q=0,V=n.width,j=n.height,H=1,nt=null,ot=null;const rt=new Le(0,0,V,j),Tt=new Le(0,0,V,j);let Ut=!1;const W=new sm;let Z=!1,it=!1;const J=new Ee,dt=new Ee,Pt=new D,Ft=new Le,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Pe(){return A===null?H:1}let B=i;function In(T,F){return n.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${_u}`),n.addEventListener("webglcontextlost",$,!1),n.addEventListener("webglcontextrestored",ut,!1),n.addEventListener("webglcontextcreationerror",ct,!1),B===null){const F="webgl2";if(B=In(F,T),B===null)throw In(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Vt,Wt,Rt,ue,Ct,R,b,O,K,Q,Y,Et,lt,ft,jt,tt,mt,Lt,It,gt,Xt,Ot,le,U;function at(){Vt=new cx(B),Vt.init(),Ot=new jy(B,Vt),Wt=new ix(B,Vt,t,Ot),Rt=new Xy(B,Vt),Wt.reverseDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),ue=new dx(B),Ct=new Ry,R=new Yy(B,Vt,Rt,Ct,Wt,Ot,ue),b=new rx(v),O=new lx(v),K=new x2(B),le=new ex(B,K),Q=new hx(B,K,ue,le),Y=new px(B,Q,K,ue),It=new fx(B,Wt,R),tt=new sx(Ct),Et=new Py(v,b,O,Vt,Wt,le,tt),lt=new nS(v,Ct),ft=new Iy,jt=new ky(Vt),Lt=new tx(v,b,O,Rt,Y,f,l),mt=new Vy(v,Y,Wt),U=new iS(B,ue,Wt,Rt),gt=new nx(B,Vt,ue),Xt=new ux(B,Vt,ue),ue.programs=Et.programs,v.capabilities=Wt,v.extensions=Vt,v.properties=Ct,v.renderLists=ft,v.shadowMap=mt,v.state=Rt,v.info=ue}at();const X=new tS(v,B);this.xr=X,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,j,!1))},this.getSize=function(T){return T.set(V,j)},this.setSize=function(T,F,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,j=F,n.width=Math.floor(T*H),n.height=Math.floor(F*H),z===!0&&(n.style.width=T+"px",n.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(V*H,j*H).floor()},this.setDrawingBufferSize=function(T,F,z){V=T,j=F,H=z,n.width=Math.floor(T*z),n.height=Math.floor(F*z),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,F,z,G){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,F,z,G),Rt.viewport(P.copy(rt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Tt)},this.setScissor=function(T,F,z,G){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,F,z,G),Rt.scissor(L.copy(Tt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){Rt.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(T=!0,F=!0,z=!0){let G=0;if(T){let N=!1;if(A!==null){const et=A.texture.format;N=et===Eu||et===Mu||et===Su}if(N){const et=A.texture.type,ht=et===fi||et===Ns||et===Fo||et===Rr||et===xu||et===yu,_t=Lt.getClearColor(),vt=Lt.getClearAlpha(),Dt=_t.r,Bt=_t.g,xt=_t.b;ht?(m[0]=Dt,m[1]=Bt,m[2]=xt,m[3]=vt,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=Dt,_[1]=Bt,_[2]=xt,_[3]=vt,B.clearBufferiv(B.COLOR,0,_))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT),z&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",$,!1),n.removeEventListener("webglcontextrestored",ut,!1),n.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),jt.dispose(),Ct.dispose(),b.dispose(),O.dispose(),Y.dispose(),le.dispose(),U.dispose(),Et.dispose(),X.dispose(),X.removeEventListener("sessionstart",Pd),X.removeEventListener("sessionend",Rd),ds.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=ue.autoReset,F=mt.enabled,z=mt.autoUpdate,G=mt.needsUpdate,N=mt.type;at(),ue.autoReset=T,mt.enabled=F,mt.autoUpdate=z,mt.needsUpdate=G,mt.type=N}function ct(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nt(T){const F=T.target;F.removeEventListener("dispose",Nt),we(F)}function we(T){je(T),Ct.remove(T)}function je(T){const F=Ct.get(T).programs;F!==void 0&&(F.forEach(function(z){Et.releaseProgram(z)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,z,G,N,et){F===null&&(F=xe);const ht=N.isMesh&&N.matrixWorld.determinant()<0,_t=O1(T,F,z,G,N);Rt.setMaterial(G,ht);let vt=z.index,Dt=1;if(G.wireframe===!0){if(vt=Q.getWireframeAttribute(z),vt===void 0)return;Dt=2}const Bt=z.drawRange,xt=z.attributes.position;let Qt=Bt.start*Dt,ce=(Bt.start+Bt.count)*Dt;et!==null&&(Qt=Math.max(Qt,et.start*Dt),ce=Math.min(ce,(et.start+et.count)*Dt)),vt!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,vt.count)):xt!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,xt.count));const de=ce-Qt;if(de<0||de===1/0)return;le.setup(N,G,_t,z,vt);let hn,ne=gt;if(vt!==null&&(hn=K.get(vt),ne=Xt,ne.setIndex(hn)),N.isMesh)G.wireframe===!0?(Rt.setLineWidth(G.wireframeLinewidth*Pe()),ne.setMode(B.LINES)):ne.setMode(B.TRIANGLES);else if(N.isLine){let bt=G.linewidth;bt===void 0&&(bt=1),Rt.setLineWidth(bt*Pe()),N.isLineSegments?ne.setMode(B.LINES):N.isLineLoop?ne.setMode(B.LINE_LOOP):ne.setMode(B.LINE_STRIP)}else N.isPoints?ne.setMode(B.POINTS):N.isSprite&&ne.setMode(B.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ne.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))ne.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Si=N._multiDrawCounts,ie=N._multiDrawCount,Yn=vt?K.get(vt).bytesPerElement:1,qs=Ct.get(G).currentProgram.getUniforms();for(let gn=0;gn<ie;gn++)qs.setValue(B,"_gl_DrawID",gn),ne.render(bt[gn]/Yn,Si[gn])}else if(N.isInstancedMesh)ne.renderInstances(Qt,de,N.count);else if(z.isInstancedBufferGeometry){const bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Si=Math.min(z.instanceCount,bt);ne.renderInstances(Qt,de,Si)}else ne.render(Qt,de)};function se(T,F,z){T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,na(T,F,z),T.side=as,T.needsUpdate=!0,na(T,F,z),T.side=On):na(T,F,z)}this.compile=function(T,F,z=null){z===null&&(z=T),p=jt.get(z),p.init(F),x.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),T!==z&&T.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let ht=0;ht<et.length;ht++){const _t=et[ht];se(_t,z,N),G.add(_t)}else se(et,z,N),G.add(et)}),x.pop(),p=null,G},this.compileAsync=function(T,F,z=null){const G=this.compile(T,F,z);return new Promise(N=>{function et(){if(G.forEach(function(ht){Ct.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){N(T);return}setTimeout(et,10)}Vt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let qn=null;function yi(T){qn&&qn(T)}function Pd(){ds.stop()}function Rd(){ds.start()}const ds=new rm;ds.setAnimationLoop(yi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(T){qn=T,X.setAnimationLoop(T),T===null?ds.stop():ds.start()},X.addEventListener("sessionstart",Pd),X.addEventListener("sessionend",Rd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,A),p=jt.get(T,x.length),p.init(F),x.push(p),dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),W.setFromProjectionMatrix(dt),it=this.localClippingEnabled,Z=tt.init(this.clippingPlanes,it),g=ft.get(T,w.length),g.init(),w.push(g),X.enabled===!0&&X.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&kl(et,F,-1/0,v.sortObjects)}kl(T,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(nt,ot),Yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Yt&&Lt.addToRenderList(g,T),this.info.render.frame++,Z===!0&&tt.beginShadows();const z=p.state.shadowsArray;mt.render(z,T,F),Z===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,N=g.transmissive;if(p.setupLights(),F.isArrayCamera){const et=F.cameras;if(N.length>0)for(let ht=0,_t=et.length;ht<_t;ht++){const vt=et[ht];Id(G,N,T,vt)}Yt&&Lt.render(T);for(let ht=0,_t=et.length;ht<_t;ht++){const vt=et[ht];Ld(g,T,vt,vt.viewport)}}else N.length>0&&Id(G,N,T,F),Yt&&Lt.render(T),Ld(g,T,F);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(v,T,F),le.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],Z===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function kl(T,F,z,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){G&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(dt);const ht=Y.update(T),_t=T.material;_t.visible&&g.push(T,ht,_t,z,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){const ht=Y.update(T),_t=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ft.copy(ht.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(dt)),Array.isArray(_t)){const vt=ht.groups;for(let Dt=0,Bt=vt.length;Dt<Bt;Dt++){const xt=vt[Dt],Qt=_t[xt.materialIndex];Qt&&Qt.visible&&g.push(T,ht,Qt,z,Ft.z,xt)}}else _t.visible&&g.push(T,ht,_t,z,Ft.z,null)}}const et=T.children;for(let ht=0,_t=et.length;ht<_t;ht++)kl(et[ht],F,z,G)}function Ld(T,F,z,G){const N=T.opaque,et=T.transmissive,ht=T.transparent;p.setupLightsView(z),Z===!0&&tt.setGlobalState(v.clippingPlanes,z),G&&Rt.viewport(P.copy(G)),N.length>0&&ea(N,F,z),et.length>0&&ea(et,F,z),ht.length>0&&ea(ht,F,z),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Id(T,F,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ls(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?qr:fi,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const et=p.state.transmissionRenderTarget[G.id],ht=G.viewport||P;et.setSize(ht.z,ht.w);const _t=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(k),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&Lt.render(z);const vt=v.toneMapping;v.toneMapping=Ni;const Dt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Z===!0&&tt.setGlobalState(v.clippingPlanes,G),ea(T,z,G),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let xt=0,Qt=F.length;xt<Qt;xt++){const ce=F[xt],de=ce.object,hn=ce.geometry,ne=ce.material,bt=ce.group;if(ne.side===On&&de.layers.test(G.layers)){const Si=ne.side;ne.side=pn,ne.needsUpdate=!0,Dd(de,z,G,hn,ne,bt),ne.side=Si,ne.needsUpdate=!0,Bt=!0}}Bt===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et))}v.setRenderTarget(_t),v.setClearColor(k,q),Dt!==void 0&&(G.viewport=Dt),v.toneMapping=vt}function ea(T,F,z){const G=F.isScene===!0?F.overrideMaterial:null;for(let N=0,et=T.length;N<et;N++){const ht=T[N],_t=ht.object,vt=ht.geometry,Dt=G===null?ht.material:G,Bt=ht.group;_t.layers.test(z.layers)&&Dd(_t,F,z,vt,Dt,Bt)}}function Dd(T,F,z,G,N,et){T.onBeforeRender(v,F,z,G,N,et),T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,F,z,G,T,et),N.transparent===!0&&N.side===On&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,v.renderBufferDirect(z,F,G,N,T,et),N.side=as,N.needsUpdate=!0,v.renderBufferDirect(z,F,G,N,T,et),N.side=On):v.renderBufferDirect(z,F,G,N,T,et),T.onAfterRender(v,F,z,G,N,et)}function na(T,F,z){F.isScene!==!0&&(F=xe);const G=Ct.get(T),N=p.state.lights,et=p.state.shadowsArray,ht=N.state.version,_t=Et.getParameters(T,N.state,et,F,z),vt=Et.getProgramCacheKey(_t);let Dt=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?O:b).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",Nt),Dt=new Map,G.programs=Dt);let Bt=Dt.get(vt);if(Bt!==void 0){if(G.currentProgram===Bt&&G.lightsStateVersion===ht)return Fd(T,_t),Bt}else _t.uniforms=Et.getUniforms(T),T.onBeforeCompile(_t,v),Bt=Et.acquireProgram(_t,vt),Dt.set(vt,Bt),G.uniforms=_t.uniforms;const xt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(xt.clippingPlanes=tt.uniform),Fd(T,_t),G.needsLights=G1(T),G.lightsStateVersion=ht,G.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.lightProbe.value=N.state.probe,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.directionalShadowMap.value=N.state.directionalShadowMap,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotShadowMap.value=N.state.spotShadowMap,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMap.value=N.state.pointShadowMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Bt,G.uniformsList=null,Bt}function Ud(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Fd(T,F){const z=Ct.get(T);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function O1(T,F,z,G,N){F.isScene!==!0&&(F=xe),R.resetTextureUnits();const et=F.fog,ht=G.isMeshStandardMaterial?F.environment:null,_t=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yr,vt=(G.isMeshStandardMaterial?O:b).get(G.envMap||ht),Dt=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Bt=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),xt=!!z.morphAttributes.position,Qt=!!z.morphAttributes.normal,ce=!!z.morphAttributes.color;let de=Ni;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(de=v.toneMapping);const hn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ne=hn!==void 0?hn.length:0,bt=Ct.get(G),Si=p.state.lights;if(Z===!0&&(it===!0||T!==y)){const Dn=T===y&&G.id===M;tt.setState(G,T,Dn)}let ie=!1;G.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Si.state.version||bt.outputColorSpace!==_t||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==vt||G.fog===!0&&bt.fog!==et||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==tt.numPlanes||bt.numIntersection!==tt.numIntersection)||bt.vertexAlphas!==Dt||bt.vertexTangents!==Bt||bt.morphTargets!==xt||bt.morphNormals!==Qt||bt.morphColors!==ce||bt.toneMapping!==de||bt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,bt.__version=G.version);let Yn=bt.currentProgram;ie===!0&&(Yn=na(G,F,N));let qs=!1,gn=!1,co=!1;const fe=Yn.getUniforms(),ni=bt.uniforms;if(Rt.useProgram(Yn.program)&&(qs=!0,gn=!0,co=!0),G.id!==M&&(M=G.id,gn=!0),qs||y!==T){Rt.buffers.depth.getReversed()?(J.copy(T.projectionMatrix),j_(J),K_(J),fe.setValue(B,"projectionMatrix",J)):fe.setValue(B,"projectionMatrix",T.projectionMatrix),fe.setValue(B,"viewMatrix",T.matrixWorldInverse);const Vi=fe.map.cameraPosition;Vi!==void 0&&Vi.setValue(B,Pt.setFromMatrixPosition(T.matrixWorld)),Wt.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&fe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,gn=!0,co=!0)}if(N.isSkinnedMesh){fe.setOptional(B,N,"bindMatrix"),fe.setOptional(B,N,"bindMatrixInverse");const Dn=N.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),fe.setValue(B,"boneTexture",Dn.boneTexture,R))}N.isBatchedMesh&&(fe.setOptional(B,N,"batchingTexture"),fe.setValue(B,"batchingTexture",N._matricesTexture,R),fe.setOptional(B,N,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",N._indirectTexture,R),fe.setOptional(B,N,"batchingColorTexture"),N._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",N._colorsTexture,R));const ho=z.morphAttributes;if((ho.position!==void 0||ho.normal!==void 0||ho.color!==void 0)&&It.update(N,z,Yn),(gn||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,fe.setValue(B,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ni.envMap.value=vt,ni.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(ni.envMapIntensity.value=F.environmentIntensity),gn&&(fe.setValue(B,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&z1(ni,co),et&&G.fog===!0&&lt.refreshFogUniforms(ni,et),lt.refreshMaterialUniforms(ni,G,H,j,p.state.transmissionRenderTarget[T.id]),qa.upload(B,Ud(bt),ni,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qa.upload(B,Ud(bt),ni,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&fe.setValue(B,"center",N.center),fe.setValue(B,"modelViewMatrix",N.modelViewMatrix),fe.setValue(B,"normalMatrix",N.normalMatrix),fe.setValue(B,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Dn=G.uniformsGroups;for(let Vi=0,Wi=Dn.length;Vi<Wi;Vi++){const Nd=Dn[Vi];U.update(Nd,Yn),U.bind(Nd,Yn)}}return Yn}function z1(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function G1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,z){Ct.get(T.texture).__webglTexture=F,Ct.get(T.depthTexture).__webglTexture=z;const G=Ct.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=z===void 0,G.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const z=Ct.get(T);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,z=0){A=T,S=F,E=z;let G=!0,N=null,et=!1,ht=!1;if(T){const vt=Ct.get(T);if(vt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(vt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(vt.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const xt=T.depthTexture;if(vt.__boundDepthTexture!==xt){if(xt!==null&&Ct.has(xt)&&(T.width!==xt.image.width||T.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ht=!0);const Bt=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?N=Bt[F][z]:N=Bt[F],et=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?N=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[z]:N=Bt,P.copy(T.viewport),L.copy(T.scissor),I=T.scissorTest}else P.copy(rt).multiplyScalar(H).floor(),L.copy(Tt).multiplyScalar(H).floor(),I=Ut;if(Rt.bindFramebuffer(B.FRAMEBUFFER,N)&&G&&Rt.drawBuffers(T,N),Rt.viewport(P),Rt.scissor(L),Rt.setScissorTest(I),et){const vt=Ct.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,z)}else if(ht){const vt=Ct.get(T.texture),Dt=F||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,z||0,Dt)}M=-1},this.readRenderTargetPixels=function(T,F,z,G,N,et,ht){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){Rt.bindFramebuffer(B.FRAMEBUFFER,_t);try{const vt=T.texture,Dt=vt.format,Bt=vt.type;if(!Wt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&z>=0&&z<=T.height-N&&B.readPixels(F,z,G,N,Ot.convert(Dt),Ot.convert(Bt),et)}finally{const vt=A!==null?Ct.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,F,z,G,N,et,ht){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ht!==void 0&&(_t=_t[ht]),_t){const vt=T.texture,Dt=vt.format,Bt=vt.type;if(!Wt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-G&&z>=0&&z<=T.height-N){Rt.bindFramebuffer(B.FRAMEBUFFER,_t);const xt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,xt),B.bufferData(B.PIXEL_PACK_BUFFER,et.byteLength,B.STREAM_READ),B.readPixels(F,z,G,N,Ot.convert(Dt),Ot.convert(Bt),0);const Qt=A!==null?Ct.get(A).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,Qt);const ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Y_(B,ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,xt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,et),B.deleteBuffer(xt),B.deleteSync(ce),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,z=0){T.isTexture!==!0&&(So("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const G=Math.pow(2,-z),N=Math.floor(T.image.width*G),et=Math.floor(T.image.height*G),ht=F!==null?F.x:0,_t=F!==null?F.y:0;R.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,z,0,0,ht,_t,N,et),Rt.unbindTexture()},this.copyTextureToTexture=function(T,F,z=null,G=null,N=0){T.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],F=arguments[2],N=arguments[3]||0,z=null);let et,ht,_t,vt,Dt,Bt,xt,Qt,ce;const de=T.isCompressedTexture?T.mipmaps[N]:T.image;z!==null?(et=z.max.x-z.min.x,ht=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,vt=z.min.x,Dt=z.min.y,Bt=z.isBox3?z.min.z:0):(et=de.width,ht=de.height,_t=de.depth||1,vt=0,Dt=0,Bt=0),G!==null?(xt=G.x,Qt=G.y,ce=G.z):(xt=0,Qt=0,ce=0);const hn=Ot.convert(F.format),ne=Ot.convert(F.type);let bt;F.isData3DTexture?(R.setTexture3D(F,0),bt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),bt=B.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),bt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const Si=B.getParameter(B.UNPACK_ROW_LENGTH),ie=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Yn=B.getParameter(B.UNPACK_SKIP_PIXELS),qs=B.getParameter(B.UNPACK_SKIP_ROWS),gn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,vt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Dt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Bt);const co=T.isDataArrayTexture||T.isData3DTexture,fe=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const ni=Ct.get(T),ho=Ct.get(F),Dn=Ct.get(ni.__renderTarget),Vi=Ct.get(ho.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Wi=0;Wi<_t;Wi++)co&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,N,Bt+Wi),T.isDepthTexture?(fe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.get(F).__webglTexture,N,ce+Wi),B.blitFramebuffer(vt,Dt,et,ht,xt,Qt,et,ht,B.DEPTH_BUFFER_BIT,B.NEAREST)):fe?B.copyTexSubImage3D(bt,N,xt,Qt,ce+Wi,vt,Dt,et,ht):B.copyTexSubImage2D(bt,N,xt,Qt,ce+Wi,vt,Dt,et,ht);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fe?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(bt,N,xt,Qt,ce,et,ht,_t,hn,ne,de.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(bt,N,xt,Qt,ce,et,ht,_t,hn,de.data):B.texSubImage3D(bt,N,xt,Qt,ce,et,ht,_t,hn,ne,de):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,N,xt,Qt,et,ht,hn,ne,de.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,N,xt,Qt,de.width,de.height,hn,de.data):B.texSubImage2D(B.TEXTURE_2D,N,xt,Qt,et,ht,hn,ne,de);B.pixelStorei(B.UNPACK_ROW_LENGTH,Si),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ie),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Yn),B.pixelStorei(B.UNPACK_SKIP_ROWS,qs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gn),N===0&&F.generateMipmaps&&B.generateMipmap(bt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(T,F,z=null,G=null,N=0){return T.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,G=arguments[1]||null,T=arguments[2],F=arguments[3],N=arguments[4]||0),So('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,z,G,N)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,Rt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),n.unpackColorSpace=$t._getUnpackColorSpace()}}class Ya extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class rS extends qe{constructor(t=null,n=1,i=1,s,r,o,a,l,c=bn,h=bn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oS extends Xo{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ff=new Ee,Gh=new fl,ba=new dl,wa=new D;class hi extends cn{constructor(t=new Ae,n=new oS){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Ff.copy(s).invert(),Gh.copy(t.ray).applyMatrix4(Ff);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);wa.fromBufferAttribute(u,g),Nf(wa,g,l,s,t,n,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)wa.fromBufferAttribute(u,m),Nf(wa,m,l,s,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Nf(e,t,n,i,s,r,o){const a=Gh.distanceSqToPoint(e);if(a<n){const l=new D;Gh.closestPointToPoint(e,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class aS extends qe{constructor(t,n,i,s,r,o,a,l,c){super(t,n,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ja extends Ae{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],o=[],a=[],l=[],c=new D,h=new Gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){const f=i+u/n*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ja(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Au extends Ae{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=i/2;let p=0;w(),o===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function w(){const v=new D,C=new D;let S=0;const E=(n-t)/i;for(let A=0;A<=r;A++){const M=[],y=A/r,P=y*(n-t)+t;for(let L=0;L<=s;L++){const I=L/s,k=I*l+a,q=Math.sin(k),V=Math.cos(k);C.x=P*q,C.y=-y*i+g,C.z=P*V,u.push(C.x,C.y,C.z),v.set(q,E,V).normalize(),d.push(v.x,v.y,v.z),f.push(I,1-y),M.push(m++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const y=_[M][A],P=_[M+1][A],L=_[M+1][A+1],I=_[M][A+1];(t>0||M!==0)&&(h.push(y,P,I),S+=3),(n>0||M!==r-1)&&(h.push(P,L,I),S+=3)}c.addGroup(p,S,0),p+=S}function x(v){const C=m,S=new Gt,E=new D;let A=0;const M=v===!0?t:n,y=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;const P=m;for(let L=0;L<=s;L++){const k=L/s*l+a,q=Math.cos(k),V=Math.sin(k);E.x=M*V,E.y=g*y,E.z=M*q,u.push(E.x,E.y,E.z),d.push(0,y,0),S.x=q*.5+.5,S.y=V*.5*y+.5,f.push(S.x,S.y),m++}for(let L=0;L<s;L++){const I=C+L,k=P+L;v===!0?h.push(k,k+1,I):h.push(k+1,k,I),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Au(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Bf=new Ee;class dm{constructor(t,n,i=0,s=1/0){this.ray=new fl(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return Bf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bf),this}intersectObject(t,n=!0,i=[]){return Hh(t,this,i,n),i.sort(kf),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Hh(t[s],this,i,n);return i.sort(kf),i}}function kf(e,t){return e.distance-t.distance}function Hh(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){const r=e.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],t,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_u}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_u);const Ps={pinkGold:{id:"pinkGold",name:"粉金星河",swatch:"linear-gradient(135deg, #f9dda0 0%, #f3a6d2 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.35,1.85,.96],[2.15,1.18,1.72],[3.15,2.86,3],[1.65,.78,1.32],[3.65,2.85,1.65]],starBody:[3.55,2.26,.75],starCore:[9.5,8.6,6.8],skyBase:[.006,.004,.006],skyGlow:[.015,.007,.005],floorHaze:[.03,.015,.008],ribbonColor:[2.75,2.18,2.52],textColor:"#f7e4f0",textShadow:"0 1px 2px #000, 0 0 6px #f5c9e9, 0 0 18px #e79abc",sparkColors:[[3.8,2.8,1.4],[3.6,2.1,2.9],[4.2,3.9,3.5]]},auroraIce:{id:"auroraIce",name:"冰蓝极光",swatch:"linear-gradient(135deg, #a8f5ff 0%, #6d9bff 100%)",accent:"#9eeeff",accentSoft:"rgba(158, 238, 255, 0.24)",palette:[[1.35,2.3,2.85],[.95,2.35,2.05],[2.85,3.15,3.45],[.68,1.28,2.15],[2.6,3.55,3.85]],starBody:[1.65,2.85,3.85],starCore:[8.4,9.5,10.2],skyBase:[.003,.006,.011],skyGlow:[.005,.013,.02],floorHaze:[.008,.022,.036],ribbonColor:[1.85,2.85,3.35],textColor:"#e4f6ff",textShadow:"0 1px 2px #000, 0 0 6px #9ae8ff, 0 0 18px #58a6ff",sparkColors:[[1.9,3.4,4.1],[1.6,3.8,3.1],[3.8,4.1,4.4]]},classicEmerald:{id:"classicEmerald",name:"经典绿金",swatch:"linear-gradient(135deg, #f8d47b 0%, #37b874 100%)",accent:"#f8d47b",accentSoft:"rgba(248, 212, 123, 0.24)",palette:[[2.55,2,.88],[.82,2.05,1.18],[3.15,2.95,2.35],[.48,1.38,.76],[3.65,1.72,1.15]],starBody:[3.65,2.35,.72],starCore:[9.8,8.9,6.5],skyBase:[.004,.007,.005],skyGlow:[.007,.015,.008],floorHaze:[.02,.024,.009],ribbonColor:[2.95,2.48,1.48],textColor:"#fdf2d6",textShadow:"0 1px 2px #000, 0 0 6px #f6d37b, 0 0 18px #d78a35",sparkColors:[[3.9,2.9,1.1],[1.6,3.3,1.9],[4,2,1.4]]},violetNebula:{id:"violetNebula",name:"紫罗兰星云",swatch:"linear-gradient(135deg, #c9a0ff 0%, #ff7ec9 100%)",accent:"#dbb6ff",accentSoft:"rgba(219, 182, 255, 0.24)",palette:[[1.92,1.42,2.75],[2.32,1.15,2.38],[3.12,2.76,3.45],[1.18,.72,2.05],[2.65,2.35,3.95]],starBody:[2.85,2.05,3.65],starCore:[9.4,8.8,10.2],skyBase:[.006,.004,.011],skyGlow:[.013,.006,.021],floorHaze:[.022,.01,.032],ribbonColor:[2.58,1.92,3.15],textColor:"#f3e7ff",textShadow:"0 1px 2px #000, 0 0 6px #d6a4ff, 0 0 18px #a15eff",sparkColors:[[3.2,2.1,4.2],[3.8,1.9,3.3],[4.1,3.8,4.5]]}},lS=["classicEmerald","pinkGold","auroraIce","violetNebula"],Ta={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.3,scaleMobile:.2,maxDpr:1.25,maxDim:1600,sizeBoost:1.14},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},Ze=Math.PI*2,Bo=9.5,Rs=.88,cS=4.85,Cu=3.72,gr=512,fc=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47"],Qa=(e,t,n)=>Math.max(t,Math.min(n,e)),xn=e=>{const t=Qa(e,0,1);return t*t*(3-2*t)};function hS(){const e=new Float32Array(gr*fc.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");fc.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<gr;o++){const a=t.getPointAtLength(r*o/(gr-1)),l=(s*gr+o)*4;e[l]=a.x*.01,e[l+1]=-a.y*.01}});const n=new rS(e,gr,fc.length,zn,ci);return n.needsUpdate=!0,n}let pc=class{constructor(t=2026){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,n=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+n*Math.sqrt(-2*Math.log(i))*Math.cos(Ze*s)}pick(t,n){if(!n)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=n[s],i<=0)return t[s];return t[t.length-1]}};function kn(e,t=0){const n=Math.max(0,1-e),i=Cu*Math.pow(n,.9),s=Ze*cS*e+.35+t,r=Rs+(Bo-Rs)*e;return[i,s,r]}function Eo(e){const t=Math.max(0,1-e),n=.32+.095*Math.pow(Math.sin(e*Ze*2.4+.6),2);return Math.min(n*Math.sqrt(t),.72*(Bo-Rs)/.9*t)}const ws=1600,ar=(()=>{const e=new Float64Array(ws+1),[t,n,i]=kn(0);let s=[t*Math.cos(n),i,t*Math.sin(n)],r=0;for(let o=1;o<=ws;o++){const[a,l,c]=kn(o/ws),h=[a*Math.cos(l),c,a*Math.sin(l)];r+=Math.hypot(h[0]-s[0],h[1]-s[1],h[2]-s[2]),e[o]=r,s=h}return e})();function Aa(e,t=0,n=1){let i=Math.max(0,Math.floor(t*ws)),s=Math.min(ws,Math.ceil(n*ws));const r=e.between(ar[i],ar[s]);for(;i+1<s;){const a=i+s>>1;ar[a]<r?i=a:s=a}const o=Math.max(1e-9,ar[s]-ar[i]);return Qa((i+(r-ar[i])/o)/ws,t,n)}const uS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_rootColor;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec; // x: 主色调索引(0..4), y: 亮度增益, z: 辅助色混合权重
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

vec3 resolveRoleColor(float role, float secondaryBlend, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 base = c0;
  if (idx == 1) base = u_palette[1];
  else if (idx == 2) base = u_palette[2];
  else if (idx == 3) base = u_palette[3];
  else if (idx == 4) base = u_palette[4];

  base = mix(base, c0, secondaryBlend * 0.45);
  float crown = smoothstep(7.4, 9.4, yPos);
  return mix(base, c0 * 1.18 + vec3(0.25, 0.16, 0.04), crown * 0.36);
}

void main() {
  int kind = int(aKind + 0.5);
  bool treeBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || kind == 15 || kind == 16 || kind == 17 || (kind == 10 && position.y >= 0.4);
  if (!u_treeVisible && (treeBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec3 pTree = position;

  // 1. 树体模式动态（Y-up）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y - u_time * aSpeed + 38.0, 29.0) - 4.0;
    pTree.x += sin(u_time * 0.39 + aPhase) * 0.85;
    pTree.z += cos(u_time * 0.28 + aPhase * 0.81) * 0.48;
  } else if (kind == 1 || kind == 2 || kind == 3 || kind == 7 || kind == 8 || kind == 10 || kind == 11
    || kind == 15 || kind == 16 || kind == 17) {
    float spin = u_time * ((pTree.y < 0.40) ? 0.014 : 0.065);
    pTree.xz = rot2(pTree.xz, spin);
    float taper = clamp((9.50 - pTree.y) / 2.5, 0.0, 1.0);
    pTree.xz += 0.012 * taper * vec2(sin(u_time * 1.2 + aPhase), cos(u_time * 1.1 + aPhase));
  } else if (kind == 0 || kind == 13 || kind == 14) {
    pTree.xz = rot2(pTree.xz, u_time * 0.014);
    if (kind == 14) {
      pTree.y += 0.13 * sin(u_time * aSpeed + aPhase);
      pTree.xz += 0.18 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
    }
  }

  // 2. 开场自底向上螺旋生长动画
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.22, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(0.06, 1.0, floorP), (1.0 - floorP) * 2.1);
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float h = clamp((position.y - 0.5) / 9.2, 0.0, 1.0);
      float front = smoothstep(0.14, 0.78, u_intro);
      float appear = smoothstep(h - 0.07, h + 0.06, front * 1.07);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.xz = rot2(pTree.xz * mix(1.42, 1.0, appear), (1.0 - appear) * 1.9);
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.35, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.35 * (1.0 - smoothstep(0.76, 0.92, u_intro));
    }
  }

  // 仅树身粒子重组。数字随相机朝向排列，保留薄薄一层景深。
  float digitAmount = 0.0;
  float sparkle = 0.0;
  if (u_countdown >= 0.0 && treeBody) {
    float phase = min(u_countdown, 2.999);
    int digit = int(phase);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391);
    int sampleId = int(seed * ${gr}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float scale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float spreadRadius = 0.069 * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.7);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.48;
    vec3 digitPos = vec3(0.0, 5.43, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 3. 树 <-> 星云 平滑变形（u_scatter <= 0.001 时直接走快速路径跳过星云运算）
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      // 星云散开态只保留 75% 粒子，兼顾通透美感与高帧率
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.16, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 4. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 13.0;
    float band = exp(-pow((dist - waveRadius) * 0.72, 2.0));
    float env = exp(-u_pulseAge * 1.45) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.36;
    v_rippleBoost += wave * 1.55;
  }

  // 4b. 丝带粒子同步流光脉冲
  if ((kind == 1 || kind == 2) && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp((pTree.y - 0.55) / 9.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.155);
    float c2 = fract(u_time * 0.155 + 0.5);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float d2 = hNorm - c2;
    if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 28.0 : 10.5), 2.0));
    float w2 = exp(-pow(d2 * (d2 > 0.0 ? 28.0 : 10.5), 2.0)) * 0.65;
    float cometBoost = (w1 + w2) * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
    v_rippleBoost += cometBoost * (kind == 2 ? 0.92 : 0.52);
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.36;
  else if (kind == 13) sz *= 1.15;
  else if (kind == 1) sz *= 1.12;
  else if (kind == 5) sz *= 1.25;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.55, v_rippleBoost * 0.30);

  float maxSize = (kind == 6) ? 96.0
    : ((kind == 12) ? 52.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, p.y) * aColorSpec.y * introFade;

  // 树根与底座核心固定为深黄色，切换任何主题都不变色
  float rootness = 0.0;
  if (kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11 || kind == 15 || kind == 16 || kind == 17) {
    rootness = 1.0 - smoothstep(0.85, 2.6, position.y);
  } else if (kind == 0) {
    rootness = (1.0 - smoothstep(3.2, 8.5, length(position.xz))) * 0.85;
  } else if (kind == 6) {
    rootness = 1.0;
  } else if (kind == 10 || kind == 13 || kind == 14) {
    rootness = (1.0 - smoothstep(0.30, 0.9, position.y)) * 0.75;
  }
  if (rootness > 0.001) {
    col = mix(col, u_rootColor * (0.55 + 0.45 * aColorSpec.y), rootness * 0.92);
  }

  // 利用 modelViewMatrix 第 2 列 + 第 4 列直接求轴心 clip.w，避免额外矩阵乘法
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.48 + 0.52 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.78 + 0.22 * smoothstep(-0.65, 0.65, facing), 1.0, morph * 0.65);
  }

  // 大气透视：远端粒子略暗并向主题夜空色调融合，增强空间纵深感
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 8.0) / 28.0, 0.0, 1.0);
    float depthAtten = mix(1.12, 0.72, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.82 + u_skyAtmo * 14.0;
    col = mix(col, atmoTint, depthNorm * 0.22) * depthAtten;
  }

  // 保留树脚内六圈光纹，外盘和画面底缘的星尘柔和渐暗。
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(6.8, 13.0, length(position.xz));
    float foreground = smoothstep(0.35, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.32 + 0.14 * foreground) * (1.0 - morph);
  }
  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 8.0);
    vec3 gold = vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.18 + 3.0 * glint), digitLight);
    float digitSize = mix(2.25, 6.7, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,dS=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.84 + 0.16 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  // 高占比圆点粒子的快速合并路径（避免深层分支发散）
  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 18.0 : ((v_kind == 0) ? 15.0 : 13.0);
    float haloK = (v_kind == 8) ? 0.045 : ((v_kind == 1) ? 0.035 : 0.018);
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.8);
    if (v_kind == 1) gain = 0.34;
    else if (v_kind == 2) gain = 0.38;
    else if (v_kind == 3) gain = 0.42;
    else if (v_kind == 8) gain = 0.33;
    else if (v_kind == 13) gain = 0.72;
    else if (v_kind == 14) gain = 0.76;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.32, 0.63, abs(q.x) + 0.80 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.82 ? diamond : exp(-rr * 9.0);
    glow = 0.60 * exp(-rr * 10.0) + 0.18 * shape;
    gain = 0.58;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.20 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.12;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 9.0) + 0.07 * exp(-rr * 2.7);
    pulse = 0.80 + 0.20 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.80;
  } else if (v_kind == 12) {
    glow = 0.25 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.45;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.75;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.95) * 0.50 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.12 + v_color * 0.72) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,bo=[[0,1],[.27038122,.37214782],[.95105652,.30901699],[.43748599,-.14214782],[.58778525,-.80901699],[0,-.46],[-.58778525,-.80901699],[-.43748599,-.14214782],[-.95105652,.30901699],[-.27038122,.37214782]],fm=5.1,tl=2.15,Vh=.83,pm=224,Of=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 p = mix(position, vec3(0.0, ${fm}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * ${tl} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${pm}.0);
}
`,zf=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star5_sdf(vec2 p) {
  const vec2 v[10] = vec2[10](
    ${bo.map(([e,t])=>`vec2(${e.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Vh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 10; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 10];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Vh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${tl};
  float sd = star5_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float center = exp(-dot(p, p) * 6.0);
  vec3 body = mix(u_starBody, u_starCore, center) * coverage;

  float r = length(p);
  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.12) * 2.0)), 18.0) * exp(-r * 1.45);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.08 + 0.785398) * 2.0)), 26.0) * exp(-r * 1.95) * 0.58;
  float flare = exp(-abs(p.y) * 22.0) * exp(-abs(p.x) * 1.35) * (0.28 + 0.06 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.60, 2.10, r)) * (1.0 - smoothstep(1.70, 2.10, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 7.0) * (1.0 - coverage) * 0.34;
  vec3 glow = (u_starBody * 0.36 + vec3(0.14)) * halo;
  glow += (u_starCore * 0.11) * exp(-dot(p, p) * 3.0) * (1.0 - coverage);
  glow += (u_starBody * 0.24 + u_starCore * 0.08) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.14 + u_starBody * 0.22) * flare;
  glow *= edgeFade;
  float pulse = (0.96 + 0.04 * sin(u_time * 1.7)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,fS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

uniform float u_scatter;
out vec2 v_lightDir;
out float v_warmth;
out float v_defocus;
out float v_rot;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.24 + sin(u_time * 0.19) * 0.7;
  p.y = mod(position.y - u_time * aSpeed + 30.0, 24.0) - 2.5;
  p.x = mod(position.x + drift * (0.6 + aSpeed * 0.3) + sin(u_time * 0.48 + aPhase) * 1.15 + 14.0, 28.0) - 14.0;
  p.z = position.z + cos(u_time * 0.36 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  // 树冠近似为锥面，用相机空间的方向照亮面向树的一侧。
  float treeY = clamp(p.y, ${Rs}, ${Bo});
  float radius = ${Cu} * (1.0 - (treeY - ${Rs}) / (${Bo} - ${Rs}));
  float gap = length(vec2(max(length(p.xz) - radius, 0.0), p.y - treeY));
  v_warmth = (1.0 - smoothstep(0.5, 7.0, gap)) * (1.0 - u_scatter)
    * smoothstep(0.4, 0.86, u_intro);
  vec3 toTree = mat3(modelViewMatrix) * (vec3(0.0, treeY, 0.0) - p);
  v_lightDir = toTree.xy / max(length(toTree.xy), 0.5);
  v_defocus = 1.0 - smoothstep(8.0, 13.0, clip.w);

  float wrapFade = smoothstep(-2.3, 0.4, p.y)
    * (1.0 - smoothstep(18.5, 21.3, p.y))
    * smoothstep(3.5, 7.5, clip.w);
  float introFade = smoothstep(0.18, 0.55, u_intro);
  v_alpha = wrapFade * introFade * (1.0 - smoothstep(12.5, 14.0, abs(p.x)));
  v_rot = aPhase + u_time * aSpin;
  v_phase = aPhase;

  gl_PointSize = clamp(aSize / max(clip.w, 0.1), 0.016, 0.078) * u_pixelScale;
}
`,pS=`
uniform float u_time;
uniform vec3 u_tint;

in vec2 v_lightDir;
in float v_warmth;
in float v_defocus;
in float v_rot;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float snowflakeCrystal(vec2 q) {
  float r = length(q);
  float a = atan(q.y, q.x);
  const float SECTOR = 1.04719755;
  a = abs(mod(a + 0.5 * SECTOR, SECTOR) - 0.5 * SECTOR);
  vec2 w = r * vec2(cos(a), sin(a));

  // 同一片雪花的六条主轴共享分枝比例，枝梢逐渐收细。
  float growth = 0.5 + 0.5 * cos(v_phase * 3.0);
  vec2 branch = vec2(0.5, 0.8660254);
  vec2 base = vec2(0.34 + 0.06 * growth, 0.0);
  vec2 fork = base + branch * (0.14 + 0.035 * growth);
  float d = sdSeg(w, vec2(0.0), vec2(0.87, 0.0)) - mix(0.045, 0.016, r);
  d = min(d, sdSeg(w, vec2(0.17, 0.0), vec2(0.1275, 0.0736)) - 0.019);
  d = min(d, sdSeg(w, base, base + branch * (0.23 + 0.07 * growth)) - 0.024);
  d = min(d, sdSeg(w, fork, fork + vec2(0.10, 0.0)) - 0.013);
  d = min(d, sdSeg(w, vec2(0.58, 0.0), vec2(0.58, 0.0) + branch * (0.23 - 0.06 * growth)) - 0.021);
  d = min(d, sdSeg(w, vec2(0.73, 0.0), vec2(0.79, 0.104)) - 0.016);
  return d;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  float c = cos(v_rot);
  float s = sin(v_rot);
  // 冰晶随风轻轻倾斜，反光沿晶面移动。
  float tilt = sin(v_phase + u_time * (0.58 + 0.15 * cos(v_phase)));
  vec2 q = mat2(c, -s, s, c) * uv;
  q.x /= 1.0 - 0.29 * tilt * tilt;

  float d = snowflakeCrystal(q);
  float aa = 0.65 * length(dFdx(q)) + 0.054 * v_defocus;
  float crystal = 1.0 - smoothstep(-aa, aa, d);
  float glint = 1.0 - smoothstep(0.0, 0.30, abs(dot(uv, vec2(0.8, -0.6)) - tilt));
  float halo = exp(-max(d, 0.0) * 21.0) * 0.12;
  float mask = 1.0 - smoothstep(0.90, 1.0, r);
  vec3 frost = mix(vec3(0.82, 0.93, 1.0), u_tint, 0.12);
  float facing = dot(vec2(uv.x, -uv.y), v_lightDir);
  float warm = v_warmth * smoothstep(-0.48, 0.52, facing);
  vec3 ice = mix(frost, vec3(1.0, 0.78, 0.43), warm);
  vec3 light = ice * (crystal * (0.55 + 0.30 * warm) + halo) + vec3(0.30 * crystal * glint);
  fragColor = vec4(light * mask * v_alpha * (1.0 - 0.24 * v_defocus), 1.0);
}
`;class mS{constructor(t){this.particleCount=0,this.group=new Fi,this.geometry=new Ae,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(u=>new D(u[0],u[1],u[2]))},u_skyAtmo:{value:new D(...t.skyGlow)},u_starCore:{value:new D(...t.starCore)},u_pulseOrigin:{value:new D(0,4.6,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0},u_rootColor:{value:new D(1.62,1.05,.22)}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:uS,fragmentShader:dS,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.points=new hi(this.geometry,this.material),this.points.frustumCulled=!1,this.starGeometry=new Ae,this.starGeometry.setAttribute("position",new ge([0,9.93,0],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starBody:{value:new D(...t.starBody)},u_starCore:{value:new D(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new _e({glslVersion:Gn,uniforms:this.starUniforms,vertexShader:Of,fragmentShader:zf,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.starPoints=new hi(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this._starHitPoint=new D,this.starDepthPoints=new hi(this.starGeometry,new _e({glslVersion:Gn,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:Of,fragmentShader:zf,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const n=new pc(992026),i=19,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i),l=new Float32Array(i);for(let u=0;u<i;u++)s[u*3]=n.between(-13.5,13.5),s[u*3+1]=n.between(-2,21.5),s[u*3+2]=n.between(-7,10.5),r[u]=n.between(.76,1.4),o[u]=n.between(0,Ze),a[u]=n.between(.52,.98),l[u]=(n.rand()<.5?-1:1)*n.between(.16,.4);this.bigSnowGeometry=new Ae,this.bigSnowGeometry.setAttribute("position",new Ht(s,3)),this.bigSnowGeometry.setAttribute("aSize",new Ht(r,1)),this.bigSnowGeometry.setAttribute("aPhase",new Ht(o,1)),this.bigSnowGeometry.setAttribute("aSpeed",new Ht(a,1)),this.bigSnowGeometry.setAttribute("aSpin",new Ht(l,1));const c=t.palette[2],h=Math.max(1,c[0],c[1],c[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_tint:{value:new D(c[0]/h,c[1]/h,c[2]/h)}},this.bigSnowMaterial=new _e({glslVersion:Gn,uniforms:this.bigSnowUniforms,vertexShader:fS,fragmentShader:pS,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.bigSnowPoints=new hi(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}rebuild(t,n=1.14){const i=new pc(2026),s=new pc(8202026),r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=x=>Math.max(1,Math.round(x*t)),f=(x,v,C,S,E)=>{if(S===4||S===5||S===12)return[x,v,C];const A=Math.atan2(C,x)+E.normal(0,.65)+v*.22,M=S===0||S===13||S===14?E.between(6.5,19.5):E.between(3.2,13.8),y=E.between(-.68,.78),P=4.6+Math.sin(y)*M*.68+E.normal(0,.45),L=Math.cos(y)*M;return[L*Math.cos(A),P,L*Math.sin(A)]},m=(x,v,C,S,E,A,M,y,P=0,L=i)=>{r.push(x,v,C);const[I,k,q]=f(x,v,C,y,L);o.push(I,k,q),a.push(S,E,A),l.push(M),c.push(L.between(0,Ze)),h.push(y),u.push(P)},_=[2,2.7,3.5,4.4,5.4,6.5,7.7,9,10.4,11.9,13.5,15.3],g=_.map(x=>Math.pow(x,.8)),p=g.reduce((x,v)=>x+v,0),w=()=>{let x=i.rand()*p;for(let v=0;v<_.length;v++)if(x-=g[v],x<=0)return v;return _.length-1};for(let x=0;x<d(65e3);x++){const v=_[w()],C=i.between(0,Ze);let S=v+.075*Math.sin(3*C+v*.8)+.04*Math.sin(7*C-v)+i.normal(0,.1+v*.016);const E=xn((S-10.5)/6.5);S+=.1*Math.pow(Math.max(0,S-10),2);const A=i.pick([0,1,2],[.46,.34,.2]),M=i.between(.45,.95)*(1-E);m(S*Math.cos(C),i.normal(.02,.04),S*Math.sin(C),A,M,.25,i.between(.045,.095),0)}for(let x=0;x<d(48e3);x++){let v=Math.sqrt(i.between(4,275.56000000000006));const C=i.between(0,Ze),S=xn((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const E=i.pick([0,1,3],[.44,.32,.24]),A=i.between(.25,.72)*(1-S);m(v*Math.cos(C),i.normal(.01,.05),v*Math.sin(C),E,A,.18,i.between(.044,.096),0)}for(let x=0;x<d(24e3);x++){const v=i.int(4);let C=i.between(2.5,16);const S=v*Math.PI/2+C*.33+i.normal(0,.1),E=i.between(.28,.8)*(1-xn((C-10.5)/6.5));C+=.1*Math.pow(Math.max(0,C-10),2);const A=v===1?1:0;m(C*Math.cos(S),i.normal(.04,.035),C*Math.sin(S),A,E,.2,i.between(.05,.102),0)}for(let x=0;x<d(4200);x++){let v=Math.sqrt(i.between(6.25,256));const C=i.between(0,Ze),S=1-xn((v-10.5)/6.5);v+=.1*Math.pow(Math.max(0,v-10),2);const E=i.pick([4,0,1],[.45,.29,.26]);m(v*Math.cos(C),i.between(.03,.12),v*Math.sin(C),E,1.15*S,.2,i.between(.094,.21),7)}for(let x=0;x<d(800);x++){const v=Math.abs(i.normal(.2,.11)),C=i.between(0,Ze);m(v*Math.cos(C),i.normal(.4,.18),v*Math.sin(C),0,i.between(.9,1.25),.1,i.between(.055,.11),7)}m(0,.35,0,0,.55,0,1.45,6),m(0,.39,0,0,1.05,.2,.52,6);for(let x=0;x<d(5e4);x++){const v=Aa(i),[C,S,E]=kn(v),A=Eo(v),y=i.between(-1,1)*A,P=-.9*Cu/(Bo-Rs)*Math.pow(Math.max(.001,1-v),-.1),L=C+y*-.38+i.normal(0,.032*Math.sqrt(1-v)+.002),I=S+i.normal(0,.024),k=E+y*(1-P*.04)+i.normal(0,.025*Math.sqrt(1-v)+.002),q=i.pick([1,0,2],[.56,.28,.16]),V=i.between(.48,.96)*(.45+.55*xn(v/.14));m(L*Math.cos(I),k,L*Math.sin(I),q,V,.25,i.between(.045,.095),1)}for(let x=0;x<d(18e3);x++){const v=Aa(i),[C,S,E]=kn(v),A=Eo(v),M=[-.75,-.28,.33,.78][i.int(4)]+i.normal(0,.11),y=C-M*A*.38+i.normal(0,.022*Math.sqrt(1-v)+.001),P=E+M*A+i.normal(0,.017*Math.sqrt(1-v)+.001),L=i.between(.85,1.15)*(.4+.6*xn(v/.12));m(y*Math.cos(S),P,y*Math.sin(S),2,L,.3,i.between(.048,.092),2)}for(let x=0;x<d(2e4);x++){const v=Aa(i,0,.94),[C,S,E]=kn(v),A=Math.pow(i.rand(),.6),M=(.28+.42*(1-v))*A,y=C+M*.2+i.normal(0,.12*Math.sqrt(1-v)),P=S+i.normal(0,.023),L=E-M+i.normal(0,.1*Math.sqrt(1-v)),I=i.pick([1,3,0],[.45,.4,.15]);m(y*Math.cos(P),L,y*Math.sin(P),I,i.between(.35,.85),.15,i.between(.042,.095),8)}for(let x=0;x<d(2e3);x++){const v=Aa(i,.81,1),[C,S,E]=kn(v,Math.PI),A=Eo(v),M=E+i.between(-.5,.5)*A,y=C+i.normal(0,.014*Math.sqrt(1-v)),P=.85*xn((v-.81)/.075);m(y*Math.cos(S),M,y*Math.sin(S),0,P,.25,i.between(.048,.087),2)}for(let x=0;x<d(25e3);x++){const v=Math.pow(i.rand(),1.25)*.96,[C,,S]=kn(v),E=i.between(0,Ze),A=C*Math.sqrt(i.between(.035,1)),M=i.pick([1,3,0],[.46,.38,.16]);m(A*Math.cos(E),S,A*Math.sin(E),M,i.between(.32,.82),.15,i.between(.04,.096),3)}for(let x=0;x<d(650);x++){const v=Math.pow(i.rand(),1.45)*.93,[C,,S]=kn(v),E=i.between(0,Ze),A=C*Math.sqrt(i.between(.04,.96)),M=i.pick([2,4,1,0],[.33,.31,.28,.08]),y=i.rand()<.055?i.between(.34,.44):i.between(.16,.33);m(A*Math.cos(E),S,A*Math.sin(E),M,1.15,.2,y,11,i.between(.15,.8))}for(let x=0;x<d(160);x++){const v=Math.pow(i.rand(),1.25)*.92,[C,,S]=kn(v),E=C*i.between(.45,1.03),A=i.between(0,Ze),M=i.pick([2,4,0]);m(E*Math.cos(A),S,E*Math.sin(A),M,1.35,.25,i.between(.33,.6),10,i.between(.2,1.3))}for(let x=0;x<d(140);x++){const v=i.between(3.5,15),C=i.between(0,Ze),S=i.pick([4,0,1],[.45,.3,.25]);m(v*Math.cos(C),i.between(.05,.18),v*Math.sin(C),S,1.2,.2,i.between(.24,.48),10,i.between(.2,1.2))}for(let x=0;x<d(110);x++){const v=Math.pow(i.rand(),1.15)*.9+.03,[C,S,E]=kn(v),A=Eo(v),M=S+i.normal(0,.03),y=C+A*i.between(.62,.98),P=y*Math.cos(M),L=y*Math.sin(M),I=i.between(.15,.3),k=i.between(.26,.58),q=E-k-I,V=i.pick([4,1,2],[.5,.28,.22]),j=i.between(.95,1.38),H=.006;for(let rt=0;rt<6;rt++){const Tt=rt/5;m(P+i.normal(0,.008),E-k*Tt,L+i.normal(0,.008),2,j*.9,.2,.04,16)}for(let rt=0;rt<64;rt++){const Tt=i.int(6),Ut=i.between(-1,1),W=i.between(-1,1);let Z=Ut,it=W,J=1;Tt===1?J=-1:Tt===2?(it=1,J=W):Tt===3?(it=-1,J=W):Tt===4?(Z=1,J=W):Tt===5&&(Z=-1,J=W),m(P+Z*I+i.normal(0,H),q+it*I+i.normal(0,H),L+J*I+i.normal(0,H),V,j,.25,i.between(.05,.085),15)}for(let rt=0;rt<30;rt++){const Tt=i.rand()<.55,Ut=i.between(-1,1),W=i.between(-1,1);let Z,it,J;if(Tt){const dt=i.int(4);dt===0?(Z=1,it=Ut,J=0):dt===1?(Z=-1,it=Ut,J=0):dt===2?(Z=0,it=Ut,J=1):(Z=0,it=Ut,J=-1)}else{const dt=i.int(4);dt===0?(Z=1,it=0,J=W):dt===1?(Z=-1,it=0,J=W):dt===2?(Z=W,it=0,J=1):(Z=W,it=0,J=-1)}m(P+Z*I+i.normal(0,H),q+it*I+i.normal(0,H),L+J*I+i.normal(0,H),2,j*1.15,.2,i.between(.045,.07),16)}const nt=q+I,ot=I*.46;for(let rt=0;rt<16;rt++){if(rt<2){m(P+i.normal(0,.01),nt+.02+i.normal(0,.01),L+i.normal(0,.01),4,j*1.2,.2,.075,17);continue}const Tt=rt%2===0?1:-1,Ut=rt/14*Ze,W=Math.cos(Ut)*ot,Z=Math.sin(Ut)*ot*.62,it=Math.sin(Ut)*ot*.3+ot*.22;m(P+Tt*I*.42+W*.9,nt+it,L+Z,4,j*1.2,.2,i.between(.045,.065),17)}}for(let x=0;x<d(14e3);x++){const v=i.pick([0,2,1],[.43,.32,.25]);m(i.between(-45,45),i.between(-7,33),i.between(-45,45),v,i.between(.45,1.15),.15,i.between(.09,.216),4)}for(let x=0;x<d(3200);x++){const v=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-18,18),i.between(-4,27),i.between(-18,18),v,i.between(.68,1.25),.2,i.between(.1125,.275),5,i.between(.45,1.15))}for(let x=0;x<d(65);x++){const v=i.pick([0,2,1],[.42,.32,.26]);m(i.between(-16,16),i.between(-3,20),i.between(-10,12),v,.26,.15,i.between(.5,1.12),12,i.between(.35,.85))}for(let x=0;x<d(1e4);x++){let v=Math.sqrt(s.between(14.44,272.25));const C=s.between(0,Ze),S=s.between(.65,1.15)*(1-xn((v-10.5)/6.5));v+=.1*Math.pow(Math.max(0,v-10),2);const E=s.pick([4,2,1],[.44,.3,.26]);m(v*Math.cos(C),s.between(.025,.1),v*Math.sin(C),E,S,.2,s.between(.105,.22),13,0,s)}for(let x=0;x<d(4800);x++){const v=Math.sqrt(s.between(49,484)),C=s.between(0,Ze),S=-Math.log(Math.max(1e-7,s.rand()))+.08,E=(1-xn((v-10)/13))*Math.exp(-S*.13),A=s.pick([0,2,1],[.45,.3,.25]);m(v*Math.cos(C),S,v*Math.sin(C),A,E*s.between(.38,.82),.15,s.between(.085,.205),14,s.between(.2,.65),s)}return this.particleCount=r.length/3+1,this.uniforms.u_densityNormalizer.value=Qa(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=n,this.geometry.setAttribute("position",new ge(r,3)),this.geometry.setAttribute("aScatterPos",new ge(o,3)),this.geometry.setAttribute("aColorSpec",new ge(a,3)),this.geometry.setAttribute("aSize",new ge(l,1)),this.geometry.setAttribute("aPhase",new ge(c,1)),this.geometry.setAttribute("aKind",new ge(h,1)),this.geometry.setAttribute("aSpeed",new ge(u,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=hS())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,n,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=n,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-xn(o/.58)*(1-xn(s))*(1-a),this.bigSnowUniforms.u_time.value=n,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,n,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(n),this.starUniforms.u_starCore.value.copy(i);const r=t[2],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,n,i,s,r,o){const a=this.starUniforms,l=xn((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0);c.y=Cs.lerp(c.y,fm,xn(a.u_scatter.value)),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const h=-c.z;if(h<t.near||h>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const u=l*(1+.34*Math.sin(Math.PI*l)),d=Qa(1.62*tl*a.u_pixelScale.value*u/Math.max(h,.1),2,Math.min(pm,o)),f=tl/(d*Vh),m=(n-c.x)*s*f,_=(i-c.y)*r*f;if(Math.abs(m)>1||Math.abs(_)>1)return 1/0;let g=!1;for(let p=0;p<bo.length;p++){const[w,x]=bo[p],[v,C]=bo[(p+1)%bo.length];x>_!=C>_&&m<w+(v-w)*(_-x)/(C-x)&&(g=!g)}return g?h:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const gS=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;
out float v_facing;

void main() {
  vec3 p = position;
  float a = u_time * 0.065;
  float c = cos(a);
  float s = sin(a);
  p.xz = mat2(c, -s, s, c) * p.xz;

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  v_facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.05), -1.0, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,_S=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;
in float v_facing;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.48, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.14, 0.78, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.06, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 0.80);
  float shimmer = 0.84 + 0.16 * sin(v_progress * 200.0 - u_time * 1.6);
  float envelope = smoothstep(0.0, 0.018, v_progress) * (1.0 - smoothstep(0.97, 1.0, v_progress));
  float depth = 0.48 + 0.52 * smoothstep(-0.65, 0.65, v_facing);

  float leadGlow = exp(-pow((v_progress - ribbonFront) * 18.0, 2.0)) * (1.0 - smoothstep(0.74, 0.86, u_intro));

  float c1 = fract(u_time * 0.155);
  float c2 = fract(u_time * 0.155 + 0.5);
  float d1 = v_progress - c1;
  if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
  float comet1 = exp(-pow(d1 * (d1 > 0.0 ? 34.0 : 11.5), 2.0));

  float d2 = v_progress - c2;
  if (d2 > 0.5) d2 -= 1.0; else if (d2 < -0.5) d2 += 1.0;
  float comet2 = exp(-pow(d2 * (d2 > 0.0 ? 34.0 : 11.5), 2.0)) * 0.72;

  float comet = (comet1 + comet2) * smoothstep(0.85, 1.0, u_intro) * fadeScatter * envelope;

  float intensity = 0.048 * center * shimmer * envelope * fadeScatter * reveal;
  vec3 col = u_ribbonColor * depth * intensity
           + u_ribbonColor * leadGlow * center * 0.18
           + (u_ribbonColor * 0.16 + vec3(0.08, 0.07, 0.05)) * comet * center * depth;

  fragColor = vec4(col, intensity + leadGlow * 0.08 + comet * center * 0.06);
}
`;class vS{constructor(t){this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new D(...t.ribbonColor)}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:gS,fragmentShader:_S,transparent:!0,depthWrite:!1,depthTest:!1,side:On,blending:Vn}),this.mesh=new Xe(this.geometry,this.material),this.mesh.frustumCulled=!1}_buildGeometry(){const n=[],i=[],s=[],r=[];for(let a=0;a<2;a++){const l=n.length/3,c=a*Math.PI;for(let h=0;h<900;h++){const u=h/899,[d,f,m]=kn(u,c),_=Eo(u)*(a===0?1.05:.72),g=Math.cos(f),p=Math.sin(f);for(const w of[-1,1]){const x=d-w*_*.36,v=m+w*_;n.push(x*g,v,x*p),i.push(w),s.push(u)}}for(let h=0;h<899;h++){const u=l+h*2;r.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new Ae;return o.setAttribute("position",new ge(n,3)),o.setAttribute("aEdge",new ge(i,1)),o.setAttribute("aProgress",new ge(s,1)),o.setIndex(r),o}update(t,n,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=n,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ai=600,xS=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,yS=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class SS{constructor(){this.positions=new Float32Array(Ai*3),this.velocities=new Float32Array(Ai*3),this.colors=new Float32Array(Ai*3),this.sizes=new Float32Array(Ai),this.ages=new Float32Array(Ai),this.maxAges=new Float32Array(Ai),this.lives=new Float32Array(Ai),this.cursor=0,this.geometry=new Ae,this.geometry.setAttribute("position",new Ht(this.positions,3)),this.geometry.setAttribute("aColor",new Ht(this.colors,3)),this.geometry.setAttribute("aSize",new Ht(this.sizes,1)),this.geometry.setAttribute("aLife",new Ht(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:xS,fragmentShader:yS,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.points=new hi(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,n){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Ai;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=n[s%n.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,n){this.uniforms.u_pixelScale.value=n;let i=!1;for(let s=0;s<Ai;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const MS=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ES=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class bS{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new Ae,this.posAttr=new Ht(this.positions,3),this.posAttr.setUsage(Xa),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new Ht(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new D(1,.9,.7)},u_opacity:{value:0}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:MS,fragmentShader:ES,transparent:!0,depthWrite:!1,depthTest:!1,side:On,blending:Vn}),this.mesh=new Xe(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new D,this.dir=new D,this._head=new D,this._tail=new D,this._forwardXZ=new D,this._rightXZ=new D,this._viewDir=new D,this._side=new D}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const n=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(n).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,n,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(n)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(n.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ms=(e,t,n)=>Math.max(t,Math.min(n,e)),Ca=(e,t,n)=>{const i=Ms((n-e)/(t-e),0,1);return i*i*(3-2*i)},wS=2.399963229728653,go=Math.PI*2,lr=1.2;class TS{constructor(t){this.renderer=t,this.group=new Fi,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new Zt("#f9dda0"),this._camDir=new D,this._targetPos=new D,this._lookDummy=new cn,this._projVec=new D,this._worldPos=new D,this._camRight=new D,this._camUp=new D,this._raycaster=new dm,this._pointer=new Gt,this._localRay=new fl,this._inverse=new Ee,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new Ja(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const n=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<n.count;i++)n.setX(i,1-n.getX(i));this.sharedFrameGeom=new Ja(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Au(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const n=new Zt("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(n)}_createLuminousRingTexture(){var f,m,_;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,go),a.arc(256,256,r-1,0,go),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new aS(o);return d.colorSpace=an,d.generateMipmaps=!0,d.minFilter=Di,d.magFilter=fn,d.anisotropy=Math.min(8,((_=(m=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:m.getMaxAnisotropy)==null?void 0:_.call(m))||4),d}addPhoto({id:t,dataUrl:n}){var g,p,w;if(this.items.some(x=>x.id===t))return;const i=new Fi;i.scale.setScalar(.001),i.visible=!1;const s=new qe;s.colorSpace=an,s.generateMipmaps=!0,s.minFilter=Di,s.magFilter=fn,s.anisotropy=Math.min(8,((w=(p=(g=this.renderer)==null?void 0:g.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:w.call(p))||4);const r=new Image;/^https?:\/\//i.test(n)&&(r.crossOrigin="anonymous"),r.onload=()=>{const x=Math.min(r.width,r.height),v=(r.width-x)*.5,C=(r.height-x)*.5,S=Math.min(768,Math.max(256,x)),E=document.createElement("canvas");E.width=S,E.height=S;const A=E.getContext("2d",{colorSpace:"srgb"})||E.getContext("2d");A?(A.drawImage(r,v,C,x,x,0,0,S,S),s.image=E):s.image=r,s.needsUpdate=!0},r.src=n;const o=new Po({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new Xe(this.sharedPhotoGeom,o);a.position.z=.02;const l=new Fi,c=new Po({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Xe(this.sharedRimGeom,c),u=new Xe(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new Zt("#ffffff").lerp(this.themeAccent,.15),f=new Po({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:On}),m=new Xe(this.sharedFrameGeom,f);l.add(h,m,u,a),i.add(l),this.group.add(i);const _=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:n,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:m,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new D,scatterBase:new D,targetPos:new D,screenPos:new Gt,baseScreenPos:new Gt,screenRadius:0,depth:0,phase:_*Math.PI*2,isFocused:!1,flipTime:lr,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const n=this.items.findIndex(s=>s.id===t);if(n===-1)return;const[i]=this.items.splice(n,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let n=0;n<t;n++){const i=this.items[n],s=t===1?.44:.16+n/(t-1)*.62,[r,,o]=kn(s),a=r*1.15+.18,l=n*wS+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=n/t*Math.PI*2+.4,h=6.8+n%3*1.5,u=2.2+n*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,n=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-n,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const n=this.items.find(i=>i.id===t);return n?n.isFocused?lr-n.flipTime:lr:0}pickAtScreenPoint(t,n,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(n)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(n,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,m=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(m<=t.near||m>=t.far)continue;const _=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(_.direction.z)<1e-5)continue;const g=-_.origin.z/_.direction.z;if(g<=0)continue;_.at(g,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const w=d.cardGroup.scale.x,x=g*w;p<=this.photoRadius&&x<c?(l=d.id,c=x):r&&p>this.photoRadius&&p<=this.photoRadius+r*m/(a*w)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,n,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const m=r[f],_=m.screenPos.x-d.screenPos.x,g=m.screenPos.y-d.screenPos.y,p=d.screenRadius+m.screenRadius+.026,w=Math.hypot(_,g);if(w>=p)continue;const x=(p-w)*.5,v=w>1e-6?_/w*x:x,C=w>1e-6?g/w*x:0;d.screenPos.x=Ms(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=Ms(d.screenPos.y-C,-1+d.screenRadius,1-d.screenRadius),m.screenPos.x=Ms(m.screenPos.x+v,-o+m.screenRadius,o-m.screenRadius),m.screenPos.y=Ms(m.screenPos.y+C,-1+m.screenRadius,1-m.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*n;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,n,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=Ca(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Ca(0,1,o),u=Ca(.18,.72,o),d=n*.065,f=Math.cos(d),m=Math.sin(d),_=n*.025,g=Math.cos(_),p=Math.sin(_);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const w=i.fov*Math.PI/180,x=Math.tan(w*.5);let v=0;this._sortList.length=0;const C=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*Ms(Math.sqrt(14/this.items.length),.76,1);for(const S of this.items){const E=S.treeBase.x*f-S.treeBase.z*m,A=S.treeBase.x*m+S.treeBase.z*f,M=n*.65+S.phase,y=S.scatterBase.x*g-S.scatterBase.z*p+Math.cos(M*.73)*.18,P=S.scatterBase.x*p+S.scatterBase.z*g,L=S.scatterBase.y+Math.sin(M)*.2;S.targetPos.set(E+(y-E)*h,S.treeBase.y+(L-S.treeBase.y)*h,A+(P-A)*h)}u>.01&&this._spaceCards(i,h,C,x);for(const S of this.items){const E=s==="FOCUS"&&S.id===r,A=s==="SCATTER"&&S.id===l,M=E?1:C,y=E?1:(s==="FOCUS"?.16:1)*u*c,P=this._targetPos.copy(S.targetPos);if(E){const V=S.cardW*.5/(.59*x*Math.max(.55,i.aspect)),j=S.cardH*.5/(.51*x),H=Ms(Math.max(V,j),1.65,5.8);P.copy(i.position).addScaledVector(this._camDir,H),S.isFocused||(S.flipTime=0,S.flipStart=S.coin.rotation.y%go)}if(S.isFocused=E,S.flipTime<lr){S.flipTime=Math.min(lr,S.flipTime+t);const V=S.flipTime/lr,j=(2+Math.ceil(S.flipStart/go))*go;S.coin.rotation.y=Cs.lerp(S.flipStart,j,Ca(0,1,V)),S.coin.rotation.z=.12*Math.sin(Math.PI*V)}this._lookDummy.position.copy(P),this._lookDummy.lookAt(i.position),E||this._lookDummy.rotateZ(.037*Math.sin(n*.65+S.phase));const L=1-Math.exp(-t*(E?6.2:5.5));S.cardGroup.position.lerp(P,L),S.cardGroup.quaternion.slerp(this._lookDummy.quaternion,L);const I=S.cardGroup.scale.x,k=I+(M-I)*L;S.cardGroup.scale.setScalar(k),S.currentOpacity+=(y-S.currentOpacity)*(1-Math.exp(-t*8)),y===0&&S.currentOpacity<.004&&(S.currentOpacity=0);const q=S.currentOpacity>.004;S.cardGroup.visible=q,q&&(S.photoMat.opacity=S.currentOpacity,S.metal.opacity=S.currentOpacity,S.frameMat.opacity+=(S.currentOpacity*(A?1:.88)-S.frameMat.opacity)*(1-Math.exp(-t*12)),S.sortDepth=E?-1:-this._projVec.copy(S.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(S),v=Math.max(v,S.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((S,E)=>E.sortDepth-S.sortDepth);for(let S=0;S<this._sortList.length;S++){const E=this._sortList[S],A=S*4;E.rim.renderOrder=A,E.frameMesh.renderOrder=A+1,E.back.renderOrder=A+2,E.photoMesh.renderOrder=A+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Pu=8,mm=36,AS=2*Pu*Math.tan(Cs.degToRad(mm/2)),Wh=4.55,Er=.64,CS=1,gm=1.2,Xh=228,Pa=6,PS=[.5,.5,.9,.82],RS={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},LS={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},IS=[.5,.5,.92,.9],DS={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},US={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},FS=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function NS(e,t,n,i,s=1,r=!1){const c=e/t<gm?r?DS:RS:r?US:LS,h=r?IS:PS,[u,d,f,m]=s===1?h:c[s][i],_=Math.min(e*f,t*m*n);return{x:e*u,y:t*d,width:_,height:_/n}}function BS(e,t,n){const i=[],s=[],r=[];for(let o=0;o<n;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=e[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/n,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(e[l]/255,e[l+1]/255,e[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/n,width:t,height:n}}async function kS(e){const t=new Image;/^https?:\/\//i.test(e)&&(t.crossOrigin="anonymous"),t.src=e,await t.decode();const n=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(n,i),Math.sqrt(38e3/(n*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=BS(a,r.width,r.height);return l.aspect=n/i,l.source=t,l}const OS=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Er}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${Wh}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Pu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Er}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,zS=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Er}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Er}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Er} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${Xh}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,GS=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,Gf=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,HS=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class VS{constructor(){this.shot=null,this.stage=new Fi,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Gt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Gt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new Zt}};const t=i=>new _e({uniforms:this.uniforms,vertexShader:i,fragmentShader:GS,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new hi(new Ae,t(OS)),this.sparks=new hi(new Ae,t(zS)),this.sparks.material.blending=Vn;const n=new Float32Array(Xh*Pa*3);for(let i=0;i<Xh;i++)for(let s=0;s<Pa;s++){const r=(i*Pa+s)*3;n[r]=i,n[r+1]=s/Pa}this.sparks.geometry.setAttribute("position",new Ht(n,3)),this.backdrop=new Xe(new Bs(1,1),new _e({uniforms:{u_age:this.uniforms.u_age},vertexShader:Gf,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${Wh}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Xe(new Bs(1,1),new _e({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:Gf,fragmentShader:HS,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var n;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new Ae;const t=this.detail.material.uniforms.u_image;(n=t.value)==null||n.dispose(),t.value=null,this.detail.visible=!1}start(t,n){if(this.uniforms.u_motion.value=n?0:1,this.photo.geometry.setAttribute("position",new Ht(t.positions,3)),this.photo.geometry.setAttribute("aColor",new Ht(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new Ht(t.opacity,1)),t.source){const i=new qe(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,n,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=Wh)return this.clear(),!1;const h=NS(n,i,c.aspect,r,o,a),u=n>0?Math.max(-.75,Math.min(.75,(h.x/n-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=Er&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=AS/i,f=n/i<gm,m=f?n/2:n/(2*o),_=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-n*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,n-h.x,m)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,_)*d),this.uniforms.u_sparkSize.value=Cs.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=Cs.smoothstep(c.age,1.52,2.02)*(1-Cs.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class WS{constructor(t=()=>{},n=kS,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=n,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Ya,this.scene.visible=!1,this.camera=new En(mm,1,.1,30),this.camera.position.z=Pu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,n=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...FS[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new VS;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:n,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:n}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of n)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const n=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<n&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,n,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!n)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(m=>!m.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?CS:0,o.shown++)}let h=!1;for(const[f,m]of o.slots.entries())m.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const Ra=420,XS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_grow;
uniform float u_active;
attribute float aSeed;
attribute vec3 aColor;
out vec3 v_color;
out float v_alpha;
out float v_seed;
void main() {
  float appearHash = fract(aSeed * 17.31);
  float on = step(appearHash, u_grow) * u_active;
  float speedMul = 0.75 + 0.5 * fract(aSeed * 5.77);
  float life = fract(u_time * 0.085 * speedMul + aSeed * 9.7);

  float angle = aSeed * 6.2831853 + u_time * (0.10 + 0.08 * fract(aSeed * 3.3));
  float radius = (4.0 + 3.2 * fract(aSeed * 7.13)) * (1.0 - 0.28 * life);
  vec3 p;
  p.x = cos(angle) * radius + sin(u_time * 0.9 + aSeed * 21.0) * 0.55;
  p.z = sin(angle) * radius + cos(u_time * 0.8 + aSeed * 13.0) * 0.55;
  p.y = mix(-2.6, 13.2, life);

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  if (on < 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    v_alpha = 0.0;
    v_color = vec3(0.0);
    v_seed = aSeed;
    return;
  }

  float size = (0.16 + 0.22 * fract(aSeed * 11.7)) * (0.7 + 0.6 * life);
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 2.0, 42.0);
  v_alpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.74, 1.0, life));
  v_color = aColor;
  v_seed = aSeed;
}
`,qS=`
uniform float u_time;
uniform float u_fade;
in vec3 v_color;
in float v_alpha;
in float v_seed;
out vec4 fragColor;
void main() {
  if (v_alpha <= 0.004) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  p.y = -p.y;             // 爱心尖端朝下
  p *= 1.22;
  p.y -= 0.12;

  // 经典心形隐式曲线：(x²+y²-1)³ - x²y³
  float x2 = p.x * p.x;
  float y2 = p.y * p.y;
  float d = pow(x2 + y2 - 1.0, 3.0) - x2 * p.y * p.y * p.y;

  float body = 1.0 - smoothstep(-0.10, 0.015, d);
  float halo = exp(-max(d, 0.0) * 5.0) * 0.30;
  float beat = 0.86 + 0.14 * sin(u_time * (2.6 + v_seed * 1.8) + v_seed * 40.0);
  vec3 col = v_color * (body * 1.15 + halo) * beat;
  // 心形顶部高光
  col += vec3(1.0, 0.85, 0.9) * body * 0.35 * exp(-pow(length(p - vec2(-0.28, 0.42)), 2.0) * 9.0);
  fragColor = vec4(col * v_alpha * u_fade, 1.0);
}
`;class YS{constructor(){this.active=!1,this.t=0,this.duration=9;const t=new Float32Array(Ra),n=new Float32Array(Ra*3);for(let i=0;i<Ra;i++){const s=i*.6180339887%1;t[i]=s,s>.86?(n[i*3]=2.5,n[i*3+1]=1.8,n[i*3+2]=.72):(n[i*3]=2.55,n[i*3+1]=.55,n[i*3+2]=1.05)}this.geometry=new Ae,this.geometry.setAttribute("position",new Ht(new Float32Array(Ra*3),3)),this.geometry.setAttribute("aSeed",new Ht(t,1)),this.geometry.setAttribute("aColor",new Ht(n,3)),this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_grow:{value:0},u_fade:{value:1},u_active:{value:0}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:XS,fragmentShader:qS,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.points=new hi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.visible=!1}start(t=9){this.duration=t,this.active=!0,this.t=0,this.points.visible=!0}stop(){this.active=!1,this.points.visible=!1,this.uniforms.u_active.value=0}update(t,n,i){this.active&&(this.t+=t,this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.uniforms.u_grow.value=Math.min(1,this.t/2.8),this.uniforms.u_fade.value=1-Math.min(1,Math.max(0,(this.t-(this.duration-1.6))/1.6)),this.uniforms.u_active.value=1,this.t>=this.duration&&this.stop())}dispose(){this.geometry.dispose(),this.material.dispose()}}const Ro=Math.PI*2,mc=[0,5.4,0],Hf=8.4,gc=2.5,cr=[-30,7.5,-12],hr=[10.8,5.8,3.2],jS=1.8,KS=6,$S=1.8,ZS=2.4,xs=e=>{const t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},Ri=(e,t,n)=>e+(t-e)*n;function _c(e,t=[0,0,0]){return t[0]=mc[0]+Hf*Math.cos(e),t[1]=mc[1],t[2]=mc[2]+Hf*Math.sin(e),t}class _m{constructor(t=1225){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,n){return t+(n-t)*this.rand()}}const he={santaRed:[2.3,.38,.3],furWhite:[2.7,2.55,2.3],gold:[2.5,1.75,.62],sleighRed:[2.1,.3,.34],brown:[1.15,.66,.32],antler:[1.9,1.55,1.05],skin:[2.05,1.42,1.02],nose:[2.6,.42,.3]},JS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_opacity;
attribute vec3 aColor;
attribute float aSize;
attribute float aSeed;
out vec3 v_color;
out float v_seed;
void main() {
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = clip;
  float twinkle = 0.82 + 0.18 * sin(u_time * (2.2 + aSeed * 2.4) + aSeed * 41.0);
  gl_PointSize = clamp(aSize * u_pixelScale * twinkle / max(clip.w, 0.1), 1.2, 15.0);
  v_color = aColor;
  v_seed = aSeed;
}
`,QS=`
uniform float u_time;
uniform float u_opacity;
in vec3 v_color;
in float v_seed;
out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float glow = 0.92 * exp(-rr * 8.0) + 0.05 * exp(-rr * 2.2);
  float twinkle = 0.86 + 0.14 * sin(u_time * (1.8 + v_seed * 2.0) + v_seed * 37.0);
  fragColor = vec4(v_color * glow * twinkle * u_opacity, 1.0);
}
`,tM=`
uniform float u_time;
uniform float u_pixelScale;
attribute float aAge;
attribute float aSeed;
out float v_age;
out float v_seed;
void main() {
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = clip;
  float life = clamp(1.0 - aAge / 3.0, 0.0, 1.0);
  gl_PointSize = clamp((0.10 + 0.10 * aSeed) * life * u_pixelScale / max(clip.w, 0.1), 0.0, 9.0);
  v_age = aAge;
  v_seed = aSeed;
}
`,eM=`
uniform float u_time;
in float v_age;
in float v_seed;
out vec4 fragColor;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float life = clamp(1.0 - v_age / 3.0, 0.0, 1.0);
  float glow = 0.9 * exp(-rr * 7.0);
  float twinkle = 0.8 + 0.2 * sin(u_time * 3.0 + v_seed * 53.0);
  vec3 gold = vec3(2.4, 1.72, 0.62);
  fragColor = vec4(gold * glow * life * life * twinkle, 1.0);
}
`;class nM{constructor({onPark:t}={}){this.onPark=t||(()=>{}),this.state="idle",this.t=0,this.elapsed=0,this.groupPos=new D(cr[0],cr[1],cr[2]),this.yaw=0,this.opacity=0,this.scale=.55,this.legAmp=1,this._parkNotified=!1;const{offsets:n,colors:i,sizes:s,anims:r,count:o}=iM();this.count=o,this.geometry=new Ae,this.positions=new Float32Array(o*3),this.geometry.setAttribute("position",new Ht(this.positions,3).setUsage(Xa)),this.geometry.setAttribute("aColor",new Ht(i,3)),this.geometry.setAttribute("aSize",new Ht(s,1)),this.geometry.setAttribute("aAnim",new Ht(r,1));const a=new Float32Array(o),l=new _m(77);for(let h=0;h<o;h++)a[h]=l.rand();this.geometry.setAttribute("aSeed",new Ht(a,1)),this.offsets=n,this.anims=r,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_opacity:{value:0}},this.material=new _e({glslVersion:Gn,uniforms:this.uniforms,vertexShader:JS,fragmentShader:QS,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.points=new hi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.visible=!1,this.trailN=640,this.trailCursor=0,this.trailEmitAcc=0,this.trailPositions=new Float32Array(this.trailN*3),this.trailAges=new Float32Array(this.trailN).fill(99),this.trailGeometry=new Ae,this.trailGeometry.setAttribute("position",new Ht(this.trailPositions,3).setUsage(Xa)),this.trailGeometry.setAttribute("aAge",new Ht(this.trailAges,1).setUsage(Xa));const c=new Float32Array(this.trailN);for(let h=0;h<this.trailN;h++)c[h]=h*.6180339887%1;this.trailGeometry.setAttribute("aSeed",new Ht(c,1)),this.trailUniforms={u_time:{value:0},u_pixelScale:{value:500}},this.trailMaterial=new _e({glslVersion:Gn,uniforms:this.trailUniforms,vertexShader:tM,fragmentShader:eM,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn}),this.trailPoints=new hi(this.trailGeometry,this.trailMaterial),this.trailPoints.frustumCulled=!1,this.trailPoints.visible=!1,this._p=[0,0,0],this._pNext=[0,0,0]}get isParked(){return this.state==="park"}start(){this.state="enter",this.t=0,this.opacity=0,this.scale=.55,this.legAmp=1,this._parkNotified=!1,this.trailAges.fill(99),this.trailCursor=0,this.points.visible=!0,this.trailPoints.visible=!0}requestExit(){return this.state!=="park"?!1:(this.state="exit",this.t=0,!0)}stop(){this.state="idle",this.points.visible=!1,this.trailPoints.visible=!1,this.opacity=0}_pose(t,n){if(this.state==="enter"){const i=xs(t);_c(gc,this._p),n[0]=Ri(cr[0],this._p[0],i),n[1]=Ri(cr[1],this._p[1],i),n[2]=Ri(cr[2],this._p[2],i)}else if(this.state==="orbit"){const i=gc-Ro*xs(t);_c(i,n)}else if(this.state==="park"){const i=xs(t);_c(gc-Ro,this._p),n[0]=Ri(this._p[0],hr[0],i),n[1]=Ri(this._p[1],hr[1],i)+Math.sin(this.elapsed*1.6)*.16*i,n[2]=Ri(this._p[2],hr[2],i)}else if(this.state==="exit"){const i=xs(t);n[0]=hr[0]+24*i*i+6*t,n[1]=hr[1]+2.4*i,n[2]=hr[2]-3*i}return n}update(t,n,i){if(this.elapsed=n,this.uniforms.u_time.value=n,this.uniforms.u_pixelScale.value=i,this.trailUniforms.u_time.value=n,this.trailUniforms.u_pixelScale.value=i,this.state==="idle")return;this.t+=t;let s=0;if(this.state==="enter")s=this.t/jS,this.opacity=xs(s*1.6),this.scale=Ri(.55,1,xs(s*1.25)),s>=1&&(this.state="orbit",this.t=0);else if(this.state==="orbit")s=this.t/KS,this.opacity=1,this.scale=1,s>=1&&(this.state="park",this.t=0);else if(this.state==="park")s=this.t/$S,this.opacity=1,this.legAmp+=(.12-this.legAmp)*(1-Math.exp(-t*4)),s>=1&&!this._parkNotified&&(this._parkNotified=!0,this.onPark());else if(this.state==="exit"&&(s=this.t/ZS,this.opacity=1-xs((s-.45)/.55),this.legAmp=.5,s>=1)){this.stop();return}this._pose(Math.min(s,1),this._p);let r=1,o=0;if(this.state!=="park"&&this.state!=="exit"&&s<1){this._pose(Math.min(s+.012,1),this._pNext),r=this._pNext[0]-this._p[0],o=this._pNext[2]-this._p[2];const a=Math.hypot(r,o);a<1e-6?(r=1,o=0):(r/=a,o/=a)}this.yaw=Math.atan2(-o,r),this.groupPos.set(this._p[0],this._p[1],this._p[2]),this._writeParticles(),this._emitTrail(t),this._updateTrail(t),this.uniforms.u_opacity.value=this.opacity}_writeParticles(){const t=Math.cos(this.yaw),n=Math.sin(this.yaw),i=this.scale,s=this.groupPos.x,r=this.groupPos.y,o=this.groupPos.z,a=this.elapsed,l=a*9,c=Math.sin(a*4.2)*.55-.35,h=-1.35,u=1.95,d=this.positions,f=this.offsets,m=this.anims;for(let _=0;_<this.count;_++){let g=f[_*3]*i,p=f[_*3+1]*i,w=f[_*3+2]*i;const x=m[_];if(x>0){const v=x;p+=Math.sin(l+v)*.15*this.legAmp,g+=Math.cos(l+v)*.05*this.legAmp}else if(x<0){const v=c*-x,C=g-h,S=p-u,E=Math.cos(v),A=Math.sin(v);g=h+C*E-S*A,p=u+C*A+S*E}d[_*3]=s+g*t+w*n,d[_*3+1]=r+p,d[_*3+2]=o-g*n+w*t}this.geometry.attributes.position.needsUpdate=!0}_emitTrail(t){if(this.state!=="park")for(this.trailEmitAcc+=t*90;this.trailEmitAcc>=1;){this.trailEmitAcc-=1;const n=this.trailCursor;this.trailCursor=(n+1)%this.trailN,this.trailPositions[n*3]=this.groupPos.x-Math.cos(this.yaw)*1.6+(Math.random()-.5)*.7,this.trailPositions[n*3+1]=this.groupPos.y-.4+(Math.random()-.5)*.7,this.trailPositions[n*3+2]=this.groupPos.z+Math.sin(this.yaw)*1.6+(Math.random()-.5)*.7,this.trailAges[n]=0}}_updateTrail(t){let n=!1;for(let i=0;i<this.trailN;i++)this.trailAges[i]<3.2&&(this.trailAges[i]+=t,n=!0);this.trailGeometry.attributes.position.needsUpdate=!0,this.trailGeometry.attributes.aAge.needsUpdate=!0,this._trailAlive=n}dispose(){this.geometry.dispose(),this.material.dispose(),this.trailGeometry.dispose(),this.trailMaterial.dispose()}}function iM(){const e=[],t=[],n=[],i=[],s=new _m(1225),r=(c,h,u,d,f,m=0,_=.02)=>{e.push(c+(s.rand()-.5)*_*2,h+(s.rand()-.5)*_*2,u+(s.rand()-.5)*_*2),t.push(...d),n.push(f*s.between(.85,1.15)),i.push(m)},o=(c,h,u,d,f,m,_,g,p,w=0)=>{for(let x=0;x<_;x++){const v=s.between(0,Ro),C=Math.acos(s.between(-1,1)),S=Math.cbrt(s.rand());r(c+d*S*Math.sin(C)*Math.cos(v),h+f*S*Math.cos(C),u+m*S*Math.sin(C)*Math.sin(v),g,p,w,.01)}},a=(c,h,u,d,f,m,_,g,p,w,x=0)=>{const v=d-c,C=f-h,S=m-u;for(let E=0;E<g;E++){const A=s.rand(),M=s.between(0,Ro),y=_*Math.sqrt(s.rand());r(c+v*A+Math.cos(M)*y,h+C*A+Math.sin(M)*y*.6,u+S*A+Math.sin(M)*y,p,w,x,.005)}};for(let c=0;c<520;c++){const h=s.rand(),u=Ri(-2.75,-1.05,h),d=Math.pow(Math.max(0,h-.72)/.28,2),f=.62+Math.sin(h*Math.PI)*.3+d*.55,m=s.between(-.44,.44)*(1-d*.55);r(u,f,m,he.sleighRed,.062,0,.03)}for(let c=0;c<260;c++){const h=s.rand(),u=Ri(-2.75,-1.05,h),d=Math.pow(Math.max(0,h-.72)/.28,2),f=.7+Math.sin(h*Math.PI)*.3+d*.55;r(u,f,s.rand()<.5?-.46:.46,he.gold,.05,0,.01)}for(const c of[-.5,.5])a(-2.85,.16,c,-.95,.16,c,.045,90,he.gold,.055),a(-2.85,.16,c,-2.95,.42,c,.04,26,he.gold,.05),a(-.95,.16,c,-.85,.42,c,.04,26,he.gold,.05);o(-2.35,1.35,0,.28,.62,.44,240,he.sleighRed,.06),o(-1.55,1.55,0,.58,.62,.52,620,he.santaRed,.066),o(-1.55,1.02,0,.6,.16,.54,150,he.furWhite,.06),o(-1.3,1.62,0,.6,.1,.54,90,he.furWhite,.05),o(-1.18,2.28,0,.3,.3,.3,260,he.skin,.062),o(-1.05,2.1,0,.26,.24,.28,170,he.furWhite,.058);for(let c=0;c<150;c++){const h=s.rand(),u=.3*(1-h*.75),d=s.between(0,Ro);r(-1.18+.34*h+Math.cos(d)*u*.6,2.52+h*.42,Math.sin(d)*u*.6,he.santaRed,.056,0,.01)}r(-.82,2.98,0,he.furWhite,.11,0,.02),a(-1.35,1.95,.38,-.72,2.55,.55,.11,130,he.santaRed,.055,1),r(-.66,2.62,.57,he.skin,.09,1,.01),a(-1.62,1.9,-.4,-1.2,1.3,-.48,.1,90,he.santaRed,.055,0),o(1.05,1.55,0,.66,.5,.38,560,he.brown,.062),a(1.45,1.7,0,1.95,2.42,0,.16,170,he.brown,.058),o(2.05,2.52,0,.28,.26,.24,230,he.brown,.058),r(2.32,2.44,0,he.nose,.085,0,.01);for(const c of[-1,1])a(1.98,2.74,.1*c,1.86,3.24,.22*c,.045,70,he.antler,.045),a(1.92,3,.16*c,2.14,3.24,.26*c,.032,40,he.antler,.04),a(1.9,3.1,.19*c,1.7,3.34,.24*c,.032,40,he.antler,.04);const l=[[.62,.24,0],[.62,-.24,Math.PI],[1.48,.24,Math.PI],[1.48,-.24,0]];for(const[c,h,u]of l)a(c,1.25,h,c+.06,.3,h,.075,80,he.brown,.05,u+.6);return a(1.9,2.3,.1,-.95,.95,.34,.02,40,he.gold,.035),a(1.9,2.3,-.1,-.95,.95,-.34,.02,40,he.gold,.035),{offsets:new Float32Array(e),colors:new Float32Array(t),sizes:new Float32Array(n),anims:new Float32Array(i),count:n.length}}const qh="landscape-rotated";function Dr(){const e=globalThis.document;return(e==null?void 0:e.fullscreenElement)||(e==null?void 0:e.webkitFullscreenElement)||null}function vm(){const e=globalThis.document,t=e==null?void 0:e.documentElement;return!t||e.fullscreenEnabled===!1&&e.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function xm(){if(Dr())return!0;if(!vm())return!1;const e=globalThis.document.documentElement;try{return await(typeof e.requestFullscreen=="function"?e.requestFullscreen():e.webkitRequestFullscreen()),!0}catch{return!1}}async function ym(){if(!Dr())return!0;const e=globalThis.document;try{const t=e.exitFullscreen||e.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(e),!0)}catch{return!1}}function sM(e,t,n,i=()=>{}){if(!n)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,w=o==="intro",x=u.contains(qh)!==p;u.toggle(qh,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),e.hidden=!a||l&&!w||!r&&(!o||!s.matches),e.classList.toggle("landscape-toggle-intro",w),t.hidden=!r&&!s.matches,e.textContent=t.textContent=r?"退出横屏":"横屏",x&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(h),o=null),d(),i())},m=()=>{a&&(l=!l,d(),l&&i())},_=()=>{var p,w,x;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)xm().then(v=>{var C,S,E,A,M;if(!(!v||!r)){c=!0;try{(M=(A=(E=(S=(C=globalThis.screen)==null?void 0:C.orientation)==null?void 0:S.lock)==null?void 0:E.call(S,"landscape"))==null?void 0:A.catch)==null||M.call(A,()=>{})}catch{}}});else{try{(x=(w=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:w.unlock)==null||x.call(w)}catch{}(c||Dr())&&(c=!1,ym())}},g=()=>{Dr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",g),document.addEventListener("webkitfullscreenchange",g)),e.addEventListener("click",_),t.addEventListener("click",_),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:m}}function Yh(){return document.body.classList.contains(qh)}function Vf(e,t,n){const i=e.getBoundingClientRect();return Yh()?[n-i.top,i.right-t]:[t-i.left,n-i.top]}const nn=(e,t,n)=>Math.max(t,Math.min(n,e)),Wf=3.46,vc=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,rM=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,oM=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,aM=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  vec3 sky = u_skyBase + u_skyGlow * exp(-dot(uv, uv) * 1.3);
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.21 + (floorCloud.y * floorCloud.y) / 0.045));
  sky += u_floorHaze * haze;

  float vig = 1.0 - 0.24 * smoothstep(0.28, 1.32, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class lM{constructor(t,n={}){this.canvas=t,this.onStatus=n.onStatus||(()=>{}),this.onError=n.onError||(()=>{}),this.onSpark=n.onSpark||(()=>{}),this.onCanvasTap=n.onCanvasTap||(()=>{}),this.onIntroStart=n.onIntroStart||(()=>{}),this.onFirstFrame=n.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=n.onIntroReveal||(()=>{}),this.onIntroComplete=n.onIntroComplete||(()=>{}),this.onFocusChange=n.onFocusChange||(()=>{}),this.onReticleUpdate=n.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=n.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=n.playFireworksWithoutPhotos||(s=>s()),this.onFireworkSound=n.onFireworkSound||(()=>{}),this.onSantaPark=n.onSantaPark||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=Ps[this.themeId],this.lerpState={palette:this.targetTheme.palette.map(s=>new D(...s)),starBody:new D(...this.targetTheme.starBody),starCore:new D(...this.targetTheme.starCore),skyBase:new D(...this.targetTheme.skyBase),skyGlow:new D(...this.targetTheme.skyGlow),floorHaze:new D(...this.targetTheme.floorHaze),ribbonColor:new D(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Gt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=i*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._santaPinchStartX=null,this._tmpVec=new D,this._crownVec=new D(0,9.93,0),this._raycaster=new dm,this._ndc=new Gt,this._hitPlane=new es,this._hitPoint=new D,this._camDir=new D,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){return this._isPortraitPhone()?22:23}_initRenderer(){this.renderer=new sS({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Ni,this.renderer.outputColorSpace=an,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){this.scene=new Ya,this.photoScene=new Ya,this.camera=new En(47,1,.1,180),this.treeParticles=new mS(this.targetTheme),this.ribbonMesh=new vS(this.targetTheme),this.sparkBurst=new SS,this.shootingStars=[1.5,4,6.5].map(t=>new bS(t)),this.photoWall=new TS(this.renderer),this.heartRain=new YS,this.santa=new nM({onPark:()=>this.onSantaPark()}),this.photoFireworks=new WS((t,n,i)=>{i?(i.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!t&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(t,n)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(t=>t.mesh)),this.scene.add(this.heartRain.points),this.scene.add(this.santa.points),this.scene.add(this.santa.trailPoints),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Ya,this.postCamera=new om(-1,1,1,-1,0,1),this.extractMat=new _e({uniforms:{u_scene:{value:null},u_threshold:{value:.56}},vertexShader:vc,fragmentShader:rM,depthTest:!1,depthWrite:!1}),this.blurMat=new _e({uniforms:{u_tex:{value:null},u_step:{value:new Gt(.002,0)}},vertexShader:vc,fragmentShader:oM,depthTest:!1,depthWrite:!1}),this.compositeMat=new _e({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.44},u_exposure:{value:.92},u_aspect:{value:1},u_skyBase:{value:new D(...this.targetTheme.skyBase)},u_skyGlow:{value:new D(...this.targetTheme.skyGlow)},u_floorHaze:{value:new D(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:vc,fragmentShader:aM,depthTest:!1,depthWrite:!1}),this.quadMesh=new Xe(new Bs(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,n,i){return new ls(t,n,{type:i?qr:fi,minFilter:fn,magFilter:fn,wrapS:Ii,wrapT:Ii,depthBuffer:!1,stencilBuffer:!1})}_rebuildTargets(t,n){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,n,s),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,n>>2),s),this.bloomReady=!0}_emitStatus(t){this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setQuality(t){const n=Ta[t]||Ta.medium;this.quality=n.id;const i=this.mobile?n.scaleMobile:n.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,n.sizeBoost),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,fps:this.currentFps})}setTheme(t){Ps[t]&&(this.themeId=t,this.targetTheme=Ps[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,n,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,n){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){n&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?3:Wf;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,n){const i=this.countdownElapsed??-1,s=this.fireworkCountdown?Cs.smoothstep(i,3,Wf):0;let r=Math.min(3,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,nn(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,n,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress)}resolvePhotoAtNDC(t,n,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,n,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,n,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,n){return this.resolvePhotoAtNDC(t,n,10)}focusPhoto(t,n=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=n,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,n=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:n),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,n,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const n=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=n==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}triggerHeartRain(){this.heartRain.start()}triggerSantaFlyby(){this.santa.state==="idle"&&this.santa.start()}resetView(){this.focusedPhotoId=null,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance();this.yaw=-Math.PI*.85,this.pitch=.2,this.distance=t*1.22,this.targetYaw=-Math.PI/2,this.targetPitch=.36,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,n){this._setPointerNDC(t,n),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y)}_setPointerNDC(t,n){const[i,s]=Vf(this.canvas,t,n);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,n){this._ndc.set(nn(t,-.95,.95),nn(n,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._isPortraitPhone()?5.15:4.35;this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=nn(this._hitPoint.x,-8,8),this._hitPoint.y=nn(this._hitPoint.y,.3,10.6),this._hitPoint.z=nn(this._hitPoint.z,-8,8)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,n){var s;const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const r=this._handAim;if(!this._reticleVisible)r.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const a=t.pointerX-r.x,l=t.pointerY-r.y,c=Math.hypot(a*this.canvas.clientWidth,l*this.canvas.clientHeight);if(c>2.5){const h=14+8*nn((c-8)/48,0,1),u=(1-Math.exp(-n*h))*(1-2.5/c);r.x+=a*u,r.y+=l*u}}const o=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(r.x*2-1,1-r.y*2),this.hoveredPhotoId&&!o&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:r.x,y:r.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,(s=this.santa)!=null&&s.isParked&&t.pinching?this._santaPinchStartX===null?this._santaPinchStartX=t.ndcX:t.ndcX-this._santaPinchStartX>.18&&(this.santa.requestExit(),this._santaPinchStartX=null):this._santaPinchStartX=null,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const c=1-Math.exp(-n*18),h=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(h)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(h)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const d=nn(h*c,-.25,.25);this._handSmoothX+=d,this.targetYaw-=d*2.72}const u=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(u)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(u)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const d=nn(u*c,-.25,.25);this._handSmoothY+=d,this.targetPitch=nn(this.targetPitch+d*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const r=33.5-t.zoomFactor*17.5,o=1-Math.exp(-n*4.5);this.targetDistance=nn(this.targetDistance+(r-this.targetDistance)*o,12,36)}}captureTreePosterFrame(){const t=this.yaw,n=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{this.yaw=-Math.PI/2,this.pitch=.22,this.distance=25.5,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),this._updateCamera(!1),this._renderFrame(!1);const h=this.renderer.domElement,u=document.createElement("canvas");u.width=h.width,u.height=h.height;const d=u.getContext("2d");if(!d)throw new Error("无法创建海报画布");return d.drawImage(h,0,0),u}finally{this.yaw=t,this.pitch=n,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,n){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&n){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=n.rect,c=Yh(),[h,u]=Vf(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(n.fontSize)*o);r.save(),r.font=`italic ${f}px ${n.fontFamily}`,r.fillStyle=n.color,r.shadowColor=n.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const m=n.centered?s.width/2:h*o;r.textAlign=n.centered?"center":"left",r.fillText(t,m,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Christmas-Tree-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){const n=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let o=0;o<5;o++)s.set(i.palette[o][0],i.palette[o][1],i.palette[o][2]),this.lerpState.palette[o].lerp(s,n);this.lerpState.starBody.lerp(s.set(...i.starBody),n),this.lerpState.starCore.lerp(s.set(...i.starCore),n),this.lerpState.skyBase.lerp(s.set(...i.skyBase),n),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),n),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),n),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),n),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const n=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._isPortraitPhone()?5.15:4.25,a=t&&!this.mobile&&window.innerWidth>820?nn((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.12*a*(1-this.scatterFactor));this.camera.position.set(l*n*s,o+l*i,l*n*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const n=!!t;this.gesturePerformanceMode!==n&&(this.gesturePerformanceMode=n,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),n=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=Ta[this.quality]||Ta.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(n*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){const n=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!n),this.ribbonMesh.mesh.visible=!n,this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!1,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!n&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const n=[...this.dragging.values()];this.lastPinchDist=Math.hypot(n[0][0]-n[1][0],n[0][1]-n[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const n=this.dragging.get(t.pointerId),i=t.clientX-n[0],s=t.clientY-n[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=Yh();this.targetYaw+=(o?s:i)*.0065*r,this.targetPitch=nn(this.targetPitch+(o?-i:s)*.0048,-.08,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=nn(this.targetDistance+(this.lastPinchDist-o)*.045,12,36)),this.lastPinchDist=o}},this._onPointerUp=t=>{const n=this.pointerDownMeta;if(this.dragging.size===1&&n&&!n.moved&&performance.now()-n.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=nn(this.targetDistance+t.deltaY*.013,12,36)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=n=>{if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((n-this.lastTs)/1e3,.08):.016;if(this.lastTs=n,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.74&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec)),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId){const h=this.mode==="SCATTER"?.045:.08;this.targetYaw+=i*h}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,l),this.sparkBurst.update(i,l),this.heartRain.update(i,this.elapsed,l),this.santa.update(i,this.elapsed,l);for(const h of this.shootingStars)h.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const c=n-this.fpsWindowStart;c>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/c),this.fpsFrames=0,this.fpsWindowStart=n,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,n,i;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(n=this.bloomA)==null||n.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),this.sparkBurst.dispose(),this.heartRain.dispose(),this.santa.dispose();for(const s of this.shootingStars)s.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var Ur=typeof self<"u"?self:{};function Sm(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Ur,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function ys(){throw Error("Invalid UTF8")}function Xf(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let La,xc;const cM=typeof TextDecoder<"u";let hM;const uM=typeof TextEncoder<"u";function Mm(e){if(uM)e=(hM||(hM=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let s=0;s<e.length;s++){var t=e.charCodeAt(s);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<e.length){const r=e.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}s--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Em(e){Ur.setTimeout((()=>{throw e}),0)}var jh,dM=Sm(610401301,!1),qf=Sm(748402147,!0);function Yf(){var e=Ur.navigator;return e&&(e=e.userAgent)?e:""}const jf=Ur.navigator;function ml(e){return ml[" "](e),e}jh=jf&&jf.userAgentData||null,ml[" "]=function(){};const bm={};let wo=null;function fM(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=wo[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}wm();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(e,(function(r){i[s++]=r})),s!==n?i.subarray(0,s):i}function wm(){if(!wo){wo={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));bm[n]=i;for(let s=0;s<i.length;s++){const r=i[s];wo[r]===void 0&&(wo[r]=s)}}}}var pM=typeof Uint8Array<"u",Tm=!(!(dM&&jh&&jh.brands.length>0)&&(Yf().indexOf("Trident")!=-1||Yf().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Kf=/[-_.]/g,mM={"-":"+",_:"/",".":"="};function gM(e){return mM[e]||""}function Am(e){if(!Tm)return fM(e);e=Kf.test(e)?e.replace(Kf,gM):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Ru(e){return pM&&e!=null&&e instanceof Uint8Array}var Fr={};function ks(){return _M||(_M=new di(null,Fr))}function Lu(e){Cm(Fr);var t=e.g;return(t=t==null||Ru(t)?t:typeof t=="string"?Am(t):null)==null?t:e.g=t}var di=class{h(){return new Uint8Array(Lu(this)||0)}constructor(e,t){if(Cm(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let _M,vM;function Cm(e){if(e!==Fr)throw Error("illegal external caller")}function Pm(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Kh(e){return Pm(e=Error(e),"warning"),e}function Nr(e,t){if(e!=null){var n=vM??(vM={}),i=n[e]||0;i>=t||(n[e]=i+1,Pm(e=Error(),"incident"),Em(e))}}function Zr(){return typeof BigInt=="function"}var Jr=typeof Symbol=="function"&&typeof Symbol()=="symbol";function mi(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var xM=mi("jas",void 0,!0),$f=mi(void 0,"0di"),_o=mi(void 0,"1oa"),wn=mi(void 0,Symbol()),yM=mi(void 0,"0ub"),SM=mi(void 0,"0ubs"),$h=mi(void 0,"0ubsb"),MM=mi(void 0,"0actk"),Br=mi("m_m","Pa",!0),Zf=mi();const Rm={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Lm=Object.defineProperties,yt=Jr?xM:"Ga";var Gs;const Jf=[];function Yo(e,t){Jr||yt in e||Lm(e,Rm),e[yt]|=t}function Ge(e,t){Jr||yt in e||Lm(e,Rm),e[yt]=t}function jo(e){return Yo(e,34),e}function ko(e){return Yo(e,8192),e}Ge(Jf,7),Gs=Object.freeze(Jf);var kr={};function An(e,t){return t===void 0?e.h!==Os&&!!(2&(0|e.v[yt])):!!(2&t)&&e.h!==Os}const Os={};function Iu(e,t){if(e!=null){if(typeof e=="string")e=e?new di(e,Fr):ks();else if(e.constructor!==di)if(Ru(e))e=e.length?new di(new Uint8Array(e),Fr):ks();else{if(!t)throw Error();e=void 0}}return e}class Qf{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var EM=Object.freeze({});function Im(e,t,n){const i=128&t?0:-1,s=e.length;var r;(r=!!s)&&(r=(r=e[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(r){e=e[s-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var Dm={};function Qr(e){return 128&e?Dm:void 0}function gl(e){return e.Na=!0,e}var bM=gl((e=>typeof e=="number")),tp=gl((e=>typeof e=="string")),wM=gl((e=>typeof e=="boolean")),_l=typeof Ur.BigInt=="function"&&typeof Ur.BigInt(0)=="bigint";function Tn(e){var t=e;if(tp(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(bM(t)&&!Number.isSafeInteger(t))throw Error(String(t));return _l?BigInt(e):e=wM(e)?e?"1":"0":tp(e)?e.trim()||"0":String(e)}var Zh=gl((e=>_l?e>=AM&&e<=PM:e[0]==="-"?ep(e,TM):ep(e,CM)));const TM=Number.MIN_SAFE_INTEGER.toString(),AM=_l?BigInt(Number.MIN_SAFE_INTEGER):void 0,CM=Number.MAX_SAFE_INTEGER.toString(),PM=_l?BigInt(Number.MAX_SAFE_INTEGER):void 0;function ep(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],s=t[n];if(i>s)return!1;if(i<s)return!0}}const RM=typeof Uint8Array.prototype.slice=="function";let LM,ye=0,De=0;function np(e){const t=e>>>0;ye=t,De=(e-t)/4294967296>>>0}function Or(e){if(e<0){np(-e);const[t,n]=Fu(ye,De);ye=t>>>0,De=n>>>0}else np(e)}function Du(e){const t=LM||(LM=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),De=0,ye=t.getUint32(0,!0)}function Um(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Oo(e,t)}function IM(e,t){return Tn(Zr()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Oo(e,t))}function Fm(e,t){return Zr()?Tn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):Tn(Uu(e,t))}function Oo(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else Zr()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+ip(n)+ip(e));return n}function ip(e){return e=String(e),"0000000".slice(e.length)+e}function Uu(e,t){if(2147483648&t)if(Zr())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=Fu(e,t);e="-"+Oo(n,i)}else e=Oo(e,t);return e}function vl(e){if(e.length<16)Or(Number(e));else if(Zr())e=BigInt(e),ye=Number(e&BigInt(4294967295))>>>0,De=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");De=ye=0;const n=e.length;for(let i=t,s=(n-t)%6+t;s<=n;i=s,s+=6){const r=Number(e.slice(i,s));De*=1e6,ye=1e6*ye+r,ye>=4294967296&&(De+=Math.trunc(ye/4294967296),De>>>=0,ye>>>=0)}if(t){const[i,s]=Fu(ye,De);ye=i,De=s}}}function Fu(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Jn(e){return Array.prototype.slice.call(e)}const Ko=typeof BigInt=="function"?BigInt.asIntN:void 0,DM=typeof BigInt=="function"?BigInt.asUintN:void 0,zs=Number.isSafeInteger,xl=Number.isFinite,zr=Math.trunc,UM=Tn(0);function To(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function ui(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function zo(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function Nm(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const FM=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function $o(e){switch(typeof e){case"bigint":return!0;case"number":return xl(e);case"string":return FM.test(e);default:return!1}}function to(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return xl(e)?0|e:void 0}function Bm(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return xl(e)?e>>>0:void 0}function km(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(vl(e),Uu(ye,De))}function Nu(e){if(e=zr(e),!zs(e)){Or(e);var t=ye,n=De;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=Um(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function Om(e){var t=zr(Number(e));return zs(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),km(e))}function zm(e){var t=zr(Number(e));return zs(t)?Tn(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),Zr()?Tn(Ko(64,BigInt(e))):Tn(km(e)))}function Gm(e){return zs(e)?e=Tn(Nu(e)):(e=zr(e),zs(e)?e=String(e):(Or(e),e=Uu(ye,De)),e=Tn(e)),e}function el(e){const t=typeof e;return e==null?e:t==="bigint"?Tn(Ko(64,e)):$o(e)?t==="string"?zm(e):Gm(e):void 0}function Hm(e){if(typeof e!="string")throw Error();return e}function Zo(e){if(e!=null&&typeof e!="string")throw Error();return e}function Ye(e){return e==null||typeof e=="string"?e:void 0}function Bu(e,t,n,i){return e!=null&&e[Br]===kr?e:Array.isArray(e)?((i=(n=0|e[yt])|32&i|2&i)!==n&&Ge(e,i),new t(e)):(n?2&i?((e=t[$f])||(jo((e=new t).v),e=t[$f]=e),t=e):t=new t:t=void 0,t)}function NM(e,t,n){if(t)t:{if(!$o(t=e))throw Kh("int64");switch(typeof t){case"string":t=zm(t);break t;case"bigint":t=Tn(Ko(64,t));break t;default:t=Gm(t)}}else t=el(e);return(e=t)==null?n?UM:void 0:e}const BM={};let kM=(function(){try{return ml(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class yc{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const OM=kM?(Object.setPrototypeOf(yc.prototype,Map.prototype),Object.defineProperties(yc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),yc):class extends Map{constructor(){super()}};function sp(e){return e}function Sc(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var Oi=class extends OM{constructor(e,t,n=sp,i=sp){super(),this.J=0|e[yt],this.K=t,this.S=n,this.fa=this.K?zM:i;for(let s=0;s<e.length;s++){const r=e[s],o=n(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return ko(Array.from(super.entries(),e))}clear(){Sc(this),super.clear()}delete(e){return Sc(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new Qf(e,GM,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new Qf(e,Oi.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,s)=>{e.call(t,s.get(i),i,s)})):super.forEach(e,t)}set(e,t){return Sc(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function zM(e,t,n,i,s,r){return e=Bu(e,i,n,r),s&&(e=Ou(e)),e}function GM(e){return[e,this.get(e)]}let HM;function rp(){return HM||(HM=new Oi(jo([]),void 0,void 0,void 0,BM))}function yl(e){return wn?e[wn]:void 0}function nl(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}Oi.prototype.toJSON=void 0;var Jh=class{};const VM={Ka:!0};function WM(e,t){t<100||Nr(SM,1)}function Sl(e,t,n,i){const s=i!==void 0;i=!!i;var r,o=wn;!s&&Jr&&o&&(r=e[o])&&nl(r,WM),o=[];var a=e.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=e[d];if(f!=null&&(f=n(f,i))!=null)if(h&&d>=r){const m=d-u;(t??(t={}))[m]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=n(a,i))==null)continue;let m;d=+f,h&&!Number.isNaN(d)&&(m=d+u)<r?o[m]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&wn&&(e=yl(e))&&e instanceof Jh&&(o[wn]=(function(f){const m=new Jh;return nl(f,((_,g,p)=>{m[g]=Jn(p)})),m.da=f.da,m})(e)),o}function XM(e){return e[0]=Go(e[0]),e[1]=Go(e[1]),e}function Go(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return Zh(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[yt];return e.length===0&&1&t?void 0:Sl(e,t,Go)}if(e!=null&&e[Br]===kr)return Vm(e);if(e instanceof di){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Tm){for(var n="",i=0,s=t.length-10240;i<s;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),wm(),n=bm[n],i=Array(Math.floor(t.length/3)),s=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=n[r>>2];r=n[(3&r)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+s}t=i.join("")}e=e.g=t}return e}return e instanceof Oi?e=e.size!==0?e.V(XM):void 0:void 0}return e}let qM,YM;function Vm(e){return Sl(e=e.v,0|e[yt],Go)}function Ls(e,t){return Wm(e,t[0],t[1])}function Wm(e,t,n,i=0){if(e==null){var s=32;n?(e=[n],s|=128):e=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(s=0|e[yt],qf&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(qf)throw Error("carr");Nr(MM,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Ge(e,s|i),e;if(n&&(s|=128,n!==e[0]))throw Error("mid");t:{s|=64;var r=(n=e).length;if(r){var o=r-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(n[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return Ge(e,64|s|i),e}function jM(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[yt];return e.length===0&&1&n?void 0:op(e,n,t)}if(e!=null&&e[Br]===kr)return ap(e);if(e instanceof Oi){if(2&(t=e.J))return e;if(!e.size)return;if(n=jo(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[Br]===kr?ap(s):Array.isArray(s)?op(s,0|s[yt],!!(32&t)):void 0,i[1]=s}return n}return e instanceof di?e:void 0}function op(e,t,n){return 2&t||(!n||4096&t||16&t?e=eo(e,t,!1,n&&!(16&t)):(Yo(e,34),4&t&&Object.freeze(e))),e}function ku(e,t,n){return e=new e.constructor(t),n&&(e.h=Os),e.m=Os,e}function ap(e){const t=e.v,n=0|t[yt];return An(e,n)?e:zu(e,t,n)?ku(e,t):eo(t,n)}function eo(e,t,n,i){return i??(i=!!(34&t)),e=Sl(e,t,jM,i),i=32,n&&(i|=2),Ge(e,t=16769217&t|i),e}function Ou(e){const t=e.v,n=0|t[yt];return An(e,n)?zu(e,t,n)?ku(e,t,!0):new e.constructor(eo(t,n,!1)):e}function no(e){if(e.h!==Os)return!1;var t=e.v;return Yo(t=eo(t,0|t[yt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function io(e){if(!no(e)&&An(e,0|e.v[yt]))throw Error()}function Hs(e,t){t===void 0&&(t=0|e[yt]),32&t&&!(4096&t)&&Ge(e,4096|t)}function zu(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Ge(t,2|n),e.h=Os,!0)}const Xm=Tn(0),Zi={};function Se(e,t,n,i,s){if((t=zi(e.v,t,n,s))!==null||i&&e.m!==Os)return t}function zi(e,t,n,i){if(t===-1)return null;const s=t+(n?0:-1),r=e.length-1;let o,a;if(!(r<1+(n?0:-1))){if(s>=r)if(o=e[r],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(s!==r)return;n=o}else n=e[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[s]=i,i}return n}}function oe(e,t,n,i){io(e),Be(e=e.v,0|e[yt],t,n,i)}function Be(e,t,n,i,s){const r=n+(s?0:-1);var o=e.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return r<=o?(e[r]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[yt]))>>14&1023||536870912)?i!=null&&(e[o+(s?0:-1)]={[n]:i}):e[r]=i),t)}function Ts(){return EM===void 0?2:4}function As(e,t,n,i,s){let r=e.v,o=0|r[yt];i=An(e,o)?1:i,s=!!s||i===3,i===2&&no(e)&&(r=e.v,o=0|r[yt]);let a=(e=Gu(r,t))===Gs?7:0|e[yt],l=Hu(a,o);var c=!(4&l);if(c){4&l&&(e=Jn(e),a=0,l=Ds(l,o),o=Be(r,o,t,e));let h=0,u=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[u++]=d)}u<h&&(e.length=u),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Ge(e,l),2&l&&Object.freeze(e)),qm(e,l,r,o,t,i,c,s)}function qm(e,t,n,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Is(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Ge(e,t),Object.freeze(e)):(r===2&&Is(t)&&(e=Jn(e),l=0,t=Ds(t,i),i=Be(n,i,s,e)),Is(t)||(a||(t|=16),t!==l&&Ge(e,t))),2&t||!(4096&t||16&t)||Hs(n,i),e}function Gu(e,t,n){return e=zi(e,t,n),Array.isArray(e)?e:Gs}function Hu(e,t){return 2&t&&(e|=2),1|e}function Is(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Ym(e){return Iu(e,!0)}function jm(e){e=Jn(e);for(let t=0;t<e.length;t++){const n=e[t]=Jn(e[t]);Array.isArray(n[1])&&(n[1]=jo(n[1]))}return ko(e)}function ns(e,t,n,i){io(e),Be(e=e.v,0|e[yt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function so(e,t,n){if(2&t)throw Error();const i=Qr(t);let s=Gu(e,n,i),r=s===Gs?7:0|s[yt],o=Hu(r,t);return(2&o||Is(o)||16&o)&&(o===r||Is(o)||Ge(s,o),s=Jn(s),r=0,o=Ds(o,t),Be(e,t,n,s,i)),o&=-13,o!==r&&Ge(s,o),s}function Mc(e,t){var n=Og;return Wu(Vu(e=e.v),e,void 0,n)===t?t:-1}function Vu(e){if(Jr)return e[_o]??(e[_o]=new Map);if(_o in e)return e[_o];const t=new Map;return Object.defineProperty(e,_o,{value:t}),t}function Km(e,t,n,i,s){const r=Vu(e),o=Wu(r,e,t,n,s);return o!==i&&(o&&(t=Be(e,t,o,void 0,s)),r.set(n,i)),t}function Wu(e,t,n,i,s){let r=e.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];zi(t,a,s)!=null&&(r!==0&&(n=Be(t,n,r,void 0,s)),r=a)}return e.set(i,r),r}function Xu(e,t,n){let i=0|e[yt];const s=Qr(i),r=zi(e,n,s);let o;if(r!=null&&r[Br]===kr){if(!An(r))return no(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[yt];2&a&&(o=eo(o,a))}return o=Ls(o,t),o!==r&&Be(e,i,n,o,s),o}function $m(e,t,n,i,s){let r=!1;if((i=zi(e,i,s,(o=>{const a=Bu(o,n,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!An(i)&&Hs(e,t),i}function te(e,t,n,i){let s=e.v,r=0|s[yt];if((t=$m(s,r,t,n,i))==null)return t;if(r=0|s[yt],!An(e,r)){const o=Ou(t);o!==t&&(no(e)&&(s=e.v,r=0|s[yt]),r=Be(s,r,n,t=o,i),Hs(s,r))}return t}function Zm(e,t,n,i,s,r,o,a){var l=An(e,n);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&no(e)&&(n=0|(t=e.v)[yt]);var c=(e=Gu(t,s))===Gs?7:0|e[yt],h=Hu(c,n);if(a=!(4&h)){var u=e,d=n;const f=!!(2&h);f&&(d|=2);let m=!f,_=!0,g=0,p=0;for(;g<u.length;g++){const w=Bu(u[g],i,!1,d);if(w instanceof i){if(!f){const x=An(w);m&&(m=!x),_&&(_=x)}u[p++]=w}}p<g&&(u.length=p),h|=4,h=_?-4097&h:4096|h,h=m?8|h:-9&h}if(h!==c&&(Ge(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Is(h)&&(e=Jn(e),h=Ds(h,n),n=Be(t,n,s,e)),i=e,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Ou(u))&&(i[c]=h);l|=8,Ge(e,h=l=i.length?4096|l:-4097&l)}return qm(e,h,t,n,s,r,a,o)}function Gi(e,t,n){const i=e.v;return Zm(e,i,0|i[yt],t,n,Ts(),!1,!0)}function Jm(e){return e==null&&(e=void 0),e}function At(e,t,n,i,s){return oe(e,n,i=Jm(i),s),i&&!An(i)&&Hs(e.v),e}function Lo(e,t,n,i){t:{var s=i=Jm(i);io(e);const r=e.v;let o=0|r[yt];if(s==null){const a=Vu(r);if(Wu(a,r,o,n)!==t)break t;a.set(n,0)}else o=Km(r,o,n,t);Be(r,o,t,s)}i&&!An(i)&&Hs(e.v)}function Ds(e,t){return-273&(2&t?2|e:-3&e)}function qu(e,t,n,i){var s=i;io(e),e=Zm(e,i=e.v,0|i[yt],n,t,2,!0),s=s??new n,e.push(s),t=n=e===Gs?7:0|e[yt],(s=An(s))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Ge(e,n),s||Hs(i)}function Hn(e,t,n){return to(Se(e,t,void 0,n))}function Re(e,t){return Se(e,t,void 0,void 0,ui)??0}function Hi(e,t,n){if(n!=null){if(typeof n!="number"||!xl(n))throw Kh("int32");n|=0}oe(e,t,n)}function wt(e,t,n){oe(e,t,To(n))}function Cn(e,t,n){ns(e,t,Zo(n),"")}function il(e,t,n){{io(e);const o=e.v;let a=0|o[yt];if(n==null)Be(o,a,t);else{var i=e=n===Gs?7:0|n[yt],s=Is(e),r=s||Object.isFrozen(n);for(s||(e=0),r||(n=Jn(n),i=0,e=Ds(e,a),r=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,s=0;s<n.length;s++){const l=n[s],c=Hm(l);Object.is(l,c)||(r&&(n=Jn(n),i=0,e=Ds(e,a),r=!1),n[s]=c)}e!==i&&(r&&(n=Jn(n),e=Ds(e,a)),Ge(n,e)),Be(o,a,t,n)}}}function Ml(e,t,n){io(e),As(e,t,Ye,2,!0).push(Hm(n))}var ur=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function Yu(e,t){if(typeof e=="string")return new ur(Am(e),t);if(Array.isArray(e))return new ur(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new ur(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new ur(e,!1);if(e.constructor===di)return t=Lu(e)||new Uint8Array(0),new ur(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new ur(e,!1);throw Error()}function ju(e,t){let n,i=0,s=0,r=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<r,r+=7;while(r<32&&128&n);if(r>32)for(s|=(127&n)>>4,r=3;r<32&&128&n;r+=7)n=o[a++],s|=(127&n)<<r;if(Us(e,a),!(128&n))return t(i>>>0,s>>>0);throw Error()}function Ku(e){let t=0,n=e.g;const i=n+10,s=e.h;for(;n<i;){const r=s[n++];if(t|=r,(128&r)==0)return Us(e,n),!!(127&t)}throw Error()}function cs(e){const t=e.h;let n=e.g,i=t[n++],s=127&i;if(128&i&&(i=t[n++],s|=(127&i)<<7,128&i&&(i=t[n++],s|=(127&i)<<14,128&i&&(i=t[n++],s|=(127&i)<<21,128&i&&(i=t[n++],s|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return Us(e,n),s}function pi(e){return cs(e)>>>0}function sl(e){var t=e.h;const n=e.g;var i=t[n],s=t[n+1];const r=t[n+2];return t=t[n+3],Us(e,e.g+4),e=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:e*(1/0):i==0?1401298464324817e-60*e*s:e*Math.pow(2,i-150)*(s+8388608)}function KM(e){return cs(e)}function Us(e,t){if(e.g=t,t>e.l)throw Error()}function Qm(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function tg(e,t){if(t==0)return ks();var n=Qm(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):RM?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?ks():new di(n,Fr)}var lp=[];function eg(e,t,n,i){if(rl.length){const s=rl.pop();return s.o(i),s.g.init(e,t,n,i),s}return new $M(e,t,n,i)}function ng(e){e.g.clear(),e.l=-1,e.h=-1,rl.length<100&&rl.push(e)}function ig(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=pi(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function ja(e){switch(e.h){case 0:e.h!=0?ja(e):Ku(e.g);break;case 1:Us(e=e.g,e.g+8);break;case 2:if(e.h!=2)ja(e);else{var t=pi(e.g);Us(e=e.g,e.g+t)}break;case 5:Us(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!ig(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}ja(e)}break;default:throw Error()}}function Jo(e,t,n){const i=e.g.l;var s=pi(e.g);let r=(s=e.g.g+s)-i;if(r<=0&&(e.g.l=s,n(t,e,void 0,void 0,void 0),r=s-e.g.g),r)throw Error();return e.g.g=s,e.g.l=i,t}function $u(e){var t=pi(e.g),n=Qm(e=e.g,t);if(e=e.h,cM){var i,s=e;(i=xc)||(i=xc=new TextDecoder("utf-8",{fatal:!0})),t=n+t,s=n===0&&t===s.length?s:s.subarray(n,t);try{var r=i.decode(s)}catch(a){if(La===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),La=!0}catch{La=!1}}throw!La&&(xc=void 0),a}}else{t=(r=n)+t,n=[];let a,l=null;for(;r<t;){var o=e[r++];o<128?n.push(o):o<224?r>=t?ys():(a=e[r++],o<194||(192&a)!=128?(r--,ys()):n.push((31&o)<<6|63&a)):o<240?r>=t-1?ys():(a=e[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[r++]))!=128?(r--,ys()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?ys():(a=e[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[r++]))!=128||(192&(s=e[r++]))!=128?(r--,ys()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):ys(),n.length>=8192&&(l=Xf(l,n),n.length=0)}r=Xf(l,n)}return r}function sg(e){const t=pi(e.g);return tg(e.g,t)}function El(e,t,n){var i=pi(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var $M=class{constructor(e,t,n,i){if(lp.length){const s=lp.pop();s.init(e,t,n,i),e=s}else e=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=Yu(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},rl=[];function cp(e){return e?/^\d+$/.test(e)?(vl(e),new Qh(ye,De)):null:ZM||(ZM=new Qh(0,0))}var Qh=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let ZM;function hp(e){return e?/^-?\d+$/.test(e)?(vl(e),new tu(ye,De)):null:JM||(JM=new tu(0,0))}var tu=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let JM;function br(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function ro(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function bl(e,t){if(t>=0)ro(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function Zu(e){var t=ye;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function Gr(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Wn(e,t,n){ro(e.g,8*t+n)}function Ju(e,t){return Wn(e,t,2),t=e.g.end(),Gr(e,t),t.push(e.h),t}function Qu(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function wl(e,t,n){Wn(e,t,2),ro(e.g,n.length),Gr(e,e.g.end()),Gr(e,n)}function ol(e,t,n,i){n!=null&&(t=Ju(e,t),i(n,e),Qu(e,t))}function gi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var td=gi(),rg=gi(),ed=gi(),nd=gi(),id=gi(),og=gi(),QM=gi(),Tl=gi(),ag=gi(),lg=gi();function _i(e,t,n){var i=e.v;wn&&wn in i&&(i=i[wn])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var St=class{constructor(e,t){this.v=Wm(e,t,void 0,2048)}toJSON(){return Vm(this)}j(){var s;var e=UE,t=this.v,n=e.g,i=wn;if(Jr&&i&&((s=t[i])==null?void 0:s[n])!=null&&Nr(yM,3),t=e.g,Zf&&wn&&Zf===void 0&&(i=(n=this.v)[wn])&&(i=i.da))try{i(n,t,VM)}catch(r){Em(r)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[yt];return zu(this,e,t)?ku(this,e,!0):new this.constructor(eo(e,t,!1))}};St.prototype[Br]=kr,St.prototype.toString=function(){return this.v.toString()};var oo=class{constructor(e,t,n){this.g=e,this.h=t,e=td,this.l=!!e&&n===e||!1}};function Al(e,t){return new oo(e,t,td)}function cg(e,t,n,i,s){ol(e,n,fg(t,i),s)}const tE=Al((function(e,t,n,i,s){return e.h===2&&(Jo(e,Xu(t,i,n),s),!0)}),cg),eE=Al((function(e,t,n,i,s){return e.h===2&&(Jo(e,Xu(t,i,n),s),!0)}),cg);var Cl=Symbol(),Pl=Symbol(),eu=Symbol(),up=Symbol(),dp=Symbol();let hg,ug;function Vs(e,t,n,i){var s=i[e];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return qM||(qM=[0,void 0,!0]);case"number":return u>0?void 0:u===0?YM||(YM=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,hg??(hg=r),ug??(ug=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof oo?u=r:(u=tE,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?n(s,l,u,c,d):t(s,l,u,d)}}return i[e]=s}function dg(e){return Array.isArray(e)?e[0]instanceof oo?e:[eE,e]:[e,void 0]}function fg(e,t){return e instanceof St?e.v:Array.isArray(e)?Ls(e,t):void 0}function sd(e,t,n,i){const s=n.g;e[t]=i?(r,o,a)=>s(r,o,a,i):s}function rd(e,t,n,i,s){const r=n.g;let o,a;e[t]=(l,c,h)=>r(l,c,h,a||(a=Vs(Pl,sd,rd,i).T),o||(o=od(i)),s)}function od(e){let t=e[eu];if(t!=null)return t;const n=Vs(Pl,sd,rd,e);return t=n.ma?(i,s)=>hg(i,s,n):(i,s)=>{for(;ig(s)&&s.h!=4;){var r=s.l,o=n[r];if(o==null){var a=n.ba;a&&(a=a[r])&&(a=iE(a))!=null&&(o=n[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,ja(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=tg(a.g,l);o=void 0,a=i,l&&((o=a[wn]??(a[wn]=new Jh))[r]??(o[r]=[])).push(l)}}return(i=yl(i))&&(i.da=n.qa[dp]),!0},e[eu]=t,e[dp]=nE.bind(e),t}function nE(e,t,n,i){var s=this[Pl];const r=this[eu],o=Ls(void 0,s.T),a=yl(e);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=eg(f);try{l=!0,r(o,h)}finally{ng(h)}}else i==null||i(e,u,d)},t==null)nl(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|e[yt];if(2&h&&2048&h&&!(n!=null&&n.Ka))throw Error();const u=Qr(h),d=(f,m)=>{if(zi(e,f,u)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}m!=null&&(h=Be(e,h,f,m,u)),delete a[f]};t==null?Im(o,0|o[yt],((f,m)=>{d(f,m)})):d(t,zi(o,t,u))}}}}function iE(e){const t=(e=dg(e))[0].g;if(e=e[1]){const n=od(e),i=Vs(Pl,sd,rd,e).T;return(s,r,o)=>t(s,r,o,i,n)}return t}function Rl(e,t,n){e[t]=n.h}function Ll(e,t,n,i){let s,r;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,r||(r=Vs(Cl,Rl,Ll,i).T),s||(s=pg(i)))}function pg(e){let t=e[up];if(!t){const n=Vs(Cl,Rl,Ll,e);t=(i,s)=>mg(i,s,n),e[up]=t}return t}function mg(e,t,n){Im(e,0|e[yt],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=dg(l))[0].h;if(l=l[1]){const h=pg(l),u=Vs(Cl,Rl,Ll,l).T;l=o.ma?ug(u,h):(d,f,m)=>c(d,f,m,u,h)}else l=c;return o[a]=l}})(n,i);r?r(t,s,i):i<500||Nr($h,3)}})),(e=yl(e))&&nl(e,((i,s,r)=>{for(Gr(t,t.g.end()),i=0;i<r.length;i++)Gr(t,Lu(r[i])||new Uint8Array(0))}))}const sE=Tn(0);function ao(e,t){if(Array.isArray(t)){var n=0|t[yt];if(4&n)return t;for(var i=0,s=0;i<t.length;i++){const r=e(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(e=-1537&(5|n))!==n&&Ge(t,e),2&e&&Object.freeze(t),t}}function tn(e,t,n){return new oo(e,t,n)}function lo(e,t,n){return new oo(e,t,n)}function en(e,t,n){Be(e,0|e[yt],t,n,Qr(0|e[yt]))}var rE=Al((function(e,t,n,i,s){if(e.h!==2)return!1;if(e=Jn(e=Jo(e,Ls([void 0,void 0],i),s)),s=Qr(i=0|t[yt]),2&i)throw Error();let r=zi(t,n,s);if(r instanceof Oi)(2&r.J)!=0?(r=r.V(),r.push(e),Be(t,i,n,r,s)):r.Ma(e);else if(Array.isArray(r)){var o=0|r[yt];8192&o||Ge(r,o|=8192),2&o&&(r=jm(r),Be(t,i,n,r,s)),r.push(e)}else Be(t,i,n,ko([e]),s);return!0}),(function(e,t,n,i,s){if(t instanceof Oi)t.forEach(((r,o)=>{ol(e,n,Ls([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&ol(e,n,Ls(o,i),s)}ko(t)}}));function gg(e,t,n){(t=ui(t))!=null&&(Wn(e,n,5),e=e.g,Du(t),Zu(e))}function _g(e,t,n){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Ko(64,i));if($o(i)){if(s==="string")return Om(i);if(s==="number")return Nu(i)}})(t),t!=null&&(typeof t=="string"&&hp(t),t!=null))switch(Wn(e,n,0),typeof t){case"number":e=e.g,Or(t),br(e,ye,De);break;case"bigint":n=BigInt.asUintN(64,t),n=new tu(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),br(e.g,n.h,n.g);break;default:n=hp(t),br(e.g,n.h,n.g)}}function vg(e,t,n){(t=to(t))!=null&&t!=null&&(Wn(e,n,0),bl(e.g,t))}function xg(e,t,n){(t=Nm(t))!=null&&(Wn(e,n,0),e.g.g.push(t?1:0))}function yg(e,t,n){(t=Ye(t))!=null&&wl(e,n,Mm(t))}function Sg(e,t,n,i,s){ol(e,n,fg(t,i),s)}function Mg(e,t,n){(t=t==null||typeof t=="string"||t instanceof di?t:void 0)!=null&&wl(e,n,Yu(t,!0).buffer)}function Eg(e,t,n){(t=Bm(t))!=null&&t!=null&&(Wn(e,n,0),ro(e.g,t))}function bg(e,t,n){return(e.h===5||e.h===2)&&(t=so(t,0|t[yt],n),e.h==2?El(e,sl,t):t.push(sl(e.g)),!0)}var Ue=tn((function(e,t,n){return e.h===5&&(en(t,n,sl(e.g)),!0)}),gg,Tl),oE=lo(bg,(function(e,t,n){if((t=ao(ui,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Wn(i,s,5),i=i.g,Du(r),Zu(i))}}),Tl),ad=lo(bg,(function(e,t,n){if((t=ao(ui,t))!=null&&t.length){Wn(e,n,2),ro(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,Du(t[i]),Zu(n)}}),Tl),aE=tn((function(e,t,n){return e.h===5&&(en(t,n,(e=sl(e.g))===0?void 0:e),!0)}),gg,Tl),hs=tn((function(e,t,n){return e.h!==0?e=!1:(en(t,n,ju(e.g,Fm)),e=!0),e}),_g,og),Ec=tn((function(e,t,n){return e.h!==0?t=!1:(en(t,n,(e=ju(e.g,Fm))===sE?void 0:e),t=!0),t}),_g,og),lE=tn((function(e,t,n){return e.h!==0?e=!1:(en(t,n,ju(e.g,IM)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(DM(64,i));if($o(i)){if(s==="string")return s=zr(Number(i)),zs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(vl(i),i=Oo(ye,De))),i;if(s==="number")return(i=zr(i))>=0&&zs(i)||(Or(i),i=Um(ye,De)),i}})(t),t!=null&&(typeof t=="string"&&cp(t),t!=null))switch(Wn(e,n,0),typeof t){case"number":e=e.g,Or(t),br(e,ye,De);break;case"bigint":n=BigInt.asUintN(64,t),n=new Qh(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),br(e.g,n.h,n.g);break;default:n=cp(t),br(e.g,n.h,n.g)}}),QM),Ne=tn((function(e,t,n){return e.h===0&&(en(t,n,cs(e.g)),!0)}),vg,nd),Qo=lo((function(e,t,n){return(e.h===0||e.h===2)&&(t=so(t,0|t[yt],n),e.h==2?El(e,cs,t):t.push(cs(e.g)),!0)}),(function(e,t,n){if((t=ao(to,t))!=null&&t.length){n=Ju(e,n);for(let i=0;i<t.length;i++)bl(e.g,t[i]);Qu(e,n)}}),nd),xr=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=cs(e.g))===0?void 0:e),!0)}),vg,nd),Me=tn((function(e,t,n){return e.h===0&&(en(t,n,Ku(e.g)),!0)}),xg,rg),Fs=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=Ku(e.g))===!1?void 0:e),!0)}),xg,rg),Je=lo((function(e,t,n){return e.h===2&&(e=$u(e),so(t,0|t[yt],n).push(e),!0)}),(function(e,t,n){if((t=ao(Ye,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&wl(i,s,Mm(r))}}),ed),ss=tn((function(e,t,n){return e.h===2&&(en(t,n,(e=$u(e))===""?void 0:e),!0)}),yg,ed),ae=tn((function(e,t,n){return e.h===2&&(en(t,n,$u(e)),!0)}),yg,ed),We=(function(e,t,n=td){return new oo(e,t,n)})((function(e,t,n,i,s){return e.h===2&&(i=Ls(void 0,i),so(t,0|t[yt],n).push(i),Jo(e,i,s),!0)}),(function(e,t,n,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Sg(e,t[r],n,i,s);1&(e=0|t[yt])||Ge(t,1|e)}})),me=Al((function(e,t,n,i,s,r){if(e.h!==2)return!1;let o=0|t[yt];return Km(t,o,r,n,Qr(o)),Jo(e,t=Xu(t,i,n),s),!0}),Sg),wg=tn((function(e,t,n){return e.h===2&&(en(t,n,sg(e)),!0)}),Mg,ag),cE=lo((function(e,t,n){return(e.h===0||e.h===2)&&(t=so(t,0|t[yt],n),e.h==2?El(e,pi,t):t.push(pi(e.g)),!0)}),(function(e,t,n){if((t=ao(Bm,t))!=null)for(let o=0;o<t.length;o++){var i=e,s=n,r=t[o];r!=null&&(Wn(i,s,0),ro(i.g,r))}}),id),hE=tn((function(e,t,n){return e.h===0&&(en(t,n,(e=pi(e.g))===0?void 0:e),!0)}),Eg,id),Qe=tn((function(e,t,n){return e.h===0&&(en(t,n,cs(e.g)),!0)}),(function(e,t,n){(t=to(t))!=null&&(t=parseInt(t,10),Wn(e,n,0),bl(e.g,t))}),lg);class uE{constructor(t,n){var i=Rn;this.g=t,this.h=n,this.m=te,this.j=At,this.defaultValue=void 0,this.l=i.Oa!=null?Dm:void 0}register(){ml(this)}}function vi(e,t){return new uE(e,t)}function us(e,t){return(n,i)=>{{const r={ea:!0};i&&Object.assign(r,i),n=eg(n,void 0,void 0,r);try{const o=new e,a=o.v;od(t)(a,n);var s=o}finally{ng(n)}}return s}}function Il(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};mg(this.v,t,Vs(Cl,Rl,Ll,e)),Gr(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];n.set(a,r),r+=a.length}return t.l=[n],n}}var fp=class extends St{constructor(e){super(e)}},pp=[0,ss,tn((function(e,t,n){return e.h===2&&(en(t,n,(e=sg(e))===ks()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof St){const i=t.Ra;return void(i?(t=i(t),t!=null&&wl(e,n,Yu(t,!0).buffer)):Nr($h,3))}if(Array.isArray(t))return void Nr($h,3)}Mg(e,t,n)}),ag)];let bc,mp=globalThis.trustedTypes;function gp(e){var t;return bc===void 0&&(bc=(function(){let n=null;if(!mp)return n;try{const i=s=>s;n=mp.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=bc)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function Ia(e,...t){if(t.length===0)return gp(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return gp(n)}var Tg=[0,Ne,Qe,Me,-1,Qo,Qe,-1,Me],dE=class extends St{constructor(e){super(e)}},Ag=[0,Me,ae,Me,Qe,-1,lo((function(e,t,n){return(e.h===0||e.h===2)&&(t=so(t,0|t[yt],n),e.h==2?El(e,KM,t):t.push(cs(e.g)),!0)}),(function(e,t,n){if((t=ao(to,t))!=null&&t.length){n=Ju(e,n);for(let i=0;i<t.length;i++)bl(e.g,t[i]);Qu(e,n)}}),lg),ae,-1,[0,Me,-1],Qe,Me,-1],Cg=[0,3,Me,-1,2,[0,[2],Ne,me,[0,tn((function(e,t,n){return e.h===0&&(en(t,n,pi(e.g)),!0)}),Eg,id)]],[0,Qe,Me,Qe,Me,Qe,Me,ae,-1],[0,[3,4],ae,-1,me,[0,Ne],me,[0,Qe]],[0]],Pg=[0,ae,-2],_p=class extends St{constructor(e){super(e)}},Rg=[0],Lg=[0,Ne,Me,1,Me,-4],Rn=class extends St{constructor(e){super(e,2)}},ke={};ke[336783863]=[0,ae,Me,-1,Ne,[0,[1,2,3,4,5,6,7,8,9],me,Rg,me,Ag,me,Pg,me,Lg,me,Tg,me,[0,ae,-2],me,[0,ae,Qe],me,Cg,me,[0,Qe,-1,Me]],[0,ae],Me,[0,[1,3],[2,4],me,[0,Qo],-1,me,[0,Je],-1,We,[0,ae,-1]],ae];var vp=[0,Ec,-1,Fs,-3,Ec,Qo,ss,xr,Ec,-1,Fs,xr,Fs,-2,ss];function ve(e,t){Ml(e,3,t)}function qt(e,t){Ml(e,4,t)}var mn=class extends St{constructor(e){super(e,500)}o(e){return At(this,0,7,e)}},Io=[-1,{}],xp=[0,ae,1,Io],yp=[0,ae,Je,Io];function Xn(e,t){qu(e,1,mn,t)}function be(e,t){Ml(e,10,t)}function ee(e,t){Ml(e,15,t)}var Ln=class extends St{constructor(e){super(e,500)}o(e){return At(this,0,1001,e)}},Ig=[-500,We,[-500,ss,-1,Je,-3,[-2,ke,Me],We,pp,xr,-1,xp,yp,We,[0,ss,Fs],ss,vp,xr,Je,987,Je],4,We,[-500,ae,-1,[-1,{}],998,ae],We,[-500,ae,Je,-1,[-2,{},Me],997,Je,-1],xr,We,[-500,ae,Je,Io,998,Je],Je,xr,xp,yp,We,[0,ss,-1,Io],Je,-2,vp,ss,-1,Fs,[0,Fs,hE],978,Io,We,pp];Ln.prototype.g=Il(Ig);var fE=us(Ln,Ig),pE=class extends St{constructor(e){super(e)}},Dg=class extends St{constructor(e){super(e)}g(){return Gi(this,pE,1)}},Ug=[0,We,[0,Ne,Ue,ae,-1]],Dl=us(Dg,Ug),mE=class extends St{constructor(e){super(e)}},gE=class extends St{constructor(e){super(e)}},wc=class extends St{constructor(e){super(e)}l(){return te(this,mE,2)}g(){return Gi(this,gE,5)}},Fg=us(class extends St{constructor(e){super(e)}},[0,Je,Qo,ad,[0,Qe,[0,Ne,-3],[0,Ue,-3],[0,Ne,-1,[0,We,[0,Ne,-2]]],We,[0,Ue,-1,ae,Ue]],ae,-1,hs,We,[0,Ne,Ue],Je,hs]),Ng=class extends St{constructor(e){super(e)}},wr=us(class extends St{constructor(e){super(e)}},[0,We,[0,Ue,-4]]),Bg=class extends St{constructor(e){super(e)}},ta=us(class extends St{constructor(e){super(e)}},[0,We,[0,Ue,-4]]),_E=class extends St{constructor(e){super(e)}},vE=[0,Ne,-1,ad,Qe],kg=class extends St{constructor(e){super(e)}};kg.prototype.g=Il([0,Ue,-4,hs]);var xE=class extends St{constructor(e){super(e)}},yE=us(class extends St{constructor(e){super(e)}},[0,We,[0,1,Ne,ae,Ug],hs]),Sp=class extends St{constructor(e){super(e)}},SE=class extends St{constructor(e){super(e)}na(){const e=Se(this,1,void 0,void 0,Ym);return e??ks()}},ME=class extends St{constructor(e){super(e)}},Og=[1,2],EE=us(class extends St{constructor(e){super(e)}},[0,We,[0,Og,me,[0,ad],me,[0,wg],Ne,ae],hs]),ld=class extends St{constructor(e){super(e)}},zg=[0,ae,Ne,Ue,Je,-1],Mp=class extends St{constructor(e){super(e)}},bE=[0,Me,-1],Ep=class extends St{constructor(e){super(e)}},Ka=[1,2,3,4,5,6],al=class extends St{constructor(e){super(e)}g(){return Se(this,1,void 0,void 0,Ym)!=null}l(){return Ye(Se(this,2))!=null}},Ce=class extends St{constructor(e){super(e)}g(){return Nm(Se(this,2))??!1}},Gg=[0,wg,ae,[0,Ne,hs,-1],[0,lE,hs]],Fe=[0,Gg,Me,[0,Ka,me,Lg,me,Ag,me,Tg,me,Rg,me,Pg,me,Cg],Qe],Ul=class extends St{constructor(e){super(e)}},cd=[0,Fe,Ue,-1,Ne],wE=vi(502141897,Ul);ke[502141897]=cd;var TE=us(class extends St{constructor(e){super(e)}},[0,[0,Qe,-1,oE,cE],vE]),Hg=class extends St{constructor(e){super(e)}},Vg=class extends St{constructor(e){super(e)}},nu=[0,Fe,Ue,[0,Fe],Me],AE=vi(508968150,Vg);ke[508968150]=[0,Fe,cd,nu,Ue,[0,[0,Gg]]],ke[508968149]=nu;var dr=class extends St{constructor(e){super(e)}l(){return te(this,ld,2)}g(){oe(this,2)}},Wg=[0,Fe,zg];ke[478825465]=Wg;var CE=class extends St{constructor(e){super(e)}},Xg=class extends St{constructor(e){super(e)}},hd=class extends St{constructor(e){super(e)}},ud=class extends St{constructor(e){super(e)}},qg=class extends St{constructor(e){super(e)}},bp=[0,Fe,[0,Fe],Wg,-1],Yg=[0,Fe,Ue,Ne],dd=[0,Fe,Ue],jg=[0,Fe,Yg,dd,Ue],PE=vi(479097054,qg);ke[479097054]=[0,Fe,jg,bp],ke[463370452]=bp,ke[464864288]=Yg;var RE=vi(462713202,ud);ke[462713202]=jg,ke[474472470]=dd;var LE=class extends St{constructor(e){super(e)}},Kg=class extends St{constructor(e){super(e)}},$g=class extends St{constructor(e){super(e)}},Zg=class extends St{constructor(e){super(e)}},fd=[0,Fe,Ue,-1,Ne],iu=[0,Fe,Ue,Me];Zg.prototype.g=Il([0,Fe,dd,[0,Fe],cd,nu,fd,iu]);var Jg=class extends St{constructor(e){super(e)}},IE=vi(456383383,Jg);ke[456383383]=[0,Fe,zg];var Qg=class extends St{constructor(e){super(e)}},DE=vi(476348187,Qg);ke[476348187]=[0,Fe,bE];var t1=class extends St{constructor(e){super(e)}},wp=class extends St{constructor(e){super(e)}},e1=[0,Qe,-1],UE=vi(458105876,class extends St{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[yt];return e=An(this,n),t=(function(i,s,r,o){var a=wp;!o&&no(i)&&(r=0|(s=i.v)[yt]);var l=zi(s,2);if(i=!1,l==null){if(o)return rp();l=[]}else if(l.constructor===Oi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[yt])):l=[];if(o){if(!l.length)return rp();i||(i=!0,jo(l))}else i&&(i=!1,ko(l),l=jm(l));return!i&&32&r&&Yo(l,32),r=Be(s,r,2,o=new Oi(l,a,NM,void 0)),i||Hs(s,r),o})(this,t,n,e),!e&&wp&&(t.ra=!0),t}});ke[458105876]=[0,e1,rE,[!0,hs,[0,ae,-1,Je]],[0,Qo,Me,Qe]];var pd=class extends St{constructor(e){super(e)}},n1=vi(458105758,pd);ke[458105758]=[0,Fe,ae,e1];var Tc=class extends St{constructor(e){super(e)}},Tp=[0,aE,-1,Fs],FE=class extends St{constructor(e){super(e)}},i1=class extends St{constructor(e){super(e)}},su=[1,2];i1.prototype.g=Il([0,su,me,Tp,me,[0,We,Tp]]);var s1=class extends St{constructor(e){super(e)}},NE=vi(443442058,s1);ke[443442058]=[0,Fe,ae,Ne,Ue,Je,-1,Me,Ue],ke[514774813]=fd;var r1=class extends St{constructor(e){super(e)}},BE=vi(516587230,r1);function ru(e,t){return t=t?t.clone():new ld,e.displayNamesLocale!==void 0?oe(t,1,Zo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&oe(t,1),e.maxResults!==void 0?Hi(t,2,e.maxResults):"maxResults"in e&&oe(t,2),e.scoreThreshold!==void 0?wt(t,3,e.scoreThreshold):"scoreThreshold"in e&&oe(t,3),e.categoryAllowlist!==void 0?il(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&oe(t,4),e.categoryDenylist!==void 0?il(t,5,e.categoryDenylist):"categoryDenylist"in e&&oe(t,5),t}function o1(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function md(e,t=-1,n=""){return{categories:e.map((i=>({index:Hn(i,1)??0??-1,score:Re(i,2)??0,categoryName:Ye(Se(i,3))??""??"",displayName:Ye(Se(i,4))??""??""}))),headIndex:t,headName:n}}function kE(e){const t={classifications:Gi(e,xE,1).map((n=>{var i;return md(((i=te(n,Dg,4))==null?void 0:i.g())??[],Hn(n,2)??0,Ye(Se(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(Zh(n)?n=Number(n):(n=Ko(64,n),n=Zh(n)?Number(n):String(n)),n):$o(n)?typeof n=="number"?Nu(n):Om(n):void 0})(Se(e,2,void 0,void 0,el))!=null&&(t.timestampMs=o1(Se(e,2,void 0,void 0,el)??Xm)),t}function a1(e){var o,a;var t=As(e,3,ui,Ts()),n=As(e,2,to,Ts()),i=As(e,1,Ye,Ts()),s=As(e,9,Ye,Ts());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:n[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=te(e,wc,4))==null?void 0:o.l())&&(r.boundingBox={originX:Hn(t,1,Zi)??0,originY:Hn(t,2,Zi)??0,width:Hn(t,3,Zi)??0,height:Hn(t,4,Zi)??0,angle:0}),(a=te(e,wc,4))==null?void 0:a.g().length)for(const l of te(e,wc,4).g())r.keypoints.push({x:Se(l,1,void 0,Zi,ui)??0,y:Se(l,2,void 0,Zi,ui)??0,score:Se(l,4,void 0,Zi,ui)??0,label:Ye(Se(l,3,void 0,Zi))??""});return r}function Fl(e){const t=[];for(const n of Gi(e,Bg,1))t.push({x:Re(n,1)??0,y:Re(n,2)??0,z:Re(n,3)??0,visibility:Re(n,4)??0});return t}function Do(e){const t=[];for(const n of Gi(e,Ng,1))t.push({x:Re(n,1)??0,y:Re(n,2)??0,z:Re(n,3)??0,visibility:Re(n,4)??0});return t}function Ap(e){return Array.from(e,(t=>t>127?t-256:t))}function Cp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,s=0;for(let r=0;r<e.length;r++)n+=e[r]*t[r],i+=e[r]*e[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}let Da;ke[516587230]=[0,Fe,fd,iu,Ue],ke[518928384]=iu;const OE=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function l1(e){if(e)return!0;if(Da===void 0)try{await WebAssembly.instantiate(OE),Da=!0}catch{Da=!1}return Da}async function Ua(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await l1(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var _r=class{};function c1(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function Pp(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function h1(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Mt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function Rp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=h1(t);return!e.l||i===e.i.canvas.width&&s===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=s),[i,s]}function Lp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=e.i.stringToNewUTF8(t[s]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const s of i)e.i._free(s);e.i._free(t)}function ii(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ji(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(s,r,o)=>{r?(n(i,o),i=[]):i.push(s)}}_r.forVisionTasks=function(e,t=!1){return Ua("vision",e??Ia``,t)},_r.forTextTasks=function(e,t=!1){return Ua("text",e??Ia``,t)},_r.forGenAiTasks=function(e,t=!1){return Ua("genai",e??Ia``,t)},_r.forAudioTasks=function(e,t=!1){return Ua("audio",e??Ia``,t)},_r.isSimdSupported=function(e=!1){return l1(e)};async function zE(e,t,n,i){return e=await(async(s,r,o,a,l)=>{if(r&&await Pp(r),!self.ModuleFactory||o&&(await Pp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s}),await e.o(i),e}function Ac(e,t){const n=te(e.baseOptions,al,1)||new al;typeof t=="string"?(oe(n,2,Zo(t)),oe(n,1)):t instanceof Uint8Array&&(oe(n,1,Iu(t,!1)),oe(n,2)),At(e.baseOptions,0,1,n)}function Ip(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function pt(e,t){e.C=Math.max(e.C,t)}function Nl(e,t){e.B=new mn,Cn(e.B,2,"PassThroughCalculator"),ve(e.B,"free_memory"),qt(e.B,"free_memory_unused_out"),be(t,"free_memory"),Xn(t,e.B)}function Hr(e,t){ve(e.B,t),qt(e.B,t+"_unused_out")}function Bl(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var ou=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,s,r,o,a;if(t){const l=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=te(this.baseOptions,al,1))!=null&&s.g()||(r=te(this.baseOptions,al,1))!=null&&r.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=te(c.baseOptions,Ep,3);if(!u){var d=u=new Ep,f=new _p;Lo(d,4,Ka,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new dE,Lo(h,2,Ka,d)):(h=u,d=new _p,Lo(h,4,Ka,d))),At(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Ac(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Ac(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{Ac(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=fE(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,Ip(this)}finishProcessing(){this.g.finishProcessing(),Ip(this)}close(){this.B=void 0,this.g.closeGraph()}};function os(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}ou.prototype.close=ou.prototype.close;class GE{constructor(t,n,i,s){this.g=t,this.h=n,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Dp(e,t,n){const i=e.g;if(n=os(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Up(e,t){const n=e.g,i=os(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const s=os(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const r=os(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new GE(n,i,s,r)}function gd(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function HE(e,t,n,i){return gd(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Up(e,!0)),n=e.u):(e.A||(e.A=Up(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function u1(e,t,n){return gd(e,t),e=os(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function d1(e,t,n){gd(e,t),e.B||(e.B=os(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function VE(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var f1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=os(e.createProgram(),"Failed to create WebGL program"),this.X=Dp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Dp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Li(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function au(e){var t=Li(e,1);if(!t){if(t=Li(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=Vr(e);var n=_d(e);if(d1(n,i,p1(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=n[r]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function p1(e){let t=Li(e,2);if(!t){const n=Vr(e);t=g1(e);const i=au(e),s=m1(e);n.texImage2D(n.TEXTURE_2D,0,s,e.width,e.height,0,n.RED,n.FLOAT,i),lu(e)}return t}function Vr(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=os(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function m1(e){if(e=Vr(e),!Fa)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))Fa=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Fa=e.R16F}return Fa}function _d(e){return e.l||(e.l=new f1),e.l}function g1(e){const t=Vr(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=Li(e,2);return n||(n=u1(_d(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function lu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var Fa,Ve=class{constructor(e,t,n,i,s,r,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Fp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Li(this,0)}ka(){return!!Li(this,1)}R(){return!!Li(this,2)}ja(){return(t=Li(e=this,0))||(t=au(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return au(this)}N(){return p1(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=Vr(this),s=_d(this);i.activeTexture(i.TEXTURE1),n=u1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const r=m1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),d1(s,i,n),HE(s,i,!1,(()=>{g1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),lu(this)})),VE(s),lu(this)}}e.push(n)}return new Ve(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&Vr(this).deleteTexture(Li(this,2)),Fp=-1}};Ve.prototype.close=Ve.prototype.close,Ve.prototype.clone=Ve.prototype.clone,Ve.prototype.getAsWebGLTexture=Ve.prototype.N,Ve.prototype.getAsFloat32Array=Ve.prototype.ia,Ve.prototype.getAsUint8Array=Ve.prototype.ja,Ve.prototype.hasWebGLTexture=Ve.prototype.R,Ve.prototype.hasFloat32Array=Ve.prototype.ka,Ve.prototype.hasUint8Array=Ve.prototype.Fa;var Fp=250;function Qn(...e){return e.map((([t,n])=>({start:t,end:n})))}const WE=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Np=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:c1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Mt(this,i||"input_audio",(r=>{Mt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){ii(this,"__graph_config__",(t=>{e(t)})),Mt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,s){const r=4*e.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(e,this.g/4),Mt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,s)}))}addGpuBufferToStream(e,t,n){Mt(this,t,(i=>{const[s,r]=Rp(this,e,i);this.i._addBoundTextureToStream(i,s,r,n)}))}addBoolToStream(e,t,n){Mt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Mt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Mt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Mt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Mt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Mt(this,t,(i=>{Mt(this,e,(s=>{this.i._addStringToInputStream(s,i,n)}))}))}addStringRecordToStream(e,t,n){Mt(this,t,(i=>{Lp(this,Object.keys(e),(s=>{Lp(this,Object.values(e),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Mt(this,n,(s=>{Mt(this,t,(r=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Mt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateBoolVector(e.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,n)}))}addDoubleVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateDoubleVector(e.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,n)}))}addFloatVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateFloatVector(e.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,n)}))}addIntVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateIntVector(e.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,n)}))}addUintVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateUintVector(e.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,n)}))}addStringVectorToStream(e,t,n){Mt(this,t,(i=>{const s=this.i._allocateStringVector(e.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Mt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,n)}))}addBoolToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Mt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Mt(this,t,(n=>{Mt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Mt(this,n,(i=>{Mt(this,t,(s=>{const r=this.i._malloc(e.length);this.i.HEAPU8.set(e,r),this.i._addProtoToInputSidePacket(r,e.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Mt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Mt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){ii(this,e,t),Mt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){ii(this,e,t),Mt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ji(this,e,t),Mt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ii(this,e,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Mt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Np{get ga(){return this.i}pa(e,t,n){Mt(this,t,(i=>{const[s,r]=Rp(this,e,i);this.ga._addBoundTextureAsImageToStream(i,s,r,n)}))}Z(e,t){ii(this,e,t),Mt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Ji(this,e,t),Mt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Np,ti=class extends WE{};async function Jt(e,t,n){return(async function(i,s,r,o){return zE(i,s,r,o)})(e,n.canvas??(c1()?void 0:document.createElement("canvas")),t,n)}function _1(e,t,n,i){if(e.U){const r=new kg;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var s=n.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");wt(r,1,(s.left+s.right)/2),wt(r,2,(s.top+s.bottom)/2),wt(r,4,s.right-s.left),wt(r,3,s.bottom-s.top)}else wt(r,1,.5),wt(r,2,.5),wt(r,4,1),wt(r,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(wt(r,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=h1(t);n=Re(r,3)*a/o,s=Re(r,4)*o/a,wt(r,4,n),wt(r,3,s)}}e.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function ei(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");_1(e,t,n,e.C+1)}function xi(e,t,n,i){var s;if(!((s=e.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");_1(e,t,n,i)}function Wr(e,t,n,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return e=new Ve([s],n,!1,e.g.i.canvas,e.P,r,t),i?e.clone():e}var Pn=class extends ou{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new f1}l(e,t=!0){if("runningMode"in e&&oe(this.baseOptions,2,zo(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};Pn.prototype.close=Pn.prototype.close;var Fn=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},At(e=this.h=new Ul,0,1,t=new Ce),wt(this.h,2,.5),wt(this.h,3,.3)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&wt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&wt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},ei(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},xi(this,e,n,t),this.j}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect_in"),ee(e,"detections");const t=new Rn;_i(t,wE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect_in"),qt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Fg(r),this.j.detections.push(a1(i));pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Fn.prototype.detectForVideo=Fn.prototype.G,Fn.prototype.detect=Fn.prototype.F,Fn.prototype.setOptions=Fn.prototype.o,Fn.createFromModelPath=async function(e,t){return Jt(Fn,e,{baseOptions:{modelAssetPath:t}})},Fn.createFromModelBuffer=function(e,t){return Jt(Fn,e,{baseOptions:{modelAssetBuffer:t}})},Fn.createFromOptions=function(e,t){return Jt(Fn,e,t)};var vd=Qn([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),xd=Qn([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),yd=Qn([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),v1=Qn([474,475],[475,476],[476,477],[477,474]),Sd=Qn([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Md=Qn([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),x1=Qn([469,470],[470,471],[471,472],[472,469]),Ed=Qn([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),y1=[...vd,...xd,...yd,...Sd,...Md,...Ed],S1=Qn([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Bp(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Te=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,At(e=this.h=new Vg,0,1,t=new Ce),this.A=new Hg,At(this.h,0,3,this.A),this.u=new Ul,At(this.h,0,2,this.u),Hi(this.u,4,1),wt(this.u,2,.5),wt(this.A,2,.5),wt(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numFaces"in e&&Hi(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&wt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&wt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Bp(this),ei(this,e,t),this.j}G(e,t,n){return Bp(this),xi(this,e,n,t),this.j}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect"),ee(e,"face_landmarks");const t=new Rn;_i(t,AE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=ta(r),this.j.faceLandmarks.push(Fl(i));pt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{pt(this,i)})),this.outputFaceBlendshapes&&(ee(e,"blendshapes"),qt(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=Dl(r),this.j.faceBlendshapes.push(md(i.g()??[]));pt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{pt(this,i)}))),this.outputFacialTransformationMatrixes&&(ee(e,"face_geometry"),qt(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=te(i=TE(r),_E,2))&&this.j.facialTransformationMatrixes.push({rows:Hn(i,1)??0??0,columns:Hn(i,2)??0??0,data:As(i,3,ui,Ts()).slice()??[]});pt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Te.prototype.detectForVideo=Te.prototype.G,Te.prototype.detect=Te.prototype.F,Te.prototype.setOptions=Te.prototype.o,Te.createFromModelPath=function(e,t){return Jt(Te,e,{baseOptions:{modelAssetPath:t}})},Te.createFromModelBuffer=function(e,t){return Jt(Te,e,{baseOptions:{modelAssetBuffer:t}})},Te.createFromOptions=function(e,t){return Jt(Te,e,t)},Te.FACE_LANDMARKS_LIPS=vd,Te.FACE_LANDMARKS_LEFT_EYE=xd,Te.FACE_LANDMARKS_LEFT_EYEBROW=yd,Te.FACE_LANDMARKS_LEFT_IRIS=v1,Te.FACE_LANDMARKS_RIGHT_EYE=Sd,Te.FACE_LANDMARKS_RIGHT_EYEBROW=Md,Te.FACE_LANDMARKS_RIGHT_IRIS=x1,Te.FACE_LANDMARKS_FACE_OVAL=Ed,Te.FACE_LANDMARKS_CONTOURS=y1,Te.FACE_LANDMARKS_TESSELATION=S1;var bd=Qn([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function kp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Op(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function zp(e,t=!0){const n=[];for(const s of e){var i=Dl(s);e=[];for(const r of i.g())i=t&&Hn(r,1)!=null?Hn(r,1)??0:-1,e.push({score:Re(r,2)??0,index:i,categoryName:Ye(Se(r,3))??""??"",displayName:Ye(Se(r,4))??""??""});n.push(e)}return n}var yn=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.j=new qg,0,1,t=new Ce),this.u=new ud,At(this.j,0,2,this.u),this.D=new hd,At(this.u,0,3,this.D),this.A=new Xg,At(this.u,0,2,this.A),this.h=new CE,At(this.j,0,3,this.h),wt(this.A,2,.5),wt(this.u,4,.5),wt(this.D,2,.5)}get baseOptions(){return te(this.j,Ce,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){var s,r,o,a;if(Hi(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&wt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&wt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new dr,n=t,i=ru(e.cannedGesturesClassifierOptions,(s=te(this.h,dr,3))==null?void 0:s.l());At(n,0,2,i),At(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((r=te(this.h,dr,3))==null||r.g());return e.customGesturesClassifierOptions?(At(n=t=new dr,0,2,i=ru(e.customGesturesClassifierOptions,(o=te(this.h,dr,4))==null?void 0:o.l())),At(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=te(this.h,dr,4))==null||a.g()),this.l(e)}Ha(e,t){return kp(this),ei(this,e,t),Op(this)}Ia(e,t,n){return kp(this),xi(this,e,n,t),Op(this)}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect"),ee(e,"hand_gestures"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");const t=new Rn;_i(t,PE,this.j);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"HAND_GESTURES:hand_gestures"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=ta(r);const o=[];for(const a of Gi(i,Bg,1))o.push({x:Re(a,1)??0,y:Re(a,2)??0,z:Re(a,3)??0,visibility:Re(a,4)??0});this.landmarks.push(o)}pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=wr(r);const o=[];for(const a of Gi(i,Ng,1))o.push({x:Re(a,1)??0,y:Re(a,2)??0,z:Re(a,3)??0,visibility:Re(a,4)??0});this.worldLandmarks.push(o)}pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...zp(i,!1)),pt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...zp(i)),pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function Gp(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}yn.prototype.recognizeForVideo=yn.prototype.Ia,yn.prototype.recognize=yn.prototype.Ha,yn.prototype.setOptions=yn.prototype.o,yn.createFromModelPath=function(e,t){return Jt(yn,e,{baseOptions:{modelAssetPath:t}})},yn.createFromModelBuffer=function(e,t){return Jt(yn,e,{baseOptions:{modelAssetBuffer:t}})},yn.createFromOptions=function(e,t){return Jt(yn,e,t)},yn.HAND_CONNECTIONS=bd;var on=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],At(e=this.h=new ud,0,1,t=new Ce),this.u=new hd,At(this.h,0,3,this.u),this.j=new Xg,At(this.h,0,2,this.j),Hi(this.j,3,1),wt(this.j,2,.5),wt(this.u,2,.5),wt(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numHands"in e&&Hi(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&wt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&wt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ei(this,e,t),Gp(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],xi(this,e,n,t),Gp(this)}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect"),ee(e,"hand_landmarks"),ee(e,"world_hand_landmarks"),ee(e,"handedness");const t=new Rn;_i(t,RE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"LANDMARKS:hand_landmarks"),qt(n,"WORLD_LANDMARKS:world_hand_landmarks"),qt(n,"HANDEDNESS:handedness"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=ta(r),this.landmarks.push(Fl(i));pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=wr(r),this.worldLandmarks.push(Do(i));pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=Dl(l);const c=[];for(const h of i.g())c.push({score:Re(h,2)??0,index:Hn(h,1)??0??-1,categoryName:Ye(Se(h,3))??""??"",displayName:Ye(Se(h,4))??""??""});a.push(c)}o.call(r,...a),pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};on.prototype.detectForVideo=on.prototype.G,on.prototype.detect=on.prototype.F,on.prototype.setOptions=on.prototype.o,on.createFromModelPath=function(e,t){return Jt(on,e,{baseOptions:{modelAssetPath:t}})},on.createFromModelBuffer=function(e,t){return Jt(on,e,{baseOptions:{modelAssetBuffer:t}})},on.createFromOptions=function(e,t){return Jt(on,e,t)},on.HAND_CONNECTIONS=bd;var M1=Qn([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Hp(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Vp(e){try{if(!e.D)return e.h;e.D(e.h)}finally{Bl(e)}}function Na(e,t){e=ta(e),t.push(Fl(e))}var pe=class extends Pn{constructor(e,t){super(new ti(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,At(e=this.j=new Zg,0,1,t=new Ce),this.I=new hd,At(this.j,0,2,this.I),this.W=new LE,At(this.j,0,3,this.W),this.u=new Ul,At(this.j,0,4,this.u),this.O=new Hg,At(this.j,0,5,this.O),this.A=new Kg,At(this.j,0,6,this.A),this.M=new $g,At(this.j,0,7,this.M),wt(this.u,2,.5),wt(this.u,3,.3),wt(this.O,2,.5),wt(this.A,2,.5),wt(this.A,3,.3),wt(this.M,2,.5),wt(this.I,2,.5)}get baseOptions(){return te(this.j,Ce,1)}set baseOptions(e){At(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&wt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&wt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&wt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&wt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&wt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&wt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&wt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Hp(this),ei(this,e,i),Vp(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Hp(this),xi(this,e,s,t),Vp(this)}m(){var e=new Ln;be(e,"input_frames_image"),ee(e,"pose_landmarks"),ee(e,"pose_world_landmarks"),ee(e,"face_landmarks"),ee(e,"left_hand_landmarks"),ee(e,"left_hand_world_landmarks"),ee(e,"right_hand_landmarks"),ee(e,"right_hand_world_landmarks");const t=new Rn,n=new fp;Cn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))oe(s,2,Sl(r,0,Go));else{if(!(typeof r=="string"||r instanceof di||Ru(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");ns(s,2,Iu(r,!1),ks())}})(n,this.j.g());const i=new mn;Cn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),qu(i,8,fp,n),ve(i,"IMAGE:input_frames_image"),qt(i,"POSE_LANDMARKS:pose_landmarks"),qt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),qt(i,"FACE_LANDMARKS:face_landmarks"),qt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),qt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),qt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),qt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Xn(e,i),Nl(this,e),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Na(s,this.h.poseLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=wr(s),o.push(Do(s)),pt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{pt(this,s)})),this.outputPoseSegmentationMasks&&(qt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Hr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Wr(this,s,!0,!this.D)],pt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],pt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Na(s,this.h.faceLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{pt(this,s)})),this.outputFaceBlendshapes&&(ee(e,"extra_blendshapes"),qt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=Dl(s),o.push(md(s.g()??[]))),pt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{pt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Na(s,this.h.leftHandLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=wr(s),o.push(Do(s)),pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Na(s,this.h.rightHandLandmarks),pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{pt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=wr(s),o.push(Do(s)),pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{pt(this,s)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};pe.prototype.detectForVideo=pe.prototype.G,pe.prototype.detect=pe.prototype.F,pe.prototype.setOptions=pe.prototype.o,pe.createFromModelPath=function(e,t){return Jt(pe,e,{baseOptions:{modelAssetPath:t}})},pe.createFromModelBuffer=function(e,t){return Jt(pe,e,{baseOptions:{modelAssetBuffer:t}})},pe.createFromOptions=function(e,t){return Jt(pe,e,t)},pe.HAND_CONNECTIONS=bd,pe.POSE_CONNECTIONS=M1,pe.FACE_LANDMARKS_LIPS=vd,pe.FACE_LANDMARKS_LEFT_EYE=xd,pe.FACE_LANDMARKS_LEFT_EYEBROW=yd,pe.FACE_LANDMARKS_LEFT_IRIS=v1,pe.FACE_LANDMARKS_RIGHT_EYE=Sd,pe.FACE_LANDMARKS_RIGHT_EYEBROW=Md,pe.FACE_LANDMARKS_RIGHT_IRIS=x1,pe.FACE_LANDMARKS_FACE_OVAL=Ed,pe.FACE_LANDMARKS_CONTOURS=y1,pe.FACE_LANDMARKS_TESSELATION=S1;var Nn=class extends Pn{constructor(e,t){super(new ti(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},At(e=this.h=new Jg,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return At(this.h,0,2,ru(e,te(this.h,ld,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},ei(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},xi(this,e,n,t),this.j}m(){var e=new Ln;be(e,"input_image"),be(e,"norm_rect"),ee(e,"classifications");const t=new Rn;_i(t,IE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),ve(n,"IMAGE:input_image"),ve(n,"NORM_RECT:norm_rect"),qt(n,"CLASSIFICATIONS:classifications"),n.o(t),Xn(e,n),this.g.attachProtoListener("classifications",((i,s)=>{this.j=kE(yE(i)),pt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Nn.prototype.classifyForVideo=Nn.prototype.ta,Nn.prototype.classify=Nn.prototype.sa,Nn.prototype.setOptions=Nn.prototype.o,Nn.createFromModelPath=function(e,t){return Jt(Nn,e,{baseOptions:{modelAssetPath:t}})},Nn.createFromModelBuffer=function(e,t){return Jt(Nn,e,{baseOptions:{modelAssetBuffer:t}})},Nn.createFromOptions=function(e,t){return Jt(Nn,e,t)};var Sn=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!0),this.h=new Qg,this.embeddings={embeddings:[]},At(e=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){var t=this.h,n=te(this.h,Mp,2);return n=n?n.clone():new Mp,e.l2Normalize!==void 0?oe(n,1,zo(e.l2Normalize)):"l2Normalize"in e&&oe(n,1),e.quantize!==void 0?oe(n,2,zo(e.quantize)):"quantize"in e&&oe(n,2),At(t,0,2,n),this.l(e)}za(e,t){return ei(this,e,t),this.embeddings}Aa(e,t,n){return xi(this,e,n,t),this.embeddings}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect"),ee(e,"embeddings_out");const t=new Rn;_i(t,DE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"EMBEDDINGS:embeddings_out"),n.o(t),Xn(e,n),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=EE(i),this.embeddings=(function(r){return{embeddings:Gi(r,ME,1).map((o=>{var c,h;const a={headIndex:Hn(o,3)??0??-1,headName:Ye(Se(o,4))??""??""};var l=o.v;return $m(l,0|l[yt],Sp,Mc(o,1))!==void 0?(o=As(o=te(o,Sp,Mc(o,1),void 0),1,ui,Ts()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=te(o,SE,Mc(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:o1(Se(r,2,void 0,void 0,el)??Xm)}})(i),pt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Sn.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=Cp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=Cp(Ap(e.quantizedEmbedding),Ap(t.quantizedEmbedding))}return e},Sn.prototype.embedForVideo=Sn.prototype.Aa,Sn.prototype.embed=Sn.prototype.za,Sn.prototype.setOptions=Sn.prototype.o,Sn.createFromModelPath=function(e,t){return Jt(Sn,e,{baseOptions:{modelAssetPath:t}})},Sn.createFromModelBuffer=function(e,t){return Jt(Sn,e,{baseOptions:{modelAssetBuffer:t}})},Sn.createFromOptions=function(e,t){return Jt(Sn,e,t)};var cu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function XE(e){var n,i;const t=(function(s){return Gi(s,mn,1)})(e.ca()).filter((s=>(Ye(Se(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=te(t[0],Rn,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{e.u[Number(r)]=Ye(Se(s,1))??""}))}function Wp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Xp(e){try{const t=new cu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{Bl(e)}}cu.prototype.close=cu.prototype.close;var un=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pd,this.A=new t1,At(this.h,0,3,this.A),At(e=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Zo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){XE(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Wp(this),ei(this,e,i),Xp(this)}La(e,t,n,i){const s=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Wp(this),xi(this,e,s,t),Xp(this)}Da(){return this.u}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect");const t=new Rn;_i(t,n1,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),n.o(t),Xn(e,n),Nl(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Hr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Wr(this,r,!0,!this.j))),pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],pt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Hr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Wr(this,i,!1,!this.j),pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,pt(this,i)}))),ee(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};un.prototype.getLabels=un.prototype.Da,un.prototype.segmentForVideo=un.prototype.La,un.prototype.segment=un.prototype.segment,un.prototype.setOptions=un.prototype.o,un.createFromModelPath=function(e,t){return Jt(un,e,{baseOptions:{modelAssetPath:t}})},un.createFromModelBuffer=function(e,t){return Jt(un,e,{baseOptions:{modelAssetBuffer:t}})},un.createFromOptions=function(e,t){return Jt(un,e,t)};var hu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};hu.prototype.close=hu.prototype.close;var si=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new pd,this.u=new t1,At(this.h,0,3,this.u),At(e=this.h,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const s=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new i1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Tc;ns(r,3,zo(!0),!1),ns(r,1,To(t.keypoint.x),0),ns(r,2,To(t.keypoint.y),0),Lo(i,1,su,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new FE;for(r of t.scribble)ns(t=new Tc,3,zo(!0),!1),ns(t,1,To(r.x),0),ns(t,2,To(r.y),0),qu(a,1,Tc,t);Lo(i,2,su,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),ei(this,e,s);t:{try{const a=new hu(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Bl(this)}o=void 0}return o}m(){var e=new Ln;be(e,"image_in"),be(e,"roi_in"),be(e,"norm_rect_in");const t=new Rn;_i(t,n1,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),ve(n,"IMAGE:image_in"),ve(n,"ROI:roi_in"),ve(n,"NORM_RECT:norm_rect_in"),n.o(t),Xn(e,n),Nl(this,e),this.outputConfidenceMasks&&(ee(e,"confidence_masks"),qt(n,"CONFIDENCE_MASKS:confidence_masks"),Hr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Wr(this,r,!0,!this.j))),pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],pt(this,i)}))),this.outputCategoryMask&&(ee(e,"category_mask"),qt(n,"CATEGORY_MASK:category_mask"),Hr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Wr(this,i,!1,!this.j),pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,pt(this,i)}))),ee(e,"quality_scores"),qt(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};si.prototype.segment=si.prototype.segment,si.prototype.setOptions=si.prototype.o,si.createFromModelPath=function(e,t){return Jt(si,e,{baseOptions:{modelAssetPath:t}})},si.createFromModelBuffer=function(e,t){return Jt(si,e,{baseOptions:{modelAssetBuffer:t}})},si.createFromOptions=function(e,t){return Jt(si,e,t)};var Bn=class extends Pn{constructor(e,t){super(new ti(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},At(e=this.h=new s1,0,1,t=new Ce)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?oe(this.h,2,Zo(e.displayNamesLocale)):"displayNamesLocale"in e&&oe(this.h,2),e.maxResults!==void 0?Hi(this.h,3,e.maxResults):"maxResults"in e&&oe(this.h,3),e.scoreThreshold!==void 0?wt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&oe(this.h,4),e.categoryAllowlist!==void 0?il(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&oe(this.h,5),e.categoryDenylist!==void 0?il(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&oe(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},ei(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},xi(this,e,n,t),this.j}m(){var e=new Ln;be(e,"input_frame_gpu"),be(e,"norm_rect"),ee(e,"detections");const t=new Rn;_i(t,NE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),ve(n,"IMAGE:input_frame_gpu"),ve(n,"NORM_RECT:norm_rect"),qt(n,"DETECTIONS:detections"),n.o(t),Xn(e,n),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=Fg(r),this.j.detections.push(a1(i));pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{pt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Bn.prototype.detectForVideo=Bn.prototype.G,Bn.prototype.detect=Bn.prototype.F,Bn.prototype.setOptions=Bn.prototype.o,Bn.createFromModelPath=async function(e,t){return Jt(Bn,e,{baseOptions:{modelAssetPath:t}})},Bn.createFromModelBuffer=function(e,t){return Jt(Bn,e,{baseOptions:{modelAssetBuffer:t}})},Bn.createFromOptions=function(e,t){return Jt(Bn,e,t)};var uu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function qp(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Yp(e){try{const t=new uu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{Bl(e)}}uu.prototype.close=uu.prototype.close;var Mn=class extends Pn{constructor(e,t){super(new ti(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,At(e=this.h=new r1,0,1,t=new Ce),this.A=new $g,At(this.h,0,3,this.A),this.j=new Kg,At(this.h,0,2,this.j),Hi(this.j,4,1),wt(this.j,2,.5),wt(this.A,2,.5),wt(this.h,4,.5)}get baseOptions(){return te(this.h,Ce,1)}set baseOptions(e){At(this.h,0,1,e)}o(e){return"numPoses"in e&&Hi(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&wt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&wt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&wt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,qp(this),ei(this,e,i),Yp(this)}G(e,t,n,i){const s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,qp(this),xi(this,e,s,t),Yp(this)}m(){var e=new Ln;be(e,"image_in"),be(e,"norm_rect"),ee(e,"normalized_landmarks"),ee(e,"world_landmarks"),ee(e,"segmentation_masks");const t=new Rn;_i(t,BE,this.h);const n=new mn;Cn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),ve(n,"IMAGE:image_in"),ve(n,"NORM_RECT:norm_rect"),qt(n,"NORM_LANDMARKS:normalized_landmarks"),qt(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Xn(e,n),Nl(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=ta(r),this.landmarks.push(Fl(i));pt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],pt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=wr(r),this.worldLandmarks.push(Do(i));pt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],pt(this,i)})),this.outputSegmentationMasks&&(qt(n,"SEGMENTATION_MASK:segmentation_masks"),Hr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Wr(this,r,!0,!this.u))),pt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],pt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Mn.prototype.detectForVideo=Mn.prototype.G,Mn.prototype.detect=Mn.prototype.F,Mn.prototype.setOptions=Mn.prototype.o,Mn.createFromModelPath=function(e,t){return Jt(Mn,e,{baseOptions:{modelAssetPath:t}})},Mn.createFromModelBuffer=function(e,t){return Jt(Mn,e,{baseOptions:{modelAssetBuffer:t}})},Mn.createFromOptions=function(e,t){return Jt(Mn,e,t)},Mn.POSE_CONNECTIONS=M1;const qE="galaxy-tree-mediapipe-",E1="galaxy-tree-mediapipe-v0.10.35",jp="./mediapipe/wasm",YE="./mediapipe/hand_landmarker.task",Cc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Pc={loader:5e4,wasm:1e6,model:1e6};async function jE(e){if(!(!(e!=null&&e.keys)||!(e!=null&&e.delete)))try{const t=await e.keys();await Promise.all(t.filter(n=>n.startsWith(qE)&&n!==E1).map(n=>e.delete(n)))}catch{}}async function KE(e,t){if(!(e!=null&&e.open))return null;t.cleaned||(t.cleaned=!0,await jE(e));try{return await e.open(E1)}catch{return null}}async function $E(e,{expectedBytes:t=0,onChunk:n}={}){var h,u,d;const i=Number((u=(h=e==null?void 0:e.headers)==null?void 0:h.get)==null?void 0:u.call(h,"content-length"))||0,s=Math.max(i,t||0);if(!((d=e==null?void 0:e.body)!=null&&d.getReader)){const f=new Uint8Array(await e.arrayBuffer()),m=Math.max(s,f.byteLength);return n==null||n(f.byteLength,m),f}const r=e.body.getReader(),o=[];let a=0;for(;;){const{done:f,value:m}=await r.read();if(f)break;if(m!=null&&m.byteLength){o.push(m),a+=m.byteLength;const _=Math.max(s,a);n==null||n(Math.min(a,_),_)}}const l=new Uint8Array(a);let c=0;for(const f of o)l.set(f,c),c+=f.byteLength;return l}async function ZE(e,{fetchFn:t,timeoutMs:n=25e3,expectedBytes:i=0,minBytes:s=1,onChunk:r}){var l,c,h,u,d,f;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const o=new AbortController,a=setTimeout(()=>o.abort(new Error("Request timeout")),n);try{const m=await t(e,{signal:o.signal}),_=(((c=(l=m==null?void 0:m.headers)==null?void 0:l.get)==null?void 0:c.call(l,"content-type"))||"").toLowerCase();if(!(m!=null&&m.ok)||_.includes("text/html"))throw(f=(u=(h=m==null?void 0:m.body)==null?void 0:h.cancel)==null?void 0:(d=u.call(h)).catch)==null||f.call(d,()=>{}),new Error(`无效资源响应 (${(m==null?void 0:m.status)||0}): ${e}`);const g=await $E(m,{expectedBytes:i,onChunk:r});if(g.byteLength<s)throw new Error(`模型文件大小异常 (${g.byteLength})`);return g}finally{clearTimeout(a)}}function JE({fetchFn:e=(i=>(i=globalThis.fetch)==null?void 0:i.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:n=25e3}={}){const s=new Map,r=new Map,o={cleaned:!1};async function a({cacheKey:c,url:h,expectedBytes:u=0,minBytes:d=1,contentType:f="application/octet-stream",onProgress:m}){if(s.has(c)){const p=s.get(c);return m==null||m(p.byteLength,p.byteLength),p}if(r.has(c)){const p=r.get(c);return m&&(p.listeners.add(m),p.loaded>0&&m(p.loaded,p.total)),p.promise}const _={loaded:0,total:u||d,listeners:new Set(m?[m]:[]),promise:null},g=(p,w)=>{_.loaded=p,_.total=w;for(const x of _.listeners)x(p,w)};_.promise=(async()=>{const p=`./mediapipe-cache/${c}`,w=await KE(t,o);if(w)try{const v=await w.match(p);if(v){const C=new Uint8Array(await v.arrayBuffer());if(C.byteLength>=d)return s.set(c,C),g(C.byteLength,C.byteLength),C}}catch{}const x=await ZE(h,{fetchFn:e,timeoutMs:n,expectedBytes:u,minBytes:d,onChunk:g});if(s.set(c,x),w&&typeof Response<"u")try{await w.put(p,new Response(x,{headers:{"Content-Type":f,"Content-Length":String(x.byteLength)}}))}catch{}return g(x.byteLength,x.byteLength),x})(),r.set(c,_);try{return await _.promise}finally{r.delete(c),_.listeners.clear()}}async function l({loaderFile:c="vision_wasm_internal.js",wasmFile:h="vision_wasm_internal.wasm",onProgress:u}={}){const d=[{loaded:0,total:Cc[c]||322044},{loaded:0,total:Cc[h]||11153617},{loaded:0,total:Cc["hand_landmarker.task"]}];let f=0,m=-1;const _=()=>{if(!u)return;const C=d.reduce((A,M)=>A+M.loaded,0),S=Math.max(1,d.reduce((A,M)=>A+M.total,0));let E=Math.floor(C/S*100);E=f<d.length?Math.min(99,Math.max(0,E)):100,E!==m&&(m=E,u(E))},g=(C,S)=>S.then(E=>(d[C].loaded=E.byteLength,d[C].total=E.byteLength,f++,_(),E)),p=C=>(S,E)=>{d[C].loaded=S,d[C].total=Math.max(d[C].total,E),_()},[w,x,v]=await Promise.all([g(0,a({cacheKey:c,url:`${jp}/${c}`,expectedBytes:d[0].total,minBytes:Pc.loader,contentType:"application/javascript",onProgress:p(0)})),g(1,a({cacheKey:h,url:`${jp}/${h}`,expectedBytes:d[1].total,minBytes:Pc.wasm,contentType:"application/wasm",onProgress:p(1)})),g(2,a({cacheKey:"hand_landmarker.task",url:YE,expectedBytes:d[2].total,minBytes:Pc.model,contentType:"application/octet-stream",onProgress:p(2)}))]);return{loaderBytes:w,wasmBytes:x,modelBytes:v}}return{loadAsset:a,loadBundle:l}}const Kp=JE(),ll=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,(e.z||0)-(t.z||0)),Ho=e=>Math.max(.05,ll(e[0],e[9]));function Tr(e,t){const n=e[0],i=e[t],s=e[t-2];return ll(i,n)<ll(s,n)*1.04}function QE(e){const t=Ho(e),n=e[4],i=e[8],s=e[6];if(ll(n,i)>t*.34||!Tr(e,12)||!Tr(e,16)||!Tr(e,20))return!1;const r=i.x-s.x,o=i.y-s.y,a=r*r+o*o;return a<1e-8?!1:((n.x-s.x)*r+(n.y-s.y)*o)/a>1.03}function tb(e,t){if(!e||!t)return!1;const n=Ho(e),i=Ho(t),s=(n+i)*.5,r=[e[4],e[8],t[4],t[8]],o=r.reduce((c,h)=>c+h.x,0)/4,a=r.reduce((c,h)=>c+h.y,0)/4;if(Math.max(...r.map(c=>Math.hypot(c.x-o,c.y-a)))>s*.72)return!1;for(const c of[e,t])if(!Tr(c,12)||!Tr(c,16)||!Tr(c,20))return!1;return!0}function eb(e){if(!e||!e.length)return null;let t=e[0],n=Ho(t);for(let i=1;i<e.length;i++){const s=Ho(e[i]);s>n&&(t=e[i],n=s)}return t}const Ba=[3,2,1],nb=140,ib=2200,sb=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class rb{constructor(t={}){var n;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((n=this.previewCanvas)==null?void 0:n.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.onTwoHandHeart=t.onTwoHandHeart||(()=>{}),this.onFingerHeart=t.onFingerHeart||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.twoHandHeartSince=0,this.lastTwoHandHeartTs=0,this.fingerHeartSince=0,this.lastFingerHeartTs=0,this.fingerHeartActive=!1,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(n=>{this.onStateChange({active:!1,loading:!0,progress:n,message:n>=100?"初始化手势引擎…":`加载模型 ${n}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(n){this.stop(),this.loading=!1;const i=this._friendlyError(n);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await _r.forVisionTasks(""),n=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:n,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var n;if(this.preloadScheduled||this.handLandmarker||(n=navigator.connection)!=null&&n.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await Kp.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:n,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await Kp.loadBundle({loaderFile:n,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await on.createFromOptions(c,h("GPU"))}catch{return await on.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const n=(t==null?void 0:t.name)||"";return n==="NotAllowedError"||n==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":n==="NotFoundError"||n==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":n==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,n){t===this.lastLabelText&&n===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=n,this.onGestureLabel(t,n))}_loop(){if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),n=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const s=performance.now(),r=this.handLandmarker.detectForVideo(this.video,t),o=performance.now()-s,a=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(a,o*2.2));const l=(r==null?void 0:r.landmarks)||[],c=eb(l),h=c?l.find(u=>u!==c):null;c&&h&&tb(c,h)?this._processTwoHandHeart(c,t):(this.twoHandHeartSince=0,this._processLandmarks(c,t)),this.previewVisible&&this._drawSkeleton(c)}catch(s){console.warn("Hand detection error:",s)}}(this.handState.detected||n)&&this.onFrame(this.handState,i)}_trackHandPosition(t){const n=(.5-t[9].x)*2,i=(t[9].y-.5)*2;this.handState.detected?(this.handState.x+=(n-this.handState.x)*.82,this.handState.y+=(i-this.handState.y)*.82):(this.handState.x=n,this.handState.y=i),this.handState.detected=!0}_processTwoHandHeart(t,n){this._trackHandPosition(t),this.handState.pinching=!1,this.handState.aimFrozen=!1,this.isPinching=!1,this.fingerHeartActive=!1,this.fingerHeartSince=0,this.pendingMode=null,this.fireworksGesture=null,this.twoHandHeartSince||(this.twoHandHeartSince=n),this._emitLabel("🤍 双手比心 · 爱心升起",!0),n-this.twoHandHeartSince>=380&&n-this.lastTwoHandHeartTs>6e3&&(this.lastTwoHandHeartTs=n,this.onTwoHandHeart())}_processLandmarks(t,n){var S,E;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this.fingerHeartActive=!1,this.fingerHeartSince=0,this._emitLabel("未检测到手掌",!1);return}this._trackHandPosition(t);const i=this.handState.detected,s=t[0],r=Math.max(.05,Math.hypot(t[9].x-s.x,t[9].y-s.y)),o=[8,12,16,20];let a=0,l=0;for(const[A,M]of o.entries()){const y=Math.hypot(t[M].x-s.x,t[M].y-s.y);a+=y;const P=t[M-2],L=Math.hypot(P.x-s.x,P.y-s.y);y-L>r*.2&&(l|=1<<A)}const c=a/(4*r),h=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/r,u=l===7?3:l===3?2:l===1?1:0,d=this._trackFireworksGesture(h>=.36&&!this.isPinching?u:0,n),f=(t[4].x+t[8].x)*.5,m=(t[4].y+t[8].y)*.5,_=Math.max(0,Math.min(1,(1-f-.1)/.8)),g=Math.max(0,Math.min(1,(m-.1)/.8));(!i||h>=.44)&&(this.handState.pointerX=_,this.handState.pointerY=g),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const p=(S=this.video)!=null&&S.videoWidth&&((E=this.video)!=null&&E.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,w=Math.hypot((t[9].x-s.x)*p,t[9].y-s.y),x=Math.hypot((t[5].x-t[17].x)*p,t[5].y-t[17].y),v=Math.max(w,x*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=v:Math.abs(v-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(v-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let C="移手旋转 · 远近缩放";if(h<.36){this.pinchReleaseSince=0;const A=!this.isPinching;this.isPinching=!0;const M=this.handState.ndcX,y=this.handState.ndcY,P=QE(t);P?this.fingerHeartSince||(this.fingerHeartSince=n):this.fingerHeartSince=0,P&&this.fingerHeartSince&&n-this.fingerHeartSince>=420&&n-this.lastFingerHeartTs>9e3&&(this.lastFingerHeartTs=n,this.fingerHeartActive=!0,this.onFingerHeart()),this.fingerHeartActive||P&&this.fingerHeartSince&&n-this.fingerHeartSince>140?C=this.fingerHeartActive?"🫰 比心 · 圣诞老人出发":"稳住比心 · 召唤圣诞老人":this.hasPhotos()?(C="捏合 · 聚焦照片",A&&this.onPinchGrab(M,y)):(C="捏合 · 撒落星光",n-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=n,this.onPinchSpark(M,y))),this.pendingMode=null}else this.isPinching&&(h>.56?this.pinchReleaseSince?n-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.fingerHeartActive=!1,this.fingerHeartSince=0,this.onPinchRelease()):this.pinchReleaseSince=n:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:d||u===3?(C=d||"稳住三指 · 准备烟花",this.pendingMode=null):c>1.72?(C="张掌 · 星云散开",this._debounceMode("SCATTER",n)):c<1.18?(C="握拳 · 聚合成树",this._debounceMode("TREE",n)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=h<.44||this.isPinching,this._emitLabel(C,!0)}_trackFireworksGesture(t,n){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(n>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=n;else if(t!==i.pose&&n-i.since>=nb&&(i.pose=t,t===Ba[i.step]?i.step++:i.step=t===Ba[0]?1:0,i.deadline=n+ib,i.step===Ba.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 烟花秀";return i.step?`烟花手势 · 请比 ${Ba[i.step]}`:""}_debounceMode(t,n){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=n;return}n-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=n+900)}_drawSkeleton(t){const n=this.previewCanvas,i=this.previewCtx;if(!(!n||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,n.width,n.height),this.hadSkeleton=!1);return}i.clearRect(0,0,n.width,n.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of sb){const o=(1-t[s].x)*n.width,a=t[s].y*n.height,l=(1-t[r].x)*n.width,c=t[r].y*n.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*n.width,o=t[s].y*n.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.twoHandHeartSince=0,this.fingerHeartActive=!1,this.fingerHeartSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,n;this.stop(),(n=(t=this.handLandmarker)==null?void 0:t.close)==null||n.call(t),this.handLandmarker=null}}const ob="GalaxyTreePhotosDB",ri="photos",ab=1;function b1(e,{maxSide:t=1024,quality:n=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const f=u.toDataURL("image/jpeg",n),m=f.endsWith("==")?2:f.endsWith("=")?1:0,_=(f.length-23)*3/4-m;if(f.startsWith("data:image/jpeg;base64,")&&_<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(e)})}class lb{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,n)=>{const i=indexedDB.open(ob,ab);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ri)||r.createObjectStore(ri,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>n(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ri,"readonly").objectStore(ri).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).put(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async remove(t){if(this.memory=this.memory.filter(n=>n.id!==t),!!this.db)return new Promise(n=>{try{const i=this.db.transaction(ri,"readwrite");i.objectStore(ri).delete(t),i.oncomplete=()=>n(),i.onerror=()=>n()}catch{n()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const n=this.db.transaction(ri,"readwrite");n.objectStore(ri).clear(),n.oncomplete=()=>t(),n.onerror=()=>t()}catch{t()}})}}const cb="https://zpqbbawremufcxxszgde.supabase.co",hb="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",dn=25,w1="galaxy_tree_share_identity",wd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,T1=/^[a-f0-9]{64}$/,A1=e=>Array.from(e,t=>t.toString(16).padStart(2,"0")).join(""),$p=()=>A1(crypto.getRandomValues(new Uint8Array(32))),Zp=async e=>A1(new Uint8Array(await crypto.subtle.digest("SHA-256",e)));function C1(e,t){try{return JSON.parse(e.getItem(t))}catch{return null}}function Jp(e,t,n){try{e.setItem(t,JSON.stringify(n))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function P1(e=localStorage){const t=C1(e,w1);return wd.test(t==null?void 0:t.browserId)&&T1.test(t==null?void 0:t.browserKey)?t:null}async function cl(e){const t=new AbortController,n=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(cb+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:hb},body:JSON.stringify({protocolVersion:1,...e}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(n)}}function Td(e,t=location.href){const n=new URL(t);return n.search="",n.hash="",e&&n.searchParams.set("s",e),n.href}async function ub(e,{request:t=cl}={}){if(!wd.test(e))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:n}=await t({action:"read",shareId:e});if(!Array.isArray(n==null?void 0:n.photos)||n.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return n}async function db(e){const t=await(await fetch(e)).blob(),{dataUrl:n}=await b1(t,{maxSide:900,quality:.7,maxBytes:300*1024});return n}async function fb({greeting:e,blessing:t,themeId:n,photos:i=[]},{storage:s=localStorage,compress:r=db,request:o=cl,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>dn)throw new Error(`最多选择 ${dn} 张照片`);const l={greeting:e,blessing:t,themeId:n,photos:[],files:[]},c=new Map;for(const[_,g]of i.entries()){a("正在整理照片 "+(_+1)+" / "+i.length+"…");const p=await r(g),w=Uint8Array.from(atob(p.split(",")[1]),C=>C.charCodeAt(0)),x=await Zp(w);let v=c.get(x);if(!v){const C={fileId:"photo-"+(c.size+1),bytes:w.length,sha256:x};v={file:C,dataUrl:p},c.set(x,v),l.files.push(C)}l.photos.push({fileId:v.file.fileId})}let h=P1(s);h||(h={browserId:crypto.randomUUID(),browserKey:$p()},Jp(s,w1,h));const u=await Zp(new TextEncoder().encode(JSON.stringify(l))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=C1(s,d);(!wd.test(f==null?void 0:f.shareId)||!T1.test(f==null?void 0:f.managementKey))&&(f={shareId:crypto.randomUUID(),managementKey:$p()},Jp(s,d,f));const m={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:_}=await o({action:"begin",...m,manifest:l}),g=new Set(_);for(const{file:w,dataUrl:x}of c.values())g.has(w.fileId)||(a("正在上传照片 "+(g.size+1)+" / "+c.size+"…"),await o({action:"upload",...m,fileId:w.fileId,dataUrl:x}),g.add(w.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...m});return s.removeItem(d),p}catch(_){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(_.message)&&s.removeItem(d),_}}function pb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fr={},Rc,Qp;function mb(){return Qp||(Qp=1,Rc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Rc}var Lc={},Qi={},t0;function Ws(){if(t0)return Qi;t0=1;let e;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Qi.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},Qi.getSymbolTotalCodewords=function(i){return t[i]},Qi.getBCHDigit=function(n){let i=0;for(;n!==0;)i++,n>>>=1;return i},Qi.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');e=i},Qi.isKanjiModeEnabled=function(){return typeof e<"u"},Qi.toSJIS=function(i){return e(i)},Qi}var Ic={},e0;function Ad(){return e0||(e0=1,(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},e.from=function(i,s){if(e.isValid(i))return i;try{return t(i)}catch{return s}}})(Ic)),Ic}var Dc,n0;function gb(){if(n0)return Dc;n0=1;function e(){this.buffer=[],this.length=0}return e.prototype={get:function(t){const n=Math.floor(t/8);return(this.buffer[n]>>>7-t%8&1)===1},put:function(t,n){for(let i=0;i<n;i++)this.putBit((t>>>n-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),t&&(this.buffer[n]|=128>>>this.length%8),this.length++}},Dc=e,Dc}var Uc,i0;function _b(){if(i0)return Uc;i0=1;function e(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return e.prototype.set=function(t,n,i,s){const r=t*this.size+n;this.data[r]=i,s&&(this.reservedBit[r]=!0)},e.prototype.get=function(t,n){return this.data[t*this.size+n]},e.prototype.xor=function(t,n,i){this.data[t*this.size+n]^=i},e.prototype.isReserved=function(t,n){return this.reservedBit[t*this.size+n]},Uc=e,Uc}var Fc={},s0;function vb(){return s0||(s0=1,(function(e){const t=Ws().getSymbolSize;e.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},e.getPositions=function(i){const s=[],r=e.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(Fc)),Fc}var Nc={},r0;function xb(){if(r0)return Nc;r0=1;const e=Ws().getSymbolSize,t=7;return Nc.getPositions=function(i){const s=e(i);return[[0,0],[s-t,0],[0,s-t]]},Nc}var Bc={},o0;function yb(){return o0||(o0=1,(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},e.from=function(s){return e.isValid(s)?parseInt(s,10):void 0},e.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let u=0;u<r;u++){a=l=0,c=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(d,u),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},e.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},e.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},e.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function n(i,s,r){switch(i){case e.Patterns.PATTERN000:return(s+r)%2===0;case e.Patterns.PATTERN001:return s%2===0;case e.Patterns.PATTERN010:return r%3===0;case e.Patterns.PATTERN011:return(s+r)%3===0;case e.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case e.Patterns.PATTERN101:return s*r%2+s*r%3===0;case e.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case e.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}e.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,n(s,l,a))},e.getBestMask=function(s,r){const o=Object.keys(e.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),e.applyMask(c,s);const h=e.getPenaltyN1(s)+e.getPenaltyN2(s)+e.getPenaltyN3(s)+e.getPenaltyN4(s);e.applyMask(c,s),h<l&&(l=h,a=c)}return a}})(Bc)),Bc}var ka={},a0;function R1(){if(a0)return ka;a0=1;const e=Ad(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],n=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return ka.getBlocksCount=function(s,r){switch(r){case e.L:return t[(s-1)*4+0];case e.M:return t[(s-1)*4+1];case e.Q:return t[(s-1)*4+2];case e.H:return t[(s-1)*4+3];default:return}},ka.getTotalCodewordsCount=function(s,r){switch(r){case e.L:return n[(s-1)*4+0];case e.M:return n[(s-1)*4+1];case e.Q:return n[(s-1)*4+2];case e.H:return n[(s-1)*4+3];default:return}},ka}var kc={},vo={},l0;function Sb(){if(l0)return vo;l0=1;const e=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)e[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)e[s]=e[s-255]})(),vo.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},vo.exp=function(i){return e[i]},vo.mul=function(i,s){return i===0||s===0?0:e[t[i]+t[s]]},vo}var c0;function Mb(){return c0||(c0=1,(function(e){const t=Sb();e.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},e.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},e.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=e.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(kc)),kc}var Oc,h0;function Eb(){if(h0)return Oc;h0=1;const e=Mb();function t(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=e.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=e.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},Oc=t,Oc}var zc={},Gc={},Hc={},u0;function L1(){return u0||(u0=1,Hc.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Hc}var oi={},d0;function I1(){if(d0)return oi;d0=1;const e="[0-9]+",t="[A-Z $%*+\\-./:]+";let n="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";n=n.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+n+`)(?:.|[\r
]))+`;oi.KANJI=new RegExp(n,"g"),oi.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),oi.BYTE=new RegExp(i,"g"),oi.NUMERIC=new RegExp(e,"g"),oi.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+n+"$"),r=new RegExp("^"+e+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return oi.testKanji=function(l){return s.test(l)},oi.testNumeric=function(l){return r.test(l)},oi.testAlphanumeric=function(l){return o.test(l)},oi}var f0;function Xs(){return f0||(f0=1,(function(e){const t=L1(),n=I1();e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},e.getBestModeForData=function(r){return n.testNumeric(r)?e.NUMERIC:n.testAlphanumeric(r)?e.ALPHANUMERIC:n.testKanji(r)?e.KANJI:e.BYTE},e.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},e.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+s)}}e.from=function(r,o){if(e.isValid(r))return r;try{return i(r)}catch{return o}}})(Gc)),Gc}var p0;function bb(){return p0||(p0=1,(function(e){const t=Ws(),n=R1(),i=Ad(),s=Xs(),r=L1(),o=7973,a=t.getBCHDigit(o);function l(d,f,m){for(let _=1;_<=40;_++)if(f<=e.getCapacity(_,m,d))return _}function c(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let m=0;return d.forEach(function(_){const g=c(_.mode,f);m+=g+_.getBitsLength()}),m}function u(d,f){for(let m=1;m<=40;m++)if(h(d,m)<=e.getCapacity(m,f,s.MIXED))return m}e.from=function(f,m){return r.isValid(f)?parseInt(f,10):m},e.getCapacity=function(f,m,_){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof _>"u"&&(_=s.BYTE);const g=t.getSymbolTotalCodewords(f),p=n.getTotalCodewordsCount(f,m),w=(g-p)*8;if(_===s.MIXED)return w;const x=w-c(_,f);switch(_){case s.NUMERIC:return Math.floor(x/10*3);case s.ALPHANUMERIC:return Math.floor(x/11*2);case s.KANJI:return Math.floor(x/13);case s.BYTE:default:return Math.floor(x/8)}},e.getBestVersionForData=function(f,m){let _;const g=i.from(m,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,g);if(f.length===0)return 1;_=f[0]}else _=f;return l(_.mode,_.getLength(),g)},e.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;t.getBCHDigit(m)-a>=0;)m^=o<<t.getBCHDigit(m)-a;return f<<12|m}})(zc)),zc}var Vc={},m0;function wb(){if(m0)return Vc;m0=1;const e=Ws(),t=1335,n=21522,i=e.getBCHDigit(t);return Vc.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;e.getBCHDigit(l)-i>=0;)l^=t<<e.getBCHDigit(l)-i;return(a<<10|l)^n},Vc}var Wc={},Xc,g0;function Tb(){if(g0)return Xc;g0=1;const e=Xs();function t(n){this.mode=e.NUMERIC,this.data=n.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},Xc=t,Xc}var qc,_0;function Ab(){if(_0)return qc;_0=1;const e=Xs(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function n(i){this.mode=e.ALPHANUMERIC,this.data=i}return n.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},qc=n,qc}var Yc,v0;function Cb(){if(v0)return Yc;v0=1;const e=Xs();function t(n){this.mode=e.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){for(let i=0,s=this.data.length;i<s;i++)n.put(this.data[i],8)},Yc=t,Yc}var jc,x0;function Pb(){if(x0)return jc;x0=1;const e=Xs(),t=Ws();function n(i){this.mode=e.KANJI,this.data=i}return n.getBitsLength=function(s){return s*13},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},jc=n,jc}var Kc={exports:{}},y0;function Rb(){return y0||(y0=1,(function(e){var t={single_source_shortest_paths:function(n,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,u,d,f,m,_,g;!a.empty();){l=a.pop(),c=l.value,u=l.cost,d=n[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],m=u+f,_=o[h],g=typeof o[h]>"u",(g||_>m)&&(o[h]=m,a.push(h,m),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(n,i){for(var s=[],r=i;r;)s.push(r),n[r],r=n[r];return s.reverse(),s},find_path:function(n,i,s){var r=t.single_source_shortest_paths(n,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(n){var i=t.PriorityQueue,s={},r;n=n||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=n.sorter||i.default_sorter,s},default_sorter:function(n,i){return n.cost-i.cost},push:function(n,i){var s={value:n,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(Kc)),Kc.exports}var S0;function Lb(){return S0||(S0=1,(function(e){const t=Xs(),n=Tb(),i=Ab(),s=Cb(),r=Pb(),o=I1(),a=Ws(),l=Rb();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,w,x){const v=[];let C;for(;(C=p.exec(x))!==null;)v.push({data:C[0],index:C.index,mode:w,length:C[0].length});return v}function u(p){const w=h(o.NUMERIC,t.NUMERIC,p),x=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,C;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),C=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),C=[]),w.concat(x,v,C).sort(function(E,A){return E.index-A.index}).map(function(E){return{data:E.data,mode:E.mode,length:E.length}})}function d(p,w){switch(w){case t.NUMERIC:return n.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(w,x){const v=w.length-1>=0?w[w.length-1]:null;return v&&v.mode===x.mode?(w[w.length-1].data+=x.data,w):(w.push(x),w)},[])}function m(p){const w=[];for(let x=0;x<p.length;x++){const v=p[x];switch(v.mode){case t.NUMERIC:w.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:w.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:w.push([v,{data:v.data,mode:t.BYTE,length:c(v.data)}]);break;case t.BYTE:w.push([{data:v.data,mode:t.BYTE,length:c(v.data)}])}}return w}function _(p,w){const x={},v={start:{}};let C=["start"];for(let S=0;S<p.length;S++){const E=p[S],A=[];for(let M=0;M<E.length;M++){const y=E[M],P=""+S+M;A.push(P),x[P]={node:y,lastCount:0},v[P]={};for(let L=0;L<C.length;L++){const I=C[L];x[I]&&x[I].node.mode===y.mode?(v[I][P]=d(x[I].lastCount+y.length,y.mode)-d(x[I].lastCount,y.mode),x[I].lastCount+=y.length):(x[I]&&(x[I].lastCount=y.length),v[I][P]=d(y.length,y.mode)+4+t.getCharCountIndicator(y.mode,w))}}C=A}for(let S=0;S<C.length;S++)v[C[S]].end=0;return{map:v,table:x}}function g(p,w){let x;const v=t.getBestModeForData(p);if(x=t.from(w,v),x!==t.BYTE&&x.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(x)+`.
 Suggested mode is: `+t.toString(v));switch(x===t.KANJI&&!a.isKanjiModeEnabled()&&(x=t.BYTE),x){case t.NUMERIC:return new n(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}e.fromArray=function(w){return w.reduce(function(x,v){return typeof v=="string"?x.push(g(v,null)):v.data&&x.push(g(v.data,v.mode)),x},[])},e.fromString=function(w,x){const v=u(w,a.isKanjiModeEnabled()),C=m(v),S=_(C,x),E=l.find_path(S.map,"start","end"),A=[];for(let M=1;M<E.length-1;M++)A.push(S.table[E[M]].node);return e.fromArray(f(A))},e.rawSplit=function(w){return e.fromArray(u(w,a.isKanjiModeEnabled()))}})(Wc)),Wc}var M0;function Ib(){if(M0)return Lc;M0=1;const e=Ws(),t=Ad(),n=gb(),i=_b(),s=vb(),r=xb(),o=yb(),a=R1(),l=Eb(),c=bb(),h=wb(),u=Xs(),d=Lb();function f(S,E){const A=S.size,M=r.getPositions(E);for(let y=0;y<M.length;y++){const P=M[y][0],L=M[y][1];for(let I=-1;I<=7;I++)if(!(P+I<=-1||A<=P+I))for(let k=-1;k<=7;k++)L+k<=-1||A<=L+k||(I>=0&&I<=6&&(k===0||k===6)||k>=0&&k<=6&&(I===0||I===6)||I>=2&&I<=4&&k>=2&&k<=4?S.set(P+I,L+k,!0,!0):S.set(P+I,L+k,!1,!0))}}function m(S){const E=S.size;for(let A=8;A<E-8;A++){const M=A%2===0;S.set(A,6,M,!0),S.set(6,A,M,!0)}}function _(S,E){const A=s.getPositions(E);for(let M=0;M<A.length;M++){const y=A[M][0],P=A[M][1];for(let L=-2;L<=2;L++)for(let I=-2;I<=2;I++)L===-2||L===2||I===-2||I===2||L===0&&I===0?S.set(y+L,P+I,!0,!0):S.set(y+L,P+I,!1,!0)}}function g(S,E){const A=S.size,M=c.getEncodedBits(E);let y,P,L;for(let I=0;I<18;I++)y=Math.floor(I/3),P=I%3+A-8-3,L=(M>>I&1)===1,S.set(y,P,L,!0),S.set(P,y,L,!0)}function p(S,E,A){const M=S.size,y=h.getEncodedBits(E,A);let P,L;for(P=0;P<15;P++)L=(y>>P&1)===1,P<6?S.set(P,8,L,!0):P<8?S.set(P+1,8,L,!0):S.set(M-15+P,8,L,!0),P<8?S.set(8,M-P-1,L,!0):P<9?S.set(8,15-P-1+1,L,!0):S.set(8,15-P-1,L,!0);S.set(M-8,8,1,!0)}function w(S,E){const A=S.size;let M=-1,y=A-1,P=7,L=0;for(let I=A-1;I>0;I-=2)for(I===6&&I--;;){for(let k=0;k<2;k++)if(!S.isReserved(y,I-k)){let q=!1;L<E.length&&(q=(E[L]>>>P&1)===1),S.set(y,I-k,q),P--,P===-1&&(L++,P=7)}if(y+=M,y<0||A<=y){y-=M,M=-M;break}}}function x(S,E,A){const M=new n;A.forEach(function(k){M.put(k.mode.bit,4),M.put(k.getLength(),u.getCharCountIndicator(k.mode,S)),k.write(M)});const y=e.getSymbolTotalCodewords(S),P=a.getTotalCodewordsCount(S,E),L=(y-P)*8;for(M.getLengthInBits()+4<=L&&M.put(0,4);M.getLengthInBits()%8!==0;)M.putBit(0);const I=(L-M.getLengthInBits())/8;for(let k=0;k<I;k++)M.put(k%2?17:236,8);return v(M,S,E)}function v(S,E,A){const M=e.getSymbolTotalCodewords(E),y=a.getTotalCodewordsCount(E,A),P=M-y,L=a.getBlocksCount(E,A),I=M%L,k=L-I,q=Math.floor(M/L),V=Math.floor(P/L),j=V+1,H=q-V,nt=new l(H);let ot=0;const rt=new Array(L),Tt=new Array(L);let Ut=0;const W=new Uint8Array(S.buffer);for(let Pt=0;Pt<L;Pt++){const Ft=Pt<k?V:j;rt[Pt]=W.slice(ot,ot+Ft),Tt[Pt]=nt.encode(rt[Pt]),ot+=Ft,Ut=Math.max(Ut,Ft)}const Z=new Uint8Array(M);let it=0,J,dt;for(J=0;J<Ut;J++)for(dt=0;dt<L;dt++)J<rt[dt].length&&(Z[it++]=rt[dt][J]);for(J=0;J<H;J++)for(dt=0;dt<L;dt++)Z[it++]=Tt[dt][J];return Z}function C(S,E,A,M){let y;if(Array.isArray(S))y=d.fromArray(S);else if(typeof S=="string"){let q=E;if(!q){const V=d.rawSplit(S);q=c.getBestVersionForData(V,A)}y=d.fromString(S,q||40)}else throw new Error("Invalid data");const P=c.getBestVersionForData(y,A);if(!P)throw new Error("The amount of data is too big to be stored in a QR Code");if(!E)E=P;else if(E<P)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+P+`.
`);const L=x(E,A,y),I=e.getSymbolSize(E),k=new i(I);return f(k,E),m(k),_(k,E),p(k,A,0),E>=7&&g(k,E),w(k,L),isNaN(M)&&(M=o.getBestMask(k,p.bind(null,k,A))),o.applyMask(M,k),p(k,A,M),{modules:k,version:E,errorCorrectionLevel:A,maskPattern:M,segments:y}}return Lc.create=function(E,A){if(typeof E>"u"||E==="")throw new Error("No input text");let M=t.M,y,P;return typeof A<"u"&&(M=t.from(A.errorCorrectionLevel,t.M),y=c.from(A.version),P=o.from(A.maskPattern),A.toSJISFunc&&e.setToSJISFunction(A.toSJISFunc)),C(E,y,M,P)},Lc}var $c={},Zc={},E0;function D1(){return E0||(E0=1,(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let i=n.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+n);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}e.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},e.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},e.getImageWidth=function(i,s){const r=e.getScale(i,s);return Math.floor((i+s.margin*2)*r)},e.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=e.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let f=0;f<c;f++){let m=(d*c+f)*4,_=r.color.light;if(d>=h&&f>=h&&d<c-h&&f<c-h){const g=Math.floor((d-h)/l),p=Math.floor((f-h)/l);_=u[a[g*o+p]?1:0]}i[m++]=_.r,i[m++]=_.g,i[m++]=_.b,i[m]=_.a}}})(Zc)),Zc}var b0;function Db(){return b0||(b0=1,(function(e){const t=D1();function n(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),n(u,c,h),u.putImageData(d,0,0),c},e.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=e.render(r,o,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})($c)),$c}var Jc={},w0;function Ub(){if(w0)return Jc;w0=1;const e=D1();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function n(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!c&&(c=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=c?n("M",d+o,.5+f+o):n("m",l,0),l=0,c=!1),d+1<r&&s[u+1]||(a+=n("h",h),h=0)):l++}return a}return Jc.render=function(r,o,a){const l=e.getOptions(o),c=r.modules.size,h=r.modules.data,u=c+l.margin*2,d=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',m='viewBox="0 0 '+u+" "+u+'"',g='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+m+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,g),g},Jc}var T0;function Fb(){if(T0)return fr;T0=1;const e=mb(),t=Ib(),n=Db(),i=Ub();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!e())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=a,a=o,o=l=void 0):u===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=l=void 0):u===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,m){try{const _=t.create(a,l);f(r(_,o,l))}catch(_){m(_)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return fr.create=t.create,fr.toCanvas=s.bind(null,n.render),fr.toDataURL=s.bind(null,n.renderToDataURL),fr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),fr}var Nb=Fb();const Bb=pb(Nb);function xo(e,t,n,i,s,r){const o=Math.min(r,i/2,s/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+i,n,t+i,n+s,o),e.arcTo(t+i,n+s,t,n+s,o),e.arcTo(t,n+s,t,n,o),e.arcTo(t,n,t+i,n,o),e.closePath()}function kb(e,t=1,n=1){const i=Math.min(255,Math.round(((e==null?void 0:e[0])??.03)*255*t)),s=Math.min(255,Math.round(((e==null?void 0:e[1])??.02)*255*t)),r=Math.min(255,Math.round(((e==null?void 0:e[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${n})`}async function Ob({treeCanvas:e,greeting:t="Merry Christmas",blessing:n={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var M;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(M=document.fonts)!=null&&M.ready&&await Promise.race([document.fonts.ready,new Promise(y=>setTimeout(y,2e3))]).catch(()=>{});const a=Ps[s]||Ps.classicEmerald,l=a.accent||"#f9dda0",c=a.textColor||"#f7e4f0",h=String(i||"").trim(),u=String(t||"").trim()||"Merry Christmas",d=1080,f=1440,m=document.createElement("canvas");m.width=d,m.height=f;const _=m.getContext("2d",{colorSpace:"srgb"})||m.getContext("2d");if(!_)throw new Error("无法创建海报画布");const g=_.createLinearGradient(0,0,0,f);g.addColorStop(0,"#080510"),g.addColorStop(.5,kb(a.skyGlow,2.2,1)),g.addColorStop(1,"#05030a"),_.fillStyle=g,_.fillRect(0,0,d,f);const p=_.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),_.fillStyle=p,_.fillRect(0,0,d,f);for(let y=0;y<64;y++){const P=(Math.sin((y+1)*91.37)*43758.5453%1+1)%1,L=(Math.sin((y+1)*37.19)*29183.123%1+1)%1;_.fillStyle=y%3===0?l:"#fff6ee",_.globalAlpha=.16+y%5*.09,_.beginPath(),_.arc(P*d,L*f,1+y%3*.8,0,Math.PI*2),_.fill()}_.globalAlpha=1,_.strokeStyle=l,_.globalAlpha=.42,_.lineWidth=2,xo(_,28,28,d-56,f-56,28),_.stroke(),_.globalAlpha=.18,_.lineWidth=1,xo(_,38,38,d-76,f-76,22),_.stroke(),_.globalAlpha=1;const w=68,x=68,v=d-136,C=960;if(_.save(),xo(_,w,x,v,C,28),_.clip(),_.fillStyle="#07050c",_.fillRect(w,x,v,C),e&&e.width&&e.height){const y=Math.max(v/e.width,C/e.height),P=e.width*y,L=e.height*y;_.drawImage(e,w+(v-P)/2,x+(C-L)/2,P,L)}const S=_.createLinearGradient(0,x,0,x+250);S.addColorStop(0,"rgba(6, 4, 12, 0.78)"),S.addColorStop(1,"rgba(6, 4, 12, 0)"),_.fillStyle=S,_.fillRect(w,x,v,250),_.restore(),_.strokeStyle="rgba(255, 232, 204, 0.28)",_.lineWidth=2,xo(_,w,x,v,C,28),_.stroke(),_.textAlign="center",_.fillStyle=l,_.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("✦  GALAXY CHRISTMAS TREE  ✦",d/2,x+44),_.save(),_.shadowColor=l,_.shadowBlur=22,_.fillStyle=c,_.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',_.fillText(u,d/2,x+112,v-96),_.restore();const E=String((n==null?void 0:n.to)||"").trim();E&&(_.save(),_.shadowColor=l,_.shadowBlur=12,_.fillStyle="rgba(255, 246, 238, 0.94)",_.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',_.fillText(E,d/2,x+172,v-120),_.restore());const A=document.createElement("canvas");return await Bb.toCanvas(A,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),_.fillStyle="#ffffff",xo(_,68,1072,284,284,20),_.fill(),_.drawImage(A,88,1092,244,244),_.textAlign="left",_.fillStyle=l,_.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText("微信扫码",396,1152),_.fillStyle="#fff6ee",_.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(h?`查收「${h}」的圣诞树`:"点亮专属星河圣诞树",396,1218,d-456),_.fillStyle="rgba(246, 232, 218, 0.78)",_.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?"旋转赏树 · 星云看照片 · 读冬日祝福":"旋转赏树 · 赏星河粒子 · 读冬日祝福",396,1276,d-456),_.fillStyle="rgba(246, 232, 218, 0.56)",_.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',_.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 专属星河祝福`,396,1324,d-456),m}const du="galaxy_tree_sharer_name";function Kt(e,t,n){const i=document.createElement(e);return t&&(i.textContent=t),n&&(i.className=n),i}function zb(){const e=Kt("div","","tree-share-uploading-card"),t=Kt("div","","tree-share-uploading-head"),n=Kt("span","","tree-share-spinner");n.setAttribute("aria-hidden","true");const i=Kt("span","正在准备上传…","tree-share-uploading-progress");t.append(n,i);const s=Kt("section","","tree-share-notice");s.append(Kt("strong","开源说明与版权声明","tree-share-notice-title"),Kt("p","欢迎大家体验和使用本开源项目！如果喜欢这个项目，欢迎点一个 Star ⭐ 支持一下！"));const r=Kt("p");r.append("想查看项目演示效果和详细使用教程，欢迎关注我的抖音号：",Kt("strong","Vvxxx1223","tree-share-notice-accent"),"，抖音里有详细使用教程。");const o=Kt("p");return o.append(Kt("strong","原创声明：","tree-share-notice-accent"),"本项目代码与视觉/交互设计均为个人倾心打造。如需基于本项目进行二次创作、转载、视频展示或用于其他场景，请务必明确标注原创来源与作者信息（本 GitHub 仓库及抖音号 Vvxxx1223）；未经授权严禁抹除署名、倒卖或违规商用，侵权必究。"),s.append(r,o),e.append(t,s),{card:e,progress:i}}function pr(e,t,n="tool-btn"){const i=Kt("button",e,n);return i.type="button",i.addEventListener("click",t),i}function A0(){try{return localStorage.getItem(du)||""}catch{return""}}function Gb(e){try{e?localStorage.setItem(du,e):localStorage.removeItem(du)}catch{}}function U1(e=globalThis.window,t=globalThis.navigator){var i,s;const n=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(n)?!0:!!((s=(i=e==null?void 0:e.matchMedia)==null?void 0:i.call(e,"(pointer: coarse)"))!=null&&s.matches)}function Hb(e,t,n){return e!=null&&e.toBlob?new Promise(i=>{e.toBlob(s=>i(s||null),t,n)}):Promise.resolve(null)}function F1(e,t=globalThis.navigator){if(!e||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[e]})}catch{return!1}}function Vb({blob:e,file:t,filename:n,mobile:i=U1(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(F1(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!e)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(e),l=r.createElement("a");return l.href=a,l.download=n,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class Wb{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",n=>{this.closeButton.disabled&&n.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享圣诞树");const t=this.getTree(),n=Kt("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=Kt("label","","blessing-field");i.append(Kt("span","分享者署名（选填，将印在海报上）"));const s=Kt("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=A0(),i.append(s);const r=Kt("div","","photo-grid tree-share-selection"),o=t.photos.map((u,d)=>{const f=Kt("label","","photo-thumb-card"),m=Kt("input");m.type="checkbox",m.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),m.checked=d<dn;const _=Kt("img");return _.src=u,_.alt="",_.loading="lazy",f.append(_,m),r.append(f),m}),a=Kt("div","","tree-share-form"),l=Kt("div","","photo-modal-actions"),c=pr("上传并生成分享海报",async()=>{var _;const u=t.photos.filter((g,p)=>o[p].checked),d=s.value.trim();Gb(d),c.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(g=>{g.disabled=!0});const{card:f,progress:m}=zb();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const g=(_=t.captureTree)==null?void 0:_.call(t),p=await fb({...t,photos:u},{onProgress:w=>{m.textContent=w}});await this.showLink(p,{greeting:t.greeting,blessing:t.blessing,sharerName:d,themeId:t.themeId,photoCount:u.length,treeCanvas:g})}catch(g){f.remove(),a.classList.remove("hidden"),this.status.textContent=g.message}finally{this.closeButton.disabled=s.disabled=!1,o.forEach(g=>{g.disabled=!1}),c.disabled=!1}},"tool-btn active"),h=()=>{const u=o.filter(d=>d.checked).length;t.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+dn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享圣诞树与冬日祝福":this.status.textContent="当前未上传照片 · 可直接分享圣诞树与冬日祝福",c.textContent=u>0?"上传并生成分享海报":"生成分享海报",c.disabled=u>dn};r.addEventListener("change",h),l.append(c),t.photos.length?a.append(n,i,r,l):a.append(n,i,l),this.content.append(a),h()}async showLink(t,n={}){var l;this.open("圣诞树分享海报");const i=Td(t),s=Kt("p","保存海报后发送到微信，好友扫码即可观赏圣诞树与照片。","photo-modal-tip"),r=Kt("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=Kt("div","","photo-modal-actions"),a=Kt("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(pr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await Ob({treeCanvas:n.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:n.greeting??c.greeting,blessing:n.blessing??c.blessing,sharerName:n.sharerName??A0(),themeId:n.themeId??c.themeId,photoCount:n.photoCount??c.photos.length,shareUrl:i}),u=U1(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,m=u?"星河圣诞树分享海报.jpg":"星河圣诞树分享海报.png",_=Kt("img","","tree-share-poster");_.src=h.toDataURL(d,f),_.alt="星河圣诞树分享海报";const g=await Hb(h,d,f),p=g&&typeof File<"u"?new File([g],m,{type:d}):null,w=u&&F1(p),v=pr(u?w?"保存到相册":"长按海报存相册":"保存海报",async()=>{var S;const C=await Vb({blob:g,file:p,filename:m,mobile:u});this.status.textContent=C.message,C.outcome==="long-press"&&((S=_.scrollIntoView)==null||S.call(_,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(_),o.prepend(v),u?(s.textContent=w?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=w?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=P1();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const n=await cl({action:"list",...t}),i=Kt("div","","tree-share-history"),s=Kt("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await cl({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of n.shares){const a=Kt("section","","tree-share-history-row"),l=Kt("div","","photo-modal-actions"),c=o.kind==="published";a.append(Kt("strong",o.greeting),Kt("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(pr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(pr(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}n.cleanupPending&&s.append(pr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=n.shares.length?"":"此浏览器没有可管理的分享。"}catch(n){this.status.textContent=n.message}finally{this.closeButton.disabled=!1}}}const Cd=1.7,fu=4,Xb=2.36,C0="#ffd082",qb="#fff7e2",Xr=e=>Math.max(0,Math.min(1,e)),Yb=e=>1-(1-Xr(e))**3,P0=(e,t)=>Array.from((e||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function yo(e){const t=document.createElement("canvas");t.width=t.height=48;const n=t.getContext("2d"),i=n.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,qb),i.addColorStop(.23,e),i.addColorStop(.43,e+"38"),i.addColorStop(1,e+"00"),n.fillStyle=i,n.fillRect(0,0,48,48),t}function Uo(e,t,n,i,s){e.drawImage(t,n-s,i-s,s*2,s*2)}const pu=e=>"400 "+e+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function jb(e,t,n,i){if(i(e)<=t*1.18)return[e];const s=Array.from(e);let r=[e],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?n*1.35:0);u<o&&(o=u,r=[l,c])}return r}function Kb(e,t,n,i,s){const r=i*1.18,o=r*n.length;e.width=Math.ceil(s+16),e.height=Math.ceil(o+i*.36+16),t.font=pu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",n.forEach((h,u)=>{const d=e.height/2+(u-(n.length-1)/2)*r;t.fillText(h,e.width/2,d),t.strokeText(h,e.width/2,d)});const a=t.getImageData(0,0,e.width,e.height).data,l=[],c=Math.max(1,Math.sqrt(e.width*e.height/36e3));for(let h=0;h<e.height;h+=c)for(let u=0;u<e.width;u+=c)a[(Math.floor(h)*e.width+Math.floor(u))*4+3]>120&&l.push([u-e.width/2+(Math.random()-.5)*c,h-e.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function $b(e,t,n,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=x=>r.measureText(x).width,a=Math.min(n*(n>=820?.076:.125),i*.132,118),l=n*.86;r.font=pu(a);const c=[e,t].filter(Boolean).map(x=>jb(x,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((x,v)=>x+v.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=pu(d);const f=c.map(x=>Math.max(...x.map(o))),m=c.map((x,v)=>Kb(s,r,x,d,f[v])),_=m.length>1?d*.3:0,g=u*d*1.18+_;let w=i*.49-g/2;for(const x of m)x.y=w+x.height/2,w+=x.height+_;return m}function ts(e,t,n,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),m=Math.random(),_=u?.27+m*.44:.75+m*.35;return{vx:Math.cos(f)*_,vy:Math.sin(f)*_,life:.8+Math.random()*(Cd-.8),size:u?2.5+m*2.5:4+m*3.5,seed:m,core:u}});return{x:e,y:t,start:n,color:i,sprite:s,scale:r,sparks:l}}function Zb(e,t){const n=["left","left","right","left","right","right","right","left","right","left"];return n.slice(0,t?8:n.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=e[(s*3+Math.floor(s/4))%e.length],f=(t?.72:.86)+.31*o;return ts(l,c,h,u,d,f,t?42:62)})}const Jb=(e,t,n)=>Math.min(t*.46,n*.34,325)*e.scale,R0=(e,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*e;function Qb(e,t,n,i,s,r,o){const a=Yb(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;e.strokeStyle=r,e.lineWidth=1.35,e.globalAlpha=.8*a,e.beginPath(),e.moveTo(n-11*(1-a),c),e.lineTo(n-14*(1-a),c+20*a),e.stroke();for(let h=4;h>=0;h--)e.globalAlpha=(1-h*.18)*a,Uo(e,o,n-11*(1-a),c+h*5,7-h*.8)}function L0(e,t,n,i,s,r=Jb(t,i,s)){const o=n-t.start;if(o<-.56||o>=Cd)return;const a=t.x*i,l=t.y*s;if(e.strokeStyle=t.color,e.lineWidth=1.35,o<0){Qb(e,o,a,l,s,t.color,t.sprite);return}const c=R0(r,o),h=R0(r,o-.11),u=o*o*44,d=1-Xr(o/.21);d>0&&(e.globalAlpha=d*.9,Uo(e,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const m=a+f.vx*c,_=l+f.vy*c+u,g=Xr((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));e.globalAlpha=g*.53,e.beginPath(),e.moveTo(a+f.vx*h,l+f.vy*h+u-o*9),e.lineTo(m,_),e.stroke(),e.globalAlpha=g,Uo(e,t.sprite,m,_,f.size),f.core&&f.seed>.65&&o>.27&&(e.globalAlpha=g*.7,Uo(e,t.sprite,m+f.vx*8,_+9+o*10,2.8))}}function tw(e,t,n,i,s,r,o,a){const l=r?0:Xr((i-fu+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;e.fillStyle=o.textColor;for(const d of t)for(const[f,m,_]of d.points){const g=_*Math.PI*2,p=n/2+f*h+Math.cos(g)*l*38,w=u+(d.y+m-u)*h+(16+Math.sin(g)*31)*l,x=.9+_*.8,v=r?.94:.72+.27*Math.cos(i*5+_*31);e.globalAlpha=Math.min(1,s*v*(1+.26*c)),e.fillRect(p-x*.5,w-x*.5,x,x),_>.93&&Uo(e,a,p,w,3.8+c*2)}}function I0(e,t,n,i){const s=t-e.start;if(s<-.56||s>=Cd)return;const r=Math.max(-.75,Math.min(.75,(e.x-.5)*1.5));e.launched||(e.launched=!0,i("launch",{pan:r,big:n})),s>=0&&!e.bursted&&(e.bursted=!0,i("burst",{pan:r,big:n}))}class ew{constructor(t,n,i=()=>{}){this.canvas=t,this.getTheme=n,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,n,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){n();return}const r=P0(t.sender,16),o=P0(t.fireworkText,24)||"圣诞快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=yo("#ffb54b"),c=yo("#ff826f"),h=yo("#a2bbff"),u=yo("#e9a9ff"),d=a?[]:i?Zb([["#ffc877",l],["#ffad92",c],["#b9caff",h],["#f2bdff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ts(.17,.25,.54,"#ffc877",l,1.03),ts(.8,.21,.72,"#b9caff",h,.94),ts(.31,.4,.94,"#ffad92",c,.85),ts(.71,.43,1.14,C0,l,1.06),ts(.105,.51,1.47,"#b9caff",h,.69),ts(.89,.55,1.67,"#f2bdff",u,.81)],f=a?null:ts(.5,.49,i?d.at(-1).start+.95:Xb,C0,l,1,304),m=f?f.start+.3:0;let _=0,g=0,p,w,x,v,C=0,S=!1;const E=A=>{if(w!==void 0&&(C+=Math.min(.12,(A-w)/1e3)),w=A,C>=m+fu){this.cancel(),n();return}const M=this.canvas.clientWidth||window.innerWidth,y=this.canvas.clientHeight||window.innerHeight;if(M!==_||y!==g){_=M,g=y;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(M*I),this.canvas.height=Math.round(y*I),s.setTransform(I,0,0,I,0,0),p=$b(r,o,M,y)}const P=this.getTheme();P!==x&&(x=P,v=yo(x.accent),f&&(f.color=x.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,_,g);const L=C-m;if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const k of d)I0(k,C,!1,this.onSound),L0(s,k,C,_,g);const I=Math.min(_*.47,g*.59,460);I0(f,C,!0,this.onSound),L0(s,f,C,_,g,I)}if(L>=0){S||(S=!0,this.onSound("chime"));const k=(a?1:.48+.52*Xr(L/.22))*Xr((fu-L)/1.05);tw(s,p,_,L,k,a,x,v)}this.frame=requestAnimationFrame(E)};this.frame=requestAnimationFrame(E)}}const D0="galaxy_tree_greeting",U0="galaxy_tree_blessing",Oa="圣诞快乐 Merry Christmas",Ci={to:"TO: 亲爱的你",lines:["圣诞快乐！","但愿这个冬天，爱与好运同在，","在无法预料的未来里，","我们平安就好。","祝眉目舒展，顺问冬安。"]};class nw{constructor({experience:t,handController:n,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,l;if(this.experience=t,this.handController=n,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new ew(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(c,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(c,h)}),this.plainFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(D0))||Oa,this._initGreeting(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(a=this.sound)==null?void 0:a.setOnChange)==null||l.call(a,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const c=document.getElementById("make-own-tree");c.href=Td(),c.classList.remove("hidden");for(const h of s.photos)this.experience.photoWall.addPhoto({id:h.id,dataUrl:h.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new Wb(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(c=>c.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(U0);if(t){const n=JSON.parse(t),i=typeof(n==null?void 0:n.to)=="string"?n.to:Ci.to,s=Array.isArray(n==null?void 0:n.lines)?n.lines.filter(r=>typeof r=="string"):Ci.lines;if(i||s.length)return{to:i,lines:s,sender:typeof n.sender=="string"?n.sender:"",fireworkText:typeof n.fireworkText=="string"?n.fireworkText:""}}}catch{}return{to:Ci.to,lines:[...Ci.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:n,lines:i,sender:s,fireworkText:r}=this.blessing,o=n.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Oa||o&&o!==Ci.to||a&&a!==Ci.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const n=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"圣诞快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(n))}_preloadBlessingFonts(t=this.blessing){var r;const n=this._getBlessingChars(t),i=n.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(n.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,n=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},n);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}cancelIntroPoetry(){this.plainFireworksActive||this.finale.cancel(),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var n;!!this.openingPlaying!==t&&(this.openingPlaying=t,(n=this.onOpeningPlaybackChange)==null||n.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,n=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||n.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting,this._fitGreetingFont()}_fitGreetingFont(){const t=this.greetingEl;if(!t)return;t.style.fontSize="";const n=t.clientWidth;if(!n)return;let i=parseFloat(getComputedStyle(t).fontSize);const s=13;let r=24;for(;r-- >0&&i>s&&t.scrollWidth>n+1;)i-=1,t.style.fontSize=`${i}px`}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of lS){const n=Ps[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=n.swatch,i.title=n.name,i.setAttribute("aria-label",`切换${n.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){var t,n;this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击文字改祝福":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击撒星光/照片 · G 抓照片 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText),window.addEventListener("resize",()=>this._fitGreetingFont()),(n=(t=document.fonts)==null?void 0:t.ready)==null||n.then(()=>this._fitGreetingFont()).catch(()=>{})}toast(t,n=2600){this._showToast(t,n)}_showToast(t,n=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},n))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",n=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(n,4500)}applyThemeUI(t){const n=Ps[t];if(!n)return;const i=document.documentElement.style;i.setProperty("--accent",n.accent),i.setProperty("--accent-soft",n.accentSoft),i.setProperty("--greeting-color",n.textColor),i.setProperty("--greeting-shadow",n.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",n=this.experience.mode==="FOCUS",i=t||n;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成树":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t)}updateStatus({count:t,ms:n,mode:i,theme:s,fps:r}){const o=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":"圣诞树",a=r?` · ${r} FPS`:"",l=n!==void 0?` · ${n} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${o}${a}${l}`}syncPhotoFireworksUI(t,n){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"烟花秀",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),n&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const n of t)this.experience.photoWall.addPhoto(n);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,n=t.length;if(this.photoBadge.textContent=String(n),this.photoBadge.classList.toggle("hidden",n===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河照片挂件":`星河照片挂件（${n} / ${dn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=n>=dn),n>=dn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，如需更换请先删除已有照片。`):n<dn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!n){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无挂件照片，点击「上传照片」即可添加到圣诞树。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),this.shared||a.appendChild(c),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var n,i;this.camCollapsed=!!t,(n=this.camHud)==null||n.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:n,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||n||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(n&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,n){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!n),n||this.updateReticle({visible:!1})}updateReticle({visible:t,x:n=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(n*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Oa,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),n=document.createRange();n.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(n)}_finishEditGreeting(t){if(this.editingGreeting){if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const n=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=n||Oa,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(D0,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting;this._fitGreetingFont()}}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Dr();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),n=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||n,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",n),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":n?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=n?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var n;const t=await((n=this.sound)==null?void 0:n.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Dr()){ym();return}if(!vm()){this._showFullscreenFallbackTip();return}xm().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const n=this.btnToolbarHide.closest(".toolbar"),i=t?n.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,n.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,n,i,s,r,o,a,l,c,h,u,d,f,m,_,g,p,w,x;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var C;const v=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(v),this.syncModeUI(),(C=this.sound)==null||C.playSfx(v==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",v=>{this.experience.setQuality(v.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(n=this.btnCamCollapse)==null||n.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(l=this.blessingModal)==null||l.addEventListener("click",v=>{v.target===this.blessingModal&&this.closeBlessingModal()}),(c=this.btnBlessingReset)==null||c.addEventListener("click",()=>{this.inputBlessingTo.value=Ci.to,this.inputBlessingBody.value=Ci.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const v=this.inputBlessingTo.value.trim(),C=this.inputBlessingBody.value.split(/\r?\n/).map(S=>S.trim()).filter(Boolean);this.blessing={...v||C.length?{to:v,lines:C}:Ci,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(U0,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",v=>{v.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(m=this.photoInput)==null||m.addEventListener("change",async v=>{var y;const C=Array.from(v.target.files||[]);if(v.target.value="",!C.length)return;const S=Math.max(0,dn-this.experience.photoWall.items.length);if(S<=0){this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const E=C.slice(0,S),A=C.length-E.length;let M=0;for(const P of E){if(this.experience.photoWall.items.length>=dn)break;try{const L=await b1(P),I={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...L};await((y=this.photoStore)==null?void 0:y.add(I)),this.experience.photoWall.addPhoto(I),M++}catch(L){console.warn("Upload photo skipped:",L)}}A>0?this._setPhotoModalStatus(`每位用户最多上传 ${dn} 张照片，已添加前 ${M} 张（超出 ${A} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(_=this.btnPhotoClear)==null||_.addEventListener("click",async()=>{var v;await((v=this.photoStore)==null?void 0:v.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var C;const v=this.experience.mode;this.experience.resetView(),this.syncModeUI(),v!=="TREE"&&((C=this.sound)==null||C.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(g=this.btnToolbarHide)==null||g.addEventListener("click",()=>this.setToolbarHidden(!0)),(p=this.btnToolbarShow)==null||p.addEventListener("click",()=>this.setToolbarHidden(!1)),(w=this.btnSound)==null||w.addEventListener("click",()=>{var v;return(v=this.sound)==null?void 0:v.toggle()}),(x=this.btnMusicNext)==null||x.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",v=>{v.key==="Enter"?(v.preventDefault(),this._finishEditGreeting(!0)):v.key==="Escape"&&(v.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",v=>{var E,A,M,y,P;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(v.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const C=(E=document.activeElement)==null?void 0:E.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(C))return;const S=v.key.toLowerCase();if(v.code==="Space"){if(C==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;v.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(S==="x"||S==="2"){const L=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(L),this.syncModeUI(),(A=this.sound)==null||A.playSfx(L==="SCATTER"?"explode":"gather")}else if(S==="t"||S==="1"){const L=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),L!=="TREE"&&((M=this.sound)==null||M.playSfx("gather"))}else if(S==="r"){const L=this.experience.mode;this.experience.resetView(),this.syncModeUI(),L!=="TREE"&&((y=this.sound)==null||y.playSfx("gather"))}else S==="i"?(this.experience.replayIntro(),this.syncModeUI()):S==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():S==="f"?this._toggleFullscreen():S==="h"?this.setToolbarHidden(!this.toolbarHidden):S==="m"?(P=this.sound)==null||P.toggle():S==="n"&&this._switchTrack()})}}const Qc=[{id:"jingleBells",name:"🔔 Jingle Bells Pop",tempoMs:250,sleighBell:!0,melody:[659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,659.25,0,587.33,0,587.33,0,659.25,0,587.33,0,0,0,783.99,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,659.25,0,659.25,0,0,0,659.25,0,783.99,0,523.25,0,587.33,0,659.25,0,0,0,0,0,0,0,698.46,0,698.46,0,698.46,0,698.46,0,698.46,0,659.25,0,659.25,0,659.25,659.25,783.99,0,783.99,0,698.46,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,174.61,130.81,196,196,130.81,130.81,130.81,130.81,174.61,130.81,196,130.81]},{id:"silentNight",name:"✨ Silent Night Starlight",tempoMs:360,sleighBell:!1,melody:[392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,392,0,0,440,392,0,0,0,329.63,0,0,0,0,0,0,0,587.33,0,0,0,587.33,0,493.88,0,523.25,0,0,0,523.25,0,392,0,440,0,0,0,440,0,523.25,0,493.88,0,440,0,392,0,329.63,0,587.33,0,0,0,587.33,0,698.46,0,587.33,0,493.88,0,523.25,0,659.25,0,523.25,0,392,0,329.63,0,392,0,349.23,0,293.66,0,261.63,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,349.23],[261.63,329.63,392],[261.63,329.63,392]],bass:[130.81,130.81,130.81,130.81,196,130.81,174.61,130.81,196,196,130.81,130.81]},{id:"weWishYou",name:"🎄 We Wish You Swing",tempoMs:265,sleighBell:!0,melody:[392,0,523.25,0,523.25,587.33,523.25,493.88,440,0,440,0,440,0,587.33,0,587.33,659.25,587.33,523.25,493.88,0,392,0,392,0,659.25,0,659.25,698.46,659.25,587.33,523.25,0,440,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,392,0,523.25,0,523.25,0,523.25,0,493.88,0,0,0,493.88,0,523.25,0,493.88,0,440,0,392,0,0,587.33,659.25,0,587.33,0,523.25,0,783.99,0,392,0,392,392,440,0,587.33,0,493.88,0,523.25,0,0,0,0,0],chords:[[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[261.63,329.63,392],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,174.61,196,110,174.61,196,130.81,196,110,130.81,174.61,130.81]}],iw="./audio/fireworks/",sw={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},th=(e,t,n)=>Math.max(t,Math.min(n,e)),rw="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function ow(e,t){return new Promise((n,i)=>{const s=e.decodeAudioData(t,n,i);s&&typeof s.then=="function"&&s.then(n,i)})}class aw{constructor(t={}){this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null}get isPlaying(){return!!(this.enabled&&this.ctx&&this.ctx.state==="running"&&!this.suspendedByPage&&this.musicTimer)}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return Qc[this.currentTrackIdx]||Qc[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const n=t.userAgent||"";return/iPhone|iPad|iPod/i.test(n)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const n=(t=globalThis.navigator)==null?void 0:t.audioSession;n&&n.type!=="playback"&&(n.type="playback")}catch{}}_primeIOSAudio(t){var n,i,s,r,o;if(!((n=globalThis.navigator)!=null&&n.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const l=new globalThis.Audio(rw);l.playsInline=!0,(i=l.setAttribute)==null||i.call(l,"playsinline",""),(s=l.setAttribute)==null||s.call(l,"webkit-playsinline",""),this._iosHtmlAudio=l}const a=(o=(r=this._iosHtmlAudio).play)==null?void 0:o.call(r);a&&typeof a.catch=="function"&&a.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const a=t.createBuffer(1,1,22050),l=t.createBufferSource();l.buffer=a,l.connect(t.destination),l.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const n=this._getAudioContextCtor();if(!n)return null;this._configureAudioSession();const i=new n;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const n=[];for(const[i,s]of Object.entries(sw))for(const r of s)n.push(globalThis.fetch(iw+r).then(o=>o.ok?o.arrayBuffer():null).then(o=>o&&this.ctx?ow(this.ctx,o):null).then(o=>{o&&this.samples[i].push(o)}).catch(()=>{}));return this._samplesPromise=Promise.all(n).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:n=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),n&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=th(n,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}_duckMusic(t=2.4){if(this.ctx&&this.musicGain){const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.48,n+.14)}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(!this.ctx||!this.musicGain)return;const n=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(n),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,n),this.musicGain.gain.linearRampToValueAtTime(.9,n+.8)},t*1e3)}playBellNote(t,n=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+n),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=th(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+n+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+n+.02),[h,u]}playWarmPad(t,n=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,n*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+n),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+n+.03)}}playSleighShaker(t=.065,n=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(n,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=this.currentTrack,n=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};n(),this.musicTimer=globalThis.setInterval(n,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}stopMusicPlayback(){this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0)}playFireworkLaunch({pan:t=0,big:n=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:n?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:n=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=n?"burst":"burstSmall",s=n?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:n?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),n||Math.random()<.65){const o=n?"crackle":"crackleSmall",a=n?"crackleSmall":"crackle",l={pan:th(t+(Math.random()-.5)*.35,-.85,.85),volume:n?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const n=this.ctx;if(!(!n||n.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=n.currentTime,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=n.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,n={}){t==="launch"?this.playFireworkLaunch(n):t==="burst"?this.playFireworkBurst(n):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const n=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(n[this.sparkIndex++%n.length],.28,.08,0,this.sfxGain)}markSceneReady(){var t;if(!this.readyToPlay&&(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage))){if(((t=this.ctx)==null?void 0:t.state)==="running"){this.musicTimer||this.startMusicPlayback();return}this.unlock({fromGesture:!1})}}async unlock({fromGesture:t=!0}={}){if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying)return!0;const n=this._isIOS();if(n&&!t&&!this.ctx)return!1;this._configureAudioSession();const i=this.ensureAudio();if(n&&t&&i&&i.state!=="running"&&this._primeIOSAudio(i),i&&i.state!=="running"&&i.state!=="closed"&&typeof i.resume=="function")try{await i.resume()}catch{}return!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&(i==null?void 0:i.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%Qc.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback(),await this.unlock({fromGesture:!0}),this.enabled&&((t=this.ctx)==null?void 0:t.state)==="running"&&!this.musicTimer&&this.startMusicPlayback(),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var n,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((n=this.ctx)==null?void 0:n.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&((i=this.ctx)==null?void 0:i.state)==="running"&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this.stopMusicPlayback(),this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const lw=document.getElementById("scene"),mu=document.getElementById("webgl-error"),N1=document.getElementById("webgl-error-title"),B1=document.getElementById("webgl-error-text"),gu=new URL(location.href).searchParams.get("s");let ai;function k1(e){var i,s;if(B1.textContent=e,mu.classList.remove("hidden"),gu===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const n=document.createElement("a");if(n.href=Td(),n.className="tool-btn",n.textContent="制作我的圣诞树",N1.textContent=(ai==null?void 0:ai.greeting)||"无法打开圣诞树分享",t.replaceChildren(),ai){const r=document.createElement("p");r.textContent=[(i=ai.blessing)==null?void 0:i.to,...((s=ai.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of ai.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(n)}async function cw(){var c;const e=new aw({deferStart:!0}),t=h=>{var u,d;(d=(u=h.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||e.unlock({fromGesture:!0})};for(const h of["pointerdown","mousedown","touchstart","touchend","click","keydown"])window.addEventListener(h,t,{capture:!0,passive:!0});const n=()=>e.unlock({fromGesture:!0});typeof((c=window.WeixinJSBridge)==null?void 0:c.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},n):document.addEventListener("WeixinJSBridgeReady",n,{once:!0}),document.addEventListener("visibilitychange",()=>e.setPageHidden(document.hidden)),gu!==null&&(N1.textContent="正在打开圣诞树分享",B1.textContent="正在读取照片和祝福…",mu.classList.remove("hidden"),ai=await ub(gu),mu.classList.add("hidden"));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!a.introCompleted||!!(i!=null&&i.openingPlaying)||a.photoFireworks.playing),o=ai?null:new lb,a=new lM(lw,{onStatus:h=>i==null?void 0:i.updateStatus(h),onError:h=>k1(h),onSpark:()=>{var h;return e.playSpark((((h=a._ndc)==null?void 0:h.x)||0)*.65)},onFireworkSound:(h,u)=>e.playFireworkEvent(h,u),onFirstFrame:()=>{e.markSceneReady(),setTimeout(()=>{e.isPendingUnlock&&(i==null||i.showAutoplayHint())},180)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{i==null||i.playIntroPoetry(),r(),l.schedulePreload()},onFocusChange:h=>{i==null||i.syncModeUI(),h&&e.playSfx("flip")},onSantaPark:()=>{i==null||i.toast("圣诞老人停靠好啦 · 捏合向右拖动可送别")},onReticleUpdate:h=>i==null?void 0:i.updateReticle(h),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(h,u)=>{i==null||i.syncPhotoFireworksUI(h,u),r()},playFireworksWithoutPhotos:h=>i.playFireworksWithoutPhotos(h)}),l=new rb({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:h=>i==null?void 0:i.handleCamState(h),onGestureLabel:(h,u)=>i==null?void 0:i.handleGestureLabel(h,u),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onTwoHandHeart:()=>{a.triggerHeartRain(),e.playSfx("theme"),i==null||i.toast("双手比心 · 爱心升起")},onFingerHeart:()=>{a.triggerSantaFlyby(),e.playSfx("theme"),i==null||i.toast("🫰 比心成功 · 圣诞老人出发")},onModeCommand:h=>{a.photoFireworks.playing||h==="SCATTER"&&a.mode==="FOCUS"||a.mode!==h&&(a.setMode(h),i==null||i.syncModeUI(),e.playSfx(h==="SCATTER"?"explode":"gather"))},hasPhotos:()=>a.photoWall.hasVisiblePhotos()&&(a.mode==="SCATTER"||a.mode==="FOCUS"),onPinchGrab:(h,u)=>{a.grabNearestPhoto(h,u,!0)},onPinchRelease:()=>a.releasePinchedPhoto(),onPinchSpark:(h,u)=>{a.triggerSparkAtNDC(h,u)},onFrame:(h,u)=>{a.applyHandInput(h,u)}});i=new nw({experience:a,handController:l,photoStore:o,sharedTree:ai,sound:e,onOpeningPlaybackChange:r}),s=sM(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),a.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:a.treeParticles.particleCount,mode:a.mode,theme:a.targetTheme.name}),window.__galaxyExperience=a}cw().catch(e=>{console.error(e),k1((e==null?void 0:e.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
