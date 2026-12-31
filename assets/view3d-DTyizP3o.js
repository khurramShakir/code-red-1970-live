var t0=Object.defineProperty;var e0=(o,t,e)=>t in o?t0(o,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[t]=e;var M=(o,t,e)=>e0(o,typeof t!="symbol"?t+"":t,e);import{D as n0,t as i0,U as Gt,u as qc,v as pi,w as Ko,x as Ql,y as bf,z as s0,A as r0,C as Sf,E as o0,H as Ef,I as yr,J as _n,K as a0,L as c0,N as Tf,O as l0,P as h0,Q as Ph,T as Ih,V as u0,X as d0,Y as Lh,Z as f0,_ as p0,$ as m0,c as g0,a0 as v0,p as x0,a1 as Dh,a2 as Fr,a3 as Af,a4 as ti,a5 as _0,a6 as y0,a7 as Yn,a8 as M0,a9 as w0,aa as b0,ab as S0,ac as E0,ad as T0,ae as A0,af as we,s as Wi,ag as R0,ah as C0,ai as P0,aj as I0,ak as L0,a as Nr,al as Uh,q as Rn,am as D0,an as U0,ao as kh,ap as k0,aq as Fh,ar as F0,as as N0,at as z0,au as O0,av as B0,aw as Nh,F as H0,ax as zr,ay as G0,az as V0,aA as zh,aB as W0,aC as X0,aD as $0,aE as fr,aF as Rf,aG as Oh,aH as ys,aI as q0,aJ as Bh,aK as Hh,aL as Yc,aM as Y0,aN as j0,aO as K0,aP as Z0,aQ as ba,aR as Sa,aS as Ea,aT as J0,aU as Q0,aV as Or,aW as tm,aX as em,aY as nm,aZ as Gh,a_ as Ta,a$ as im,b0 as sm,b1 as rm,b2 as om,b3 as am,b4 as Cf,b5 as cm,b6 as lm,b7 as hm,B as um,b8 as dm,b9 as Aa,ba as Br,bb as fm,bc as pm,bd as mm,be as Vh,bf as Wh,bg as gm,bh as vm,W as xm,bi as _m,bj as ym,bk as Mm,bl as wm}from"./index-9VmevWtj.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="180",bm=0,Xh=1,Sm=2,Pf=1,If=2,qn=3,xi=0,nn=1,Oe=2,jn=0,mi=1,Es=2,$h=3,qh=4,Lf=5,ki=100,Em=101,Tm=102,Am=103,Rm=104,Df=200,Cm=201,Pm=202,Im=203,Zo=204,Mr=205,Lm=206,Dm=207,Um=208,km=209,Fm=210,Nm=211,zm=212,Om=213,Bm=214,jc=0,Kc=1,Zc=2,Ts=3,Jc=4,Qc=5,tl=6,el=7,eh=0,Hm=1,Gm=2,gi=0,Vm=1,Wm=2,Xm=3,$m=4,qm=5,Ym=6,jm=7,Uf=300,As=301,Rs=302,nl=303,il=304,fa=306,Cs=1e3,Ni=1001,sl=1002,sn=1003,Km=1004,Hr=1005,tn=1006,Ra=1007,zi=1008,On=1009,kf=1010,Ff=1011,wr=1012,nh=1013,_i=1014,Ln=1015,ks=1016,ih=1017,sh=1018,br=1020,Nf=35902,zf=35899,Of=1021,Bf=1022,fn=1023,Sr=1026,Er=1027,Fs=1028,rh=1029,Hf=1030,oh=1031,ah=1033,Ho=33776,Go=33777,Vo=33778,Wo=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,vl=37813,xl=37814,_l=37815,yl=37816,Ml=37817,wl=37818,bl=37819,Sl=37820,El=37821,Tl=36492,Al=36494,Rl=36495,Cl=36283,Pl=36284,Il=36285,Ll=36286,Zm=3200,ch=3201,Gf=0,Jm=1,di="",Te="srgb",Ps="srgb-linear",Jo="linear",ue="srgb",Xi=7680,Yh=519,Qm=512,tg=513,eg=514,Vf=515,ng=516,ig=517,sg=518,rg=519,Dl=35044,jh=35048,Kh="300 es",Nn=2e3,Qo=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const i=s.indexOf(e);i!==-1&&s.splice(i,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let i=0,r=s.length;i<r;i++)s[i].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ca=Math.PI/180,Ul=180/Math.PI;function vi(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[o&255]+qe[o>>8&255]+qe[o>>16&255]+qe[o>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Qt(o,t,e){return Math.max(t,Math.min(e,o))}function og(o,t){return(o%t+t)%t}function Pa(o,t,e){return(1-e)*o+e*t}function Fn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function de(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),i=this.x-t.x,r=this.y-t.y;return this.x=i*n-r*s+t.x,this.y=i*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,i,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=i[r+0],f=i[r+1],g=i[r+2],v=i[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),S=Math.atan2(w,p*x);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}const _=a*x;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,i,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=i[r],d=i[r+1],f=i[r+2],g=i[r+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,i=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(i/2),d=c(n/2),f=c(s/2),g=c(i/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],i=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(i-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(i+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(i-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(i+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,i=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-i*c,this._y=s*h+r*c+i*a-n*l,this._z=i*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-i*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,i=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+i*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=i,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*i+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),i*Math.sin(e),i*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6]*s,this.y=i[1]*e+i[4]*n+i[7]*s,this.z=i[2]*e+i[5]*n+i[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=t.elements,r=1/(i[3]*e+i[7]*n+i[11]*s+i[15]);return this.x=(i[0]*e+i[4]*n+i[8]*s+i[12])*r,this.y=(i[1]*e+i[5]*n+i[9]*s+i[13])*r,this.z=(i[2]*e+i[6]*n+i[10]*s+i[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,i=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-i*s),u=2*(i*n-r*e);return this.x=e+c*l+r*u-a*h,this.y=n+c*h+a*l-i*u,this.z=s+c*u+i*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,i=t.elements;return this.x=i[0]*e+i[4]*n+i[8]*s,this.y=i[1]*e+i[5]*n+i[9]*s,this.z=i[2]*e+i[6]*n+i[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,i=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-i*a,this.y=i*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new A,Zh=new He;class Wt{constructor(t,e,n,s,i,r,a,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,a,c,l)}set(t,e,n,s,i,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=i,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],_=s[7],w=s[2],S=s[5],C=s[8];return i[0]=r*v+a*x+c*w,i[3]=r*m+a*y+c*S,i[6]=r*p+a*_+c*C,i[1]=l*v+h*x+u*w,i[4]=l*m+h*y+u*S,i[7]=l*p+h*_+u*C,i[2]=d*v+f*x+g*w,i[5]=d*m+f*y+g*S,i[8]=d*p+f*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*i*h+n*a*c+s*i*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*r-a*l,d=a*c-h*i,f=l*i-r*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*i-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*i)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,i,r,a){const c=Math.cos(i),l=Math.sin(i);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const La=new Wt;function Wf(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Tr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ag(){const o=Tr("canvas");return o.style.display="block",o}const Jh={};function Ar(o){o in Jh||(Jh[o]=!0,console.warn(o))}function cg(o,t,e){return new Promise(function(n,s){function i(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:s();break;case o.TIMEOUT_EXPIRED:setTimeout(i,e);break;default:n()}}setTimeout(i,e)})}const Qh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){const o={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,i,r){return this.enabled===!1||i===r||!i||!r||(this.spaces[i].transfer===ue&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[i].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[i].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ue&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,i){return this.convert(s,this.workingColorSpace,i)},colorSpaceToWorking:function(s,i){return this.convert(s,i,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,i=this.workingColorSpace){return s.fromArray(this.spaces[i].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,i,r){return s.copy(this.spaces[i].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,i){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(s,i)},toWorkingColorSpace:function(s,i){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(s,i)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[Ps]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),o}const ie=lg();function Kn(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ss(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let $i;class hg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=Tr("canvas")),$i.width=t.width,$i.height=t.height;const s=$i.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),i=s.data;for(let r=0;r<i.length;r++)i[r]=Kn(i[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ug=0;class lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let i;if(Array.isArray(s)){i=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?i.push(Da(s[r].image)):i.push(Da(s[r]))}else i=Da(s);n.url=i}return e||(t.images[this.uuid]=n),n}}function Da(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?hg.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dg=0;const Ua=new A;class We extends Ns{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Ni,s=Ni,i=tn,r=zi,a=fn,c=On,l=We.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=vi(),this.name="",this.source=new lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=i,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Uf;We.DEFAULT_ANISOTROPY=1;class Zt{constructor(t=0,e=0,n=0,s=1){Zt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,i=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*i,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*i,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*i,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*i,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,i;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,_=(f+1)/2,w=(p+1)/2,S=(h+d)/4,C=(u+v)/4,P=(g+m)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,i=.707106781):(n=Math.sqrt(y),s=S/n,i=C/n):_>w?_<.01?(n=.707106781,s=0,i=.707106781):(s=Math.sqrt(_),n=S/s,i=P/s):w<.01?(n=.707106781,s=.707106781,i=0):(i=Math.sqrt(w),n=C/i,s=P/i),this.set(n,s,i,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fg extends Ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Zt(0,0,t,e),this.scissorTest=!1,this.viewport=new Zt(0,0,t,e);const s={width:t,height:e,depth:n.depth},i=new We(s);this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=i.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,i=this.textures.length;s<i;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new lh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends fg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xf extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pg extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const i=n.getAttribute("position");if(e===!0&&i!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=i.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bn):bn.fromBufferAttribute(i,r),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let i=0,r=s.length;i<r;i++)this.expandByObject(s[i],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Vr.subVectors(this.max,Hs),qi.subVectors(t.a,Hs),Yi.subVectors(t.b,Hs),ji.subVectors(t.c,Hs),ei.subVectors(Yi,qi),ni.subVectors(ji,Yi),Si.subVectors(qi,ji);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-Si.z,Si.y,ei.z,0,-ei.x,ni.z,0,-ni.x,Si.z,0,-Si.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-Si.y,Si.x,0];return!ka(e,qi,Yi,ji,Vr)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,qi,Yi,ji,Vr))?!1:(Wr.crossVectors(ei,ni),e=[Wr.x,Wr.y,Wr.z],ka(e,qi,Yi,ji,Vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Hn=[new A,new A,new A,new A,new A,new A,new A,new A],bn=new A,Gr=new yi,qi=new A,Yi=new A,ji=new A,ei=new A,ni=new A,Si=new A,Hs=new A,Vr=new A,Wr=new A,Ei=new A;function ka(o,t,e,n,s){for(let i=0,r=o.length-3;i<=r;i+=3){Ei.fromArray(o,i);const a=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const mg=new yi,Gs=new A,Fa=new A;class Qn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let s=0;for(let i=0,r=t.length;i<r;i++)s=Math.max(s,n.distanceToSquared(t[i]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);const e=Gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Fa)),this.expandByPoint(Gs.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Gn=new A,Na=new A,Xr=new A,ii=new A,za=new A,$r=new A,Oa=new A;class pa{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Na.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Na);const i=t.distanceTo(e)*.5,r=-this.direction.dot(Xr),a=ii.dot(this.direction),c=-ii.dot(Xr),l=ii.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-a,d=r*a-c,g=i*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*c)+l}else d=i,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d=-i,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*i+a)),d=u>0?-i:Math.min(Math.max(-i,-c),i),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-i,-c),i),f=d*(d+2*c)+l):(u=Math.max(0,-(r*i+a)),d=u>0?i:Math.min(Math.max(-i,-c),i),f=-u*u+d*(d+2*c)+l);else d=r>0?-i:i,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Na).addScaledVector(Xr,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,i=t.radius*t.radius;if(s>i)return null;const r=Math.sqrt(i-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,i,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(i=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(i=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||i>s||((i>n||isNaN(n))&&(n=i),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,i){za.subVectors(e,t),$r.subVectors(n,t),Oa.crossVectors(za,$r);let r=this.direction.dot(Oa),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ii.subVectors(this.origin,t);const c=a*this.direction.dot($r.crossVectors(ii,$r));if(c<0)return null;const l=a*this.direction.dot(za.cross(ii));if(l<0||c+l>r)return null;const h=-a*ii.dot(Oa);return h<0?null:this.at(h/r,i)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(t,e,n,s,i,r,a,c,l,h,u,d,f,g,v,m){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,i,r,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,s,i,r,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=i,p[5]=r,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),i=1/Ki.setFromMatrixColumn(t,1).length(),r=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*i,e[5]=n[5]*i,e[6]=n[6]*i,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,i=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(i),u=Math.sin(i);if(t.order==="XYZ"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gg,t,vg)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),si.crossVectors(n,hn),si.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),si.crossVectors(n,hn)),si.normalize(),qr.crossVectors(hn,si),s[0]=si.x,s[4]=qr.x,s[8]=hn.x,s[1]=si.y,s[5]=qr.y,s[9]=hn.y,s[2]=si.z,s[6]=qr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,i=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],_=n[11],w=n[15],S=s[0],C=s[4],P=s[8],b=s[12],E=s[1],I=s[5],U=s[9],O=s[13],H=s[2],X=s[6],G=s[10],et=s[14],$=s[3],ct=s[7],ft=s[11],xt=s[15];return i[0]=r*S+a*E+c*H+l*$,i[4]=r*C+a*I+c*X+l*ct,i[8]=r*P+a*U+c*G+l*ft,i[12]=r*b+a*O+c*et+l*xt,i[1]=h*S+u*E+d*H+f*$,i[5]=h*C+u*I+d*X+f*ct,i[9]=h*P+u*U+d*G+f*ft,i[13]=h*b+u*O+d*et+f*xt,i[2]=g*S+v*E+m*H+p*$,i[6]=g*C+v*I+m*X+p*ct,i[10]=g*P+v*U+m*G+p*ft,i[14]=g*b+v*O+m*et+p*xt,i[3]=x*S+y*E+_*H+w*$,i[7]=x*C+y*I+_*X+w*ct,i[11]=x*P+y*U+_*G+w*ft,i[15]=x*b+y*O+_*et+w*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],i=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+i*c*u-s*l*u-i*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+i*r*d-s*r*f+s*l*h-i*c*h)+m*(+e*l*u-e*a*f-i*r*u+n*r*f+i*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],i=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,_=h*v*l-g*u*l+g*a*f-r*v*f-h*a*p+r*u*p,w=g*u*c-h*v*c-g*a*d+r*v*d+h*a*m-r*u*m,S=e*x+n*y+s*_+i*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/S;return t[0]=x*C,t[1]=(v*d*i-u*m*i-v*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*i-v*c*i+v*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(u*c*i-a*d*i-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=y*C,t[5]=(h*m*i-g*d*i+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*c*i-r*m*i-g*s*l+e*m*l+r*s*p-e*c*p)*C,t[7]=(r*d*i-h*c*i+h*s*l-e*d*l-r*s*f+e*c*f)*C,t[8]=_*C,t[9]=(g*u*i-h*v*i-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(r*v*i-g*a*i+g*n*l-e*v*l-r*n*p+e*a*p)*C,t[11]=(h*a*i-r*u*i-h*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=w*C,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*m-e*a*m)*C,t[15]=(r*u*s-h*a*s+h*n*c-e*u*c-r*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,i=t.z;return e[0]*=n,e[4]*=s,e[8]*=i,e[1]*=n,e[5]*=s,e[9]*=i,e[2]*=n,e[6]*=s,e[10]*=i,e[3]*=n,e[7]*=s,e[11]*=i,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),i=1-n,r=t.x,a=t.y,c=t.z,l=i*r,h=i*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,i*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,i,r){return this.set(1,n,i,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,i=e._x,r=e._y,a=e._z,c=e._w,l=i+i,h=r+r,u=a+a,d=i*l,f=i*h,g=i*u,v=r*h,m=r*u,p=a*u,x=c*l,y=c*h,_=c*u,w=n.x,S=n.y,C=n.z;return s[0]=(1-(v+p))*w,s[1]=(f+_)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+y)*C,s[9]=(m-x)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let i=Ki.set(s[0],s[1],s[2]).length();const r=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(i=-i),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const l=1/i,h=1/r,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=i,n.y=r,n.z=a,this}makePerspective(t,e,n,s,i,r,a=Nn,c=!1){const l=this.elements,h=2*i/(e-t),u=2*i/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,v;if(c)g=i/(r-i),v=r*i/(r-i);else if(a===Nn)g=-(r+i)/(r-i),v=-2*r*i/(r-i);else if(a===Qo)g=-r/(r-i),v=-r*i/(r-i);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,i,r,a=Nn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,v;if(c)g=1/(r-i),v=r/(r-i);else if(a===Nn)g=-2/(r-i),v=-(r+i)/(r-i);else if(a===Qo)g=-1/(r-i),v=-i/(r-i);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new A,Sn=new vt,gg=new A(0,0,0),vg=new A(1,1,1),si=new A,qr=new A,hn=new A,eu=new vt,nu=new He;class Ve{constructor(t=0,e=0,n=0,s=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,i=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,i)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,i),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,i));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,i)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,i)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xg=0;const iu=new A,Zi=new He,Vn=new vt,Yr=new A,Vs=new A,_g=new A,yg=new He,su=new A(1,0,0),ru=new A(0,1,0),ou=new A(0,0,1),au={type:"added"},Mg={type:"removed"},Ji={type:"childadded",child:null},Ba={type:"childremoved",child:null};class Ae extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new A,e=new Ve,n=new He,s=new A(1,1,1);function i(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(i),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Wt}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Vs,Yr,this.up):Vn.lookAt(Yr,Vs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Zi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let i=0,r=s.length;i<r;i++)s[i].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function i(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=i(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];i(t.shapes,u)}else i(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(i(t.materials,this.material[c]));s.material=a}else s.material=i(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(i(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new A(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new A,Wn=new A,Ha=new A,Xn=new A,Qi=new A,ts=new A,cu=new A,Ga=new A,Va=new A,Wa=new A,Xa=new Zt,$a=new Zt,qa=new Zt;class Mn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const i=s.lengthSq();return i>0?s.multiplyScalar(1/Math.sqrt(i)):s.set(0,0,0)}static getBarycoord(t,e,n,s,i){En.subVectors(s,e),Wn.subVectors(n,e),Ha.subVectors(t,e);const r=En.dot(En),a=En.dot(Wn),c=En.dot(Ha),l=Wn.dot(Wn),h=Wn.dot(Ha),u=r*l-a*a;if(u===0)return i.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(r*h-a*c)*d;return i.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,i,r,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(i,Xn.x),c.addScaledVector(r,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,i,r){return Xa.setScalar(0),$a.setScalar(0),qa.setScalar(0),Xa.fromBufferAttribute(t,e),$a.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xa,i.x),r.addScaledVector($a,i.y),r.addScaledVector(qa,i.z),r}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Wn.subVectors(t,e),En.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),En.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,i){return Mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,i)}containsPoint(t){return Mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,i=this.c;let r,a;Qi.subVectors(s,n),ts.subVectors(i,n),Ga.subVectors(t,n);const c=Qi.dot(Ga),l=ts.dot(Ga);if(c<=0&&l<=0)return e.copy(n);Va.subVectors(t,s);const h=Qi.dot(Va),u=ts.dot(Va);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Qi,r);Wa.subVectors(t,i);const f=Qi.dot(Wa),g=ts.dot(Wa);if(g>=0&&f<=g)return e.copy(i);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ts,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return cu.subVectors(i,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(cu,a);const p=1/(m+v+d);return r=v*p,a=d*p,e.copy(n).addScaledVector(Qi,r).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Ya(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=og(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=Ya(r,i,t+1/3),this.g=Ya(r,i,t),this.b=Ya(r,i,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let i;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,e);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,e);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const i=s[1],r=i.length;if(r===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(i,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ie.workingToColorSpace(Ye.copy(this),t),Math.round(Qt(Ye.r*255,0,255))*65536+Math.round(Qt(Ye.g*255,0,255))*256+Math.round(Qt(Ye.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,i=Ye.b,r=Math.max(n,s,i),a=Math.min(n,s,i);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=h<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-i)/u+(s<i?6:0);break;case s:c=(i-n)/u+2;break;case i:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Te){ie.workingToColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(jr);const n=Pa(ri.h,jr.h,e),s=Pa(ri.s,jr.s,e),i=Pa(ri.l,jr.l,e);return this.setHSL(n,s,i),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,i=t.elements;return this.r=i[0]*e+i[3]*n+i[6]*s,this.g=i[1]*e+i[4]*n+i[7]*s,this.b=i[2]*e+i[5]*n+i[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Dt;Dt.NAMES=$f;let wg=0;class Gi extends Ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=mi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Mr,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mr&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(i){const r=[];for(const a in i){const c=i[a];delete c.metadata,r.push(c)}return r}if(e){const i=s(t.textures),r=s(t.images);i.length>0&&(n.textures=i),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let i=0;i!==s;++i)n[i]=e[i].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ue extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new A,Kr=new Ct;let bg=0;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,i=this.itemSize;s<i;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=i,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class qf extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Yf extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sg=0;const vn=new vt,ja=new Ae,es=new A,un=new yi,Ws=new yi,ze=new A;class ce extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Yf:qf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const i=new Wt().getNormalMatrix(t);n.applyNormalMatrix(i),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,i=t.length;s<i;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const i=t[s];e.setXYZ(s,i.x,i.y,i.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const i=e[n];un.setFromBufferAttribute(i),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const a=e[i];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(un.min,Ws.min),un.expandByPoint(ze),ze.addVectors(un.max,Ws.max),un.expandByPoint(ze)):(un.expandByPoint(Ws.min),un.expandByPoint(Ws.max))}un.getCenter(n);let s=0;for(let i=0,r=t.count;i<r;i++)ze.fromBufferAttribute(t,i),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let i=0,r=e.length;i<r;i++){const a=e[i],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),ze.add(es)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,i=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new A,c[P]=new A;const l=new A,h=new A,u=new A,d=new Ct,f=new Ct,g=new Ct,v=new A,m=new A;function p(P,b,E){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,E),d.fromBufferAttribute(i,P),f.fromBufferAttribute(i,b),g.fromBufferAttribute(i,E),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(v),a[b].add(v),a[E].add(v),c[P].add(m),c[b].add(m),c[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let P=0,b=x.length;P<b;++P){const E=x[P],I=E.start,U=E.count;for(let O=I,H=I+U;O<H;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new A,_=new A,w=new A,S=new A;function C(P){w.fromBufferAttribute(s,P),S.copy(w);const b=a[P];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),_.crossVectors(S,b);const I=_.dot(c[P])<0?-1:1;r.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,b=x.length;P<b;++P){const E=x[P],I=E.start,U=E.count;for(let O=I,H=I+U;O<H;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new A,i=new A,r=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),i.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,i),u.subVectors(s,i),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),i.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,i),u.subVectors(s,i),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const i=this.morphAttributes;for(const a in i){const c=[],l=i[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let i=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,i=!0)}i&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const i=t.morphAttributes;for(const l in i){const h=[],u=i[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lu=new vt,Ti=new pa,Zr=new Qn,hu=new A,Jr=new A,Qr=new A,to=new A,Ka=new A,eo=new A,uu=new A,no=new A;class ee extends Ae{constructor(t=new ce,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const a=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,i=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(i&&a){eo.set(0,0,0);for(let c=0,l=i.length;c<l;c++){const h=a[c],u=i[c];h!==0&&(Ka.fromBufferAttribute(u,t),r?eo.addScaledVector(Ka,h):eo.addScaledVector(Ka.sub(e),h))}e.add(eo)}return e}raycast(t,e){const n=this.geometry,s=this.material,i=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Ti.copy(t.ray).recast(t.near),!(Zr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Zr,hu)===null||Ti.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(lu.copy(i).invert(),Ti.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const i=this.geometry,r=this.material,a=i.index,c=i.attributes.position,l=i.attributes.uv,h=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,w=y;_<w;_+=3){const S=a.getX(_),C=a.getX(_+1),P=a.getX(_+2);s=io(this,p,t,n,l,h,u,S,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=io(this,r,t,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,w=y;_<w;_+=3){const S=_,C=_+1,P=_+2;s=io(this,p,t,n,l,h,u,S,C,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,_=m+2;s=io(this,r,t,n,l,h,u,x,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Eg(o,t,e,n,s,i,r,a){let c;if(t.side===nn?c=n.intersectTriangle(r,i,s,!0,a):c=n.intersectTriangle(s,i,r,t.side===xi,a),c===null)return null;no.copy(a),no.applyMatrix4(o.matrixWorld);const l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:o}}function io(o,t,e,n,s,i,r,a,c,l){o.getVertexPosition(a,Jr),o.getVertexPosition(c,Qr),o.getVertexPosition(l,to);const h=Eg(o,t,e,n,Jr,Qr,to,uu);if(h){const u=new A;Mn.getBarycoord(uu,Jr,Qr,to,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,a,c,l,u,new Ct)),i&&(h.uv1=Mn.getInterpolatedAttribute(i,a,c,l,u,new Ct)),r&&(h.normal=Mn.getInterpolatedAttribute(r,a,c,l,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new A,materialIndex:0};Mn.getNormal(Jr,Qr,to,d.normal),h.face=d,h.barycoord=u}return h}class Be extends ce{constructor(t=1,e=1,n=1,s=1,i=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:i,depthSegments:r};const a=this;s=Math.floor(s),i=Math.floor(i),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,i,0),g("z","y","x",1,-1,n,e,-t,r,i,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,i,4),g("x","y","z",-1,-1,t,e,-n,s,i,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(v,m,p,x,y,_,w,S,C,P,b){const E=_/C,I=w/P,U=_/2,O=w/2,H=S/2,X=C+1,G=P+1;let et=0,$=0;const ct=new A;for(let ft=0;ft<G;ft++){const xt=ft*I-O;for(let Yt=0;Yt<X;Yt++){const pe=Yt*E-U;ct[v]=pe*x,ct[m]=xt*y,ct[p]=H,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=S>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Yt/C),u.push(1-ft/P),et+=1}}for(let ft=0;ft<P;ft++)for(let xt=0;xt<C;xt++){const Yt=d+xt+X*ft,pe=d+xt+X*(ft+1),_e=d+(xt+1)+X*(ft+1),re=d+(xt+1)+X*ft;c.push(Yt,pe,re),c.push(pe,_e,re),$+=6}a.addGroup(f,$,b),f+=$,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(o){const t={};for(const e in o){t[e]={};for(const n in o[e]){const s=o[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qe(o){const t={};for(let e=0;e<o.length;e++){const n=Is(o[e]);for(const s in n)t[s]=n[s]}return t}function Tg(o){const t=[];for(let e=0;e<o.length;e++)t.push(o[e].clone());return t}function jf(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Ag={clone:Is,merge:Qe};var Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kf extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new A,du=new Ct,fu=new Ct;class dn extends Kf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,du,fu),e.subVectors(fu,du)}setViewOffset(t,e,n,s,i,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,i=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;i+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(i+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ns=-90,is=1;class Pg extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ns,is,t,e);s.layers=this.layers,this.add(s);const i=new dn(ns,is,t,e);i.layers=this.layers,this.add(i);const r=new dn(ns,is,t,e);r.layers=this.layers,this.add(r);const a=new dn(ns,is,t,e);a.layers=this.layers,this.add(a);const c=new dn(ns,is,t,e);c.layers=this.layers,this.add(c);const l=new dn(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,i,r,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[i,r,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,i),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zf extends We{constructor(t=[],e=As,n,s,i,r,a,c,l,h){super(t,e,n,s,i,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ig extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),i=new Ke({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:jn});i.uniforms.tEquirect.value=e;const r=new ee(s,i),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=tn),new Pg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const i=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(i)}}class fi extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lg={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,i=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(i=e.getPose(t.gripSpace,n),i!==null&&(c.matrix.fromArray(i.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,i.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(i.linearVelocity)):c.hasLinearVelocity=!1,i.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(i.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&i!==null&&(s=i),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=i!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class uh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new uh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dg extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ug{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,i=this.stride;s<i;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new A;class ta{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=i,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ta(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let i=0;i<this.itemSize;i++)e.push(this.data.array[s+i])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jf extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ss;const Xs=new A,rs=new A,os=new A,as=new Ct,$s=new Ct,Qf=new vt,so=new A,qs=new A,ro=new A,pu=new Ct,Ja=new Ct,mu=new Ct;class kg extends Ae{constructor(t=new Jf){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ug(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new ta(n,3,0,!1)),ss.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-os.z);const n=this.material.rotation;let s,i;n!==0&&(i=Math.cos(n),s=Math.sin(n));const r=this.center;oo(so.set(-.5,-.5,0),os,r,rs,s,i),oo(qs.set(.5,-.5,0),os,r,rs,s,i),oo(ro.set(.5,.5,0),os,r,rs,s,i),pu.set(0,0),Ja.set(1,0),mu.set(1,1);let a=t.ray.intersectTriangle(so,qs,ro,!1,Xs);if(a===null&&(oo(qs.set(-.5,.5,0),os,r,rs,s,i),Ja.set(0,1),a=t.ray.intersectTriangle(so,ro,qs,!1,Xs),a===null))return;const c=t.ray.origin.distanceTo(Xs);c<t.near||c>t.far||e.push({distance:c,point:Xs.clone(),uv:Mn.getInterpolation(Xs,so,qs,ro,pu,Ja,mu,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oo(o,t,e,n,s,i){as.subVectors(o,e).addScalar(.5).multiply(n),s!==void 0?($s.x=i*as.x-s*as.y,$s.y=s*as.x+i*as.y):$s.copy(as),o.copy(t),o.x+=$s.x,o.y+=$s.y,o.applyMatrix4(Qf)}class Pr extends We{constructor(t=null,e=1,n=1,s,i,r,a,c,l=sn,h=sn,u,d){super(null,r,a,c,l,h,s,i,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn extends ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cs=new vt,gu=new vt,ao=[],vu=new yi,Fg=new vt,Ys=new ee,js=new Qn;class De extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),vu.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(vu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),js.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,i=n.length+1,r=t*i+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let i=0;i<s;i++){this.getMatrixAt(i,cs),gu.multiplyMatrices(n,cs),Ys.matrixWorld=gu,Ys.raycast(t,ao);for(let r=0,a=ao.length;r<a;r++){const c=ao[r];c.instanceId=i,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pr(new Float32Array(s*this.count),s,this.count,Fs,Ln));const i=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;i[c]=a,i.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qa=new A,Ng=new A,zg=new Wt;class Li{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(Ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const i=-(t.start.dot(this.normal)+this.constant)/s;return i<0||i>1?null:e.copy(t.start).addScaledVector(n,i)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zg.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),i=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(i),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new Qn,Og=new Ct(.5,.5),co=new A;class ma{constructor(t=new Li,e=new Li,n=new Li,s=new Li,i=new Li,r=new Li){this.planes=[t,e,n,s,i,r]}set(t,e,n,s,i,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(i),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,i=t.elements,r=i[0],a=i[1],c=i[2],l=i[3],h=i[4],u=i[5],d=i[6],f=i[7],g=i[8],v=i[9],m=i[10],p=i[11],x=i[12],y=i[13],_=i[14],w=i[15];if(s[0].setComponents(l-r,f-h,p-g,w-x).normalize(),s[1].setComponents(l+r,f+h,p+g,w+x).normalize(),s[2].setComponents(l+a,f+u,p+v,w+y).normalize(),s[3].setComponents(l-a,f-u,p-v,w-y).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,w-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-_).normalize(),e===Nn)s[5].setComponents(l+c,f+d,p+m,w+_).normalize();else if(e===Qo)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);const e=Og.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let i=0;i<6;i++)if(e[i].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bg extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ea=new A,na=new A,xu=new vt,Ks=new pa,lo=new Qn,tc=new A,_u=new A;class Hg extends Ae{constructor(t=new ce,e=new Bg){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,i=e.count;s<i;s++)ea.fromBufferAttribute(e,s-1),na.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ea.distanceTo(na);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,i=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=i,t.ray.intersectsSphere(lo)===!1)return;xu.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(xu);const a=i/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),x=h.getX(v+1),y=ho(this,t,Ks,c,p,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=ho(this,t,Ks,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=ho(this,t,Ks,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=ho(this,t,Ks,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=s.length;i<r;i++){const a=s[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}}function ho(o,t,e,n,s,i,r){const a=o.geometry.attributes.position;if(ea.fromBufferAttribute(a,s),na.fromBufferAttribute(a,i),e.distanceSqToSegment(ea,na,tc,_u)>n)return;tc.applyMatrix4(o.matrixWorld);const l=t.ray.origin.distanceTo(tc);if(!(l<t.near||l>t.far))return{distance:l,point:_u.clone().applyMatrix4(o.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:o}}const yu=new A,Mu=new A;class Gg extends Hg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,i=e.count;s<i;s+=2)yu.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yu.distanceTo(Mu);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class an extends We{constructor(t,e,n,s,i,r,a,c,l){super(t,e,n,s,i,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dh extends We{constructor(t,e,n=_i,s,i,r,a=sn,c=sn,l,h=Sr,u=1){if(h!==Sr&&h!==Er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,i,r,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class tp extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ga extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const i=[],r=[],a=[],c=[],l=new A,h=new Ct;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)i.push(u,u+1,0);this.setIndex(i),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ga(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Hi extends ce{constructor(t=1,e=1,n=1,s=32,i=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),i=Math.floor(i);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function x(){const _=new A,w=new A;let S=0;const C=(e-t)/n;for(let P=0;P<=i;P++){const b=[],E=P/i,I=E*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,H=O*c+a,X=Math.sin(H),G=Math.cos(H);w.x=I*X,w.y=-E*n+m,w.z=I*G,u.push(w.x,w.y,w.z),_.set(X,C,G).normalize(),d.push(_.x,_.y,_.z),f.push(O,1-E),b.push(g++)}v.push(b)}for(let P=0;P<s;P++)for(let b=0;b<i;b++){const E=v[b][P],I=v[b+1][P],U=v[b+1][P+1],O=v[b][P+1];(t>0||b!==0)&&(h.push(E,I,O),S+=3),(e>0||b!==i-1)&&(h.push(I,U,O),S+=3)}l.addGroup(p,S,0),p+=S}function y(_){const w=g,S=new Ct,C=new A;let P=0;const b=_===!0?t:e,E=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const I=g;for(let U=0;U<=s;U++){const H=U/s*c+a,X=Math.cos(H),G=Math.sin(H);C.x=b*G,C.y=m*E,C.z=b*X,u.push(C.x,C.y,C.z),d.push(0,E,0),S.x=X*.5+.5,S.y=G*.5*E+.5,f.push(S.x,S.y),g++}for(let U=0;U<s;U++){const O=w+U,H=I+U;_===!0?h.push(H,H+1,O):h.push(H+1,H,O),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fh extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const i=[],r=[];a(s),l(n),h(),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(i.slice(),3)),this.setAttribute("uv",new Xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new A,_=new A,w=new A;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],_),f(e[S+2],w),c(y,_,w,x)}function c(x,y,_,w){const S=w+1,C=[];for(let P=0;P<=S;P++){C[P]=[];const b=x.clone().lerp(_,P/S),E=y.clone().lerp(_,P/S),I=S-P;for(let U=0;U<=I;U++)U===0&&P===S?C[P][U]=b:C[P][U]=b.clone().lerp(E,U/I)}for(let P=0;P<S;P++)for(let b=0;b<2*(S-P)-1;b++){const E=Math.floor(b/2);b%2===0?(d(C[P][E+1]),d(C[P+1][E]),d(C[P][E])):(d(C[P][E+1]),d(C[P+1][E+1]),d(C[P+1][E]))}}function l(x){const y=new A;for(let _=0;_<i.length;_+=3)y.x=i[_+0],y.y=i[_+1],y.z=i[_+2],y.normalize().multiplyScalar(x),i[_+0]=y.x,i[_+1]=y.y,i[_+2]=y.z}function h(){const x=new A;for(let y=0;y<i.length;y+=3){x.x=i[y+0],x.y=i[y+1],x.z=i[y+2];const _=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;r.push(_,1-w)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],_=r[x+2],w=r[x+4],S=Math.max(y,_,w),C=Math.min(y,_,w);S>.9&&C<.1&&(y<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),w<.2&&(r[x+4]+=1))}}function d(x){i.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const x=new A,y=new A,_=new A,w=new A,S=new Ct,C=new Ct,P=new Ct;for(let b=0,E=0;b<i.length;b+=9,E+=6){x.set(i[b+0],i[b+1],i[b+2]),y.set(i[b+3],i[b+4],i[b+5]),_.set(i[b+6],i[b+7],i[b+8]),S.set(r[E+0],r[E+1]),C.set(r[E+2],r[E+3]),P.set(r[E+4],r[E+5]),w.copy(x).add(y).add(_).divideScalar(3);const I=m(w);v(S,E+0,x,I),v(C,E+2,y,I),v(P,E+4,_,I)}}function v(x,y,_,w){w<0&&x.x===1&&(r[y]=x.x-1),_.x===0&&_.z===0&&(r[y]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fh(t.vertices,t.indices,t.radius,t.details)}}class Ir extends fh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,i,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ir(t.radius,t.detail)}}class en extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const i=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const x=p*d-r;for(let y=0;y<l;y++){const _=y*u-i;g.push(_,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const y=x+l*p,_=x+l*(p+1),w=x+1+l*(p+1),S=x+1+l*p;f.push(y,_,S),f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.widthSegments,t.heightSegments)}}class Lr extends ce{constructor(t=1,e=32,n=16,s=0,i=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:i,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const S=w/e;u.x=-t*Math.cos(s+S*i)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(s+S*i)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+_,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],w=h[p+1][x],S=h[p+1][x+1];(p!==0||r>0)&&f.push(y,_,S),(p!==n-1||c<Math.PI)&&f.push(_,w,S)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pe extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ph extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vg extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ec={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(this.files[o]=t)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class Wg{constructor(t,e,n){const s=this;let i=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,i===!1&&s.onStart!==void 0&&s.onStart(h,r,a),i=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(i=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Xg=new Wg;class mh{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,i){n.load(t,s,e,i)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}mh.DEFAULT_MATERIAL_NAME="__DEFAULT";const ls=new WeakMap;class $g extends mh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const i=this,r=ec.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)i.manager.itemStart(t),setTimeout(function(){e&&e(r),i.manager.itemEnd(t)},0);else{let u=ls.get(r);u===void 0&&(u=[],ls.set(r,u)),u.push({onLoad:e,onError:s})}return r}const a=Tr("img");function c(){h(),e&&e(this);const u=ls.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ls.delete(this),i.manager.itemEnd(t)}function l(u){h(),s&&s(u),ec.remove(`image:${t}`);const d=ls.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}ls.delete(this),i.manager.itemError(t),i.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ec.add(`image:${t}`,a),i.manager.itemStart(t),a.src=t,a}}class qg extends mh{constructor(t){super(t)}load(t,e,n,s){const i=new We,r=new $g(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){i.image=a,i.needsUpdate=!0,e!==void 0&&e(i)},n,s),i}}class va extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yg extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nc=new vt,wu=new A,bu=new A;class ep{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Su=new vt,Zs=new A,ic=new A;class jg extends ep{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,i=t.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zs),ic.copy(n.position),ic.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ic),n.updateMatrixWorld(),s.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su,n.coordinateSystem,n.reversedDepth)}}class Eu extends va{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gh extends Kf{constructor(t=-1,e=1,n=1,s=-1,i=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=i,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,i,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=i,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let i=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=l*this.view.offsetX,r=i+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(i,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kg extends ep{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zg extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Kg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jg extends va{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class xa extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Qg extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Tu=new vt;class np{constructor(t,e,n=0,s=1/0){this.ray=new pa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(t,e=!0,n=[]){return kl(t,this,n,e),n.sort(Au),n}intersectObjects(t,e=!0,n=[]){for(let s=0,i=t.length;s<i;s++)kl(t[s],this,n,e);return n.sort(Au),n}}function Au(o,t){return o.distance-t.distance}function kl(o,t,e,n){let s=!0;if(o.layers.test(t.layers)&&o.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const i=o.children;for(let r=0,a=i.length;r<a;r++)kl(i[r],t,e,!0)}}function Ru(o,t,e,n){const s=t1(n);switch(e){case Of:return o*t;case Fs:return o*t/s.components*s.byteLength;case rh:return o*t/s.components*s.byteLength;case Hf:return o*t*2/s.components*s.byteLength;case oh:return o*t*2/s.components*s.byteLength;case Bf:return o*t*3/s.components*s.byteLength;case fn:return o*t*4/s.components*s.byteLength;case ah:return o*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Wo:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(o,16)*Math.max(t,8)/4;case rl:case al:return Math.max(o,8)*Math.max(t,8)/2;case ll:case hl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case Rl:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Cl:case Pl:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Il:case Ll:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t1(o){switch(o){case On:case kf:return{byteLength:1,components:1};case wr:case Ff:case ks:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case _i:case nh:case Ln:return{byteLength:4,components:1};case Nf:case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ip(){let o=null,t=!1,e=null,n=null;function s(i,r){e(i,r),n=o.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=o.requestAnimationFrame(s),t=!0)},stop:function(){o.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(i){e=i},setContext:function(i){o=i}}}function e1(o){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=o.createBuffer();o.bindBuffer(c,d),o.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=o.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=o.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=o.HALF_FLOAT:f=o.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=o.SHORT;else if(l instanceof Uint32Array)f=o.UNSIGNED_INT;else if(l instanceof Int32Array)f=o.INT;else if(l instanceof Int8Array)f=o.BYTE;else if(l instanceof Uint8Array)f=o.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(o.bindBuffer(l,a),u.length===0)o.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];o.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function i(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(o.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:i,update:r}}var n1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,l1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h1=`#ifdef USE_BATCHING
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
#endif`,u1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m1=`#ifdef USE_IRIDESCENCE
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
#endif`,g1=`#ifdef USE_BUMPMAP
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E1=`#define PI 3.141592653589793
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
} // validated`,T1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",D1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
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
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q1=`uniform bool receiveShadow;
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
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,tv=`struct PhysicalMaterial {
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
}`,ev=`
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ov=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define MATCAP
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,bx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:n1,alphahash_pars_fragment:i1,alphamap_fragment:s1,alphamap_pars_fragment:r1,alphatest_fragment:o1,alphatest_pars_fragment:a1,aomap_fragment:c1,aomap_pars_fragment:l1,batching_pars_vertex:h1,batching_vertex:u1,begin_vertex:d1,beginnormal_vertex:f1,bsdfs:p1,iridescence_fragment:m1,bumpmap_pars_fragment:g1,clipping_planes_fragment:v1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:_1,clipping_planes_vertex:y1,color_fragment:M1,color_pars_fragment:w1,color_pars_vertex:b1,color_vertex:S1,common:E1,cube_uv_reflection_fragment:T1,defaultnormal_vertex:A1,displacementmap_pars_vertex:R1,displacementmap_vertex:C1,emissivemap_fragment:P1,emissivemap_pars_fragment:I1,colorspace_fragment:L1,colorspace_pars_fragment:D1,envmap_fragment:U1,envmap_common_pars_fragment:k1,envmap_pars_fragment:F1,envmap_pars_vertex:N1,envmap_physical_pars_fragment:Y1,envmap_vertex:z1,fog_vertex:O1,fog_pars_vertex:B1,fog_fragment:H1,fog_pars_fragment:G1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:W1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:$1,lights_pars_begin:q1,lights_toon_fragment:j1,lights_toon_pars_fragment:K1,lights_phong_fragment:Z1,lights_phong_pars_fragment:J1,lights_physical_fragment:Q1,lights_physical_pars_fragment:tv,lights_fragment_begin:ev,lights_fragment_maps:nv,lights_fragment_end:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:ov,logdepthbuf_vertex:av,map_fragment:cv,map_pars_fragment:lv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:fv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:vv,morphtarget_vertex:xv,normal_fragment_begin:_v,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:wv,normal_vertex:bv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Iv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Uv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:zv,shadowmap_vertex:Ov,shadowmask_pars_fragment:Bv,skinbase_vertex:Hv,skinning_pars_vertex:Gv,skinning_vertex:Vv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:$v,tonemapping_fragment:qv,tonemapping_pars_fragment:Yv,transmission_fragment:jv,transmission_pars_fragment:Kv,uv_pars_fragment:Zv,uv_pars_vertex:Jv,uv_vertex:Qv,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ox,depth_vert:ax,depth_frag:cx,distanceRGBA_vert:lx,distanceRGBA_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:vx,meshlambert_frag:xx,meshmatcap_vert:_x,meshmatcap_frag:yx,meshnormal_vert:Mx,meshnormal_frag:wx,meshphong_vert:bx,meshphong_frag:Sx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Ux},ht={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},kn={basic:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Qe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Qe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Qe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Qe([ht.points,ht.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Qe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Qe([ht.common,ht.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Qe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Qe([ht.sprite,ht.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Qe([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Qe([ht.lights,ht.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};kn.physical={uniforms:Qe([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const uo={r:0,b:0,g:0},Ri=new Ve,kx=new vt;function Fx(o,t,e,n,s,i,r){const a=new Dt(0);let c=i===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const w=g(y);w===null?p(a,c):w&&w.isColor&&(p(w,1),_=!0);const S=o.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(o.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function m(y,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===fa)?(h===void 0&&(h=new ee(new Be(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Is(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(_.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(Ri)),h.material.toneMapped=ie.getTransfer(w.colorSpace)!==ue,(u!==w||d!==w.version||f!==o.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=o.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ee(new en(2,2),new Ke({name:"BackgroundMaterial",uniforms:Is(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(w.colorSpace)!==ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==o.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=o.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(uo,jf(o)),n.buffers.color.setClear(uo.r,uo.g,uo.b,_,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:x}}function Nx(o,t){const e=o.getParameter(o.MAX_VERTEX_ATTRIBS),n={},s=d(null);let i=s,r=!1;function a(E,I,U,O,H){let X=!1;const G=u(O,U,I);i!==G&&(i=G,l(i.object)),X=f(E,O,U,H),X&&g(E,O,U,H),H!==null&&t.update(H,o.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(E,I,U,O),H!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return o.createVertexArray()}function l(E){return o.bindVertexArray(E)}function h(E){return o.deleteVertexArray(E)}function u(E,I,U){const O=U.wireframe===!0;let H=n[E.id];H===void 0&&(H={},n[E.id]=H);let X=H[I.id];X===void 0&&(X={},H[I.id]=X);let G=X[O];return G===void 0&&(G=d(c()),X[O]=G),G}function d(E){const I=[],U=[],O=[];for(let H=0;H<e;H++)I[H]=0,U[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:O,object:E,attributes:{},index:null}}function f(E,I,U,O){const H=i.attributes,X=I.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){const ft=H[$];let xt=X[$];if(xt===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(xt=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(xt=E.instanceColor)),ft===void 0||ft.attribute!==xt||xt&&ft.data!==xt.data)return!0;G++}return i.attributesNum!==G||i.index!==O}function g(E,I,U,O){const H={},X=I.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){let ft=X[$];ft===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ft=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ft=E.instanceColor));const xt={};xt.attribute=ft,ft&&ft.data&&(xt.data=ft.data),H[$]=xt,G++}i.attributes=H,i.attributesNum=G,i.index=O}function v(){const E=i.newAttributes;for(let I=0,U=E.length;I<U;I++)E[I]=0}function m(E){p(E,0)}function p(E,I){const U=i.newAttributes,O=i.enabledAttributes,H=i.attributeDivisors;U[E]=1,O[E]===0&&(o.enableVertexAttribArray(E),O[E]=1),H[E]!==I&&(o.vertexAttribDivisor(E,I),H[E]=I)}function x(){const E=i.newAttributes,I=i.enabledAttributes;for(let U=0,O=I.length;U<O;U++)I[U]!==E[U]&&(o.disableVertexAttribArray(U),I[U]=0)}function y(E,I,U,O,H,X,G){G===!0?o.vertexAttribIPointer(E,I,U,H,X):o.vertexAttribPointer(E,I,U,O,H,X)}function _(E,I,U,O){v();const H=O.attributes,X=U.getAttributes(),G=I.defaultAttributeValues;for(const et in X){const $=X[et];if($.location>=0){let ct=H[et];if(ct===void 0&&(et==="instanceMatrix"&&E.instanceMatrix&&(ct=E.instanceMatrix),et==="instanceColor"&&E.instanceColor&&(ct=E.instanceColor)),ct!==void 0){const ft=ct.normalized,xt=ct.itemSize,Yt=t.get(ct);if(Yt===void 0)continue;const pe=Yt.buffer,_e=Yt.type,re=Yt.bytesPerElement,Z=_e===o.INT||_e===o.UNSIGNED_INT||ct.gpuType===nh;if(ct.isInterleavedBufferAttribute){const tt=ct.data,_t=tt.stride,Ot=ct.offset;if(tt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<$.locationSize;Rt++)p($.location+Rt,tt.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Rt=0;Rt<$.locationSize;Rt++)m($.location+Rt);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let Rt=0;Rt<$.locationSize;Rt++)y($.location+Rt,xt/$.locationSize,_e,ft,_t*re,(Ot+xt/$.locationSize*Rt)*re,Z)}else{if(ct.isInstancedBufferAttribute){for(let tt=0;tt<$.locationSize;tt++)p($.location+tt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let tt=0;tt<$.locationSize;tt++)m($.location+tt);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let tt=0;tt<$.locationSize;tt++)y($.location+tt,xt/$.locationSize,_e,ft,xt*re,xt/$.locationSize*tt*re,Z)}}else if(G!==void 0){const ft=G[et];if(ft!==void 0)switch(ft.length){case 2:o.vertexAttrib2fv($.location,ft);break;case 3:o.vertexAttrib3fv($.location,ft);break;case 4:o.vertexAttrib4fv($.location,ft);break;default:o.vertexAttrib1fv($.location,ft)}}}}x()}function w(){P();for(const E in n){const I=n[E];for(const U in I){const O=I[U];for(const H in O)h(O[H].object),delete O[H];delete I[U]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;const I=n[E.id];for(const U in I){const O=I[U];for(const H in O)h(O[H].object),delete O[H];delete I[U]}delete n[E.id]}function C(E){for(const I in n){const U=n[I];if(U[E.id]===void 0)continue;const O=U[E.id];for(const H in O)h(O[H].object),delete O[H];delete U[E.id]}}function P(){b(),r=!0,i!==s&&(i=s,l(i.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function zx(o,t,e){let n;function s(l){n=l}function i(l,h){o.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(o.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=i,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ox(o,t,e,n){let s;function i(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=o.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==fn&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==On&&n.convert(C)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!P)}function c(C){if(C==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),g=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=o.getParameter(o.MAX_TEXTURE_SIZE),m=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),p=o.getParameter(o.MAX_VERTEX_ATTRIBS),x=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),y=o.getParameter(o.MAX_VARYING_VECTORS),_=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:i,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:S}}function Bx(o){const t=this;let e=null,n=0,s=!1,i=!1;const r=new Li,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){i=!0,h(null)},this.endShadows=function(){i=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=o.get(u);if(!s||g===null||g.length===0||i&&!m)i?h(null):l();else{const x=i?0:n,y=x*4;let _=p.clippingState||null;c.value=_,_=h(g,d,y,f);for(let w=0;w!==y;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)r.copy(u[y]).applyMatrix4(x,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Hx(o){let t=new WeakMap;function e(r,a){return a===nl?r.mapping=As:a===il&&(r.mapping=Rs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===nl||a===il)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Ig(c.height);return l.fromEquirectangularTexture(o,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function i(){t=new WeakMap}return{get:n,dispose:i}}const Ms=4,Cu=[.125,.215,.35,.446,.526,.582],Fi=20,sc=new gh,Pu=new Dt;let rc=null,oc=0,ac=0,cc=!1;const Di=(1+Math.sqrt(5))/2,hs=1/Di,Iu=[new A(-Di,hs,0),new A(Di,hs,0),new A(-hs,0,Di),new A(hs,0,Di),new A(0,Di,-hs),new A(0,Di,hs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Gx=new A;class Lu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,i={}){const{size:r=256,position:a=Gx}=i;rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=cc,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===As||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:ks,format:fn,colorSpace:Ps,depthBuffer:!1},s=Du(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(t,e,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(i)),this._blurMaterial=Wx(i,t,e)}return s}_compileMaterial(t){const e=new ee(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s,i){const c=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Pu),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new Ue({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new ee(new Be,v);let p=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,p=!0):(v.color.copy(Pu),p=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(i.x,i.y,i.z),c.lookAt(i.x+h[y],i.y,i.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(i.x,i.y,i.z),c.lookAt(i.x,i.y+h[y],i.z)):(c.up.set(0,l[y],0),c.position.set(i.x,i.y,i.z),c.lookAt(i.x,i.y,i.z+h[y]));const w=this._cubeSize;fo(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===As||t.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uu());const i=s?this._cubemapMaterial:this._equirectMaterial,r=new ee(this._lodPlanes[0],i),a=i.uniforms;a.envMap.value=t;const c=this._cubeSize;fo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,sc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let i=1;i<s;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Iu[(s-i-1)%Iu.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,s,i){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",i),this._halfBlur(r,t,n,n,s,"longitudinal",i)}_halfBlur(t,e,n,s,i,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ee(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(i)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),v=i/g,m=isFinite(i)?1+Math.floor(h*v):Fi;m>Fi&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const p=[];let x=0;for(let C=0;C<Fi;++C){const P=C/v,b=Math.exp(-P*P/2);p.push(b),C===0?x+=b:C<m&&(x+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const _=this._sizeLods[s],w=3*_*(s>y-Ms?s-y+Ms:0),S=4*(this._cubeSize-_);fo(e,w,S,3*_,2*_),c.setRenderTarget(e),c.render(u,sc)}}function Vx(o){const t=[],e=[],n=[];let s=o;const i=o-Ms+1+Cu.length;for(let r=0;r<i;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>o-Ms?c=Cu[r-o+Ms-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let S=0;S<f;S++){const C=S%3*2/3-1,P=S>2?0:-1,b=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];x.set(b,v*g*S),y.set(d,m*g*S);const E=[S,S,S,S,S,S];_.set(E,p*g*S)}const w=new ce;w.setAttribute("position",new ae(x,v)),w.setAttribute("uv",new ae(y,m)),w.setAttribute("faceIndex",new ae(_,p)),t.push(w),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Du(o,t,e){const n=new zn(o,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fo(o,t,e,n,s){o.viewport.set(t,e,n,s),o.scissor.set(t,e,n,s)}function Wx(o,t,e){const n=new Float32Array(Fi),s=new A(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vh(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Uu(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vh(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function ku(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function vh(){return`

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
	`}function Xx(o){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===nl||c===il,h=c===As||c===Rs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Lu(o)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Lu(o)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",i),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function i(a){const c=a.target;c.removeEventListener("dispose",i);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function $x(o){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=o.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qx(o,t,e,n){const s={},i=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];const f=i.get(d);f&&(t.remove(f),i.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],o.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const w=x[y+0],S=x[y+1],C=x[y+2];d.push(w,S,S,C,C,w)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const w=y+0,S=y+1,C=y+2;d.push(w,S,S,C,C,w)}}else return;const m=new(Wf(d)?Yf:qf)(d,1);m.version=v;const p=i.get(u);p&&t.remove(p),i.set(u,m)}function h(u){const d=i.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return i.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Yx(o,t,e){let n;function s(d){n=d}let i,r;function a(d){i=d.type,r=d.bytesPerElement}function c(d,f){o.drawElements(n,f,i,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(o.drawElementsInstanced(n,f,i,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,i,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,i,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jx(o){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(i,r,a){switch(e.calls++,r){case o.TRIANGLES:e.triangles+=a*(i/3);break;case o.LINES:e.lines+=a*(i/2);break;case o.LINE_STRIP:e.lines+=a*(i-1);break;case o.LINE_LOOP:e.lines+=a*i;break;case o.POINTS:e.points+=a*i;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kx(o,t,e){const n=new WeakMap,s=new Zt;function i(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const S=new Float32Array(_*w*4*u),C=new Xf(S,_,w,u);C.type=Ln,C.needsUpdate=!0;const P=y*4;for(let E=0;E<u;E++){const I=m[E],U=p[E],O=x[E],H=_*w*4*E;for(let X=0;X<I.count;X++){const G=X*P;f===!0&&(s.fromBufferAttribute(I,X),S[H+G+0]=s.x,S[H+G+1]=s.y,S[H+G+2]=s.z,S[H+G+3]=0),g===!0&&(s.fromBufferAttribute(U,X),S[H+G+4]=s.x,S[H+G+5]=s.y,S[H+G+6]=s.z,S[H+G+7]=0),v===!0&&(s.fromBufferAttribute(O,X),S[H+G+8]=s.x,S[H+G+9]=s.y,S[H+G+10]=s.z,S[H+G+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Ct(_,w)},n.set(a,d),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(o,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(o,"morphTargetBaseInfluence",g),c.getUniforms().setValue(o,"morphTargetInfluences",l)}c.getUniforms().setValue(o,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(o,"morphTargetsTextureSize",d.size)}return{update:i}}function Zx(o,t,e,n){let s=new WeakMap;function i(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,o.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,o.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:i,dispose:r}}const sp=new We,Fu=new dh(1,1),rp=new Xf,op=new pg,ap=new Zf,Nu=[],zu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),Hu=new Float32Array(4);function zs(o,t,e){const n=o[0];if(n<=0||n>0)return o;const s=t*e;let i=Nu[s];if(i===void 0&&(i=new Float32Array(s),Nu[s]=i),t!==0){n.toArray(i,0);for(let r=1,a=0;r!==t;++r)a+=e,o[r].toArray(i,a)}return i}function ke(o,t){if(o.length!==t.length)return!1;for(let e=0,n=o.length;e<n;e++)if(o[e]!==t[e])return!1;return!0}function Fe(o,t){for(let e=0,n=t.length;e<n;e++)o[e]=t[e]}function _a(o,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=o.allocateTextureUnit();return e}function Jx(o,t){const e=this.cache;e[0]!==t&&(o.uniform1f(this.addr,t),e[0]=t)}function Qx(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;o.uniform2fv(this.addr,t),Fe(e,t)}}function t_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;o.uniform3fv(this.addr,t),Fe(e,t)}}function e_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;o.uniform4fv(this.addr,t),Fe(e,t)}}function n_(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;o.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Hu.set(n),o.uniformMatrix2fv(this.addr,!1,Hu),Fe(e,n)}}function i_(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;o.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Bu.set(n),o.uniformMatrix3fv(this.addr,!1,Bu),Fe(e,n)}}function s_(o,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;o.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(ke(e,n))return;Ou.set(n),o.uniformMatrix4fv(this.addr,!1,Ou),Fe(e,n)}}function r_(o,t){const e=this.cache;e[0]!==t&&(o.uniform1i(this.addr,t),e[0]=t)}function o_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;o.uniform2iv(this.addr,t),Fe(e,t)}}function a_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;o.uniform3iv(this.addr,t),Fe(e,t)}}function c_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;o.uniform4iv(this.addr,t),Fe(e,t)}}function l_(o,t){const e=this.cache;e[0]!==t&&(o.uniform1ui(this.addr,t),e[0]=t)}function h_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;o.uniform2uiv(this.addr,t),Fe(e,t)}}function u_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;o.uniform3uiv(this.addr,t),Fe(e,t)}}function d_(o,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;o.uniform4uiv(this.addr,t),Fe(e,t)}}function f_(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s);let i;this.type===o.SAMPLER_2D_SHADOW?(Fu.compareFunction=Vf,i=Fu):i=sp,e.setTexture2D(t||i,s)}function p_(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||op,s)}function m_(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ap,s)}function g_(o,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(o.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rp,s)}function v_(o){switch(o){case 5126:return Jx;case 35664:return Qx;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(o,t){o.uniform1fv(this.addr,t)}function __(o,t){const e=zs(t,this.size,2);o.uniform2fv(this.addr,e)}function y_(o,t){const e=zs(t,this.size,3);o.uniform3fv(this.addr,e)}function M_(o,t){const e=zs(t,this.size,4);o.uniform4fv(this.addr,e)}function w_(o,t){const e=zs(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,e)}function b_(o,t){const e=zs(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,e)}function S_(o,t){const e=zs(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,e)}function E_(o,t){o.uniform1iv(this.addr,t)}function T_(o,t){o.uniform2iv(this.addr,t)}function A_(o,t){o.uniform3iv(this.addr,t)}function R_(o,t){o.uniform4iv(this.addr,t)}function C_(o,t){o.uniform1uiv(this.addr,t)}function P_(o,t){o.uniform2uiv(this.addr,t)}function I_(o,t){o.uniform3uiv(this.addr,t)}function L_(o,t){o.uniform4uiv(this.addr,t)}function D_(o,t,e){const n=this.cache,s=t.length,i=_a(e,s);ke(n,i)||(o.uniform1iv(this.addr,i),Fe(n,i));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||sp,i[r])}function U_(o,t,e){const n=this.cache,s=t.length,i=_a(e,s);ke(n,i)||(o.uniform1iv(this.addr,i),Fe(n,i));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||op,i[r])}function k_(o,t,e){const n=this.cache,s=t.length,i=_a(e,s);ke(n,i)||(o.uniform1iv(this.addr,i),Fe(n,i));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||ap,i[r])}function F_(o,t,e){const n=this.cache,s=t.length,i=_a(e,s);ke(n,i)||(o.uniform1iv(this.addr,i),Fe(n,i));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||rp,i[r])}function N_(o){switch(o){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return M_;case 35674:return w_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return F_}}class z_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}}class O_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}}class B_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let i=0,r=s.length;i!==r;++i){const a=s[i];a.setValue(t,e[a.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function Gu(o,t){o.seq.push(t),o.map[t.id]=t}function H_(o,t,e){const n=o.name,s=n.length;for(lc.lastIndex=0;;){const i=lc.exec(n),r=lc.lastIndex;let a=i[1];const c=i[2]==="]",l=i[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Gu(e,l===void 0?new z_(a,o,t):new O_(a,o,t));break}else{let u=e.map[a];u===void 0&&(u=new B_(a),Gu(e,u)),e=u}}}class Xo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const i=t.getActiveUniform(e,s),r=t.getUniformLocation(e,i.name);H_(i,r,this)}}setValue(t,e,n,s){const i=this.map[e];i!==void 0&&i.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let i=0,r=e.length;i!==r;++i){const a=e[i],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,i=t.length;s!==i;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Vu(o,t,e){const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n}const G_=37297;let V_=0;function W_(o,t){const e=o.split(`
`),n=[],s=Math.max(t-6,0),i=Math.min(t+6,e.length);for(let r=s;r<i;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Wu=new Wt;function X_(o){ie._getMatrix(Wu,ie.workingColorSpace,o);const t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(o)){case Jo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Xu(o,t,e){const n=o.getShaderParameter(t,o.COMPILE_STATUS),i=(o.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+W_(o.getShaderSource(t),a)}else return i}function $_(o,t){const e=X_(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function q_(o,t){let e;switch(t){case Vm:e="Linear";break;case Wm:e="Reinhard";break;case Xm:e="Cineon";break;case $m:e="ACESFilmic";break;case Ym:e="AgX";break;case jm:e="Neutral";break;case qm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+o+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const po=new A;function Y_(){ie.getLuminanceCoefficients(po);const o=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function K_(o){const t=[];for(const e in o){const n=o[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(o,t){const e={},n=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const i=o.getActiveAttrib(t,s),r=i.name;let a=1;i.type===o.FLOAT_MAT2&&(a=2),i.type===o.FLOAT_MAT3&&(a=3),i.type===o.FLOAT_MAT4&&(a=4),e[r]={type:i.type,location:o.getAttribLocation(t,r),locationSize:a}}return e}function hr(o){return o!==""}function $u(o,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(o){return o.replace(J_,ty)}const Q_=new Map;function ty(o,t){let e=Bt[t];if(e===void 0){const n=Q_.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}const ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(o){return o.replace(ey,ny)}function ny(o,t,e,n){let s="";for(let i=parseInt(t);i<parseInt(e);i++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+i+" ]").replace(/UNROLLED_LOOP_INDEX/g,i);return s}function ju(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iy(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Pf?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===If?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function sy(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case As:case Rs:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ry(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Rs:t="ENVMAP_MODE_REFRACTION";break}return t}function oy(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hm:t="ENVMAP_BLENDING_MIX";break;case Gm:t="ENVMAP_BLENDING_ADD";break}return t}function ay(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cy(o,t,e,n){const s=o.getContext(),i=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=iy(e),l=sy(e),h=ry(e),u=oy(e),d=ay(e),f=j_(e),g=K_(i),v=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hr).join(`
`),p.length>0&&(p+=`
`)):(m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),p=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Bt.tonemapping_pars_fragment:"",e.toneMapping!==gi?q_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),r=Fl(r),r=$u(r,e),r=qu(r,e),a=Fl(a),a=$u(a,e),a=qu(a,e),r=Yu(r),a=Yu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+r,_=x+p+a,w=Vu(s,s.VERTEX_SHADER,y),S=Vu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,w),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(I){if(o.debug.checkShaderErrors){const U=s.getProgramInfoLog(v)||"",O=s.getShaderInfoLog(w)||"",H=s.getShaderInfoLog(S)||"",X=U.trim(),G=O.trim(),et=H.trim();let $=!0,ct=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(s,v,w,S);else{const ft=Xu(s,w,"vertex"),xt=Xu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+ft+`
`+xt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||et==="")&&(ct=!1);ct&&(I.diagnostics={runnable:$,programLog:X,vertexShader:{log:G,prefix:m},fragmentShader:{log:et,prefix:p}})}s.deleteShader(w),s.deleteShader(S),P=new Xo(s,v),b=Z_(s,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,G_)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}let ly=0;class hy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),i=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uy(t),e.set(t,n)),n}}class uy{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}}function dy(o,t,e,n,s,i,r){const a=new hh,c=new hy,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,E,I,U,O){const H=U.fog,X=O.geometry,G=b.isMeshStandardMaterial?U.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),$=et&&et.mapping===fa?et.image.height:null,ct=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,xt=ft!==void 0?ft.length:0;let Yt=0;X.morphAttributes.position!==void 0&&(Yt=1),X.morphAttributes.normal!==void 0&&(Yt=2),X.morphAttributes.color!==void 0&&(Yt=3);let pe,_e,re,Z;if(ct){const oe=kn[ct];pe=oe.vertexShader,_e=oe.fragmentShader}else pe=b.vertexShader,_e=b.fragmentShader,c.update(b),re=c.getVertexShaderID(b),Z=c.getFragmentShaderID(b);const tt=o.getRenderTarget(),_t=o.state.buffers.depth.getReversed(),Ot=O.isInstancedMesh===!0,Rt=O.isBatchedMesh===!0,te=!!b.map,$e=!!b.matcap,D=!!et,ye=!!b.aoMap,Vt=!!b.lightMap,Ft=!!b.bumpMap,wt=!!b.normalMap,Me=!!b.displacementMap,bt=!!b.emissiveMap,qt=!!b.metalnessMap,Ne=!!b.roughnessMap,Ie=b.anisotropy>0,L=b.clearcoat>0,T=b.dispersion>0,B=b.iridescence>0,j=b.sheen>0,Q=b.transmission>0,Y=Ie&&!!b.anisotropyMap,At=L&&!!b.clearcoatMap,ot=L&&!!b.clearcoatNormalMap,St=L&&!!b.clearcoatRoughnessMap,Et=B&&!!b.iridescenceMap,st=B&&!!b.iridescenceThicknessMap,pt=j&&!!b.sheenColorMap,kt=j&&!!b.sheenRoughnessMap,Tt=!!b.specularMap,ut=!!b.specularColorMap,$t=!!b.specularIntensityMap,F=Q&&!!b.transmissionMap,rt=Q&&!!b.thicknessMap,lt=!!b.gradientMap,gt=!!b.alphaMap,nt=b.alphaTest>0,J=!!b.alphaHash,Mt=!!b.extensions;let Ht=gi;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ht=o.toneMapping);const me={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:pe,fragmentShader:_e,defines:b.defines,customVertexShaderID:re,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&O._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&O.instanceColor!==null,instancingMorph:Ot&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?o.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:$e,envMap:D,envMapMode:D&&et.mapping,envMapCubeUVHeight:$,aoMap:ye,lightMap:Vt,bumpMap:Ft,normalMap:wt,displacementMap:d&&Me,emissiveMap:bt,normalMapObjectSpace:wt&&b.normalMapType===Jm,normalMapTangentSpace:wt&&b.normalMapType===Gf,metalnessMap:qt,roughnessMap:Ne,anisotropy:Ie,anisotropyMap:Y,clearcoat:L,clearcoatMap:At,clearcoatNormalMap:ot,clearcoatRoughnessMap:St,dispersion:T,iridescence:B,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:j,sheenColorMap:pt,sheenRoughnessMap:kt,specularMap:Tt,specularColorMap:ut,specularIntensityMap:$t,transmission:Q,transmissionMap:F,thicknessMap:rt,gradientMap:lt,opaque:b.transparent===!1&&b.blending===mi&&b.alphaToCoverage===!1,alphaMap:gt,alphaTest:nt,alphaHash:J,combine:b.combine,mapUv:te&&v(b.map.channel),aoMapUv:ye&&v(b.aoMap.channel),lightMapUv:Vt&&v(b.lightMap.channel),bumpMapUv:Ft&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:Me&&v(b.displacementMap.channel),emissiveMapUv:bt&&v(b.emissiveMap.channel),metalnessMapUv:qt&&v(b.metalnessMap.channel),roughnessMapUv:Ne&&v(b.roughnessMap.channel),anisotropyMapUv:Y&&v(b.anisotropyMap.channel),clearcoatMapUv:At&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ot&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(b.sheenRoughnessMap.channel),specularMapUv:Tt&&v(b.specularMap.channel),specularColorMapUv:ut&&v(b.specularColorMap.channel),specularIntensityMapUv:$t&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:rt&&v(b.thicknessMap.channel),alphaMapUv:gt&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(wt||Ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(te||gt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Yt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ht,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===nn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Mt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&b.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(E,b),y(E,b),E.push(o.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function y(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const E=g[b.type];let I;if(E){const U=kn[E];I=Ag.clone(U.uniforms)}else I=b.uniforms;return I}function w(b,E){let I;for(let U=0,O=h.length;U<O;U++){const H=h[U];if(H.cacheKey===E){I=H,++I.usedTimes;break}}return I===void 0&&(I=new cy(o,E,b,i),h.push(I)),I}function S(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:P}}function fy(){let o=new WeakMap;function t(r){return o.has(r)}function e(r){let a=o.get(r);return a===void 0&&(a={},o.set(r,a)),a}function n(r){o.delete(r)}function s(r,a,c){o.get(r)[a]=c}function i(){o=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:i}}function py(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Ku(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Zu(){const o=[];let t=0;const e=[],n=[],s=[];function i(){t=0,e.length=0,n.length=0,s.length=0}function r(u,d,f,g,v,m){let p=o[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},o[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||py),n.length>1&&n.sort(d||Ku),s.length>1&&s.sort(d||Ku)}function h(){for(let u=t,d=o.length;u<d;u++){const f=o[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:i,push:a,unshift:c,finish:h,sort:l}}function my(){let o=new WeakMap;function t(n,s){const i=o.get(n);let r;return i===void 0?(r=new Zu,o.set(n,[r])):s>=i.length?(r=new Zu,i.push(r)):r=i[s],r}function e(){o=new WeakMap}return{get:t,dispose:e}}function gy(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Dt};break;case"SpotLight":e={position:new A,direction:new A,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new A,halfWidth:new A,halfHeight:new A};break}return o[t.id]=e,e}}}function vy(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=e,e}}}let xy=0;function _y(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function yy(o){const t=new gy,e=vy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new A);const s=new A,i=new vt,r=new vt;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,w=0,S=0,C=0;l.sort(_y);for(let b=0,E=l.length;b<E;b++){const I=l[b],U=I.color,O=I.intensity,H=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],O);C++}else if(I.isDirectionalLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const et=I.shadow,$=e.get(I);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=G,f++}else if(I.isSpotLight){const G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(U).multiplyScalar(O),G.distance=H,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;const et=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,et.updateMatrices(I),I.castShadow&&S++),n.spotLightMatrix[v]=et.matrix,I.castShadow){const $=e.get(I);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=X,_++}v++}else if(I.isRectAreaLight){const G=t.get(I);G.color.copy(U).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const et=I.shadow,$=e.get(I);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=G,g++}else if(I.isHemisphereLight){const G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}m>0&&(o.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==x||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=x,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=C,n.version=xy++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),r.identity(),i.copy(y.matrixWorld),i.premultiply(m),r.extractRotation(i),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ju(o){const t=new yy(o),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function i(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:i,pushShadow:r}}function My(o){let t=new WeakMap;function e(s,i=0){const r=t.get(s);let a;return r===void 0?(a=new Ju(o),t.set(s,[a])):i>=r.length?(a=new Ju(o),r.push(a)):a=r[i],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function Sy(o,t,e){let n=new ma;const s=new Ct,i=new Ct,r=new Zt,a=new ph({depthPacking:ch}),c=new Vg,l={},h=e.maxTextureSize,u={[xi]:nn,[nn]:xi,[Oe]:Oe},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:wy,fragmentShader:by}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ce;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let p=this.type;this.render=function(S,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const b=o.getRenderTarget(),E=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),U=o.state;U.setBlending(jn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==qn&&this.type===qn,H=p===qn&&this.type!==qn;for(let X=0,G=S.length;X<G;X++){const et=S[X],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const ct=$.getFrameExtents();if(s.multiply(ct),i.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(i.x=Math.floor(h/ct.x),s.x=i.x*ct.x,$.mapSize.x=i.x),s.y>h&&(i.y=Math.floor(h/ct.y),s.y=i.y*ct.y,$.mapSize.y=i.y)),$.map===null||O===!0||H===!0){const xt=this.type!==qn?{minFilter:sn,magFilter:sn}:{};$.map!==null&&$.map.dispose(),$.map=new zn(s.x,s.y,xt),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}o.setRenderTarget($.map),o.clear();const ft=$.getViewportCount();for(let xt=0;xt<ft;xt++){const Yt=$.getViewport(xt);r.set(i.x*Yt.x,i.y*Yt.y,i.x*Yt.z,i.y*Yt.w),U.viewport(r),$.updateMatrices(et,xt),n=$.getFrustum(),_(C,P,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===qn&&x($,P),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,o.setRenderTarget(b,E,I)};function x(S,C){const P=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,o.setRenderTarget(S.mapPass),o.clear(),o.renderBufferDirect(C,null,P,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,o.setRenderTarget(S.map),o.clear(),o.renderBufferDirect(C,null,P,f,v,null)}function y(S,C,P,b){let E=null;const I=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)E=I;else if(E=P.isPointLight===!0?c:a,o.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=E.uuid,O=C.uuid;let H=l[U];H===void 0&&(H={},l[U]=H);let X=H[O];X===void 0&&(X=E.clone(),H[O]=X,C.addEventListener("dispose",w)),E=X}if(E.visible=C.visible,E.wireframe=C.wireframe,b===qn?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:u[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=o.properties.get(E);U.light=P}return E}function _(S,C,P,b,E){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===qn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const O=t.update(S),H=S.material;if(Array.isArray(H)){const X=O.groups;for(let G=0,et=X.length;G<et;G++){const $=X[G],ct=H[$.materialIndex];if(ct&&ct.visible){const ft=y(S,ct,b,E);S.onBeforeShadow(o,S,C,P,O,ft,$),o.renderBufferDirect(P,null,O,ft,S,$),S.onAfterShadow(o,S,C,P,O,ft,$)}}}else if(H.visible){const X=y(S,H,b,E);S.onBeforeShadow(o,S,C,P,O,X,null),o.renderBufferDirect(P,null,O,X,S,null),S.onAfterShadow(o,S,C,P,O,X,null)}}const U=S.children;for(let O=0,H=U.length;O<H;O++)_(U[O],C,P,b,E)}function w(S){S.target.removeEventListener("dispose",w);for(const P in l){const b=l[P],E=S.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Ey={[jc]:Kc,[Zc]:tl,[Jc]:el,[Ts]:Qc,[Kc]:jc,[tl]:Zc,[el]:Jc,[Qc]:Ts};function Ty(o,t){function e(){let F=!1;const rt=new Zt;let lt=null;const gt=new Zt(0,0,0,0);return{setMask:function(nt){lt!==nt&&!F&&(o.colorMask(nt,nt,nt,nt),lt=nt)},setLocked:function(nt){F=nt},setClear:function(nt,J,Mt,Ht,me){me===!0&&(nt*=Ht,J*=Ht,Mt*=Ht),rt.set(nt,J,Mt,Ht),gt.equals(rt)===!1&&(o.clearColor(nt,J,Mt,Ht),gt.copy(rt))},reset:function(){F=!1,lt=null,gt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,lt=null,gt=null,nt=null;return{setReversed:function(J){if(rt!==J){const Mt=t.get("EXT_clip_control");J?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),rt=J;const Ht=nt;nt=null,this.setClear(Ht)}},getReversed:function(){return rt},setTest:function(J){J?tt(o.DEPTH_TEST):_t(o.DEPTH_TEST)},setMask:function(J){lt!==J&&!F&&(o.depthMask(J),lt=J)},setFunc:function(J){if(rt&&(J=Ey[J]),gt!==J){switch(J){case jc:o.depthFunc(o.NEVER);break;case Kc:o.depthFunc(o.ALWAYS);break;case Zc:o.depthFunc(o.LESS);break;case Ts:o.depthFunc(o.LEQUAL);break;case Jc:o.depthFunc(o.EQUAL);break;case Qc:o.depthFunc(o.GEQUAL);break;case tl:o.depthFunc(o.GREATER);break;case el:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}gt=J}},setLocked:function(J){F=J},setClear:function(J){nt!==J&&(rt&&(J=1-J),o.clearDepth(J),nt=J)},reset:function(){F=!1,lt=null,gt=null,nt=null,rt=!1}}}function s(){let F=!1,rt=null,lt=null,gt=null,nt=null,J=null,Mt=null,Ht=null,me=null;return{setTest:function(oe){F||(oe?tt(o.STENCIL_TEST):_t(o.STENCIL_TEST))},setMask:function(oe){rt!==oe&&!F&&(o.stencilMask(oe),rt=oe)},setFunc:function(oe,Bn,Un){(lt!==oe||gt!==Bn||nt!==Un)&&(o.stencilFunc(oe,Bn,Un),lt=oe,gt=Bn,nt=Un)},setOp:function(oe,Bn,Un){(J!==oe||Mt!==Bn||Ht!==Un)&&(o.stencilOp(oe,Bn,Un),J=oe,Mt=Bn,Ht=Un)},setLocked:function(oe){F=oe},setClear:function(oe){me!==oe&&(o.clearStencil(oe),me=oe)},reset:function(){F=!1,rt=null,lt=null,gt=null,nt=null,J=null,Mt=null,Ht=null,me=null}}}const i=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,w=null,S=null,C=new Dt(0,0,0),P=0,b=!1,E=null,I=null,U=null,O=null,H=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,et=0;const $=o.getParameter(o.VERSION);$.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec($)[1]),G=et>=1):$.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=et>=2);let ct=null,ft={};const xt=o.getParameter(o.SCISSOR_BOX),Yt=o.getParameter(o.VIEWPORT),pe=new Zt().fromArray(xt),_e=new Zt().fromArray(Yt);function re(F,rt,lt,gt){const nt=new Uint8Array(4),J=o.createTexture();o.bindTexture(F,J),o.texParameteri(F,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(F,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Mt=0;Mt<lt;Mt++)F===o.TEXTURE_3D||F===o.TEXTURE_2D_ARRAY?o.texImage3D(rt,0,o.RGBA,1,1,gt,0,o.RGBA,o.UNSIGNED_BYTE,nt):o.texImage2D(rt+Mt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,nt);return J}const Z={};Z[o.TEXTURE_2D]=re(o.TEXTURE_2D,o.TEXTURE_2D,1),Z[o.TEXTURE_CUBE_MAP]=re(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[o.TEXTURE_2D_ARRAY]=re(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Z[o.TEXTURE_3D]=re(o.TEXTURE_3D,o.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(o.DEPTH_TEST),r.setFunc(Ts),Ft(!1),wt(Xh),tt(o.CULL_FACE),ye(jn);function tt(F){h[F]!==!0&&(o.enable(F),h[F]=!0)}function _t(F){h[F]!==!1&&(o.disable(F),h[F]=!1)}function Ot(F,rt){return u[F]!==rt?(o.bindFramebuffer(F,rt),u[F]=rt,F===o.DRAW_FRAMEBUFFER&&(u[o.FRAMEBUFFER]=rt),F===o.FRAMEBUFFER&&(u[o.DRAW_FRAMEBUFFER]=rt),!0):!1}function Rt(F,rt){let lt=f,gt=!1;if(F){lt=d.get(rt),lt===void 0&&(lt=[],d.set(rt,lt));const nt=F.textures;if(lt.length!==nt.length||lt[0]!==o.COLOR_ATTACHMENT0){for(let J=0,Mt=nt.length;J<Mt;J++)lt[J]=o.COLOR_ATTACHMENT0+J;lt.length=nt.length,gt=!0}}else lt[0]!==o.BACK&&(lt[0]=o.BACK,gt=!0);gt&&o.drawBuffers(lt)}function te(F){return g!==F?(o.useProgram(F),g=F,!0):!1}const $e={[ki]:o.FUNC_ADD,[Em]:o.FUNC_SUBTRACT,[Tm]:o.FUNC_REVERSE_SUBTRACT};$e[Am]=o.MIN,$e[Rm]=o.MAX;const D={[Df]:o.ZERO,[Cm]:o.ONE,[Pm]:o.SRC_COLOR,[Zo]:o.SRC_ALPHA,[Fm]:o.SRC_ALPHA_SATURATE,[Um]:o.DST_COLOR,[Lm]:o.DST_ALPHA,[Im]:o.ONE_MINUS_SRC_COLOR,[Mr]:o.ONE_MINUS_SRC_ALPHA,[km]:o.ONE_MINUS_DST_COLOR,[Dm]:o.ONE_MINUS_DST_ALPHA,[Nm]:o.CONSTANT_COLOR,[zm]:o.ONE_MINUS_CONSTANT_COLOR,[Om]:o.CONSTANT_ALPHA,[Bm]:o.ONE_MINUS_CONSTANT_ALPHA};function ye(F,rt,lt,gt,nt,J,Mt,Ht,me,oe){if(F===jn){v===!0&&(_t(o.BLEND),v=!1);return}if(v===!1&&(tt(o.BLEND),v=!0),F!==Lf){if(F!==m||oe!==b){if((p!==ki||_!==ki)&&(o.blendEquation(o.FUNC_ADD),p=ki,_=ki),oe)switch(F){case mi:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Es:o.blendFunc(o.ONE,o.ONE);break;case $h:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case qh:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case mi:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Es:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case $h:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,y=null,w=null,S=null,C.set(0,0,0),P=0,m=F,b=oe}return}nt=nt||rt,J=J||lt,Mt=Mt||gt,(rt!==p||nt!==_)&&(o.blendEquationSeparate($e[rt],$e[nt]),p=rt,_=nt),(lt!==x||gt!==y||J!==w||Mt!==S)&&(o.blendFuncSeparate(D[lt],D[gt],D[J],D[Mt]),x=lt,y=gt,w=J,S=Mt),(Ht.equals(C)===!1||me!==P)&&(o.blendColor(Ht.r,Ht.g,Ht.b,me),C.copy(Ht),P=me),m=F,b=!1}function Vt(F,rt){F.side===Oe?_t(o.CULL_FACE):tt(o.CULL_FACE);let lt=F.side===nn;rt&&(lt=!lt),Ft(lt),F.blending===mi&&F.transparent===!1?ye(jn):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),i.setMask(F.colorWrite);const gt=F.stencilWrite;a.setTest(gt),gt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(o.SAMPLE_ALPHA_TO_COVERAGE):_t(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){E!==F&&(F?o.frontFace(o.CW):o.frontFace(o.CCW),E=F)}function wt(F){F!==bm?(tt(o.CULL_FACE),F!==I&&(F===Xh?o.cullFace(o.BACK):F===Sm?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):_t(o.CULL_FACE),I=F}function Me(F){F!==U&&(G&&o.lineWidth(F),U=F)}function bt(F,rt,lt){F?(tt(o.POLYGON_OFFSET_FILL),(O!==rt||H!==lt)&&(o.polygonOffset(rt,lt),O=rt,H=lt)):_t(o.POLYGON_OFFSET_FILL)}function qt(F){F?tt(o.SCISSOR_TEST):_t(o.SCISSOR_TEST)}function Ne(F){F===void 0&&(F=o.TEXTURE0+X-1),ct!==F&&(o.activeTexture(F),ct=F)}function Ie(F,rt,lt){lt===void 0&&(ct===null?lt=o.TEXTURE0+X-1:lt=ct);let gt=ft[lt];gt===void 0&&(gt={type:void 0,texture:void 0},ft[lt]=gt),(gt.type!==F||gt.texture!==rt)&&(ct!==lt&&(o.activeTexture(lt),ct=lt),o.bindTexture(F,rt||Z[F]),gt.type=F,gt.texture=rt)}function L(){const F=ft[ct];F!==void 0&&F.type!==void 0&&(o.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{o.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{o.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{o.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{o.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{o.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{o.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{o.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{o.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{o.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(F){pe.equals(F)===!1&&(o.scissor(F.x,F.y,F.z,F.w),pe.copy(F))}function kt(F){_e.equals(F)===!1&&(o.viewport(F.x,F.y,F.z,F.w),_e.copy(F))}function Tt(F,rt){let lt=l.get(rt);lt===void 0&&(lt=new WeakMap,l.set(rt,lt));let gt=lt.get(F);gt===void 0&&(gt=o.getUniformBlockIndex(rt,F.name),lt.set(F,gt))}function ut(F,rt){const gt=l.get(rt).get(F);c.get(rt)!==gt&&(o.uniformBlockBinding(rt,gt,F.__bindingPointIndex),c.set(rt,gt))}function $t(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),r.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),h={},ct=null,ft={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,w=null,S=null,C=new Dt(0,0,0),P=0,b=!1,E=null,I=null,U=null,O=null,H=null,pe.set(0,0,o.canvas.width,o.canvas.height),_e.set(0,0,o.canvas.width,o.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:tt,disable:_t,bindFramebuffer:Ot,drawBuffers:Rt,useProgram:te,setBlending:ye,setMaterial:Vt,setFlipSided:Ft,setCullFace:wt,setLineWidth:Me,setPolygonOffset:bt,setScissorTest:qt,activeTexture:Ne,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:B,texImage2D:Et,texImage3D:st,updateUBOMapping:Tt,uniformBlockBinding:ut,texStorage2D:ot,texStorage3D:St,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:At,scissor:pt,viewport:kt,reset:$t}}function Ay(o,t,e,n,s,i,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):Tr("canvas")}function v(L,T,B){let j=1;const Q=Ie(L);if((Q.width>B||Q.height>B)&&(j=B/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Y=Math.floor(j*Q.width),At=Math.floor(j*Q.height);u===void 0&&(u=g(Y,At));const ot=T?g(Y,At):u;return ot.width=Y,ot.height=At,ot.getContext("2d").drawImage(L,0,0,Y,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+At+")."),ot}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){o.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function y(L,T,B,j,Q=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=T;if(T===o.RED&&(B===o.FLOAT&&(Y=o.R32F),B===o.HALF_FLOAT&&(Y=o.R16F),B===o.UNSIGNED_BYTE&&(Y=o.R8)),T===o.RED_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.R8UI),B===o.UNSIGNED_SHORT&&(Y=o.R16UI),B===o.UNSIGNED_INT&&(Y=o.R32UI),B===o.BYTE&&(Y=o.R8I),B===o.SHORT&&(Y=o.R16I),B===o.INT&&(Y=o.R32I)),T===o.RG&&(B===o.FLOAT&&(Y=o.RG32F),B===o.HALF_FLOAT&&(Y=o.RG16F),B===o.UNSIGNED_BYTE&&(Y=o.RG8)),T===o.RG_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RG8UI),B===o.UNSIGNED_SHORT&&(Y=o.RG16UI),B===o.UNSIGNED_INT&&(Y=o.RG32UI),B===o.BYTE&&(Y=o.RG8I),B===o.SHORT&&(Y=o.RG16I),B===o.INT&&(Y=o.RG32I)),T===o.RGB_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RGB8UI),B===o.UNSIGNED_SHORT&&(Y=o.RGB16UI),B===o.UNSIGNED_INT&&(Y=o.RGB32UI),B===o.BYTE&&(Y=o.RGB8I),B===o.SHORT&&(Y=o.RGB16I),B===o.INT&&(Y=o.RGB32I)),T===o.RGBA_INTEGER&&(B===o.UNSIGNED_BYTE&&(Y=o.RGBA8UI),B===o.UNSIGNED_SHORT&&(Y=o.RGBA16UI),B===o.UNSIGNED_INT&&(Y=o.RGBA32UI),B===o.BYTE&&(Y=o.RGBA8I),B===o.SHORT&&(Y=o.RGBA16I),B===o.INT&&(Y=o.RGBA32I)),T===o.RGB&&(B===o.UNSIGNED_INT_5_9_9_9_REV&&(Y=o.RGB9_E5),B===o.UNSIGNED_INT_10F_11F_11F_REV&&(Y=o.R11F_G11F_B10F)),T===o.RGBA){const At=Q?Jo:ie.getTransfer(j);B===o.FLOAT&&(Y=o.RGBA32F),B===o.HALF_FLOAT&&(Y=o.RGBA16F),B===o.UNSIGNED_BYTE&&(Y=At===ue?o.SRGB8_ALPHA8:o.RGBA8),B===o.UNSIGNED_SHORT_4_4_4_4&&(Y=o.RGBA4),B===o.UNSIGNED_SHORT_5_5_5_1&&(Y=o.RGB5_A1)}return(Y===o.R16F||Y===o.R32F||Y===o.RG16F||Y===o.RG32F||Y===o.RGBA16F||Y===o.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(L,T){let B;return L?T===null||T===_i||T===br?B=o.DEPTH24_STENCIL8:T===Ln?B=o.DEPTH32F_STENCIL8:T===wr&&(B=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_i||T===br?B=o.DEPTH_COMPONENT24:T===Ln?B=o.DEPTH_COMPONENT32F:T===wr&&(B=o.DEPTH_COMPONENT16),B}function w(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){const T=L.target;T.removeEventListener("dispose",S),P(T),T.isVideoTexture&&h.delete(T)}function C(L){const T=L.target;T.removeEventListener("dispose",C),E(T)}function P(L){const T=n.get(L);if(T.__webglInit===void 0)return;const B=L.source,j=d.get(B);if(j){const Q=j[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(L),Object.keys(j).length===0&&d.delete(B)}n.remove(L)}function b(L){const T=n.get(L);o.deleteTexture(T.__webglTexture);const B=L.source,j=d.get(B);delete j[T.__cacheKey],r.memory.textures--}function E(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let Q=0;Q<T.__webglFramebuffer[j].length;Q++)o.deleteFramebuffer(T.__webglFramebuffer[j][Q]);else o.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)o.deleteFramebuffer(T.__webglFramebuffer[j]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const B=L.textures;for(let j=0,Q=B.length;j<Q;j++){const Y=n.get(B[j]);Y.__webglTexture&&(o.deleteTexture(Y.__webglTexture),r.memory.textures--),n.remove(B[j])}n.remove(L)}let I=0;function U(){I=0}function O(){const L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function H(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function X(L,T){const B=n.get(L);if(L.isVideoTexture&&qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,L,T);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(o.TEXTURE_2D,B.__webglTexture,o.TEXTURE0+T)}function G(L,T){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Z(B,L,T);return}e.bindTexture(o.TEXTURE_2D_ARRAY,B.__webglTexture,o.TEXTURE0+T)}function et(L,T){const B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){Z(B,L,T);return}e.bindTexture(o.TEXTURE_3D,B.__webglTexture,o.TEXTURE0+T)}function $(L,T){const B=n.get(L);if(L.version>0&&B.__version!==L.version){tt(B,L,T);return}e.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+T)}const ct={[Cs]:o.REPEAT,[Ni]:o.CLAMP_TO_EDGE,[sl]:o.MIRRORED_REPEAT},ft={[sn]:o.NEAREST,[Km]:o.NEAREST_MIPMAP_NEAREST,[Hr]:o.NEAREST_MIPMAP_LINEAR,[tn]:o.LINEAR,[Ra]:o.LINEAR_MIPMAP_NEAREST,[zi]:o.LINEAR_MIPMAP_LINEAR},xt={[Qm]:o.NEVER,[rg]:o.ALWAYS,[tg]:o.LESS,[Vf]:o.LEQUAL,[eg]:o.EQUAL,[sg]:o.GEQUAL,[ng]:o.GREATER,[ig]:o.NOTEQUAL};function Yt(L,T){if(T.type===Ln&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===Ra||T.magFilter===Hr||T.magFilter===zi||T.minFilter===tn||T.minFilter===Ra||T.minFilter===Hr||T.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,ct[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ct[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ct[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,ft[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==Hr&&T.minFilter!==zi||T.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function pe(L,T){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));const j=T.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const Y=H(T);if(Y!==L.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:o.createTexture(),usedTimes:0},r.memory.textures++,B=!0),Q[Y].usedTimes++;const At=Q[L.__cacheKey];At!==void 0&&(Q[L.__cacheKey].usedTimes--,At.usedTimes===0&&b(T)),L.__cacheKey=Y,L.__webglTexture=Q[Y].texture}return B}function _e(L,T,B){return Math.floor(Math.floor(L/B)/T)}function re(L,T,B,j){const Y=L.updateRanges;if(Y.length===0)e.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,B,j,T.data);else{Y.sort((st,pt)=>st.start-pt.start);let At=0;for(let st=1;st<Y.length;st++){const pt=Y[At],kt=Y[st],Tt=pt.start+pt.count,ut=_e(kt.start,T.width,4),$t=_e(pt.start,T.width,4);kt.start<=Tt+1&&ut===$t&&_e(kt.start+kt.count-1,T.width,4)===ut?pt.count=Math.max(pt.count,kt.start+kt.count-pt.start):(++At,Y[At]=kt)}Y.length=At+1;const ot=o.getParameter(o.UNPACK_ROW_LENGTH),St=o.getParameter(o.UNPACK_SKIP_PIXELS),Et=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let st=0,pt=Y.length;st<pt;st++){const kt=Y[st],Tt=Math.floor(kt.start/4),ut=Math.ceil(kt.count/4),$t=Tt%T.width,F=Math.floor(Tt/T.width),rt=ut,lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,$t),o.pixelStorei(o.UNPACK_SKIP_ROWS,F),e.texSubImage2D(o.TEXTURE_2D,0,$t,F,rt,lt,B,j,T.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,ot),o.pixelStorei(o.UNPACK_SKIP_PIXELS,St),o.pixelStorei(o.UNPACK_SKIP_ROWS,Et)}}function Z(L,T,B){let j=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(j=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(j=o.TEXTURE_3D);const Q=pe(L,T),Y=T.source;e.bindTexture(j,L.__webglTexture,o.TEXTURE0+B);const At=n.get(Y);if(Y.version!==At.__version||Q===!0){e.activeTexture(o.TEXTURE0+B);const ot=ie.getPrimaries(ie.workingColorSpace),St=T.colorSpace===di?null:ie.getPrimaries(T.colorSpace),Et=T.colorSpace===di||ot===St?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=v(T.image,!1,s.maxTextureSize);st=Ne(T,st);const pt=i.convert(T.format,T.colorSpace),kt=i.convert(T.type);let Tt=y(T.internalFormat,pt,kt,T.colorSpace,T.isVideoTexture);Yt(j,T);let ut;const $t=T.mipmaps,F=T.isVideoTexture!==!0,rt=At.__version===void 0||Q===!0,lt=Y.dataReady,gt=w(T,st);if(T.isDepthTexture)Tt=_(T.format===Er,T.type),rt&&(F?e.texStorage2D(o.TEXTURE_2D,1,Tt,st.width,st.height):e.texImage2D(o.TEXTURE_2D,0,Tt,st.width,st.height,0,pt,kt,null));else if(T.isDataTexture)if($t.length>0){F&&rt&&e.texStorage2D(o.TEXTURE_2D,gt,Tt,$t[0].width,$t[0].height);for(let nt=0,J=$t.length;nt<J;nt++)ut=$t[nt],F?lt&&e.texSubImage2D(o.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,kt,ut.data):e.texImage2D(o.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,pt,kt,ut.data);T.generateMipmaps=!1}else F?(rt&&e.texStorage2D(o.TEXTURE_2D,gt,Tt,st.width,st.height),lt&&re(T,st,pt,kt)):e.texImage2D(o.TEXTURE_2D,0,Tt,st.width,st.height,0,pt,kt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){F&&rt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,Tt,$t[0].width,$t[0].height,st.depth);for(let nt=0,J=$t.length;nt<J;nt++)if(ut=$t[nt],T.format!==fn)if(pt!==null)if(F){if(lt)if(T.layerUpdates.size>0){const Mt=Ru(ut.width,ut.height,T.format,T.type);for(const Ht of T.layerUpdates){const me=ut.data.subarray(Ht*Mt/ut.data.BYTES_PER_ELEMENT,(Ht+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,nt,0,0,Ht,ut.width,ut.height,1,pt,me)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,pt,ut.data)}else e.compressedTexImage3D(o.TEXTURE_2D_ARRAY,nt,Tt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?lt&&e.texSubImage3D(o.TEXTURE_2D_ARRAY,nt,0,0,0,ut.width,ut.height,st.depth,pt,kt,ut.data):e.texImage3D(o.TEXTURE_2D_ARRAY,nt,Tt,ut.width,ut.height,st.depth,0,pt,kt,ut.data)}else{F&&rt&&e.texStorage2D(o.TEXTURE_2D,gt,Tt,$t[0].width,$t[0].height);for(let nt=0,J=$t.length;nt<J;nt++)ut=$t[nt],T.format!==fn?pt!==null?F?lt&&e.compressedTexSubImage2D(o.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,ut.data):e.compressedTexImage2D(o.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?lt&&e.texSubImage2D(o.TEXTURE_2D,nt,0,0,ut.width,ut.height,pt,kt,ut.data):e.texImage2D(o.TEXTURE_2D,nt,Tt,ut.width,ut.height,0,pt,kt,ut.data)}else if(T.isDataArrayTexture)if(F){if(rt&&e.texStorage3D(o.TEXTURE_2D_ARRAY,gt,Tt,st.width,st.height,st.depth),lt)if(T.layerUpdates.size>0){const nt=Ru(st.width,st.height,T.format,T.type);for(const J of T.layerUpdates){const Mt=st.data.subarray(J*nt/st.data.BYTES_PER_ELEMENT,(J+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,pt,kt,Mt)}T.clearLayerUpdates()}else e.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,pt,kt,st.data)}else e.texImage3D(o.TEXTURE_2D_ARRAY,0,Tt,st.width,st.height,st.depth,0,pt,kt,st.data);else if(T.isData3DTexture)F?(rt&&e.texStorage3D(o.TEXTURE_3D,gt,Tt,st.width,st.height,st.depth),lt&&e.texSubImage3D(o.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,pt,kt,st.data)):e.texImage3D(o.TEXTURE_3D,0,Tt,st.width,st.height,st.depth,0,pt,kt,st.data);else if(T.isFramebufferTexture){if(rt)if(F)e.texStorage2D(o.TEXTURE_2D,gt,Tt,st.width,st.height);else{let nt=st.width,J=st.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(o.TEXTURE_2D,Mt,Tt,nt,J,0,pt,kt,null),nt>>=1,J>>=1}}else if($t.length>0){if(F&&rt){const nt=Ie($t[0]);e.texStorage2D(o.TEXTURE_2D,gt,Tt,nt.width,nt.height)}for(let nt=0,J=$t.length;nt<J;nt++)ut=$t[nt],F?lt&&e.texSubImage2D(o.TEXTURE_2D,nt,0,0,pt,kt,ut):e.texImage2D(o.TEXTURE_2D,nt,Tt,pt,kt,ut);T.generateMipmaps=!1}else if(F){if(rt){const nt=Ie(st);e.texStorage2D(o.TEXTURE_2D,gt,Tt,nt.width,nt.height)}lt&&e.texSubImage2D(o.TEXTURE_2D,0,0,0,pt,kt,st)}else e.texImage2D(o.TEXTURE_2D,0,Tt,pt,kt,st);m(T)&&p(j),At.__version=Y.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function tt(L,T,B){if(T.image.length!==6)return;const j=pe(L,T),Q=T.source;e.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+B);const Y=n.get(Q);if(Q.version!==Y.__version||j===!0){e.activeTexture(o.TEXTURE0+B);const At=ie.getPrimaries(ie.workingColorSpace),ot=T.colorSpace===di?null:ie.getPrimaries(T.colorSpace),St=T.colorSpace===di||At===ot?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Et=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!Et&&!st?pt[J]=v(T.image[J],!0,s.maxCubemapSize):pt[J]=st?T.image[J].image:T.image[J],pt[J]=Ne(T,pt[J]);const kt=pt[0],Tt=i.convert(T.format,T.colorSpace),ut=i.convert(T.type),$t=y(T.internalFormat,Tt,ut,T.colorSpace),F=T.isVideoTexture!==!0,rt=Y.__version===void 0||j===!0,lt=Q.dataReady;let gt=w(T,kt);Yt(o.TEXTURE_CUBE_MAP,T);let nt;if(Et){F&&rt&&e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,$t,kt.width,kt.height);for(let J=0;J<6;J++){nt=pt[J].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){const Ht=nt[Mt];T.format!==fn?Tt!==null?F?lt&&e.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,0,0,Ht.width,Ht.height,Tt,Ht.data):e.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,$t,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,0,0,Ht.width,Ht.height,Tt,ut,Ht.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt,$t,Ht.width,Ht.height,0,Tt,ut,Ht.data)}}}else{if(nt=T.mipmaps,F&&rt){nt.length>0&&gt++;const J=Ie(pt[0]);e.texStorage2D(o.TEXTURE_CUBE_MAP,gt,$t,J.width,J.height)}for(let J=0;J<6;J++)if(st){F?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,Tt,ut,pt[J].data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,pt[J].width,pt[J].height,0,Tt,ut,pt[J].data);for(let Mt=0;Mt<nt.length;Mt++){const me=nt[Mt].image[J].image;F?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,0,0,me.width,me.height,Tt,ut,me.data):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,$t,me.width,me.height,0,Tt,ut,me.data)}}else{F?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Tt,ut,pt[J]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,$t,Tt,ut,pt[J]);for(let Mt=0;Mt<nt.length;Mt++){const Ht=nt[Mt];F?lt&&e.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,0,0,Tt,ut,Ht.image[J]):e.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+J,Mt+1,$t,Tt,ut,Ht.image[J])}}}m(T)&&p(o.TEXTURE_CUBE_MAP),Y.__version=Q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _t(L,T,B,j,Q,Y){const At=i.convert(B.format,B.colorSpace),ot=i.convert(B.type),St=y(B.internalFormat,At,ot,B.colorSpace),Et=n.get(T),st=n.get(B);if(st.__renderTarget=T,!Et.__hasExternalTextures){const pt=Math.max(1,T.width>>Y),kt=Math.max(1,T.height>>Y);Q===o.TEXTURE_3D||Q===o.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,St,pt,kt,T.depth,0,At,ot,null):e.texImage2D(Q,Y,St,pt,kt,0,At,ot,null)}e.bindFramebuffer(o.FRAMEBUFFER,L),bt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,j,Q,st.__webglTexture,0,Me(T)):(Q===o.TEXTURE_2D||Q>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,j,Q,st.__webglTexture,Y),e.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(L,T,B){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const j=T.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Y=_(T.stencilBuffer,Q),At=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ot=Me(T);bt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ot,Y,T.width,T.height):B?o.renderbufferStorageMultisample(o.RENDERBUFFER,ot,Y,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Y,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,At,o.RENDERBUFFER,L)}else{const j=T.textures;for(let Q=0;Q<j.length;Q++){const Y=j[Q],At=i.convert(Y.format,Y.colorSpace),ot=i.convert(Y.type),St=y(Y.internalFormat,At,ot,Y.colorSpace),Et=Me(T);B&&bt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Et,St,T.width,T.height):bt(T)?a.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Et,St,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,St,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(T.depthTexture);j.__renderTarget=T,(!j.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const Q=j.__webglTexture,Y=Me(T);if(T.depthTexture.format===Sr)bt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Q,0,Y):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Q,0);else if(T.depthTexture.format===Er)bt(T)?a.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Q,0,Y):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function te(L){const T=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),j){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=j}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const j=L.texture.mipmaps;j&&j.length>0?Rt(T.__webglFramebuffer[0],L):Rt(T.__webglFramebuffer,L)}else if(B){T.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[j]),T.__webglDepthbuffer[j]===void 0)T.__webglDepthbuffer[j]=o.createRenderbuffer(),Ot(T.__webglDepthbuffer[j],L,!1);else{const Q=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[j];o.bindRenderbuffer(o.RENDERBUFFER,Y),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,Y)}}else{const j=L.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Ot(T.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Y),o.framebufferRenderbuffer(o.FRAMEBUFFER,Q,o.RENDERBUFFER,Y)}}e.bindFramebuffer(o.FRAMEBUFFER,null)}function $e(L,T,B){const j=n.get(L);T!==void 0&&_t(j.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),B!==void 0&&te(L)}function D(L){const T=L.texture,B=n.get(L),j=n.get(T);L.addEventListener("dispose",C);const Q=L.textures,Y=L.isWebGLCubeRenderTarget===!0,At=Q.length>1;if(At||(j.__webglTexture===void 0&&(j.__webglTexture=o.createTexture()),j.__version=T.version,r.memory.textures++),Y){B.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[ot]=[];for(let St=0;St<T.mipmaps.length;St++)B.__webglFramebuffer[ot][St]=o.createFramebuffer()}else B.__webglFramebuffer[ot]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)B.__webglFramebuffer[ot]=o.createFramebuffer()}else B.__webglFramebuffer=o.createFramebuffer();if(At)for(let ot=0,St=Q.length;ot<St;ot++){const Et=n.get(Q[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=o.createTexture(),r.memory.textures++)}if(L.samples>0&&bt(L)===!1){B.__webglMultisampledFramebuffer=o.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(o.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ot=0;ot<Q.length;ot++){const St=Q[ot];B.__webglColorRenderbuffer[ot]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,B.__webglColorRenderbuffer[ot]);const Et=i.convert(St.format,St.colorSpace),st=i.convert(St.type),pt=y(St.internalFormat,Et,st,St.colorSpace,L.isXRRenderTarget===!0),kt=Me(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,kt,pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ot,o.RENDERBUFFER,B.__webglColorRenderbuffer[ot])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=o.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Y){e.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture),Yt(o.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)_t(B.__webglFramebuffer[ot][St],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St);else _t(B.__webglFramebuffer[ot],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(T)&&p(o.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ot=0,St=Q.length;ot<St;ot++){const Et=Q[ot],st=n.get(Et);let pt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(pt,st.__webglTexture),Yt(pt,Et),_t(B.__webglFramebuffer,L,Et,o.COLOR_ATTACHMENT0+ot,pt,0),m(Et)&&p(pt)}e.unbindTexture()}else{let ot=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ot=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),e.bindTexture(ot,j.__webglTexture),Yt(ot,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)_t(B.__webglFramebuffer[St],L,T,o.COLOR_ATTACHMENT0,ot,St);else _t(B.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,ot,0);m(T)&&p(ot),e.unbindTexture()}L.depthBuffer&&te(L)}function ye(L){const T=L.textures;for(let B=0,j=T.length;B<j;B++){const Q=T[B];if(m(Q)){const Y=x(L),At=n.get(Q).__webglTexture;e.bindTexture(Y,At),p(Y),e.unbindTexture()}}}const Vt=[],Ft=[];function wt(L){if(L.samples>0){if(bt(L)===!1){const T=L.textures,B=L.width,j=L.height;let Q=o.COLOR_BUFFER_BIT;const Y=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=n.get(L),ot=T.length>1;if(ot)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(o.FRAMEBUFFER,At.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.RENDERBUFFER,null),e.bindFramebuffer(o.FRAMEBUFFER,At.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.TEXTURE_2D,null,0);e.bindFramebuffer(o.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const St=L.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(o.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(o.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=o.STENCIL_BUFFER_BIT)),ot){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const st=n.get(T[Et]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,st,0)}o.blitFramebuffer(0,0,B,j,0,0,B,j,Q,o.NEAREST),c===!0&&(Vt.length=0,Ft.length=0,Vt.push(o.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Vt.push(Y),Ft.push(Y),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Ft)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(o.READ_FRAMEBUFFER,null),e.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(o.FRAMEBUFFER,At.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);const st=n.get(T[Et]).__webglTexture;e.bindFramebuffer(o.FRAMEBUFFER,At.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.TEXTURE_2D,st,0)}e.bindFramebuffer(o.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Me(L){return Math.min(s.maxSamples,L.samples)}function bt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(L){const T=r.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ne(L,T){const B=L.colorSpace,j=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==Ps&&B!==di&&(ie.getTransfer(B)===ue?(j!==fn||Q!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=et,this.setTextureCube=$,this.rebindTextures=$e,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=bt}function Ry(o,t){function e(n,s=di){let i;const r=ie.getTransfer(s);if(n===On)return o.UNSIGNED_BYTE;if(n===ih)return o.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return o.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return o.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return o.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return o.BYTE;if(n===Ff)return o.SHORT;if(n===wr)return o.UNSIGNED_SHORT;if(n===nh)return o.INT;if(n===_i)return o.UNSIGNED_INT;if(n===Ln)return o.FLOAT;if(n===ks)return o.HALF_FLOAT;if(n===Of)return o.ALPHA;if(n===Bf)return o.RGB;if(n===fn)return o.RGBA;if(n===Sr)return o.DEPTH_COMPONENT;if(n===Er)return o.DEPTH_STENCIL;if(n===Fs)return o.RED;if(n===rh)return o.RED_INTEGER;if(n===Hf)return o.RG;if(n===oh)return o.RG_INTEGER;if(n===ah)return o.RGBA_INTEGER;if(n===Ho||n===Go||n===Vo||n===Wo)if(r===ue)if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i!==null){if(n===Ho)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get("WEBGL_compressed_texture_s3tc"),i!==null){if(n===Ho)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(i=t.get("WEBGL_compressed_texture_pvrtc"),i!==null){if(n===rl)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul)if(i=t.get("WEBGL_compressed_texture_etc"),i!==null){if(n===ll||n===hl)return r===ue?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===ul)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===vl||n===xl||n===_l||n===yl||n===Ml||n===wl||n===bl||n===Sl||n===El)if(i=t.get("WEBGL_compressed_texture_astc"),i!==null){if(n===dl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===ue?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===Al||n===Rl)if(i=t.get("EXT_texture_compression_bptc"),i!==null){if(n===Tl)return r===ue?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(i=t.get("EXT_texture_compression_rgtc"),i!==null){if(n===Cl)return i.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?o.UNSIGNED_INT_24_8:o[n]!==void 0?o[n]:null}return{convert:e}}const Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`;class Iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new tp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ly extends Ns{constructor(t,e){super();const n=this;let s=null,i=1,r=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Iy,p={},x=e.getContextAttributes();let y=null,_=null;const w=[],S=[],C=new Ct;let P=null;const b=new dn;b.viewport=new Zt;const E=new dn;E.viewport=new Zt;const I=[b,E],U=new Qg;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=w[Z];return tt===void 0&&(tt=new Za,w[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=w[Z];return tt===void 0&&(tt=new Za,w[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=w[Z];return tt===void 0&&(tt=new Za,w[Z]=tt),tt.getHandSpace()};function X(Z){const tt=S.indexOf(Z.inputSource);if(tt===-1)return;const _t=w[tt];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,l||r),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let Z=0;Z<w.length;Z++){const tt=S[Z];tt!==null&&(S[Z]=null,w[Z].disconnect(tt))}O=null,H=null,m.reset();for(const Z in p)delete p[Z];t.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){i=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ot=null,Rt=null;x.depth&&(Rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?Er:Sr,Ot=x.stencil?br:_i);const te={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(te),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new zn(d.textureWidth,d.textureHeight,{format:fn,type:On,depthTexture:new dh(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zn(f.framebufferWidth,f.framebufferHeight,{format:fn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Z){for(let tt=0;tt<Z.removed.length;tt++){const _t=Z.removed[tt],Ot=S.indexOf(_t);Ot>=0&&(S[Ot]=null,w[Ot].disconnect(_t))}for(let tt=0;tt<Z.added.length;tt++){const _t=Z.added[tt];let Ot=S.indexOf(_t);if(Ot===-1){for(let te=0;te<w.length;te++)if(te>=S.length){S.push(_t),Ot=te;break}else if(S[te]===null){S[te]=_t,Ot=te;break}if(Ot===-1)break}const Rt=w[Ot];Rt&&Rt.connect(_t)}}const $=new A,ct=new A;function ft(Z,tt,_t){$.setFromMatrixPosition(tt.matrixWorld),ct.setFromMatrixPosition(_t.matrixWorld);const Ot=$.distanceTo(ct),Rt=tt.projectionMatrix.elements,te=_t.projectionMatrix.elements,$e=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),ye=(Rt[9]+1)/Rt[5],Vt=(Rt[9]-1)/Rt[5],Ft=(Rt[8]-1)/Rt[0],wt=(te[8]+1)/te[0],Me=$e*Ft,bt=$e*wt,qt=Ot/(-Ft+wt),Ne=qt*-Ft;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ne),Z.translateZ(qt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Ie=$e+qt,L=D+qt,T=Me-Ne,B=bt+(Ot-Ne),j=ye*D/L*Ie,Q=Vt*D/L*Ie;Z.projectionMatrix.makePerspective(T,B,j,Q,Ie,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function xt(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,_t=Z.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),U.near=E.near=b.near=tt,U.far=E.far=b.far=_t,(O!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,H=U.far),U.layers.mask=Z.layers.mask|6,b.layers.mask=U.layers.mask&3,E.layers.mask=U.layers.mask&5;const Ot=Z.parent,Rt=U.cameras;xt(U,Ot);for(let te=0;te<Rt.length;te++)xt(Rt[te],Ot);Rt.length===2?ft(U,b,E):U.projectionMatrix.copy(b.projectionMatrix),Yt(Z,U,Ot)};function Yt(Z,tt,_t){_t===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ul*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let pe=null;function _e(Z,tt){if(h=tt.getViewerPose(l||r),g=tt,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Ot=!1;_t.length!==U.cameras.length&&(U.cameras.length=0,Ot=!0);for(let D=0;D<_t.length;D++){const ye=_t[D];let Vt=null;if(f!==null)Vt=f.getViewport(ye);else{const wt=u.getViewSubImage(d,ye);Vt=wt.viewport,D===0&&(t.setRenderTargetTextures(_,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(_))}let Ft=I[D];Ft===void 0&&(Ft=new dn,Ft.layers.enable(D),Ft.viewport=new Zt,I[D]=Ft),Ft.matrix.fromArray(ye.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(ye.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),D===0&&(U.matrix.copy(Ft.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ot===!0&&U.cameras.push(Ft)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const D=u.getDepthInformation(_t[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Rt&&Rt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<_t.length;D++){const ye=_t[D].camera;if(ye){let Vt=p[ye];Vt||(Vt=new tp,p[ye]=Vt);const Ft=u.getCameraImage(ye);Vt.sourceTexture=Ft}}}}for(let _t=0;_t<w.length;_t++){const Ot=S[_t],Rt=w[_t];Ot!==null&&Rt!==void 0&&Rt.update(Ot,tt,l||r)}pe&&pe(Z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const re=new ip;re.setAnimationLoop(_e),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}}const Ci=new Ve,Dy=new vt;function Uy(o,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jf(o)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?i(m,p):p.isMeshToonMaterial?(i(m,p),u(m,p)):p.isMeshPhongMaterial?(i(m,p),h(m,p)):p.isMeshStandardMaterial?(i(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(i(m,p),g(m,p)):p.isMeshDepthMaterial?i(m,p):p.isMeshDistanceMaterial?(i(m,p),v(m,p)):p.isMeshNormalMaterial?i(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function i(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,Ci.copy(_),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Ci)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(o,t,e,n){let s={},i={},r=[];const a=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const _=y.program;n.uniformBlockBinding(x,_)}function l(x,y){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(x,w);const S=t.render.frame;i[x.id]!==S&&(d(x),i[x.id]=S)}function h(x){const y=u();x.__bindingPointIndex=y;const _=o.createBuffer(),w=x.__size,S=x.usage;return o.bindBuffer(o.UNIFORM_BUFFER,_),o.bufferData(o.UNIFORM_BUFFER,w,S),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=s[x.id],_=x.uniforms,w=x.__cache;o.bindBuffer(o.UNIFORM_BUFFER,y);for(let S=0,C=_.length;S<C;S++){const P=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,E=P.length;b<E;b++){const I=P[b];if(f(I,S,b,w)===!0){const U=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let H=0;for(let X=0;X<O.length;X++){const G=O[X],et=v(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,U+H,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,H),H+=et.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,U,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function f(x,y,_,w){const S=x.value,C=y+"_"+_;if(w[C]===void 0)return typeof S=="number"||typeof S=="boolean"?w[C]=S:w[C]=S.clone(),!0;{const P=w[C];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[C]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(x){const y=x.uniforms;let _=0;const w=16;for(let C=0,P=y.length;C<P;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let E=0,I=b.length;E<I;E++){const U=b[E],O=Array.isArray(U.value)?U.value:[U.value];for(let H=0,X=O.length;H<X;H++){const G=O[H],et=v(G),$=_%w,ct=$%et.boundary,ft=$+ct;_+=ct,ft!==0&&w-ft<et.storage&&(_+=w-ft),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=et.storage}}}const S=_%w;return S>0&&(_+=w-S),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),o.deleteBuffer(s[y.id]),delete s[y.id],delete i[y.id]}function p(){for(const x in s)o.deleteBuffer(s[x]);r=[],s={},i={}}return{bind:c,update:l,dispose:p}}class Fy{constructor(t={}){const{canvas:e=ag(),context:n=null,depth:s=!0,stencil:i=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=Te;let S=0,C=0,P=null,b=-1,E=null;const I=new Zt,U=new Zt;let O=null;const H=new Dt(0);let X=0,G=e.width,et=e.height,$=1,ct=null,ft=null;const xt=new Zt(0,0,G,et),Yt=new Zt(0,0,G,et);let pe=!1;const _e=new ma;let re=!1,Z=!1;const tt=new vt,_t=new A,Ot=new Zt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function $e(){return P===null?$:1}let D=n;function ye(R,N){return e.getContext(R,N)}try{const R={alpha:!0,depth:s,stencil:i,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),D===null){const N="webgl2";if(D=ye(N,R),D===null)throw ye(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Vt,Ft,wt,Me,bt,qt,Ne,Ie,L,T,B,j,Q,Y,At,ot,St,Et,st,pt,kt,Tt,ut,$t;function F(){Vt=new $x(D),Vt.init(),Tt=new Ry(D,Vt),Ft=new Ox(D,Vt,t,Tt),wt=new Ty(D,Vt),Ft.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),Me=new jx(D),bt=new fy,qt=new Ay(D,Vt,wt,bt,Ft,Tt,Me),Ne=new Hx(_),Ie=new Xx(_),L=new e1(D),ut=new Nx(D,L),T=new qx(D,L,Me,ut),B=new Zx(D,T,L,Me),st=new Kx(D,Ft,qt),ot=new Bx(bt),j=new dy(_,Ne,Ie,Vt,Ft,ut,ot),Q=new Uy(_,bt),Y=new my,At=new My(Vt),Et=new Fx(_,Ne,Ie,wt,B,f,c),St=new Sy(_,B,Ft),$t=new ky(D,Me,Ft,wt),pt=new zx(D,Vt,Me),kt=new Yx(D,Vt,Me),Me.programs=j.programs,_.capabilities=Ft,_.extensions=Vt,_.properties=bt,_.renderLists=Y,_.shadowMap=St,_.state=wt,_.info=Me}F();const rt=new Ly(_,D);this.xr=rt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(G,et,!1))},this.getSize=function(R){return R.set(G,et)},this.setSize=function(R,N,V=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,et=N,e.width=Math.floor(R*$),e.height=Math.floor(N*$),V===!0&&(e.style.width=R+"px",e.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(G*$,et*$).floor()},this.setDrawingBufferSize=function(R,N,V){G=R,et=N,$=V,e.width=Math.floor(R*V),e.height=Math.floor(N*V),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(xt)},this.setViewport=function(R,N,V,W){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,N,V,W),wt.viewport(I.copy(xt).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,N,V,W){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,N,V,W),wt.scissor(U.copy(Yt).multiplyScalar($).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){wt.setScissorTest(pe=R)},this.setOpaqueSort=function(R){ct=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,V=!0){let W=0;if(R){let z=!1;if(P!==null){const it=P.texture.format;z=it===ah||it===oh||it===rh}if(z){const it=P.texture.type,dt=it===On||it===_i||it===wr||it===br||it===ih||it===sh,yt=Et.getClearColor(),mt=Et.getClearAlpha(),Ut=yt.r,Nt=yt.g,Pt=yt.b;dt?(g[0]=Ut,g[1]=Nt,g[2]=Pt,g[3]=mt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Ut,v[1]=Nt,v[2]=Pt,v[3]=mt,D.clearBufferiv(D.COLOR,0,v))}else W|=D.COLOR_BUFFER_BIT}N&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Et.dispose(),Y.dispose(),At.dispose(),bt.dispose(),Ne.dispose(),Ie.dispose(),B.dispose(),ut.dispose(),$t.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Un),rt.removeEventListener("sessionend",Sh),wi.stop()};function lt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=Me.autoReset,N=St.enabled,V=St.autoUpdate,W=St.needsUpdate,z=St.type;F(),Me.autoReset=R,St.enabled=N,St.autoUpdate=V,St.needsUpdate=W,St.type=z}function nt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){const N=R.target;N.removeEventListener("dispose",J),Mt(N)}function Mt(R){Ht(R),bt.remove(R)}function Ht(R){const N=bt.get(R).programs;N!==void 0&&(N.forEach(function(V){j.releaseProgram(V)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,V,W,z,it){N===null&&(N=Rt);const dt=z.isMesh&&z.matrixWorld.determinant()<0,yt=Yp(R,N,V,W,z);wt.setMaterial(W,dt);let mt=V.index,Ut=1;if(W.wireframe===!0){if(mt=T.getWireframeAttribute(V),mt===void 0)return;Ut=2}const Nt=V.drawRange,Pt=V.attributes.position;let Kt=Nt.start*Ut,he=(Nt.start+Nt.count)*Ut;it!==null&&(Kt=Math.max(Kt,it.start*Ut),he=Math.min(he,(it.start+it.count)*Ut)),mt!==null?(Kt=Math.max(Kt,0),he=Math.min(he,mt.count)):Pt!=null&&(Kt=Math.max(Kt,0),he=Math.min(he,Pt.count));const Re=he-Kt;if(Re<0||Re===1/0)return;ut.setup(z,W,yt,V,mt);let ge,fe=pt;if(mt!==null&&(ge=L.get(mt),fe=kt,fe.setIndex(ge)),z.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*$e()),fe.setMode(D.LINES)):fe.setMode(D.TRIANGLES);else if(z.isLine){let Lt=W.linewidth;Lt===void 0&&(Lt=1),wt.setLineWidth(Lt*$e()),z.isLineSegments?fe.setMode(D.LINES):z.isLineLoop?fe.setMode(D.LINE_LOOP):fe.setMode(D.LINE_STRIP)}else z.isPoints?fe.setMode(D.POINTS):z.isSprite&&fe.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))fe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Lt=z._multiDrawStarts,be=z._multiDrawCounts,ne=z._multiDrawCount,cn=mt?L.get(mt).bytesPerElement:1,Vi=bt.get(W).currentProgram.getUniforms();for(let ln=0;ln<ne;ln++)Vi.setValue(D,"_gl_DrawID",ln),fe.render(Lt[ln]/cn,be[ln])}else if(z.isInstancedMesh)fe.renderInstances(Kt,Re,z.count);else if(V.isInstancedBufferGeometry){const Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,be=Math.min(V.instanceCount,Lt);fe.renderInstances(Kt,Re,be)}else fe.render(Kt,Re)};function me(R,N,V){R.transparent===!0&&R.side===Oe&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,kr(R,N,V),R.side=xi,R.needsUpdate=!0,kr(R,N,V),R.side=Oe):kr(R,N,V)}this.compile=function(R,N,V=null){V===null&&(V=R),p=At.get(V),p.init(N),y.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),R!==V&&R.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const it=z.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const yt=it[dt];me(yt,V,z),W.add(yt)}else me(it,V,z),W.add(it)}),p=y.pop(),W},this.compileAsync=function(R,N,V=null){const W=this.compile(R,N,V);return new Promise(z=>{function it(){if(W.forEach(function(dt){bt.get(dt).currentProgram.isReady()&&W.delete(dt)}),W.size===0){z(R);return}setTimeout(it,10)}Vt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let oe=null;function Bn(R){oe&&oe(R)}function Un(){wi.stop()}function Sh(){wi.start()}const wi=new ip;wi.setAnimationLoop(Bn),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(R){oe=R,rt.setAnimationLoop(R),R===null?wi.stop():wi.start()},rt.addEventListener("sessionstart",Un),rt.addEventListener("sessionend",Sh),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,N,P),p=At.get(R,y.length),p.init(N),y.push(p),tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),_e.setFromProjectionMatrix(tt,Nn,N.reversedDepth),Z=this.localClippingEnabled,re=ot.init(this.clippingPlanes,Z),m=Y.get(R,x.length),m.init(),x.push(m),rt.enabled===!0&&rt.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Ma(it,N,-1/0,_.sortObjects)}Ma(R,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ct,ft),te=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,te&&Et.addToRenderList(m,R),this.info.render.frame++,re===!0&&ot.beginShadows();const V=p.state.shadowsArray;St.render(V,R,N),re===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(p.setupLights(),N.isArrayCamera){const it=N.cameras;if(z.length>0)for(let dt=0,yt=it.length;dt<yt;dt++){const mt=it[dt];Th(W,z,R,mt)}te&&Et.render(R);for(let dt=0,yt=it.length;dt<yt;dt++){const mt=it[dt];Eh(m,R,mt,mt.viewport)}}else z.length>0&&Th(W,z,R,N),te&&Et.render(R),Eh(m,R,N);P!==null&&C===0&&(qt.updateMultisampleRenderTarget(P),qt.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(_,R,N),ut.resetDefaultState(),b=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],re===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ma(R,N,V,W){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||_e.intersectsSprite(R)){W&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);const dt=B.update(R),yt=R.material;yt.visible&&m.push(R,dt,yt,V,Ot.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||_e.intersectsObject(R))){const dt=B.update(R),yt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ot.copy(dt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(yt)){const mt=dt.groups;for(let Ut=0,Nt=mt.length;Ut<Nt;Ut++){const Pt=mt[Ut],Kt=yt[Pt.materialIndex];Kt&&Kt.visible&&m.push(R,dt,Kt,V,Ot.z,Pt)}}else yt.visible&&m.push(R,dt,yt,V,Ot.z,null)}}const it=R.children;for(let dt=0,yt=it.length;dt<yt;dt++)Ma(it[dt],N,V,W)}function Eh(R,N,V,W){const z=R.opaque,it=R.transmissive,dt=R.transparent;p.setupLightsView(V),re===!0&&ot.setGlobalState(_.clippingPlanes,V),W&&wt.viewport(I.copy(W)),z.length>0&&Ur(z,N,V),it.length>0&&Ur(it,N,V),dt.length>0&&Ur(dt,N,V),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Th(R,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new zn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?ks:On,minFilter:zi,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const it=p.state.transmissionRenderTarget[W.id],dt=W.viewport||I;it.setSize(dt.z*_.transmissionResolutionScale,dt.w*_.transmissionResolutionScale);const yt=_.getRenderTarget(),mt=_.getActiveCubeFace(),Ut=_.getActiveMipmapLevel();_.setRenderTarget(it),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),te&&Et.render(V);const Nt=_.toneMapping;_.toneMapping=gi;const Pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),re===!0&&ot.setGlobalState(_.clippingPlanes,W),Ur(R,V,W),qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let he=0,Re=N.length;he<Re;he++){const ge=N[he],fe=ge.object,Lt=ge.geometry,be=ge.material,ne=ge.group;if(be.side===Oe&&fe.layers.test(W.layers)){const cn=be.side;be.side=nn,be.needsUpdate=!0,Ah(fe,V,W,Lt,be,ne),be.side=cn,be.needsUpdate=!0,Kt=!0}}Kt===!0&&(qt.updateMultisampleRenderTarget(it),qt.updateRenderTargetMipmap(it))}_.setRenderTarget(yt,mt,Ut),_.setClearColor(H,X),Pt!==void 0&&(W.viewport=Pt),_.toneMapping=Nt}function Ur(R,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let z=0,it=R.length;z<it;z++){const dt=R[z],yt=dt.object,mt=dt.geometry,Ut=dt.group;let Nt=dt.material;Nt.allowOverride===!0&&W!==null&&(Nt=W),yt.layers.test(V.layers)&&Ah(yt,N,V,mt,Nt,Ut)}}function Ah(R,N,V,W,z,it){R.onBeforeRender(_,N,V,W,z,it),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(_,N,V,W,R,it),z.transparent===!0&&z.side===Oe&&z.forceSinglePass===!1?(z.side=nn,z.needsUpdate=!0,_.renderBufferDirect(V,N,W,z,R,it),z.side=xi,z.needsUpdate=!0,_.renderBufferDirect(V,N,W,z,R,it),z.side=Oe):_.renderBufferDirect(V,N,W,z,R,it),R.onAfterRender(_,N,V,W,z,it)}function kr(R,N,V){N.isScene!==!0&&(N=Rt);const W=bt.get(R),z=p.state.lights,it=p.state.shadowsArray,dt=z.state.version,yt=j.getParameters(R,z.state,it,N,V),mt=j.getProgramCacheKey(yt);let Ut=W.programs;W.environment=R.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(R.isMeshStandardMaterial?Ie:Ne).get(R.envMap||W.environment),W.envMapRotation=W.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",J),Ut=new Map,W.programs=Ut);let Nt=Ut.get(mt);if(Nt!==void 0){if(W.currentProgram===Nt&&W.lightsStateVersion===dt)return Ch(R,yt),Nt}else yt.uniforms=j.getUniforms(R),R.onBeforeCompile(yt,_),Nt=j.acquireProgram(yt,mt),Ut.set(mt,Nt),W.uniforms=yt.uniforms;const Pt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pt.clippingPlanes=ot.uniform),Ch(R,yt),W.needsLights=Kp(R),W.lightsStateVersion=dt,W.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.directionalShadowMap.value=z.state.directionalShadowMap,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotShadowMap.value=z.state.spotShadowMap,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMap.value=z.state.pointShadowMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Nt,W.uniformsList=null,Nt}function Rh(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=Xo.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function Ch(R,N){const V=bt.get(R);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Yp(R,N,V,W,z){N.isScene!==!0&&(N=Rt),qt.resetTextureUnits();const it=N.fog,dt=W.isMeshStandardMaterial?N.environment:null,yt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ps,mt=(W.isMeshStandardMaterial?Ie:Ne).get(W.envMap||dt),Ut=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Nt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!V.morphAttributes.position,Kt=!!V.morphAttributes.normal,he=!!V.morphAttributes.color;let Re=gi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=_.toneMapping);const ge=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,fe=ge!==void 0?ge.length:0,Lt=bt.get(W),be=p.state.lights;if(re===!0&&(Z===!0||R!==E)){const Ze=R===E&&W.id===b;ot.setState(W,R,Ze)}let ne=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==be.state.version||Lt.outputColorSpace!==yt||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==mt||W.fog===!0&&Lt.fog!==it||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ot.numPlanes||Lt.numIntersection!==ot.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Nt||Lt.morphTargets!==Pt||Lt.morphNormals!==Kt||Lt.morphColors!==he||Lt.toneMapping!==Re||Lt.morphTargetsCount!==fe)&&(ne=!0):(ne=!0,Lt.__version=W.version);let cn=Lt.currentProgram;ne===!0&&(cn=kr(W,N,z));let Vi=!1,ln=!1,Bs=!1;const Se=cn.getUniforms(),mn=Lt.uniforms;if(wt.useProgram(cn.program)&&(Vi=!0,ln=!0,Bs=!0),W.id!==b&&(b=W.id,ln=!0),Vi||E!==R){wt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Se.setValue(D,"projectionMatrix",R.projectionMatrix),Se.setValue(D,"viewMatrix",R.matrixWorldInverse);const rn=Se.map.cameraPosition;rn!==void 0&&rn.setValue(D,_t.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Se.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),E!==R&&(E=R,ln=!0,Bs=!0)}if(z.isSkinnedMesh){Se.setOptional(D,z,"bindMatrix"),Se.setOptional(D,z,"bindMatrixInverse");const Ze=z.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Se.setValue(D,"boneTexture",Ze.boneTexture,qt))}z.isBatchedMesh&&(Se.setOptional(D,z,"batchingTexture"),Se.setValue(D,"batchingTexture",z._matricesTexture,qt),Se.setOptional(D,z,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",z._indirectTexture,qt),Se.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",z._colorsTexture,qt));const gn=V.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&st.update(z,V,cn),(ln||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,Se.setValue(D,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(mn.envMap.value=mt,mn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(mn.envMapIntensity.value=N.environmentIntensity),ln&&(Se.setValue(D,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&jp(mn,Bs),it&&W.fog===!0&&Q.refreshFogUniforms(mn,it),Q.refreshMaterialUniforms(mn,W,$,et,p.state.transmissionRenderTarget[R.id]),Xo.upload(D,Rh(Lt),mn,qt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Xo.upload(D,Rh(Lt),mn,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Se.setValue(D,"center",z.center),Se.setValue(D,"modelViewMatrix",z.modelViewMatrix),Se.setValue(D,"normalMatrix",z.normalMatrix),Se.setValue(D,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ze=W.uniformsGroups;for(let rn=0,wa=Ze.length;rn<wa;rn++){const bi=Ze[rn];$t.update(bi,cn),$t.bind(bi,cn)}}return cn}function jp(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Kp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,N,V){const W=bt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),bt.get(R.texture).__webglTexture=N,bt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:V,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){const V=bt.get(R);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const Zp=D.createFramebuffer();this.setRenderTarget=function(R,N=0,V=0){P=R,S=N,C=V;let W=!0,z=null,it=!1,dt=!1;if(R){const mt=bt.get(R);if(mt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(mt.__hasExternalTextures)qt.rebindTextures(R,bt.get(R.texture).__webglTexture,bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Pt=R.depthTexture;if(mt.__boundDepthTexture!==Pt){if(Pt!==null&&bt.has(Pt)&&(R.width!==Pt.image.width||R.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}const Ut=R.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);const Nt=bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?z=Nt[N][V]:z=Nt[N],it=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?z=bt.get(R).__webglMultisampledFramebuffer:Array.isArray(Nt)?z=Nt[V]:z=Nt,I.copy(R.viewport),U.copy(R.scissor),O=R.scissorTest}else I.copy(xt).multiplyScalar($).floor(),U.copy(Yt).multiplyScalar($).floor(),O=pe;if(V!==0&&(z=Zp),wt.bindFramebuffer(D.FRAMEBUFFER,z)&&W&&wt.drawBuffers(R,z),wt.viewport(I),wt.scissor(U),wt.setScissorTest(O),it){const mt=bt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,V)}else if(dt){const mt=N;for(let Ut=0;Ut<R.textures.length;Ut++){const Nt=bt.get(R.textures[Ut]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ut,Nt.__webglTexture,V,mt)}}else if(R!==null&&V!==0){const mt=bt.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(R,N,V,W,z,it,dt,yt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){wt.bindFramebuffer(D.FRAMEBUFFER,mt);try{const Ut=R.textures[yt],Nt=Ut.format,Pt=Ut.type;if(!Ft.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-W&&V>=0&&V<=R.height-z&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,V,W,z,Tt.convert(Nt),Tt.convert(Pt),it))}finally{const Ut=P!==null?bt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,N,V,W,z,it,dt,yt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(N>=0&&N<=R.width-W&&V>=0&&V<=R.height-z){wt.bindFramebuffer(D.FRAMEBUFFER,mt);const Ut=R.textures[yt],Nt=Ut.format,Pt=Ut.type;if(!Ft.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,it.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,V,W,z,Tt.convert(Nt),Tt.convert(Pt),0);const he=P!==null?bt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(D.FRAMEBUFFER,he);const Re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await cg(D,Re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,it),D.deleteBuffer(Kt),D.deleteSync(Re),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,V=0){const W=Math.pow(2,-V),z=Math.floor(R.image.width*W),it=Math.floor(R.image.height*W),dt=N!==null?N.x:0,yt=N!==null?N.y:0;qt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,dt,yt,z,it),wt.unbindTexture()};const Jp=D.createFramebuffer(),Qp=D.createFramebuffer();this.copyTextureToTexture=function(R,N,V=null,W=null,z=0,it=null){it===null&&(z!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=z,z=0):it=0);let dt,yt,mt,Ut,Nt,Pt,Kt,he,Re;const ge=R.isCompressedTexture?R.mipmaps[it]:R.image;if(V!==null)dt=V.max.x-V.min.x,yt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Nt=V.min.y,Pt=V.isBox3?V.min.z:0;else{const gn=Math.pow(2,-z);dt=Math.floor(ge.width*gn),yt=Math.floor(ge.height*gn),R.isDataArrayTexture?mt=ge.depth:R.isData3DTexture?mt=Math.floor(ge.depth*gn):mt=1,Ut=0,Nt=0,Pt=0}W!==null?(Kt=W.x,he=W.y,Re=W.z):(Kt=0,he=0,Re=0);const fe=Tt.convert(N.format),Lt=Tt.convert(N.type);let be;N.isData3DTexture?(qt.setTexture3D(N,0),be=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),be=D.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),be=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ne=D.getParameter(D.UNPACK_ROW_LENGTH),cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Vi=D.getParameter(D.UNPACK_SKIP_PIXELS),ln=D.getParameter(D.UNPACK_SKIP_ROWS),Bs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ut),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pt);const Se=R.isDataArrayTexture||R.isData3DTexture,mn=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){const gn=bt.get(R),Ze=bt.get(N),rn=bt.get(gn.__renderTarget),wa=bt.get(Ze.__renderTarget);wt.bindFramebuffer(D.READ_FRAMEBUFFER,rn.__webglFramebuffer),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let bi=0;bi<mt;bi++)Se&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(R).__webglTexture,z,Pt+bi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.get(N).__webglTexture,it,Re+bi)),D.blitFramebuffer(Ut,Nt,dt,yt,Kt,he,dt,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||bt.has(R)){const gn=bt.get(R),Ze=bt.get(N);wt.bindFramebuffer(D.READ_FRAMEBUFFER,Jp),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Qp);for(let rn=0;rn<mt;rn++)Se?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gn.__webglTexture,z,Pt+rn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gn.__webglTexture,z),mn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.__webglTexture,it,Re+rn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ze.__webglTexture,it),z!==0?D.blitFramebuffer(Ut,Nt,dt,yt,Kt,he,dt,yt,D.COLOR_BUFFER_BIT,D.NEAREST):mn?D.copyTexSubImage3D(be,it,Kt,he,Re+rn,Ut,Nt,dt,yt):D.copyTexSubImage2D(be,it,Kt,he,Ut,Nt,dt,yt);wt.bindFramebuffer(D.READ_FRAMEBUFFER,null),wt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(be,it,Kt,he,Re,dt,yt,mt,fe,Lt,ge.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(be,it,Kt,he,Re,dt,yt,mt,fe,ge.data):D.texSubImage3D(be,it,Kt,he,Re,dt,yt,mt,fe,Lt,ge):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,it,Kt,he,dt,yt,fe,Lt,ge.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,it,Kt,he,ge.width,ge.height,fe,ge.data):D.texSubImage2D(D.TEXTURE_2D,it,Kt,he,dt,yt,fe,Lt,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,ne),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Vi),D.pixelStorei(D.UNPACK_SKIP_ROWS,ln),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Bs),it===0&&N.generateMipmaps&&D.generateMipmap(be),wt.unbindTexture()},this.initRenderTarget=function(R){bt.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){S=0,C=0,P=null,wt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const jt=6,q=o=>o/jt,K=(o,t,e)=>Math.max(t,Math.min(e,o)),zt=(o,t,e)=>o+(t-o)*e,at=(o,t,e)=>{const n=K((o-t)/(e-t),0,1);return n*n*(3-2*n)},Jt=o=>Math.atan2(Math.sin(o),Math.cos(o)),Nl=(o,t,e)=>o+K(Jt(t-o),-e,e),k=(o,t)=>o+(t-o)*Math.random(),Ny=new A(-.2,1.555,.36),zy=new A(Math.sin(1),-Math.cos(1),0),Oy=new A(.4735,1.324,.296),By=new A(.99,-.139,0),Qu=.05,Hy=2,Gy=-2.18,Vy=4.36,Wy=25,Xy=o=>o==="china"||o==="afghanistan";function $y(o){const t=o.clone();for(const n of["position","normal"]){const s=t.getAttribute(n);for(let i=0;i<s.count;i++)s.setZ(i,-s.getZ(i))}const e=t.index;for(let n=0;n<e.count;n+=3){const s=e.getX(n+1);e.setX(n+1,e.getX(n+2)),e.setX(n+2,s)}return t}class qy{constructor(t,e,n){M(this,"eyes",Ny.clone());M(this,"body");M(this,"wheel",null);M(this,"needle");M(this,"turned",0);M(this,"lastHeading",0);M(this,"flip",new vt);this.left=n;const[s,i]=["hull","wheel"].map(l=>e.shapes.find(h=>h.part===l)),{map:r}=s.material,a=new Ue({map:r,side:Oe,fog:!1});this.body=new ee(s.geometry,a),this.body.matrixAutoUpdate=!1,this.body.visible=!1,i&&(this.wheel=new ee(i.geometry,a),this.wheel.position.copy(i.at),this.body.add(this.wheel));const c=new Be(.002,Qu*.95,.005).translate(0,Qu*.33,0);this.needle=new ee(c,new Ue({color:"#b3261a",fog:!1})),this.needle.position.copy(Oy),this.body.add(this.needle),this.body.traverse(l=>{l.frustumCulled=!1,l.renderOrder=-1}),n&&(this.eyes.z*=-1,this.flip.makeScale(1,1,-1)),t.add(this.body)}frame(t,e,n,s){var a;const i=Math.atan2(Math.sin(n.heading-this.lastHeading),Math.cos(n.heading-this.lastHeading));if(this.lastHeading=n.heading,this.body.visible=e,s>0){const c=Math.abs(n.speed)>.5?K(i/s*Math.sign(n.speed),-1,1):0,l=Math.abs(n.steer)>.02?n.steer:c;this.turned+=(l-this.turned)*(1-Math.exp(-s*9))}if(!e)return;this.body.matrix.multiplyMatrices(t,this.flip),this.body.matrixWorldNeedsUpdate=!0;const r=this.left?-1:1;(a=this.wheel)==null||a.quaternion.setFromAxisAngle(zy,-this.turned*Hy*r),this.needle.quaternion.setFromAxisAngle(By,(Gy+Vy*K(Math.abs(n.speed)/Wy,0,1))*r)}}const on={tracks:!0,pitch:1,loud:1,rough:1,knock:1150,rattle:1,hum:.0034,bump:.017,beat:1,dip:1,back:12,high:4.8},Js={tracks:!1,pitch:1,loud:1.15,rough:.3,knock:1e3,rattle:1,hum:.0022,bump:0,beat:1,dip:.4,back:15.5,high:5.6,rotor:!0},Rr={tracks:!1,pitch:1,loud:1,rough:1,knock:2300,rattle:1,hum:.0018,bump:.013,beat:1,dip:1,back:8.5,high:3.4},mo={...on,pitch:.88,loud:1.12,rough:1.7,knock:860,rattle:1.7,hum:.005,bump:.02,beat:1.08,dip:1.2},hc={...Rr,pitch:.78,loud:1.2,rough:1.3,knock:1500,rattle:1.5,hum:.003,bump:.018,beat:.9,dip:1.5,back:11.5,high:4.6},Yy={patton_m48:on,type59_pk:mo,generals_tank_pk:{...on,pitch:.6,loud:1.35,rough:1.15,knock:620,rattle:1.25,hum:.0042,bump:.009,beat:.55,dip:.5,back:15.5,high:6.2,above:.85,twin:!0},generals_tank_in:{...on,pitch:.55,loud:1.4,rough:1,knock:560,rattle:1.2,hum:.004,bump:.009,beat:.5,dip:.5,back:17,high:6.6,above:.9,twin:!0},generals_tank_cn:{...on,pitch:.62,loud:1.35,rough:1.4,knock:640,rattle:1.5,hum:.0044,bump:.007,beat:.5,dip:.4,back:16,high:6.2,above:.8,twin:!0},generals_tank_af:{...hc,pitch:.66,loud:1.35,rough:1.5,knock:1100,rattle:1.6,hum:.0036,bump:.013,beat:.75,dip:.9,back:15,high:6.4,above:.85},generals_tank_bd:{...on,pitch:.7,loud:1.25,rough:1.1,knock:700,rattle:1.2,hum:.004,bump:.01,beat:.6,dip:.6,back:15.5,high:6.4,above:.85,twin:!0},vijayanta:{...on,pitch:1.34,loud:.92,rough:.7,knock:1500,rattle:.75,hum:.0026,bump:.013,beat:1.15,dip:1.35},centurion:{...on,pitch:.76,loud:1.18,rough:.85,knock:780,rattle:.8,hum:.003,bump:.012,beat:.72,dip:.65},m109_howitzer:{...on,pitch:1.55,loud:.95,rough:.8,knock:1800,rattle:1.1,hum:.0038,bump:.02,beat:.9,dip:1.3},field_artillery_in:{...on,pitch:1.2,loud:.85,rough:1.25,knock:1350,rattle:1.3,hum:.0036,bump:.019,beat:1.05,dip:1.25},cobra_atgm_jeep:{...Rr,pitch:1.18,loud:1.15,rough:1.2,knock:2600,rattle:1.35,hum:.0024,bump:.022,beat:1.3,dip:1.8,back:8.6,high:3.5},ah1_gunship:{...Js,pitch:.85,loud:1.25,dip:.3,back:17.5,high:6.6},chetak_gunship:{...Js,pitch:1.2,loud:1},harbin_gunship:{...Js,pitch:.78,loud:1.3,dip:.3,back:17.5,high:6.6},mi24_gunship:{...Js,pitch:.82,loud:1.25,dip:.3},kamov_gunship:{...Js,pitch:.95,loud:1.2},type59_cn:{...mo,pitch:.9},type62_light:{...mo,pitch:1.12,loud:.95,rough:1.35,beat:1.25,dip:1.5,back:11,high:4.4},type63_mlrs:{...hc,above:.9},captured_t55:{...mo,loud:1.2,rough:1.9,rattle:1.9},technical:{...Rr,pitch:1.1,loud:1.2,rough:1.3,knock:2400,rattle:1.5,hum:.0022,bump:.021,beat:1.25,dip:1.7,back:9,high:3.7,above:.6},zpu_truck:{...hc,above:.3},pt76_amphib:{...on,pitch:1.18,loud:.95,rough:1.3,knock:1e3,rattle:1.4,hum:.0042,bump:.019,beat:1.1,dip:1.5,back:11.5,high:4.5},m24_chaffee:{...on,pitch:1.45,loud:.88,rough:.75,knock:1600,rattle:.9,hum:.0028,bump:.016,beat:1.3,dip:1.5,back:10.5,high:4.2},delta_mortar_carrier:{...on,pitch:1.3,loud:.85,rough:1.1,knock:1500,rattle:1.2,hum:.0032,bump:.018,beat:1.2,dip:1.4,back:10.5,high:4.4,above:.6}},uc={...Rr,loud:0,rattle:0,hum:0,bump:0,dip:0,back:4,high:2,onFoot:!0},td=Rr,xs=o=>Yy[o]??on,jy=14,Ky=10,Zy=.25,Jy=170,Qy=9,tM=2.5,eM=.9,nM=4,us=o=>Math.round(o*10)/10;class iM{constructor(){M(this,"path",[]);M(this,"through",null);M(this,"goal",null);M(this,"ditches",new n0);M(this,"lookAt",0);M(this,"plannedAt",0);M(this,"still",{x:0,y:0,since:0});M(this,"tries",0);M(this,"backUntil",0);M(this,"backs",!1);M(this,"leg",{x:0,y:0});M(this,"near",[])}start(t,e,n){return this.goal=n,this.tries=0,this.backUntil=0,this.backs=!1,this.lookAt=-9,this.still={x:e.x,y:e.y,since:t.state.elapsedTime},this.plan(t,e),this.path.length||this.stop(),this.path.length>0}stop(){this.goal=null,this.path=[],this.through=null}plan(t,e){if(this.plannedAt=t.state.elapsedTime,this.leg={x:e.x,y:e.y},this.ditches.look(t),e.air){this.path=[this.goal];return}const n=i0(t,{x:e.x,y:e.y,half:qc(e),amphibious:!!Gt[e.defId].amphibious,id:e.id},this.goal);this.path=n.path,this.through=n.through}steer(t,e,n=!1){const s=t.state.elapsedTime;if(s-this.lookAt>Zy||s<this.lookAt){this.lookAt=s,this.near=cp(t,e);const v=this.ditches.look(t)&&!e.air,m=!this.backs&&this.path.length>0&&ed(e,this.leg,this.path[0])>Qy;(v||m&&s-this.plannedAt>.4||s-this.plannedAt>2&&this.isShut(t,e))&&this.plan(t,e)}for(Math.hypot(e.x-this.still.x,e.y-this.still.y)>10&&(this.still={x:e.x,y:e.y,since:s});this.path.length>1&&this.isPast(e);)this.leg=this.path.shift();const i=this.path[0];if(!i)return"there";const r=Math.hypot(i.x-e.x,i.y-e.y),a=s-this.still.since;if(this.path.length===1&&(r<(e.air?40:jy)||r<60&&a>1.5))return"there";if(a>tM&&s>this.backUntil){if(++this.tries>nM)return"stuck";this.backUntil=s+eM,this.still={x:e.x,y:e.y,since:s},this.plan(t,e)}const c=Jt(Math.atan2(i.y-e.y,i.x-e.x)-e.angle);if(e.air&&!n){const v=Math.abs(c);return{gas:us(K(1.3-v,.1,1)*K(r/170,.2,1)),turn:us(K(c/.5,-1,1))}}if(e.air||Gt[e.defId].category==="infantry"){const v=e.air?K(r/160,.15,1):1;return{gas:us(Math.cos(c)*v),turn:us(Math.sin(c)*v)}}if(s<this.backUntil)return{gas:-1,turn:0};const l=xs(e.defId).tracks,h=Math.abs(c),u=this.path[1],d=u?Math.abs(Jt(Math.atan2(u.y-i.y,u.x-i.x)-Math.atan2(i.y-e.y,i.x-e.x))):1.6,f=r<45&&d>.5?Math.max(.3,r/60):1;if(!l){this.backs=h>(this.backs?.6:1.2);const v={gas:-1,turn:-Math.sign(c)};if(this.backs&&lp(e,v,this.near)===v)return v}const g=h>.9?l?0:.35:h>.35?.35:f;return{gas:us(g),turn:us(K(c/.3,-1,1))}}isPast(t){const[e,n]=this.path;return Math.hypot(e.x-t.x,e.y-t.y)<Ky?!0:Math.hypot(e.x-t.x,e.y-t.y)<16&&(t.x-e.x)*(n.x-e.x)+(t.y-e.y)*(n.y-e.y)>0}isShut(t,e){if(e.air||Math.hypot(e.x-this.still.x,e.y-this.still.y)<1&&t.state.elapsedTime-this.still.since>1)return!1;const n=qc(e);let s=e,i=Jy;const r=[];for(const l of this.path){const h=Math.hypot(l.x-s.x,l.y-s.y),u=Math.min(1,i/Math.max(1,h));if(r.push([s,{x:s.x+(l.x-s.x)*u,y:s.y+(l.y-s.y)*u}]),(i-=h)<=0)break;s=l}const a=(l,h,u)=>{if(ed(l,h,u)>l.r+l.w+l.h+n)return!1;const d=Math.max(1,Math.ceil(Math.hypot(u.x-h.x,u.y-h.y)/6));for(let f=0;f<=d;f++)if(Ko(l,h.x+(u.x-h.x)*f/d,h.y+(u.y-h.y)*f/d)<n-4)return!0;return!1},c=l=>l.r>5&&Ko(l,e.x,e.y)>n&&r.some(([h,u])=>a(l,h,u));for(const l of pi.parked(t,e.id))if(c(l))return!0;for(const l of pi.steel(t,!1))if(c(l))return!0;return!1}}function cp(o,t,e=160){const n=[];for(const s of[pi.scene(o.state),pi.steel(o,!1)])for(const i of s)Math.abs(i.x-t.x)<e&&Math.abs(i.y-t.y)<e&&n.push(i);return n}function ed(o,t,e){const[n,s]=[e.x-t.x,e.y-t.y],i=K(((o.x-t.x)*n+(o.y-t.y)*s)/Math.max(1e-6,n*n+s*s),0,1);return Math.hypot(o.x-t.x-n*i,o.y-t.y-s*i)}function lp(o,t,e){var l;if(!t.gas&&!t.turn)return t;const n=qc(o),[s,i]=[Math.cos(o.angle),Math.sin(o.angle)];if(Gt[o.defId].category==="infantry"){let[h,u]=[t.gas,t.turn];for(const d of e){const[f,g]=[d.x+K(o.x-d.x,-d.w,d.w)-o.x,d.y+K(o.y-d.y,-d.h,d.h)-o.y],v=Math.hypot(f,g);if(v>d.r+n+2||v<.01)continue;const[m,p]=[(f*s+g*i)/v,(-f*i+g*s)/v],x=h*m+u*p;x>0&&([h,u]=[h-x*m,u-x*p])}return{gas:Math.round(h*50)/50,turn:Math.round(u*50)/50}}if(!t.gas)return t;const r=Math.sign(t.gas),a=Math.abs(((l=o.driven)==null?void 0:l.speed)??0),c=n+6;for(const h of e){const[u,d]=[h.x-o.x,h.y-o.y],f=(u*s+d*i)*r,g=-u*i+d*s;if(f<=0)continue;const v=a*.45+4+c-n;let m=0;for(;m<=v&&Ko(h,o.x+s*r*m,o.y+i*r*m)>=n*.85;)m+=1;if(m>v)continue;const p=t.turn||(r>0?g>0?-1:1:0);return{gas:m-(c-n)<3?0:t.gas*.35,turn:p}}return t}function sM(o,t=1){const e="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return o.replace("#include <lights_lambert_pars_fragment>",`uniform float plain;varying vec3 vBind;vec2 sheen=vec2(0.,8.);
       float hash3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
       float grain3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
         return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
           mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
       ${Bt.lights_lambert_pars_fragment.replace(e,`${e}
         if(sheen.x>0.)reflectedLight.directDiffuse+=irradiance*sheen.x*pow(saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir))),sheen.y);`)}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       float near=plain>.5?0.:1.-smoothstep(7.,16.,vViewPosition.z);
       if(near>0.){
         float w=vPaint.a*255.,h=0.;vec3 b=vBind;
         bool wool=w>60.&&w<140.||w>240.;
         float close=1.-smoothstep(1.6,5.,vViewPosition.z);
         if(wool){
           bool rough=w>100.&&w<140.;
           float q=grain3(b*vec3(26.,17.,26.)),r=grain3(b*vec3(58.,40.,58.)+q*2.);
           h=(abs(q-.5)*.0060+abs(r-.5)*.0030)*(rough?.5:1.);
           diffuseColor.rgb*=1.+near*((q-.5)*.22+(r-.5)*.16);
           if(close>0.){float s=rough?900.:1500.;vec3 t=sin(b*s);float th=(t.x+t.z)*t.y;h+=close*th*(rough?.00022:.00010);diffuseColor.rgb*=1.+close*.05*th;}
         }else if(w>30.&&w<60.){float q=grain3(b*420.);h=close*q*.0004;sheen=vec2(.05*smoothstep(.03,.2,diffuseColor.g),14.);
         }else if(w>142.&&w<156.){
           // Oiled walnut: long streaks along the rifle, which lies like this in the neutral pose (BIND in gait.ts)
           vec3 g=vec3(dot(b,vec3(.7865,-.0983,-.6096)),dot(b,vec3(.6126,0.,.7904)),dot(b,vec3(.0777,.9952,-.0602)));
           float q=grain3(g*vec3(9.,120.,120.)),r=grain3(g*vec3(30.,520.,520.)+q*3.);
           h=close*r*.00012;diffuseColor.rgb*=1.+near*((q-.5)*.75+(r-.5)*.4);sheen=vec2(.13,30.);
         }else if(w>140.&&w<180.){float q=grain3(b*34.),r=grain3(b*150.);h=abs(q-.5)*.0016+close*r*.0005;diffuseColor.rgb*=1.+near*(q-.5)*.35;sheen=vec2(.10*(.5+q),22.);
         }else if(w>180.){float q=grain3(b*60.);diffuseColor.rgb*=1.+near*(q-.5)*.22;sheen=vec2(.22*(.6+.8*q),46.);
         }else if(w<30.){diffuseColor.rgb*=1.+near*(grain3(b*90.)-.5)*.3;}
         sheen.x*=near;
         h*=${t.toFixed(2)};
         vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
         vec3 bent=abs(det)*normal-sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
         if(dot(bent,bent)>1e-18){bent=mix(normal,normalize(bent),near);if(dot(bent,bent)>.01)normal=normalize(bent);}
       }`).replace("#include <opaque_fragment>",`if(!(dot(outgoingLight,vec3(1.))<1e4))outgoingLight=diffuseColor.rgb*.4;
       outgoingLight=min(outgoingLight,vec3(3.));
       #include <opaque_fragment>`)}const Ls={value:0},ia={value:0},sa={value:0},ra={value:0};function rM(o,t,e,n){const s="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return o.replace("#include <lights_lambert_pars_fragment>",`uniform float fine;uniform vec3 skyTone;float gloss=0.;
${t.replace(s,`${s}
       if(fine>.5){float nh=saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
         reflectedLight.directDiffuse+=irradiance*gloss*(pow(nh,36.)*.16+pow(nh,7.)*.03);}`)}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       if(fine>.5){gloss=${e};
       ${n?`vec2 px=dFdx(vMapUv),py=dFdy(vMapUv);float h0=dot(texture2D(map,vMapUv).rgb,vec3(.33));
         vec2 dh=vec2(dot(texture2D(map,vMapUv+px).rgb,vec3(.33))-h0,dot(texture2D(map,vMapUv+py).rgb,vec3(.33))-h0)*.05*exp(-vViewPosition.z*.03);
         vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
         vec3 bent=abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2);if(dot(bent,bent)>1e-20)normal=normalize(mix(normal,normalize(bent),.75));`:""}}`).replace("#include <opaque_fragment>",`if(fine>.5){vec3 to=normalize(vViewPosition);float rim=pow(1.-saturate(dot(normal,to)),4.);
         vec3 seen=reflect(-to,normal);float up=saturate(dot(seen,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*1.5+.2);
         outgoingLight+=skyTone*gloss*up*(.02+.32*rim);}
       #include <opaque_fragment>`)}const ds=32,wn=[{speed:1.28,round:1.437,rows:[[-2,1,7,16,23,27,28,28,25,22,17,13,8,3,0,-2,-2,1,7,16,23,27,28,28,25,22,17,13,8,3,0,-2],[948,945,946,949,952,956,962,966,969,969,966,963,960,958,956,953,948,945,946,949,952,956,962,966,969,969,966,963,960,958,956,953],[22,17,11,3,-4,-11,-18,-22,-24,-26,-27,-28,-28,-28,-27,-26,-22,-17,-11,-3,4,11,18,22,24,26,27,28,28,28,27,26],[-29,-32,-28,-22,-15,-18,-17,-14,-11,-7,-3,2,6,9,13,21,29,32,28,22,15,18,17,14,11,7,3,-2,-6,-9,-13,-21],[17,15,12,6,1,-4,-7,-10,-13,-13,-12,-9,-6,1,9,14,17,15,12,6,1,-4,-7,-10,-13,-13,-12,-9,-6,1,9,14],[-53,-49,-44,-26,-16,-3,15,22,26,27,31,38,43,46,49,54,53,49,44,26,16,3,-15,-22,-26,-27,-31,-38,-43,-46,-49,-54],[35,35,37,39,41,36,28,20,11,2,-7,-15,-22,-27,-32,-34,-35,-35,-37,-39,-41,-36,-28,-20,-11,-2,7,15,22,27,32,34],[14,13,9,1,-6,-9,-10,-9,-10,-10,-9,-4,-1,7,10,13,14,13,9,1,-6,-9,-10,-9,-10,-10,-9,-4,-1,7,10,13],[-18,-17,-17,-17,-17,-15,-12,-8,-4,1,6,9,12,14,15,17,18,17,17,17,17,15,12,8,4,-1,-6,-9,-12,-14,-15,-17],[23,24,22,22,21,20,17,14,11,6,-1,-7,-11,-15,-20,-23,-23,-24,-22,-22,-21,-20,-17,-14,-11,-6,1,7,11,15,20,23],[-3,-3,-4,-1,1,0,-4,-3,3,7,6,5,1,-1,-3,-1,-3,-3,-4,-1,1,0,-4,-3,3,7,6,5,1,-1,-3,-1],[-12,-11,-9,-6,-5,-2,-2,-1,-1,1,3,4,8,9,9,11,12,11,9,6,5,2,2,1,1,-1,-3,-4,-8,-9,-9,-11],[320,308,281,253,222,182,137,92,47,2,-42,-87,-132,-177,-222,-267,-306,-336,-358,-369,-362,-339,-302,-254,-202,-144,-80,-8,70,153,233,295],[112,107,103,100,96,93,92,91,91,90,90,91,91,93,95,99,112,138,165,191,219,246,269,280,276,258,230,197,164,137,121,115],[-86,-82,-78,-81,-81,-78,-76,-74,-73,-72,-71,-70,-69,-68,-67,-67,-69,-73,-78,-82,-85,-85,-82,-76,-72,-69,-71,-72,-74,-79,-84,-87],[-293,-247,-170,-98,-62,-37,-23,-16,-10,-5,0,4,5,12,21,36,61,107,183,306,473,549,635,619,540,443,328,209,101,1,-99,-223]]},{speed:1.75,round:1.728,rows:[[2,7,16,23,29,31,31,28,25,22,18,13,10,6,3,2,2,7,16,23,29,31,31,28,25,22,18,13,10,6,3,2],[943,936,934,935,938,944,952,958,963,964,962,960,958,956,953,949,943,936,934,935,938,944,952,958,963,964,962,960,958,956,953,949],[16,14,11,6,1,-3,-8,-12,-14,-15,-17,-18,-18,-18,-17,-17,-16,-14,-11,-6,-1,3,8,12,14,15,17,18,18,18,17,17],[-79,-80,-76,-69,-61,-63,-61,-52,-44,-32,-18,-4,11,27,46,65,79,80,76,69,61,63,61,52,44,32,18,4,-11,-27,-46,-65],[16,11,8,6,0,-7,-9,-9,-9,-10,-9,-7,-5,1,9,14,16,11,8,6,0,-7,-9,-9,-9,-10,-9,-7,-5,1,9,14],[-65,-63,-54,-36,-17,-4,13,23,26,32,38,45,52,55,59,62,65,63,54,36,17,4,-13,-23,-26,-32,-38,-45,-52,-55,-59,-62],[8,9,12,17,18,13,1,-7,-12,-16,-20,-20,-19,-16,-13,-10,-8,-9,-12,-17,-18,-13,-1,7,12,16,20,20,19,16,13,10],[10,8,4,-4,-4,-4,-2,-4,-6,-7,-7,-4,0,4,8,10,10,8,4,-4,-4,-4,-2,-4,-6,-7,-7,-4,0,4,8,10],[-7,-11,-16,-23,-29,-29,-27,-24,-21,-17,-13,-8,-5,-2,0,3,7,11,16,23,29,29,27,24,21,17,13,8,5,2,0,-3],[18,19,17,9,7,6,5,0,-3,-7,-10,-13,-14,-17,-18,-19,-18,-19,-17,-9,-7,-6,-5,0,3,7,10,13,14,17,18,19],[-1,-5,-8,-6,-10,-14,-12,-6,4,11,14,13,10,7,4,0,-1,-5,-8,-6,-10,-14,-12,-6,4,11,14,13,10,7,4,0],[-8,-9,-6,-6,-5,-9,-12,-14,-12,-10,-7,-2,2,5,7,8,8,9,6,6,5,9,12,14,12,10,7,2,-2,-5,-7,-8],[371,361,331,296,260,206,152,97,43,-11,-65,-119,-173,-222,-266,-311,-356,-394,-417,-420,-405,-373,-329,-276,-216,-149,-73,12,104,199,285,346],[126,118,111,105,97,92,91,91,90,90,92,95,98,108,123,136,148,165,186,209,235,260,278,284,275,254,223,189,157,136,127,128],[-72,-66,-61,-62,-60,-56,-54,-53,-53,-53,-51,-48,-47,-46,-46,-49,-52,-57,-65,-73,-83,-88,-87,-86,-84,-82,-80,-78,-78,-78,-79,-76],[-344,-292,-181,-92,-44,-20,-13,-9,-2,2,9,19,37,57,85,119,168,243,355,524,689,743,736,658,543,425,294,164,31,-82,-191,-291]]},{speed:3.14,round:2.401,rows:[[-2,0,2,2,0,-9,-18,-26,-31,-33,-30,-25,-17,-11,-7,-4,-2,0,2,2,0,-9,-18,-26,-31,-33,-30,-25,-17,-11,-7,-4],[991,982,966,947,930,914,905,905,911,923,941,959,975,987,994,995,991,982,966,947,930,914,905,905,911,923,941,959,975,987,994,995],[4,4,3,2,-2,-7,-9,-9,-9,-9,-8,-5,-2,-1,-2,-3,-4,-4,-3,-2,2,7,9,9,9,9,8,5,2,1,2,3],[26,30,42,49,51,46,42,36,34,30,17,1,-17,-27,-30,-27,-26,-30,-42,-49,-51,-46,-42,-36,-34,-30,-17,-1,17,27,30,27],[13,5,-7,-17,-23,-22,-15,-7,-1,3,5,9,9,13,16,17,13,5,-7,-17,-23,-22,-15,-7,-1,3,5,9,9,13,16,17],[-39,-36,-29,-24,-9,24,30,29,32,37,37,31,27,25,31,36,39,36,29,24,9,-24,-30,-29,-32,-37,-37,-31,-27,-25,-31,-36],[111,110,106,99,86,72,58,36,8,-21,-46,-65,-82,-97,-106,-111,-111,-110,-106,-99,-86,-72,-58,-36,-8,21,46,65,82,97,106,111],[-14,-11,-9,-6,1,8,15,20,21,17,14,4,-7,-14,-20,-19,-14,-11,-9,-6,1,8,15,20,21,17,14,4,-7,-14,-20,-19],[2,-2,-8,-11,-16,-20,-24,-23,-24,-22,-20,-17,-13,-10,-6,-4,-2,2,8,11,16,20,24,23,24,22,20,17,13,10,6,4],[73,72,69,64,55,43,32,21,8,-5,-20,-34,-48,-57,-65,-70,-73,-72,-69,-64,-55,-43,-32,-21,-8,5,20,34,48,57,65,70],[-3,-5,-5,-2,0,1,0,-2,-2,-1,0,1,3,5,6,3,-3,-5,-5,-2,0,1,0,-2,-2,-1,0,1,3,5,6,3],[7,8,8,9,9,10,7,4,1,-2,-3,-4,-4,-6,-6,-6,-7,-8,-8,-9,-9,-10,-7,-4,-1,2,3,4,4,6,6,6],[213,203,166,110,35,-40,-115,-190,-260,-320,-370,-410,-441,-469,-496,-518,-529,-528,-514,-486,-447,-398,-346,-295,-244,-190,-130,-62,12,86,150,195],[139,128,113,98,91,90,92,98,113,142,172,198,222,248,279,311,343,372,399,420,432,433,423,404,375,339,298,256,217,186,165,150],[-39,-29,-19,-8,-1,6,7,8,6,2,-7,-18,-33,-50,-64,-79,-92,-103,-108,-109,-106,-104,-100,-96,-91,-84,-78,-71,-65,-60,-55,-48],[-109,-82,-49,-40,-18,-5,5,30,73,143,241,359,479,564,594,601,618,636,664,688,715,724,747,735,638,521,398,281,160,59,-18,-77]]},{speed:4.57,round:2.973,rows:[[-29,-33,-36,-41,-47,-56,-66,-74,-80,-79,-74,-65,-54,-43,-36,-32,-29,-33,-36,-41,-47,-56,-66,-74,-80,-79,-74,-65,-54,-43,-36,-32],[840,838,836,831,826,821,816,812,811,814,821,830,837,842,844,844,840,838,836,831,826,821,816,812,811,814,821,830,837,842,844,844],[25,26,25,20,13,5,-1,-5,-8,-11,-13,-15,-16,-18,-20,-23,-25,-26,-25,-20,-13,-5,1,5,8,11,13,15,16,18,20,23],[5,15,26,38,51,60,65,66,63,59,53,43,32,21,11,3,-5,-15,-26,-38,-51,-60,-65,-66,-63,-59,-53,-43,-32,-21,-11,-3],[3,-1,-8,-16,-21,-19,-12,-3,5,12,15,14,11,8,6,5,3,-1,-8,-16,-21,-19,-12,-3,5,12,15,14,11,8,6,5],[-80,-78,-65,-39,-7,22,43,55,61,63,63,64,65,68,74,79,80,78,65,39,7,-22,-43,-55,-61,-63,-63,-64,-65,-68,-74,-79],[90,90,87,82,77,71,66,58,44,24,0,-25,-47,-65,-79,-87,-90,-90,-87,-82,-77,-71,-66,-58,-44,-24,0,25,47,65,79,87],[-11,-3,5,11,16,17,16,13,9,4,-3,-9,-14,-18,-18,-15,-11,-3,5,11,16,17,16,13,9,4,-3,-9,-14,-18,-18,-15],[-1,-4,-9,-13,-16,-18,-19,-19,-17,-16,-15,-14,-13,-12,-9,-4,1,4,9,13,16,18,19,19,17,16,15,14,13,12,9,4],[25,24,23,21,17,12,6,0,-4,-7,-10,-12,-15,-18,-21,-23,-25,-24,-23,-21,-17,-12,-6,0,4,7,10,12,15,18,21,23],[4,0,-3,-6,-7,-7,-3,0,2,1,-1,-2,1,5,8,7,4,0,-3,-6,-7,-7,-3,0,2,1,-1,-2,1,5,8,7],[-1,1,1,1,2,4,6,9,11,12,13,12,10,8,5,2,1,-1,-1,-1,-2,-4,-6,-9,-11,-12,-13,-12,-10,-8,-5,-2],[261,242,192,120,34,-58,-151,-244,-335,-421,-500,-570,-626,-670,-704,-725,-730,-715,-683,-635,-578,-516,-453,-388,-320,-245,-163,-73,22,113,190,242],[144,136,128,115,100,92,92,97,112,139,163,185,209,238,276,321,367,408,440,459,463,453,430,396,354,308,261,219,185,163,152,148],[-73,-63,-50,-37,-27,-24,-25,-27,-30,-35,-45,-61,-82,-103,-118,-126,-130,-131,-130,-129,-127,-125,-121,-118,-113,-108,-102,-96,-91,-87,-83,-79],[-207,-186,-141,-93,-55,-26,0,28,64,115,189,314,505,674,751,789,739,652,598,591,621,683,770,794,671,529,386,247,114,-8,-113,-183]]}],Ds=15,[nd,oM,aM,cM,hp,lM,up,hM,uM,dM,fM,pM,mM,oa,xh]=Array.from({length:Ds},(o,t)=>t),zl=.43,[gM,vM]=[.29,.27],pr=1.08,xe=Math.PI/180,se=(o,t,e)=>[zt(o[0],t[0],e),zt(o[1],t[1],e),zt(o[2],t[2],e)],Ol=(o,t,e)=>({at:se(o.at,t.at,e),pitch:zt(o.pitch,t.pitch,e),yaw:zt(o.yaw,t.yaw,e),knee:se(o.knee,t.knee,e)});function In(o,t,e){return e<=0?o:e>=1?t:{hip:se(o.hip,t.hip,e),pelvis:se(o.pelvis,t.pelvis,e),chest:se(o.chest,t.chest,e),head:se(o.head,t.head,e),neck:zt(o.neck,t.neck,e),feet:[Ol(o.feet[0],t.feet[0],e),Ol(o.feet[1],t.feet[1],e)],gun:se(o.gun,t.gun,e),aim:se(o.aim,t.aim,e),up:se(o.up,t.up,e),elbows:[se(o.elbows[0],t.elbows[0],e),se(o.elbows[1],t.elbows[1],e)],free:zt(o.free,t.free,e),hand:se(o.hand,t.hand,e),right:o.right&&t.right?{free:zt(o.right.free,t.right.free,e),hand:se(o.right.hand,t.right.hand,e)}:t.right??o.right,grip:o.grip&&t.grip?[se(o.grip[0],t.grip[0],e),se(o.grip[1],t.grip[1],e)]:t.grip??o.grip}}const id=new vt,Ui=new vt;function Oi(o,[t,e,n]){return o.makeRotationY(t*xe).multiply(id.makeRotationZ(-e*xe)).multiply(id.makeRotationX(n*xe))}const je=new A;function Xe(o,t,e,n=!1){return je.set(...e).applyMatrix4(Oi(Ui,t)),n?[je.x,je.y,je.z]:[je.x+o[0],je.y+o[1],je.z+o[2]]}const le=(o,t=0,e=0,n)=>{const s=o[2]<0?-1:1,[i,r]=[Math.cos(e*xe),Math.sin(e*xe)];return{at:o,pitch:t,yaw:e,knee:n??[i+s*.12*r,0,s*.12*i-r]}},_h=o=>[Xe([0,0,0],o,[-.25,-.75,-.75],!0),Xe([0,0,0],o,[-.25,-.75,.75],!0)];function aa(o,t,e,n){const{hip:s,chest:i}=o;return{...o,neck:.015,gun:Xe(s,i,t.hold==="mortar"?[.17,.34,.2]:t.tube?[.22,.36,.19]:e),aim:t.hold==="mortar"?[1,.26,-.1]:t.tube?[1,.5,-.12]:Xe(s,i,n,!0),up:[0,1,0],elbows:_h(i),free:0,hand:[0,0,0]}}const xM={hip:[0,.955,0],pelvis:[0,0,0],chest:[0,0,0],head:[0,0,0],neck:.015,feet:[le([.06,.1,-.15]),le([.06,.1,.15])],gun:[.31,1.155,.17],aim:[.8,-.1,-.62],up:[0,1,0],elbows:_h([0,0,0]),free:0,hand:[0,0,0]},sd=o=>aa({hip:[0,.955,0],pelvis:[-6,.5,0],chest:[-10,3,0],head:[0,2,0],feet:[le([.05,.09,-.15],0,16),le([-.05,.09,.15],0,-22)]},o,[.2,.17,.15],[.8,-.16,-.62]);function Bl(o,t,e){const n=t?[-.05-.012*e,.5,.02]:[-.02-.015*e,.9,0],s=o.tube?4-4*e:t?10-4*e:7-4*e,i=[o.tube?-14:-38,s,0],[r,a]=Xe(n,i,[.1,.44,.16]);return{hip:n,chest:i,pelvis:[o.tube?-14:-20,s*.4,0],head:[-4,4,o.tube?-5:-14],neck:.015,feet:t?[le([.3,.09,-.12],0,4),le([-.42,.13,.13],62,-6,[1,-1.2,.02])]:[le([.27,.09,-.13],0,2),le([-.24,.1,.16],6,-38)],gun:o.tube?[r+.13-.03*e,a-.02,.17]:[r+.335-.045*e,a+.045,.055],aim:o.tube?[1,(o.fore[0]>0?.55:.035)+.05*e,0]:[1,.05*e,-.017],up:[0,1,0],elbows:o.tube?[[.1,-1,-.6],[.1,-1,.6]]:_h(i),free:0,hand:[0,0,0]}}function dp(o,t,e){const{hip:n,chest:s}=o,i=t*zt(.42,.6,e),r=Xe(n,s,[.05+i,-.115+.12*e+Math.abs(i)*.25,.27-.04*e]),a=Xe(n,[s[0]*.5,0,0],[.02-t*.16,-.1+Math.abs(t)*.02,-.33]),c=-t*.25;return{...o,gun:r,aim:[-.25+i*1.6+.4*e,-1,0],up:[1,-.25+i*1.6+.4*e,0],elbows:[[-1,0,-.4],[-1,0,.4]],free:1,hand:a,grip:[[c,-1,0],[1,c,0]]}}const _M=()=>dp({hip:[0,.955,0],pelvis:[-6,.5,0],chest:[-8,2,0],head:[0,3,0],neck:.015,feet:[le([.05,.09,-.15],0,16),le([-.05,.09,.15],0,-22)]},0,0);function yM(o){const t=Math.sin(o*3.1)*at(Math.sin(o*.6)+.75,0,.3),e=.35+.42*t;return{hip:[-.1,.47,.02],pelvis:[-4,26,0],chest:[-12+5*t,47,4],head:[4,26,0],neck:.015,feet:[le([.27,.09,-.17],0,10),le([-.45,.13,.13],62,-6,[1,-1.2,.02])],gun:[.52-.05*t,.19,.1+.1*t],aim:[.35*Math.sin(e)+.3,-1,-.2],up:[Math.cos(e),.12,-Math.sin(e)],elbows:[[-.3,.2,-1],[-.6,.1,1]],free:1,hand:[.2,.27,-.42],grip:[[0,-1,0],[1,0,0]]}}const dc={high:.8,down:.596,wide:.285};function yh(o,t){const e=dc.high-(1-t)*dc.down,n=.02+.16*(1-t);return o.gun=[n-.03*pr,e,dc.wide+.004],o.gun[0]+=.06,o.aim=[0,-1,0],o.up=[1,0,0],o.hand=[n+.035,e,-.285-.004],o.free=1,o.grip=[[0,-1,0],[1,0,0]],o}const Hl=(o,t)=>yh({...o,gun:[0,0,0],aim:[0,-1,0],up:[1,0,0],elbows:[[-1,0,-.5],[-1,0,.5]],free:1,hand:[0,0,0]},t);function MM(o){const t=Hl({hip:[-.01,.95,0],pelvis:[0,2,0],chest:[0,4,0],head:[0,3,0],neck:.015,feet:[le([.06,.09,-.13],0,8),le([-.05,.09,.13],0,-10)]},o),e=Hl({hip:[-.17,.47,0],pelvis:[0,20,0],chest:[0,37,0],head:[0,-12,0],neck:.015,feet:[le([.18,.09,-.15],0,6),le([-.38,.13,.14],58,-6,[1,-.5,.05])]},o);return yh(In(t,e,1-o),o)}function wM(o,t){const e=72*xe,n=[Math.cos(e),Math.sin(e),0],s=[-n[1],n[0],0],i=[.46,.53-.012*t,.1],r=[.572,1.17,.1],[a,c]=[[.2,.42,-.34],[.24,.96,-.3]],l=at(o,.35,.72),h=at(o,.84,.95),u=[r[0]-.07+n[0]*.12,r[1]+.05,r[2]-.07],d=o<.12?se(u,c,at(o,0,.1)):h>0?se(u,[u[0],u[1]-.09,u[2]-.02],h):l>0?se(a,u,l):se(c,a,at(o,.12,.33)),f=Math.max(l,1-at(o,0,.12));return{hip:[-.07,.5+.05*f,0],pelvis:[-10,8,0],chest:[-16-14*f,15+9*f,0],head:[4,6-14*f+12*t,-4],neck:.015,feet:[le([.24,.09,-.24],0,14,[1,0,-.5]),le([-.46,.13,.16],62,-6,[1,-1.2,.02])],gun:i,aim:n,up:s,elbows:[[-.3,-.5,-1],[-.6,-.5,.8]],free:1,hand:d,grip:[[.75,.1,.5],[n[0]*.6,1,0]]}}const rd=[.33,.93];function od(o,t){const e=[-.2-.012*t,.155,0],n=[-7,74-2*t,0],[s,i]=Xe(e,n,[-.03,.49,0]);return{hip:e,chest:n,pelvis:[4,n[1]*1.12,0],head:[-4,4,-14],neck:-.03,feet:[le([-.98,.1,-.25],150,22,[0,-.4,-1]),le([-.99,.1,.2],152,-20,[0,-.4,1])],gun:[s+(o.tube?.16:.235)-.04*t,i+(o.tube?.03:.075),o.tube?.17:.055],aim:[1,-.017+.07*t,-.017],up:[0,1,0],elbows:[[-.1,-1,-.55],[-.1,-1,.55]],free:0,hand:[0,0,0]}}function fp(o){let t=0;for(;t<wn.length-2&&o>wn[t+1].speed;)t++;return[t,K((o-wn[t].speed)/(wn[t+1].speed-wn[t].speed),0,1)]}function pp(o,t=0,e=0){const[n,s]=fp(o),{speed:i,round:r}=wn[0],a=wn[wn.length-1].speed,c=zt(wn[n].round,wn[n+1].round,s)+Math.max(0,o-a)*.42;return(o<i?r*zt(.45,1,o/i):c)*(1-.3*Math.abs(Math.sin(t*xe)))*(1-.22*e)}function mr(o,t,e){const[n,s]=fp(o);t=(t-Math.floor(t))*ds;const i=Math.floor(t),r=t-i,[a,c,l,h]=[((2-r)*r-1)*r*.5,((3*r-5)*r*r+2)*.5,((4-3*r)*r+1)*r*.5,(r-1)*r*r*.5],u=g=>g[(i+ds-1)%ds]*a+g[i%ds]*c+g[(i+1)%ds]*l+g[(i+2)%ds]*h,[d,f]=[wn[n],wn[n+1]];for(let g=0;g<d.rows.length;g++){const[v,m]=g===12?[u(d.rows[g])/d.round,u(f.rows[g])/f.round]:[u(d.rows[g]),u(f.rows[g])];e[g]=zt(v,m,s)/(g<3||g>11&&g<15?1e3:10)}return e}const[Cn,ca,ad]=[[],[],[]],bM=.07;function SM(o,t,{speed:e,legs:n,back:s},i){const r=at(e,1.8,3.4)*(1-.4*s),a=at(e,3.2,6),c=pp(e,n,s),l=at(e,0,1.2);mr(e,t,Cn),mr(e,t+.5,ca),mr(e,t-bM*(s?-1:1),ad);const[h,u]=[Math.cos(n*xe),Math.sin(n*xe)],d=(b,E)=>[b*h+E*u,E*h-b*u],f=(zt(3,9,r)+7*a)*(1-1.2*s)*h,g=n*.72,v=b=>{const[E,I]=d(b[0],b[2]);return[[E,zt(.945,b[1],zt(.5,1,l))-.012,I],[n*.16*(1-i)+b[6]*zt(1.1,.75,r),f+b[7],b[8]+Math.sin(n*xe)*4*r]]},[m,p]=v(Cn),x=[Cn,ca].map((b,E)=>{const I=E?1:-1,[U,O]=d(b[12]*c,(E?-1:1)*b[14]),H=zt(.55,1,l);return le([U,.09+(b[13]-.09)*H,O+Math.abs(u)*I*.03],b[15]*H*(1-.35*s),g-I*6)}),y={hip:m,pelvis:[g+Cn[3],f*.55+Cn[4],Cn[5]],chest:p,head:[Cn[9]*.35,zt(1,4,r)+Cn[10]*.4,Cn[11]*.4],feet:x};if(o.hold==="tools")return dp({...y,neck:.015},(x[0].at[0]-x[1].at[0])*.5,r);if(o.hold==="litter")return Hl({...y,neck:.015,chest:[p[0]*.4,p[1]*.6+3,p[2]*.6]},1);const[_,w]=v(ad),S=se([.7,-.02,-.68],[.62,.34,-.7],r),C=aa(y,o,[.2,zt(.15,.18,r),.135],S);if(o.tube||(C.gun=Xe([_[0],zt(m[1],_[1],.75),_[2]],w,[.2,zt(.15,.18,r),.135]),C.aim=Xe(m,[w[0]*1.25,w[1],w[2]*1.6],S,!0)),i<=0)return C;const P=Bl(o,!1,0);return{...In(C,P,i),feet:x,hip:m,pelvis:C.pelvis,gun:se(C.gun,[P.gun[0],P.gun[1]+m[1]-.9,P.gun[2]],i)}}const mp=o=>.8+K(o-.85,0,3)*.22,fc=.41,EM=3;function TM(o,t,{speed:e,legs:n}){const s=n*xe,i=Math.sin(2*Math.PI*t),r=Math.sin(4*Math.PI*(t-.06)),a=.03*r,c=[-.2+a*Math.cos(s),.168+.014*Math.cos(4*Math.PI*(t-.2)),.03*i-a*Math.sin(s)],l=[-12*i,70-2.5*r,8*Math.sin(2*Math.PI*(t-.06))],h=fc/mp(e),u=_=>{if(_-=Math.floor(_),_<h)return[.5-_/h,0];const w=(_-h)/(1-h);return[-.5+w*w*(3-2*w),Math.sin(Math.PI*w)]},d=_=>[_*Math.cos(s),-_*Math.sin(s)],f=(_,w)=>{const[S,C]=u(w),[P,b]=d(S*fc);return[.23+P,.05+.06*C,_*(.27+.03*C)+b*.6]},g=(_,w)=>{const[S,C]=u(w),[P,b]=d(S*fc*1.15),E=S+.5;return le([-.75+P,.09+.03*C,_*(.17+.13*E)+b*.6],116+32*(1-E),-_*zt(12,52,E),[.15,-.16,_])},[v,m]=[f(-1,t),f(1,t+.5)],p=[.42+(m[0]-.23)*.6,m[1]+.085,.13+.02*i],x=[.53+(v[0]-.23)*.6,v[1]+.1,-.2],y=(_,w)=>{const S=Xe(c,l,[0,.415,w*.185]);return[_[0]-S[0],_[1]-S[1],_[2]-S[2]]};return{hip:c,chest:l,pelvis:[13*i,81,10*Math.sin(2*Math.PI*(t+.05))],head:[6*i,-4+2.5*r,-5*i],neck:-.03,feet:[g(-1,t+.5),g(1,t)],gun:o.tube?[m[0]+.24,m[1]+.07,.2]:p,aim:o.tube?[1,.06,-.2]:[x[0]-p[0],x[1]-p[1],x[2]-p[2]],up:[.1,1,0],elbows:[y(v,-1),y(m,1)],free:0,hand:[0,0,0]}}const Zn=1.15,AM=1.7,RM=.95;function cd(o,t){const e=o.length;t=(t-Math.floor(t))*e;const n=Math.floor(t),s=t-n,[i,r,a,c]=[((2-s)*s-1)*s*.5,((3*s-5)*s*s+2)*.5,((4-3*s)*s+1)*s*.5,(s-1)*s*s*.5];return o[0].map((l,h)=>o[(n+e-1)%e][h]*i+o[n%e][h]*r+o[(n+1)%e][h]*a+o[(n+2)%e][h]*c)}const CM=[[.6,-.02,.08],[.59,-.04,.17],[.47,-.08,.44],[.24,-.2,.5],[.16,-.25,.25],[.26,-.08,.1],[.45,.05,.07],[.58,.04,.07]],PM=[[-1.2,-.36,.09,158,5],[-1.2,-.37,.09,158,5],[-1.18,-.38,.1,155,5],[-1.08,-.4,.13,146,10],[-.84,-.42,.2,122,25],[-.73,-.42,.28,98,48],[-.92,-.44,.5,112,40],[-1.13,-.4,.28,146,12]];function gp(o,t,e){const{hip:n,chest:s}=o;return{...o,gun:Xe(n,s,vp),aim:Xe(n,s,[.2,1,.3],!0),up:Xe(n,s,[-1,0,0],!0),elbows:e,free:1,hand:t[0],right:{free:1,hand:t[1]}}}const vp=[-.25,.16,.13];function IM(o){const t=Math.max(0,Math.sin(2*Math.PI*(o-.28))),e=[0,70-11*t,0],n=[-1,1].map(i=>{const[r,a,c]=cd(CM,o);return[r,Zn+a,i*c]}),s=[-1,1].map(i=>{const[r,a,c,l,h]=cd(PM,o);return le([r,Zn+a,i*c],l,-i*h,[.1,-.8,i*.7])});return gp({hip:[-.36,Zn-.19-.02*t,0],chest:e,pelvis:[0,78-5*t,0],head:[0,3-7*t,0],neck:-.02,feet:s},n,[[-.2,.25,-1],[-.2,.25,1]])}function LM(o){const t=2*Math.PI*o,e=.018*Math.sin(2*t),n=[-1,1].map(i=>[.27+.05*Math.cos(t),Zn-.2+.03*Math.sin(2*t),i*(.36+.13*Math.sin(t))]),s=[-1,1].map(i=>{const r=i*t+(i>0?Math.PI:0);return le([-.1+.15*Math.cos(r),Zn-1.08+.05*Math.sin(r),i*(.2+.09*Math.sin(r))],35,-i*20,[1,0,i*.45])});return gp({hip:[-.06,Zn-.35+e,0],chest:[3*Math.sin(t),11,0],pelvis:[0,14,0],head:[6*Math.sin(t*.5),-3,0],neck:.01,feet:s},n,[[-.3,-.7,-.8],[-.3,-.7,.8]])}function DM(o,t,e){if(e>=1)return t;const n=In(o,t,at(e,0,1)),s=Math.sin(Math.PI*at(e,0,.7)),i=at(e,0,.7),{hip:r,chest:a}=n,c=Xe(r,a,vp);n.gun=se(o.gun,c,i),n.gun=[n.gun[0],n.gun[1]+.22*s,n.gun[2]+.24*s],n.aim=se(o.aim,Xe(r,a,[.2,1,.3],!0),i),n.up=se(o.up,Xe(r,a,[-1,0,0],!0),i),n.free=Math.max(o.free,at(e,0,.45)),n.right={free:at(e,0,.5),hand:t.right.hand};const l=Math.min(1,1.6*Math.sin(Math.PI*e));return n.elbows=[se(n.elbows[0],[-.35,-.5,-.9],l),se(n.elbows[1],[-.6,-.3,.9],l)],n}const Qs=o=>Jt(o*xe)/xe,[ai,pc,yn,ws,Ge,xp,ur,gr,vr]=Array.from({length:9},()=>new A),go=new A,[vo,UM]=[new vt,new vt];function ld(o,t,e,n){Ge.subVectors(t,o);const s=Math.min(Ge.length(),(e+n)*.995);Ge.normalize(),t.copy(o).addScaledVector(Ge,s);const i=(e*e-n*n+s*s)/(2*s),r=Math.sqrt(Math.max(0,e*e-i*i));xp.crossVectors(Ge,ws).normalize(),ws.addScaledVector(Ge,-ws.dot(Ge)).normalize(),ur.copy(o).addScaledVector(Ge,i).addScaledVector(ws,r)}function xo(o,t,e){return Ge.subVectors(e,t).normalize(),gr.crossVectors(xp,Ge).normalize(),vr.crossVectors(Ge,gr),o.makeBasis(Ge,gr,vr).setPosition(t)}function Gl(o,t,e){return Ge.set(...t).normalize(),vr.crossVectors(Ge,gr.set(...e)).normalize(),o.makeBasis(Ge,gr.crossVectors(vr,Ge),vr)}function _p(o,t,e){var n,s;Oi(e[nd],o.pelvis).setPosition(...o.hip),Oi(vo,o.chest).setPosition(...o.hip),e[oM].copy(vo),Oi(e[aM],o.head).setPosition(je.set(o.neck,.49,0).applyMatrix4(vo)),Gl(e[oa],o.aim,o.up).setPosition(...o.gun);for(const[i,r]of[-1,1].entries()){const a=o.feet[i];pc.set(0,-.03,r*.095).applyMatrix4(e[nd]),yn.set(...a.at),ws.set(...a.knee),ld(pc,yn,zl,zl),xo(e[i?fM:hM],pc,ur),xo(e[i?pM:uM],ur,yn),Oi(e[i?mM:dM],[a.yaw,a.pitch,0]).setPosition(yn),go.set(0,.415,r*.185).applyMatrix4(vo),i?ai.set(-.012,-.03,0):ai.set(t.fore[0],t.fore[2],-t.fore[1]),ai.multiplyScalar(pr).applyMatrix4(e[oa]),i?o.right&&ai.lerp(je.set(...o.right.hand),o.right.free):(ai.lerp(je.set(...o.hand),o.free),Gl(e[xh],se(o.aim,((n=o.grip)==null?void 0:n[0])??[1,0,.1],o.free),se(o.up,((s=o.grip)==null?void 0:s[1])??[0,1,0],o.free)).setPosition(ai)),yn.copy(ai).addScaledVector(Ge.subVectors(ai,go).normalize(),-.05),ws.set(...o.elbows[i]),ld(go,yn,gM,vM),xo(e[i?lM:cM],go,ur),xo(e[i?up:hp],ur,yn)}}const yp=()=>Array.from({length:Ds},()=>new vt),mc=yp();class gc{constructor(t=0,e=8){M(this,"speed",0);this.at=t,this.quick=e}go(t,e){for(let n=Math.min(e,.25);n>0;n-=1/60){const s=Math.min(n,.016666666666666666);this.speed+=((t-this.at)*this.quick*this.quick-2*this.quick*this.speed)*s,this.at+=this.speed*s}return this.at}}const hd=()=>({x:0,z:0,yaw:0,high:0,pitch:0,from:[0,0,0],step:-1}),tr=5;class Vl{constructor(t,e=Math.random()){M(this,"speed",0);M(this,"crawls",0);M(this,"legs",0);M(this,"backwards",!1);M(this,"back",0);M(this,"go",0);M(this,"low",0);M(this,"knee",0);M(this,"water",0);M(this,"stroke");M(this,"treads");M(this,"aims",0);M(this,"load",0);M(this,"lift",1);M(this,"started",!1);M(this,"was",{x:0,z:0});M(this,"push",{x:new gc(0,9),z:new gc(0,7)});M(this,"look",new gc(0,7));M(this,"feet",[hd(),hd()]);M(this,"clock");M(this,"own");M(this,"home");M(this,"shell",new vt);M(this,"rows",new Float32Array(Ds*12));this.rig=t,this.phase=e,this.home=Mp(t),this.own=e,this.clock=e*40,this.stroke=this.treads=e}step(t,e,n=!0){const s=K(t.tempo,.4,1.5),i=e/s,r=t.speed*s,a=d=>this.started?1-Math.exp(-i*d):1,c=(d,f,g)=>this.started?d+K(f-d,-i/g,i/g):f,l=r>.25;if(this.clock+=i,this.speed+=((l?r:0)-this.speed)*a(9),this.crawls+=(this.speed-this.crawls)*a(2),l){this.backwards=Math.abs(t.way)>(this.backwards?80:105);const d=this.backwards?Qs(t.way+180):t.way;this.legs+=(d-this.legs)*(this.go<.05?1:a(8))}if(this.back=c(this.back,this.backwards?1:0,.3),l&&this.go===0&&this.low<.3&&this.setOff(),this.go=c(this.go,l?1:0,.28),this.low=c(this.low,t.low?1:0,t.low?.95:1.05),this.knee=c(this.knee,t.kneels&&!l?1:0,.5),this.load=t.load??0,this.lift=t.lift??1,this.aims=c(this.aims,t.aims&&!t.swims?1:0,.26),this.water=c(this.water,t.swims?1:0,1.05),this.water>0){const d=this.stroke+Math.min(t.gone/AM,i*RM);this.stroke=d-Math.floor(d),this.treads=(this.treads+i*.62)%2}this.weigh(t,r,i);const h=at(this.low,.3,.7),u=Math.min(t.gone/zt(pp(this.speed,this.legs,this.back),mp(this.crawls),h),i*zt(3.6,EM,h));this.phase+=this.backwards?-u:u,this.phase-=Math.floor(this.phase),this.stay(t,l,i),(n||!this.started)&&this.pose(t.kick),this.started=!0}setOff(){const[t,e]=this.feet;let[n,s]=[this.phase,1/0];for(let i=0;i<16;i++){const r=mr(1.28,i/16,Cn)[12]-mr(1.28,i/16+.5,ca)[12],a=Math.abs(r*.7-(t.x-e.x))+(Cn[13]>.12&&t.x>e.x?.3:0)+(ca[13]>.12&&e.x>t.x?.3:0);a<s&&([n,s]=[i/16,a])}this.started&&(this.phase=n+(this.own-.5)*.22+1)}weigh(t,e,n){const s=t.way*xe,i={x:Math.cos(s)*e,z:-Math.sin(s)*e},[r,a]=[Math.cos(t.turned*xe),Math.sin(t.turned*xe)],{was:c,push:l}=this;[c.x,c.z]=[c.x*r-c.z*a,c.z*r+c.x*a],this.started||Object.assign(c,i);const h=1-Math.exp(-n*5),[u,d]=[(i.x-c.x)*5,(i.z-c.z)*5];c.x+=(i.x-c.x)*h,c.z+=(i.z-c.z)*h,l.x.go(K(u,-tr,tr),n),l.z.go(K(d,-tr,tr)*.7,n),this.look.go(n>0?K(t.turned/n*.16,-32,32):0,n)}stay(t,e,n){const s=t.way*xe,[i,r]=[Math.cos(s)*t.gone,-Math.sin(s)*t.gone],[a,c]=[Math.cos(t.turned*xe),Math.sin(t.turned*xe)],l=(d,f)=>[(d-i)*a-(f-r)*c,(f-r)*a+(d-i)*c],h=this.stands(0).feet;if(!this.started)for(const d of[0,1])Object.assign(this.feet[d],{x:h[d].at[0],z:h[d].at[2],yaw:h[d].yaw});const u=[0,1].map(d=>{const f=this.feet[d];return[f.x,f.z]=l(f.x,f.z),f.yaw=Qs(f.yaw-t.turned),f.step>=0&&([f.from[0],f.from[1],f.from[2]]=[...l(f.from[0],f.from[1]),Qs(f.from[2]-t.turned)]),f.high*=Math.exp(-n*9),f.pitch*=Math.exp(-n*9),Math.hypot(h[d].at[0]-f.x,h[d].at[2]-f.z)+Math.abs(Qs(h[d].yaw-f.yaw))/200});if(e)return void this.feet.forEach(d=>d.step=-1);for(const d of[0,1]){const[f,g]=[this.feet[d],h[d]];if(f.step<0&&this.feet[1-d].step<0&&u[d]>.09&&u[d]>=u[1-d]&&(f.step=0,f.from=[f.x,f.z,f.yaw]),f.step<0)continue;f.step=Math.min(1,f.step+n/zt(.36,.24,at(u[d],.2,.7)));const v=at(f.step,0,1);[f.x,f.z]=[zt(f.from[0],g.at[0],v),zt(f.from[1],g.at[2],v)],f.yaw=f.from[2]+Qs(g.yaw-f.from[2])*v,f.step>=1&&(f.step=-1)}}stands(t){const{rig:e}=this,n=at(this.knee,0,1);return e.hold==="tools"?In(_M(),yM(this.clock),n):e.hold==="litter"?MM(this.lift):e.hold==="mortar"?In(sd(e),wM(this.load,t),n):In(In(sd(e),Bl(e,!1,t),at(this.aims,0,1)),Bl(e,!0,t),n)}get stood(){return this.rig.hold==="mortar"?at(this.knee,.55,1)*(1-this.go):0}get bomb(){return this.stood>.95&&this.load>rd[0]&&this.load<rd[1]?this.shell:null}alive(t,e){if(e<=0)return t;const n=this.clock,s=e*(1-.75*Math.max(this.aims,this.knee)),i=Math.sin(n*1.55),r=Math.sin(n*.43)+.5*Math.sin(n*.27+2),a=at(Math.sin(n*.37+1)+.6*Math.sin(n*.83),.5,1.2)-at(-Math.sin(n*.31)-.6*Math.sin(n*.71+2),.6,1.2);return t.hip=[t.hip[0]+.004*r*s,t.hip[1]-.004*Math.abs(r)*s,t.hip[2]+.016*r*s],t.pelvis=[t.pelvis[0],t.pelvis[1],t.pelvis[2]-1.6*r*s],t.chest=[t.chest[0]+1.2*Math.sin(n*.36+3)*s,t.chest[1]-.9*i*e*(1-.6*this.aims),t.chest[2]+1.1*r*s],t.gun=[t.gun[0]+.004*r*s,t.gun[1]+.005*i*e*(1-.6*this.aims),t.gun[2]+.014*r*s],t.head=[t.head[0]+24*a*s,t.head[1]+.8*i*s,t.head[2]],t}pose(t){const{rig:e,phase:n}=this,s={speed:Math.max(this.speed,.4),legs:this.legs,back:this.back},i=at(this.go,0,1);let r=null;const a=this.water<1;if(a&&this.low<1){const c=i<1?this.alive({...this.stands(t)},1-i):null,l=i>0?SM(e,n,s,this.aims):null;r=c?l?In(c,l,i):c:l,this.setFeet(r,c,l,i),this.lean(r)}if(a&&this.low>0){const c=()=>TM(e,n,{...s,speed:this.crawls}),l=i>=1?c():i<=0?od(e,t):In(od(e,t),c(),i);r=r?kM(r,l,this.low,e):l}if(this.water>0){const c=In(LM(this.treads),IM(this.stroke),i);r=r?DM(r,c,this.water):c}e.hold==="litter"&&yh(r,this.lift),_p(r,e,mc),e.hold==="mortar"&&Gl(this.shell,se([.9,.25,.1],[Math.cos(72*xe),Math.sin(72*xe),0],at(this.load,.45,.72)),[.3,1,.1]).setPosition(je.setFromMatrixPosition(mc[xh]));for(let c=0;c<Ds;c++){const l=UM.multiplyMatrices(mc[c],this.home[c]).elements;for(let h=0;h<3;h++)for(let u=0;u<4;u++)this.rows[c*12+h*4+u]=l[u*4+h]}}setFeet(t,e,n,s){t.feet=this.feet.map((i,r)=>{let a=null;if(e){const l=e.feet[r],h=i.step>=0?Math.sin(Math.PI*i.step):0;a=le([i.x,l.at[1]+i.high+.075*h,i.z],l.pitch+i.pitch+16*h*(1-i.step),i.yaw),this.knee>0&&(a.knee=se(a.knee,l.knee,at(this.knee,0,1)))}const c=a?n?Ol(a,n.feet[r],s):a:n.feet[r];return n&&this.go>=1&&Object.assign(i,{x:c.at[0],z:c.at[2],yaw:c.yaw,high:Math.max(0,c.at[1]-.09),pitch:c.pitch}),c});for(const[i,r]of[-1,1].entries()){const{at:a}=t.feet[i];if(a[1]>.14)continue;const c=Math.hypot(a[0]-t.hip[0],a[2]-t.hip[2]-r*.095);t.hip[1]=Math.min(t.hip[1],Math.max(.62,a[1]+.03+Math.sqrt(Math.max(0,(2*zl*.99)**2-c*c))))}}lean(t){const[e,n]=[this.push.x.at,this.push.z.at],s=this.look.at,i=1-this.knee,[r,a]=[Math.atan(e/9.81)/xe,Math.atan(n/9.81)/xe],[c,l,h]=[.1*Math.sin(r*xe),-.05*Math.min(1,Math.hypot(Math.min(0,e),n*.5)/tr),.32*Math.sin(a*xe)],[u,d]=[.62*r*i,.6*a*i],f=t.chest,g=t.hip;t.hip=[g[0]+c*i,g[1]+l*i,g[2]+h*i],t.pelvis=[t.pelvis[0]+s*.15,t.pelvis[1]+u*.6,t.pelvis[2]+d*.7],t.chest=[f[0]+s*.35,f[1]+u,f[2]+d],t.head=[t.head[0]+s*.8,t.head[1]-u*.35,t.head[2]-d*.5],Oi(Ui,f).invert(),je.set(t.gun[0]-g[0],t.gun[1]-g[1],t.gun[2]-g[2]).applyMatrix4(Ui),yn.set(...t.aim).applyMatrix4(Ui),Oi(Ui,t.chest),je.applyMatrix4(Ui),yn.applyMatrix4(Ui),t.gun=[je.x+t.hip[0],je.y+t.hip[1],je.z+t.hip[2]],t.aim=se([yn.x,yn.y,yn.z],t.aim,this.aims)}}function kM(o,t,e,n){const s={...aa({hip:[-.06,.52,.02],pelvis:[-6,30,0],chest:[-4,44,3],head:[0,-14,0],feet:[le([.26,.09,-.13],4,6),le([-.38,.13,.13],64,-6,[1,-1.2,.05])]},n,[.3,.12,.2],[.8,.5,-.2]),free:.85,hand:[.52,.12,-.24]},i={...aa({hip:[-.17,.36,.01],pelvis:[4,66,4],chest:[-8,68,5],head:[0,-8,0],feet:[le([-.42,.13,-.17],80,10,[1,-1,-.5]),le([-.9,.11,.2],116,-14,[.3,-1,.5])]},n,[.3,.3,.22],[.8,.5,-.2]),gun:[.42,.14,.24],aim:[1,.12,-.12],free:1,hand:[.5,.06,-.24],elbows:[[-.5,0,-1],[-.5,0,1]]},r=[o,s,i,t],a=at(e,-.12,1.12)*1.09-.045,c=K(a,0,1)*3,l=Math.min(2,Math.floor(c)),h=c-l,u=In(r[l],r[l+1],l===0?h*h*(2-h)+h*(1-h)*.4:l===2?1-((1-h)*(1-h)*(1+h)+h*(1-h)*.4):h);return u.feet=u.feet.map((d,f)=>{const g=Math.abs(r[l+1].feet[f].at[0]-r[l].feet[f].at[0]);return{...d,at:[d.at[0],d.at[1]+Math.min(.06,g*.12)*Math.sin(Math.PI*h),d.at[2]]}}),u}const ud=new Map;function Mp(o){const t=o.fore.join();let e=ud.get(t);if(!e){e=yp(),_p(xM,{...o},e);for(const n of e)n.invert();ud.set(t,e)}return e}function FM(o){return new vt().makeScale(1/pr,1/pr,1/pr).multiply(Mp(o)[oa])}const vc={gun:oa,hand:xh,fore:[hp,up]};function NM(o,t,e){const n=new Map;for(let s=0,i=0;i<o.length;s++,i+=4)!o[i]&&!o[i+1]&&!o[i+2]&&n.set(s,[0,0,0]);if(!n.size)return 0;for(let s=0;s<e.length;s+=3){const i=[e[s],e[s+1],e[s+2]];if(!i.some(v=>n.has(v)))continue;const[r,a,c]=i.map(v=>v*3),[l,h,u]=[t[a]-t[r],t[a+1]-t[r+1],t[a+2]-t[r+2]],[d,f,g]=[t[c]-t[r],t[c+1]-t[r+1],t[c+2]-t[r+2]];for(const v of i){const m=n.get(v);m&&(m[0]+=h*g-u*f,m[1]+=u*d-l*g,m[2]+=l*f-h*d)}}for(const[s,[i,r,a]]of n){const c=Math.hypot(i,r,a);o.set(c>1e-12?[i,r,a].map(l=>Math.round(l/c*127)):[0,127,0],s*4)}return n.size}const zM=.1,dd=48,wp={value:null},bp={value:new Ct(1,1)},Sp={value:0},Us=`uniform sampler2D seenMap;uniform vec2 seenSize;uniform float seenAny;
  float seenAt(vec2 at){return seenAny<.5?1.:texture2D(seenMap,at/seenSize).r;}
  vec3 asSeen(vec3 c,float s){return mix(vec3(.93,1.,1.12)*(.004+.28*dot(c,vec3(.3,.55,.15))),c*mix(.5,1.,smoothstep(.55,.97,s)),smoothstep(.06,.44,s));}
`;function ya(o){o.seenMap=wp,o.seenSize=bp,o.seenAny=Sp}function Cr(o){ya(o.uniforms),o.vertexShader=`varying vec2 vPlace;
`+o.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 placed=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      placed=instanceMatrix*placed;
      #endif
      vPlace=(modelMatrix*placed).xz;`),o.fragmentShader=`varying vec2 vPlace;
${Us}${o.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=asSeen(gl_FragColor.rgb,seenAt(vPlace));`)}`}function la(o){return o.onBeforeCompile=Cr,o.customProgramCacheKey=()=>"ra-seen",o}class OM{constructor(t,e){M(this,"picture");M(this,"wait",0);M(this,"first",!0);this.ground=t;const{width:n,height:s}=t;this.picture=new Pr(new Uint8Array(n*s),n,s,Fs),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=tn,wp.value=this.picture,bp.value.set(n*e,s*e)}moveTo(t){this.ground=t}frame(t,e){if(Sp.value=t?0:1,(this.wait-=e)>0&&!this.first)return!1;if(this.wait=zM,t)return!0;const n=this.picture.image.data;let s=this.first;for(let i=0;i<n.length;i++){const r=[0,128,255][Ql(this.ground,i)],a=n[i];a!==r&&(n[i]=this.first?r:a<r?Math.min(r,a+dd):Math.max(r,a-dd),s=!0)}return this.first=!1,s&&(this.picture.needsUpdate=!0),!0}}const fd={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},Mi=new Dt,Os=new A,Ee={middle:new Dt,top:new Dt,cloud:new Dt,clouds:{value:0},pictures:new Dt,ground:new Dt(1,1,1)},xc=2600,BM=new A(34,18,34);class HM{constructor(t,e,n,s){M(this,"density",.0021);M(this,"rains",!1);M(this,"rain",null);M(this,"flash",new Jg("#cfe0ff",0));M(this,"nextFlash",9);const i=bf[s],a=t!=="dusk"&&t!=="monsoon"?{...fd.clear,haze:i.haze,below:i.below,density:i.density}:fd[t];Mi.set(a.haze),Os.set(...a.sunAt).normalize(),Ee.middle.setRGB(...a.middle),Ee.top.setRGB(...a.top),Ee.cloud.setRGB(...a.cloud),Ee.clouds.value=a.clouds,Ee.pictures.set(a.pictures),Ee.ground.setRGB(...a.ground),this.density=a.density,this.rains=a.rain,n.color.set(a.sun),n.intensity=a.sunlight,n.castShadow=!a.rain,e.add(new Yg(a.above,a.below,a.daylight)),a.rain&&e.add(this.flash,this.rain=GM())}frame(t,e,n){const{rain:s,flash:i}=this;if(!s)return!1;const r=s.material.uniforms;return r.t.value=(r.t.value+t)%3600,r.eye.value.setFromMatrixPosition(e.matrixWorld),r.roof.value=n,i.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(i.intensity=1.4),!0)}}function GM(){const o=new ce,t=new Float32Array(xc*6),e=new Float32Array(xc*2);for(let i=0;i<xc;i++){const r=[Math.random(),Math.random(),Math.random()];t.set([...r,...r],i*6),e[i*2+1]=1}o.setAttribute("position",new Xt(t,3)),o.setAttribute("end",new Xt(e,1));const n=new Ke({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new A},box:{value:BM},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),s=new Gg(o,n);return s.frustumCulled=!1,s.renderOrder=4,s}const VM={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},_o={x:165,y:359,height:32,length:35};function WM(o,t,e){const n=o.image,s=document.createElement("canvas");s.width=n.width,s.height=n.height;const i=s.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);const r=Sf[e],a=i.getImageData(0,0,s.width,s.height);s0(a.data,s.width,s.height,r,{crossWithin:0}),i.putImageData(a,0,0),i.fillStyle=r0(r.cross),i.globalCompositeOperation="multiply";for(const h of VM[t]??[])i.fillRect(...h);i.globalCompositeOperation="source-over";const c=t==="ambulance_mil"?o0.getFlagBitmap(e):null;c&&(i.translate(_o.x,_o.y),i.rotate(Math.PI/2),i.drawImage(c,0,0,_o.length,_o.height));const l=new an(s);return l.colorSpace=Te,l.anisotropy=o.anisotropy,o.dispose(),l}const[XM,_c,$M]=[40,121,122],qM={pakistan:[1,1,1],india:[.87,.84,.82],china:[1.19,1.33,1.46],afghanistan:[1.08,1.15,1.19],bangladesh:[.82,.8,.81]},YM=246,jM=147;function KM(o,t){const e=new Uint8Array(o),{ground:n,cross:s}=Sf[t];for(let i=0;i<e.length;i+=4){const r=e[i+3];if(r===XM)for(let c=0;c<3;c++)e[i+c]=Math.min(255,e[i+c]*qM[t][c]);if(r!==_c&&r!==$M)continue;const a=Math.min(1,e[i+1]/(r===_c?YM:jM));for(let c=0;c<3;c++)e[i+c]=a*(r===_c?s:n)[c]}return e}const Ep="./view3d/";async function Tp(o){const t=Ef.take(o);return t?new Response(t):fetch(Ep+o)}const ZM=1024;function JM(o){const t=o.image;if(t.width<ZM)return o;const e=document.createElement("canvas");e.width=t.width/2,e.height=t.height/2;const n=e.getContext("2d");return n.imageSmoothingQuality="high",n.drawImage(t,0,0,e.width,e.height),o.image=e,o.onUpdate=()=>{e.width=e.height=0,o.onUpdate=null},o}async function QM(o){const t=await o.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const Jn={value:Ap(16)};function Ap(o){const t=new Pr(new Float32Array(Ds*12*o),Ds*3,o,fn,Ln);return t.needsUpdate=!0,t}function tw(){const o=Jn.value;Jn.value=Ap(o.image.height*2),Jn.value.image.data.set(o.image.data),o.dispose()}const Rp=`
attribute vec4 bone;
attribute vec4 pull;
attribute vec4 run;
uniform highp sampler2D boneRows;
mat4 joints(){
  mat4 m=mat4(0.);int y=int(run.x+.5);
  for(int i=0;i<4;i++){if(pull[i]<=0.)continue;int x=int(bone[i]+.5)*3;
    m+=pull[i]*mat4(texelFetch(boneRows,ivec2(x,y),0),texelFetch(boneRows,ivec2(x+1,y),0),texelFetch(boneRows,ivec2(x+2,y),0),vec4(0.));}
  return m;
}
`,ew=`
attribute vec4 tint;
varying vec4 vTint;
#ifdef ROLLS
attribute vec4 gear;
attribute vec3 hop;
attribute vec4 run;
vec2 spin(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x+s*v.y,c*v.y-s*v.x);}
#endif
#ifdef JOINTED
${Rp}
#endif
#ifdef PAINTED
attribute vec4 paint;
varying vec4 vPaint;
#endif
#ifdef HELD
attribute vec3 born;
#endif
#if defined(JOINTED)||defined(HELD)
varying vec3 vBind;
#endif
`;function Dr(o,t,e,n=!1,s=!1){const i=(e?`#define ROLLS
`:"")+(n?`#define JOINTED
`:"")+(s?`#define HELD
`:"")+(t==="men"?`#define PAINTED
`:"");return o.onBeforeCompile=r=>{ya(r.uniforms),r.uniforms.oneShade=sa,r.uniforms.fine=Ls,n&&(r.uniforms.boneRows=Jn),r.uniforms.skyTone={value:Ee.middle},t!=="men"&&(r.fragmentShader=rM(r.fragmentShader,Bt.lights_lambert_pars_fragment,`(1.-.85*vTint.a)*${t==="gear"?".6":"1."}`,t==="skin")),r.vertexShader=i+ew+`varying float vSeen;
${Us}`+r.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
           vTint=vec4(tint.rgb,max(0.,tint.a));
           #ifdef USE_INSTANCING
           vSeen=tint.a<0.?1.:seenAt((instanceMatrix*vec4(0.,0.,0.,1.)).xz);
           #else
           vSeen=1.;
           #endif
           #ifdef PAINTED
           vPaint=paint;
           #endif
           #ifdef JOINTED
           vBind=position;mat4 jm=joints();objectNormal=normalize((vec4(objectNormal,0.)*jm).xyz);
           #endif
           #ifdef HELD
           vBind=born;
           #endif
           #ifdef ROLLS
           float far=gear.w>0.?run.y:run.x;bool whl=gear.x>.5&&gear.x<2.5;
           if(whl){objectNormal.xy=spin(objectNormal.xy,far/gear.z);if(gear.x>1.5)objectNormal.xz=spin(objectNormal.xz,run.z);}
           #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
           #ifdef JOINTED
           transformed=(vec4(position,1.)*jm).xyz;
           #endif
           #ifdef ROLLS
           if(whl){vec3 c=gear.yzw;vec3 v=position-c;v.xy=spin(v.xy,far/c.y);if(gear.x>1.5)v.xz=spin(v.xz,run.z);transformed=c+v;}
           else if(gear.x>2.5)transformed+=hop*fract(far/run.w);
           #endif`);const a=t==="skin"?`float team=clamp((1.-diffuseColor.a)*2.,0.,1.);
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vTint.rgb*1.7,team);diffuseColor.a=1.;`:t==="men"?`float team=${n||s?"step(.93,vPaint.a)":"vPaint.a"};vec3 cloth=pow(vPaint.rgb,vec3(2.2));
             diffuseColor.rgb=mix(cloth,cloth*vTint.rgb*1.7,team);`:"";(n||s)&&(r.uniforms.plain=ia,r.fragmentShader=sM(r.fragmentShader,s?.5:1)),r.fragmentShader=i+`varying vec4 vTint;varying float vSeen;
       ${Us}
       #ifdef PAINTED
       varying vec4 vPaint;
       #endif
      `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         ${a}
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=asSeen(gl_FragColor.rgb,vSeen);`)},o.customProgramCacheKey=()=>`ra-${t}-${e}-${n}-${s}`,o}const Cp=Dr(new Pe({vertexColors:!0}),"gear",!0),Pp=Dr(new Pe,"men",!1),Ip=Dr(new Pe,"men",!1,!0),nw=()=>Dr(new Pe({side:2,fog:!1}),"men",!1,!1,!0),Lp=["#include <project_vertex>",`#include <project_vertex>
gl_Position.z-=.0013;`],Mh=new ph({depthPacking:ch});Mh.onBeforeCompile=o=>{o.uniforms.boneRows=Jn,o.vertexShader=Rp+o.vertexShader.replace("#include <begin_vertex>","vec3 transformed=(vec4(position,1.)*joints()).xyz;").replace(...Lp)};const wh=new ph({depthPacking:ch});wh.onBeforeCompile=o=>void(o.vertexShader=o.vertexShader.replace(...Lp));function iw(o,t,e){const n=new DataView(o).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,n))),i=4+n;let r=0,a=0;const c=s.map(h=>{const u=new ce,d=new Uint16Array(o,i+h.p[0],h.p[1]),f=new Float32Array(d.length);for(let p=0;p<d.length;p++)f[p]=d[p]*h.s+h.lo[p%3];for(let p=0;p<f.length;p+=3)r=Math.max(r,Math.hypot(f[p]+h.at[0],f[p+2]+h.at[2])),a=Math.max(a,f[p+1]+h.at[1]);u.setAttribute("position",new ae(f,3));const g=new Int8Array(o,i+h.n[0],h.n[1]),v=new Int8Array(g.length/3*4);for(let p=0,x=0;p<g.length;p+=3,x+=4)v.set(g.subarray(p,p+3),x);if(u.setAttribute("normal",new ae(v,4,!0)),h.u&&u.setAttribute("uv",new ae(new Uint16Array(o,i+h.u[0],h.u[1]),2,!0)),h.k){const p=new Uint8Array(o,i+h.k[0],h.k[1]);u.setAttribute("paint",new ae(e?KM(p,e):p,4,!0))}if(h.c){const p=new Uint8Array(o,i+h.c[0],h.c[1]);u.setAttribute("color",new ae(Float32Array.from(p,x=>(x/255)**2.2),3))}if(h.b&&h.w&&(u.setAttribute("bone",new ae(new Uint8Array(o,i+h.b[0],h.b[1]),4)),u.setAttribute("pull",new ae(new Uint8Array(o,i+h.w[0],h.w[1]),4,!0))),h.g&&h.d){const p=new Int16Array(o,i+h.g[0],h.g[1]),x=new Int16Array(o,i+h.d[0],h.d[1]);u.setAttribute("gear",new ae(Float32Array.from(p,(y,_)=>_%4?y/1e3:y),4)),u.setAttribute("hop",new ae(Float32Array.from(x,y=>y/1e4),3))}const m=h.wide?new Uint32Array(o,i+h.i[0],h.i[1]):new Uint16Array(o,i+h.i[0],h.i[1]);return NM(v,f,m),u.setIndex(new ae(m,1)),{detail:h.lod,part:h.part,at:new A(...h.at),geometry:u,material:h.b?Ip:h.k?Pp:h.c?Cp:t(!!h.g),link:h.step??.14}}),l=s.find(h=>h.fore);return{shapes:c,radius:r,height:a,rig:l?{fore:l.fore,tube:l.tube===!0,hold:l.hold}:null}}class sw{constructor(){M(this,"models",new Map);M(this,"waiting",new Map);M(this,"textures",new qg)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=Ef.take(t),s=n?URL.createObjectURL(n):Ep+t,i=await this.textures.loadAsync(s).finally(()=>n&&URL.revokeObjectURL(s));return e&&(i.colorSpace=Te),i.anisotropy=yr()?2:4,i}async fetch(t){const[e,n]=t.split("@"),s=e.startsWith("s_"),[i,r]=await Promise.all([Tp(`models/${e}.bin`).then(l=>{if(!l.ok)throw new Error(`No 3D model ${e}`);return QM(l)}),s?null:this.texture(`models/${e}.webp`)]),a=r&&n?WM(r,e,n):r;a&&(yr()&&JM(a),a.flipY=!1,a.needsUpdate=!0);const c=new Map;return iw(i,l=>{let h=c.get(l);return h||c.set(l,h=Dr(new Pe({map:a,side:2}),"skin",l)),h},n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();Cp.dispose(),Pp.dispose(),Ip.dispose(),Mh.dispose(),wh.dispose(),Jn.value.dispose(),this.models.clear(),this.waiting.clear()}}function Dp(o){const t=parseInt(o.slice(1),16),e=n=>((n&255)/255)**2.2;return new Zt(e(t>>16),e(t>>8),e(t),0)}class rw{constructor(t,e,n){M(this,"mesh");M(this,"tint");M(this,"run",null);M(this,"room",0);M(this,"count",0);this.scene=t,this.shape=e,this.shadow=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,s=new ce;for(const[l,h]of Object.entries(n.attributes))s.setAttribute(l,h);s.setIndex(n.index);const i=()=>new pn(new Float32Array(t*4),4).setUsage(jh),[r,a]=[i(),n.attributes.gear||n.attributes.bone?i():null];this.tint&&r.array.set(this.tint.array),this.run&&a&&a.array.set(this.run.array),s.setAttribute("tint",r),a&&s.setAttribute("run",a);const c=new De(s,this.shape.material,t);c.instanceMatrix.setUsage(jh),e&&c.instanceMatrix.array.set(e.instanceMatrix.array),c.frustumCulled=!1,c.castShadow=this.shadow&&this.shape.detail<2&&this.shape.part!=="gear",c.receiveShadow=!0,n.attributes.paint&&(c.customDepthMaterial=n.attributes.bone?Mh:wh),e&&this.drop(e),this.scene.add(c),this.mesh=c,this.tint=r,this.run=a,this.room=t}add(t,e,n,s){this.count===this.room&&this.grow(this.room*2);const i=this.count++;this.mesh.setMatrixAt(i,t),this.tint.setXYZW(i,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(i,(s==null?void 0:s.x)??0,(s==null?void 0:s.y)??0,(s==null?void 0:s.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}const Up={barrel:"kick",barrel2:"kick2",barrel3:"kick3"},Wl=o=>o.part in Up,kp=-1;class ow{constructor(t){M(this,"near",new Map);M(this,"far",new Map);M(this,"frustum",new ma);M(this,"eye",new A);M(this,"perMetre",1);M(this,"m",new vt);M(this,"t",new vt);M(this,"b",new vt);M(this,"sphere",new Qn);M(this,"thrift",1);M(this,"shadowsTo",115);M(this,"jointed",0);M(this,"line",new A);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.jointed=0,this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<this.shadowsTo**2,s=n?this.near:this.far;let i=s.get(t.geometry);return i||s.set(t.geometry,i=new rw(this.scene,t,n)),i}detail(t,e,n,s){const i=e/this.thrift,r=t.shapes.some(a=>a.detail===1);return i>=(r?n:Math.min(n,58))?0:r&&i>=s?1:t.shapes.some(a=>a.detail===2)?2:r?1:0}put(t,e,n,s,i=210,r=20){var h;const a=this.sphere.center.setFromMatrixPosition(e),c=Math.max(t.radius,t.height)*n;if(this.sphere.radius=c*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const l=this.detail(t,this.size(a,c),i,r);for(const u of t.shapes){if(u.detail!==l)continue;let d=e;if(u.part==="turret"||Wl(u)){const f=((h=t.shapes.find(g=>g.detail===l&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(s.turret??0).setPosition(f),s.loose&&this.t.premultiply(s.loose),d=this.m.multiplyMatrices(e,this.t),Wl(u)&&(this.b.makeRotationZ(s.barrel??0).setPosition(u.at.x-(s[Up[u.part]]??0),u.at.y,u.at.z),d=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),d=this.m.multiplyMatrices(e,this.b));this.batch(u,a).add(d,s.tint,s.burnt??0,s.run??null)}return!0}man(t,e,n,s,i=1,r="idle"){const a=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*i,!this.frustum.intersectsSphere(this.sphere))return;const c=this.size(a,i)/this.thrift>110?0:1,l=t.shapes.find(h=>h.part===e&&h.detail===c)??t.shapes.find(h=>h.part===r&&h.detail===c);l&&this.batch(l,a).add(n,s,0,null)}sight(t){return this.sphere.center.copy(t),this.sphere.radius=2,this.frustum.intersectsSphere(this.sphere)?this.size(t,1)/this.thrift>110?2:1:0}walker(t,e,n,s){const i=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2,!this.frustum.intersectsSphere(this.sphere))return;const r=this.size(i,1)/this.thrift>110?0:1,a=t.shapes.find(l=>l.part==="rig"&&l.detail===r);if(!a)return;const c=this.jointed++;c>=Jn.value.image.height&&tw(),Jn.value.image.data.set(e.rows,c*e.rows.length),this.batch(a,i).add(n,s,0,this.line.set(c,0,0))}end(){this.jointed&&(Jn.value.needsUpdate=!0);for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear()}}const aw={acacia:{man:.1,vehicle:.3,crown:.42,sound:"leaf",wood:!0},palm:{man:.05,vehicle:.3,crown:.4,sound:"dry",wood:!1},poplar:{man:.09,vehicle:.12,crown:.16,sound:"leaf",wood:!0},bush:{man:.42,vehicle:.42,crown:.44,sound:"leaf",wood:!0},tuft:{man:.4,vehicle:.4,crown:.4,sound:"dry",wood:!1},banyan:{man:.07,vehicle:.16,crown:.42,sound:"leaf",wood:!0},pine:{man:.3,vehicle:.3,crown:.34,sound:"leaf",wood:!0},coco:{man:.18,vehicle:.36,crown:.42,sound:"dry",wood:!1},bamboo:{man:.3,vehicle:.38,crown:.42,sound:"dry",wood:!0},banana:{man:.3,vehicle:.4,crown:.44,sound:"leaf",wood:!1},reeds:{man:.4,vehicle:.4,crown:.42,sound:"dry",wood:!1}},cw=o=>aw[o.split(/\d/)[0]],lw=2.6,hw=1.5,uw=.3,dw=.6,fw=7,pw=4,mw=.17;function gw(o,t){const[e,n]=[t.x-o.x,t.z-o.z];if(o.man)return Math.hypot(e,n)-uw;const[s,i]=[Math.cos(o.heading),Math.sin(o.heading)],[r,a]=[Math.abs(e*s-n*i),Math.abs(e*i+n*s)];return Math.hypot(Math.max(0,r-lw),Math.max(0,a-hw))}class vw{constructor(){M(this,"tracks",new Map)}keep(t){for(const e of this.tracks.keys())t.has(e)||this.tracks.delete(e)}move(t,e,n,s=Math.random){const i=this.tracks.get(t.id);if(!i)return this.tracks.set(t.id,{x:t.x,z:t.z,heading:t.heading,touching:new Set(e),gone:0,since:1}),[];const r=Math.hypot(t.x-i.x,t.z-i.z),a=r+(t.man?0:Math.abs(Jt(t.heading-i.heading))*2);if(Object.assign(i,{x:t.x,z:t.z,heading:t.heading}),i.since+=n,r>pw||a<1e-4)return[];i.gone+=a;let c=null,l=!1;const h=new Set;for(const m of e){const p=cw(m.picture);if(!p)continue;const x=gw(t,m),y=m.size*(t.man?p.man:p.vehicle),_=x<y;if(!_&&x>m.size*p.crown+dw)continue;const w=_?K((y-x)/Math.max(.4,y*.6),0,1):0;_&&(h.add(m),l||(l=!i.touching.has(m))),(!c||_&&!c.touch||_===c.touch&&w>c.deep)&&(c={reach:p,deep:w,touch:_})}if(!c)return i.touching=h,[];const u=c.touch?t.man?.8:1.7:2.2;if(i.since<mw||!(l||i.gone>=u))return l||(i.touching=h),[];i.touching=h;const d=n>0?a/n:0,f=.55+.45*K(d/(t.man?5:10),0,1),g=(c.touch?.6+.4*c.deep:.22)*f*(t.low?.45:1),v=[{sound:c.reach.sound,power:g}];return c.touch&&c.reach.wood&&!t.low&&s()<(t.man?l?.16:.05:l?.85:.3)&&v.push({sound:"crack",power:g*(t.man?.3:1)}),i.gone=i.since=0,v}}const Xl=4,Fp={value:Array.from({length:Xl},()=>new Zt)};function xw(o){for(const[t,e]of Fp.value.entries()){const n=o[t];n?e.set(n.x,n.z,n.man?.5:2.3,n.man?n.low?.35:.6:1):e.set(0,0,0,0)}}const _w=`uniform vec4 pushed[${Xl}];
  vec3 aside(vec2 at,vec3 q,float size){for(int i=0;i<${Xl};i++){vec4 t=pushed[i];if(t.w>0.){vec2 d=at-t.xy;float l=length(d);
    float k=t.w*(1.-smoothstep(t.z*.4,t.z+min(size*.35,1.6),l));float low=1.-smoothstep(5.,6.5,size);
    q.y*=1.-.45*k*low;q.xz+=d/max(l,.3)*k*.55*clamp(q.y/1.5,0.,1.);}}return q;}`;class bs{constructor(t,e,n,s,i,r,a={}){M(this,"mesh");M(this,"at");M(this,"look");M(this,"count",0);this.max=i;const{narrow:c,light:l,hot:h,round:u,tone:d=new Dt(1,1,1)}=a,f=new xa,g=new en(1,1);(r||c)&&g.translate(0,.5,0),f.index=g.index,f.setAttribute("position",g.attributes.position),f.setAttribute("uv",g.attributes.uv),this.at=new pn(new Float32Array(i*3),3),this.look=new pn(new Float32Array(i*4),4),f.setAttribute("at",this.at),f.setAttribute("look",this.look),f.instanceCount=0,this.mesh=new ee(f,new Ke({transparent:!r,depthWrite:r,...l?{blending:Es}:{},side:Oe,uniforms:{map:{value:e},grid:{value:new Ct(n,s)},haze:{value:Mi},den:{value:.002},tone:{value:d},day:{value:r||d.r!==1?Ee.pictures:new Dt(1,1,1)},fine:Ls,breeze:ra,...r?{pushed:Fp}:{},sun:{value:Os}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;uniform float fine,breeze;varying vec2 u,u2,ball;varying float a,f,go;${r?`varying float vSeen;${Us}${_w}`:""}
          vec2 cell(float k){return (vec2(mod(k,grid.x),grid.y-1.-floor(k/grid.x))+uv)/grid;}
          void main(){${r?"vSeen=seenAt(at.xz);":""}
            vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
            ${r||c?"up=normalize(mix(vec3(0.,1.,0.),up,.4));":""}
            float c=cos(look.w),s=sin(look.w);vec2 p=position.xy;
            ${r?"p.x+=fine*p.y*p.y*.018*(sin(breeze*1.3+at.x*.21+at.z*.13)+.4*sin(breeze*3.1+at.x));":""}
            ${c?`p.x*=${c.toFixed(3)}*sign(look.w);`:r?"p.x*=sign(look.w);":"p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);"}ball=p*2.;
            vec4 m=viewMatrix*vec4(at+${r?"aside(at.xz,(r*p.x+up*p.y)*look.x,look.x)":"(r*p.x+up*p.y)*look.x"},1.);gl_Position=projectionMatrix*m;f=-m.z;
            ${c?"float k=floor(look.y);u=cell(k);u2=cell(mod(k+1.,grid.x*grid.y));go=look.y-k;":"u=cell(floor(look.y+.5));"}a=look.z;}`,fragmentShader:`uniform sampler2D map;uniform vec3 haze,tone,day,sun;uniform float den,fine;varying vec2 u,u2,ball;varying float a,f,go;${r?`varying float vSeen;${Us}`:""}
          void main(){vec4 c=${c?"mix(texture2D(map,u),texture2D(map,u2),go)":"texture2D(map,u)"};
            ${r?"if(c.a<.42)discard;c.rgb*=a;c.a=1.;":"c.a*=a;if(c.a<.01)discard;"}
            c.rgb*=tone*day;
            ${r?"c.rgb=asSeen(c.rgb,vSeen);":""}
            ${u?"if(fine>.5){vec3 n=normalize(vec3(ball,sqrt(max(.05,1.-dot(ball,ball)))));float l=dot(n,normalize((viewMatrix*vec4(sun,0.)).xyz));c.rgb*=.72+.5*smoothstep(-.7,1.,l);c.a=1.-pow(1.-min(c.a,.99),1.5);}":""}
            ${h?"if(fine>.5){float w=dot(c.rgb,vec3(.5,.4,.1));c.rgb*=1.+3.2*smoothstep(.25,.9,w);}":""}
            float z=1.-exp(-den*den*f*f);${r?"z*=mix(.4,1.,smoothstep(.06,.44,vSeen));":""}gl_FragColor=${l?"vec4(c.rgb,c.a*(1.-z))":"vec4(mix(c.rgb,haze,z),c.a)"};
            #include <colorspace_fragment>
          }`})),ya(this.mesh.material.uniforms),this.mesh.frustumCulled=!1,r?this.mesh.customDepthMaterial=this.shade():this.mesh.renderOrder=2,t.add(this.mesh)}shade(){const{material:t}=this.mesh;return new Ke({side:Oe,uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`#include <packing>
        uniform sampler2D map;varying vec2 u;void main(){if(texture2D(map,u).a<.42)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`})}veil(t){const{material:e}=this.mesh;e.blending!==Es&&Object.assign(e,{blending:t?Lf:mi,blendSrc:Zo,blendDst:Mr,blendSrcAlpha:Df,blendDstAlpha:Mr})}put(t,e,n,s,i,r,a){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,s,i,r,a))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const yw=6,fs=8;class Mw{constructor(t,e){M(this,"boards",new Map);M(this,"groups",new Map);M(this,"at",new A(1e9,0,0));M(this,"state","");M(this,"squares",new Map);this.scene=t,this.store=e}add(t){const e=this.groups.get(t.picture);e?e.push(t):this.groups.set(t.picture,[t]);const n=`${Math.floor(t.x/fs)},${Math.floor(t.z/fs)}`,s=this.squares.get(n);s?s.push(t):this.squares.set(n,[t])}near(t,e,n,s){const i=[];for(let r=Math.floor((t-n)/fs);r<=Math.floor((t+n)/fs);r++)for(let a=Math.floor((e-n)/fs);a<=Math.floor((e+n)/fs);a++)for(const c of this.squares.get(`${r},${a}`)??[])Math.abs(c.x-t)<n&&Math.abs(c.z-e)<n&&(!c.prop||s.visibility(c.prop)>.5)&&i.push(c);return i}async build(t){await Promise.all([...this.groups].map(async([e,n])=>{const s=await this.store.texture(`tex/${e.split(":")[0]}.webp`);s.anisotropy=8;const i=new bs(this.scene,s,1,1,n.length,!0),r=t[e];r&&i.mesh.material.uniforms.tone.value.set(...r),this.boards.set(e,i)}))}shadows(t){for(const e of this.boards.values())e.mesh.castShadow=t}frame(t,e,n,s,i){for(const c of this.boards.values())c.mesh.material.uniforms.den.value=s;const r=`${n}:${i.toFixed(1)}`;if(r===this.state&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<yw&&Math.abs(t.y-this.at.y)<12)return;this.state=r,this.at.copy(t);const a=(1+Math.max(0,t.y-25)/40)/Math.sqrt(i);for(const[c,l]of this.groups){const h=this.boards.get(c);if(!h)continue;const u=[];for(const d of l){const f=(d.x-t.x)**2+(d.z-t.z)**2;if(f>(d.far*a)**2)continue;const g=d.prop?e.visibility(d.prop):1;g>0&&u.push({p:d,d:f,v:g})}u.sort((d,f)=>d.d-f.d),h.count=0;for(const{p:d,d:f,v:g}of u){const v=Math.min(1,(d.far*a-Math.sqrt(f))/(d.far*a*.12));h.put(d.x,d.y,d.z,d.size*g*(d.far<200?v:1),0,d.tone,d.turn)}h.flush()}}}const Dn=(o,t,e=0)=>{const n=Math.floor(o),s=Math.floor(t),i=o-n,r=t-s,a=i*i*(3-2*i),c=r*r*(3-2*r),l=(h,u)=>_n(h,u,e)/4294967296;return zt(zt(l(n,s),l(n+1,s),a),zt(l(n,s+1),l(n+1,s+1),a),c)},yo=(o,t,e=4)=>{let n=0,s=.5;for(let i=0;i<e;i++)n+=s*Dn(o,t,i),o=o*2.03+17,t=t*2.03+5,s*=.5;return n},xn=10,er=xn/2,pd=[1,5.2,9.4],md=1.35,ww=1.15,gd=3,bw=11.5,Sw=2200,Ew=.2,Tw=38,Aw=105,Rw=[1,2,5],vd=`{
  float inside=smoothstep(.05,.6,vMine+(e1.g-1.)*.25);
  float left=texture2D(oreMap,vAt.xz/oreSize).r;
  vec2 w=vec2(vAt.x*.74+vAt.z*.67,vAt.y*1.5+(vAt.x-vAt.z)*.12);
  float wall=smoothstep(.95,.80,vUp.y);
  float a1=texture2D(earthMap,w/9.).g/.24,a2=texture2D(earthMap,w/2.3+.37).g/.24;
  float band=.5+.5*sin(vAt.y*5.1+a1*4.2+vSoil.w*9.);
  vec3 floor_=mix(vec3(.185,.105,.052),vec3(.30,.19,.10),smoothstep(.75,1.35,e2.g))*mix(vec3(1.),grain,.9);
  vec3 face=mix(vec3(.105,.047,.022),vec3(.36,.205,.095),band*.62+.38*clamp(a2-.6,0.,1.))*mix(vec3(1.),vec3(a2),.65);
  c=mix(c,mix(floor_,face,wall),inside);
  float vein=smoothstep(.045,.012,abs(texture2D(earthMap,w/31.+.21).g/.24-1.+(a2-1.)*.16+.05*sin(w.x*.7+w.y*2.)))*wall*smoothstep(.75,1.05,a2);
  float specks=smoothstep(1.62,1.9,texture2D(earthMap,p/1.7).g/.24+.5*(e2.g-1.))*(1.-wall)*.7;
  mineGold=clamp(vein+specks,0.,1.)*inside*smoothstep(.02,.35,left);
  c=mix(c,vec3(.62,.33,.05)*(.45+.55*a2),mineGold*.9);
}`,Np="float glint(vec3 at,vec3 eye){vec3 q=floor(at*26.);float r=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);return step(.82,r)*pow(max(0.,sin(r*400.+dot(eye,vec3(17.,11.,23.))*(1.+r))),18.)*2.5;}";class Cw{constructor(t,e,n,s=()=>!0){M(this,"pits",[]);M(this,"of");M(this,"was");M(this,"left");M(this,"filled",new Set);M(this,"look",null);M(this,"wait",0);M(this,"wheels",[]);this.map=t,this.ts=e,this.firm=n,this.explored=s,this.of=new Uint8Array(t.width*t.height),this.was=new Uint8Array(t.width*t.height),this.left=new Pr(new Uint8Array(t.width*t.height),t.width,t.height,Fs),this.left.magFilter=this.left.minFilter=tn,this.left.unpackAlignment=1;const i=a0(t).map(({tiles:r})=>{const a=r.map(l=>l%t.width),c=r.map(l=>Math.floor(l/t.width));for(const l of r)this.was[l]=1;return{x0:Math.max(0,Math.min(...a)-1),x1:Math.min(t.width,Math.max(...a)+2),y0:Math.max(0,Math.min(...c)-1),y1:Math.min(t.height,Math.max(...c)+2),tiles:[...r]}});for(let r=0;r<i.length;r++)for(let a=r+1;a<i.length;a++){const[c,l]=[i[r],i[a]];c.x0>=l.x1||l.x0>=c.x1||c.y0>=l.y1||l.y0>=c.y1||(i[r]={x0:Math.min(c.x0,l.x0),x1:Math.max(c.x1,l.x1),y0:Math.min(c.y0,l.y0),y1:Math.max(c.y1,l.y1),tiles:[...c.tiles,...l.tiles]},i.splice(a,1),a=r)}for(const r of i)this.dig(r.x0,r.y0,r.x1-r.x0,r.y1-r.y0,r.tiles);this.discover()}moveTo(t){this.map=t}discover(){for(const t of this.pits)t.known||!t.tiles.some(this.explored)||(t.known=!0,t.key="",this.look&&this.lay(t))}tells(t){return this.was[t]===1&&this.pits[this.of[t]-1].known}had(t){return this.was[t]===1}covers(t,e){return this.of[e*this.map.width+t]>0}at(t,e){const[n,s]=[Math.floor(t/this.ts),Math.floor(e/this.ts)];if(n<0||s<0||n>=this.map.width||s>=this.map.height)return null;const i=this.of[s*this.map.width+n];return i?this.pits[i-1]:null}lower(t,e){const n=this.at(t,e);if(!(n!=null&&n.known))return 0;const s=K((t/this.ts-n.x)*xn,0,n.cols-1.001),i=K((e/this.ts-n.y)*xn,0,n.rows-1.001),r=Math.floor(s),a=Math.floor(i)*n.cols+r,{low:c}=n;return zt(zt(c[a],c[a+1],s-r),zt(c[a+n.cols],c[a+n.cols+1],s-r),i-Math.floor(i))}dig(t,e,n,s,i){const{map:r,ts:a}=this,[c,l]=[n*xn+1,s*xn+1],h=a/xn,d=Pw(c,l,(P,b)=>{const[E,I]=[t+Math.floor((P-.5)/xn),e+Math.floor((b-.5)/xn)];return E>=0&&I>=0&&E<r.width&&I<r.height&&this.was[I*r.width+E]===1}).map(P=>P*h);for(let P=0;P<3;P++)Iw(d,c,l,4);const f=i.reduce((P,b)=>P+b%r.width+.5,0)/i.length*a,g=i.reduce((P,b)=>P+Math.floor(b/r.width)+.5,0)/i.length*a,m=r.spawnPoints.map(P=>({dx:P.x*a-f,dz:P.y*a-g})).sort((P,b)=>Math.hypot(P.dx,P.dz)-Math.hypot(b.dx,b.dz))[0]??{dx:1,dz:0},p=Math.hypot(m.dx,m.dz)||1,[x,y]=[m.dx/p,m.dz/p],_=(P,b)=>{const[E,I]=[P-f,b-g];return E*x+I*y>-1?1-at(Math.abs(E*y-I*x),gd,gd+1.8):0},w=new Float32Array(c*l),S=new Float32Array(c*l);for(let P=0;P<l;P++)for(let b=0;b<c;b++){const[E,I]=[t*a+b*h,e*a+P*h],U=Math.min(b,P,c-1-b,l-1-P)*h,O=at(U,0,2.2);if(O===0)continue;const H=d[P*c+b],X=H+(Dn(E/5.5+40,I/5.5+11,21)-.5)*2.6+(Dn(E/1.6,I/1.6,22)-.5)*.7;let G=0;for(const et of pd)G+=md*at(X,et,et+ww);G-=.55*at(X,-2.6,-.4)*(1-at(X,.2,1.1))*Dn(E/3,I/3,23)*1.5,G+=(Dn(E/2.2,I/2.2,24)-.5)*.26*at(X,.5,2.5),G=zt(G,md*pd.length*K((H-.3)/bw,0,1),_(E,I)),w[P*c+b]=G*O*this.firm(E,I),S[P*c+b]=at(X,-1.6,1.2)*O*at(this.firm(E,I),.35,1)}const C={x:t,y:e,w:n,h:s,cols:c,rows:l,low:w,inside:S,pieces:[],cx:f,cz:g,ground:null,meshes:null,indexes:[],shapes:null,detail:-1,key:"",tiles:i,known:!1};C.pieces=this.strew(C,i,d,_),this.pits.push(C);for(let P=e;P<e+s;P++)for(let b=t;b<t+n;b++)this.of[P*r.width+b]=this.pits.length}strew(t,e,n,s){const{map:i,ts:r}=this,a=[],c=(u,d)=>_n(u,d,61)/4294967296,l=(u,d)=>n[K(Math.round((d/r-t.y)*xn),0,t.rows-1)*t.cols+K(Math.round((u/r-t.x)*xn),0,t.cols-1)],h=(u,d,f,g,v,m,p,x,y)=>{this.firm(d,f)>.97&&a.push({kind:u,x:d,z:f,size:g,tile:v,from:m,to:p,flat:!1,luck:x,gold:y})};for(const u of e){const[d,f]=[u%i.width,Math.floor(u/i.width)],g=v=>[(d+.08+c(u,v)*.84)*r,(f+.08+c(u,v+1)*.84)*r];for(let v=0;v<2;v++){const[m,p]=g(v*2);v===1&&c(u,50)<.45||s(m,p)>.5&&l(m,p)<8||h("heap",m,p,2.1+c(u,6+v)*1.5,u,0,9,c(u,8+v),.6+.4*c(u,52))}for(let v=0;v<7;v++){const[m,p]=g(10+v*2);h("chunk",m,p,.24+c(u,30+v)**3*.62,u,v/8,9,c(u,40+v),c(u,60+v)<.6?.9:.25)}for(let v=0;v<3;v++){const[m,p]=g(70+v*2);if(l(m,p)>1.4||s(m,p)>.05)continue;const y=1.1+c(u,80+v)**2*1.5,_=c(u,84+v);h("boulder",m,p,y,u,.5,9,_,1);for(let w=0;w<3;w++){const S=_*6+w*2.1;h("boulder",m+Math.cos(S)*y*.42,p+Math.sin(S)*y*.42,y*(.42+.1*w),u,0,.5,(_*7+w*.3)%1,1),h("chunk",m+Math.cos(S)*y*.5,p+Math.sin(S)*y*.5,y*.27,u,-1,0,(_*5+w*.3)%1,0)}}}return a.sort((u,d)=>d.size-u.size)}fill(t,e,n,s){const i=`${t},${e},${n},${s}`;if(this.filled.has(i))return;this.filled.add(i);const{ts:r}=this;for(const a of this.pits){if(t+n<=a.x||e+s<=a.y||t>=a.x+a.w||e>=a.y+a.h)continue;const c=r/xn;for(let l=0;l<a.rows;l++)for(let h=0;h<a.cols;h++){const[u,d]=[a.x*r+h*c,a.y*r+l*c],f=Math.hypot(Math.max(t*r-u,0,u-(t+n)*r),Math.max(e*r-d,0,d-(e+s)*r));f<5&&(a.low[l*a.cols+h]*=at(f,1.2,5))}a.pieces=a.pieces.filter(l=>l.x<t*r-1||l.z<e*r-1||l.x>(t+n)*r+1||l.z>(e+s)*r+1),a.key="",this.look&&this.lay(a)}}paint(t){t.uniforms.oreMap={value:this.left},t.uniforms.oreSize={value:new Ct(this.map.width*this.ts,this.map.height*this.ts)},t.vertexShader=`attribute float mine;varying float vMine;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMine=mine;`),t.fragmentShader=`uniform sampler2D oreMap;uniform vec2 oreSize;varying float vMine;float mineGold=0.;
${Np}
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.16)*mineGold*glint(vAt,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)}build(t,e,n){this.look={group:t,material:e,ground:n};const s={heap:[$o(),$o(4,9),$o(2,6)],chunk:[ps(1,3),ps(0,3),ps(0,3)],boulder:[ps(2,8),ps(1,8),ps(0,8)]},i=$l(!1),r=$l(!0);for(const a of this.pits){this.lay(a),a.shapes={heap:[],chunk:[],boulder:[]};const c=l=>{const h=Math.max(1,a.pieces.filter(g=>g.kind===l).length),u=new pn(new Float32Array(h*2),2),d=s[l].map(g=>{const v=new ce;for(const m of["position","normal"])v.setAttribute(m,g.attributes[m]);return v.setIndex(g.index),v.setAttribute("lode",u)});a.shapes[l]=d;const f=new De(d[0],l==="heap"?i:r,h);return f.count=0,f.receiveShadow=!0,f.boundingSphere=new Qn(new A(a.cx,n.height(a.cx,a.cz)+2,a.cz),Math.hypot(a.w,a.h)*this.ts*.5+3),t.add(f),f};a.meshes={heap:c("heap"),chunk:c("chunk"),boulder:c("boulder")}}this.measure()}lay(t){const{group:e,material:n,ground:s}=this.look,{cols:i,rows:r}=t,a=this.ts/xn,[c,l]=[t.x*this.ts,t.y*this.ts],h=new Float32Array(i*r*3),u=new Float32Array(i*r*3),d=new Float32Array(i*r*4),f=new Float32Array(i*r*3),g=(x,y)=>h[(y*i+x)*3+1];for(let x=0;x<r;x++)for(let y=0;y<i;y++){const[_,w,S]=[c+y*a,l+x*a,x*i+y];h.set([_,s.height(_,w),w],S*3),d.set(s.soil(_,w),S*4),f.set(s.cover(_,w),S*3)}const v=(x,y,_,w,S)=>{if(S===0)return;const[C,P]=[g(x-_*S,y-w*S),g(x+_*(er-S),y+w*(er-S))];h[(y*i+x)*3+1]=zt(C,P,S/er)};for(const x of[0,r-1])for(let y=0;y<i;y++)v(y,x,1,0,y%er);for(const x of[0,i-1])for(let y=0;y<r;y++)v(x,y,0,1,y%er);const m=new A;for(let x=0;x<r;x++)for(let y=0;y<i;y++)y===0||x===0||y===i-1||x===r-1?s.lean(c+y*a,l+x*a,m):m.set(g(y-1,x)-g(y+1,x),2*a,g(y,x-1)-g(y,x+1)).normalize(),m.toArray(u,(x*i+y)*3);t.indexes=Rw.map(x=>{const y=[];for(let _=0;_<r-1;_+=x)for(let w=0;w<i-1;w+=x){const[S,C,P,b]=[_*i+w,_*i+w+x,(_+x)*i+w,(_+x)*i+w+x];Math.abs(h[S*3+1]-h[b*3+1])<Math.abs(h[C*3+1]-h[P*3+1])?y.push(S,P,b,S,b,C):y.push(S,P,C,C,P,b)}return new ae(new Uint32Array(y),1)});const p=new ce;if(p.setAttribute("position",new ae(h,3)),p.setAttribute("normal",new ae(u,3)),p.setAttribute("soil",new ae(d,4)),p.setAttribute("cover",new ae(f,3)),p.setAttribute("mine",new ae(t.known?t.inside:new Float32Array(t.inside.length),1)),p.setIndex(t.indexes[Math.max(0,t.detail)]),t.ground){t.ground.geometry.dispose(),t.ground.geometry=p;return}t.ground=new ee(p,n),t.ground.renderOrder=.3,t.ground.receiveShadow=!0,e.add(t.ground)}share(t){return this.map.tiles[t]==="ore"?K(this.map.oreAmount[t]/Sw,0,1):0}measure(){const t=this.left.image.data;let e=!1;for(let n=0;n<t.length;n++){if(!this.was[n])continue;const s=Math.round(this.share(n)*255);s!==t[n]&&(e=!0),t[n]=s}e&&(this.left.needsUpdate=!0)}press(t,e){this.at(t,e)&&this.wheels.push({x:t,z:e})}frame(t,e,n){if(!(!this.look||(this.wait-=e)>0)){this.wait=Ew,this.measure();for(const s of this.pits){for(const h of this.wheels)if(this.at(h.x,h.z)===s)for(const u of s.pieces)u.flat||Math.abs(u.x-h.x)>2.7||Math.abs(u.z-h.z)>2.7||(u.flat=!0,s.key="");const i=(Math.hypot(t.x-s.cx,t.z-s.cz)-Math.hypot(s.w,s.h)*this.ts*.35)*n,r=h=>s.detail>=0&&s.detail<=h?6:0,a=i<Tw+r(0)?0:i<Aw+r(1)?1:2;let c=0;for(const h of s.pieces)c+=Math.round(this.share(h.tile)*40);const l=`${a}:${c}`;l!==s.key&&(s.key=l,this.simplify(s,a),this.place(s,a))}this.wheels.length=0}}simplify(t,e){if(t.detail!==e){t.detail=e,t.ground.geometry.setIndex(t.indexes[e]);for(const[n,s]of Object.entries(t.meshes))s.geometry=t.shapes[n][e],s.castShadow=e===0&&n!=="chunk"}}place(t,e){const n=new Ae,s=new A,{height:i,lean:r}=this.look.ground,a={heap:0,chunk:0,boulder:0};for(const c of t.known?t.pieces:[]){const l=this.share(c.tile);if(!(l>c.from||c.from===0&&l>0||c.to===0&&l===0)||l>c.to||c.size<[0,.6,1.1][e])continue;const h=t.meshes[c.kind],u=a[c.kind];if(u>=h.instanceMatrix.count)continue;a[c.kind]++;const d=c.kind==="heap"?c.size*(.42+.58*Math.sqrt(l)):c.size,f=c.luck;c.kind==="heap"?(r(c.x,c.z,s),n.quaternion.setFromUnitVectors(n.up,s),n.rotateY(f*6.28),n.scale.set(d,d*(.8+.4*f)*(c.flat?.3:1),d*(.8+f*7%1*.35))):(n.rotation.set(f*13%6.28,f*6.28,f*29%6.28),n.scale.set(d,d*(.72+f*5%1*.3),d*(.8+f*11%1*.3)));const g=c.kind==="heap"?-.06:d*(c.flat?-.22:c.kind==="boulder"?.2:.16);n.position.set(c.x,i(c.x,c.z)+g,c.z),n.updateMatrix(),h.setMatrixAt(u,n.matrix),h.geometry.attributes.lode.setXY(u,c.gold,f*17)}for(const[c,l]of Object.entries(t.meshes))l.count=a[c],l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.lode.needsUpdate=!0}}function Pw(o,t,e){const n=r=>{const a=new Float32Array(o*t);for(let l=0;l<t;l++)for(let h=0;h<o;h++)a[l*o+h]=e(h,l)===r?0:1e6;const c=(l,h,u)=>{const d=h*o+l,f=(g,v,m)=>{const[p,x]=[l+g,h+v];p>=0&&x>=0&&p<o&&x<t&&(a[d]=Math.min(a[d],a[x*o+p]+m))};f(-u,0,1),f(0,-u,1),f(-u,-u,1.41),f(u,-u,1.41)};for(let l=0;l<t;l++)for(let h=0;h<o;h++)c(h,l,1);for(let l=t-1;l>=0;l--)for(let h=o-1;h>=0;h--)c(h,l,-1);return a},[s,i]=[n(!0),n(!1)];return s.map((r,a)=>i[a]-r)}function Iw(o,t,e,n){const s=new Float32Array(Math.max(t,e)),i=(r,a)=>{for(let c=0;c<r;c++){let l=0;for(let h=-n;h<=n;h++)l+=o[a(K(c+h,0,r-1))];s[c]=l/(2*n+1)}for(let c=0;c<r;c++)o[a(c)]=s[c]};for(let r=0;r<e;r++)i(t,a=>r*t+a);for(let r=0;r<t;r++)i(e,a=>a*t+r)}function ps(o,t){const e=new Ir(.5,o),n=e.attributes.position,s=a=>_n(t,a,71)/4294967296,i=Array.from({length:9},(a,c)=>({n:new A(s(c)-.5,s(c+20)-.5,s(c+40)-.5).normalize(),d:.3+s(c+60)*.12})),r=new A;for(let a=0;a<n.count;a++){r.fromBufferAttribute(n,a),r.multiplyScalar(.9+.25*Dn(r.x*5+9,r.y*5+r.z*7+9,t));for(const c of i){const l=r.dot(c.n)-c.d;l>0&&r.addScaledVector(c.n,-l)}n.setXYZ(a,r.x,r.y,r.z)}return e.computeVertexNormals(),e}function $o(o=6,t=16){const e=[],n=[];for(let i=0;i<=o;i++)for(let r=0;r<t;r++){const a=r/t*Math.PI*2,c=i/o,l=c*.5*(.84+.32*Dn(Math.cos(a)*1.7+5,Math.sin(a)*1.7+5,31)),h=.34*(1-c)**1.15*(i===0?.93:1)+(i&&i<o?(Dn(r*(14.4/t)+3,i*(10.2/o),32)-.5)*.085:0);if(e.push(Math.cos(a)*l,Math.max(0,h),Math.sin(a)*l),i===o)continue;const[u,d]=[i*t+r,i*t+(r+1)%t];n.push(u,d,u+t,d,d+t,u+t)}const s=new ce;return s.setAttribute("position",new Xt(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function $l(o){const t=new Pe({flatShading:o});return t.onBeforeCompile=e=>{Cr(e),e.vertexShader=`attribute vec2 lode;varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLode=lode;vSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vIn=position*vSize;`),e.fragmentShader=`varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;float gold_=0.;
${Np}
       float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
       float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
         return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
       // Loose stones: the nearest one's number, and how close its middle is
       vec2 stones(vec3 p){vec3 i=floor(p-.5);vec2 b=vec2(9.,0.);for(int x=0;x<=1;x++)for(int y=0;y<=1;y++)for(int z=0;z<=1;z++){vec3 q=i+vec3(x,y,z);float r=h3(q);vec3 c=q+.5+.3*sin(vec3(r*31.,r*57.,r*93.));float d=dot(p-c,p-c);if(d<b.x)b=vec2(d,r);}return b;}
      `+e.fragmentShader.replace("#include <color_fragment>",o?`vec3 q=vIn+vLode.y;float a=n3(q*2.1),b=n3(q*7.);
               vec3 c=mix(vec3(.085,.077,.07),vec3(.25,.232,.205),a*.65+b*.35)*(.8+.4*n3(q*19.));
               float v=abs(n3(q*1.3+7.)+.22*b-.61);gold_=smoothstep(.032,.01,v)*smoothstep(.3,.5,n3(q*3.7))*vLode.x;
               gold_=max(gold_,smoothstep(.84,.89,b)*vLode.x*.8);
               diffuseColor.rgb=mix(c,vec3(.70,.38,.055)*(.45+.75*b),gold_);`:`vec3 q=vIn+vLode.y;float far=smoothstep(35.,90.,vFogDepth);vec2 k=far<1.?stones(q*7.5):vec2(.3,.5);
               float shade=mix(smoothstep(.62,.05,k.x),.62,far);
               vec3 earth=mix(vec3(.105,.058,.03),vec3(.27,.165,.09),fract(k.y*7.));
               float rich=smoothstep(.42,.72,n3(q*1.9+3.))*.62+.07;gold_=mix(step(1.-rich*vLode.x,k.y),rich*vLode.x*.9,far);
               diffuseColor.rgb=mix(earth,vec3(.60,.31,.04)*(.62+.6*fract(k.y*13.)),gold_)*(.32+.85*shade);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.68,.18)*gold_*glint(vIn+vLode.y,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)},t.customProgramCacheKey=()=>`ra-ore-${o}`,t}const yc=-.5,nr=5.15,Lw=.9;function Dw(o,t,e,n){const s=new Float32Array(t*e).fill(yc);for(const i of o)for(let r=1;r<i.length;r++){const[a,c]=[i[r-1],i[r]],[l,h]=[c.x-a.x,c.z-a.z],u=l*l+h*h||1,[d,f]=[Math.max(0,Math.ceil((Math.min(a.z,c.z)-nr)/n)),Math.min(e-1,(Math.max(a.z,c.z)+nr)/n)],[g,v]=[Math.max(0,Math.ceil((Math.min(a.x,c.x)-nr)/n)),Math.min(t-1,(Math.max(a.x,c.x)+nr)/n)];for(let m=d;m<=f;m++)for(let p=g;p<=v;p++){const x=K(((p*n-a.x)*l+(m*n-a.z)*h)/u,0,1),y=yc+(nr-Math.hypot(p*n-a.x-x*l,m*n-a.z-x*h))/2;y>s[m*t+p]&&(s[m*t+p]=y)}}for(let i=0;i<e;i++)for(let r=0;r<t;r++){const a=i*t+r;s[a]>yc&&(s[a]-=.2+Lw*(Dn(r*n/11,i*n/11,71)-.5))}return s}const xd=`float way=smoothstep(.15,.95,vSoil.x+(e2.g-1.)*.8+(e1.g-1.)*.4);
           way*=mix(.62,1.,smoothstep(.55,.05,abs(vSoil.x-1.25)))*mix(.6,1.,smoothstep(.75,1.15,big*.5+e2.g*.5));`;function _d(o,t,e,n){const s=Math.min(Math.floor(t),n-2),i=Math.min(Math.floor(e),o.length/n-2),[r,a,c]=[t-s,e-i,i*n+s];return(o[c]*(1-r)+o[c+1]*r)*(1-a)+(o[c+n]*(1-r)+o[c+n+1]*r)*a}const zp=o=>l0(o)&&!yr(),Mc=78,ir=620,wc=48,ql=6,yd={x:25,z:32},Op={value:Array.from({length:ql},()=>new Zt)};function Md(o){return!zp(o)||Tf(o).shadow===0?{head:"",body:"",key:"",use:()=>{}}:{head:`uniform vec4 cloudShades[${ql}];`,body:`float overcast=0.;for(int i=0;i<${ql};i++){vec4 q=cloudShades[i];vec2 o=(vAt.xz-q.xy)*q.z;o.y*=1.35;overcast=max(overcast,q.w*(1.-smoothstep(.45,1.,length(o)+(big-1.)*.5)));}diffuseColor.rgb*=1.-overcast;`,key:"-clouds",use:t=>void(t.cloudShades=Op)}}const hi=256,ui=144;function Uw(){const o=document.createElement("canvas");o.width=hi*2,o.height=ui*2;const t=o.getContext("2d");for(let e=0;e<h0;e++){const n=t.createImageData(hi,ui),s=300+e*20,i=(a,c)=>Ph(a*3.7+.5,c*5.3+.5,s),r=Array.from({length:11},(a,c)=>{const l=.16+.68*c/10,h=1-Math.abs(l-.5)*2,u=.045+.1*h*(.45+i(c,1));return{x:l,y:.17+u*.6+.15*h*i(c,2),r:u}});for(let a=0;a<ui;a++)for(let c=0;c<hi;c++){const l=(c+.5)/hi,h=(ui-a-.5)/ui*(ui/hi),u=Ph(l*9,h*9,s+5)-.48;let d=0,f=0;for(const x of r){const y=Math.exp(7*(1-Math.hypot(l-x.x,h-x.y)/x.r));d+=y,f+=y*(.6+(h-x.y)/x.r*.34-(l-x.x)/x.r*.14)}const g=Math.log(d)/7+u*1.5;f=K(f/d+u*.6,0,1);const v=at(h+u*.05,.12,.18)*at(h,.55,.46),m=(a*hi+c)*4,p=255*f*(.4+.6*at(h+u*.12,.13,.33));n.data[m]=n.data[m+1]=n.data[m+2]=p,n.data[m+3]=255*at(g,0,.45)*v}t.putImageData(n,e%2*hi,Math.floor(e/2)*ui)}return o}class bh{constructor(t){M(this,"mesh");M(this,"at",new pn(new Float32Array(wc*4),4));M(this,"kind",new pn(new Float32Array(wc*2),2));M(this,"art");this.art=new an(Uw());const e=new xa,n=new en(1,1);e.index=n.index,e.setAttribute("position",n.getAttribute("position")),e.setAttribute("uv",n.getAttribute("uv")),e.setAttribute("at",this.at),e.setAttribute("kind",this.kind),e.instanceCount=0;const s=new Ke({transparent:!0,depthWrite:!1,blending:mi,uniforms:{art:{value:this.art},haze:{value:Mi},cloud:{value:Ee.cloud},show:{value:1}},vertexShader:`attribute vec4 at;attribute vec2 kind;varying vec2 vUv;varying float far;
        void main(){vec3 to=normalize(cameraPosition-at.xyz);vec3 side=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,side);
          vUv=vec2((kind.y>.5?1.-uv.x:uv.x)*.5+mod(kind.x,2.)*.5,uv.y*.5+(kind.x<1.5?.5:0.));
          far=distance(cameraPosition.xz,at.xz);
          gl_Position=projectionMatrix*viewMatrix*vec4(at.xyz+side*position.x*at.w+up*position.y*at.w*${(ui/hi).toFixed(4)},1.);}`,fragmentShader:`uniform sampler2D art;uniform vec3 haze,cloud;uniform float show;varying vec2 vUv;varying float far;
        void main(){vec4 p=texture2D(art,vUv);float a=p.a*show*.92*(1.-smoothstep(${(ir*.62).toFixed(1)},${ir.toFixed(1)},far));if(a<.01)discard;
          vec3 c=cloud*mix(.34,1.12,p.r);
          gl_FragColor=vec4(mix(c,haze,smoothstep(60.,${ir.toFixed(1)},far)*.75),a);
          #include <colorspace_fragment>
        }`});this.mesh=new ee(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}static for(t,e){return zp(t)?new bh(e):null}frame(t,e,n){const{x:s,y:i,z:r}=e.position,{material:a,geometry:c}=this.mesh,l=1-at(i-n,Mc*.45,Mc*.85);a.uniforms.show.value=l,this.mesh.visible=l>0;const h=ir*jt,u=v=>Math.hypot(v.x-s,v.z-r),d=c0(t,s*jt-h,r*jt-h,s*jt+h,r*jt+h).map(v=>({...v,x:q(v.x),z:q(v.y),size:q(v.size)})).sort((v,m)=>u(v)-u(m)),f=Tf(t).shadow*1.35;if(Op.value.forEach((v,m)=>{const p=d[m];p?v.set(p.x+yd.x,p.z+yd.z,2/p.size,f):v.set(0,0,1,0)}),!this.mesh.visible)return;const g=d.filter(v=>u(v)<ir).slice(0,wc).reverse();g.forEach((v,m)=>{this.at.setXYZW(m,v.x,n+Mc+v.size*.2+v.kind*5,v.z,v.size*1.5),this.kind.setXY(m,v.kind,v.flip?1:0)}),c.instanceCount=g.length,this.at.needsUpdate=this.kind.needsUpdate=!0}dispose(){this.art.dispose()}}const Mo=1.15,kw=.13,_s=1.55,wd=.43,qo=.6,Fw=.18,bd=9e3,Nw=40,Sd=[{off:.2,rows:2,gaps:0},{off:.6,rows:2,gaps:.1},{off:1.05,rows:1,gaps:.62}],zw=1.45,Ow=4,Ed=6,$n=22,Tn=8,Bp=4,Bi={map:{value:null},size:{value:new Ct(1,1)},any:{value:0}},ha=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeAny;
  float trenchAt(vec2 p){if(holeAny<.5)return 9.;float d=texture2D(holeMap,p/holeSize).r;return d>.995?9.:(d*2.-1.)*${Bp.toFixed(1)};}`,Yl="float dug=trenchAt(vAt.xz);if(dug<-.05)discard;",Td="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(.55,1.5+e1.g*2.4,dug))*.8);";function ua(o){o.holeMap=Bi.map,o.holeSize=Bi.size,o.holeAny=Bi.any}const ms=o=>o.state>0;class Bw{constructor(t,e,n){M(this,"line",new Ih([],1));M(this,"dug",new Map);M(this,"level",!0);M(this,"ts");M(this,"wide");M(this,"picture");M(this,"walls");M(this,"floor");M(this,"bags");M(this,"key","");M(this,"shape","");M(this,"made",new Map);this.land=e;const{map:s}=n.state;this.ts=q(s.tileSize),this.wide=s.width;const[i,r]=[s.width*Tn,s.height*Tn];this.picture=new Pr(new Uint8Array(i*r).fill(255),i,r,Fs),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=tn,this.picture.needsUpdate=!0,Bi.map.value=this.picture,Bi.size.value.set(s.width*this.ts,s.height*this.ts),Bi.any.value=0;const a=c=>{const l=new an(f0(c));return l.colorSpace=Te,l.wrapS=l.wrapT=Cs,l.anisotropy=4,new ee(new ce,la(new Pe({map:l,vertexColors:!0})))};this.walls=a(!1),this.floor=a(!0),this.bags=new De(Vw(),la(new Pe({map:Ww()})),bd),this.bags.count=0;for(const c of[this.walls,this.floor,this.bags])c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,t.add(c)}update(t){const{state:e}=t,n=t.getVisionTeam(),s=e.trenches.filter(c=>t.isFullVisionActive()||t.canShareVision(n,c.team)||c.known>>n&1),i=c=>c.progress>=1?1:Math.ceil(c.progress*Ed)/(Ed+1),r=s.map(c=>`${c.id}:${i(c)}`).join();if(r===this.key)return;this.key=r,this.line=new Ih(s.map(c=>({tx:c.tx,ty:c.ty,state:c.progress>0?2:0})),this.wide),this.dug.clear(),s.forEach((c,l)=>this.dug.set(this.line.nodes[l],i(c))),this.level=s.every(c=>c.progress>=1||c.progress===0);const a=s.map(c=>`${c.id}:${c.progress>0}`).join();a!==this.shape&&this.cutOut(),this.shape=a,this.build()}edge(t,e,n){return t*this.ts-Mo-kw*u0(e,n)}cutOut(){const t=this.picture.image.data;t.fill(255);const e=this.wide*Tn,n=new Set;for(const s of this.line.nodes){if(!ms(s))continue;const i=this.line.around(s,ms);for(let r=Math.max(0,s.ty-1);r<=s.ty+1;r++)for(let a=Math.max(0,s.tx-1);a<=Math.min(this.wide-1,s.tx+1);a++){const c=r*this.wide+a;if(!n.has(c)){n.add(c);for(let l=0;l<Tn*Tn;l++){const[h,u]=[a*Tn+l%Tn,r*Tn+Math.floor(l/Tn)],d=u*e+h;if(d>=t.length)continue;const[f,g]=[(h+.5)/Tn,(u+.5)/Tn];t[d]=K(Math.round((this.edge(this.line.near(f,g,i).far,f,g)/Bp+1)*127.5),0,255)}}}}this.picture.needsUpdate=!0,Bi.any.value=n.size?1:0}share(t,e){if(this.level)return 1;let[n,s]=[0,0];for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++){const a=this.line.node(Math.floor(t)+r,Math.floor(e)+i);if(!a||!ms(a))continue;const c=1/(.02+(t-a.x)**2+(e-a.y)**2)**3;n+=c*(this.dug.get(a)??1),s+=c}return s?n/s:1}build(){const t=new wo,e=new wo,n=this.line.nodes.filter(ms),s=n.length<=Nw,i=new Map;let r=0;for(const a of n){let c=`${s}${this.line.keyOf(a)}`;for(let d=0;d<25;d++){const f=this.line.node(a.tx-2+d%5,a.ty-2+Math.floor(d/5));c+=f?`,${this.dug.get(f)}`:","}const l=a.ty*this.wide+a.tx,h=this.made.get(l),u=(h==null?void 0:h.key)===c?h:this.make(a,c,s);i.set(l,u),t.add(u.walls),e.add(u.floor);for(const d of u.bags){if(r>=bd)break;this.bags.setMatrixAt(r,d.at),this.bags.setColorAt(r++,Hw.setHSL(d.hue,d.full,d.light))}}this.made=i;for(const[a,c]of[[this.walls,t],[this.floor,e]])a.geometry.dispose(),a.geometry=c.make(),a.visible=n.length>0;this.bags.count=r,this.bags.visible=r>0,this.bags.instanceMatrix.needsUpdate=!0,this.bags.instanceColor&&(this.bags.instanceColor.needsUpdate=!0)}make(t,e,n){const{ts:s,line:i}=this,[r,a,c]=[new wo,new wo,new Ae],l=[],h=(_,w)=>this.land.height(_*s,w*s),u=i.around(t,ms),d=(_,w=0)=>i.edges(t,u,(S,C,P)=>this.edge(S,C,P)-_,.02,w),f=this.dug.get(t)===1;for(const _ of d(0,4)){const S=_.filter((P,b)=>b%3===0||b===_.length-1),C=6;r.grid(S.length,C+1,(P,b)=>{const E=S[P],I=-.06+(_s*this.share(E.x,E.y)+.16)*b/C;return{at:[E.x*s,h(E.x,E.y)-I,E.y*s],down:I,uv:null}})}const[g,v]=[Math.floor((t.x-.95)*$n),Math.floor((t.y-.95)*$n)],m=Math.ceil(1.9*$n)+1,p=new Map,x=(_,w)=>{const S=w*1e3+_;let C=p.get(S);if(C===void 0){const[P,b]=[(g+_)/$n,(v+w)/$n];p.set(S,C=this.edge(i.near(P,b,u).far,P,b))}return C};a.cells(m,(_,w)=>Math.min(x(_,w),x(_+1,w),x(_,w+1),x(_+1,w+1))>.12?!1:i.near((g+_+.5)/$n,(v+w+.5)/$n,u).node===t,(_,w)=>{const[S,C]=[(g+_)/$n,(v+w)/$n],P=this.share(S,C),b=wd*at(x(_,w),-.55-.1,-.55+.1)*at(P,.8,1),E=_s*P-b;return{at:[S*s,h(S,C)-E,C*s],down:E,uv:[S*s/2,C*s/2]}});const y=f?n?Sd:Sd.slice(0,1):[{off:.2,rows:1,gaps:.35}];for(const[_,{off:w,rows:S,gaps:C}]of y.entries())for(const P of d(w)){if(P.length<8)continue;const b=(Math.hypot(P[1].x-P[0].x,P[1].y-P[0].y)||.02)*(P.length-1)*s;for(let E=0;E<(S>1&&n?Ow-_:S);E++)for(const I of d0(P,qo/s,E)){const U=Lh(I.x*4,I.y*4,E*3+_*17),O=Lh(I.y*4,I.x*4,E+5);if(U<C)continue;const H=Math.sqrt(Math.max(0,((I.x-t.x)**2+(I.y-t.y)**2)*s*s-(Mo+w)**2));if(E>=S&&H<zw+(E-S)*.3)continue;const X=O*.06+E*.02,[G,et]=[I.x*s+I.nx*X,I.y*s+I.ny*X];c.position.set(G,this.land.height(G,et)+.08+E*Fw,et),c.rotation.set((U-.5)*.1,Math.atan2(I.nx,I.ny)+(O-.5)*(C>.3?.9:.24),(O-.5)*.12);const $=b/Math.max(1,Math.round(b/qo))/qo*(.97+O*.08);c.scale.set(Math.min(1.25,$),.94+U*.12,.95+O*.15),c.updateMatrix(),l.push({at:c.matrix.clone(),hue:.1+U*.02,full:.32+U*.12,light:.34+O*.13})}}return{key:e,walls:r,floor:a,bags:l}}depth(t,e){if(this.dug.size===0)return 0;const[n,s]=[t/this.ts,e/this.ts];return this.edge(this.line.near(n,s,ms).far,n,s)<0?_s*this.share(n,s):0}place(t,e,n,s,i,r){if(this.dug.size===0)return null;const a=this.line.spot(t/this.ts,e/this.ts);if(!a||(this.dug.get(a.node)??0)<1||a.off*this.ts>Mo)return null;const[c,l]=[a.x*this.ts,a.y*this.ts],[h,u]=[Math.cos(n),-Math.sin(n)];if(s)return r.set(c+a.ax*i*.45,l+a.ay*i*.45,_s,0);const d=h*-a.ay+u*a.ax,f=(Math.abs(d)<.12?1:Math.sign(d))*(Mo-.42);return r.set(c+a.ax*i*.72-a.ay*f,l+a.ay*i*.72+a.ax*f,_s-wd,1)}}const Hw=new Dt;function Gw(o,t,e,n){const s=K(n/.4,0,1)*.075,i=(r,a,c,l)=>Math.sin(o*r+t*a+e*c+l)+.7*Math.sin(o*c*1.9-t*r*1.3+e*a*2.1+l*3);return[i(2.3,3.1,1.7,.4)*s,i(3.7,1.3,2.9,2.1)*s*.5,i(1.9,2.7,3.3,4.2)*s]}class wo{constructor(){M(this,"places",[]);M(this,"uvs",[]);M(this,"colours",[]);M(this,"index",[])}corner({at:[t,e,n],down:s,uv:i},r=0){const a=Gw(t,e,n,s);this.places.push(t+a[0],e+a[1],n+a[2]),this.uvs.push(...i??[r/2,e/2]);const c=1.05-.45*K(s/_s,0,1);return this.colours.push(c,c,c),this.places.length/3-1}grid(t,e,n){const s=this.places.length/3,i=n(0,0).at;let r=i[0]+i[2],a=i;for(let c=0;c<t;c++){const l=n(c,0).at;r+=Math.hypot(l[0]-a[0],l[2]-a[2]),a=l;for(let h=0;h<e;h++)this.corner(n(c,h),r)}for(let c=0;c<t-1;c++)for(let l=0;l<e-1;l++){const h=s+c*e+l;this.index.push(h,h+1,h+e,h+1,h+e+1,h+e)}}cells(t,e,n){const s=new Map,i=(r,a)=>{const c=a*1e3+r;return s.has(c)||s.set(c,this.corner(n(r,a))),s.get(c)};for(let r=0;r<t;r++)for(let a=0;a<t;a++){if(!e(a,r))continue;const[c,l,h,u]=[i(a,r),i(a,r+1),i(a+1,r+1),i(a+1,r)];this.index.push(c,l,h,c,h,u)}}add(t){const e=this.places.length/3;for(const n of t.places)this.places.push(n);for(const n of t.uvs)this.uvs.push(n);for(const n of t.colours)this.colours.push(n);for(const n of t.index)this.index.push(e+n)}make(){const t=new ce;return t.setAttribute("position",new Xt(this.places,3)),t.setAttribute("uv",new Xt(this.uvs,2)),t.setAttribute("color",new Xt(this.colours,3)),t.setIndex(this.index),t.computeVertexNormals(),t}}function Vw(){const o=new Be(1,1,1,3,2,2),t=o.attributes.position;for(let e=0;e<t.count;e++){const[n,s,i]=[t.getX(e)*2,t.getY(e)*2,t.getZ(e)*2],r=(Math.abs(n)**4+Math.abs(s)**4+Math.abs(i)**4)**.25||1;t.setXYZ(e,n/r*(qo+.03)/2,s/r*.23/2,i/r*.38/2)}return o.computeVertexNormals(),o}function Ww(){const o=document.createElement("canvas");o.width=o.height=64;const t=o.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=2)for(let s=0;s<64;s+=2)t.fillStyle=`rgba(60,44,20,${.05+.22*p0(n*7+s*131)})`,t.fillRect(n,s,(n+s)%4?2:1,2);t.fillStyle="rgba(50,36,18,0.45)",t.fillRect(5,0,2,64);const e=new an(o);return e.colorSpace=Te,e}const Ce=.25,bc=2.4,Xw=1.7,Ad=9;class $w{constructor(t,e,n){M(this,"shore");M(this,"any");M(this,"bridges",[]);this.map=t,this.ts=e,this.bed=n;const{width:s,height:i,tiles:r}=t,a=r.map(u=>u==="water"||u==="bridge");if(this.any=a.includes(!0),this.shore=new Float32Array(s*i),!this.any)return;const c=da(s,i,u=>a[u]),l=da(s,i,u=>!a[u]);for(let u=0;u<a.length;u++)this.shore[u]=a[u]?.5-l[u]:c[u]-.5;const h=new Set;for(let u=0;u<r.length;u++){if(r[u]!=="bridge"||h.has(u))continue;const d=[u];h.add(u);let[f,g,v,m]=[s,0,i,0];for(;d.length;){const p=d.pop(),[x,y]=[p%s,Math.floor(p/s)];[f,g,v,m]=[Math.min(f,x),Math.max(g,x),Math.min(v,y),Math.max(m,y)];for(const _ of[x>0?p-1:-1,x<s-1?p+1:-1,p-s,p+s])_<0||_>=r.length||r[_]!=="bridge"||h.has(_)||(h.add(_),d.push(_))}this.bridges.push({x0:(f-1)*e,x1:(g+2)*e,z0:v*e,z1:(m+1)*e})}}shoreAt(t,e){if(!this.any)return 99;const{width:n,height:s}=this.map,i=K(t/this.ts-.5,0,n-1.001),r=K(e/this.ts-.5,0,s-1.001),[a,c]=[Math.floor(i),Math.floor(r)],l=(h,u)=>this.shore[u*n+h];return zt(zt(l(a,c),l(a+1,c),i-a),zt(l(a,c+1),l(a+1,c+1),i-a),r-c)}carve(t,e){return e>5?t:zt(Ce+.5,t,at(e,.2,5))-at(-e,-.35,1.3)*bc}deck(t,e){for(const n of this.bridges){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)continue;const s=(n.z0+n.z1)/2,i=(t-n.x0)/(n.x1-n.x0),r=Math.min(at(t-n.x0,0,Ad),at(n.x1-t,0,Ad));return zt(zt(this.bed(n.x0,s),this.bed(n.x1,s),i),Ce+Xw,r)+.04}return null}sheet(t){if(!this.any)return null;const{ts:e}=this,{width:n,height:s}=this.map,i=Math.ceil(t/e),r=[],a=[],c=[],l=new Map,h=n+i*2+1,u=(g,v)=>{const m=(v+i)*h+g+i;let p=l.get(m);return p===void 0&&(l.set(m,p=a.length),r.push(g*e,Ce,v*e),a.push(Ce-this.bed(g*e,v*e))),p};for(let g=-i;g<s+i;g++)for(let v=-i;v<n+i;v++){if(this.shoreAt((v+.5)*e,(g+.5)*e)>.95)continue;const[m,p,x,y]=[u(v,g),u(v+1,g),u(v,g+1),u(v+1,g+1)];c.push(m,x,p,p,x,y)}const d=new ce;d.setAttribute("position",new Xt(r,3)),d.setAttribute("deep",new Xt(a,1)),d.setIndex(c);const f=new ee(d,Yw());return f.frustumCulled=!1,f.renderOrder=1,f}build(){const t=new fi;if(!this.bridges.length)return t;const e=new Ae,n=new Be(1,1,1),s=[],i=[],r=[];for(const a of this.bridges){const[c,l]=[a.z1-a.z0,(a.z0+a.z1)/2],h=Math.round((a.x1-a.x0)/1.33),u=(a.x1-a.x0)/h,d=f=>this.deck(K(f,a.x0,a.x1),l);for(let f=0;f<h;f++){const g=a.x0+(f+.5)*u,v=Math.atan2(d(g+u/2)-d(g-u/2),u),m=d(g);for(let p=0;p<4;p++)s.push([g+(p-1.5)*u/4,m-.12+(p-1.5)*u/4*Math.tan(v),l,u/4-.035,.2,c,v]);for(const p of[-1,1]){const x=l+p*(c/2+.02);i.push([g,m-.35,x,u+.04,.5,.16,v]),i.push([g,m+1,x,u+.04,.09,.09,v],[g,m+.55,x,u+.04,.06,.06,v]),f%2===0&&i.push([g,m+.45,x,.1,1.15,.1,0])}if(f%6===3&&m>Ce+1)for(const p of[-.36,0,.36])r.push([g,(m+Ce-bc-.6)/2,l+p*c,1,m-Ce+bc+.6-.4,1.3,0])}}for(const[a,c]of[[s,"#6d5a43"],[i,"#575c54"],[r,"#8b8474"]]){const l=new De(n,la(new Pe({color:c})),a.length);a.forEach(([h,u,d,f,g,v,m],p)=>{e.position.set(h,u,d),e.scale.set(f,g,v),e.rotation.set(0,0,m),e.updateMatrix(),l.setMatrixAt(p,e.matrix)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,t.add(l)}return t}}function da(o,t,e){const n=new Float32Array(o*t).fill(1e6);for(let i=0;i<n.length;i++)e(i)&&(n[i]=0);const s=(i,r,a)=>{const c=r*o+i;for(const[l,h,u]of a){const[d,f]=[i+l,r+h];d>=0&&f>=0&&d<o&&f<t&&(n[c]=Math.min(n[c],n[f*o+d]+u))}};for(let i=0;i<t;i++)for(let r=0;r<o;r++)s(r,i,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);for(let i=t-1;i>=0;i--)for(let r=o-1;r>=0;r--)s(r,i,[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);return n}function qw(){const t=new Float32Array(16384),e=Array.from({length:26},(a,c)=>{const l=c*2.399,h=2+c*7%11;return[Math.round(Math.cos(l)*h),Math.round(Math.sin(l)*h),c*1.7,1/(h+2)]});for(let a=0;a<128;a++)for(let c=0;c<128;c++)for(const[l,h,u,d]of e)t[a*128+c]+=d*Math.sin((c*l+a*h)/128*Math.PI*2+u);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d"),i=s.createImageData(128,128);for(let a=0;a<128;a++)for(let c=0;c<128;c++){const l=(h,u)=>t[(u+128)%128*128+(h+128)%128];i.data.set([128+(l(c+1,a)-l(c-1,a))*150,128+(l(c,a+1)-l(c,a-1))*150,128+l(c,a)*60,255],(a*128+c)*4)}s.putImageData(i,0,0);const r=new an(n);return r.wrapS=r.wrapT=Cs,r}const jl={value:0};function Yw(){const o=new Ke({transparent:!0,depthWrite:!1,uniforms:{waves:{value:qw()},t:jl,haze:{value:Mi},middle:{value:Ee.middle},sun:{value:Os},day:{value:Ee.pictures},clouds:Ee.clouds,den:{value:.002},fine:Ls},vertexShader:`attribute float deep;varying float d,f;varying vec3 p;
      void main(){p=position;d=deep;vec4 m=viewMatrix*vec4(position,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform sampler2D waves;uniform vec3 haze,middle,sun,day;uniform float t,den,clouds,fine;varying float d,f;varying vec3 p;${Us}
      void main(){
        vec3 a=texture2D(waves,p.xz/9.+vec2(.012,.045)*t).rgb,b=texture2D(waves,p.zx/23.+vec2(-.021,.009)*t).rgb;
        vec2 s=(a.xy+b.xy-1.)*.36*exp(-f*.012);
        if(fine>.5)s+=(texture2D(waves,p.xz/2.7+vec2(.05,-.07)*t).xy+texture2D(waves,p.zx/1.1+vec2(.09,.06)*t).xy-1.)*.16*exp(-f*.05);
        vec3 n=normalize(vec3(s.x,1.,s.y)),v=normalize(cameraPosition-p);
        float k=max(dot(n,v),0.),fres=.04+.9*pow(1.-k,4.);vec3 r=reflect(-v,n);
        vec3 sky=mix(haze,middle,smoothstep(0.,.45,max(r.y,0.)));
        float dd=d+(a.z-.5)*.18;
        vec3 body=mix(vec3(.105,.105,.058),vec3(.018,.052,.050),smoothstep(.1,1.7,dd))*day;
        vec3 c=mix(body,sky,fres);c+=vec3(1.,.9,.7)*pow(max(dot(r,sun),0.),260.)*1.6*step(clouds,.9);if(fine>.5)c+=vec3(1.,.85,.6)*(pow(max(dot(r,sun),0.),900.)*9.+pow(max(dot(r,sun),0.),40.)*.12)*step(clouds,.9);
        float foam=smoothstep(.20,.04,dd)*smoothstep(-.06,.03,dd)*(.35+.65*b.z);c=asSeen(mix(c,vec3(.62,.63,.58)*day,foam*.55),seenAt(p.xz));
        float z=1.-exp(-den*den*f*f);
        gl_FragColor=vec4(mix(c,haze,z),max(smoothstep(-.03,.55,dd)*.93,foam*.5));
        #include <colorspace_fragment>
      }`});return ya(o.uniforms),o}const jw=.3,Kw=.5,Zw=new Zt(1,1,1,0),Rd=o=>`if(fine>.5){vec2 q=vAt.xz;float e=.02,k=exp(-vFogDepth*.045);
  #define HIGH(v) (texture2D(earthMap,(v)/5.).g*1.6+texture2D(earthMap,(v)/1.3).g*.45+texture2D(${o},(v)/6.).g*.5)
  float h0=HIGH(q);vec3 up=normalize(vUp+vec3(h0-HIGH(q+vec2(e,0.)),0.,h0-HIGH(q+vec2(0.,e)))*2.2*k);
  normal=normalize((viewMatrix*vec4(up,0.)).xyz);}`,Sc=7.4/jt,bo=420,ci=32,Cd=[[0,0],[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]];class Jw{constructor(t,e,n,s){M(this,"width");M(this,"depth");M(this,"inRock");M(this,"scenery");M(this,"group",new fi);M(this,"homes",[]);M(this,"flora");M(this,"biome");M(this,"waters");M(this,"wood",null);M(this,"shade",null);M(this,"mines");M(this,"seen");M(this,"planted","");M(this,"water",null);M(this,"sky");M(this,"groundOf");M(this,"ts");M(this,"clearable");M(this,"roads");M(this,"step",1);M(this,"ways",new Float32Array(0));this.scene=t,this.store=e,this.state=n,this.whole=s;const{map:i}=n;if(this.ts=q(i.tileSize),this.width=i.width*this.ts,this.depth=i.height*this.ts,this.biome=bf[i.theme],this.flora=new Mw(t,e),this.inRock=m0(i),this.waters=new $w(i,this.ts,(c,l)=>this.bed(c,l)),this.mines=new Cw(i,this.ts,(c,l)=>(1-at(this.rockAt(c,l),0,.7))*at(this.waters.shoreAt(c,l),1.3,2.6),c=>s()||Ql(this.state.map,c)>0),this.seen=new OM(i,this.ts),i.tiles.includes("forest")){const c=da(i.width,i.height,h=>i.tiles[h]==="forest"),l=da(i.width,i.height,h=>i.tiles[h]!=="forest");this.wood=c.map((h,u)=>h>0?h-.5:.5-l[u])}const r={...i,tiles:i.tiles.map((c,l)=>this.mines.had(l)?"ore":c)},a=g0(r);this.scenery=new v0(x0(r,a,n.oilDerricks)),this.sky=this.paintSky(),t.add(this.group),this.clearable=[...this.scenery.props.filter(c=>c.stands),...this.scenery.fields],this.roads=a.map(c=>c.map(l=>({x:q(l.x),z:q(l.y)})))}moveTo(t){this.state=t,this.mines.moveTo(t.map),this.seen.moveTo(t.map)}rockAt(t,e){const{width:n,height:s}=this.state.map,i=K(t/this.ts-.5,0,n-1.001),r=K(e/this.ts-.5,0,s-1.001),a=Math.floor(i),c=Math.floor(r),l=(h,u)=>this.inRock[u*n+h];return zt(zt(l(a,c),l(a+1,c),i-a),zt(l(a,c+1),l(a+1,c+1),i-a),r-c)}plantsNear(t,e,n){return this.flora.near(t,e,n,this.scenery)}get props(){return this.scenery.props}height(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95?this.bed(t,e):this.waters.deck(t,e)??Math.max(this.bed(t,e),Ce-.45)}surface(t,e){return this.wet(t,e)>0?Ce:this.height(t,e)}bed(t,e){var c,l;const{biome:n}=this;let s=n.hills*yo(t/61+20,e/61+20,3)+.16*Dn(t/6,e/6,7);const i=this.rockAt(t,e);if(i>.02){const h=i<1?i*(1.6-.6*i):1+(i-1)*.62,u=Math.abs(yo(t/13+3,e/13+9,3)-.44)*2.6;s+=n.rock*h*(.52+.95*K(u,0,1))}const r=((c=this.waters)==null?void 0:c.shoreAt(t,e))??99,a=Math.max(-t,t-this.width,-e,e-this.depth,0);if(a>0){const h=1-Math.abs(yo(t/95+31,e/95+7)-.47)*3.4,[u,d]=n.around;s+=at(a,8,130)*(u+d*Math.max(0,h))*(.5+.9*at(a,60,380))*at(r,1,12)}return this.mines&&(s-=this.mines.lower(t,e)),(l=this.waters)!=null&&l.any?this.waters.carve(s,r):s}under(t,e){if(!this.mines.at(t,e))return this.height(t,e);let n=0;for(const[s,i]of Cd)n+=this.height(t+s,e+i);return n/Cd.length}wet(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95||this.waters.deck(t,e)!==null?0:Math.max(0,Ce-this.bed(t,e))}shallow(t,e){return this.waters.any&&this.waters.shoreAt(t,e)>-1.2}isWater(t,e){if(!this.waters.any||this.waters.deck(t,e)!==null)return!1;const{map:n}=this.state;return n.tiles[Math.floor(e/this.ts)*n.width+Math.floor(t/this.ts)]==="water"}shore(t,e){return this.waters.shoreAt(t,e)}press(t,e){this.mines.press(t,e)}level(t,e,n,s){this.mines.fill(t,e,n,s)}slope(t,e,n,s=1.6){return this.waters.any&&this.waters.deck(t,e)!==null?n.set(this.height(t-s,e)-this.height(t+s,e),2*s,0).normalize():n.set(this.height(t-s,e)-this.height(t+s,e),2*s,this.height(t,e-s)-this.height(t,e+s)).normalize()}closed(t,e){const{map:n}=this.state,s=Math.floor(t/this.ts),i=Math.floor(e/this.ts);if(s<1||i<1||s>=n.width-1||i>=n.height-1)return!0;const r=n.tiles[i*n.width+s];return r==="rock"||r==="water"||r==="forest"}async build(){const t=this.biome.main==="snow",[e,n,s]=await Promise.all(["earth","grass",...t?["snow"]:[]].map(l=>this.store.texture(`tex/${l}.webp`)));for(const l of t?[e,n,s]:[e,n])l.wrapS=l.wrapT=Cs,l.anisotropy=8;const i=this.state.map.theme==="mountains";this.groundOf=l=>i?this.groundMaterial(e,n,l):this.landMaterial(e,n,s??null,l);const r=this.groundOf(!1);this.sow(),this.layGround(r),this.layCountry(r);const a=this.waters.sheet(bo);a&&(this.water=a,this.group.add(a,this.waters.build()));const c={tuft0:i?[1.05,.9,.62]:t?[.95,.92,.8]:[.72,.86,.48]};for(const[l,{kind:h,tone:u}]of Object.entries(Dh))c[`${Fr[h][0][0]}:${l}`]=u;await Promise.all([this.flora.build(c),this.layFields(),...this.build3D()])}soil(t,e,n,s,i){const{map:r}=this.state;K(Math.floor(t/this.ts),0,r.width-1),K(Math.floor(e/this.ts),0,r.height-1);const a=Af(r),c=t>=0&&e>=0&&t<=this.width&&e<=this.depth,l=u=>{let d=0;const f=t/this.ts-.5,g=e/this.ts-.5,v=Math.floor(f),m=Math.floor(g);for(const[p,x,y]of[[v,m,(1-f+v)*(1-g+m)],[v+1,m,(f-v)*(1-g+m)],[v,m+1,(1-f+v)*(g-m)],[v+1,m+1,(f-v)*(g-m)]]){const _=K(x,0,r.height-1)*r.width+K(p,0,r.width-1);(u==="ore"?this.mines.tells(_):(this.mines.had(_)&&!this.mines.tells(_)?a:r.tiles)[_]===u)&&(d+=y)}return d};return[c?_d(n,t/i,e/i,s):0,c?l("ore"):0,c?l("grass"):0,yo(t/24+50,e/24+50)]}lean(t,e,n,s){n.set(this.bed(t-s,e)-this.bed(t+s,e),2*s,this.bed(t,e-s)-this.bed(t,e+s)).normalize()}cover(t,e,n,s){const i=this.waters.shoreAt(t,e),r=this.shade&&n&&t>=0&&e>=0&&t<=this.width&&e<=this.depth?_d(this.shade,t/n,e/n,s):0;return[t<0||e<0||t>this.width||e>this.depth?0:at(-this.woodAt(t,e),-.9,.6),1-at(i,0,1.5),Math.min(1,r)]}woodAt(t,e){if(!this.wood)return 99;const{width:n,height:s}=this.state.map;return this.wood[K(Math.floor(e/this.ts),0,s-1)*n+K(Math.floor(t/this.ts),0,n-1)]}layGround(t){const e=this.step=this.ts/2,n=Math.round(this.width/e)+1,s=Math.round(this.depth/e)+1,i=this.ways=Dw(this.roads,n,s,e);for(let r=0;r<s-1;r+=ci)for(let a=0;a<n-1;a+=ci){const c=Math.min(ci,n-1-a),l=Math.min(ci,s-1-r);this.patch(a,r,c,l,e,t,(h,u)=>this.soil(h,u,i,n,e),0,(h,u)=>this.mines.covers(h>>1,u>>1),(h,u)=>this.cover(h,u,e,n))}this.mines.build(this.group,this.groundOf(!0),{height:(r,a)=>this.bed(r,a),lean:(r,a,c)=>this.lean(r,a,c,1.4),soil:(r,a)=>this.soil(r,a,i,n,e),cover:(r,a)=>this.cover(r,a,e,n)})}layCountry(t){const n=-Math.ceil(bo/11),[s,i]=[Math.ceil((this.width+bo)/11),Math.ceil((this.depth+bo)/11)],r=(c,l)=>c*11>=0&&l*11>=0&&(c+1)*11<=this.width&&(l+1)*11<=this.depth,a=new Float32Array(1);for(let c=n;c<i;c+=ci)for(let l=n;l<s;l+=ci)this.patch(l,c,Math.min(ci,s-l),Math.min(ci,i-c),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,a,1,11),1,r,(h,u)=>this.cover(h,u,0,0))}patch(t,e,n,s,i,r,a,c,l,h){const u=[],d=[],f=[],g=[],v=[],m=new A;for(let y=0;y<=s;y++)for(let _=0;_<=n;_++){const w=(t+_)*i,S=(e+y)*i,C=w>.1&&S>.1&&w<this.width-.1&&S<this.depth-.1;u.push(w,this.bed(w,S)-(c?C?1.2:.05:0),S),this.lean(w,S,m,c?5:1.4),d.push(m.x,m.y,m.z),f.push(...a(w,S)),h&&g.push(...h(w,S))}for(let y=0;y<s;y++)for(let _=0;_<n;_++){if(l!=null&&l(t+_,e+y))continue;const w=y*(n+1)+_;v.push(w,w+n+1,w+1,w+1,w+n+1,w+n+2)}if(v.length===0)return;const p=new ce;p.setAttribute("position",new Xt(u,3)),p.setAttribute("normal",new Xt(d,3)),p.setAttribute("soil",new Xt(f,4)),h&&p.setAttribute("cover",new Xt(g,3)),p.setIndex(v);const x=new ee(p,r);x.receiveShadow=!0,x.renderOrder=jw,this.group.add(x)}groundMaterial(t,e,n){const s=Md(this.state),i=new Pe;return i.onBeforeCompile=r=>{Cr(r),ua(r.uniforms),r.uniforms.fine=Ls,r.uniforms.plain=ia,r.uniforms.oneShade=sa,s.use(r.uniforms),n&&this.mines.paint(r),r.uniforms.earthMap={value:t},r.uniforms.grassMap={value:e},r.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),r.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${ha}${s.head}
`+r.fragmentShader.replace("#include <color_fragment>",`${Yl}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 sand=mix(vec3(.47,.345,.177),vec3(.62,.47,.265),smoothstep(.36,.60,vSoil.w+(big-1.)*.12));
           vec3 c=sand*mix(vec3(1.),grain,.62);
           vec3 g=texture2D(grassMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(grassMap,r*p/21.).rgb,.4);g/=vec3(.056,.0646,.0153);
           c=mix(c,vec3(.17,.17,.062)*g,smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.75);
           ${xd}
           c=mix(c,vec3(.33,.225,.118)*mix(vec3(1.),grain,.5),way*.85);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(.93,.72,vUp.y+(e2.g-1.)*.05);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.);
           vec3 rock=mix(vec3(.20,.095,.045),vec3(.60,.385,.195),layers*.5+.25*e2.g)*mix(vec3(1.),grain,.75);
           c=mix(c,rock,steep);
           ${n?vd:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Td}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${Ee.ground.toArray().map(a=>a.toFixed(3)).join(",")});${s.body}`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Rd("grassMap")}`)},i.customProgramCacheKey=()=>`ra-ground${n}${Ee.ground.getHexString()}${s.key}`,i}landMaterial(t,e,n,s){const i=this.biome,r=n??e,a=n?"vec3(.690,.717,.730)":"vec3(.056,.0646,.0153)",c=Md(this.state),l=new Pe;return l.onBeforeCompile=h=>{Cr(h),ua(h.uniforms),h.uniforms.fine=Ls,h.uniforms.plain=ia,h.uniforms.oneShade=sa,s&&this.mines.paint(h),c.use(h.uniforms),h.uniforms.earthMap={value:t},h.uniforms.mainMap={value:r},h.vertexShader=`attribute vec4 soil;attribute vec3 cover;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vCover=cover;vAt=position;vUp=normal;`),h.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,mainMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
${ha}${c.head}
`+h.fragmentShader.replace("#include <color_fragment>",`${Yl}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 g=texture2D(mainMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(mainMap,r*p/21.).rgb,.4);g/=${a};g=mix(vec3(1.),g,${n?"1.":".85"});
           float dry=smoothstep(.34,.62,vSoil.w+(big-1.)*.12);
           vec3 c=mix(${ti(i.lush)},${ti(i.dry)},dry)*g;
           float bare=smoothstep(1.36-${i.wear.toFixed(2)},1.75-${i.wear.toFixed(2)},big*.55+e2.g*.45+vSoil.w*.35);c=mix(c,${ti(i.bare)}*${n?"g":"mix(vec3(1.),grain,.7)"},bare*.8);
           c=mix(c,${ti(i.patchColour)}*${i.patch==="grass"&&!n?"g":"mix(vec3(1.),grain,.7)"},smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.85);
           ${n?"":"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.82);"}
           c=mix(c,${ti(i.floor)}*mix(vec3(1.),grain,.8),smoothstep(.2,.8,vCover.x+(e1.g-1.)*.3)*.9);
           float mud=smoothstep(.25,.95,vCover.y+(e2.g-1.)*.3);c=mix(c,vec3(.152,.104,.056)*grain,mud*.85);
           ${xd}c=mix(c,${ti(i.road)}*mix(vec3(1.),grain,.6),way*.88);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(${i.steep[0]},${i.steep[1]},vUp.y+(e2.g-1.)*.09);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.)*exp(-vFogDepth*.012);
           c=mix(c,mix(${ti(i.rockDark)},${ti(i.rockLight)},layers*.4+.35*e2.g)*mix(vec3(1.),grain,.75),steep);
           c*=1.-.5*vCover.z*(1.-fine*(1.-smoothstep(75.,100.,vFogDepth)));
           ${s?vd:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Td}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${Ee.ground.toArray().map(u=>u.toFixed(3)).join(",")});${c.body}`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Rd("mainMap")}`)},l.customProgramCacheKey=()=>`ra-land-${s}${this.state.map.theme}${Ee.ground.getHexString()}${c.key}`,l}paintSky(){const t=new Ke({side:nn,depthWrite:!1,fog:!1,uniforms:{h:{value:Mi},s:{value:Os},t:{value:0},middle:{value:Ee.middle},top:{value:Ee.top},cloud:{value:Ee.cloud},clouds:Ee.clouds,day:{value:Ee.pictures},peaks:{value:this.biome.peaks}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud,day;uniform float t,clouds,peaks;
        // Whole numbers only: with sines, some graphics chips round neighbours differently, and the clouds get straight edges
        vec4 mix_(vec4 x){return mod((x*34.+1.)*x,289.);}
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=mod(vec4(i.x,i.x+1.,i.x,i.x+1.),289.),b=mod(vec4(i.y,i.y,i.y+1.,i.y+1.),289.),q=mix_(mix_(a)+b)/289.;return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
        float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*n(p);p=p*2.07+9.;w*=.5;}return a;}
        void main(){vec3 v=normalize(d);float y=max(v.y,0.);
          vec3 c=mix(h,mix(middle,top,smoothstep(.15,.8,y)),smoothstep(0.,.30,y));
          vec2 p=v.xz/(y+.12);float k=smoothstep(1.15-clouds,1.45-clouds,fb(p*.7+t));c=mix(c,cloud*(.82+.25*fb(p*2.1)),k*clouds*smoothstep(.02,.2,y));
          float g=max(dot(v,s),0.);c+=vec3(1.,.85,.6)*(pow(g,900.)*3.+pow(g,14.)*.16)*step(clouds,.9);
          if(peaks>0.&&v.y>-.02){vec2 q=normalize(v.xz);for(int i=0;i<2;i++){float n0=float(i),w=1.-abs(fb(q*(2.6+n0*1.7)+n0*7.+3.)-.47)*3.2,hi=peaks*(1.-.42*n0)*(.25+.55*w+.22*fb(q*23.+n0*5.));
            if(v.y<hi){float lit=.5+.5*clamp((fb(q*31.+v.y*vec2(19.,-7.))-fb(q*31.+v.y*vec2(19.,-7.)+vec2(.35,.2)))*5.,-1.,1.);
              vec3 snow=mix(vec3(.30,.38,.52),vec3(.93,.94,.95),lit)*day;c=mix(snow,h,mix(.5,.32,n0)+(1.-clamp(v.y/hi,0.,1.))*.45);}}}
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}),e=new ee(new Lr(1400,32,20),t);return e.renderOrder=Kw,e.frustumCulled=!1,e.onBeforeRender=(n,s,i)=>{e.position.setFromMatrixPosition(i.matrixWorld),e.updateMatrixWorld()},this.scene.add(e),t}get meadow(){const{biome:t,step:e,state:n}=this,{map:s}=n,i=Math.round(this.width/e)+1,r=s.theme==="mountains",a=t.main==="snow",c=new A,l=new Set([...this.scenery.fields,...this.scenery.props.filter(f=>f.covers.length>1)].flatMap(f=>f.covers)),h=(f,g)=>{const[v,m]=[Math.floor(f/this.ts),Math.floor(g/this.ts)];if(this.mines.covers(v,m))return!0;const p=m*s.width+v;return this.scenery.built.has(p)||l.has(p)},u=(f,g)=>{const[v,m]=[Math.min(this.width,f*e),Math.min(this.depth,g*e)],[p,x,y,_]=this.soil(v,m,this.ways,i,e),[w,S,C]=this.cover(v,m,e,i);this.lean(v,m,c,1.4);const P=(1-at(p,.15,.55))*(1-at(x,.1,.4)),b=at(c.y,.86,.96),E=at(Dn(v/5.3,m/5.3,41),.25,.7),I=r?.05*E+.75*at(y,.3,.8):a?.75*at(y,.3,.8):(t.patch==="earth"?1-.93*at(y,.2,.6):1)*(.35+.65*E);return{y:this.bed(v,m),grass:I*P*b*(1-.75*w)*(1-at(S,.55,.9))*(1-.35*Math.min(1,C)),stones:(r?.3+.7*E:.12+.3*at(p,.2,.6))*(1-.5*x)*(1-at(S,.8,1))+.6*(1-b),dry:r?.9:at(_,.34,.62)}},d=(f,g)=>M0(f).map(v=>v*g);return{step:e,width:this.width,depth:this.depth,corner:u,taken:h,version:()=>this.scenery.built.size,green:d(a?t.patchColour:r?[120,116,66]:t.lush,1.1),straw:d(r?[186,158,98]:a?[150,142,98]:t.dry,1.05),stone:d(t.rockLight,.75),tufts:r||a?10:30,stonesEach:r?1.1:.4,high:r?.24:s.theme==="forest"?.3:.22}}sow(){const{map:t}=this.state,e=this.ts/2,n=Math.round(this.width/e)+1,s=Math.round(this.depth/e)+1,i=t.theme!=="mountains",r=new A,a=i?this.shade=new Float32Array(n*s):null,c=(h,u,d)=>{if(a){[h,u]=[h+d*.55,u+d*.45];for(let f=Math.max(0,Math.ceil((u-d)/e));f<=Math.min(s-1,(u+d)/e);f++)for(let g=Math.max(0,Math.ceil((h-d)/e));g<=Math.min(n-1,(h+d)/e);g++)a[f*n+g]+=1-at(Math.hypot(g*e-h,f*e-u),d*.35,d)}},l=(h,u,d,f,g,v,m,p,x="")=>{const y=Fr[h],[_,w]=y[g%y.length];this.flora.add({picture:_+x,x:u,y:this.bed(u,d)-.08,z:d,size:w*f*Sc,tone:.84+v*.3,turn:v>.5?1:-1,far:m,prop:p})};for(const h of this.scenery.props){const u=h.stands;if(!u||!Fr[u.kind])continue;const[d,f]=[q(u.x),q(u.y)],g=_n(u.x|0,u.y|0,77)/4294967296;i&&h.small&&(this.lean(d,f,r,1.4),r.y<.9)||(l(u.kind,d,f,u.size,u.variant,g,i?h.small?130:420:1e4,h),h.small||c(d,f,3.6))}this.sowWoods(l,c),this.sowFields(l)}species(t,e){let n=e*t.reduce((s,[,i])=>s+i,0);return(t.find(([,s])=>(n-=s)<0)??t[0])[0]}sowWoods(t,e){const{map:n,theme:s}={map:this.state.map,theme:this.state.map.theme},{woods:i,beyond:r,beyondDensity:a}=this.biome,c=(u,d,f)=>_n(u,d,f)/4294967296;for(let u=0;u<n.height;u++)for(let d=0;d<n.width;d++){if(n.tiles[u*n.width+d]!=="forest")continue;const f=-this.wood[u*n.width+d],g=f<1?2:1;for(let v=0;v<g;v++){const[m,p]=[(d+(v+c(d,u,80+v))/g)*this.ts,(u+.1+c(d,u,84+v)*.8)*this.ts],x=this.species(i,c(d,u,88+v));t(x,m,p,(f>1.5?1.18:.94)+c(d,u,92+v)*.3,_n(d,u,96+v),c(d,u,100+v)*.85,420,null),f<1&&e(m,p,4.4)}if(f<1&&s!=="himalaya"){const v=(s==="forest"||s==="delta")&&c(d,u,104)<.4?"banana":"bush";t(v,(d+c(d,u,105))*this.ts,(u+c(d,u,106))*this.ts,.8+c(d,u,107)*.35,_n(d,u,108),c(d,u,109)*.7,150,null)}}if(!a)return;const[l,h]=[230,10];for(let u=Math.floor(-l/h);u<(this.depth+l)/h;u++)for(let d=Math.floor(-l/h);d<(this.width+l)/h;d++){const[f,g]=[(d+c(d,u,110))*h,(u+c(d,u,111))*h],v=Math.max(-f,f-this.width,-g,g-this.depth);if(v<3)continue;const m=s==="forest"?1:_n(d>>2,u>>2,112)%100<45?1.6:.35;c(d,u,113)>a*m*(1.15-v/l)||this.waters.shoreAt(f,g)<.8||t(this.species(r,c(d,u,114)),f,g,.95+c(d,u,115)*.4,_n(d,u,116),c(d,u,117)*.8,420,null)}}sowFields(t){if(this.state.map.theme==="mountains")return;const e=_0[this.state.map.theme],[n,s]=[Math.cos(e),Math.sin(e)],[i,r]=[q(w0)*.93,q(b0)*.88];for(const a of this.scenery.fields){const c=a.crop&&Dh[a.crop.name];if(!c)continue;const[l,h]=[q(a.crop.x),q(a.crop.y)],u=Fr[c.kind][0][1]*Sc;let d=0;for(let f=-r/2;f<=r/2;f+=c.step)for(let g=-i/2;g<=i/2;g+=c.step){const v=_n(d++,a.x+a.y|0,120)/4294967296,[m,p]=[g+(v-.5)*c.step*.7,f+(v*7%1-.5)*c.step*.35];t(c.kind,l+m*n-p*s,h+m*s+p*n,c.high/u*(.85+v*.3),0,v*3%1,c.high>4?130:75,a,`:${a.crop.name}`)}}}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,s=n&&y0[n.kind];if(!n||!s)continue;const i=`p_${n.kind}${n.variant%s}`;t.add(i);const[r,a]=[q(n.x),q(n.y)],c=n.size*Sc;this.homes.push({prop:e,model:i,scale:c,at:new vt().makeScale(c,c,c).setPosition(r,this.height(r,a)+.02,a)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const s=la(new Pe({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(const i of this.scenery.fields){const[r,a]=[q(i.w),q(i.h)],c=new en(r,a,14,9);c.rotateX(-Math.PI/2),c.translate(q(i.x),0,q(i.y));const l=c.attributes.position,h=c.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,this.height(l.getX(d),l.getZ(d))+.1),h.setXY(d,(i.frame.x+h.getX(d)*i.frame.w)/e,1-(i.frame.y+(1-h.getY(d))*i.frame.h)/n);c.computeVertexNormals();const u=new ee(c,s);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=i,this.group.add(u)}}frame(t,e,n,s){ra.value=(ra.value+s)%3600,this.sky.uniforms.t.value+=2e-5,jl.value=(jl.value+s)%3600,this.water&&(this.water.material.uniforms.den.value=e),this.scenery.update(this.state,2,Yn.stations);let i=0;for(const a of this.clearable){const c=this.scenery.visibility(a);c<1&&(i+=1+Math.round(c*10))}const r=String(i);if(r!==this.planted){this.planted=r;for(const a of this.group.children){const c=a.userData.prop;c&&(a.visible=this.scenery.visibility(c)>.5)}}this.flora.frame(n,this.scenery,r,e,t.thrift);for(const a of this.homes){const c=this.scenery.visibility(a.prop)>.5&&this.store.get(a.model);c&&t.put(c,a.at,a.scale,{tint:Zw},170,60)}this.seen.frame(this.whole(),s)&&this.mines.discover(),this.mines.frame(n,s,t.thrift)}}function Pd(o,t=128){const e=document.createElement("canvas");return e.width=e.height=t,o(e.getContext("2d"),t),e}const Qw=(o,t)=>new Ue({map:o,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),Id=420,Kl=260,So=160,Eo=1.35,Ld=2.7;class t2{constructor(t,e){M(this,"board");M(this,"rings");M(this,"drops",[]);M(this,"marks",[]);M(this,"eye",new A);M(this,"a",new A);this.land=e,this.board=new bs(t,n2(),4,2,Id,!1,{tone:new Dt(1.05,1.14,1.2)}),this.rings=new e2(t)}throwUp(t,e,n,s,i,r,a,c=.35){this.drops.length>=Id||this.drops.push({p:t.clone(),v:e,size:n,grow:i,t:0,life:s,picture:Math.floor(k(0,3.99))+(a?4:0),strength:r,turn:k(-3,3),drag:c,far:0})}mark(t,e,n,s,i,r,a,c=0,l=0){this.marks.length>=Kl&&this.marks.shift(),this.marks.push({x:t,z:e,vx:c,vz:l,from:n,to:s,t:0,life:i,strength:r,foam:a,luck:k(0,9)})}hit(t,e){const n=this.a.set(t.x,Ce,t.z),s=n.distanceTo(this.eye)<220?1:.5,i=Math.sqrt(e);for(let r=0;r<34*s*i;r++){const a=r/(34*s*i),c=k(.2,2.1)*i*(1.15-a*.75),l=k(0,6.28);this.throwUp(n,new A(Math.cos(l)*c,(4+9.5*a**1.3)*i*k(.8,1.1),Math.sin(l)*c),k(2.3,3.3)*i*(1.15-a*.45),k(1.3,2.1)*i,.9,.95,r%4===0,.15)}for(let r=0;r<22*s;r++){const a=r/(22*s)*6.28+k(-.1,.1),c=k(3.4,5.6)*i;this.throwUp(n,new A(Math.cos(a)*c,k(4,7.5)*i,Math.sin(a)*c),k(.9,1.6)*i,k(1,1.5)*i,1,.85,!1)}for(let r=0;r<9*s;r++)this.throwUp(n.setY(Ce+k(.5,5)*i),new A(k(-1,1),k(1.5,3.5),k(-1,1)),k(3,4.5)*i,k(2.4,3.6),1.2,.34,!0,3);for(let r=0;r<3;r++)this.mark(t.x,t.z,1+r*.4,(13+r*5)*i,3+r*.9,.75-r*.16,!1);this.mark(t.x,t.z,2.5*i,7*i,5.5,.85,!0)}drop(t,e){const n=this.a.set(t.x,Ce,t.z);for(let s=0;s<3;s++)this.throwUp(n,new A(k(-.4,.4),k(3,5.4)*Math.sqrt(e),k(-.4,.4)),.75*Math.sqrt(e)+.1,.75,1,.85,!1);this.mark(t.x,t.z,.2,2.6*Math.sqrt(e)+.4,1.4,.7,!1)}step(t,e){if(Math.hypot(t-this.eye.x,e-this.eye.z)>So*.6)return;const n=this.a.set(t,Ce+.05,e);for(let s=0;s<3;s++)this.throwUp(n,new A(k(-1.1,1.1),k(1.2,2.4),k(-1.1,1.1)),k(.3,.5),.55,.9,.75,!1);this.mark(t,e,.25,1.9,1.5,.55,!1)}swim(t,e,n){if(Math.hypot(t-this.eye.x,e-this.eye.z)>So*.6)return;const[s,i]=[Math.cos(n),-Math.sin(n)];this.mark(t+s*.2,e+i*.2,.45,2.7,2.4,.5,!1),this.mark(t-s*1.1,e-i*1.1,.25,.95,1.5,.5,!0);for(let r=0;r<2;r++)this.throwUp(this.a.set(t-s*1.1,Ce+.03,e-i*1.1),new A(k(-.5,.5),k(.5,1.1),k(-.5,.5)),k(.12,.22),.4,.8,.6,!1)}puddle(t,e,n){if(!(t.distanceTo(this.eye)>So))for(const s of[Eo,-Eo]){const i=this.a.set(t.x+Math.sin(n)*s,t.y-.3,t.z+Math.cos(n)*s);this.throwUp(i,new A(-Math.cos(n)*e*.2+k(-.6,.6),k(1.2,2.2),Math.sin(n)*e*.2+k(-.6,.6)),k(.6,.95),k(.4,.6),1.4,.42,Math.random()<.5)}}wade(t,e){t.wet=!1;const n=Math.abs(t.speed);if(e<=0||n<.5||Math.hypot(t.x-this.eye.x,t.z-this.eye.z)>So)return 0;const[s,i]=[Math.cos(t.heading),Math.sin(t.heading)],r=Math.sign(t.speed),a=(t.wake-=n*e)<0;a&&(t.wake=.75);let c=0;for(const l of[Ld*r,-Ld*r])for(const h of[Eo,-Eo]){const[u,d]=[t.x+s*l+i*h,t.z-i*l+s*h];if(this.land.wet(u,d)<.03)continue;c++;const f=l*r>0,[g,v]=[i*Math.sign(h),s*Math.sign(h)],m=e*(f?9+n*3.4:5+n*1.8);for(let p=Math.floor(m+Math.random());p>0;p--){const x=k(.5,2.2)*(.5+n*.13),y=f?t.speed*k(.25,.7):-t.speed*k(0,.35);this.throwUp(this.a.set(u+k(-.3,.3),Ce+.1,d+k(-.3,.3)),new A(g*x+s*y,k(1.4,2.6)+n*k(.12,.34),v*x-i*y),k(.5,1)*(.75+n*.045),k(.6,1),1.3,.62,Math.random()<.3)}a&&(f?this.mark(u,d,.8,2.9,k(2.2,3.2),.42+Math.min(.3,n*.03),!0,g*(.7+n*.09),v*(.7+n*.09)):this.mark(u,d,.8,1.9,k(1.8,2.6),.6,!0),f&&Math.random()<.3&&this.mark(u,d,.6,4.6,2.6,.4,!1))}return t.wet=c>0,!c||(t.noise-=e)>0?0:(t.noise=k(.22,.42),K(n/10,.1,.8)*.12*c)}frame(t,e,n){this.eye.copy(e);const{drops:s,marks:i,board:r,rings:a}=this;for(let l=s.length-1;l>=0;l--){const h=s[l];h.t+=t,h.v.y-=(h.drag>1?1.6:9.8)*t,h.v.multiplyScalar(Math.exp(-t*h.drag)),h.p.addScaledVector(h.v,t),h.far=h.p.distanceToSquared(e),!(h.t<h.life&&(h.p.y>Ce-.3||h.v.y>0))&&(s[l]=s[s.length-1],s.pop())}s.sort((l,h)=>h.far-l.far),r.count=0,r.mesh.material.uniforms.den.value=n;for(const l of s){const h=l.t/l.life;r.put(l.p.x,l.p.y,l.p.z,l.size*(1+l.grow*h),l.picture,l.strength*at(h,0,.06)*(1-h)**.9,l.turn)}r.flush();let c=0;for(let l=i.length-1;l>=0;l--){const h=i[l];if((h.t+=t)>=h.life){i.splice(l,1);continue}const u=Math.exp(-t*.5);h.x+=h.vx*t,h.z+=h.vz*t,h.vx*=u,h.vz*=u;const d=h.t/h.life,f=h.from+(h.to-h.from)*(1-(1-d)**(h.foam?1.5:1.8));a.put(c++,h.x,h.z,f,h.strength*(1-d)**1.3*at(d,0,.05),h.foam,h.luck)}a.flush(c,n)}}class e2{constructor(t){M(this,"at");M(this,"look");M(this,"mesh");const e=new xa,n=new en(2,2).rotateX(-Math.PI/2);e.index=n.index,e.setAttribute("position",n.attributes.position),this.at=new pn(new Float32Array(Kl*3),3),this.look=new pn(new Float32Array(Kl*3),3),e.setAttribute("at",this.at),e.setAttribute("look",this.look),e.instanceCount=0,this.mesh=new ee(e,new Ke({transparent:!0,depthWrite:!1,uniforms:{haze:{value:Mi},day:{value:Ee.pictures},den:{value:.002}},vertexShader:`attribute vec3 at;attribute vec3 look;varying vec2 q;varying vec3 l;varying float f,s;
          void main(){q=position.xz;l=look;s=at.z;vec4 m=viewMatrix*vec4(at.x+q.x*s,${(Ce+.03).toFixed(3)},at.y+q.y*s,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 haze,day;uniform float den;varying vec2 q;varying vec3 l;varying float f,s;
          float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+1.),k.x),k.y);}
          void main(){float r=length(q);if(r>1.)discard;vec2 p=q*s+l.z*7.;float a,w=n(p*1.1);
            if(l.y>.5){float web=abs(n(p*2.3)-.5)*2.;float fine=n(p*6.);a=smoothstep(1.,.2,r+.45*(w-.5))*(.18+.5*smoothstep(.5,.1,web)*smoothstep(.3,.65,fine)+.5*smoothstep(.55,.85,w*.6+fine*.4));}
            else{float wide=min(.22,.34/s+.03);a=smoothstep(wide,0.,abs(r-.84+.05*(w-.5)))*(.45+.75*w)+.4*smoothstep(wide*.8,0.,abs(r-.56))*w;}
            a*=l.x;if(a<.01)discard;float z=1.-exp(-den*den*f*f);
            gl_FragColor=vec4(mix(vec3(.72,.77,.76)*day,haze,z),min(a,.95));
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.5,this.mesh.visible=!1,t.add(this.mesh)}put(t,e,n,s,i,r,a){this.at.setXYZ(t,e,n,s),this.look.setXYZ(t,i,r?1:0,a)}flush(t,e){this.mesh.geometry.instanceCount=t,this.mesh.visible=t>0,this.mesh.material.uniforms.den.value=e,this.at.needsUpdate=this.look.needsUpdate=!0}}function n2(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(i,r,a,c)=>{const l=e.createRadialGradient(i,r,0,i,r,a);l.addColorStop(0,`rgba(255,255,255,${c})`),l.addColorStop(.55,`rgba(246,250,252,${c*.6})`),l.addColorStop(1,"rgba(240,246,250,0)"),e.fillStyle=l,e.fillRect(i-a,r-a,a*2,a*2)};for(let i=0;i<8;i++){const[r,a]=[i%4*128+64,i<4?64:192],c=i>=4;for(let l=0;l<(c?46:26);l++){const[h,u]=[k(0,6.28),Math.random()**.8*128*.25];n(r+Math.cos(h)*u,a+Math.sin(h)*u,k(10,21),c?.1:.2)}for(let l=0;l<(c?26:90);l++){const[h,u]=[k(0,6.28),k(.1,.46)*128],d=k(1.2,4.2)*(1-u/128*1.3);for(let f=0;f<3;f++)n(r+Math.cos(h)*(u-f*d*.9),a+Math.sin(h)*(u-f*d*.9),d,.75)}}const s=new an(t);return s.colorSpace=Te,s}const Ec={blast:[1.5,60],hit:[.9,60],muzzle:[.55,60],dust:[1.6,60],fire:[1.1,190]},Dd=16,i2=780,Ud=560,s2=110,sr=260,gs=90,r2=16,Tc=110,kd=90,o2=140,Fd=14,a2=[8,4],c2=17,l2=1.33,vs=new A(-1.1,0,.45),Nd=8,rr=22;class h2{constructor(t,e){M(this,"boards");M(this,"live",[]);M(this,"bits",[]);M(this,"bitMesh");M(this,"spots");M(this,"spotCount",0);M(this,"beams");M(this,"heads");M(this,"tails");M(this,"shells");M(this,"streaks",[]);M(this,"fires",[]);M(this,"tended",new Map);M(this,"jets",[]);M(this,"flames");M(this,"halos");M(this,"hoses");M(this,"burning",0);M(this,"smokeLimit",5);M(this,"smokiness",0);M(this,"puffs",0);M(this,"ahead",new A);M(this,"lens",1);M(this,"drop",new A);M(this,"glow");M(this,"flash");M(this,"o",new Ae);M(this,"c",new Dt);M(this,"a",new A);M(this,"b",new A);M(this,"later",[]);M(this,"water");M(this,"boxes",new Be(1,1,1));M(this,"clods",new Ir(.62,0));M(this,"jolt",0);M(this,"eye",new A);this.scene=t,this.land=e,this.water=new t2(t,e);const n=h=>(h.count=0,h.frustumCulled=!1,t.add(h),h);this.bitMesh=n(new De(this.boxes,new Pe,sr)),this.bitMesh.castShadow=!0;const s=Pd((h,u)=>{for(let d=0;d<90;d++){const f=k(0,6.28),g=Math.random()**.7*u*.31,v=k(5,20)*(1-g/60),[m,p]=[u/2+Math.cos(f)*g,u/2+Math.sin(f)*g],x=h.createRadialGradient(m,p,0,m,p,v);x.addColorStop(0,"rgba(24,18,12,.42)"),x.addColorStop(1,"rgba(24,18,12,0)"),h.fillStyle=x,h.fillRect(0,0,u,u)}});this.spots=n(new De(new ga(.5,18).rotateX(-Math.PI/2),Qw(new an(s),.9),Tc)),this.spots.renderOrder=1,this.spots.material.onBeforeCompile=h=>{ua(h.uniforms),h.vertexShader=`varying vec3 vAt;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(instanceMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=`varying vec3 vAt;
${ha}
${h.fragmentShader.replace("#include <map_fragment>",`${Yl}
#include <map_fragment>`)}`};const i=new Ue({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1,blending:Es,fog:!1});this.beams=n(new De(new Hi(1,.25,1,6,1,!0).rotateX(Math.PI/2),i,gs));const r=new Hi(1,.2,1,8,6,!0).rotateX(Math.PI/2),a=r.attributes.position,c=new Float32Array(a.count*4);for(let h=0;h<a.count;h++)c.set([1,1,1,K(a.getZ(h)+.5,0,1)**1.4],h*4);r.setAttribute("color",new ae(c,4)),this.tails=n(new De(r,new Ue({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1}),gs*2)),this.tails.renderOrder=3,this.heads=n(new De(new Lr(1,8,6),new Ue({color:"#ffffff",fog:!1}),gs)),this.shells=n(new De(new Be(.1,.1,2.4),new Ue({color:"#ffd98a",fog:!1}),gs));const l=new Ue({color:"#dcebf5",transparent:!0,opacity:.42,depthWrite:!1});this.hoses=n(new De(new Hi(1,1,1,6,1,!0).rotateX(Math.PI/2),l,Nd*rr)),this.hoses.renderOrder=4,this.glow=[0,1].map(()=>new Eu("#ff8a30",0,26,1.6)),this.flash=new Eu("#ffc27a",0,70,1.5),t.add(...this.glow,this.flash)}async build(t){const e=async(r,a,c,l)=>{const h=await t.texture(`tex/${r}.webp`);return[r,new bs(this.scene,h,a,c,l,!1,{hot:r!=="dust"&&!r.startsWith("puff"),round:r.startsWith("puff")})]},n=Object.keys(Ec).map(r=>e(r,8,2,Ec[r][1]));this.boards=Object.fromEntries(await Promise.all([...n,e("puffk",8,1,420),e("puffw",8,1,260)])),this.flames=new bs(this.scene,await t.texture("tex/flame.webp"),...a2,o2,!1,{narrow:l2,hot:!0}),this.flames.mesh.renderOrder=3;const s=Pd((r,a)=>{const c=r.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);for(const[l,h]of[[0,.42],[.25,.2],[.6,.05],[1,0]])c.addColorStop(l,`rgba(255,92,24,${h})`);r.fillStyle=c,r.fillRect(0,0,a,a)});this.halos=new bs(this.scene,new an(s),1,1,Fd,!1,{light:!0}),this.halos.mesh.renderOrder=3;const i=this.boards.puffw.mesh.material.uniforms.map.value;this.boards.puffe=new bs(this.scene,i,8,1,160,!1,{tone:new Dt(.86,.6,.37),round:!0})}veil(t){if(this.bitMesh.geometry=t?this.clods:this.boxes,!!this.halos)for(const e of[...Object.values(this.boards),this.flames])e.veil(t)}film(t,e,n,s=1,i=0){this.live.length>=i2||this.live.push({kind:t,p:e.clone(),size:n,t:0,life:Ec[t][0]*s,turn:i,film:!0,picture:0,grow:0,rise:0,strength:1,drift:null,far:0})}puff(t,e,n,s,i,r,a,c){if(this.puffs>=Ud||this.smokiness>1&&Math.random()*this.smokiness>1||this.puffs>Ud*.6&&Math.random()<.6&&e.distanceToSquared(this.eye)>s2**2)return;this.puffs++;const l=c??new A(vs.x*.6+k(-.3,.3),0,vs.z*.6+k(-.3,.3));this.live.push({kind:t,p:e.clone(),size:n,t:0,life:s,turn:k(-3,3),film:!1,picture:Math.floor(k(0,7.99)),grow:i,rise:r,strength:a,drift:l,far:0})}kindle(t,e,n,s,i){const r={p:t.clone(),size:.1,goal:e,plume:n,smoke:k(0,.4),life:s,far:t.distanceTo(this.eye),seed:k(0,99),tended:i};return this.fires.push(r),r}burn(t,e,n,s=e*3.5){this.fires.length<kd&&this.kindle(t,e,s,n,!1)}tend(t,e,n,s){let i=this.tended.get(t);if(!i){if(this.fires.length>=kd+30)return;i=this.kindle(e,n,s,1,!0),this.tended.set(t,i)}i.p.copy(e),i.goal=n,i.plume=s,i.life=.3}light(t,e){e<this.flash.intensity||(this.flash.position.copy(t).y+=2,this.flash.intensity=e)}shake(t,e){this.jolt=Math.min(1,this.jolt+e*6/(12+t.distanceTo(this.eye)))}scatter(t,e,n,s){for(let i=0;i<e;i++){this.bits.length>=sr&&this.bits.shift();const r=k(0,6.28),a=k(.2,1);this.bits.push({p:t.clone(),v:new A(Math.cos(r)*a*n,k(.7,1.9)*n,Math.sin(r)*a*n),turn:k(0,6),spin:k(-9,9),size:s?new A(k(.08,.42),k(.03,.07),k(.07,.28)):new A(1,1,1).multiplyScalar(k(.08,.34)),t:k(4,9),kind:s?Math.random()<.4?"hot":"metal":"earth",smoke:0,rests:!1})}}spark(t){this.bits.length>=sr||this.bits.push({p:t.clone(),v:new A(k(-1,1),k(2.5,5.5),k(-1,1)),turn:0,spin:3,size:new A(.035,.035,.035),t:k(.5,1.1),kind:"spark",smoke:1,rests:!1})}toss(t,e,n,s){if(this.bits.length>=sr)return;const i=new A((e.x-t.x)/n,(e.y-t.y)/n+4.9*n,(e.z-t.z)/n),r=k(.1,.27);this.bits.push({p:t.clone(),v:i,turn:k(0,6),spin:k(-8,8),size:new A(r,r*.8,r*.9),t:n+k(0,.5),kind:s?"ore":"soil",smoke:0,rests:!1})}ember(t){if(this.bits.length>=sr)return;const e=k(.018,.04);this.bits.push({p:t.clone(),v:new A(vs.x*k(.3,1)+k(-.5,.5),k(1.6,3.6),vs.z+k(-.5,.5)),turn:k(0,6),spin:k(-6,6),size:new A(e,e,e*.4),t:k(1.2,3),kind:"ember",smoke:1,rests:!1})}scorch(t,e,n){if(this.land.wet(t,e)>0)return;const{o:s}=this;this.lay(s,t,e,.1),s.rotateY(k(0,6)),s.scale.set(n,1,n),s.updateMatrix(),this.spots.setMatrixAt(this.spotCount++%Tc,s.matrix),this.spots.count=Math.min(this.spotCount,Tc),this.spots.instanceMatrix.needsUpdate=!0}lay(t,e,n,s){t.position.set(e,this.land.height(e,n)+s,n),t.quaternion.setFromUnitVectors(this.a.set(0,1,0),this.land.slope(e,n,this.b))}burst(t,e){if(this.land.wet(t.x,t.z)>.05)return this.light(t,e?420:200),this.water.hit(t,e?1.5:1);this.a.copy(t).y+=e?3.6:2.4,this.film("blast",this.a,e?15:10),this.a.copy(t).y+=.4,this.scatter(this.a,e?20:11,e?8:6.5,!1),this.scorch(t.x,t.z,e?9:k(4,6)),this.light(t,e?900:380),Math.random()<(e?.35:.2)&&this.burn(t,k(.6,e?1.3:1),k(6,14))}strike(t,e){this.film("hit",t,e),this.scatter(t,Math.round(e*1.3),6,!0),this.light(t,300)}destroy(t,e){const n=t.clone(),s=(c,l=0)=>new A(n.x+k(-l,l),n.y+c,n.z+k(-l,l)),i=n.distanceTo(this.eye)<160;this.film("hit",s(1.6),13),this.film("blast",s(4.4),23),this.scatter(s(1.6),i?52:20,11,!0),this.scatter(s(.4),i?16:8,8,!1);for(let c=0;c<(i?16:0);c++)this.spark(s(2,.8));if(this.scorch(n.x,n.z,14),this.land.wet(n.x,n.z)>.05)this.water.hit(n,1.2);else for(let c=0;c<(i?2:1);c++){const l=k(0,6.28),[h,u]=[n.x+Math.cos(l)*k(3,5.5),n.z+Math.sin(l)*k(3,5.5)];this.burn(new A(h,this.land.height(h,u),u),k(.6,1.1),k(8,18))}this.light(n,1500),this.shake(n,3),e(n,2.4);for(let c=0;c<(i?12:6);c++){const l=c/(i?12:6)*6.28+k(-.2,.2);this.puff("puffw",s(.8),3.4,k(1.6,2.6),2.6,.5,.5,new A(Math.cos(l)*8,0,Math.sin(l)*8))}const r=(c,l)=>this.later.push({in:c,run:l});let a=k(.45,.7);for(let c=0;c<(i?3:1);c++,a+=k(.4,.9))r(a,()=>{this.film("blast",s(3.2,1.3),k(9,14)),this.scatter(s(1.8),14,9,!0);for(let l=0;l<7;l++)this.spark(s(2,.6));this.light(n,520),this.shake(n,1.5),e(n,1.1)});for(let c=0;i&&c<26;c++)r(.25+c*.1,()=>{const l=1-c/34;this.film("fire",s(2.2+l*1.2,.2),4.6*l,.55),this.film("fire",s(3.6+l*2.6,.3),3.6*l,.5),c%3===0&&this.spark(s(3))});for(let c=0;c<(i?14:6);c++)r(.5+c*.35,()=>this.puff("puffk",s(3.2,.7),k(3,5.5),k(5,8),2.4,k(2.9,3.9),.65))}frame(t,e,n,s,i){this.eye.setFromMatrixPosition(n.matrixWorld),this.jolt*=Math.exp(-t*3.2),this.flash.intensity*=Math.exp(-t*11),this.goOn(t*e),this.cam(n),this.burning+=t*e,this.moveFires(t*e,s,i),this.drawJets(t*e),this.moveBits(t*e),this.drawStreaks(t*e,n),this.drawSmoke(t*e,i),this.water.frame(t*e,this.eye,i)}goOn(t){if(!this.later.length)return;const e=this.later.filter(n=>(n.in-=t)<=0);if(e.length){this.later=this.later.filter(n=>n.in>0);for(const n of e)n.run()}}cam(t){t.getWorldDirection(this.ahead),this.lens=1/((2*Math.tan(t.fov*Math.PI/360))**2*t.aspect)}drawSmoke(t,e){const{live:n,boards:s}=this;let i=0,r=0;for(const a of Object.values(s))a.count=0,a.mesh.material.uniforms.den.value=e;for(let a=n.length-1;a>=0;a--){const c=n[a];if(c.t+=t,c.t<c.life){c.far=c.p.distanceToSquared(this.eye);continue}n[a]=n[n.length-1],n.pop()}n.sort((a,c)=>c.far-a.far);for(const a of n){const c=a.t/a.life;if(a.film){s[a.kind].put(a.p.x,a.p.y,a.p.z,a.size,Math.min(Dd-1,Math.floor(c**.75*Dd)),1-at(c,.75,1),a.turn);continue}a.drift&&a.p.addScaledVector(a.drift,t),a.p.y+=a.rise*t,r++;const l=a.size*(1+a.grow*c);if(this.a.subVectors(a.p,this.eye).dot(this.ahead)<-l)continue;const h=l*l*this.lens/Math.max(1,a.far);i+=Math.min(1,h),s[a.kind].put(a.p.x,a.p.y,a.p.z,l,a.picture,a.strength*at(c,0,.05)*(1-c)**1.2,a.turn+c*.6)}this.puffs=r,this.smokiness=i/this.smokeLimit;for(const a of Object.values(s))a.flush()}moveFires(t,e,n){const{fires:s,flames:i,halos:r,a}=this,c=1-Math.exp(-t*1.6);for(let l=s.length-1;l>=0;l--){const h=s[l];h.life-=t,h.far=h.p.distanceTo(this.eye);const u=h.life>0;if(h.size+=((u?h.goal*(h.tended?1:K(h.life/5,.3,1)):0)-h.size)*c,!(u||h.size>.1)&&(s.splice(l,1),h.tended))for(const[d,f]of this.tended)f===h&&this.tended.delete(d)}s.sort((l,h)=>l.far-h.far),i.count=r.count=0;for(const l of[i,r])l.mesh.material.uniforms.den.value=n;for(let l=s.length-1;l>=0;l--){const h=s[l],u=h.size,d=h.seed%2<1?1:-1;if(h.plume>1.5&&h.life>0&&(h.smoke-=t)<0){const f=.5+.5*Math.sin(this.burning*(.5+h.seed%1*.5)+h.seed*5)*Math.sin(this.burning*.31+h.seed),g=h.plume*.19*k(.7,1.3);h.smoke=(l<14?.24:.46)*k(.65,1.35)*(1.2-.45*f),a.set(h.p.x+k(-.25,.25)*g,h.p.y+u*.8+g*.3,h.p.z+k(-.25,.25)*g);const v=.35+.8*f;this.puff("puffk",a,g,k(4.5,7.5)*(h.plume>12?1.3:1),k(2.4,3.8),(h.plume>12?3:2.1)*k(.88,1.14),k(.42,.62),new A(vs.x*v+k(-.16,.16),0,vs.z*v+k(-.16,.16)))}if(!(u<.12)){for(let f=l<12?1:0;f>=0;f--){const g=h.seed+f*2.3,v=u*(1.15-.4*f)*(1+.1*Math.sin(this.burning*5+g*3)),m=(this.burning*c2*(1+.13*f)+g*17)%32;i.put(h.p.x+Math.cos(g)*u*.4*f,h.p.y-v*.1,h.p.z+Math.sin(g)*u*.4*f,v,m,1,f?-d:d)}l<Fd&&r.put(h.p.x,h.p.y+u*.35,h.p.z,u*3,0,.7+.2*Math.sin(this.burning*13+h.seed),0),l<8&&Math.random()<t*(2+u*2)&&this.ember(a.set(h.p.x+k(-.4,.4)*u,h.p.y+u*k(.3,1),h.p.z+k(-.4,.4)*u))}}i.flush(),r.flush();for(const[l,h]of this.glow.entries()){const u=s[l];h.intensity=u?u.size*22*(.75+.25*Math.sin(e*17+l*2)*Math.sin(e*11.3)):0,u&&h.position.set(u.p.x,u.p.y+u.size*.6+.4,u.p.z)}}torn(t){return this.drop.set(k(-t,t),k(-t,t),k(-t,t))}drawJets(t){const{o:e,a:n,b:s,hoses:i}=this;let r=0;for(const a of this.jets.slice(0,Nd)){const c=Math.min(3.5,a.from.distanceTo(a.to)*.16),l=(h,u)=>(u.lerpVectors(a.from,a.to,h),u.y+=Math.sin(h*Math.PI)*c,u);for(let h=0;h<rr;h++){l(h/rr,n),l((h+1.5)/rr,s);const u=(h/rr)**1.5;n.add(this.torn(u*.35)),s.add(this.torn(u*.35));const d=(.05+.2*u)*(1+(.2+.5*u)*Math.sin(this.burning*26-h*1.9));e.position.addVectors(n,s).multiplyScalar(.5),e.lookAt(s),e.scale.set(d,d,n.distanceTo(s)),e.updateMatrix(),i.setMatrixAt(r++,e.matrix)}Math.random()<t*12&&this.puff("puffw",l(k(.55,.95),n),.7,.7,1.6,-2.4,.5),Math.random()<t*7&&this.puff("puffw",n.copy(a.to).add(s.set(k(-.8,.8),k(-.3,.5),k(-.8,.8))),1.5,2.4,2,1.4,.55)}this.show(i,r)}moveBits(t){const{bits:e,bitMesh:n,o:s,c:i}=this;let r=0;for(let a=e.length-1;a>=0;a--){const c=e[a];if((c.t-=t)<=0){e.splice(a,1);continue}if(!c.rests){c.v.y-=(c.kind==="ember"?.7:9.8)*t,c.p.addScaledVector(c.v,t),c.turn+=c.spin*t;const l=this.land.height(c.p.x,c.p.z)+.06;if(c.v.y<0&&c.p.y<Ce&&c.kind!=="spark"&&this.land.wet(c.p.x,c.p.z)>0){this.water.drop(c.p,.25),e.splice(a,1);continue}c.p.y<l&&c.v.y<0&&(c.p.y=l,c.v.set(c.v.x*.5,c.v.y*-.3,c.v.z*.5),c.spin*=.5,c.rests=Math.abs(c.v.y)<.8),c.kind==="hot"&&(c.smoke-=t)<0&&(c.smoke=.06,this.puff("puffk",c.p,.4,1,2.4,.5,.3))}s.position.copy(c.p),s.rotation.set(c.turn,c.turn*.7,c.turn*.4),s.scale.copy(c.size).multiplyScalar(Math.min(1,c.t)),s.updateMatrix(),n.setMatrixAt(r,s.matrix),c.kind==="spark"?i.setRGB(6,2.6,.6):c.kind==="ember"?i.setRGB(3.4*Math.min(1,c.t),.95*Math.min(1,c.t),.16):c.kind==="earth"?i.setRGB(.36,.25,.14):c.kind==="ore"?i.setRGB(.8,.45,.06):c.kind==="soil"?i.setRGB(.2,.115,.06):i.setRGB(.12,.11,.09),n.setColorAt(r++,i)}this.show(n,r)}show(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}pointOn(t,e,n){return n.lerpVectors(t.from,t.to,e),n.y+=Math.sin(e*Math.PI)*t.arc,n}drawStreaks(t,e){const{o:n,a:s,b:i,c:r}=this,a=f=>K(f*.0021*e.fov/60,.012,.3);let c=0,l=0,h=0,u=0,d=0;for(let f=this.streaks.length-1;f>=0;f--){const g=this.streaks[f];if(g.way>=1&&(g.after+=t)>(g.kind==="bullet"||g.clean==="shell"?.16:0)){this.streaks.splice(f,1);continue}const v=Math.max(1,g.from.distanceTo(g.to)),m=Math.min(1,g.way);if(this.pointOn(g,m,i),g.kind==="shell"&&g.clean!=="shell"){if(d>=gs)continue;this.pointOn(g,Math.min(1.02,m+.02),s),n.position.copy(i),n.lookAt(s),n.scale.setScalar(1),n.updateMatrix(),this.shells.setMatrixAt(d++,n.matrix);continue}if(c+u>=gs)continue;const p=1-g.after/.16,x=g.clean==="shell";this.pointOn(g,Math.max(0,m-Math.min(.6,(x?r2:20)/v)*(.5+.5*p)),s);const y=a(i.distanceTo(this.eye))*(.45+.55*p)*(x?1.7:g.clean?.5:1);if(g.clean==="whole"&&this.pointOn(g,Math.min(m*.5,5/v),s),n.position.addVectors(s,i).multiplyScalar(.5),n.lookAt(i),n.scale.set(y,y,Math.max(.05,s.distanceTo(i))),n.updateMatrix(),g.clean&&!x){this.beams.setMatrixAt(c,n.matrix),this.beams.setColorAt(c++,r.set("#fff0d0").multiplyScalar(1.5*p));continue}u++,this.tails.setMatrixAt(h,n.matrix),this.tails.setColorAt(h++,r.set(x?"#ff5a0c":g.own?"#ff7a1f":"#35e01c")),x&&(n.scale.set(y*.5,y*.5,n.scale.z*.6),n.position.lerpVectors(s,i,.7),n.updateMatrix(),this.tails.setMatrixAt(h,n.matrix),this.tails.setColorAt(h++,r.set("#ffc040"))),!(m>=1)&&(n.position.copy(i),n.scale.setScalar(y*(x?1.5:1.7)),x&&(n.scale.z*=3),n.updateMatrix(),this.heads.setMatrixAt(l,n.matrix),this.heads.setColorAt(l++,r.set(x?"#ffb02e":g.own?"#fff0b0":"#d8ffc8")))}this.show(this.tails,h),this.show(this.beams,c),this.show(this.heads,l),this.show(this.shells,d)}}const u2=new gh(-1,1,1,-1,0,1);class d2 extends ce{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const f2=new d2;class p2{constructor(t){this._mesh=new ee(f2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,u2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const m2=45e5,To=5,Ac=1.3,g2="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",or=(o,t)=>new Ke({vertexShader:g2,fragmentShader:o,depthTest:!1,depthWrite:!1,blending:jn,uniforms:Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:n}]))}),v2=`varying vec2 u;uniform sampler2D depth;uniform mat4 back;uniform vec2 dot1;uniform float lens,wide;
  vec3 at(vec2 q){vec4 p=back*vec4(vec3(q,texture2D(depth,q).x)*2.-1.,1.);return p.xyz/p.w;}
  void main(){vec2 s=(floor(u/dot1)+.5)*dot1;vec3 p=at(s);float z=-p.z;if(z>120.){gl_FragColor=vec4(1.,z,0.,1.);return;}
    vec2 x=vec2(dot1.x,0.),y=vec2(0.,dot1.y);
    vec3 r=at(s+x)-p,l=p-at(s-x),t=at(s+y)-p,b=p-at(s-y);
    vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
    vec2 cell=floor(mod(gl_FragCoord.xy,4.));float turn=mod(cell.x*4.+cell.y*7.+cell.x*cell.y*2.,16.)/16.*6.2832;
    float r0=min(.09,lens*${Ac.toFixed(1)}/z),sum=0.;
    for(int i=0;i<TAPS;i++){float k=(float(i)+.5)/float(TAPS),a=float(i)*2.39996+turn;
      vec3 v=at(s+vec2(cos(a)/wide,sin(a))*r0*k)-p;float far=dot(v,v),near=max(0.,1.-far/${(Ac*Ac).toFixed(2)});
      sum+=near*near*max(0.,dot(v,n)-.012-z*.0012)/(far+.03);}
    float open=max(0.,1.-sum*${1.5.toFixed(2)}/float(TAPS));
    gl_FragColor=vec4(mix(open,1.,smoothstep(60.,120.,z)),z,0.,1.);}`,x2=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(vec2 o){vec3 c=min(texture2D(map,u+o*dot1).rgb,vec3(12.));return max(c-1.,0.);}
  void main(){gl_FragColor=vec4((g(vec2(-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.)))*.25,1.);}`,_2=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){gl_FragColor=vec4(g(0.,0.)*.25+(g(-1.5,-1.5)+g(1.5,-1.5)+g(-1.5,1.5)+g(1.5,1.5))*.1875,1.);}`,y2=`varying vec2 u;uniform sampler2D map,own;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){vec3 c=g(0.,0.)*4.+(g(-1.,0.)+g(1.,0.)+g(0.,-1.)+g(0.,1.))*2.+g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.);
    gl_FragColor=vec4(texture2D(own,u).rgb+c/16.*.85,1.);}`,M2=`varying vec2 u;uniform sampler2D map,depth,corners,glow;uniform mat4 back,turned;uniform vec2 dot1;uniform vec3 sun,haze;uniform float clouds,dense;
  void main(){vec4 c=texture2D(map,u);
    vec4 q=back*vec4(vec3(u,texture2D(depth,u).x)*2.-1.,1.);vec3 p=q.xyz/q.w;float z=-p.z;
    float sum=0.,all=1e-4;
    if(z<120.){for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 s=texture2D(corners,u+(vec2(i,j)-1.5)*dot1).xy;float w=max(1e-4,1.-abs(s.y-z)/(.25+z*.03));sum+=s.x*w;all+=w;}
      c.rgb*=mix(1.,min(1.,sum/all),c.a);} // c.a is how clear the air is before it: smoke has no corners
    c.rgb+=texture2D(glow,u).rgb*.55;
    float to=max(0.,dot(normalize((turned*vec4(p,0.)).xyz),sun)),far=1.-exp(-pow(min(z,700.)*dense*1.3,2.));
    c.rgb+=haze*vec3(1.1,.95,.7)*(pow(to,5.)*.30+pow(to,24.)*.28)*far*step(clouds,.9);
    vec3 over=max(c.rgb-.72,0.);c.rgb=min(c.rgb,.72)+.28*(1.-exp(-over/.28));
    c.rgb=max(c.rgb,0.);c.rgb=max(mix(vec3(dot(c.rgb,vec3(.2126,.7152,.0722))),c.rgb,1.1),0.);
    vec3 s=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(1./2.4))-.055,step(.0031308,c.rgb));
    s=mix(s,s*s*(3.-2.*s),.22);
    gl_FragColor=vec4(s+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;class zd{constructor(t,e,n){M(this,"picture");M(this,"corners");M(this,"glows");M(this,"quad",new p2);M(this,"paints",{corners:or(v2,{depth:null,back:new vt,dot1:new Ct,lens:1,wide:1}),bright:or(x2,{map:null,dot1:new Ct}),smaller:or(_2,{map:null,dot1:new Ct}),larger:or(y2,{map:null,own:null,dot1:new Ct}),together:or(M2,{map:null,depth:null,corners:null,glow:null,back:new vt,turned:new vt,dot1:new Ct,sun:new A,haze:Mi,clouds:0,dense:.002})});M(this,"wideOnes",null);this.renderer=t;const s={type:ks,format:fn,minFilter:tn,magFilter:tn,depthBuffer:!1},i=new dh(e,n,_i);this.picture=new zn(e,n,{...s,depthBuffer:!0,depthTexture:i,samples:e*n>m2?2:4});const r=(a,c)=>Math.max(1,Math.round(a/2**c));this.corners=new zn(r(e,1),r(n,1),{...s,minFilter:sn,magFilter:sn}),this.glows=Array.from({length:To},(a,c)=>new zn(r(e,c+1),r(n,c+1),s)),this.paints.corners.defines={TAPS:14}}static works(t){var n;if(t.capabilities.isWebGL2===!1||!t.extensions.get("EXT_color_buffer_float")&&!t.extensions.get("EXT_color_buffer_half_float"))return!1;const e=t.getContext();return((n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES))==null?void 0:n[0])>=2}fits(t,e){return this.picture.width===t&&this.picture.height===e}render(t,e,n){const{renderer:s,picture:i,corners:r,glows:a,paints:c}=this,{info:l}=s;l.autoReset=!1,l.reset(),s.setRenderTarget(i),s.render(t,e);const h=(f,g)=>g.uniforms.dot1.value.set(1/f.width,1/f.height),u=c.corners.uniforms;u.depth.value=i.depthTexture,u.back.value.copy(e.projectionMatrixInverse),u.lens.value=e.projectionMatrix.elements[5]/2,u.wide.value=i.width/i.height,h(i,c.corners),this.lay(c.corners,r),c.bright.uniforms.map.value=i.texture,h(i,c.bright),this.lay(c.bright,a[0]);for(let f=1;f<To;f++)c.smaller.uniforms.map.value=a[f-1].texture,h(a[f-1],c.smaller),this.lay(c.smaller,a[f]);const d=c.together.uniforms;d.glow.value=this.widen(),d.map.value=i.texture,d.depth.value=i.depthTexture,d.corners.value=r.texture,d.back.value.copy(e.projectionMatrixInverse),d.turned.value.copy(e.matrixWorld),d.sun.value.copy(Os),d.clouds.value=Ee.clouds.value,d.dense.value=n,h(r,c.together),this.lay(c.together,null),l.autoReset=!0}widen(){const{glows:t,paints:e,wide:n}=this;let s=t[To-1];for(let i=To-2;i>=0;i--){const r=n[i];e.larger.uniforms.map.value=s.texture,e.larger.uniforms.own.value=t[i].texture,e.larger.uniforms.dot1.value.set(1/s.width,1/s.height),this.lay(e.larger,r),s=r}return s.texture}get wide(){return this.wideOnes??(this.wideOnes=this.glows.slice(0,-1).map(t=>t.clone()))}lay(t,e){this.renderer.setRenderTarget(e),this.quad.material=t,this.quad.render(this.renderer)}dispose(){var t;(t=this.picture.depthTexture)==null||t.dispose();for(const e of[this.picture,this.corners,...this.glows,...this.wideOnes??[]])e.dispose();for(const e of Object.values(this.paints))e.dispose();this.quad.dispose()}}const Pi=4,w2=7;class b2{constructor(t,e){M(this,"patches",new Map);M(this,"tuft",S2());M(this,"pebble",E2());M(this,"blades");M(this,"rocks");M(this,"fade",{value:40});M(this,"version",-1);this.scene=t,this.land=e,this.blades=this.grassPaint(),this.rocks=this.stonePaint()}frame(t,e,n=2){const{patches:s,land:i}=this;if(e===0){s.size&&this.clear();return}const r=i.version();r!==this.version&&(this.version=r,this.clear()),this.fade.value=e;const a=Pi*i.step,{x:c,z:l}=t.position,h=[],u=Math.ceil(e/a),[d,f]=[Math.floor(c/a),Math.floor(l/a)],g=new Set;for(let v=f-u;v<=f+u;v++)for(let m=d-u;m<=d+u;m++){if(m<0||v<0||m*a>=i.width||v*a>=i.depth)continue;const p=Math.hypot(Math.max(m*a-c,0,c-(m+1)*a),Math.max(v*a-l,0,l-(v+1)*a));if(p>e)continue;const x=`${m},${v}`;g.add(x);const y=s.get(x);if(!y)h.push({key:x,i:m,j:v,far:p});else if(y.grass){const _=y.grass.userData.all;y.grass.geometry.instanceCount=Math.ceil(_*K((16/Math.max(1,p))**1.4,.12,1))}}for(const[v,m]of s)g.has(v)||this.drop(v,m);h.sort((v,m)=>v.far-m.far);for(const{key:v,i:m,j:p}of h.slice(0,n))s.set(v,this.grow(m,p))}grow(t,e){const{land:n}=this,{step:s}=n,i=Pi+1,r=Array.from({length:i*i},(m,p)=>n.corner(t*Pi+p%i,e*Pi+Math.floor(p/i))),a=Pi*s,[c,l]=[t*a,e*a],h=[],u=[],d=(m,p)=>_n(t*131+m,e*173+p,500+p)/4294967296,f=(m,p,x,y,_)=>{const[w,S]=[d(m,p)*Pi,d(m,p+1)*Pi],[C,P]=[Math.floor(w),Math.floor(S)],[b,E]=[w-C,S-P],I=(xt,Yt)=>r[(P+Yt)*i+C+xt],[U,O,H,X]=[I(0,0),I(1,0),I(0,1),I(1,1)],G=xt=>zt(zt(U[xt],O[xt],b),zt(H[xt],X[xt],b),E),et=G(x);if(et<.04||d(m,p+2)>et)return;const[$,ct]=[c+w*s,l+S*s];if(n.taken($,ct))return;const ft=b+E<1?U.y+(O.y-U.y)*b+(H.y-U.y)*E:X.y+(H.y-X.y)*(1-b)+(O.y-X.y)*(1-E);y.push($,ft,ct,_(d(m,p+3)),d(m,p+4)*6.283,K(G("dry")+(d(m,p+5)-.5)*.5,0,1),.75+d(m,p+6)*.5,0)},g=a*a;for(let m=0;m<g*n.tufts;m++)f(m,0,"grass",h,p=>n.high*(.55+.75*p));for(let m=0;m<g*n.stonesEach;m++)f(m,10,"stones",u,p=>.03+.15*p**5);const v=new A(c+a/2,r[(i*i-1)/2].y,l+a/2);return{grass:this.mesh(this.tuft,this.blades,h,v,a),stones:this.mesh(this.pebble,this.rocks,u,v,a),middle:v}}mesh(t,e,n,s,i){if(n.length===0)return null;const r=n.length/8,a=new Float32Array(r*4),c=new Float32Array(r*4);for(let u=0;u<r;u++)a.set(n.slice(u*8,u*8+4),u*4),c.set(n.slice(u*8+4,u*8+8),u*4);const l=new xa;for(const[u,d]of Object.entries(t.attributes))l.setAttribute(u,d);l.setIndex(t.index),l.setAttribute("at",new pn(a,4)),l.setAttribute("look",new pn(c,4)),l.instanceCount=r,l.boundingSphere=new Qn(s,i*.72+4);const h=new ee(l,e);return h.receiveShadow=!0,h.userData.all=r,this.scene.add(h),h}place(t,e,n,s,i){return t.onBeforeCompile=r=>{Cr(r),ua(r.uniforms),r.uniforms.breeze=ra,r.uniforms.fade=this.fade,r.vertexShader=`attribute vec4 at,look;uniform float breeze,fade;varying vec3 vTone;${ha}${e}
${r.vertexShader.replace("#include <beginnormal_vertex>",`float ca=cos(look.x),sa=sin(look.x);mat2 turned=mat2(ca,sa,-sa,ca);
          float far=distance(cameraPosition,at.xyz),big=at.w*(1.-smoothstep(.72,1.,far/fade));if(trenchAt(at.xz)<.25)big=0.;
          #include <beginnormal_vertex>`).replace("#include <begin_vertex>",`vec3 transformed=position;${n}`)}`,r.fragmentShader=`varying vec3 vTone;
${r.fragmentShader.replace("#include <color_fragment>",`diffuseColor.rgb=vTone;${s}`)}`},t.customProgramCacheKey=()=>`ra-${i}-${this.land.green}${this.land.stone}`,t}grassPaint(){const t=s=>`vec3(${s.map(i=>i.toFixed(4)).join(",")})`,e=new Pe({side:Oe});this.place(e,"varying float vHigh;",`objectNormal=vec3(0.,1.,0.);transformedNormal=normalMatrix*objectNormal;
       #ifndef FLAT_SHADED
       vNormal=normalize(transformedNormal);
       #endif
       vHigh=position.y;transformed.xz=turned*transformed.xz*(1.+far*.045);transformed*=big;
       float gust=sin(breeze*1.7+at.x*.35+at.z*.22)+.5*sin(breeze*4.3+at.x*1.9);
       transformed.xz+=vec2(-.10,.04)*(gust+.8)*position.y*position.y*big;transformed+=at.xyz;
       vTone=mix(${t(this.land.green)},${t(this.land.straw)},look.y)*look.z;`,"diffuseColor.rgb*=mix(.6,1.3,vHigh);","grass");const n=e.onBeforeCompile;return e.onBeforeCompile=(s,i)=>{n.call(e,s,i),s.fragmentShader=`varying float vHigh;
${s.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)}`},e}stonePaint(){const t=`vec3(${this.land.stone.map(e=>e.toFixed(4)).join(",")})`;return this.place(new Pe({flatShading:!0}),"",`transformed*=vec3(1.,.62+.3*look.y,.8+.35*look.y);transformed.xz=turned*transformed.xz;transformed=transformed*big+at.xyz;vTone=${t}*look.z;`,"","stones")}drop(t,e){for(const n of[e.grass,e.stones])if(n){this.scene.remove(n);for(const s of["position","normal","uv"])n.geometry.deleteAttribute(s);n.geometry.setIndex(null),n.geometry.dispose()}this.patches.delete(t)}clear(){for(const[t,e]of this.patches)this.drop(t,e)}}function S2(){const o=[],t=[];for(let n=0;n<w2;n++){const s=n*2.4+.3,[i,r]=[Math.cos(s),Math.sin(s)],a=.18+.12*(n%3),c=.7+.3*(n*.618%1),l=.1+.16*(n%3),h=o.length/3;for(const[d,f]of[[0,.036],[.5,.028]]){const g=l+a*d*d*2;for(const v of[-1,1])o.push(i*g-r*f*v,d*c,r*g+i*f*v)}const u=l+a*2;o.push(i*u,c*.95,r*u),t.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}const e=new ce;return e.setAttribute("position",new Xt(o,3)),e.setAttribute("normal",new Xt(o.map((n,s)=>s%3===1?1:0),3)),e.setIndex(t),e}function E2(){const o=new Ir(1,1),t=o.attributes.position;for(let e=0;e<t.count;e++){const[n,s,i]=[t.getX(e),t.getY(e),t.getZ(e)],r=.78+.34*(_n(Math.round(n*50),Math.round(s*50),Math.round(i*50)+900)/4294967296);t.setXYZ(e,n*r,s*r+.2,i*r)}return o.deleteAttribute("uv"),o}const Od={sand:[176,150,108],grass:[128,128,78],rock:[104,76,54],ore:[214,158,46],water:[40,78,96],bridge:[120,110,96],snow:[206,217,228],forest:[58,82,40]},T2=.12,A2=8;class Hp{constructor(t){M(this,"ctx");M(this,"ground",document.createElement("canvas"));M(this,"wait",0);M(this,"marks",1);M(this,"zoom",1);M(this,"middle",{x:0,y:0});this.canvas=t,this.ctx=t.getContext("2d")}frameOf(t){const{width:e,height:n,tileSize:s}=t.state.map,{canvas:i,middle:r}=this,a=Math.min(i.width/e,i.height/n)*this.zoom,c=(l,h,u)=>h*a<=l?(l-h*a)/2:K(l/2-u/s*a,l-h*a,0);return{k:a,left:c(i.width,e,r.x),top:c(i.height,n,r.y)}}soon(){this.wait=0}lookAt(t,e){[this.middle.x,this.middle.y,this.zoom]=[t.x,t.y,e],this.soon()}under(t,e,n){const{k:s,left:i,top:r}=this.frameOf(t),{tileSize:a}=t.state.map,c=this.canvas.width/this.canvas.clientWidth;return{x:(e*c-i)/s*a,y:(n*c-r)/s*a}}move(t,e,n){const{clientWidth:s,clientHeight:i}=this.canvas;this.lookAt(this.under(t,s/2-e,i/2-n),this.zoom)}zoomBy(t,e,n,s){const{clientWidth:i,clientHeight:r}=this.canvas,a=this.under(t,n,s);this.lookAt(this.middle,K(this.zoom*e,1,A2));const c=this.under(t,n,s),l=this.under(t,i/2,r/2);this.lookAt({x:l.x+a.x-c.x,y:l.y+a.y-c.y},this.zoom)}placeAt(t,e){const n=this.canvas.getBoundingClientRect(),{map:s}=e.state,{k:i,left:r,top:a}=this.frameOf(e),c=((t.clientX-n.left)/n.width*this.canvas.width-r)/i,l=((t.clientY-n.top)/n.height*this.canvas.height-a)/i;return c>0&&l>0&&c<s.width&&l<s.height?{x:c*s.tileSize,y:l*s.tileSize}:null}frame(t,e,n,s,i=[],r=""){if(S0(t).update(t),(this.wait-=s)>0)return;this.wait=T2;const{ctx:a,ground:c,canvas:l}=this,{map:h,players:u}=t.state;(c.width!==h.width||c.height!==h.height)&&(c.width=h.width,c.height=h.height);const d=c.getContext("2d"),f=d.createImageData(h.width,h.height),g=t.isFullVisionActive(),v=Af(h);for(let I=0;I<h.tiles.length;I++){const U=g?2:Ql(h,I),O=Od[U===0?v[I]:h.tiles[I]]??Od.sand,H=U===0?E0(...O):O,X=U===1?.6:1;for(let G=0;G<3;G++)f.data[I*4+G]=H[G]*X;f.data[I*4+3]=255}d.putImageData(f,0,0);const{k:m,left:p,top:x}=this.frameOf(t);a.clearRect(0,0,l.width,l.height),a.imageSmoothingEnabled=!1,a.drawImage(c,p,x,h.width*m,h.height*m);const y=m/h.tileSize,_=this.marks,w=I=>{var U;return((U=u[I])==null?void 0:U.color)??"#cccccc"};for(const I of[...t.state.buildings.filter(U=>t.isBuildingInSight(U)),...t.getRememberedBuildings()])a.fillStyle=w(I.team),a.fillRect(p+I.tileX*m,x+I.tileY*m,I.tileW*m,I.tileH*m);for(const I of e.seen.values()){const U=(I.man?5:8)*_;a.fillStyle=I.unit.selected?"#ffffff":w(I.unit.team),a.fillRect(p+I.unit.x*y-U/2,x+I.unit.y*y-U/2,U,U)}a.save(),a.translate(p,x),T0(a,t,m,m,13*_),A0(a,t,m,m,24*_),a.restore(),this.drawWay(i.length>1?i:we.goal?[we,...we.way]:[],p,x,y);const[S,C]=[p+n.position.x*jt*y,x+n.position.z*jt*y],P=n.getWorldDirection(new A),b=Math.atan2(P.z,P.x),E=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);a.fillStyle="rgba(255,255,255,.22)",a.beginPath(),a.moveTo(S,C),a.arc(S,C,90*_,b-E,b+E),a.closePath(),a.fill(),a.fillStyle="#ffffff",a.strokeStyle="#10151d",a.lineWidth=3*_,a.beginPath(),a.arc(S,C,7*_,0,7),a.stroke(),a.fill(),r&&(a.font="600 25px system-ui, sans-serif",a.textAlign="center",a.fillStyle="rgba(10,14,20,.72)",a.fillRect(0,l.height-42,l.width,42),a.fillStyle="#7dd3fc",a.fillText(r,l.width/2,l.height-13))}drawWay(t,e,n,s){if(t.length<2)return;const i=t[t.length-1],{ctx:r,marks:a}=this;r.save(),r.beginPath();for(const c of t)r.lineTo(e+c.x*s,n+c.y*s);r.lineJoin="round";for(const[c,l]of[["#10151d",6],["#38bdf8",3]])r.strokeStyle=c,r.lineWidth=l*a,r.stroke();r.beginPath(),r.arc(e+i.x*s,n+i.y*s,9*a,0,7),r.fillStyle="#38bdf8",r.strokeStyle="#ffffff",r.fill(),r.stroke(),r.restore()}}const Bd=10;class R2{constructor(t,e,n){M(this,"box",document.createElement("div"));M(this,"canvas");M(this,"map");M(this,"fingers",new Map);M(this,"moved",0);M(this,"alone",!0);M(this,"sim",null);this.host=e,this.box.className="v-bigmap",this.box.hidden=!0,this.box.innerHTML='<div><span role="status"></span><button type="button">Close map</button></div><canvas aria-label="Large map"></canvas>',t.appendChild(this.box),this.canvas=this.box.querySelector("canvas"),this.map=new Hp(this.canvas),this.box.querySelector("button").addEventListener("click",()=>this.close(),{signal:n}),this.listen(n)}get isOpen(){return!this.box.hidden}open(t,e){this.sim=t,this.box.hidden=!1,this.box.querySelector("span").textContent=this.host.says(),this.fit(),this.map.lookAt(e,1)}close(){this.box.hidden=!0,this.fingers.clear()}frame(t,e,n,s,i=[]){this.fit(),this.map.frame(t,e,n,s,i)}fit(){const{clientWidth:t,clientHeight:e}=this.canvas,n=Math.min(2,window.devicePixelRatio||1),[s,i]=[Math.round(t*n),Math.round(e*n)];!s||!i||this.canvas.width===s&&this.canvas.height===i||(this.canvas.width=s,this.canvas.height=i,this.map.marks=n*1.1,this.map.soon())}listen(t){const{canvas:e,fingers:n}=this,s=(i,r)=>e.addEventListener(i,r,{signal:t});s("pointerdown",i=>{e.setPointerCapture(i.pointerId),n.size===0?[this.moved,this.alone]=[0,!0]:this.alone=!1,n.size<2&&n.set(i.pointerId,{x:i.clientX,y:i.clientY})}),s("pointermove",i=>{const r=n.get(i.pointerId);if(!r||!this.sim)return;const a=[...n.values()].find(h=>h!==r),[c,l]=[i.clientX-r.x,i.clientY-r.y];if(this.moved+=Math.hypot(c,l),a){const[h,u]=[Math.hypot(r.x-a.x,r.y-a.y),Math.hypot(i.clientX-a.x,i.clientY-a.y)],d=e.getBoundingClientRect();this.map.move(this.sim,c/2,l/2),h>20&&u>20&&this.map.zoomBy(this.sim,u/h,(i.clientX+a.x)/2-d.left,(i.clientY+a.y)/2-d.top)}else this.moved>Bd&&this.map.move(this.sim,c,l);[r.x,r.y]=[i.clientX,i.clientY]}),s("pointerup",i=>{if(!n.delete(i.pointerId)||n.size||!this.alone||this.moved>Bd||!this.sim)return;const r=this.map.placeAt(i,this.sim);r&&this.host.goTo(r)&&this.close()}),s("pointercancel",i=>void n.delete(i.pointerId)),e.addEventListener("touchstart",i=>i.preventDefault(),{signal:t,passive:!1})}}const Zl=9;function C2(o){let t=o;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Rc(o,t,e,n){const s=new Float32Array(o),i=Array.from({length:7},()=>({n:Math.round(t+(e-t)*n()),at:n()*6.283})),r=128,a=c=>{let l=0;for(const h of i)l+=Math.sin(6.283185307*h.n*c/o+h.at);return Math.min(1,Math.max(0,.5+l/6))};for(let c=0;c<o;c+=r){const l=Math.min(o,c+r),[h,u]=[a(c),a(l)];for(let d=c;d<l;d++)s[d]=h+(u-h)*(d-c)/(l-c)}return s}function Cc(o,t,e,n,s){const i=o.length,r=new Float32Array(i),[a,c]=[1-Math.exp(-6.2832*n/t),1-Math.exp(-6.2832*e/t)];let l=0,h=0,u=0;for(let d=-Math.min(i,t>>1);d<i;d++)l+=(o[(d+i)%i]-l)*a,h+=(l-h)*(s?a:1),u+=(h-u)*c,d>=0&&(r[d]=h-u);return r}function P2(o){let t=0;for(const e of o)t+=e*e;return Math.sqrt(t/o.length)||1}function I2(o,t=7){const e=C2(t),n=Math.round(o*Zl),s=Rc(n,1,9,e),i=Rc(n,28,95,e),r=[0,1].map(()=>{const c=new Float32Array(n);for(let d=0;d<n;d++)c[d]=e()*2-1;const l=Rc(n,3,16,e),h=[[Cc(c,o,28,130,!0),.085,d=>.5+.9*s[d]],[Cc(c,o,170,620,!0),.05,d=>(.25+1.1*l[d])*(.55+.75*i[d])],[Cc(c,o,2400,6500,!1),.0075,d=>.3+1.2*l[d]*i[d]]],u=new Float32Array(n);for(const[d,f,g]of h){const v=f/P2(d);for(let m=0;m<n;m++)u[m]+=d[m]*v*g(m)}return u}),a=(c,l,h,u,d)=>{const f=Math.floor(h*o*7),[g,v]=[u*Math.cos(d*Math.PI/2),u*Math.sin(d*Math.PI/2)],m=1-.25*e();let p=0,x=0;const y=1-Math.exp(-6.2832*l*1.6/o);for(let _=0;_<f;_++){const w=_/o,S=Math.exp(-w/h)*Math.min(1,_/(o*25e-5));x+=6.2832*l*(m+(1-m)*Math.exp(-w/h))/o,p+=(e()*2-1-p)*y;const C=(.45*Math.sin(x)+.9*p)*S,P=(c+_)%n;r[0][P]+=C*g,r[1][P]+=C*v}};for(let c=0;c<Zl;c+=-Math.log(1-e())*.1){const l=e(),h=1+Math.floor(e()**3*9);let u=c;for(let d=0;d<h;d++,u+=.008+e()**2*.07){const f=.05+.75*e()**3.5;a(Math.floor(u*o)%n,700*6**e(),.0012+.005*e()**2,f,.15+.7*l)}}for(let c=0;c<9;c++)a(Math.floor(e()*n),170+330*e(),.012+.016*e(),.3+.35*e(),.25+.5*e());return r}function L2(o){let t=o|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Yo(o,t,e,n,s,i,r,a){const c=Math.floor(e*t),l=s/1e3*t,h=6.283185307*Math.min(n,t*.42)/t,u=a()*6.28;for(let d=0;d<l*5&&c+d<o.length;d++){const f=Math.min(1,d/(l*.25))*Math.exp(-d/l);o[c+d]+=i*f*(Math.sin(h*d+u)*(1-r)+(a()*2-1)*r)}}function D2(o,t,e){const n=e?.42:.55,s=new Float32Array(Math.round(o*n)),[i,r]=e?[2100,7600]:[900,4600],[a,c]=[1-Math.exp(-6.2832*r/o),1-Math.exp(-6.2832*i/o)],l=.22+t()*.2,h=17+t()*14,u=t()*6.28;let d=0,f=0,g=0;for(let m=0;m<s.length;m++){const p=m/s.length;d+=(t()*2-1-d)*a,f+=(d-f)*a,g+=(f-g)*c;const x=(p<l?p/l:(1-p)/(1-l))**1.6;s[m]=(f-g)*x*(.7+.3*Math.sin(6.2832*h*m/o+u))*1.1}const v=e?34:26;for(let m=0;m<v;m++){const p=(t()+t())/2*n*.86;Yo(s,o,p,(e?3200:1900)+t()*3600,e?1.6:3+t()*3,(.06+.2*t()**2)*(e?1.25:1),.75,t)}return s}function U2(o,t){const e=new Float32Array(Math.round(o*.4)),n=3+Math.floor(t()*3);let s=.004;for(let i=0;i<n;i++){const r=i===0?.9:.25+t()*.4,a=750+t()*1300;Yo(e,o,s,3800,.9,r,.95,t),Yo(e,o,s,a,5+t()*5,r*.8,.35,t),Yo(e,o,s,a*.41,13,r*.35,.3,t),s+=.025+t()*.075}return e}function k2(o,t,e){const n=L2(e*7919+t.length*131),s=t==="crack"?U2(o,n):D2(o,n,t==="dry");let i=0;for(const a of s)i=Math.max(i,Math.abs(a));const r=Math.round(o*.03);for(let a=0;a<s.length;a++)s[a]*=.7/i*Math.min(1,(s.length-1-a)/r);return s}const F2=4.5,N2=3,z2=3,Hd=12,Gd=420,O2=2,B2=1.045;class H2{constructor(){M(this,"ctx",null);M(this,"master");M(this,"muff");M(this,"noise");M(this,"clips",new Map);M(this,"sources",[]);M(this,"playing",0);M(this,"sirens",new Map);M(this,"sirenOut");M(this,"rotors",new Map);M(this,"rotorOut");M(this,"own");M(this,"second");M(this,"other");M(this,"props");M(this,"chug");M(this,"bonnet");M(this,"motor");M(this,"rumble");M(this,"track");M(this,"wind");M(this,"flames");M(this,"flamesFrom");M(this,"rain");M(this,"hiss");M(this,"roof");M(this,"clank");M(this,"at",new A);M(this,"right",new A(1,0,0));M(this,"distant",2);const t=Wi.openGround();if(!t)return;const{ctx:e}=t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7;const s=e.createWaveShaper();s.curve=Float32Array.from({length:2049},(f,g)=>Math.tanh((g/1024-1)*1.6)*.96);const i=e.createGain();i.gain.value=.5,n.connect(i).connect(s).connect(t.out),this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(n),this.muff=e.createBiquadFilter(),this.muff.type="lowpass",this.muff.frequency.value=9e3,this.muff.connect(this.master),this.sirenOut=e.createGain(),this.sirenOut.gain.value=F2,this.sirenOut.connect(this.muff),this.rotorOut=e.createGain(),this.rotorOut.gain.value=N2,this.rotorOut.connect(this.muff);const r=e.sampleRate*3;this.noise=e.createBuffer(1,r,e.sampleRate);const a=this.noise.getChannelData(0);for(let f=0;f<r;f++)a[f]=Math.random()*2-1;const c=e.createBuffer(1,r,e.sampleRate),l=c.getChannelData(0);for(let f=0;f<60;f++){const g=Math.floor(Math.random()*(r-900)),v=Math.random()**2;for(let m=0;m<700;m++)l[g+m]+=(Math.random()*2-1)*v*Math.exp(-m/90)}this.chug=this.beaten("lowpass",330,2.2),this.bonnet=this.beaten("bandpass",2300,1.6),this.motor=this.hum(this.noise,"bandpass",640,7,this.master),this.own=this.engine(),this.second=this.engine(),this.other=this.engine(),this.props=this.engine(),this.rumble=this.hum(this.noise,"lowpass",90,5,this.master),this.track=this.hum(this.noise,"bandpass",1500,1.2,this.master),this.wind=this.hum(this.noise,"bandpass",420,.5,this.master);const h=e.createBuffer(2,Math.round(e.sampleRate*Zl),e.sampleRate);for(const[f,g]of I2(e.sampleRate).entries())h.getChannelData(f).set(g);this.flamesFrom=e.createStereoPanner(),this.flamesFrom.connect(this.muff),this.flames=this.hum(h,"lowpass",900,.4,this.flamesFrom),this.rain=this.hum(this.noise,"highpass",1700,.3,this.master),this.hiss=this.hum(this.noise,"bandpass",2600,.6,this.muff),this.roof=this.hum(c,"bandpass",900,.8,this.master);const u=e.createOscillator();u.type="square",u.frequency.value=8;const d=e.createGain();d.gain.value=0,u.connect(d).connect(this.track.volume),u.start(),this.sources.push(u),this.clank={osc:u,volume:d.gain};for(const f of["leaf","dry","crack"])this.clips.set(f,[1,2,3,4].map(g=>{const v=k2(e.sampleRate,f,g),m=e.createBuffer(1,v.length,e.sampleRate);return m.getChannelData(0).set(v),m}));this.loadClips()}beaten(t,e,n){const s=this.ctx,i=s.createGain();i.gain.value=.55,i.connect(this.master);const r=s.createOscillator(),a=s.createGain();return r.type="square",a.gain.value=.45,r.connect(a).connect(i.gain),r.start(),this.sources.push(r),{...this.hum(this.noise,t,e,n,i),beat:r.frequency}}hum(t,e,n,s,i){const r=this.ctx,a=r.createBufferSource(),c=r.createBiquadFilter(),l=r.createGain();return a.buffer=t,a.loop=!0,c.type=e,c.frequency.value=n,c.Q.value=s,l.gain.value=0,a.connect(c).connect(l).connect(i),a.start(),this.sources.push(a),{filter:c,volume:l.gain}}engine(){const t=this.ctx,e=t.createGain(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,e.gain.value=0;const s=[[1,.5,"sawtooth"],[1.51,.22,"sawtooth"],[.5,.35,"square"]].map(([i,r,a])=>{const c=t.createOscillator(),l=t.createGain();return c.type=a,l.gain.value=r,c.connect(l).connect(n),c.start(),this.sources.push(c),{osc:c,part:i}});return n.connect(e).connect(this.master),{voices:s,filter:n,volume:e.gain}}async loadClips(){try{const t=await(await Tp("sounds.json")).json();await Promise.all(Object.entries(t).map(async([e,n])=>{const s=await this.ctx.decodeAudioData(Uint8Array.from(atob(n),r=>r.charCodeAt(0)).buffer),i=e.slice(0,-1);this.clips.set(i,[...this.clips.get(i)??[],s])}))}catch{}}get on(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!Wi.effectsOff}set(t,e,n=.12){t.setTargetAtTime(e,this.ctx.currentTime,n)}frame(t,e){if(this.at.copy(t.at),this.right.set(1,0,0).applyQuaternion(t.turn),!this.ctx||(this.set(this.master.gain,Wi.effectsOff||t.quiet?0:.7,.05),!this.on))return;const n=Math.abs(t.speed),s=t.gas?1:0;this.set(this.muff.frequency,t.cabin?1300:14e3);const{feel:i}=t,r=i.tracks,a=(r?27+n*2.6+s*7:34+n%5*5+n*1.5+s*6)*i.pitch,c=1+k(-1,1)*((r?.07:.1)-K(n/14,0,1)*.05)*i.rough;for(const f of this.own.voices)this.set(f.osc.frequency,a*f.part*c,r?.07:.04);this.set(this.chug.beat,a*.5*c,.04),this.set(this.bonnet.beat,a*.25*c,.04),this.set(this.chug.volume,(r?.75+s*.55+n*.02:.5+s*.35+n*.012)*i.loud),this.set(this.chug.filter.frequency,((r?170:300)+n*22+s*(r?90:140))*(.4+i.pitch*.6)),this.set(this.bonnet.filter.frequency,i.knock),this.set(this.bonnet.volume,(r?.06+s*.06+n*.004:(.035+s*.03+n*.003)*(t.cabin?1.3:.8))*i.rattle),this.set(this.own.filter.frequency,(r?210:260)+n*34+s*160),this.set(this.own.volume,(r?.34:.17)*(1+s*.5)*i.loud);for(const f of this.second.voices)this.set(f.osc.frequency,a*B2*f.part*c,.09);this.set(this.second.filter.frequency,180+n*26+s*120),this.set(this.second.volume,i.twin?.36*(1+s*.5)*i.loud:0);const l=i.onFoot?0:1;this.set(this.rumble.volume,((r?.8:.4)+n*.07)*l);const h=r?K(n/8,0,1):0;if(this.set(this.track.volume,h*.13+(r?0:K(n/14,0,1)*.035*l)),this.set(this.clank.volume,h*.125),this.clank.osc.frequency.value=3+n*2.2,i.rotor){const f=17.6*(1+s*.03);this.set(this.chug.beat,f,.2),this.set(this.chug.filter.frequency,230+s*90+n*4),this.set(this.chug.volume,.5*i.loud),this.set(this.bonnet.beat,f,.2),this.set(this.bonnet.volume,.07+s*.04);for(const g of this.own.voices)this.set(g.osc.frequency,f*3*g.part,.2);this.set(this.own.filter.frequency,420),this.set(this.own.volume,.12),this.set(this.track.volume,.02)}if(this.set(this.motor.volume,i.rotor?.05:t.turning?.22:0,.05),this.set(this.wind.volume,(t.cabin?.012:.04)+n*(t.cabin?.002:.006)*(i.onFoot?.3:1),.4),t.other)for(const f of this.other.voices)this.set(f.osc.frequency,(25+t.other.speed*3)*f.part,.2);this.set(this.other.volume,t.other?.3/(1+(t.other.far/9)**1.6)*(t.cabin?.5:1):0,.2);const u=t.plane===null?0:1/(1+(t.plane/75)**2);for(const[f,g]of this.props.voices.entries())this.set(g.osc.frequency,74*g.part*(1+f*.006),.3);this.set(this.props.filter.frequency,240+u*700,.3),this.set(this.props.volume,u*(t.cabin?.13:.22),.4);const d=1-Math.exp(-t.fire*.4);this.set(this.flames.volume,d*1.5,.3),this.set(this.flames.filter.frequency,260*45**d,.3),this.set(this.flamesFrom.pan,t.fireSide*.7,.2),this.set(this.rain.volume,t.rain?t.cabin?.018:.05:0,.5),this.set(this.hiss.volume,t.quiet?0:t.water*.16,.3),this.set(this.roof.volume,t.rain&&t.cabin?.5:0,.5),t.quiet||(this.wail(t.sirens),this.beatAir(t.rotors,s)),!t.quiet&&(this.distant-=e)<0&&(this.distant=k(5,14),this.play("far",k(.12,.3),null,k(.75,1.05),k(300,900)))}wail(t){const e=[...t].map(n=>({...n,far:n.at.distanceTo(this.at)})).sort((n,s)=>n.far-s.far).filter((n,s,i)=>i.filter(r=>r.kind==="fire"==(n.kind==="fire")).indexOf(n)<O2);for(const[n,s]of this.sirens)e.some(i=>i.id===n)||(s.set(0),!t.some(i=>i.id===n)&&(this.sirens.delete(n),setTimeout(()=>s.stop(),800)));for(const{id:n,kind:s,at:i,far:r}of e){let a=this.sirens.get(n);a||this.sirens.set(n,a=R0(this.ctx,this.sirenOut,s,n));const c=r>3?((i.x-this.at.x)*this.right.x+(i.z-this.at.z)*this.right.z)/r:0;a.set(C0(r*jt/(s==="fire"?I0:1)),c*.8)}}beatAir(t,e){const n=t.map(s=>({...s,far:s.own?0:s.at.distanceTo(this.at)})).sort((s,i)=>s.far-i.far).filter(s=>s.far<Gd).slice(0,z2);for(const[s,i]of this.rotors)n.some(r=>r.id===s)||(i.set(0),this.rotors.delete(s),setTimeout(()=>i.stop(),800));for(const{id:s,kind:i,at:r,far:a,spin:c,own:l}of n){let h=this.rotors.get(s);h||this.rotors.set(s,h=P0(this.ctx,this.rotorOut,i,s));const u=a>3?((r.x-this.at.x)*this.right.x+(r.z-this.at.z)*this.right.z)/a:0,d=1-Math.max(0,a-Hd)/(Gd-Hd);h.set(l?.8+e*.2:.85*d**2.2,u*.8,c)}}play(t,e,n,s=1,i=0){const r=this.clips.get(t);if(!r||!this.on||e<.004||this.playing>30)return;const a=this.ctx,c=n?n.distanceTo(this.at):0,l=a.createBufferSource(),h=a.createGain(),u=a.createStereoPanner();l.buffer=r[Math.floor(Math.random()*r.length)],l.playbackRate.value=s,h.gain.value=e;let d=l;if(i){const f=a.createBiquadFilter();f.type="lowpass",f.frequency.value=i,d=l.connect(f)}n&&c>3&&(u.pan.value=K(((n.x-this.at.x)*this.right.x+(n.z-this.at.z)*this.right.z)/c,-1,1)*.8),d.connect(h).connect(u).connect(this.muff),this.playing++,l.onended=()=>this.playing--,l.start(a.currentTime+Math.min(1.6,c/340))}cannon(t,e,n=1){if(e){this.play("own",3.2,null,k(.96,1.04)*n),this.clack(.55,.05),this.clack(1.4,.09);return}const s=t.distanceTo(this.at),i=K((s-35)/110,0,1);this.play("near",2.3*(1-i)/(1+s/60),t,k(.92,1.06)*n,14e3/(1+s/40)),this.play("far",1.8*i**.6/(1+s/190),t,k(.88,1.1)*n)}thunder(){const t=this.at.clone().add(new A(k(-1,1),0,k(-1,1)).setLength(k(350,520)));this.play("boomf",1.1,t,k(.32,.42),420),this.play("far",.8,t,k(.25,.34),260)}rifle(t,e=!1){const n=t.distanceTo(this.at);this.play("mg",e?.8:.6/(1+n/24),e?null:t,k(1,1.2),e?0:9e3/(1+n/50))}explosion(t,e){const n=t.distanceTo(this.at),s=K((n-25)/100,0,1),i=Math.min(2.5,.9+e*.65);this.play("boomn",i*(1-s)/(1+n/45),t,k(.85,1.1),14e3/(1+n/35)),this.play("boomf",i*s**.6/(1+n/170),t,k(.8,1.1))}thud(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?.55:.5/(1+n/12),e?null:t,k(.5,.6),260)}rocket(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?1.5:1.2/(1+n/45),e?null:t,k(1.25,1.4),e?0:14e3/(1+n/35)),this.play("far",e?1.2:.9/(1+n/90),e?null:t,k(1.7,1.95))}splash(t,e){const n=t.distanceTo(this.at),s=.5*Math.sqrt(e)/(1+n/(12+30*e));if(!this.on||s<.01)return;const i=this.ctx,r=i.createBufferSource(),a=i.createBiquadFilter(),c=i.createGain(),l=i.currentTime+Math.min(1.6,n/340),h=.35+e*1.1;r.buffer=this.noise,a.type="bandpass",a.Q.value=.5,a.frequency.setValueAtTime(k(1500,2300)/(1+e*.5),l),a.frequency.exponentialRampToValueAtTime(420,l+h),c.gain.setValueAtTime(5e-4,l),c.gain.exponentialRampToValueAtTime(s,l+.04+e*.09),c.gain.exponentialRampToValueAtTime(5e-4,l+h),r.connect(a).connect(c).connect(this.muff),r.start(l,Math.random()*1.5),r.stop(l+h+.05)}ownRifle(t){if(t==="quick")return this.play("mg",1.15,null,k(.86,.94));if(t==="rocket"){this.play("boomn",1.5,null,k(1.25,1.4)),this.play("far",1.2,null,k(1.7,1.95));return}this.play("mg",2.2,null,k(.62,.68)),this.play("near",.75,null,k(1.75,1.9)),this.play("far",.7,null,k(1.5,1.7));for(const e of[.38,.6,.9,1.08])this.clack(e,.35)}step(t){if(!this.on)return;const e=this.ctx,n=e.createBufferSource(),s=e.createBiquadFilter(),i=e.createGain(),r=e.currentTime,a=t?.35:.13;n.buffer=this.noise,s.type="bandpass",s.frequency.value=t?k(900,1300):k(280,420),s.Q.value=.8,i.gain.setValueAtTime(5e-4,r),i.gain.exponentialRampToValueAtTime(t?.05:.22,r+(t?.12:.012)),i.gain.exponentialRampToValueAtTime(5e-4,r+a),n.connect(s).connect(i).connect(this.muff),n.start(r,Math.random()*2),n.stop(r+a+.03)}rustle(t,e,n,s){const i=n?n.distanceTo(this.at):0,r=e*(s?1.5:.5)/(1+(i/9)**1.5);this.play(t,r,n,k(.88,1.14)*(s?.72:1),n?12e3/(1+i/25):0)}clack(t,e){if(!this.on)return;const n=this.ctx;for(const[s,i]of[[0,2600],[.05,1500]]){const r=n.createBufferSource(),a=n.createBiquadFilter(),c=n.createGain(),l=n.currentTime+t+s;r.buffer=this.noise,a.type="bandpass",a.frequency.value=i,a.Q.value=.7,c.gain.setValueAtTime(e,l),c.gain.exponentialRampToValueAtTime(5e-4,l+.12),r.connect(a).connect(c).connect(this.muff),r.start(l,Math.random()*2),r.stop(l+.15)}}rest(){this.ctx&&this.master.gain.setValueAtTime(0,this.ctx.currentTime),Wi.closeGround()}wake(){this.ctx&&Wi.openGround()}dispose(){if(Wi.closeGround(),!!this.ctx){for(const t of this.sources)t.stop();for(const t of this.sirens.values())t.stop();this.sirens.clear();for(const t of this.rotors.values())t.stop();this.rotors.clear(),this.master.disconnect()}}}function G2(){const o=Bt.shadowmap_pars_fragment;if(o.includes("float five"))return;const t=o.indexOf("shadow = (",o.indexOf("defined( SHADOWMAP_TYPE_PCF_SOFT )"));if(t<0)return;const e=(s,i)=>`texture2DCompare( shadowMap, uv + texelSize * vec2( ${s}, ${i} ), shadowCoord.z )`,n=(s,i)=>`texture2DCompare( shadowMap, near + texelSize * vec2( ${s}, ${i} ), shadowCoord.z )`;Bt.shadowmap_pars_fragment=`uniform float oneShade;
${o.slice(0,t)}if ( oneShade > .5 ) {
				vec2 part = fract( shadowCoord.xy * shadowMapSize - .5 ), near = ( floor( shadowCoord.xy * shadowMapSize - .5 ) + .5 ) * texelSize;
				return mix( mix( ${n("0.","0.")}, ${n("1.","0.")}, part.x ), mix( ${n("0.","1.")}, ${n("1.","1.")}, part.x ), part.y );
			}
			float five = ${e("-1.","-1.")} + ${e("2.","-1.")} + ${e("-1.","2.")} + ${e("2.","2.")} + ${e(".5",".5")};
			if ( five < .5 || five > 4.5 ) shadow = five * .2;
			else ${o.slice(t)}`}function V2(o,t=!1){const e=o[0].index!==null,n=new Set(Object.keys(o[0].attributes)),s=new Set(Object.keys(o[0].morphAttributes)),i={},r={},a=o[0].morphTargetsRelative,c=new ce;let l=0;for(let h=0;h<o.length;++h){const u=o[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;i[f]===void 0&&(i[f]=[]),i[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<o.length;++d){const f=o[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=o[d].attributes.position.count}c.setIndex(u)}for(const h in i){const u=Vd(i[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const g=Vd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vd(o){let t,e,n,s=-1,i=0;for(let l=0;l<o.length;++l){const h=o[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=h.count*e}const r=new t(i),a=new ae(r,e,n);let c=0;for(let l=0;l<o.length;++l){const h=o[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ve=(o,t,e)=>new A(o,t,e),Gp={main:{at:ve(0,4.36,0),size:6.6,blades:2},tail:{at:ve(-6.95,3.78,-.4),size:1.15,blades:2},seat:ve(2.78,2.62,0),pod:ve(1,1.04,1.98),guns:ve(1.55,-.12,0)},W2={ah1_gunship:Gp,chetak_gunship:{main:{at:ve(0,3.02,0),size:5.51,blades:3},tail:{at:ve(-6.18,2.02,-.3),size:.95,blades:3},seat:ve(.92,1.6,.42),pod:ve(.95,.82,1.86),guns:ve(1.55,-.08,0)},harbin_gunship:{main:{at:ve(0,4.3,0),size:6.6,blades:4},tail:{at:ve(-7,3.72,.4),size:1.15,blades:3},seat:ve(2.02,2.98,0),pod:ve(.96,1.14,2.12),guns:ve(1.95,-.12,0)},mi24_gunship:{main:{at:ve(0,3.98,0),size:6.5,blades:5},tail:{at:ve(-7.02,3.18,-.36),size:1.12,blades:3},seat:ve(3.5,2.24,0),pod:ve(.66,1.28,1.32),guns:ve(1.42,-.1,0)},kamov_gunship:{main:{at:ve(0,3.62,0),size:5.7,blades:3},top:{at:ve(0,4.67,0),size:5.7,blades:3},seat:ve(2.02,2.5,0),pod:ve(.7,1.14,1.46),guns:ve(2.15,-.1,0)}},xr=o=>W2[o]??Gp,Pc=1.9,Ic=24;function X2(o){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.translate(128,128),e.fillStyle="rgba(40,42,40,0.10)",e.beginPath(),e.arc(0,0,126,0,7),e.fill(),e.strokeStyle="rgba(214,176,70,0.22)",e.lineWidth=8,e.beginPath(),e.arc(0,0,121,0,7),e.stroke();const n=Math.sqrt(2/o);for(let i=0;i<o;i++)for(const[r,a]of[[.36,.09],[.22,.12],[.09,.2]]){const c=r*n;e.fillStyle=`rgba(22,23,21,${a})`,e.beginPath(),e.moveTo(0,0),e.arc(0,0,125,i*2*Math.PI/o-c,i*2*Math.PI/o+c),e.fill()}const s=new an(t);return s.colorSpace=Te,s}function $2(o){const t=[];for(let e=0;e<o;e++)t.push(new Be(.88,.007,o>2?.066:.09).translate(.56,0,0).rotateY(e*2*Math.PI/o));return V2(t)}class q2{constructor(t){M(this,"sets",new Map);M(this,"m",new vt);M(this,"m2",new vt);this.scene=t}set(t){let e=this.sets.get(t);if(!e){e={discs:new De(new ga(1,40).rotateX(-Math.PI/2),new Ue({map:X2(t),transparent:!0,depthWrite:!1,side:Oe}),Ic),blades:new De($2(t),new Pe({color:new Dt("#33352f")}),Ic)};for(const n of[e.discs,e.blades])n.count=0,n.frustumCulled=!1,this.scene.add(n);e.blades.castShadow=!0,this.sets.set(t,e)}return e}begin(){for(const{discs:t,blades:e}of this.sets.values())t.count=e.count=0}add(t,e,n,s){for(const[i,r,a]of[[t.main,1,!1],[t.top,-1,!1],[t.tail,4.3,!0]]){if(!i)continue;const c=this.set(i.blades),l=n>.45?c.discs:c.blades;if(l.count>=Ic)return;this.m.makeScale(i.size,i.size,i.size).premultiply(this.m2.makeRotationY(s*r)),a&&this.m.premultiply(this.m2.makeRotationX(Math.PI/2)),this.m.premultiply(this.m2.makeTranslation(i.at)).premultiply(e),l.setMatrixAt(l.count++,this.m)}}end(){for(const{discs:t,blades:e}of this.sets.values())for(const n of[t,e])n.count&&(n.instanceMatrix.needsUpdate=!0)}}const Lc=.5,Dc={muzzle:[.8,.06,0],bolt:!0},Wd={muzzle:[.52,.1,0],shoulder:!0},Y2={pakistan:Dc,india:Dc,bangladesh:Dc,china:{muzzle:[.92,.06,0],bolt:!0},afghanistan:{muzzle:[.735,.062,0],bolt:!0}},j2={pakistan:{muzzle:[.73,.06,0]},india:{muzzle:[.49,.06,0]},china:Wd,afghanistan:{muzzle:[.65,.055,0]},bangladesh:Wd},[Xd,Vp,K2]=[40,80,200];function Z2(o,t,e){const n=w=>o.geometry.getAttribute(w),[s,i,r,a,c]=["position","normal","paint","bone","pull"].map(n),l=FM(t),h=new Wt().setFromMatrix4(l),u=s.count,d=new Float32Array(u*3),f=new Float32Array(u*3),g=new Array(u).fill(null),v=new A,m={left:new A,right:new A},p={left:0,right:0},x=[0,0,0,0];for(let w=0;w<u;w++){v.fromBufferAttribute(i,w).applyMatrix3(h).normalize().toArray(f,w*3),v.fromBufferAttribute(s,w).applyMatrix4(l).toArray(d,w*3);let[S,C,P]=[0,0,0];for(let H=0;H<4;H++){const[X,G]=[a.getComponent(w,H),c.getComponent(w,H)];X===vc.gun?S+=G:X===vc.hand?C+=G:vc.fore.includes(X)&&(P+=G)}const b=Math.round(r.getW(w)*255);b===Vp&&P>.7&&[r.getX(w),r.getY(w),r.getZ(w),1].forEach((H,X)=>x[X]+=H);const E=C>S?"left":"right";if(b===Xd&&P>.15&&P<.5&&(m[E].add(v),p[E]++),S+C<.6||(g[w]=b===Xd||C>S?E:"gun",!e||g[w]!=="gun"||b!==K2))continue;const[I,U,O]=v.toArray();r.getX(w)>.3&&I>-.06&&I<.1&&U>.012&&U<.09&&O>-.012&&(g[w]="bolt")}const y=o.geometry.index;for(let w=e;w;){w=!1;for(let S=0;S<y.count;S+=3){const C=[y.getX(S),y.getX(S+1),y.getX(S+2)];if(!(!C.some(P=>g[P]==="bolt")||C.every(P=>g[P]==="bolt"))){for(const P of C)g[P]="bolt";w=!0}}}for(const w of["left","right"])m[w].divideScalar(Math.max(1,p[w]));const _=new Map;for(let w=0;w<y.count;w+=3){const S=[y.getX(w),y.getX(w+1),y.getX(w+2)],C=S.map(b=>g[b]);if(C.includes(null))continue;const P=C.every(b=>b===C[0])?C[0]:"gun";_.has(P)||_.set(P,[]),_.get(P).push(...S)}return{pieces:_,at:d,up:f,wrists:m,sleeve:[0,1,2].map(w=>x[w]/Math.max(1,x[3]))}}function J2(o,t,e){const[n,s]=[22,20],i=t.clone().sub(o).normalize(),r=o.clone().addScaledVector(i,-e),a=t.distanceTo(r),c=new A(0,1,0).cross(i).normalize(),l=i.clone().cross(c),h=new ce,u=[];for(let m=0;m<=n;m++){const p=m/n,x=p<.1?.0025:0,y=m===0?.022:.034+.02*Math.sqrt(p)+x;for(let _=0;_<=s;_++){const w=_%s/s*Math.PI*2,S=m>2?.0032*Math.sin(p*34+1.6*Math.sin(w+.7)+Math.sin(w*2+p*9))+.0018*Math.sin(p*61-w*3):0,C=y+S,P=r.clone().addScaledVector(i,a*p+(m===0?.004:0)).addScaledVector(c,Math.cos(w)*C).addScaledVector(l,Math.sin(w)*C);u.push(P.x,P.y,P.z)}}const d=[];for(let m=0;m<n;m++)for(let p=0;p<s;p++){const x=m*(s+1)+p;d.push(x,x+1,x+s+2,x,x+s+2,x+s+1)}h.setAttribute("position",new Xt(u,3)),h.setIndex(d),h.computeVertexNormals();const f=h.getAttribute("normal");for(let m=0;m<=n;m++){const[p,x]=[m*(s+1),m*(s+1)+s],y=new A().fromBufferAttribute(f,p).add(new A().fromBufferAttribute(f,x)).normalize();f.setXYZ(p,y.x,y.y,y.z),f.setXYZ(x,y.x,y.y,y.z)}const g=m=>d.flatMap(p=>[m[p*3],m[p*3+1],m[p*3+2]]),v={at:g(u),up:g(f.array)};return h.dispose(),v}const $d=.0765,Q2=new A(.15,-.235,-.4),tb=new A(.23,-.245,-.42);class eb{constructor(t,e,n,s,i){M(this,"root",new fi);M(this,"parts",new Map);M(this,"at");M(this,"held");M(this,"look",nw());M(this,"back",0);M(this,"swing",0);M(this,"side",0);M(this,"rise",0);M(this,"down",1);M(this,"sights",0);this.held=(e?Y2:j2)[t];const{held:r}=this,a=Z2(n,s,!!r.bolt),[c,l]=[n.geometry.getAttribute("position"),n.geometry.getAttribute("paint")];for(const h of["gun","bolt","right","left"]){const u=a.pieces.get(h);if(!u)continue;const d=y=>u.flatMap(_=>[y[_*3],y[_*3+1],y[_*3+2]]),[f,g,v]=[d(a.at),d(a.up),d(c.array)],m=u.flatMap(y=>[l.getX(y),l.getY(y),l.getZ(y),l.getW(y)]);if(h==="left"||h==="right"){const y=J2(a.wrists[h],new A(...h==="right"?[-.2,-.34,.2]:r.shoulder?[-.3,-.42,-.12]:[-.02,-.36,-.2]),h==="left"&&!r.shoulder?.024:0);for(let _=0;_<y.at.length;_+=3)m.push(...a.sleeve,Vp/255);for(const _ of y.at)f.push(_),v.push(_);for(const _ of y.up)g.push(_)}const p=new ce;for(const[y,_,w]of[["position",f,3],["normal",g,3],["born",v,3],["paint",m,4]])p.setAttribute(y,new Xt(_,w));p.setAttribute("tint",new Xt(Array.from({length:f.length/3},()=>[i.x,i.y,i.z,0]).flat(),4));const x=new ee(p,this.look);x.frustumCulled=!1,x.renderOrder=-1,this.parts.set(h,x),this.root.add(x)}this.root.rotation.order="YXZ",this.root.scale.setScalar(Lc),this.at=this.held.shoulder?tb:Q2,this.root.visible=!1}frame(t,e){var d;const{root:n,held:s}=this,i=1-Math.exp(-t*11);if(this.back=e.gone<.5?Math.exp(-e.gone*9):0,this.swing+=(K(-e.turned*1.6,-.09,.09)-this.swing)*i,this.side+=(e.walk-this.side)*i,this.rise+=(K(-e.lifted*1.4,-.06,.06)-this.rise)*i,this.down+=((e.away?1:0)-this.down)*(1-Math.exp(-t*14)),this.sights+=((e.aimed?1:0)-this.sights)*i,n.visible=this.down<.9,!n.visible)return;const r=this.sights,a=this.side*(1-r*.6),c=s.bolt?at(e.gone,.45,.65)*(1-at(e.gone,.85,1.05)):0,l=s.bolt?at(e.gone,.3,.45)*(1-at(e.gone,1.05,1.2)):0,{at:h}=this;n.position.set(h.x*(1-r)+(s.shoulder?.15:0)*r+Math.sin(e.beat)*.012*a-this.down*.05,h.y*(1-r)-(s.shoulder?.225:.178)*r-Math.abs(Math.cos(e.beat))*.014*a-this.down*.12-a*.012+(e.low?.012:0)-l*.012,h.z+this.back*.055).multiplyScalar(Lc),n.rotation.set(this.rise+this.back*.05-a*.05-l*.05,Math.PI/2+.035*(1-r)+this.swing+a*.07,0),n.rotateX(-l*.16+Math.sin(e.beat)*.02*a),n.rotateZ(this.back*.03-a*.06);const u=this.parts.get("bolt");u==null||u.position.set(-c*.085,$d*(1-Math.cos(l*.9)),$d*Math.sin(l*.9)),u==null||u.rotation.set(-l*.9,0,0),(d=this.parts.get("right"))==null||d.position.set(-c*.085,l*.075,l*.045)}muzzle(t,e){return this.root.updateMatrixWorld(!0),e.set(...this.held.muzzle),this.root.localToWorld(e).lerp(t.position,1-1/Lc)}dispose(){for(const t of this.parts.values())t.geometry.dispose();this.look.dispose(),this.root.removeFromParent()}}const qd=2.7,Yd=3.2,nb=-.75,jd=.8,ib=4,sb=3;function Wp(o,t,e,n,s,i){const r=c=>o(t+n*c,e+s*c);let a=0;for(;a<i&&r(a+.4);)a+=.4;if(a>=i)return i;for(let c=.2;c>.002;c/=2)r(a+c)&&(a+=c);return a}function Xp(o,t,e){if(t<.004)return 0;const n=o*o/(2*t);return n>1?Math.max(0,o-n*e):o}function rb(o,t,e,n,s,i,r,a,c,l){if(l<=0)return;const h=Math.sign(a),[u,d]=[Math.cos(r)*h,-Math.sin(r)*h],f=Math.hypot(s,i);if(h&&t.isWater(e+u*jd,n+d*jd)){const x=Wp((S,C)=>t.isWater(S+u*qd,C+d*qd)&&t.shore(S,C)>nb&&Math.hypot(S-e,C-n)<Yd,e+o.x,n+o.z,u,d,Yd);o.speed<=0&&(o.speed=Math.max(0,c*h)),o.speed<ib&&o.speed**2<2*x&&(o.speed+=sb*l),o.speed=Xp(o.speed,x,l);const y=Math.min(o.speed*l,x);let[_,w]=[u*y,d*y];if(f>1e-4){const S=(_*s+w*i)/(f*f);_-=s*S,w-=i*S}o.x+=_,o.z+=w;return}o.speed=0;const g=Math.hypot(o.x,o.z);if(!g)return;const v=f*(.25+.35*Math.abs(s*o.x+i*o.z)/(f*g||1)),m=K(1-v/g,0,1);o.x*=m,o.z*=m}const Uc=16,ob=10,ab=7,Kd=2.1,Ao=2.2,cb=[1.1,-1.3],lb=1.15,hb=.25,ub=130;class db{constructor(t){M(this,"x",0);M(this,"z",0);M(this,"heading",0);M(this,"speed",0);M(this,"steer",0);M(this,"wet",!1);M(this,"wake",0);M(this,"noise",0);M(this,"up",new A(0,1,0));M(this,"run",new A);M(this,"near",[]);M(this,"lookIn",0);this.land=t}settle(){this.land.slope(this.x,this.z,this.up,2),this.steer=0,this.lookIn=0}roll(t){this.run.x=(this.run.x+this.speed*t)%9e3,this.run.y=this.run.x,this.up.lerp(this.land.slope(this.x,this.z,new A,2),1-Math.exp(-t*7)).normalize()}drive(t,e,n,s){if(e<=0)return;const{gas:i}=t,r=we.climbs?Uc*L0:this.land.wet(this.x,this.z)>.2?ab:Uc,a=i>0?r*i:Uc*.4*i;this.speed+=K(a-this.speed,-(i?8:5)*e,ob*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-e*7)),this.heading+=this.steer*e*K(this.speed/6,-1,1)*.75;const c=Math.sign(this.speed);if(c&&this.land.shore(this.x,this.z)<2.5){const[d,f]=[Math.cos(this.heading)*c,-Math.sin(this.heading)*c],g=Wp((v,m)=>!this.tooDeep(v,m)&&!this.tooDeep(v+d*Ao,m+f*Ao),this.x,this.z,d,f,8);g<8&&(this.speed=c*Math.min(Xp(Math.abs(this.speed),g,e),Math.sqrt(8*g)))}const[l,h]=[Math.cos(this.heading)*this.speed*e,-Math.sin(this.heading)*this.speed*e];if(this.blocked(this.x+l,this.z+h)?this.blocked(this.x+l,this.z)?this.blocked(this.x,this.z+h)?this.speed*=Math.exp(-e*12):this.z+=h:this.x+=l:(this.x+=l,this.z+=h),(this.lookIn-=e)<=0){this.lookIn=hb;const[d,f]=[this.x*jt,this.z*jt];this.near=[...pi.scene(n.state),...pi.steel(n)].filter(g=>Ko(g,d,f)<ub)}this.pushOut(n,s)&&(this.speed*=Math.exp(-e*6)),this.run.x=(this.run.x+this.speed*e)%9e3,this.run.y=this.run.x,this.run.z=this.steer*.5;const u=this.land.slope(this.x,this.z,new A,2);this.up.lerp(u,1-Math.exp(-e*7)).normalize()}tooDeep(t,e){return this.land.isWater(t,e)&&!this.land.shallow(t,e)}blocked(t,e){const[n,s]=[Math.cos(this.heading)*Ao*Math.sign(this.speed||1),-Math.sin(this.heading)*Ao*Math.sign(this.speed||1)],i=(r,a)=>this.land.closed(r,a)&&!this.land.shallow(r,a)||we.barred(r*jt,a*jt);return i(t,e)||i(t+n,e+s)}pushOut(t,e){let n=!1;const s=(i,r,a)=>{const[c,l]=[this.x-i,this.z-r],h=Math.hypot(c,l)||.01;h>=a||(this.x+=c/h*(a-h),this.z+=l/h*(a-h),n=!0)};for(const i of this.near)this.pushFrom(i)&&(n=!0);for(const i of pi.helpers(t))s(q(i.x),q(i.y),5.2);for(const i of e.seen.values())!i.man&&Math.abs(i.x-this.x)<8&&Math.abs(i.z-this.z)<8&&s(i.x,i.z,5.2);for(const i of t.state.buildings){const[r,a]=[q(i.tileW*16)+Kd,q(i.tileH*16)+Kd],[c,l]=[this.x-q(i.x),this.z-q(i.y)];Math.abs(c)>=r||Math.abs(l)>=a||(r-Math.abs(c)<a-Math.abs(l)?this.x+=Math.sign(c||1)*(r-Math.abs(c)):this.z+=Math.sign(l||1)*(a-Math.abs(l)),n=!0)}return n}pushFrom(t){let e=!1;for(const n of cb){const s=this.x+Math.cos(this.heading)*n-q(t.x),i=this.z-Math.sin(this.heading)*n-q(t.y),[r,a,c]=[q(t.w),q(t.h),q(t.r)+lb],[l,h]=[s-K(s,-r,r),i-K(i,-a,a)],u=Math.hypot(l,h);u>=c||(e=!0,u>0?(this.x+=l/u*(c-u),this.z+=h/u*(c-u)):r-Math.abs(s)<a-Math.abs(i)?this.x+=(s<0?-1:1)*(r-Math.abs(s)+c):this.z+=(i<0?-1:1)*(a-Math.abs(i)+c))}return e}}const fb=.14,pb=.85,Zd=Math.PI/2,mb=.12,gb=1.25,vb=2.2,xb=.55,Ro=(o,t,e)=>Math.max(0,Math.min(1,(o-t)/(e-t)));function _b(o,t,e){const n=Ro(Math.hypot(o,t),fb,pb);if(!n)return{gas:0,turn:0};const s=Math.abs(Math.atan2(o,-t)),i=e?s>Zd:s>vb,r=Ro(i?Math.PI-s:s,mb,gb),a=-Math.sign(o)*r**1.4*(.5+n/2),c=e?1-Ro(Math.min(s,Math.PI-s),.9,1.35):i?1:1-(1-xb)*Ro(s,.8,Zd);return{gas:Jd(n*c*(i?-1:1)),turn:Jd(a)}}const Jd=o=>Math.round(o*20)/20||0,Qd=10,yb=350,Mb=.86;class wb{constructor(t,e,n,s){M(this,"stick");M(this,"knob");M(this,"steering",-1);M(this,"thumb",{x:0,y:0});M(this,"fingers",new Map);this.root=t,this.host=n,this.signal=s;const i=document.createElement("div");i.className="t-pads",i.innerHTML=`
      <div class="t-stick" aria-label="Drive"><svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-52l8 10H-8zM0 52l8-10H-8zM-52 0l10-8V8zM52 0L42-8V8z"/></svg><i></i></div>
      <button class="t-mg"></button>
      <button class="t-up">Up</button>
      <button class="t-down">Down</button>
      <button class="t-low"></button>
      <button class="t-fire" aria-label="Fire">Fire</button>`,t.appendChild(i),this.stick=i.querySelector(".t-stick"),this.knob=this.stick.querySelector("i"),this.listenToStick(),this.listenToPicture(e),this.listenToGun(i.querySelector(".t-fire"),r=>n.fire(r)),this.listenToGun(i.querySelector(".t-mg"),r=>n.machineGun(r)),this.listenToGun(i.querySelector(".t-up"),r=>n.lift(r?1:0)),this.listenToGun(i.querySelector(".t-down"),r=>n.lift(r?-1:0)),this.listenToGun(i.querySelector(".t-low"),r=>r&&n.lie());for(const r of[e,i])r.addEventListener("touchstart",a=>a.preventDefault(),{signal:s,passive:!1})}release(){this.steering=-1,this.fingers.clear(),this.push(0,0),this.host.fire(!1),this.host.machineGun(!1),this.host.lift(0)}on(t,e,n){t.addEventListener(e,n,{signal:this.signal})}listenToStick(){const{stick:t}=this,e=s=>{if(s.pointerId!==this.steering)return;const i=t.getBoundingClientRect();this.push((s.clientX-i.left-i.width/2)/(i.width/2),(s.clientY-i.top-i.height/2)/(i.height/2))},n=s=>{s.pointerId===this.steering&&(this.steering=-1,this.push(0,0))};this.on(t,"pointerdown",s=>{this.steering===-1&&(this.steering=s.pointerId,t.setPointerCapture(s.pointerId),e(s))}),this.on(t,"pointermove",e),this.on(t,"pointerup",n),this.on(t,"pointercancel",n),this.on(t,"lostpointercapture",n)}push(t,e){const n=Math.hypot(t,e),s=n>1?1/n:1;this.knob.style.transform=`translate(${(t*s*50).toFixed(1)}%, ${(e*s*50).toFixed(1)}%)`,[this.thumb.x,this.thumb.y]=[t,e]}get far(){return Math.hypot(this.thumb.x,this.thumb.y)>=Mb}wheel(t){return _b(this.thumb.x,this.thumb.y,t)}listenToGun(t,e){let n=null;this.on(t,"pointerdown",i=>{n||(n={id:i.pointerId,x:i.clientX,y:i.clientY},t.setPointerCapture(i.pointerId),t.classList.add("on"),e(!0))}),this.on(t,"pointermove",i=>{(n==null?void 0:n.id)===i.pointerId&&(this.host.turn(i.clientX-n.x,i.clientY-n.y),[n.x,n.y]=[i.clientX,i.clientY])});const s=i=>{(n==null?void 0:n.id)===i.pointerId&&(n=null,t.classList.remove("on"),e(!1))};this.on(t,"pointerup",s),this.on(t,"pointercancel",s),this.on(t,"lostpointercapture",s)}listenToPicture(t){const{fingers:e,host:n}=this;this.on(t,"pointerdown",i=>{t.setPointerCapture(i.pointerId);const r=e.size===0;for(const a of e.values())a.alone=!1;e.size<2&&e.set(i.pointerId,{x:i.clientX,y:i.clientY,from:performance.now(),way:0,alone:r})}),this.on(t,"pointermove",i=>{const r=e.get(i.pointerId);if(!r)return;const[a,c]=[i.clientX-r.x,i.clientY-r.y],l=[...e.values()].find(h=>h!==r);if(r.way+=Math.hypot(a,c),l){const h=Math.hypot(r.x-l.x,r.y-l.y),u=Math.hypot(i.clientX-l.x,i.clientY-l.y);h>20&&u>20&&n.zoom(u/h)}else r.way>Qd&&n.turn(a,c);[r.x,r.y]=[i.clientX,i.clientY]});const s=i=>{const r=e.get(i.pointerId);e.delete(i.pointerId),r!=null&&r.alone&&i.type==="pointerup"&&r.way<=Qd&&performance.now()-r.from<yb&&n.tap(i.clientX,i.clientY)};this.on(t,"pointerup",s),this.on(t,"pointercancel",s)}show(t){this.root.classList.toggle("t-guns",t.guns),this.root.classList.toggle("t-has-mg",t.guns&&!!t.second),this.root.classList.toggle("t-flies",t.flies),this.root.classList.toggle("t-lies",!!t.low);for(const[e,n]of[[".t-fire",t.gun],[".t-mg",t.second],[".t-low",t.low]]){const s=this.root.querySelector(e);s.textContent!==n&&(s.textContent=n)}}}const ar=1.1,bb=new A(1.15,.72,0),Sb=[new A(1.12,2.52,.7),new A(1.12,2.52,-.7)],kc=q(W0),Eb=new Zt(1,1,1,0),Co=1.04,tf=1.22,Tb=.62,ef=1.25,Ab=3.2,nf=240,sf=1600;class Rb{constructor(t,e,n,s,i,r,a){M(this,"m",new vt);M(this,"q",new He);M(this,"v",new A);M(this,"one",new A(1,1,1));M(this,"rolling",new Map);M(this,"crews",new Map);M(this,"cannons",new Map);M(this,"bodies",new Map);M(this,"legs",new WeakMap);M(this,"crosses",[]);M(this,"lamps",[]);M(this,"truckLamps",[]);M(this,"signs",[]);M(this,"art",new Map);M(this,"mines",[]);M(this,"sirens",[]);M(this,"danger",null);M(this,"groundIn",0);M(this,"plain",Dp("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=s,this.body=i,this.fx=r,this.fireAt=a}frame(t,e,n,s,i,r){const a=t.getVisionTeam(),c=h=>t.isFullVisionActive()||t.canShareVision(a,h),l=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,c,l,i),this.drawFireTrucks(t,e,n,c,l,i),this.drawWounded(t,n,c,s,i,r),this.drawAnimals(t,e,s,l),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,s,i,r){Nr.update(t.state,Uh.level>0&&!Rn.light);let a=0;this.sirens.length=0;for(const c of Nr.list){const l=this.roll(`a${c.id}`,c,e);if(!(s(c.team)||i(c.x,c.y)))continue;D0(c)&&this.sirens.push({id:c.id,kind:c.kind,at:new A(q(c.x),this.land.height(q(c.x),q(c.y))+2.4,q(c.y))});const{faction:h}=t.state.players[c.team],u=U0(c);u?this.drawCrew(u,c.id,e,r(c.team),h):this.crews.delete(c.id);const d=this.store.get(kh(`ambulance_${c.kind}`,h));if(!d)continue;const[f,g]=[q(c.x),q(c.y)];if(this.stand(f,this.land.height(f,g),g,-c.angle,ar,l.up),this.crowd.put(d,this.m,ar,{tint:r(c.team),run:l.run}),c.errand||c.mode==="parked"||c.mode==="parking")continue;const v=Math.max(0,Math.sin(n*11+c.id));if(v<.05)continue;const m=this.sprite(this.lamps,a++,"glow");this.v.set(c.kind==="mil"?1.1:.45,c.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*v)}this.hideFrom(this.lamps,a)}roll(t,e,n){let s=this.rolling.get(t);if((!s||Math.hypot(s.x-e.x,s.y-e.y)>60)&&(s={x:e.x,y:e.y,angle:e.angle,up:this.land.slope(q(e.x),q(e.y),new A,2).clone(),run:new A},this.rolling.set(t,s)),n<=0)return s;const i=q((e.x-s.x)*Math.cos(e.angle)+(e.y-s.y)*Math.sin(e.angle))/ar,r=Math.atan2(Math.sin(s.angle-e.angle),Math.cos(s.angle-e.angle));return s.run.x=(s.run.x+i)%9e3,s.run.y=(s.run.y+i)%9e3,s.run.z+=(K(i>.005?r*3.8/i:0,-.5,.5)-s.run.z)*(1-Math.exp(-n*7)),s.up.lerp(this.land.slope(q(e.x),q(e.y),this.v,2),1-Math.exp(-n*7)).normalize(),s.x=e.x,s.y=e.y,s.angle=e.angle,s}drawStations(t,e,n){for(const s of Yn.stations){const i=this.store.get(k0(t.state.players[s.team].faction));if(!i||!Yn.knows(t.getVisionTeam(),s,e(s.team)||n(s.x,s.y)))continue;const[r,a]=[q(s.x),q(s.y)];let c=-1/0;for(let l=0;l<9;l++)c=Math.max(c,this.land.height(r+(l%3-1)*5,a+(Math.floor(l/3)-1)*5));this.stand(r,c+.02-(1-s.shown)*i.height*kc,a,-Math.PI/4,kc),this.crowd.put(i,this.m,kc,{tint:Eb},58,58)}}drawFireTrucks(t,e,n,s,i,r){var c;this.fx.jets.length=0,this.drawStations(t,s,i);let a=0;for(const l of Yn.trucks){const h=this.roll(`f${l.id}`,l,e);if(!(s(l.team)||i(l.x,l.y)))continue;const u=this.store.get("firetruck");if(!u)break;const[d,f]=[q(l.x),q(l.y)],g=this.stand(d,this.land.height(d,f),f,-l.angle,ar,h.up),v=l.mode==="spraying"&&l.target!==null?this.fireAt(l.target):null,m=Nl(this.cannons.get(l.id)??0,v?l.angle-Math.atan2(v.z-f,v.x-d):0,e*1.7);this.cannons.set(l.id,m),this.crowd.put(u,g,ar,{tint:r(l.team),run:h.run,turret:m});const p=(c=u.shapes.find(x=>x.part==="turret"))==null?void 0:c.at;if(v&&p&&Math.abs(Jt(l.angle-Math.atan2(v.z-f,v.x-d)-m))<.1){const x=bb.clone().applyAxisAngle(Fc,m).add(p).applyMatrix4(g),y=new A(Math.sin(n*1.3+l.id)*.9,Math.sin(n*.9)*.4,Math.cos(n*1.1+l.id)*.9);this.fx.jets.push({from:x,to:v.clone().add(y)})}if(!(l.mode!=="out"&&l.mode!=="spraying")){l.mode==="out"&&this.sirens.push({id:-l.id,kind:"fire",at:new A(d,this.land.height(d,f)+2.6,f)});for(const[x,y]of Sb.entries()){const _=Math.max(0,Math.sin(n*11+l.id+x*Math.PI));if(_<.05)continue;const w=this.sprite(this.truckLamps,a++,"glow");w.position.copy(this.v.copy(y).applyMatrix4(g)),w.scale.setScalar(.5+1.6*_)}}}this.hideFrom(this.truckLamps,a)}stand(t,e,n,s,i,r){return this.q.setFromAxisAngle(Fc,s),r&&this.q.premultiply(new He().setFromUnitVectors(Fc,r)),this.m.compose(new A(t,e,n),this.q,this.one.setScalar(i))}drawCrew(t,e,n,s,i){const[r,a]=[q(t.x),q(t.y)],[c,l]=[Math.cos(t.angle)*tf,Math.sin(t.angle)*tf],h=this.store.get(kh("s_medic",i));if(h!=null&&h.rig&&t.medics>.5){const f=this.crews.get(e)??[];this.crews.set(e,f);for(const[g,v]of[-t.back,-t.front].entries()){const[m,p]=[r+c*(g*2-1),a+l*(g*2-1)],x=f[g]??(f[g]={x:m,z:p,heading:v,gait:new Vl(h.rig,g*.5)}),y=Jt(v-x.heading)*(1-Math.exp(-n*7));x.heading+=y;const[_,w]=[m-x.x,p-x.z],S=Math.hypot(_,w)>3?0:Math.hypot(_,w)/Co;[x.x,x.z]=[m,p],x.gait.step({gone:S,speed:n>0?S/n:0,way:S>0?Jt(-x.heading-Math.atan2(w,_))*180/Math.PI:0,tempo:1,turned:y*180/Math.PI,low:!1,kneels:!1,aims:!1,kick:0,lift:t.height},n),this.crowd.walker(h,x.gait,this.stand(m,this.land.height(m,p),p,x.heading,Co),s)}}const u=this.store.get("s_stretcher");if(!u||t.stretcher<.3)return;const d=(this.land.height(r-c,a-l)+this.land.height(r+c,a+l))/2;this.crowd.man(u,t.loaded?"full":"idle",this.stand(r,d-(1-t.height)*Tb,a,-t.angle,Co),s)}drawWounded(t,e,n,s,i,r){let a=0;for(const c of this.bodies.keys())Nr.waiting.some(l=>l.id===c)||this.bodies.delete(c);for(const c of Nr.waiting){if(!n(c.team)||e-c.fellAt<.3)continue;let l=this.bodies.get(c.id);if(!l){const[m,p]=[q(c.x),q(c.y)];this.bodies.set(c.id,l=this.body(m,p)??{x:m,z:p,heading:c.id*2.4})}const{x:h,z:u}=l,d=this.land.height(h,u),{faction:f}=t.state.players[c.team],g=this.store.get(r({defId:c.defId,faction:f}));g&&this.crowd.man(g,"fall1",this.stand(h,d,u,l.heading,Co),i(c.team));const v=this.sprite(this.crosses,a++,"cross",f);v.position.set(h,d+2.3+.1*Math.sin(e*3+c.id),u),v.scale.setScalar(K(v.position.distanceTo(s)*.03,.8,4))}this.hideFrom(this.crosses,a)}drawAnimals(t,e,n,s){const[i,r,a]=[n.x*jt,n.z*jt,620];Fh.wildlife.update(t.state,this.land.props,{minX:i-a,maxX:i+a,minY:r-a,maxY:r+a},Uh.level,s);for(const c of Fh.wildlife.herds)for(const l of c.animals){if(!s(l.x,l.y))continue;const h=this.store.get(l.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(l);u||this.legs.set(l,u={x:l.x,y:l.y,phase:l.phase});const d=l.mode==="run"||l.mode==="walk"&&l.time>=0,f=l.mode==="run"||l.kind!=="camel",g=F0[l.kind],v=q(Math.hypot(l.x-u.x,l.y-u.y))/((f?g.trotCycle:g.walkCycle)*ef);u.phase=(u.phase+Math.min(v,Ab*e))%1,u.x=l.x,u.y=l.y;const m=d?f?N0+Math.floor(u.phase*5)*2:Math.floor(u.phase*z0):Cb(O0(l)),[p,x]=[q(l.x),q(l.y)],y=ef*Math.min(1,.4+l.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(p,this.land.height(p,x),x,-l.angle,y),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:s,tileSize:i}=e.map,r=t.getVisionTeam(),a=B0(e,r),c=t.isFullVisionActive(),l=e.mines.filter(d=>c||((a==null?void 0:a[d.ty*n+d.tx])??0)>Nh).slice(0,nf);l.length&&!this.mines.length&&this.buildMines();for(const[d,f]of l.entries()){const[g,v]=[q((f.tx+.5)*i),q((f.ty+.5)*i)];this.stand(g,this.land.height(g,v),v,.6,1,this.land.slope(g,v,this.v,1));const m=f.team===r||t.areAllies(r,f.team)||c&&e.isObserver,p=e.players[f.team];for(const x of this.mines)x.setMatrixAt(d,this.m);this.mines[2].setColorAt(d,new Dt(m?p.color??H0[p.faction].color:"#dc2626"))}for(const d of this.mines)d.count=l.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0,u=0;if(a){const d=f=>a[f]===Nh;for(let f=0;f<n*s&&h<sf;f++){if(!d(f))continue;const[g,v]=[f%n,Math.floor(f/n)],[m,p]=[q((g+.5)*i),q((v+.5)*i)];if(this.danger??(this.danger=this.buildDanger(q(i))),this.stand(m,this.land.height(m,p)+.12,p,0,1,this.land.slope(m,p,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%zr!==zr/2||v%zr!==zr/2)continue;const x=this.sprite(this.signs,u++,"sign");x.position.set(q(g*i),this.land.height(q(g*i),q(v*i))+1.7,q(v*i)),x.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const s=new De(e,new Pe({color:n,side:Oe}),nf);s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,this.scene.add(s),this.mines.push(s)};t(new Hi(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new Be(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new en(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new an(G0(0));e.colorSpace=Te;const n=new De(new en(t,t).rotateX(-Math.PI/2),new Ue({map:e,transparent:!0,depthWrite:!1,opacity:.8}),sf);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,s="pakistan"){const i=`${n}_${s}`;let r=this.art.get(i);if(!r){const c=new an(n==="sign"?V0():n==="glow"?zh.glow():zh.cross(s));c.colorSpace=Te,r=new Jf({map:c,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(r.blending=Es),this.art.set(i,r)}let a=t[e];return a||(a=t[e]=new kg(r),this.scene.add(a)),a.material=r,a.visible=!0,a}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,s;for(const i of this.art.values())(e=i.map)==null||e.dispose(),i.dispose();const t=this.danger;(s=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||s.dispose()}}const Fc=new A(0,1,0);function Cb(o){return o<=X0+1?22:o<27?25:28}const Pn=1.1,An=1.04,Po=8,rf=2.28,Pb=.24*6,Nc=[[-1.08,-.58],[1.08,.5]],zc=[[0,0]],Oc=14,of=.22,af=4,Bc=16,Hc=48,Gc=18,Io=4,Lo=new A(0,1,0),_r=new A(.1,.3,1.02);function Ib(){const o=new fi,t=new Pe({color:"#23241f"}),e=new Pe({color:"#4a4d33"}),n=(s,i,r,a,c=0)=>{const l=new ee(s.translate(_r.x+r,_r.y+a,_r.z+c),i);l.castShadow=!0,o.add(l)};return n(new Be(.42,.13,.09),t,-.12,0),n(new Hi(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new Be(.16,.05,.05),t,-.4,-.02),n(new Be(.2,.16,.12),e,-.1,-.03,.11),n(new Be(.05,.3,.05),t,-.1,-.2),n(new Be(.06,.05,.4),t,-.1,-.33,-.18),o.matrixAutoUpdate=!1,o.visible=!1,o}const cf=new Set(["scout","pla_shock","mukti_saboteur"]),lf=o=>o.driven?o.driven.low:(o.stillFor??0)>=1,Do=3.2,Ii=(o,t)=>o.shapes.some(e=>e.part===t),hf={generals_tank_pk:new A(.86,1.44,0),generals_tank_in:new A(.9,1.72,0),generals_tank_cn:new A(1,1.38,0),generals_tank_af:new A(1.5,1.62,0),generals_tank_bd:new A(.75,1.7,0)},Lb=.8,Db={1:"barrel",0:"barrel3",[-1]:"barrel2"},Ub={1:"kick",0:"kick3",[-1]:"kick2"},kb=["generals_tank_af","cobra_atgm_jeep","bofors_flak_truck","technical","zpu_truck","type63_mlrs"],uf=o=>kb.includes(o.defId),Fb={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]},a_kj1:{size:4.5,at:[[10.1,.05,4.9],[9.4,.42,10.3]]},a_y5:{size:3.6,at:[[4.8,-.07,0]]},a_il38:{size:4.5,at:[[13.8,-.25,4.9],[12.8,.02,10.2]]},a_il14:{size:3.9,at:[[7.12,-.55,4]]},a_sunderland:{size:3.9,at:[[7.94,2,3.9],[7.24,2.25,8.2]]},a_otter:{size:3.3,at:[[5.1,-.13,0]]},a_dakota:{size:3.5,at:[[6.62,-.55,2.85]]}},df=48,Vc=48,Uo=o=>o.tier===3&&!!o.defId&&j0(o.defId),Nb=2.75;function zb(){const o=document.createElement("canvas");o.width=o.height=128;const t=o.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[s,i]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${i})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-s,n*Math.PI/2+s),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new an(o);return e.colorSpace=Te,e}class Ob{constructor(t,e,n,s,i,r,a){M(this,"seen",new Map);M(this,"houses",new Map);M(this,"hearths",new WeakMap);M(this,"flights",new Map);M(this,"rattle",0);M(this,"hulks",new Map);M(this,"fallen",[]);M(this,"visitors",[]);M(this,"rubble",[]);M(this,"frameNo",0);M(this,"behind",0);M(this,"tempo",.65);M(this,"tints",new Map);M(this,"crates",[]);M(this,"chutes");M(this,"loads");M(this,"loadCount",0);M(this,"trenches");M(this,"jeepGun",Ib());M(this,"rotors");M(this,"propellers");M(this,"heights",new Map);M(this,"falling",new Map);M(this,"planeNear",null);M(this,"bystanders");M(this,"m",new vt);M(this,"held",new vt);M(this,"m2",new vt);M(this,"q",new He);M(this,"q2",new He);M(this,"stand",new Zt);M(this,"v",new A);M(this,"w",new A);M(this,"one",new A(1,1,1));M(this,"riding",null);M(this,"hideRidden",!1);M(this,"ownMuzzle",null);M(this,"gunYaw",0);M(this,"ownAim",null);M(this,"onShot",null);M(this,"onImpact",null);M(this,"eye",new A);this.scene=e,this.land=n,this.store=s,this.crowd=i,this.fx=r,this.ears=a,this.chutes=new De(new Lr(3.2,14,6,0,Math.PI*2,0,1.25),new Pe({color:"#c9c7a8",side:2}),40),this.loads=new De($o().setAttribute("lode",new pn(new Float32Array(Vc*2),2)),$l(!1),Vc),this.trenches=new Bw(e,n,t),this.propellers=new De(new en(1,1).rotateY(Math.PI/2),new Ue({map:zb(),transparent:!0,depthWrite:!1,side:2}),df);for(const c of[this.chutes,this.propellers,this.loads])c.count=0,c.frustumCulled=!1,c.receiveShadow=!0,e.add(c);e.add(this.jeepGun),this.rotors=new q2(e),this.bystanders=new Rb(e,n,s,i,(c,l)=>this.takeFallen(c,l),r,c=>this.fireAt(c))}tint(t,e){var i;const n=((i=t.state.players[e])==null?void 0:i.color)??"#8a8a7a";let s=this.tints.get(n);return s||this.tints.set(n,s=Dp(n)),s}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!$0(e,n)}frame(t,e,n=0){this.frameNo++,Yn.van=we,Yn.update(t.state),this.behind=1-K(n*60,0,1),this.takeEvents(t),this.trenches.update(t),this.planeNear=null,this.rotors.begin(),this.loadCount=0;for(const s of t.state.units)this.shows(t,s)&&this.drawUnit(t,s,e);this.rotors.end(),this.loads.count=this.loadCount,this.loadCount&&(this.loads.instanceMatrix.needsUpdate=this.loads.geometry.attributes.lode.needsUpdate=!0),this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,s=>this.tint(t,s),fr);for(const s of t.state.smokeClouds??[]){if(Math.random()>e*9||!t.isPointInSight(s.x,s.y))continue;const[i,r]=[q(s.x)+k(-.7,.7)*q(s.radius),q(s.y)+k(-.7,.7)*q(s.radius)];this.fx.puff("puffw",this.v.set(i,this.land.height(i,r)+1.4,r),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear(),this.falling.clear()}drawUnit(t,e,n){var l;const s=fr(e);let[i,r]=[q(e.x),q(e.y)],a=this.seen.get(e.id);(!a||Math.hypot(a.last.x-i,a.last.z-r)>12)&&(a={id:e.id,unit:e,x:i,y:this.land.height(i,r),z:r,heading:-e.angle,up:this.land.slope(i,r,new A),speed:0,run:new A(k(0,5),k(0,5),0),turret:Jt(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,wet:!1,wake:0,noise:0,at:{x:i,z:r},out:{x:0,z:0,speed:0},model:s,man:s.startsWith("s_"),matrix:new vt,frame:0,alt:0,dug:0,tick:t.state.tickCount,last:{x:i,z:r,up:q(((l=e.air)==null?void 0:l.height)??0),face:-e.angle},step:{x:0,z:0,up:0,face:0}},this.seen.set(e.id,a)),a.unit=e,a.frame=this.frameNo,this.between(t,e,a,i,r),i-=a.step.x*this.behind,r-=a.step.z*this.behind;const c=this.store.get(s);a.man?this.drawMen(t,e,a,c,i,r,n):e.air?this.drawHelicopter(t,e,a,c,i,r,n):this.drawVehicle(t,e,a,c,i,r,n)}between(t,e,n,s,i){var u;const r=t.state.tickCount-n.tick;if(r===0)return;const{last:a,step:c}=n,[l,h]=[q(((u=e.air)==null?void 0:u.height)??0),-e.angle];c.x=(s-a.x)/r,c.z=(i-a.z)/r,c.up=(l-a.up)/r,c.face=Jt(h-a.face)/r,Object.assign(a,{x:s,z:i,up:l,face:h}),n.tick=t.state.tickCount}drawMen(t,e,n,s,i,r,a){var C;const c=e.id===this.riding,l=!c&&!!(s!=null&&s.rig),h=!c&&!l?1:a>0?1-Math.exp(-a*(c?45:7-3.5*(((C=n.gaits)==null?void 0:C[0].low)??0))):0,u=Math.hypot(i-n.x,r-n.z)*h;c?a>0&&(n.speed+=(u/a-n.speed)*(1-Math.exp(-a*12))):n.speed=u;const[d,f]=[n.x,n.z];i=n.x+=(i-n.x)*h,r=n.z+=(r-n.z)*h,(n.wake-=u)<0&&(n.wake=.95,n.wet=this.land.wet(i,r)>.02,n.swims?this.fx.water.swim(i,r,n.heading):n.wet&&this.fx.water.step(i+k(-.3,.3),r+k(-.3,.3)));const g=n.heading,v=-e.angle-n.step.face*this.behind;n.heading=l?n.heading+Jt(v-n.heading)*(a>0?1-Math.exp(-a*10):0):v;const m=Math.hypot(e.vx,e.vy)>4,p=this.trenches.place(i,r,n.heading,m,0,this.stand),x=a>0?1-Math.exp(-a*5):0;n.alt+=(((p==null?void 0:p.z)??0)-n.alt)*x;const y=s!=null&&s.rig?this.land.wet(i,r)/An:0;if(n.swims=!!Gt[e.defId].amphibious&&y>Zn-(n.swims?.3:.02),n.y=(y>.4&&Gt[e.defId].amphibious?Ce-Math.min(y,Zn)*An:this.land.height(i,r))-n.alt,n.swims&&!m&&a>0&&Math.random()<a*1.4&&this.fx.water.swim(i,r,n.heading),!s||c&&this.hideRidden)return;if(s.rig)return this.drawJointed(t,e,n,s,i,r,m,!!p,{x:i-d,z:r-f,turned:Jt(n.heading-g)},a);const _=e.defId==="rifleman",w=this.tint(t,e.team),S=this.land.closed(i,r)?0:1;for(const[P,[b,E]]of(_?Nc:zc).entries()){let I=this.pose(e,m,P,_,s),[U,O]=[i+b*S,r+E*S];const H=p&&this.trenches.place(i,r,n.heading,m,_?P*2-1:0,this.stand);H?(n.dug=Math.min(1,n.dug+a*1.8),[U,O]=[U+(H.x-U)*n.dug,O+(H.y-O)*n.dug],m||(I=/fire$/.test(I)&&Ii(s,"fire")?"fire":Ii(s,"aim")?"aim":"idle")):n.dug=0;const X=n.heading-(I==="idle"?P*.7:0);this.m.makeRotationY(X).scale(this.w.setScalar(An)).setPosition(U,this.land.height(U,O)-n.alt-(m?0:.02),O),this.crowd.man(s,I,this.m,w)}}drawJointed(t,e,n,s,i,r,a,c,l,h){var _;const u=e.defId==="rifleman",d=u?Nc:zc,f=this.land.closed(i,r)?0:1,g=!c&&n.y<this.land.height(i,r)-n.alt-.05,v=!!Gt[e.defId].specialist||cf.has(e.defId),m=!c&&!g&&v&&lf(e)&&(!a||!!e.driven),p=!e.driven&&cf.has(e.defId),x=1-K(e.cooldown/(((_=Gt[e.defId])==null?void 0:_.reloadTime)||1),0,1),y=Math.hypot(l.x,l.z);n.dug=c?Math.min(1,n.dug+h*1.8):0,n.gaits??(n.gaits=d.map((w,S)=>new Vl(s.rig,u?S*.5+k(-.12,.12):void 0)));for(const[w,[S,C]]of d.entries()){const P=c&&this.trenches.place(i,r,n.heading,a,u?w*2-1:0,this.stand);let[b,E]=[i+S*f,r+C*f];P&&([b,E]=[b+(P.x-b)*n.dug,E+(P.y-E)*n.dug]);const I=n.gaits[w],U=u&&w===0?(x+.5)%1:x,O=e.cooldown>0,H=this.crowd.sight(this.v.set(b,n.y+1,E)),X=H===2||H===1&&(this.frameNo+e.id+w)%2===0;I.step({gone:y/An,speed:h>0?y/h/An:0,way:y>0?Jt(-n.heading-Math.atan2(l.z,l.x))*180/Math.PI:0,tempo:this.tempo,turned:l.turned*180/Math.PI,low:m&&!p,kneels:m&&p||!a&&!g&&(s.rig.hold==="tools"?!!e.mineJob:s.rig.hold==="mortar"&&(O||!!e.driven))||u&&w===1&&O&&!a&&!P&&!g,swims:n.swims,load:x,aims:a?O&&x<.2:e.driven||P?!0:O,kick:u?O?K(1-U*8,0,1):0:K(e.recoil,0,1)},h,X);const G=I.low,et=G>0?this.v.copy(Lo).lerp(this.land.slope(b,E,this.w,1),G).normalize():Lo;this.place(this.m,b,(g?n.y:this.land.height(b,E)-n.alt)-.02,E,n.heading,et,An);const $=this.tint(t,e.team);this.crowd.walker(s,I,this.m,$);const{stood:ct,bomb:ft}=I;ft&&this.crowd.man(s,"bomb",this.held.multiplyMatrices(this.m,ft),$),ct>0&&this.crowd.man(s,"stand",this.m.scale(this.w.setScalar(ct)),$)}}pose(t,e,n,s,i){var u;if(e&&t.recoil<.25){const d=t.walkPhase/(Pb*rf*An)+n*.5;return`run${Math.floor((d-Math.floor(d))*Po)%Po}`}const r=((u=Gt[t.defId])==null?void 0:u.reloadTime)||1,a=K(t.cooldown/r,0,1);if(t.cooldown<=0)return t.driven&&Ii(i,"aim")?"aim":"idle";const h=1-(s&&n===0?a>.5?a-.5:a+.5:a)<.25;return s&&n===1&&Ii(i,"kneel")?h&&Ii(i,"kneelfire")?"kneelfire":"kneel":h&&Ii(i,"fire")?"fire":Ii(i,"aim")?"aim":"idle"}drawHelicopter(t,e,n,s,i,r,a){var w;const c=e.air,l=q(c.height)-n.step.up*this.behind,h=c.height>0||c.stage!=="pad",u=n.fly??(n.fly={up:l,ground:this.land.height(i,r),spin:h?1:0,turned:e.id,vx:0,vz:0,lean:new A,side:1}),d=a>0?1-Math.exp(-a*(e.id===this.riding?45:14)):0,f=n.heading;n.x+=(i-n.x)*d,n.z+=(r-n.z)*d,n.heading+=Jt(-e.angle-n.step.face*this.behind-n.heading)*d,u.up+=(l-u.up)*d;const g=this.land.height(n.x,n.z);u.ground+=(g-u.ground)*(u.up<1.5?1:1-Math.exp(-a*.9));const v=u.up<4?t.state.buildings.find(S=>Rf(S)&&Math.hypot(S.x-e.x,S.y-e.y)<30):void 0,m=v?Math.max(g,((w=this.houses.get(v.id))==null?void 0:w.at.elements[13])??g)+.19:g;if(n.y=Math.max(u.ground+u.up,m+Math.min(u.up,3.5)),a>0){const[S,C]=[q(e.vx),q(e.vy)],[P,b]=[(S-u.vx)/a,(C-u.vz)/a],E=1-Math.exp(-a*3);[u.vx,u.vz]=[u.vx+(S-u.vx)*E,u.vz+(C-u.vz)*E];const I=K(Jt(n.heading-f)/a,-2,2)*Math.min(27,Math.hypot(S,C))*.017,U=Math.min(1,u.up/3),O=t.state.elapsedTime;if(this.v.set(K(u.vx*.007+P*.004,-.3,.3)-Math.sin(n.heading)*I+Math.sin(O*1.1+e.id)*.012,0,K(u.vz*.007+b*.004,-.3,.3)-Math.cos(n.heading)*I+Math.sin(O*.9)*.012).multiplyScalar(U),u.lean.lerp(this.v,E),u.up<.3&&!v?n.up.lerp(this.land.slope(n.x,n.z,this.w,2),E).normalize():n.up.set(u.lean.x,1,u.lean.z).normalize(),n.speed+=(S*Math.cos(n.heading)-C*Math.sin(n.heading)-n.speed)*E,u.spin=K(u.spin+(h?1:-1)*a*.35,0,1),u.turned+=a*(u.spin>.45?9:u.spin*26),u.up<5&&u.up>.2&&Math.random()<a*14){const H=k(0,6.28);this.fx.puff("puffw",this.v.set(n.x+Math.cos(H)*4.5,g+.4,n.z+Math.sin(H)*4.5),2.4,3.4,1.6,.5,.3*(1-u.up/5))}}this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,Pn);const p=e.id===this.riding;p&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),this.rotors.add(xr(e.defId),n.matrix,u.spin,u.turned);const x=p||e.targetEntityId==null?null:t.state.units.find(S=>S.id===e.targetEntityId)??t.state.buildings.find(S=>S.id===e.targetEntityId),y=Jt((p?this.gunYaw:x?-Math.atan2(x.y-e.y,x.x-e.x):n.heading)-n.heading);if(n.turret=Nl(n.turret,Math.abs(y)<Pc+.4?K(y,-Pc,Pc):0,4*a),!p&&h&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(n.x,n.y,n.z))*1.6)),!s||p&&this.hideRidden)return;const _=1-e.hp/e.maxHp;this.crowd.put(s,n.matrix,Pn,{tint:this.tint(t,e.team),turret:n.turret,burnt:Math.max(0,_-.4)*.5}),_>.5&&Math.random()<a*(_>.75?9:4)&&this.fx.puff("puffk",this.v.set(n.x-Math.cos(n.heading)*2,n.y+2.8,n.z+Math.sin(n.heading)*2),1.3,4,3,1,.45*_)}drawVehicle(t,e,n,s,i,r,a){var f;const c=a>0?1-Math.exp(-a*(e.id===this.riding?45:16)):0,l={x:n.x,z:n.z,heading:n.heading},h=e.driven,u=!!((f=Gt[e.defId])!=null&&f.amphibious);if(rb(n.out,this.land,i,r,i-n.at.x,r-n.at.z,n.heading,h&&!u?h.gas:0,n.speed,a),n.at.x=i,n.at.z=r,n.x+=(i+n.out.x-n.x)*c,n.z+=(r+n.out.z-n.z)*c,n.heading+=Jt(-e.angle-n.step.face*this.behind-n.heading)*c,n.y=this.land.under(n.x,n.z)-(u?K(this.land.wet(n.x,n.z)-.45,0,.45):0),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,a>0?1-Math.exp(-a*7):0).normalize(),a>0){const g=(n.x-l.x)*Math.cos(n.heading)-(n.z-l.z)*Math.sin(n.heading),v=Jt(n.heading-l.heading);n.speed+=(g/a-n.speed)*(1-Math.exp(-a*9));const m=uf(e),p=m?0:v*1.4;n.run.x=(n.run.x+(g-p)/Pn)%9e3,n.run.y=(n.run.y+(g+p)/Pn)%9e3;const x=m&&Math.abs(n.speed)>.5?K(v/a*2.6/n.speed,-.55,.55):0;n.run.z+=(x-n.run.z)*(1-Math.exp(-a*8));let y=Jt(-e.turretAngle+e.angle);if(h&&(n.out.x||n.out.z)){const[S,C]=[q(h.x),q(h.y)];Math.hypot(S-i,C-r)>8&&(y=Jt(y+Math.atan2(C-r,S-i)-Math.atan2(C-r-n.out.z,S-i-n.out.x)))}n.turret=Nl(n.turret,y,Math.max(1.2,Math.abs(Jt(y-n.turret))*10)*a);const _=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(_-n.barrel)*(1-Math.exp(-a*6)),n.kick=Math.max(0,e.recoil||0),this.land.press(n.x,n.z);const w=this.fx.water.wade(n,a);w>0&&this.ears.splash(this.v.set(n.x,n.y,n.z),w),Math.abs(n.speed)>1.5&&!n.wet&&(n.dust-=a)<0&&(n.dust=.26,this.v.set(n.x-Math.cos(n.heading)*3.2,n.y+.6,n.z+Math.sin(n.heading)*3.2),t.state.weather==="monsoon"?this.fx.water.puddle(this.v,n.speed,n.heading):this.fx.puff("puffw",this.v,2.3,2.6,1.8,.5,.34))}if(this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,Pn),e.defId==="harvester"&&this.showLoad(t,e,n,a),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!s||e.id===this.riding&&this.hideRidden)return;const d=1-e.hp/e.maxHp;if(this.crowd.put(s,n.matrix,Pn,{tint:this.tint(t,e.team),burnt:Math.max(0,d-.4)*.5,turret:n.turret,barrel:n.barrel,kick:0,[Ub[e.gun??1]]:n.kick*.36,run:n.run}),d>.5&&d<=.65&&Math.random()<a*2&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*d),d>.65){const g=-.9*Pn,v=Yn.fires.get(e.id),m=(v&&(v.wet||v.out)?v.heat:1)*(e.id===this.riding?.35:1),p=d>.78?.5+(d-.78)*2.5:0;m>.1&&this.fx.tend(`u${e.id}`,this.v.set(n.x+Math.cos(n.heading)*g,n.y+1.7,n.z-Math.sin(n.heading)*g),p*m,(4+(d-.65)*12)*m)}}showLoad(t,e,n,s){var u;const{map:i}=t.state,r=Math.floor(e.y/i.tileSize)*i.width+Math.floor(e.x/i.tileSize),a=K(e.oreCarried/(((u=Gt[e.defId])==null?void 0:u.harvestCapacity)??700),0,1);if(a>0&&this.loadCount<Vc){const d=this.loads.geometry.attributes.lode;this.loads.setMatrixAt(this.loadCount,this.m.makeScale(4.5,1.1+2.1*a,2.45).setPosition(-1.35,1.72+.4*a,0).premultiply(n.matrix)),d.setXY(this.loadCount++,.9,e.id%13)}if(e.order!=="harvest"||e.path.length>0||i.tiles[r]!=="ore"||i.oreAmount[r]<=0)return;const c=this.v.set(n.x,n.y,n.z).distanceTo(this.eye);if(c>170)return;const l=(d,f,g,v)=>v.set(d,f,g).applyMatrix4(n.matrix),h=c<70?1:.4;if(Math.random()<s*15*h){const d=k(-1.1,1.1),f=l(k(3.5,4),.5,d,this.v);this.fx.toss(f,l(k(-2.8,0),2.5,d*.6,this.w),k(1.15,1.35),Math.random()<.6)}Math.random()<s*5*h&&this.fx.toss(l(k(-3,0),2.7,1.2*(Math.random()<.5?1:-1),this.v),l(k(-3,0),.2,k(2,2.9)*Math.sign(Math.random()-.5),this.w),.75,Math.random()<.5),Math.random()<s*9*h&&this.fx.puff("puffe",l(k(2.6,4.6),.8,k(-1.7,1.7),this.v),k(2,3),k(2,3.2),1.9,.8,.6),Math.random()<s*3*h&&this.fx.puff("puffe",l(k(-2.6,-.5),2.9,k(-.8,.8),this.v),1.6,2.2,1.8,.7,.5)}throwAbout(t,e){const n=this.rattle,s=new Ve(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new vt().makeRotationFromEuler(s).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,s,i,r,a){return this.q.setFromUnitVectors(Lo,r),this.q2.setFromAxisAngle(Lo,i),t.compose(this.w.set(e,n,s),this.q.multiply(this.q2),this.one.setScalar(a))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(s=>s.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n,s=!1){if(t.fly){const u=s?this.turretOf(t):null;return u?e.copy(xr(t.unit.defId).guns).applyMatrix4(u):(e.copy(xr(t.unit.defId).pod),e.z*=t.fly.side,e.applyMatrix4(t.matrix)),n==null||n.set(t.matrix.elements[0],t.matrix.elements[1],t.matrix.elements[2]).normalize(),e}const i=this.store.get(t.model);if(t.id===this.riding&&this.ownMuzzle&&t.man)return n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e.copy(this.ownMuzzle);if(t.man||!i)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+(lf(t.unit)&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const r=i.shapes.find(u=>u.part==="turret"),a=i.shapes.find(u=>u.part===Db[t.unit.gun??1])??i.shapes.find(u=>u.part==="barrel"),c=a??r;if(!r||!c)return e.set(t.x,t.y+1.6,t.z);const l=Bb(c);this.m.makeRotationY(t.turret).setPosition(r.at).premultiply(t.matrix);const h=a?this.m.multiply(new vt().makeRotationZ(t.barrel).setPosition(a.at)):this.m;return e.copy(l).applyMatrix4(h),n==null||n.set(l.x-1,l.y,l.z).applyMatrix4(h).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,s;Oh.update(t.state);for(const i of[...Oh.list,...t.state.wrecks]){const r=this.hulks.get(i.id);if(r){r.last=this.frameNo,r.life=Math.max(af,i.life);continue}const a=i.maxLife-i.life<1;let c=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-i.x,g.unit.y-i.y)<2&&(c=g);const l=!!((e=i.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),i.kept.team);if(!c&&!l&&!t.isPointInSight(i.x,i.y))continue;const[h,u]=[q(i.x)+((c==null?void 0:c.out.x)??0),q(i.y)+((c==null?void 0:c.out.z)??0)],d={seen:{x:h,z:u,heading:(c==null?void 0:c.heading)??-i.angle,model:(c==null?void 0:c.model)??this.guess(i),tint:c||i.kept?this.tint(t,(c==null?void 0:c.unit.team)??i.kept.team):new Zt(.3,.3,.25,0),turret:(c==null?void 0:c.turret)??.4},loose:null,last:this.frameNo,life:Math.max(af,i.life),general:!!((n=i.kept)!=null&&n.general),known:l,kept:!!i.kept,burnt:a?0:Hc};if(this.hulks.set(i.id,d),c&&this.seen.delete(c.id),!a)continue;const f=new A(h,this.land.height(h,u),u);if(c!=null&&c.fly&&c.fly.up>1.5){d.fall={y:c.y-f.y,v:0,turn:0},f.y=c.y,this.fx.film("blast",f,15),this.fx.light(f,900),this.fx.scatter(f,24,9,!0),this.ears.explosion(f,1.9);continue}this.fx.destroy(f,(g,v)=>this.ears.explosion(g,v)),(s=this.store.get(d.seen.model))!=null&&s.shapes.some(g=>g.part==="barrel")&&(d.loose={y:0,v:k(12,16),turn:0,spin:k(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&ys[t.kept.defId])return ys[t.kept.defId];const e=Object.values(Gt).find(n=>n.visualType===t.visualType&&ys[n.id]);return ys[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,s,i,r;for(const[a,c]of this.hulks){if(c.last!==this.frameNo){this.hulks.delete(a);continue}const{x:l,z:h,heading:u,model:d,tint:f,turret:g}=c.seen;if(!c.known&&!t.isPointInSight(l*jt,h*jt))continue;c.known=!0;let v=this.land.height(l,h);const m=c.fall;if(m){m.v-=9.8*e,m.y=Math.max(0,m.y+m.v*e),m.turn+=e*3.4;const _=new A(l,v+m.y,h);m.y>0?(Math.random()<e*40&&this.fx.puff("puffk",_,2,3.5,2.4,.8,.6),Math.random()<e*30&&this.fx.film("fire",_,2.6)):(c.seen.heading+=m.turn,c.fall=void 0,this.fx.destroy(_,(w,S)=>this.ears.explosion(w,S))),v+=m.y}let p=null;const x=c.loose;if(x){if(!x.rests){x.v-=9.8*e,x.y+=x.v*e,x.turn+=x.spin*e,x.out+=e;const S=((s=(n=this.store.get(d))==null?void 0:n.shapes.find(P=>P.part==="turret"))==null?void 0:s.at.y)??1.4,C=x.out>1.35?.45-S:-.25;x.y<C?(x.rests=!0,x.y=C,this.fx.shake(this.v.set(l,v,h),1.1)):(x.trail-=e)<0&&x.out<2.4&&(x.trail=.05,this.fx.film("fire",this.v.set(l,v+1.6+x.y,h),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const _=x.rests?new Ve(.35,1,.22):new Ve(x.turn,0,x.turn*.5);p=new vt().makeTranslation(x.side*x.out*.9,x.y,x.out*1.5);const w=(i=this.store.get(d))==null?void 0:i.shapes.find(S=>S.part==="turret");if(w){const S=w.at;p.multiply(new vt().makeTranslation(S.x,S.y,S.z)).multiply(new vt().makeRotationFromEuler(_)).multiply(new vt().makeTranslation(-S.x,-S.y,-S.z))}}const y=this.store.get(d);y&&this.crowd.put(y,this.place(this.m.clone(),l,v,h,u+(((r=c.fall)==null?void 0:r.turn)??0),c.fall?this.v.set(.25,1,.1).normalize():this.land.slope(l,h,this.v,2),Pn),Pn,{tint:f,burnt:1,turret:g,barrel:-.06,loose:p}),!c.fall&&(c.burnt+=e,c.burnt<Hc?this.fx.tend(`w${a}`,this.v.set(l,v+1.6,h),1.8*(1-.75*at(c.burnt,Gc*.5,Gc*1.6)),19-9*at(c.burnt,Gc,Hc)):c.life>5&&this.fx.tend(`w${a}`,this.v.set(l,v+1.4,h),0,c.kept&&c.life<11?4:7))}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo)continue;if(this.seen.delete(n.id),n.fly&&n.unit.hp<=0){const h=new A(n.x,n.y,n.z);this.fx.destroy(h,(u,d)=>this.ears.explosion(u,d))}if(!n.man||n.unit.hp>0)continue;const s=q0(n.unit,t.state);if(s){const h={x:q(s.x),z:q(s.y)},u=Math.max(.5,Math.hypot(h.x-n.x,h.z-n.z)-q(s.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(h.z-n.z),h.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:h,far:u});continue}const i=n.unit.defId==="rifleman"?Nc:zc,r=n.unit.fellUnder,a=r==="heavy"?e-of:e,c=k(0,6.28),l=r==="light"?{x:Math.cos(c)*1.5,z:Math.sin(c)*1.5}:void 0;for(const[h,u]of i)this.fallen.push({x:n.x+h,z:n.z+u,heading:n.heading+k(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:a,thrown:l});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(s=>Math.hypot(s.x-t,s.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){var n,s;const e=t.state.elapsedTime;this.visitors=this.visitors.filter(i=>e>=i.since&&(e-i.since)*Do<i.far);for(const i of this.visitors){const r=this.store.get(i.model),a=(e-i.since)*Do,[c,l]=[i.x+Math.cos(i.heading)*a,i.z-Math.sin(i.heading)*a];this.m.makeRotationY(i.heading).scale(this.w.setScalar(An)).setPosition(c,this.land.height(c,l),l),r&&(r.rig?(i.gait??(i.gait=new Vl(r.rig)),i.gait.step({gone:(a-(i.gone??0))/An,speed:Do/An,way:0,tempo:this.tempo,turned:0,low:!1,kneels:!1,aims:!1,kick:0},(a-(i.gone??0))/Do),i.gone=a,this.crowd.walker(r,i.gait,this.m,i.tint)):this.crowd.man(r,`run${Math.floor(a/(rf*An)*Po)%Po}`,this.m,i.tint))}this.fallen=this.fallen.filter(i=>e-i.since<Oc&&e>=i.since);for(const i of this.fallen){const r=this.store.get(i.model);if(!r)continue;const a=e-i.since,c=i.thrown?Math.min(1,a/.5):0,[l,h]=[i.x+c*(((n=i.thrown)==null?void 0:n.x)??0),i.z+c*(((s=i.thrown)==null?void 0:s.z)??0)],u=this.land.height(l,h)-at(a,Oc-3,Oc)*.6-this.trenches.depth(l,h)+c*(1-c)*2.6;this.m.makeRotationY(i.heading).setPosition(l,u,h),this.crowd.man(r,a<of?"fall0":"fall1",this.m,i.tint)}}drawBuildings(t,e){for(const s of t.state.buildings)this.showsBuilding(t,s)&&this.drawBuilding(t,s,e);for(const s of t.getRememberedBuildings()){this.land.level(s.tileX,s.tileY,s.tileW,s.tileH);const i=this.store.get(Bh(s));if(!i)continue;const r=this.buildingScale(s);this.crowd.put(i,this.standBuilding(this.m,s,r),r,{tint:this.tint(t,s.team),turret:-s.turretAngle},58,58)}for(const[s,i]of this.houses){if(i.frame===this.frameNo||(this.houses.delete(s),i.b.hp>0))continue;const r=new A().setFromMatrixPosition(i.at);this.rubble.push({model:i.model,at:i.at.clone(),scale:i.scale,tint:i.tint,p:r,wide:5*i.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(r,(a,c)=>this.ears.explosion(a,c));for(let a=0;a<4;a++){const[c,l]=[r.x+k(-.75,.75)*4*i.scale,r.z+k(-.75,.75)*4*i.scale];this.fx.burn(new A(c,this.land.height(c,l),l),k(.9,1.6)*i.scale**.5,k(18,42),a<2?k(13,19):6)}}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(s=>n-s.since<Bc&&n>=s.since);for(const s of this.rubble){const i=n-s.since,r=this.store.get(s.model),a=at(i,0,4.5)*.72+at(i,Bc-4,Bc)*.4;if(r&&(this.m.copy(s.at).multiply(new vt().makeRotationZ(at(i,0,4)*.05)),this.m.elements[13]-=a*r.height*s.scale,this.crowd.put(r,this.m,s.scale,{tint:s.tint,burnt:.9},58,58)),i<3.6&&(s.next-=e)<0){s.next=.42;const c=this.v.set(s.p.x+k(-.8,.8)*s.wide,s.p.y+k(1,4),s.p.z+k(-.8,.8)*s.wide).clone();this.fx.film("blast",c,k(9,17)),this.fx.light(c,800),this.fx.scatter(c,12,9,!0),this.ears.explosion(c,1.8),this.fx.shake(c,1),Math.random()<.4&&this.fx.burn(c.setY(s.p.y+.6),k(1,1.8),k(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:Uo(t)?2/3:1)}standBuilding(t,e,n,s=0){const[i,r]=[q(e.x),q(e.y)],a=(Uo(e)?6:4)*n;let c=-1/0;for(let h=0;h<9;h++)c=Math.max(c,this.land.height(i+(h%3-1)*a,r+(Math.floor(h/3)-1)*a));const l=Uo(e)?Nb*n:0;return t.makeScale(n,n,n).setPosition(i+l,c+.02-s,r+l)}hearthsOf(t){let e=this.hearths.get(t);if(e)return e;e=[],this.hearths.set(t,e);const s=(t.shapes.find(h=>h.detail===0&&h.part==="hull")??t.shapes[0]).geometry.attributes.position,i=[];for(let h=0,u=Math.max(1,Math.floor(s.count/900));h<s.count;h+=u){const d=new A().fromBufferAttribute(s,h);d.y>.9&&i.push(d)}if(!i.length)return e;const r=i.map(h=>h.y).sort((h,u)=>h-u),a=r[Math.floor(r.length*.65)],c=i.filter(h=>h.y<=a&&h.y>a*.3);let l=c.reduce((h,u)=>u.y>h.y?u:h,c[0]);for(;l&&e.length<Io;){e.push(l);const h=u=>Math.min(...e.map(d=>d.distanceToSquared(u)));l=c.reduce((u,d)=>h(d)>h(u)?d:u,c[0])}return e}fireAt(t){var c;const e=this.seen.get(t);if(e)return new A(e.x,e.y+1.5,e.z);const n=this.houses.get(t),s=n&&this.store.get(n.model);if(!n||!s)return null;const i=this.hearthsOf(s),r=Math.ceil((((c=Yn.fires.get(t))==null?void 0:c.heat)??0)*Io),a=i[K(r-1,0,i.length-1)];return a?a.clone().applyMatrix4(n.at):null}drawBuilding(t,e,n){const s=Bh(e),i=this.store.get(s);let r=this.houses.get(e.id);r||this.land.level(e.tileX,e.tileY,e.tileW,e.tileH),r||this.houses.set(e.id,r={b:e,model:s,at:new vt,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),r.frame=this.frameNo,r.b=e,r.model=s,r.tint=this.tint(t,e.team),r.scale=this.buildingScale(e);const a=e.underConstruction?K(e.constructionProgress??0,0,1):1;if(this.standBuilding(r.at,e,r.scale,i?(1-a)*i.height*r.scale*.94:0),!i)return;const c=1-e.hp/e.maxHp;this.crowd.put(i,r.at,r.scale,{tint:r.tint,burnt:e.underConstruction?0:Math.max(0,c-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const l=Yn.fires.get(e.id),h=(l==null?void 0:l.heat)??0,u=l?this.hearthsOf(i):[];for(let g=0;g<Math.min(u.length,Math.ceil(h*Io));g++){const v=K(h*Io-g,0,1);this.fx.tend(`b${e.id}_${g}`,this.w.copy(u[g]).applyMatrix4(r.at),(.3+.5*v+.7*h)*r.scale**.5,g%2?0:(6+9*h)*r.scale**.5)}const d=this.v.set(q(e.x),r.at.elements[13],q(e.y));if((r.smoke-=n)>0)return;r.smoke=.35;const f=(Uo(e)?6:4)*r.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",d.set(d.x+k(-1,1)*f,this.land.height(d.x,d.z)+.8,d.z+k(-1,1)*f),2.4,2.4,1.6,.7,.4);else if(l&&u.length){const g=this.w.copy(u[Math.floor(k(0,u.length))]).applyMatrix4(r.at);l.steam>.05?this.fx.puff("puffw",g,2,3.4,2,1.9,.2+.4*l.steam):h<.05&&c>.35&&this.fx.puff("puffk",g,1.4,5,3,2,.22)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(Hh(e.owner===-1?null:e.faction))??this.store.get(Hh(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(q(e.x),q(e.y),q(e.radius)*2),e.type==="run_over"&&t.isPointInSight(e.x,e.y)&&this.showRunOver(e)}showRunOver(t){const[e,n]=[q(t.x),q(t.y)],s=new A(e,this.land.height(e,n)+.3,n);for(let r=0;r<5;r++)this.fx.puff("puffe",s.clone().add(new A(k(-1,1),0,k(-1,1))),.9,1.5,2.2,.5,.55);const i=t.vehicleId===this.riding;this.ears.thud(s,i),i&&(this.rattle=Math.max(this.rattle,t.heavy?.16:.3))}drawShots(t,e){const{state:n}=t;for(const s of n.projectiles){let i=this.flights.get(s.id);if(!i){const c=t.isPointInSight(s.startX,s.startY)||t.isPointInSight(s.targetX,s.targetY);i=this.launch(t,s,c),this.flights.set(s.id,i)}i.frame=this.frameNo,i.p=s;const r=i.streak,a=Math.hypot(s.targetX-s.x,s.targetY-s.y);r.way=Math.max(r.way,K(1-a/Math.max(1,a+Math.hypot(s.x-s.startX,s.y-s.startY)),0,.995)),s.targetEntityId!==null&&s.damageType!=="artillery"&&r.clean!=="whole"&&this.target(t,s,r.to),i.heard&&s.damageType!=="bullet"&&s.damageType!=="shell"&&(i.smoke-=e)<0&&(i.smoke=.03,s.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(r,r.way,this.v),.7,1.4,2.4,.3,.5))}for(const[s,i]of this.flights)i.frame!==this.frameNo&&(this.flights.delete(s),i.streak.way=1,i.heard&&this.land_(t,i))}target(t,e,n){let[s,i]=[q(e.targetX),q(e.targetY)],r=.1;if(e.targetPlaneId)r=38;else if(e.targetEntityId!==null){const a=this.seen.get(e.targetEntityId);if(a!=null&&a.fly)return n.set(a.x,a.y+1.5,a.z);a&&([s,i]=[s+a.out.x,i+a.out.z]),r=a?a.man?a.alt>.3?1.5:1:1.5:t.state.buildings.some(c=>c.id===e.targetEntityId)?2.6:.1}return n.set(s,this.land.height(s,i)+r,i)}launch(t,e,n){var f;const s=e._shooterId,i=s!==void 0?this.seen.get(s)??null:null,r=new A;if(i){const g=this.w;if(i.fly&&(i.fly.side=-i.fly.side),this.muzzle(i,r,g,e.damageType==="bullet"),e.damageType==="bullet"&&!i.man&&!i.fly){const v=uf(i.unit)&&this.turretOf(i),m=hf[i.unit.defId]&&this.turretOf(i);m?r.copy(hf[i.unit.defId]).applyMatrix4(m):v?r.copy(_r).setX(_r.x+.62).applyMatrix4(v):r.addScaledVector(g,-2.1).add(this.v.set(-g.z,0,g.x).multiplyScalar(.42))}}else{const[g,v]=[q(e.startX),q(e.startY)];r.set(g,this.land.height(g,v)+2.4,v)}const a=this.target(t,e,new A),c=e.damageType==="bullet"&&!!(i!=null&&i.man)&&i.id===this.riding&&!!this.ownAim,l=c?"whole":e.damageType==="bullet"&&i&&Gt[i.unit.defId].specialist==="sniper"?"thin":e.damageType==="shell"?"shell":void 0;c?a.copy(this.ownAim):e.damageType==="bullet"&&!l&&a.add(this.v.set(k(-.4,.4),k(-.4,.4),k(-.4,.4)));const h={from:r,to:a,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?r.distanceTo(a)*.24:e.damageType==="bullet"||e.damageType==="shell"?0:r.distanceTo(a)*.012,after:0,clean:l},u={p:e,streak:h,smoke:0,frame:this.frameNo,heard:n};if(!n)return u;this.fx.streaks.push(h);const d=i!==null&&i.id===this.riding;if(e.damageType==="bullet")this.fx.film("muzzle",r,d?.42:.9,d&&i.man?.09:.3),d&&i.man?this.ears.ownRifle(Gt[i.unit.defId].reloadTime<.8?"quick":"sniper"):this.ears.rifle(r,d);else{const g=!(i!=null&&i.man);this.fx.film("muzzle",r,e.damageType==="atgm"&&g?2.6:g?5.4:d?.7:2),this.fx.puff("puffw",r,g?2.4:d?.5:1.4,2.2,2,.5,.5),this.fx.light(r,g?260:90),g&&e.damageType==="atgm"?this.ears.rocket(r,d):g?this.ears.cannon(r,d,i&&Yc(i.unit.defId)?Lb:1):d?this.ears.ownRifle("rocket"):this.ears.explosion(r,.7),this.fx.shake(r,g?.9:.3),g&&!d&&this.fx.puff("puffw",this.v.set(r.x,this.land.height(r.x,r.z)+.4,r.z),3,2,1.6,.4,.35)}return(f=this.onShot)==null||f.call(this,e,i,r),u}land_(t,e){var a,c,l,h;const{p:n,streak:s}=e,i=s.to;if((a=this.onImpact)==null||a.call(this,n,i),n.targetEntityId!==null&&((l=(c=this.seen.get(n.targetEntityId))==null?void 0:c.fly)!=null&&l.up)&&n.damageType!=="bullet"){this.fx.film("blast",i,6),this.ears.explosion(i,.9),this.fx.shake(i,.6);return}const r=n.targetEntityId!==null&&!((h=this.seen.get(n.targetEntityId))!=null&&h.man)&&i.y-this.land.height(i.x,i.z)>.8;if(n.damageType==="bullet"){if(s.clean==="whole"&&n.targetEntityId===-1&&i.y-this.land.height(i.x,i.z)>1&&i.distanceTo(s.from)>q(n.totalDist)+3)return;const u=K(i.distanceTo(this.eye)/55,.8,2.6);if(r){this.fx.film("hit",i,1.3*u,.35);for(let d=0;d<3;d++)this.fx.spark(i)}else this.land.wet(i.x,i.z)>.05&&i.y<Ce+.4?this.fx.water.drop(i,.5*u):this.fx.film("dust",this.v.set(i.x,i.y+.3*u,i.z),1.5*u,.55);return}n.targetPlaneId?(this.fx.film("blast",i,7),this.ears.explosion(i,.9)):r&&n.damageType!=="artillery"?(this.fx.strike(i,7),this.ears.explosion(i,1.3)):(this.land.wet(i.x,i.z)>.05&&this.ears.splash(i,n.damageType==="artillery"?1.6:1),this.fx.burst(i.setY(this.land.height(i.x,i.z)),n.damageType==="artillery"),this.ears.explosion(i,n.damageType==="artillery"?2:1.5)),this.fx.shake(i,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*at(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;for(const s of this.heights.keys())t.state.airstrikes.some(i=>i.id===s)||this.heights.delete(s);for(const[s,i]of this.falling)t.state.airstrikes.some(r=>r.id===s)||(this.falling.delete(s),!(this.land.wet(i.x,i.z)<=.05)&&(this.fx.water.hit(i,2.2),this.ears.splash(i,2)));for(const s of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),s.team)&&!t.isPointInSight(s.x,s.y))continue;const i=s.kind==="recon"||s.shotDownAs==="recon"?"recon":s.kind==="transport"||s.shotDownAs==="paradrop"?"transport":"strike",r=Y0[s.faction][i],a=this.store.get(r),[c,l]=[q(s.x),q(s.y)],h=s.kind==="falling";h&&this.falling.set(s.id,new A(c,this.land.height(c,l),l));const u=t.state.elapsedTime+s.id*1.7,d=Fb[r],f=this.land.height(c,l),g=this.heights.get(s.id)??f,v=h?f:g+(f-g)*(1-Math.exp(-e*.5));this.heights.set(s.id,v);const m=v+this.planeHeight(s)+(d&&!h?Math.sin(u*.7)*.9:0),p=d?Math.sin(u*.5)*.09:0;if(a){const x=h?-.45:0;this.m.makeRotationY(-s.angle).multiply(new vt().makeRotationZ(x)).multiply(new vt().makeRotationX(h?(s.fallTime??0)*2.2:p)).setPosition(c,m,l),this.crowd.put(a,this.m,1,{tint:this.tint(t,s.team),burnt:h?.5:kp},150,40);for(const[y,_,w]of(d==null?void 0:d.at)??[])for(const S of w?[w,-w]:[0]){if(n>=df)break;this.m2.makeRotationX(u*(h?5:17)+w).scale(this.w.setScalar(d.size)).setPosition(y,_,S).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}d&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(c,m,l))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(c,m,l),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[s,i]=[q(n.x),q(n.y)],r=this.land.height(s,i)+q(n.altitude)*1.6,a=Math.sin(n.swayPhase)*.16;this.m.makeRotationZ(a).setPosition(s,r+3.4,i),this.chutes.setMatrixAt(e++,this.m);const c=this.store.get(fr(n));this.m.makeRotationZ(a).setPosition(s,r,i),c&&this.crowd.man(c,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new ee(new Be(1.5,1.1,1.1),new Pe({color:new Dt("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,s]of this.crates.entries()){const i=e[n];if(s.visible=!!i&&t.isPointInSight(i.x,i.y),!i)continue;const[r,a]=[q(i.x),q(i.y)];s.position.set(r,this.land.height(r,a)+.55,a),s.rotation.y=i.id}}rotorsTurning(){const t=[];for(const e of this.seen.values())!e.fly||e.fly.spin<.02||e.unit.hp<=0||t.push({id:e.id,kind:e.unit.defId,at:new A(e.x,e.y+2,e.z),spin:e.fly.spin,own:e.id===this.riding});return t}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.fly||n.id===this.riding)continue;const s=Math.hypot(n.x-t.x,n.z-t.z);s<90&&(!e||s<e.far)&&(e={far:s,speed:Math.abs(n.speed)})}return e}}const ff=new WeakMap;function Bb(o){let t=ff.get(o);if(!t){o.geometry.computeBoundingBox();const{min:e,max:n}=o.geometry.boundingBox;t=new A(n.x,Wl(o)?0:(e.y+n.y)*.6,0),ff.set(o,t)}return t}const Hb=new A(-.35,1.98,.42),Wc=5,Gb=.015,Xc=90,Vb=60,Wb=17,pf=25,Xb=16,ko=600,$b=.22,qb=1.2,Yb=1.5,jb=6,mf=new A(-.32,2.62,-.36),Kb=()=>window.innerWidth<window.innerHeight?-.02:window.innerHeight<=520?-.26:-.09,Zb=new Zt(1,1,1,0),cr=new A(0,1,0),Fo=330,Jb=1.5,Qb=2.2,gf=30,vf=3,tS=.05,eS=.03,nS=.125,iS=1.5,sS=.25,rS=6e4,oS=12,aS=15,xf=1.7,cS=35,No=1.66,_f=.3,lS=.46,hS=Zn*1.04+.24,zo=1.45,uS=9,dS=32,It=o=>`<kbd>${o}</kbd>`,Jl="cobra_atgm_jeep",lr={it:"Helicopter",gun:"Rockets",fire:"Fire the rockets"},$c=o=>{var t;return!!((t=Gt[o])!=null&&t.flies)},jo={[Jl]:{it:"Jeep",gun:"Launcher",fire:"Fire a missile"},technical:{it:"Truck",gun:"Gun",fire:"Fire the gun"},zpu_truck:{it:"Truck",gun:"Gun",fire:"Fire the gun"},type63_mlrs:{it:"Truck",gun:"Launcher",fire:"Fire the rockets"},ah1_gunship:lr,chetak_gunship:lr,harbin_gunship:lr,mi24_gunship:lr,kamov_gunship:lr,delta_mortar_carrier:{it:"Carrier",gun:"Mortar",fire:"Fire the mortar"}},Oo=(o,t="")=>{const e=jo[t];return e?o.replace(/Fire the cannon/,e.fire).replace(/cannon/g,e.gun.toLowerCase()).replace(/Cannon/g,e.gun).replace(/^Tank$/,e.it):o},$p=[["","Press car","car"],["","Tank","tank"],[`${It("↑")} ${It("↓")}`,"Drive forward and back","both"],[`${It("←")} ${It("→")}`,"Turn left and right","both"],["","(W A S D do the same)","both"],["Move the mouse","Move the cannon","tank"],[`Left click, ${It("Space")}`,"Fire the cannon","tank"],["Right click","Lock the cannon on an enemy, or let go","tank"],["Hold right click","Look around, the cannon stays","tank"],[It("F"),"Fire the machine gun (hold)","tank"],[It("X"),"Turn the cannon to the front","tank"],[It("Shift"),"Gun sight, closer view","tank"],["Drag the mouse","Look around","car"],["Click the small map","The car drives there by itself","car"],[`${It("Esc")}, click the small map`,"It drives there by itself","tank"],[It("C"),"Camera: zoom in, follow a unit","car"],["","Command","both"],["Click your troops","Select them (Shift: add more)","car"],[`${It("1")} ${It("2")}`,"Select all tanks, all soldiers","both"],["Click the ground","Send them there","car"],["Click an enemy","Attack it","car"],[It("E"),"Send them where you aim","tank"],["","View","both"],[It("V"),"Inside or from behind","both"],["Mouse wheel","Zoom","both"],[It("H"),"Hide or show all buttons","both"],[It("F9"),"Pictures per second","both"],[`${It("Esc")} ${It("Esc")}`,"Back to the map","both"]],fS=[["","Sniper","sniper"],["","Commando","commando"],[`${It("W")} ${It("S")}`,"Walk forward and back"],[`${It("A")} ${It("D")}`,"Walk to the side"],["","(the arrow keys do the same)"],[`${It("Shift")} while walking`,"Run"],["Move the mouse","Look around and aim"],[`Left click, ${It("Space")}`,"Fire"],["Hold right click","Look through the scope","sniper"],["Hold right click","Aim closely","commando"],[It("C"),"Lie down and crawl, or stand up"],["Walk into a river","Swim across. The gun is on your back until you are out","commando"],[It("F"),"Throw a charge at a vehicle near you","commando"],["","Hiding"],["Stay still for 3 s","The enemy no longer sees you","sniper"],["Moving","You stay hidden while the sneaking time lasts","commando"],["A shot","Shows you for a moment"],["","Command"],[`${It("1")} ${It("2")}`,"Select all tanks, all soldiers"],[It("E"),"Send them where you aim"],["","View"],[It("V"),"Their eyes, or from behind"],[It("H"),"Hide or show all buttons"],[`${It("Esc")} ${It("Esc")}`,"Back to the map"]],pS=[["","Helicopter"],[`${It("W")} ${It("S")} or ${It("↑")} ${It("↓")}`,"Fly forward and back"],[`${It("A")} ${It("D")} or ${It("←")} ${It("→")}`,"Fly a turn"],[`${It("E")} ${It("Q")}`,"Up and down"],["Move the mouse","Look and aim, the nose follows"],[`${It("Space")}, left click`,"Fire the rockets"],[`${It("Esc")}, click the small map`,"It flies there by itself"],[It("F"),"Fire the machine gun (hold)"],[`${It("T")}, right click`,"Lock on the marked enemy, or let go"],["","(A and D then circle around it)"],["Hold right click","Look around"],[It("X"),"Look to the front"],[It("Shift"),"Gun sight, closer view"],["","Command"],[`${It("1")} ${It("2")}`,"Select all tanks, all soldiers"],[It("R"),"Send them where you aim"],["","View"],[It("V"),"Cockpit or from behind"],...$p.slice(-4).map(([o,t])=>[o,t])],mS=Object.fromEntries(Object.keys(ys).map(o=>[ys[o],Cf(o)]));function yf(o){const t=e=>{const n=new an(wm(6,e,o));return n.colorSpace=Te,n};return{driven:t("driven"),crew:t("crew"),lost:t("lost")}}class yS{constructor(t){M(this,"root",null);M(this,"renderer");M(this,"scene");M(this,"cam");M(this,"sun");M(this,"land");M(this,"store");M(this,"crowd");M(this,"fx");M(this,"ears");M(this,"war");M(this,"car");M(this,"map");M(this,"cockpit",null);M(this,"cabin",null);M(this,"marks");M(this,"sim",null);M(this,"ready",!1);M(this,"ride",{kind:"car"});M(this,"seat","in");M(this,"yaw",0);M(this,"yawTo",0);M(this,"pitch",-.08);M(this,"pitchTo",-.08);M(this,"fov",66);M(this,"fovTo",66);M(this,"closeUp",!1);M(this,"aims",!1);M(this,"keys",new Set);M(this,"touch",null);M(this,"packUp",0);M(this,"pointer",{x:0,y:0,id:-1,moved:0,down:!1});M(this,"held",!1);M(this,"gun",{fire:!1,mg:!1});M(this,"driving",!1);M(this,"lastDrive","");M(this,"driveAt",0);M(this,"sight",{p:new A,target:null});M(this,"locked",null);M(this,"glance",null);M(this,"bumps",0);M(this,"filming",!1);M(this,"follows",null);M(this,"hull",0);M(this,"loose",!1);M(this,"cursor",null);M(this,"kick",0);M(this,"low",!1);M(this,"liftBy",0);M(this,"tall",No);M(this,"walked",0);M(this,"trigger",!1);M(this,"hurt",0);M(this,"hands",new Map);M(this,"wasLook",{yaw:0,pitch:0});M(this,"health",{id:-1,hp:0});M(this,"plates",[]);M(this,"baseNames",[]);M(this,"backPlates",[]);M(this,"weather");M(this,"clouds",null);M(this,"dip",0);M(this,"wasSpeed",0);M(this,"bars");M(this,"points");M(this,"shade",new Dt);M(this,"clear",new Map);M(this,"lostSince",0);M(this,"backs",new Map);M(this,"lastTime",0);M(this,"levers","");M(this,"noseTo",0);M(this,"byKeys",!1);M(this,"lookedAt",-9);M(this,"lockedAt",0);M(this,"marked",null);M(this,"clock",0);M(this,"ratio",1);M(this,"pacer");M(this,"pacedAt",0);M(this,"pacedFor",Rn.mode);M(this,"gpu");M(this,"noteUntil",0);M(this,"endedAt",0);M(this,"resting",!1);M(this,"glide",1);M(this,"leaving",!1);M(this,"pilot",new iM);M(this,"choseHere",!1);M(this,"around",{list:[],at:-9});M(this,"visit",0);M(this,"byMap",!1);M(this,"from",{at:new A,turn:new He,fov:66,x:0,z:0});M(this,"fell",null);M(this,"escAt",-99);M(this,"lockTries",0);M(this,"showKeys",!0);M(this,"ray",new np);M(this,"v",new A);M(this,"m",new vt);M(this,"stop",new AbortController);M(this,"fps",60);M(this,"behind",1);M(this,"rustling",new vw);M(this,"finishes",!1);M(this,"finish",null);M(this,"grass",null);M(this,"onTrial",!1);M(this,"warm",!1);M(this,"crawls",0);M(this,"tooSlow",!1);M(this,"flags",[]);M(this,"plateArt",yf(null));M(this,"rankArt",{});M(this,"bigMap",null);this.host=t}get isOpen(){return this.root!==null}get isReady(){return this.ready}get isAwake(){return this.ready&&!this.resting}get showsMap(){return this.byMap&&this.glide<.6}shows(t){return!this.root||this.sim===t}moveTo(t){var e;this.root&&(this.sim=t,this.lastTime=t.state.elapsedTime,(e=this.land)==null||e.moveTo(t.state),this.locked&&(this.locked=t.findEntityById(this.locked.id)??null),this.lastDrive="")}async open(t,e=null){this.sim=t;const n=document.createElement("div");n.id="view3d",n.innerHTML=`
      <canvas class="v-picture" aria-label="The battle in 3D"></canvas><canvas class="v-marks"></canvas>
      <div class="v-bar v-top">
        <button data-do="close" class="go">Back to the map</button>
        <button data-do="keys" aria-pressed="true">Controls</button>
        <button data-do="pause">Pause</button>
        <span class="v-gap"></span>
        <button data-do="tanks">All tanks</button>
        <button data-do="men">All soldiers</button>
        <span class="v-facts"></span>
      </div>
      <canvas class="v-map" width="432" height="432" aria-label="Map"></canvas>
      <table class="v-keys"><tbody></tbody></table>
      <div class="v-aim" hidden><i></i><i></i><i></i><i></i></div><div class="v-bore" hidden></div>
      <div class="v-free" role="status" hidden>
        <svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="31"/><path d="M27 19v31l8-7 5 12 6-3-5-11h10z"/></svg>
        <b>The mouse is free</b><span>Click to aim again. Esc goes back to the map.</span>
      </div>
      <div class="v-arms" hidden><b class="v-name"></b><span class="v-health"></span><div class="v-meter armour"><i></i></div><span class="v-gun">Cannon</span><div class="v-meter load"><i></i></div><span class="v-hides" hidden></span><span class="v-air" hidden></span></div>
      <div class="v-lie" hidden><svg viewBox="-50 -50 100 100" aria-hidden="true">
          <g class="v-hull"><path class="way" d="M0-49l9 11h-18z"/><rect x="-19" y="-33" width="9" height="66" rx="3"/><rect x="10" y="-33" width="9" height="66" rx="3"/><path class="body" d="M-11-28l5-6h12l5 6v58h-22z"/></g>
          <g class="v-cannon"><rect x="-2.6" y="-46" width="5.2" height="40" rx="1.5"/><circle r="10.5"/></g>
        </svg><span></span></div>
      <div class="v-bar v-bottom">
        <button data-do="hide">Hide buttons</button>
        <button data-do="film" aria-pressed="false">Camera</button>
        <button data-do="seat"></button>
        <button data-do="sight" aria-pressed="false" hidden>Gun sight</button>
        <button data-do="send" hidden>Send here</button>
        <button data-do="car">Press car</button>
        <button data-do="board" class="go"></button>
      </div>
      <div class="v-edge" role="status" hidden>
        <svg viewBox="0 0 72 60" aria-hidden="true"><path class="way" d="M20 54V31a17 17 0 0 1 34 0v9"/><path class="tip" d="M41 37h26L54 54z"/></svg>
        <b>End of the map</b><span></span>
      </div>
      <div class="v-scope" hidden><svg viewBox="-100 -100 200 200" aria-hidden="true"><path class="thick" d="M-100 0h62M38 0h62M0 38v62"/><path d="M-38 0H38M0-100V38M-19-2v4M19-2v4M-2 19h4"/></svg><span></span></div>
      <div class="v-hurt"></div>
      <div class="v-tip" role="status" hidden>Hold the <b>right mouse button</b> to look through the scope</div>
      <div class="v-finder" hidden><i></i><i></i><i></i><i></i><span></span></div>
      <div class="v-note" role="status" hidden></div>
      <div class="v-note v-airtip" role="status" hidden></div>
      <div class="v-news" role="status" hidden></div>
      <div class="v-load"><h2>${this.onTrial?"Speed test":"Going to the front"}</h2><p>${this.onTrial?"Loading a battlefield, then drawing it at every level":"Loading the battlefield in 3D"}</p><div class="v-meter"><i style="transform:scaleX(0)"></i></div></div>`,document.body.appendChild(n),this.root=n;const s=this.$(".v-picture");G2(),this.renderer=new Fy({canvas:s,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=If,this.gpu=new K0(this.renderer.getContext()),this.marks=this.$(".v-marks").getContext("2d"),this.scene=new Dg,this.cam=new dn(66,1,.12,1700),this.sun=new Zg,this.weather=new HM(t.state.weather,this.scene,this.sun,t.state.map.theme),this.scene.fog=new uh(Mi,this.weather.density),this.clouds=bh.for(t.state,this.scene),Object.assign(this.sun.shadow.camera,{near:10,far:330}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target,this.cam),this.store=new sw,this.crowd=new ow(this.scene),this.land=new Jw(this.scene,this.store,t.state,()=>(this.sim??t).isWholeMapShown()),this.fx=new h2(this.scene,this.land),this.ears=new H2,this.war=new Ob(t,this.scene,this.land,this.store,this.crowd,this.fx,this.ears),this.car=new db(this.land),pi.use(t.state,this.land.scenery);const i=new ce;i.setAttribute("position",new Xt([-10,12,0,0,-3,0,10,12,0,-7,10,.3,0,0,.3,7,10,.3],3)),i.setAttribute("color",new Xt([...Array(3).fill([.01,.015,.005]),...Array(3).fill([.33,.76,.045])].flat(),3)),this.bars=new De(new en(1,1),new Ue({fog:!1,toneMapped:!1}),ko),this.points=new De(i,new Ue({vertexColors:!0,fog:!1,toneMapped:!1,side:Oe}),ko);for(const l of[this.bars,this.points])l.frustumCulled=!1,l.count=0,this.scene.add(l);this.map=new Hp(this.$(".v-map")),this.listen(n,s),yr()&&this.listenToFingers(n,s),this.startPacing();const r=[this.fx.build(this.store),this.land.build(),...Z0(t,l=>t.isBuildingInSight(l)).map(l=>this.store.load(l))];let a=0;const c=n.querySelector(".v-load .v-meter i");await Promise.all(r.map(l=>l.then(()=>void(c.style.transform=`scaleX(${++a/r.length})`)))),this.root&&(this.fitCabin(),this.useStep(),!this.onTrial&&(!this.touch&&Rn.mode==="auto"&&ba()===null&&await this.findStep(t,e),this.root&&(this.ready=!0,n.querySelector(".v-load").remove(),this.enter(e),this.loadRest(t))))}resume(t){!this.ready||!this.resting||(clearTimeout(this.packUp),this.resting=!1,this.root.hidden=!1,this.ears.wake(),this.war.forget(),this.resize(),this.enter(t))}enter(t){const e=this.sim;this.visit++,this.lastTime=e.state.elapsedTime,this.keys.clear(),this.glide=0,this.byMap=!0,this.leaving=!1,this.fell=null,this.escAt=-99,this.root.classList.remove("clean","drags","leaves"),this.ride={kind:"car"},this.sitInCar(),this.readVan(),this.car.settle();const n=t===null?null:e.state.units.find(s=>s.id===t);if(n){if(this.war.frame(e,0),this.canBoard(n))return this.board(n);Sa(n)&&this.boardOnceLoaded(n)}this.note(n?Sa(n)?`The ${li(n)} is still loading. You get in as soon as it is there.`:`Nobody can get into the ${li(n)}. You sit in the press car.`:this.touch?"You sit in the press car. Nobody shoots at you here. The left thumb drives. Move a finger over the picture to look around.":"You sit in the press car. Nobody shoots at you here. Press C or the Camera button to film.",8e3),this.refresh()}async boardOnceLoaded(t){const e=this.visit;await this.store.load(fr(t)),!(!this.root||this.visit!==e||this.leaving||this.resting||this.ride.kind!=="car")&&(this.canBoard(t)?this.board(t):this.note(`The ${li(t)} could not be loaded. You sit in the press car.`,8e3))}leave(){var n,s,i;if(this.leaving)return;const{x:t,z:e}=((n=this.fell)==null?void 0:n.at)??this.ridden??this.car;this.leaving=!0,(s=this.bigMap)==null||s.close(),(i=this.touch)==null||i.release(),this.fell=null,this.leaveDriving(),this.freeMouse(),this.note(""),this.glide=1,this.byMap=!0,this.from.at.copy(this.cam.position),this.from.turn.copy(this.cam.quaternion),this.from.fov=this.cam.fov,this.from.x=t,this.from.z=e,this.host.left({x:t*jt,y:e*jt})}rest(){this.leaveUnit(),this.film(!1),this.note(""),this.ears.rest(),we.byHand=!1,this.resting=!0,this.root.hidden=!0,this.root.classList.remove("leaves"),this.tooSlow?(Ea.switchOff("slow"),this.close()):this.touch&&(this.packUp=window.setTimeout(()=>this.close(),rS))}readVan(){const{car:t}=this;t.x=q(we.x),t.z=q(we.y),t.heading=-we.angle,t.speed=q(we.speed)}driveCar(t,e){const n=this.wheel();(n.gas||n.turn)&&we.halt();const s=this.ride.kind==="car"&&!we.underWay;if(we.byHand=s,!s){this.readVan(),this.car.roll(t);return}this.car.drive(n,t,e,this.war),we.x=this.car.x*jt,we.y=this.car.z*jt,we.angle=-this.car.heading,we.speed=this.car.speed*jt}async loadRest(t){if(!this.touch)for(const e of J0(t)){if(!this.root)return;await this.store.load(e)}}step(t){this.frame(t)}fitCabin(){var r,a;const{players:t,localPlayerId:e}=this.sim.state,n=Xy((r=t[e])==null?void 0:r.faction),s=this.store.get("cabin");s&&(this.cabin=new qy(this.scene,s,n));const i=n&&((a=this.store.get("press"))==null?void 0:a.shapes.find(c=>c.part==="crew"));i&&(i.geometry=$y(i.geometry))}close(){var e,n,s,i,r,a,c,l,h;if(!this.root)return;clearTimeout(this.packUp);const t=this.ready&&!this.resting?{x:this.cam.position.x*jt,y:this.cam.position.z*jt}:null;this.leaveUnit(),this.freeMouse(),we.byHand=!1,this.stop.abort(),(e=this.ears)==null||e.dispose(),(n=this.crowd)==null||n.dispose(),(s=this.store)==null||s.dispose(),(i=this.clouds)==null||i.dispose(),this.clouds=null,(r=this.scene)==null||r.traverse(u=>{const d=u;if(d.isMesh){d.geometry.dispose();for(const f of[d.material].flat())f.dispose()}});for(const u of this.hands.values())u.dispose();for(const u of[...Object.values(this.plateArt),...Object.values(this.rankArt).flatMap(d=>Object.values(d))])u.dispose();for(const u of this.baseNames)(a=u.material.map)==null||a.dispose();(c=this.finish)==null||c.dispose(),this.finish=this.grass=null,(l=this.renderer)==null||l.dispose(),(h=this.renderer)==null||h.forceContextLoss(),this.root.remove(),this.root=null,this.touch=this.bigMap=null,this.ready=!1,this.sim=null,this.resting=!1,t&&this.host.left(t)}$(t){return this.root.querySelector(t)}resize(){if(!this.root)return;const[t,e]=[window.innerWidth,window.innerHeight];this.ratio=Q0(Or[this.pacer.step],window.devicePixelRatio||1,t,e),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1);const n=Math.min(2,window.devicePixelRatio||1);this.marks.canvas.width=t*n,this.marks.canvas.height=e*n,this.marks.setTransform(n,0,0,n,0,0),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}frame(t,e=0){var u,d;const{sim:n}=this;if(!this.root||!this.isAwake||!n)return;const s=n.state.elapsedTime+e,i=K(s-this.lastTime,0,.25);this.lastTime=s,this.clock+=t;const r=i>0?1:0;this.pace(),this.driveCar(t*r,n),this.land.press(this.car.x,this.car.z);const a=this.fx.water.wade(this.car,t*r);a>0&&this.ears.splash(this.v.set(this.car.x,this.land.height(this.car.x,this.car.z),this.car.z),a),!this.leaving&&this.ride.kind==="unit"&&!n.state.units.some(f=>f.id===this.ride.id&&f.hp>0)&&this.lostTank(),this.war.riding=this.ride.kind==="unit"?this.ride.id:null,this.war.hideRidden=this.flying?this.seat!=="chase"&&this.glide>=1:this.inEyes&&this.glide>.9,this.war.ownMuzzle=this.holdGun(t*r),this.war.gunYaw=this.yaw,this.war.ownAim=this.soldier?this.sight.p:null,this.feelHits(t),this.cam.updateMatrixWorld(),this.crowd.begin(this.cam,window.innerHeight*this.ratio),this.war.eye.setFromMatrixPosition(this.cam.matrixWorld),i>0&&t>0&&(this.war.tempo+=(K(i/t,.4,1.5)-this.war.tempo)*.08),this.war.frame(n,i,e),this.land.frame(this.crowd,this.weather.density,this.cam.position,t),this.growGrass(),this.drawCar(t*r),this.drawCockpit(),this.crowd.end(),this.fx.frame(t,r,this.cam,this.clock,this.weather.density),this.moveCamera(t),this.aim(),this.steerUnit(),this.brushPast(t*r),this.listenIn(t,r),this.lightUp();const c=this.ride.kind==="car"&&this.seat==="in"&&!this.fell&&this.glide>=1?2.4:0;this.weather.frame(t*r,this.cam,c)&&this.ears.thunder(),(u=this.clouds)==null||u.frame(n.state,this.cam,this.land.height(this.cam.position.x,this.cam.position.z)),this.placePlates(n),this.placeNames(n),this.drawBars(n),this.gpu.time(()=>this.draw()),this.drawMarks(n);const l=this.pilot.goal?this.ridden:null,h=l?[l.unit,...this.pilot.path]:[];(d=this.bigMap)!=null&&d.isOpen?this.bigMap.frame(n,this.war,this.cam,t,h):this.map.frame(n,this.war,this.cam,t,h,this.mapHint()),this.tellFacts(n),this.tellEdge(),this.noteUntil&&this.clock>this.noteUntil&&this.note(""),n.state.status!=="playing"&&(this.endedAt||(this.endedAt=this.clock),this.clock-this.endedAt>5&&this.leave()),this.leaving&&this.glide<=0&&this.rest()}feelHits(t){const{war:e,health:n}=this;e.rattle*=Math.exp(-t*1.9);const s=this.ridden;if(!s)return;const{id:i,hp:r,maxHp:a}=s.unit,c=n.id===i?n.hp-r:0;if(this.health={id:i,hp:r},s.man)return this.feelBullet(c/a,t);if(c<a*Gb)return;const l=r/c,h=l<=1?1:l<=2||r<a*.15?.75:.2;if(e.rattle=Math.max(e.rattle,h),h<.5)return;const u=new A(s.x,s.y+1.8,s.z);this.fx.scatter(u,14,7,!0);for(let d=0;d<8;d++)this.fx.spark(u);this.ears.explosion(u,1+h)}feelBullet(t,e){this.hurt=Math.max(this.hurt*Math.exp(-e*2.2),t>0?.45+t:0),t>0&&(this.war.rattle=Math.max(this.war.rattle,.14+t*.3))}get soldier(){const t=this.ridden;return t!=null&&t.man?t:null}get inEyes(){return!!this.soldier&&(this.seat!=="chase"||this.closeUp)}get throughScope(){const t=this.soldier;return!!t&&!t.swims&&this.closeUp&&Bo(t.unit)}holdGun(t){const e=this.soldier,{yaw:n,pitch:s}=this,[i,r]=[Jt(n-this.wasLook.yaw),s-this.wasLook.pitch];Object.assign(this.wasLook,{yaw:n,pitch:s});let a=null;const c=e?`${e.unit.faction}${Gt[e.unit.defId].specialist}`:"",l=e&&!this.hands.has(c)?this.store.get(e.model):null,h=l==null?void 0:l.shapes.find(u=>u.part==="rig"&&u.detail===0);if(e&&(l!=null&&l.rig)&&h){const u=new eb(e.unit.faction,Gt[e.unit.defId].specialist==="sniper",h,l.rig,this.war.tint(this.sim,e.unit.team));this.hands.set(c,u),this.cam.add(u.root)}for(const[u,d]of this.hands){if(!e||u!==c||e.swims||!this.inEyes||this.glide<1||this.leaving){d.root.visible=!1;continue}const f=K(e.speed/7,0,1);d.frame(t,{gone:wf(e.unit),walk:f,beat:this.walked/zo*Math.PI,turned:i,lifted:r,low:this.low,aimed:this.closeUp&&!this.throughScope,away:this.throughScope}),a=d.muzzle(this.cam,new A)}return a}walkCamera(t,e){const{cam:n}=this,s=t.alt>.3,i=t.speed*e,r=Math.floor(this.walked/zo);if(this.walked+=i,i>0&&Math.floor(this.walked/zo)!==r&&(t.wet?this.ears.splash(this.v.set(t.x,Ce,t.z),t.swims?.12:.2):this.ears.step(this.low)),this.tall+=((t.swims?hS:this.low&&!s?lS:No)-this.tall)*(1-Math.exp(-e*7)),this.seat==="chase"&&!this.closeUp){const{back:u,high:d}=uc,f=Math.cos(this.pitch),[g,v]=[Math.cos(this.yaw),-Math.sin(this.yaw)];n.position.set(t.x-g*u*f-v*.75,t.y+d-(No-this.tall)*.7-Math.sin(this.pitch)*u,t.z-v*u*f+g*.75);const m=t.y+this.tall,p=S=>[t.x+(n.position.x-t.x)*S,m+(n.position.y-m)*S,t.z+(n.position.z-t.z)*S];let x=1;for(let S=.3;S<=1;S+=.1){const[C,P,b]=p(S);if(!(this.land.surface(C,b)+.25<=P)){x=Math.max(.35,S-.1);break}}this.behind+=(x-this.behind)*(1-Math.exp(-e*(x<this.behind?9:3)));const[y,_,w]=p(this.behind);n.position.set(y,Math.max(_,this.land.surface(y,w)+.3),w)}else{const u=K(t.speed/7,0,1)*(this.low?.4:1);n.position.set(t.x,t.y+this.tall+Math.sin(this.walked/zo*Math.PI)**2*.032*u,t.z),n.position.y=Math.max(n.position.y,this.land.surface(t.x,t.z)+.3-(s?t.alt:0))}if(n.quaternion.copy(this.look(this.yaw,this.pitch)),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const a=this.clock,c=(this.low||s?5e-4:.0026)*(1+K(t.speed,0,5)*.4);n.rotateY((Math.sin(a*.9)+.5*Math.sin(a*2.3+1))*c),n.rotateX((Math.sin(a*1.3+2)+.5*Math.sin(a*2.9))*c);const l=wf(t.unit),h=l<1?Math.exp(-l*7)*(Gt[t.unit.defId].reloadTime<.8?.006:.03):0;n.rotateX(h*K(this.fov/40,.3,1))}brushPast(t){const{cam:e,war:n,ridden:s}=this,i=[],r=c=>i.push({...c,far:Math.hypot(c.x-e.position.x,c.z-e.position.z)});this.ride.kind==="car"&&r({id:"car",x:this.car.x,y:this.land.height(this.car.x,this.car.z),z:this.car.z,heading:this.car.heading,man:!1});for(const c of n.seen.values())c.fly||c.man&&c!==s||Math.hypot(c.x-e.position.x,c.z-e.position.z)>cS||r({id:c.id,x:c.x,y:c.y,z:c.z,heading:c.heading,man:c.man,low:c.man&&this.low});const a=(s==null?void 0:s.id)??"car";if(i.sort((c,l)=>+(l.id===a)-+(c.id===a)||c.far-l.far).splice(4),xw(i),!(t<=0)){this.rustling.keep(new Set(i.map(c=>c.id)));for(const c of i){const l=c.id===a?null:new A(c.x,c.y+1,c.z);for(const h of this.rustling.move(c,this.land.plantsNear(c.x,c.z,fw),t))this.ears.rustle(h.sound,h.power,l,!c.man)}}}growGrass(t){var n;const e=Or[this.pacer.step].rich??0;e&&(this.grass??(this.grass=new b2(this.scene,this.land.meadow))),(n=this.grass)==null||n.frame(this.cam,e,t)}draw(){const{renderer:t,scene:e,cam:n}=this,{width:s,height:i}=t.domElement;if(this.finish&&!(this.finishes&&this.finish.fits(s,i))&&(this.finish.dispose(),this.finish=null),!this.finishes)return t.render(e,n);this.finish??(this.finish=new zd(t,s,i)),this.finish.render(e,n,this.weather.density)}get drawn(){const{ms:t}=this.gpu;return`${tm(Rn.mode,Or[this.pacer.step].name)}${t===null?"":` | GPU ${t.toFixed(1)}ms`}`}async findStep(t,e){const n=t.state.units.find(i=>i.id===e)??t.state.buildings.find(i=>i.team===t.state.localPlayerId)??t.state.units[0],s=await em(i=>this.timed(t,i,q((n==null?void 0:n.x)??0),q((n==null?void 0:n.y)??0)));this.root&&(nm(s),Gh(s.step),this.pacer=new Ta(Rn.mode,s.step),this.useStep())}async trial(t){if(this.onTrial=!0,await this.open(t),!this.root)throw new Error("closed");const{x:e,y:n}=t.state.units.at(-1),s=new A;for(const[a,c]of[[14,-20],[22,6],[34,-8]])this.fx.burn(s.set(q(e)+a,this.land.height(q(e)+a,q(n)+c),q(n)+c),2,60,9);this.survey(t,q(e)-45,q(n));for(let a=0;a<120;a++)this.fx.frame(1/30,1,this.cam,a/30,this.weather.density);const i=a=>this.timed(t,a,q(e)-45,q(n)),r=await(yr()?im(i,Mm()):sm(i));if(!this.root||this.renderer.getContext().isContextLost())throw new Error("stopped");return r}survey(t,e,n){const{cam:s,crowd:i,land:r,war:a}=this;s.fov=66,s.updateProjectionMatrix(),s.position.set(e,r.height(e,n)+5,n),s.lookAt(r.width/2,r.height(e,n)+2,r.depth/2),s.updateMatrixWorld(),i.begin(s,window.innerHeight*this.ratio),a.eye.copy(s.position),a.frame(t,0),r.frame(i,this.weather.density,s.position,0),i.end(),this.lightUp()}async timed(t,e,n,s){if(!this.root)return 0;this.pacer.step=e,this.useStep(),this.survey(t,n,s),this.growGrass(400);const i=this.renderer.getContext(),r=new Uint8Array(4),a=()=>i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,r),c=()=>new Promise(g=>{const v=setTimeout(g,250);requestAnimationFrame(()=>(clearTimeout(v),g()))}),l=async(g,v)=>{a();const m=performance.now();let p=0;for(;this.root&&(p<v||performance.now()-m<g*1e3);p++)this.draw(),await c();return this.root&&a(),(performance.now()-m)/Math.max(1,p)},h=!this.warm;this.warm=!0,await l(this.onTrial?h?2:.6:h?.8:.2,2);const u=await l(this.onTrial?1:.4,3);if(!this.root||u>20)return u;const d=[],f=performance.now();for(;d.length<8||d.length<60&&performance.now()-f<250;){const g=performance.now();this.draw(),a(),d.push(performance.now()-g)}return d.sort((g,v)=>g-v),Math.min(u,d[d.length>>1])}startPacing(){this.pacedFor=Rn.mode,this.pacer=this.touch?new Ta(Rn.mode,ba()??0,rm(Rn.mode),0):new Ta(Rn.mode,ba()),this.useStep()}pace(){const t=performance.now(),e=(t-this.pacedAt)/1e3;if(this.pacedAt=t,!(e>2)){if(this.fps+=(1/Math.max(e,.001)-this.fps)*.05,this.pacedFor!==Rn.mode)return this.startPacing();this.glide<1||this.leaving||(this.touch&&this.pacer.step===0&&!this.tooSlow&&Ea.mode!=="on"&&(this.crawls=this.fps<oS?this.crawls+e:0,this.crawls>aS&&(this.tooSlow=!0,this.note("3D runs too slowly on this device. It is switched off when you go back to the map.",12e3))),this.pacer.tell(e,this.fps,this.gpu.ms)&&(Rn.mode==="auto"&&Gh(this.pacer.step),this.useStep()))}}useStep(){var u;const{shadow:t,shadowTo:e,thrift:n,smoke:s,plain:i,hard:r,rich:a,finish:c}=Or[this.pacer.step];ia.value=i?1:0,sa.value=r?1:0,Ls.value=a?1:0,this.land.flora.shadows(!!a),this.finishes=!!c&&zd.works(this.renderer),this.fx.veil(this.finishes),this.gpu.forget(),this.fx.smokeLimit=s,this.crowd.thrift=n,this.crowd.shadowsTo=e+35,this.resize();const l=this.sun.shadow;l.camera.right!==e&&(Object.assign(l.camera,{left:-e,right:e,top:e,bottom:-e}),l.camera.updateProjectionMatrix());const h=Math.min(t,this.renderer.capabilities.maxTextureSize);l.mapSize.x!==h&&(l.mapSize.setScalar(h),(u=l.map)==null||u.dispose(),l.map=null)}drawCockpit(){var s,i;const t=this.ridden,e=!!t&&this.war.hideRidden,n=t?om[t.model]:void 0;if(e&&n&&((s=this.cockpit)==null?void 0:s.name)!==n){const r=(i=this.store.get(n))==null?void 0:i.shapes[0];if(!r){this.war.hideRidden=!1;return}const{map:a}=r.material;this.cockpit&&(this.scene.remove(this.cockpit),this.cockpit.material.dispose()),this.cockpit=new ee(r.geometry,new Ue({map:a,side:Oe,fog:!1,color:"#d6d6d6"})),this.cockpit.name=n,this.cockpit.matrixAutoUpdate=!1,this.cockpit.frustumCulled=!1,this.cockpit.renderOrder=-1,this.scene.add(this.cockpit)}this.cockpit&&(this.cockpit.visible=e)}tiltCockpit(t,e){if(!this.cockpit)return;const n=new A(Math.sin(t.heading),0,Math.cos(t.heading)),s=new He().setFromUnitVectors(cr,n.multiplyScalar(.35*n.dot(t.up)).add(cr).normalize()),i=this.pitch*Math.max(0,Math.cos(this.yaw-t.heading))-$b,r=s.premultiply(e).multiply(new He().setFromEuler(new Ve(0,t.heading,i,"YXZ")));this.cockpit.matrix.compose(this.cam.position,r,new A(1,1,1).multiplyScalar(Pn)).multiply(this.m.makeTranslation(xr(t.unit.defId).seat.clone().negate())),this.cockpit.matrixWorldNeedsUpdate=!0}wheel(){var n,s;if(this.fell||(n=this.bigMap)!=null&&n.isOpen)return{gas:0,turn:0};const t=(s=this.touch)==null?void 0:s.wheel(this.ride.kind==="unit"&&xs(this.riddenKind).tracks);if(t&&(t.gas||t.turn))return t;const e=(...i)=>i.some(r=>this.keys.has(r))?1:0;return{gas:e("w","arrowup")-e("s","arrowdown"),turn:e("a","arrowleft")-e("d","arrowright")}}carMatrix(){const{car:t}=this;return this.war.place(this.m,t.x,this.land.under(t.x,t.z),t.z,t.heading,t.up,1)}drawCar(t){var i;const e=this.ride.kind==="car"&&this.seat==="in"&&!this.fell,n=this.carMatrix();(i=this.cabin)==null||i.frame(n,e,this.car,t);const s=this.store.get("press");s&&!e&&!(this.filming&&this.ride.kind==="car")&&this.crowd.put(s,n,1,{tint:Zb,burnt:kp,run:this.car.run},120,1)}get ridden(){return this.ride.kind==="unit"?this.war.seen.get(this.ride.id)??null:null}look(t,e){return new He().setFromEuler(new Ve(e,t-Math.PI/2,0,"YXZ"))}watchLocked(t,e){if(!this.locked||this.glance||this.clock-this.lookedAt<qb)return;const n=this.middleOf(this.locked),s=this.cam.position,i=1-Math.exp(-e*5);this.yawTo+=Jt(Math.atan2(-(n.z-t.z),n.x-t.x)-this.yawTo)*i,this.pitchTo+=(K(Math.atan2(n.y-s.y,Math.hypot(n.x-s.x,n.z-s.z)),-1.2,.35)-this.pitchTo)*i}followCursor(t){if(!this.loose||!this.cursor||this.glance||this.flying&&(this.locked||this.wheel().turn!==0))return;const e=(a,c)=>Math.sign(a)*Math.max(0,Math.abs(a)-c)/(1-c),n=K(this.fov/62,.2,1),[s,i]=this.flying?[.1,.3]:[.3,.6],r=e(this.cursor.x/window.innerWidth*2-1,s);r&&(this.byKeys=!1),this.yawTo-=(this.flying?r*(.4+.6*Math.abs(r))*2.3:r*1.9)*n*t,this.pitchTo=K(this.pitchTo-e(this.cursor.y/window.innerHeight*2-1,i)*.6*n*t,this.flying?-1.2:-.6,.3)}filmIt(t){if(this.follows===null)return;const e=this.war.seen.get(this.follows);if(!e||e.unit.hp<=0){this.follows=null;return}const n=new A(e.x,e.y+(e.man?1:1.6),e.z).applyMatrix4(new vt().copy(t).invert()).sub(mf);this.yawTo=this.yaw+Jt(Math.atan2(-n.z,n.x)-this.yaw),this.pitchTo=Math.atan2(n.y,Math.hypot(n.x,n.z))}film(t){t!==this.filming&&(this.filming=t,this.follows=null,t&&(this.seat="hatch"),this.fovTo=t?34:66,this.note(t?this.touch?"Camera: two fingers zoom. Tap a tank or soldier to follow it.":"Camera: turn the mouse wheel to zoom. Click a tank or soldier to follow it.":"",7e3),this.refresh())}moveCamera(t){var a,c;const{cam:e}=this,n=1-Math.exp(-t*(this.flying?32:16));this.yaw+=(this.yawTo-this.yaw)*n,this.pitch+=(this.pitchTo-this.pitch)*n;const s=this.soldier?this.throughScope?uS:dS:20;this.fov+=((this.closeUp?Math.min(s,this.fovTo):this.fovTo)-this.fov)*n,e.fov=this.fov;const i=this.ridden;let r=0;if(i!=null&&i.man)this.hull=i.heading,this.followCursor(t),this.walkCamera(i,t);else if(i){const l=Jt(i.heading-this.hull);this.hull=i.heading,this.flying&&(this.byKeys=!this.locked&&(this.byKeys||this.wheel().turn!==0)),this.flying&&this.locked?this.watchLocked(i,t):(this.flying?this.byKeys:!this.closeUp)&&(this.yaw+=l,this.yawTo+=l),this.followCursor(t);const h=this.v.set(i.x,i.y,i.z),u=this.look(this.yaw,this.pitch);if(r=Math.abs(i.speed),this.seat==="chase"&&!this.closeUp){const{back:d,high:f}=xs(i.unit.defId);e.position.set(h.x-Math.cos(this.yaw)*d*Math.cos(this.pitch),h.y+f-Math.sin(this.pitch)*d,h.z+Math.sin(this.yaw)*d*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7)}else if(this.flying){e.position.copy(xr(i.unit.defId).seat).applyMatrix4(i.matrix);const d=new He().slerp(new He().setFromUnitVectors(cr,i.up),.5);u.premultiply(d),this.tiltCockpit(i,d)}else if(i.unit.defId===Jl)e.position.copy(Hb).applyMatrix4(i.matrix);else{const d=(c=(a=this.store.get(i.model))==null?void 0:a.shapes.find(g=>g.part==="turret"))==null?void 0:c.at,f=((d?d.y+1.62:3.1)+(xs(i.unit.defId).above??0))*Pn;e.position.set(d?d.x:0,0,0).applyAxisAngle(cr,i.heading).add(h).addScaledVector(i.up,f)}e.quaternion.copy(u)}else{const{car:l}=this,h=this.carMatrix();if(r=Math.abs(l.speed),this.filming&&this.filmIt(h),this.fell)this.watchItBurn(t);else if(this.seat==="chase"){const u=l.heading+this.yaw,d=8.5;e.position.set(l.x-Math.cos(u)*d*Math.cos(this.pitch),this.land.under(l.x,l.z)+3.4-Math.sin(this.pitch)*d,l.z+Math.sin(u)*d*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7),e.quaternion.copy(this.look(u,this.pitch))}else e.position.copy(this.seat==="in"&&this.cabin?this.cabin.eyes:mf).applyMatrix4(h),e.quaternion.setFromRotationMatrix(h).multiply(this.look(this.yaw,this.pitch))}if(this.kick*=Math.exp(-t*6),!matchMedia("(prefers-reduced-motion: reduce)").matches){const l=this.clock,h=i!=null&&i.man?uc:i?xs(i.unit.defId):td,u=K(this.fov/62,.15,1),d=K(r/8,0,1.4),{hum:f}=h,g=d*h.bump,v=this.fx.jolt**2*.055;this.bumps+=t*(3+r*2.4)*h.beat;const m=t>0?K((r-this.wasSpeed)/t,-14,14):0;this.wasSpeed=r,this.dip+=(m*.0016*h.dip-this.dip)*(1-Math.exp(-t*5)),e.rotateX(this.dip*u),e.position.y+=Math.sin(l*61)*f*.6+(Math.sin(this.bumps)+.6*Math.sin(this.bumps*2.7+1))*g*1.6+Math.sin(l*37)*this.fx.jolt*.07,e.rotateZ((Math.sin(l*43)*(f*.5+v)+Math.sin(this.bumps*.8+2)*g*.5)*u),e.rotateX((Math.sin(l*53+1)*(f*.4+v)+Math.sin(this.bumps*1.3)*g*.45+this.kick*.045)*u),e.rotateY(Math.sin(l*47+3)*v*.8*u);const p=this.war.rattle;p>.02&&(e.position.x+=Math.sin(l*41)*.3*p,e.position.y+=Math.sin(l*34+1)*.36*p,e.position.z+=Math.sin(l*38+2)*.3*p,e.rotateZ(Math.sin(l*29)*.075*p*u),e.rotateX(Math.sin(l*36+1)*.045*p*u),e.rotateY(Math.sin(l*32+2)*.045*p*u))}this.glideCamera(t),e.near=this.seat==="in"&&!i||i!=null&&i.man||this.war.hideRidden?.05:.12,e.updateProjectionMatrix(),e.updateMatrixWorld()}glideCamera(t){this.leaving?this.glide=Math.max(0,this.glide-t/Qb):this.glide<1&&(this.glide=Math.min(1,this.glide+t/Jb));const{cam:e}=this;if(this.byMap)return this.glideToMap();if(this.glide>=1)return;const n=this.glide*this.glide*(3-2*this.glide),{x:s,z:i}=this.ridden??this.car,r=this.v.set(s,this.land.height(s,i)+62,i+50),a=new He().setFromEuler(new Ve(-Math.atan2(62,50),0,0));e.quaternion.copy(a.slerp(e.quaternion,n)),e.position.lerpVectors(r,e.position,n)}glideToMap(){const{cam:t,from:e}=this,n=this.root.style,s=this.scene.fog;if(this.glide>=1&&!this.leaving){this.byMap=!1,t.clearViewOffset(),n.opacity="",s.density=this.weather.density;return}const i=1-this.glide,r=i*i*(3-2*i);this.leaving||(e.at.copy(t.position),e.turn.copy(t.quaternion),e.fov=t.fov,{x:e.x,z:e.z}=this.ridden??this.car);const a=K((i-.6)/.4,0,1);if(this.root.classList.toggle("leaves",this.leaving||i>.4),n.opacity=String(1-a*a*(3-2*a)),s.density=this.weather.density*(1-r),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const{x:c,z:l}=e,h=this.host.onScreen({x:c*jt,y:l*jt}),[u,d]=[window.innerWidth,window.innerHeight],f=d/(2*Math.tan(gf*Math.PI/360)*h.perUnit*jt),g=Math.asin(xm),v=this.v.set(c,this.land.height(c,l),l),m=Math.max(1.5,f/Math.max(4,e.at.distanceTo(v)));v.y+=Math.sin(g)*f,v.z+=Math.cos(g)*f,t.position.lerpVectors(e.at,v,(m**r-1)/(m-1)),t.quaternion.slerpQuaternions(e.turn,new He().setFromEuler(new Ve(-g,0,0)),Math.min(1,r*1.25)),t.fov=e.fov+(gf-e.fov)*r,t.setViewOffset(u,d,(u/2-h.x)*r,(d/2-h.y)*r,u,d)}lightUp(){const{cam:t,sun:e}=this;t.getWorldDirection(this.v);const n=Math.hypot(this.v.x,this.v.z)||1,s=Math.round((t.position.x+this.v.x/n*40)/6)*6,i=Math.round((t.position.z+this.v.z/n*40)/6)*6;e.target.position.set(s,this.land.height(s,i),i),e.position.copy(e.target.position).addScaledVector(Os,160)}listenIn(t,e){const n=this.ridden,{gas:s}=this.wheel();let i=0,r=0;this.v.set(1,0,0).applyQuaternion(this.cam.quaternion);for(const a of this.fx.fires){const c=a.size*2/(1+(a.far/8)**2.6);i+=c,r+=c*((a.p.x-this.cam.position.x)*this.v.x+(a.p.z-this.cam.position.z)*this.v.z)/Math.max(3,a.far)}this.ears.frame({at:this.cam.position,turn:this.cam.quaternion,speed:n?n.speed:this.car.speed,gas:s!==0||this.flying&&this.keys.has("e")||!!n&&!this.driving&&Math.abs(n.speed)>1,feel:n!=null&&n.man?uc:n?xs(n.unit.defId):td,plane:this.war.planeNear,rain:this.weather.rains,sirens:this.war.bystanders.sirens,rotors:this.war.rotorsTurning(),cabin:!n&&this.seat==="in"&&!this.fell,turning:!!n&&!n.man&&Math.abs(Jt(-n.unit.turretAngle-(n.turret+n.heading)))>.05,other:this.war.nearestVehicle(this.cam.position),fire:i,fireSide:i>.01?K(r/i,-1,1):0,water:this.fx.jets.reduce((a,c)=>Math.max(a,1/(1+(c.from.distanceTo(this.cam.position)/9)**2)),0),quiet:e===0||this.leaving&&this.glide<.45},t)}rayAt(t,e){return this.ray.setFromCamera(new Ct(t/window.innerWidth*2-1,1-e/window.innerHeight*2),this.cam),this.ray.ray}groundOn(t,e,n){const s=new A;let i=e;for(let r=e;r<n;r+=Math.max(.6,r*.02)){if(t.at(r,s),s.y<this.land.height(s.x,s.z)){let[a,c]=[i,r];for(let l=0;l<12;l++){const h=(a+c)/2;t.at(h,s),s.y<this.land.height(s.x,s.z)?c=h:a=h}return t.at(c,s)}i=r}return null}boxOf(t){const[e,n]=[q(t.x),q(t.y)];return{x:e,z:n,y:this.land.height(e,n),w:q(t.tileW*14),d:q(t.tileH*14),h:t.tileW>1?5.5:2.6}}hitBy(t,e,n,s=5,i=!1){const r=this.sim,c={p:this.groundOn(t,s,e)??t.at(e,new A),target:null};let l=t.origin.distanceTo(c.p)+5;const h=new A;for(const u of this.war.seen.values()){if(u.id===this.war.riding||u.unit.hp<=0)continue;h.set(u.x,u.y+(u.man?.9:1.3),u.z);const d=this.v.subVectors(h,t.origin).dot(t.direction);if(!(d<s||d>l)){if(i&&u.man){const f=!u.unit.driven&&(u.unit.stillFor??0)>=1&&!!Gt[u.unit.defId].hides&&u.alt<.3,[g,v]=f?[.2,.3]:[.5,1.6],[m,p]=[new A(u.x,u.y+g,u.z),new A(u.x,u.y+v,u.z)];if(Math.sqrt(t.distanceSqToSegment(m,p))>(f?.45:.42)+d*n)continue}else if(Math.sqrt(t.distanceSqToPoint(h))>(u.man?.9:2.4)+d*n)continue;l=d,c.p.copy(h),c.target=u.unit}}for(const u of r.state.buildings){if(!r.isBuildingInSight(u))continue;const d=this.boxOf(u),f=Math.hypot(d.x-t.origin.x,d.z-t.origin.z);if(!(f>l+12)){for(let g=Math.max(s,f-9);g<f+9&&g<l;g+=.5)if(t.at(g,h),!(Math.abs(h.x-d.x)>d.w||Math.abs(h.z-d.z)>d.d||h.y>d.y+d.h||h.y<d.y-1)){l=g,c.p.copy(h),c.target=u;break}}}return c}aim(){var i;const t=this.ridden;if(!t)return;if(((i=this.locked)==null?void 0:i.kind)==="unit"&&!this.isInView(this.war.seen.get(this.locked.id)??t)||(this.lostSince=this.clock),this.locked&&(!this.canLock(this.locked)||this.clock-this.lostSince>Yb)){const r=this.locked.hp<=0;this.locked=null,this.say(`${r?"Target destroyed":"You lost sight of the target"}. ${this.flying?"The nose follows your view again":this.touch?"Your finger moves the cannon again":"The mouse moves the cannon again"}.`,3e3)}if(this.marked=this.flying&&!this.locked&&!this.glance?this.foeNear(this.aimAt()):null,this.locked){this.sight={p:this.middleOf(this.locked),target:this.locked};return}const n=this.glance;if(n){const r=t.heading+n.yaw;this.sight={p:new A(t.x+Math.cos(r)*n.far,t.y+n.up,t.z-Math.sin(r)*n.far),target:n.sight.target};return}const s=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2};t.man?this.sight=this.hitBy(this.rayAt(s.x,s.y),Fo,.002,this.inEyes?1:5,!0):this.sight=this.hitBy(this.rayAt(s.x,s.y),Fo,.004,this.seat==="chase"?15:5)}aimAt(){return this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2}}foeNear(t){const e=this.sim,n=this.cam.position;let s=null,i=Math.max(60,window.innerHeight*(this.touch?.16:.11));const r=(a,c)=>{if(!e.canAttack(e.state.localPlayerId,a.team)||a.hp<=0)return;const l=this.middleOf(a);if(l.distanceTo(n)>Fo)return;const h=this.onScreen(l),u=h?Math.hypot(h.x-t.x,h.y-t.y)*c:1/0;if(u>=i||!this.canLock(a))return;const d=a.kind==="unit"?this.war.seen.get(a.id):null;d&&!this.isInView(d)||(i=u,s=a)};for(const a of this.war.seen.values())r(a.unit,1);for(const a of e.state.buildings)r(a,1.5);return s}middleOf(t){const e=t.kind==="unit"?this.war.seen.get(t.id):null;if(e)return new A(e.x,e.y+(e.man?.9:1.3),e.z);const n=t.kind==="building"?this.boxOf(t):null;return n?new A(n.x,n.y+n.h/2,n.z):this.sight.p}canLock(t){const e=this.sim;return t.hp<=0||!e.canAttack(e.state.localPlayerId,t.team)?!1:t.kind==="building"?e.state.buildings.includes(t)&&e.isBuildingInSight(t):this.war.seen.has(t.id)}startGlance(){const t=this.ridden;if(!t)return;const{p:e}=this.sight;this.glance={since:this.clock,turned:0,yaw:Jt(Math.atan2(-(e.z-t.z),e.x-t.x)-t.heading),pitch:this.pitchTo,far:Math.hypot(e.x-t.x,e.z-t.z),up:e.y-t.y,sight:this.sight}}endGlance(){const[t,e]=[this.glance,this.ridden];if(this.glance=null,!(!t||!e)){if(this.clock-t.since>sS||t.turned>40){if(this.locked)return;this.yawTo=this.yaw+Jt(e.heading+t.yaw-this.yaw),this.pitchTo=t.pitch;return}this.lockAt(this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2})}}lockAt(t){const e=this.flying?this.foeNear(t):this.hitBy(this.rayAt(t.x,t.y),Fo,this.touch?.04:.02,this.seat==="chase"?15:5).target,n=e&&this.canLock(e)?e:null;if(this.flying){const s=this.touch?"Tap":"Right click or T";n?this.note(`Locked on. The nose and the view follow it, ${this.touch?"the left thumb circles":"A and D circle"} around it. ${s}${this.touch?" beside it":" on free ground"} lets go.`,4500):this.note(this.locked?"The nose follows your view again.":`No enemy near the aim. ${this.touch?"Tap an enemy":"Bring the aim close to one, until it is marked, and right click or press T"}.`,3e3),n!==this.locked&&(this.lockedAt=this.clock),this.lookedAt=-9}else this.touch?this.say(n?"Locked. The cannon follows this enemy, and you can look around. Tap beside it to let go.":this.locked?"Your finger moves the cannon again.":"Tap an enemy to lock the cannon on it.",4e3):!n&&!this.locked?this.say("Right click on an enemy to lock the cannon on it. Hold the right button to look around.",4e3):n?this.say("Locked. The cannon follows this enemy, and you can look around. Right click beside it to let go.",4500):this.say("The mouse moves the cannon again.",2500);this.locked=n}mine(t){return!this.host.watching()&&this.sim.canCommandUnit(this.sim.state.localPlayerId,t)&&t.hp>0}select(t,e){const{state:n}=this.sim,s=e&&t.every(r=>r.selected);if(!e){for(const r of n.units)r.selected=!1;for(const r of n.buildings)r.selected=!1}for(const r of t)r.selected=!s;this.choseHere=this.selected().length>0,t.length&&!s&&(we.selected=!1),this.refresh();const i=n.units.filter(r=>r.selected).length;i&&this.note(`${i} selected. ${this.ride.kind==="car"?"Click the ground to send them.":this.touch?"Aim, and press Send here.":`Press ${this.flying?"R":"E"} to send them where you aim.`}`,3e3)}selected(){var t;return((t=this.sim)==null?void 0:t.state.units.filter(e=>e.selected&&this.mine(e)))??[]}selectAll(t){const e=this.war.riding;this.select(this.sim.state.units.filter(n=>{var s,i;return this.mine(n)&&n.id!==e&&!((s=Gt[n.defId])!=null&&s.isHarvester)&&((i=Gt[n.defId])==null?void 0:i.category)==="infantry"===t}),!1)}send(t){const e=this.selected();if(e.length===0)return;const n=this.sim,s=t.target&&n.canAttack(n.state.localPlayerId,t.target.team)?t.target:null;this.host.orderTo(t.p.x*jt,t.p.z*jt,(s==null?void 0:s.id)??null),this.flags.push({p:t.p.clone(),t:0,foe:!!s}),this.note(s?"Attacking":e.length===1?"On the way":`All ${e.length} are on the way`,1800)}click(t){const e=this.hitBy(this.rayAt(t.clientX,t.clientY),420,this.filming||this.touch?.03:.012,this.ride.kind==="car"&&this.seat==="chase"?10:3),n=e.target;if(this.filming){this.follows=(n==null?void 0:n.kind)==="unit"?n.id:null,(n==null?void 0:n.kind)==="unit"&&this.note(`The camera follows the ${Gt[n.defId].shortName}. ${this.touch?"Move a finger":"Drag the mouse"} to let go.`,4e3);return}(n==null?void 0:n.kind)==="unit"&&this.mine(n)?this.select([n],t.shiftKey):this.selected().length&&this.send(e)}canBoard(t){return this.host.mayDrive()&&Sa(t)&&this.mine(t)&&t.team===this.sim.state.localPlayerId&&!!this.store.get(fr(t))}boardable(){const t=this.selected().find(s=>this.canBoard(s));if(t)return t;let e=null,n=1/0;for(const s of this.sim.state.units){if(!this.canBoard(s)||Gt[s.defId].visualType==="artillery"||Gt[s.defId].category==="infantry")continue;const i=Math.hypot(q(s.x)-this.cam.position.x,q(s.y)-this.cam.position.z);i<n&&([e,n]=[s,i])}return e}board(t){var s;this.leaveUnit(),this.fell=null,this.film(!1),this.ride={kind:"unit",id:t.id},this.choseHere=!1,t.selected=!1;const e=Gt[t.defId].category==="infantry",n=$c(t.defId);this.seat=e||n?"hatch":"chase",this.low=!1,this.tall=No,this.hurt=0,this.fovTo=66,this.cursor=null,this.hull=((s=this.war.seen.get(t.id))==null?void 0:s.heading)??-t.angle,this.yaw=this.yawTo=-t.turretAngle,this.pitch=this.pitchTo=-.05,this.driving=!0,this.lastDrive=this.levers="",this.noseTo=t.angle,this.byKeys=n,this.lookedAt=-9,this.glide===1&&this.changeSeat(),this.lockTries=0,this.loose=!0,this.holdMouse(),this.touch&&e?this.note(`You are the ${li(t)}. The left thumb walks, pushed to the edge you run. Move a finger over the picture to aim. ${Gt[t.defId].specialist==="commando"?"You can swim, but not shoot in the water. Charge is for a vehicle near you.":"Lie down to hide better."}`,9e3):this.touch&&n?this.note("Push the left thumb up to take off and fly. Up and Down change the height. Move a finger over the picture to aim, and tap an enemy to lock on it.",1e4):e?this.note(`You are the ${li(t)}. W A S D walks, with Shift you run. The mouse aims, a click fires. C lies down to crawl. ${Gt[t.defId].specialist==="commando"?"You can swim, but not shoot in the water. F throws a charge at a vehicle near you.":`Hold the right button to ${Bo(t)?"look through the scope":"aim closely"}.`}`,9e3):n?this.note("Press W to take off and fly, A and D for turns. E goes up, Q goes down. Space fires the rockets, F the machine gun. T locks on the marked enemy.",1e4):this.touch?this.say(`The left thumb drives the ${Gt[t.defId].shortName}. Move a finger over the picture to move the cannon. Tap an enemy to lock the cannon on it.`,9e3):this.say(`Arrow keys drive the ${Gt[t.defId].shortName}. The mouse moves the cannon. Click or Space fires it, F fires the machine gun. Right click locks the cannon on an enemy.`,9e3),this.refresh()}changeSeat(){this.leaving||(this.glide=.35,this.byMap=!1)}leaveDriving(){this.driving&&this.ride.kind==="unit"&&this.sim&&this.host.command({type:"drive",team:this.sim.state.localPlayerId,unitId:this.ride.id,off:!0}),this.driving=!1}leaveUnit(){this.ride.kind!=="unit"||!this.sim||(this.pilot.stop(),this.leaveDriving(),this.gun={fire:!1,mg:!1},this.trigger=this.low=!1,this.locked=this.glance=null,this.closeUp=this.aims=!1)}toCar(){this.leaveUnit(),this.ride={kind:"car"},this.sitInCar(),this.freeMouse(),this.note(""),this.changeSeat(),this.refresh()}sitInCar(){this.filming=this.closeUp=this.aims=!1,this.follows=null,this.seat="in",this.fov=this.fovTo=66,this.yaw=this.yawTo=0,this.pitch=this.pitchTo=Kb()}lostTank(){var n,s,i;const t=this.ridden,{yaw:e}=this;if(this.driving=!1,this.toCar(),t&&!this.leaving){if(this.fell={at:new A(t.x,t.fly?this.land.height(t.x,t.z):t.y,t.z),yaw:e,t:0,near:t.man},this.glide=1,this.war.rattle=t.man?.25:1.3,t.man)return this.note(`Your ${li(t.unit)} has fallen.`,Wc*1e3);const r=(s=(n=this.sim.state.wrecks.filter(c=>{var l;return((l=c.kept)==null?void 0:l.general)&&c.kept.team===this.sim.state.localPlayerId}).pop())==null?void 0:n.kept)==null?void 0:s.paid,a=r?` Losing the General cost you $${r.toLocaleString("en-US")}.`:"";this.note(`Your ${(((i=jo[t.unit.defId])==null?void 0:i.it)??"Tank").toLowerCase()} was destroyed.${a} ${t.fly?"":"Its wreck stays here until the battle ends."}`.trim(),Wc*1e3)}else this.backInCar()}backInCar(){this.fell=null,this.changeSeat(),this.note("You are back in the press car, where you left it.",5e3)}watchItBurn(t){const e=this.fell;e.t+=t;const n=e.yaw+e.t*.16,s=e.near?.42:1,i=(13+e.t*1.3)*s,{cam:r}=this;r.position.set(e.at.x-Math.cos(n)*i,e.at.y+(4.6+e.t*.35)*s,e.at.z+Math.sin(n)*i),r.position.y=Math.max(r.position.y,this.land.height(r.position.x,r.position.z)+.9),r.up.copy(cr),r.lookAt(e.at.x,e.at.y+(e.near?.4:2.6),e.at.z),e.t>Wc&&this.backInCar()}nose(){const t=this.ridden;return this.locked&&t?this.noseTo=Math.atan2(this.sight.p.z-t.z,this.sight.p.x-t.x):this.glance||(this.noseTo=-Jt(this.yawTo)),this.noseTo}aimPoint(){const{p:t,target:e}=this.sight,n=this.soldier;return!n||e||Math.hypot(t.x-n.x,t.z-n.z)>8?t:new A(n.x+Math.cos(this.yaw)*8,t.y,n.z-Math.sin(this.yaw)*8)}steering(t,e){const{gas:n,turn:s}=this.wheel(),i=e.state.units.find(r=>r.id===t);if(!i)return{gas:n,turn:-s};if((n||s)&&this.pilot.stop(),this.pilot.goal){const r=this.pilot.steer(e,i,!!this.locked);return typeof r!="string"?r:(this.pilot.stop(),this.note(r==="there"?"You are there.":"The way is closed. An arrow key gives you the wheel.",2500),{gas:0,turn:0})}return i.air?{gas:n,turn:-s}:(Math.abs(this.clock-this.around.at)>.25&&(this.around={list:cp(e,i),at:this.clock}),lp(i,{gas:n,turn:-s},this.around.list))}mapHint(){return!this.flying||!this.driving?"":this.pilot.goal?"Flying there":this.held?"Esc, then click: fly there":"Click: fly there"}driveTo(t){var r;const e=this.sim,n=this.ride.kind==="unit"?e.state.units.find(a=>this.ride.kind==="unit"&&a.id===this.ride.id):void 0;if(this.selected().length&&(!n||this.choseHere)){const a=new A(q(t.x),0,q(t.y));return a.y=this.land.height(a.x,a.z),this.send({p:a,target:null}),!0}const s=this.touch?"The left thumb gives":"An arrow key gives",i=(a,c,l)=>this.note(c?l==="trench"?`Trenches close the way, so ${a.toLowerCase()} climbs through one.`:l==="thing"?`There is no free way around everything. ${a} squeezes through.`:`${a} drives there around everything in the way. ${s} you the wheel.`:`${a} finds no way there.`,4e3);if(n&&this.driving){const a=this.pilot.start(e,n,t);Gt[n.defId].category==="infantry"?this.note(a?"You walk there. W A S D takes over.":"There is no way there.",3500):n.air?(this.locked||(this.yawTo=this.yaw+Jt(-n.angle-this.yaw)),this.note(`The helicopter flies there${this.locked?", with the nose on the enemy":""}. W A S D takes over.`,3500)):i(`The ${(((r=jo[n.defId])==null?void 0:r.it)??"Tank").toLowerCase()}`,a,this.pilot.through)}else if(this.ride.kind==="car")we.send(t.x,t.y),i("The press car",we.underWay,we.through);else return!1;return!0}steerUnit(){var m,p;const{ride:t,sim:e}=this;if(t.kind!=="unit"||!this.driving||!e||this.glide<1)return;let{gas:n,turn:s}=this.steering(t.id,e);const{target:i}=this.sight,r=this.aimPoint(),{man:a}=this.ridden??{man:!1};a&&(n||s)&&!this.pilot.goal&&(this.keys.has("shift")?this.closeUp=this.aims:!this.low&&!((m=this.touch)!=null&&m.far)&&([n,s]=[n*_f,s*_f])),(a||this.touch||this.flying)&&this.trigger&&(this.gun.fire=!this.flying||(((p=this.ridden)==null?void 0:p.unit.cooldown)??0)<.1);const c={type:"drive",team:e.state.localPlayerId,unitId:t.id,gas:n,turn:s,x:Math.round(r.x*jt),y:Math.round(r.z*jt),targetId:i&&e.canAttack(e.state.localPlayerId,i.team)?i.id:null,fire:this.gun.fire,mg:this.gun.mg,...a&&{low:this.low}};if(this.flying){const x=S=>this.keys.has(S)?1:0;this.pilot.goal!==null&&!this.locked&&(this.byKeys=!0);const _=this.locked?s:0,w=Math.round(this.nose()*500)/500;Object.assign(c,{lift:x("e")-x("q")||this.liftBy,side:_},this.byKeys?{}:{turn:0,heading:w})}const l=`${c.gas},${c.turn},${c.lift},${c.side},${c.mg}`,{isOnline:h,paused:u}=e.state;if(h&&u)return;const d=JSON.stringify(c),f=this.gun.fire&&!this.trigger||l!==this.levers,g=this.clock-this.driveAt,v=h?nS:this.flying?eS:tS;(d===this.lastDrive?g<(h?iS:1)||u:!f&&g<v)||(this.lastDrive=d,this.levers=l,this.driveAt=this.clock,this.host.command(c),this.gun.fire=!1)}onScreen(t){return this.v.copy(t).project(this.cam),this.v.z<1?{x:(this.v.x+1)*window.innerWidth/2,y:(1-this.v.y)*window.innerHeight/2}:null}placePlates(t){let e=0;const n=(s,i,r,a,c)=>{var f,g;const l=this.cam.position.distanceTo(this.v.set(s,i,r));if(l>Xc||this.root.classList.contains("clean"))return;const h=(f=this.plates)[e]??(f[e]=this.makePlate());e++;const u=h.material,d=(c?(g=this.rankArt)[c]??(g[c]=yf(c)):this.plateArt)[a];u.map!==d&&(u.map=d),h.scale.set(c?_m/50:1,c?ym/18:1,1),u.opacity=K((Xc-l)/(Xc-Vb),0,1),h.position.copy(this.v),h.quaternion.copy(this.cam.quaternion),h.visible=!0};for(const{general:s,known:i,seen:r}of this.war.hulks.values())s&&(i||t.isPointInSight(r.x*jt,r.z*jt))&&n(r.x,this.land.height(r.x,r.z)+4.6,r.z,"lost",mS[r.model]??null);for(const s of this.war.seen.values()){const i=s.man||s.id===this.war.riding||s.matrix.elements[15]===0?null:am(s.unit);i&&n(s.x,s.y+(Yc(s.unit.defId)?5.6:4.8),s.z,i,Cf(s.unit.defId))}for(;e<this.plates.length;e++)this.plates[e].visible=!1;this.screwOnPlates()}placeNames(t){var n,s,i;let e=0;for(const r of this.root.classList.contains("clean")?[]:cm(t)){const[a,c]=[q(r.x),q(r.y)],l=lm(r.name,r.color),h=(n=this.baseNames)[e]??(n[e]=this.makeName());e++;const u=h.material;if(((s=u.map)==null?void 0:s.image)!==l){const g=new an(l);g.colorSpace=Te,(i=u.map)==null||i.dispose(),u.map=g,u.needsUpdate=!0}const d=Math.hypot(this.cam.position.x-a,this.cam.position.z-c),f=K(d*.055,3.5,22);h.position.set(a,this.land.height(a,c)+Wb+f/2,c),h.quaternion.copy(this.cam.quaternion),h.scale.set(f*l.width/l.height,f,1),u.opacity=(r.remembered?.45:.75)*at(d,pf,pf+20),h.visible=u.opacity>0}for(;e<this.baseNames.length;e++)this.baseNames[e].visible=!1}makeName(){const t=new ee(new en(1,1),new Ue({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}screwOnPlates(){let t=0;for(const e of this.war.seen.values()){const n=!e.man&&!e.fly&&hm(e.unit)&&!Yc(e.unit.defId)&&!(e.id===this.war.riding&&this.war.hideRidden)&&this.store.get(e.model);if(!n||e.matrix.elements[15]===0)continue;let s=this.backs.get(e.model);s||this.backs.set(e.model,s=vS(n));let i=this.backPlates[t];i||(i=this.backPlates[t]=new ee(new en(1.05,.38).rotateY(-Math.PI/2),new Pe({map:this.plateArt.driven,emissive:"#ffffff",emissiveMap:this.plateArt.driven,emissiveIntensity:.25,alphaTest:.5})),i.matrixAutoUpdate=!1,i.frustumCulled=!1,this.scene.add(i)),t++,i.matrix.copy(e.matrix).multiply(this.m.makeTranslation(s.x,s.y,s.z)),i.visible=!0}for(;t<this.backPlates.length;t++)this.backPlates[t].visible=!1}makePlate(){const t=new ee(new en(3.2,1.15),new Ue({map:this.plateArt.driven,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}drawBars(t){let e=0,n=0;const s=t.getVisionTeam(),i=new A,{bars:r,points:a,cam:c}=this,l=2*Math.tan(c.fov*Math.PI/360)/window.innerHeight,[h,u]=[new A(1,0,0).applyQuaternion(c.quaternion),new A(0,1,0).applyQuaternion(c.quaternion)],d=c.getWorldDirection(new A);if(!this.root.classList.contains("clean"))for(const f of this.war.seen.values()){if(e>ko-2)break;const g=c.position.distanceTo(i.set(f.x,f.y+(f.man?2.3:3.6),f.z));if(f.id===this.war.riding||g>260)continue;const{unit:v}=f,m=t.canAttack(s,v.team);if(!v.selected&&g>=130||!v.selected&&!m&&v.hp>=v.maxHp)continue;const p=this.v.subVectors(i,c.position).dot(d);if(p<1||!this.isInView(f))continue;const x=l*p,y=K(900/g,14,f.man?34:64),_=K(v.hp/v.maxHp,0,1),w=(S,C,P,b,E,I)=>{this.m.compose(this.v.copy(i).addScaledVector(h,S*x).addScaledVector(u,C*x).addScaledVector(d,-I),c.quaternion,new A(P*x,b*x,1)),r.setMatrixAt(e,this.m),r.setColorAt(e++,this.shade.set(E))};w(0,0,y+2,5,"#0b0f16",0),w(-y*(1-_)/2,0,Math.max(.5,y*_),3,m?"#ff6a4d":_>.5?"#7fd66b":"#f2b33d",.02+p*.002),!(!v.selected||n>=ko)&&(this.m.compose(this.v.copy(i).addScaledVector(u,4*x),c.quaternion,new A(x,x,1)),a.setMatrixAt(n++,this.m))}r.count=e,a.count=n,r.instanceMatrix.needsUpdate=a.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}isInView(t){let e=this.clear.get(t.id);return(!e||this.clock>e.until)&&(e={until:this.clock+.15+Math.random()*.1,clear:this.isClear(new A(t.x,t.y+(t.man?1.4:1.9),t.z))},this.clear.set(t.id,e)),e.clear}isClear(t){const e=this.cam.position,n=e.distanceTo(t),s=new pa(e.clone(),t.clone().sub(e).normalize());if(this.groundOn(s,1,n-1.5))return!1;const i=new yi,r=new A;for(const a of this.sim.state.buildings){if(!this.sim.isBuildingInSight(a))continue;const c=this.boxOf(a);if(i.min.set(c.x-c.w*.8,c.y-1,c.z-c.d*.8),i.max.set(c.x+c.w*.8,c.y+c.h*.7,c.z+c.d*.8),!(i.containsPoint(e)||i.containsPoint(t))&&s.intersectBox(i,r)&&e.distanceTo(r)<n-1)return!1}return!0}drawMarks(t){const{marks:e}=this;if(e.clearRect(0,0,window.innerWidth,window.innerHeight),this.root.classList.contains("clean"))return;const n=new A;this.flags=this.flags.filter(s=>(s.t+=1/60)<1.6);for(const s of this.flags){e.strokeStyle=s.foe?"#ff5a3c":"#9be23c",e.lineWidth=3,e.globalAlpha=K(1.6-s.t,0,1),e.beginPath();const i=2.2+2*Math.exp(-s.t*4);for(let r=0;r<=24;r++){const[a,c]=[s.p.x+Math.cos(r/24*6.2832)*i,s.p.z+Math.sin(r/24*6.2832)*i],l=this.onScreen(n.set(a,this.land.height(a,c)+.15,c));l&&e.lineTo(l.x,l.y)}e.stroke(),e.globalAlpha=1}this.drawSight(t),this.drawLock(e),this.filming&&(this.$(".v-finder span").textContent=`Camera  ${(Math.tan(.576)/Math.tan(this.fov*Math.PI/360)).toFixed(1)}x`)}drawLock(t){var x,y;const e=this.locked??this.marked,n=this.ridden;if(!e||!n||!this.flying||this.leaving||this.glide<1)return;const s=!!this.locked,i=this.middleOf(e),r=Math.hypot(i.x-n.x,i.z-n.z),a=Math.abs(Jt(Math.atan2(-(i.z-n.z),i.x-n.x)-n.heading)),c=e.kind==="unit"?li(e):((x=um[e.defId])==null?void 0:x.name)??"Building",l=this.clock-this.lockedAt,h=r*jt>Gt[n.unit.defId].range*dm,[u,d]=[window.innerWidth,window.innerHeight],f=this.onScreen(i),g=s?"#ff5a3c":"#ffd166",v=this.touch?"Fire":"Space fires",m=s?l<.6||a>Aa.rockets?"Locking":(((y=n.unit.air)==null?void 0:y.rockets)??0)<1?"Locked, no rockets left":h?"Locked, fly closer":`Locked, ${v}`:this.touch?"Tap to lock":"T or right click locks",p=(_,w,S,C)=>{t.font=`${C?700:600} ${C?15:13}px Inter, system-ui, sans-serif`,t.lineWidth=3,t.strokeStyle="rgba(0,0,0,0.75)",t.strokeText(_,w,S),t.fillStyle=C?g:"#fff",t.fillText(_,w,S)};if(t.save(),t.textAlign="center",t.lineJoin="round",f&&f.x>20&&f.x<u-20&&f.y>20&&f.y<d-20){const _=(e.kind==="building"?5.5:Gt[e.defId].category==="infantry"?1.6:3.4)*d/(2*Math.tan(this.fov*Math.PI/360)*Math.max(4,this.cam.position.distanceTo(i))),w=K(_,20,d*.2)+(s?46*Math.exp(-l*7):0),S=w*.45,C=()=>{t.beginPath();for(const[P,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.moveTo(f.x+P*w,f.y+b*(w-S)),t.lineTo(f.x+P*w,f.y+b*w),t.lineTo(f.x+P*(w-S),f.y+b*w);t.stroke()};t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=s?6:4,C(),t.strokeStyle=g,t.lineWidth=s?3:2,C(),p(m,f.x,f.y-w-9,!0),p(`${c}, ${Math.round(r)} m`,f.x,f.y+w+18,!1)}else if(s){const _=this.v.copy(i).applyMatrix4(this.cam.matrixWorldInverse),w=_.z>0&&Math.abs(_.x)<.01?0:Math.atan2(_.z>0?0:-_.y,_.x),[S,C]=[u/2+Math.cos(w)*u*.3,d/2+Math.sin(w)*d*.3];t.translate(S,C),t.rotate(w),t.beginPath(),t.moveTo(26,0),t.lineTo(-10,-18),t.lineTo(-2,0),t.lineTo(-10,18),t.closePath(),t.lineWidth=5,t.strokeStyle="rgba(0,0,0,0.7)",t.stroke(),t.fillStyle=g,t.fill(),t.rotate(-w),p("Locked",0,42,!0),p(`${c}, ${Math.round(r)} m`,0,60,!1)}t.restore()}drawSight(t){var x,y;const e=this.ridden,[n,s]=[this.$(".v-aim"),this.$(".v-bore")],i=!!e&&!this.held&&!this.loose,r=this.throughScope&&this.fov<24&&!this.leaving;this.$(".v-scope").hidden=!r,this.root.classList.toggle("scoped",r),this.root.classList.toggle("on-foot",!!(e!=null&&e.man)),r&&!Mf()&&gS(),this.$(".v-tip").hidden=!(e!=null&&e.man)||!Bo(e.unit)||this.closeUp||i||!!this.leaving||Mf(),this.$(".v-hurt").style.opacity=e!=null&&e.man?String(K(this.hurt,0,.9)):"0";const a=this.flying&&!!this.locked;if(n.hidden=!e||i||r||a,s.hidden=!e||i||e.man||a,this.$(".v-free").hidden=!i||!!this.leaving,this.root.classList.toggle("free",i),e&&this.$(".v-arms").hidden&&requestAnimationFrame(()=>this.root&&this.placeState()),this.$(".v-arms").hidden=!e,this.$(".v-lie").hidden=!e||e.man,e||(this.$(".v-airtip").hidden=!0),!e)return;const c=(_,w)=>{const S=this.onScreen(w);_.style.visibility=S?"":"hidden",S&&(_.style.left=`${S.x}px`,_.style.top=`${S.y}px`)};c(n,this.sight.p);const{unit:l}=e,h=new A,u=this.war.muzzle(e,new A,h),d=Math.abs(Jt(Math.atan2(-(this.sight.p.z-e.z),this.sight.p.x-e.x)-e.heading)),f=this.flying&&d<=Aa.rockets;c(s,f?this.sight.p:u.addScaledVector(h,u.distanceTo(this.sight.p))),this.$(".v-lie").hidden=this.flying;const g=this.noteUntil||this.leaving?"":this.airTip(t,l),v=this.$(".v-airtip");v.hidden=!g,v.textContent!==g&&(v.textContent=g);const m=this.$(".v-air");if(m.hidden=!l.air,l.air&&e.fly){const _=`Machine gun ${Math.floor(l.air.rounds)} of ${Br.rounds}
Height ${Math.round(e.fly.up)} m, speed ${Math.round(Math.hypot(e.fly.vx,e.fly.vz)*3.6)} km/h`;m.textContent!==_&&(m.textContent=_)}n.classList.toggle("locked",!!this.locked),n.classList.toggle("wait",l.cooldown>0||this.flying&&(d>Aa.rockets||(((x=l.air)==null?void 0:x.rockets)??0)<1)),n.classList.toggle("foe",!!this.sight.target&&t.canAttack(t.state.localPlayerId,this.sight.target.team));const p=Gt[l.defId];if(this.$(".v-name").textContent=li(l),this.$(".v-meter.load i").style.transform=`scaleX(${K(1-l.cooldown/p.reloadTime,0,1)})`,this.$(".v-meter.armour i").style.transform=`scaleX(${K(l.hp/l.maxHp,0,1)})`,this.$(".v-hides").hidden=!e.man,e.man)return this.tellSoldier(e,t);this.$(".v-gun").textContent=l.air?`Rockets ${Math.floor(l.air.rockets)} of ${Br.rockets}`:this.inJeep?"Missile":((y=jo[this.riddenKind])==null?void 0:y.gun)??"Cannon",this.$(".v-health").textContent=`Armour ${Math.max(0,Math.round(l.hp/l.maxHp*100))}%`,this.showLie(e)}placeState(){const t=this.$(".v-arms"),[e,n,s]=[".v-map",".v-lie",".v-bottom"].map(a=>this.$(a).getBoundingClientRect());if(t.hidden||!e.height)return;let[i,r]=[(n.height?n.bottom:e.bottom)+8,12];n.height&&s.height&&i+t.offsetHeight>s.top-6&&([i,r]=[n.top,window.innerWidth-n.left+8]),t.style.top=`${Math.round(i)}px`,t.style.right=`${Math.round(r)}px`}tellSoldier(t,e){const{unit:n}=t,s=Gt[n.defId],{target:i,p:r}=this.sight,a=(p,x)=>{const y=this.$(p);y.textContent!==x&&(y.textContent=x)},c=Math.round(Math.hypot(r.x-t.x,r.z-t.z)),l=i&&e.canAttack(e.state.localPlayerId,i.team)?i:null,h=!!l&&!fm(n.defId,l),u=c*jt>s.range*pm,d=c>250?"Very far":`${c} m${u?", too far":h?", bullets do nothing here":""}`;a(".v-health",`Health ${Math.max(0,Math.round(n.hp/n.maxHp*100))}%`),a(".v-gun",`${s.damageType==="rocket"?"Rocket":"Rifle"}: ${d}`),a(".v-scope span",d),this.$(".v-scope").classList.toggle("foe",!!l&&!u&&!h),this.$(".v-scope").classList.toggle("wait",n.cooldown>0);const f=!!n.hiddenFrom,g=e.state.elapsedTime,v=mm-(n.stillFor??0);let m=f?"Hidden: the enemy does not see you":"The enemy near you sees you";if(!f&&g<(n.shownUntil??0)?m="You gave yourself away":!f&&v>0&&(m=s.sneaks?"Seen: stand still to hide again":v>2.5?"Seen: stay still to hide":`Hidden in ${Math.ceil(v)} s`),f&&s.sneaks&&(n.sneakLeft??Vh)<Vh-.5&&(m=`Hidden: ${Math.ceil(n.sneakLeft)} s of sneaking left`),s.specialist==="commando"){const p=g>=(n.nextChargeAt??0),x=(l==null?void 0:l.kind)==="unit"&&Gt[l.defId].category==="vehicles"?l:null;x&&p?m=Math.hypot(x.x-n.x,x.y-n.y)<=Wh?`${this.touch?"Press Charge":"Press F"} to throw the charge`:`Charge: go nearer than ${Math.floor(q(Wh))} m`:!p&&f&&(m=`Next charge in ${Math.ceil(n.nextChargeAt-g)} s`)}a(".v-hides",m),this.$(".v-hides").classList.toggle("ok",f)}airTip(t,e){const n=e.air;if(!n)return"";const s=n.rockets>=Br.rockets&&n.rounds>=Br.rounds,i=this.touch?"Push the left thumb up":"Press W";if(n.height<3)return gm(t,e)&&!s?`Loading rockets and rounds. ${i} to take off.`:`${i} to take off`;const r=n.rockets<1?"No rockets left. ":n.rounds<1?"The machine gun is empty. ":"";if(s)return"";const a=t.state.buildings.filter(c=>c.hp>0&&c.team===e.team&&Rf(c));return a.some(c=>Math.hypot(c.x-e.x,c.y-e.y)<vm.from)?`${r}Hold ${this.touch?"Down":"Q"} to land on your Helipad and reload.`:r&&(a.length?`${r}Fly to your Helipad to reload.`:`${r}You need a Helipad to reload.`)}showLie(t){const e=c=>Jt(c)*180/Math.PI,n=Math.round(e(t.turret)),s=Math.abs(n)<=jb;this.$(".v-hull").setAttribute("transform",`rotate(${e(this.yaw-t.heading).toFixed(1)})`),this.$(".v-cannon").setAttribute("transform",`rotate(${e(this.yaw-t.heading-t.turret).toFixed(1)})`);const i=this.$(".v-lie");i.classList.toggle("straight",s);const r=Oo(s?"Cannon points to the front":Math.abs(n)>150?"Cannon points to the back":`Cannon ${Math.abs(n)}° to the ${n>0?"left":"right"}`,this.riddenKind),a=i.lastElementChild;a.textContent!==r&&(a.textContent=r)}aimAhead(){const t=this.ridden;!t||t.man||(this.locked=null,this.cursor=null,this.yawTo=this.yaw+Jt(t.heading-this.yaw),this.pitchTo=this.flying?-.2:-.05)}tellEdge(){const t=this.$(".v-edge"),e=this.ride.kind==="unit"?this.war.seen.get(this.ride.id):this.driving&&!we.underWay?this.car:null;let n="";if(e&&!this.leaving&&this.glide>=1){const{width:s,depth:i}=this.land,r=u=>u<Xb?1:0,[a,c]=[r(e.x)-r(s-e.x),r(e.z)-r(i-e.z)],l=(Math.cos(e.heading)*a-Math.sin(e.heading)*c)/(Math.hypot(a,c)||1),h=Jt(Math.atan2(c,a)+e.heading);(a||c)&&l<(t.hidden?-.2:.1)&&(n=!t.hidden&&Math.abs(h)>2.6?t.dataset.side:h>0?"right":"left")}t.hidden!==!n&&(t.hidden=!n),!(!n||t.dataset.side===n)&&(t.dataset.side=n,t.querySelector("span").textContent=this.soldier||this.touch?`Turn ${n}`:n==="right"?"Turn right: D or →":"Turn left: A or ←")}tellFacts(t){const e=t.state.players[t.state.localPlayerId],n=Math.floor(t.state.elapsedTime),s=`$${Math.floor((e==null?void 0:e.credits)??0).toLocaleString("en-US")}   ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,i=this.host.news(),r=this.$(".v-facts");r.textContent!==s&&(r.textContent=s);const a=this.$(".v-news");a.textContent!==i&&(a.textContent=i),a.hidden=!i;const c=t.state.paused?"Go on":"Pause",l=this.$("[data-do=pause]");l.textContent!==c&&(l.textContent=c),Math.floor(this.clock*4)!==Math.floor((this.clock-.02)*4)&&this.refresh()}refresh(){var v,m;if(!this.root||!this.sim)return;const t=this.ride.kind==="unit",e=this.inJeep,n=(v=Gt[this.riddenKind])==null?void 0:v.specialist,s=`${t}${this.riddenKind}`,i=this.soldier&&Bo(this.soldier.unit),r=n?fS.filter(([,p,x])=>!x||(p==="Look through the scope"?i:p==="Aim closely"?!i:x===n)):$p.filter(([,,p])=>p==="both"||p===(t?"tank":"car")),c=(this.flying?pS:r.map(([p,x])=>[p,x])).map(([p,x])=>p||x.startsWith("(")?`<tr><th>${p}</th><td>${Oo(x,this.riddenKind)}</td></tr>`:`<tr class="h"><th>${Oo(x,this.riddenKind)}</th><td></td></tr>`).join(""),l=this.$(".v-keys tbody");l.dataset.for!==s&&(l.innerHTML=c,l.dataset.for=s),this.$(".v-keys").hidden=!this.showKeys||this.filming,this.placeState(),this.$("[data-do=keys]").setAttribute("aria-pressed",String(this.showKeys));const h={in:"Stand up through the roof",hatch:"See it from behind",chase:n?"See with their eyes":this.flying?"Sit in the cockpit":e?"Take the seat":t?"Back to the hatch":"Sit inside again"}[this.seat];this.$("[data-do=seat]").textContent=h,this.$("[data-do=car]").hidden=!t;const u=this.$("[data-do=film]");u.hidden=t,u.textContent=this.filming?"Put the camera down":"Camera",u.setAttribute("aria-pressed",String(this.filming)),this.$(".v-finder").hidden=!this.filming;const d=this.$("[data-do=board]"),f=t?null:this.boardable();d.hidden=!f;const g=this.$("[data-do=sight]");g.hidden=!this.touch||!t,g.setAttribute("aria-pressed",String(this.closeUp)),this.$("[data-do=send]").hidden=!this.touch||!t||this.selected().length===0,(m=this.touch)==null||m.show({guns:t,gun:e?"Missile":"Fire",second:n?n==="commando"?"Charge":"":e?"":"Machine gun",flies:this.flying,low:n?this.low?"Stand up":"Lie down":""}),f&&(d.textContent=`${Gt[f.defId].category==="infantry"?"Be the":$c(f.defId)?"Fly":"Drive"} ${Gt[f.defId].shortName}`)}say(t,e){this.note(Oo(t,this.riddenKind),e)}get riddenKind(){var t;return((t=this.ridden)==null?void 0:t.unit.defId)??""}get flying(){return $c(this.riddenKind)}get inJeep(){return this.riddenKind===Jl}note(t,e=0){const n=this.$(".v-note");n.textContent=t,n.hidden=!t,this.noteUntil=t?this.clock+e/1e3:0}holdMouse(){var t;if(!(this.held||!this.root||this.touch))try{const e=this.$(".v-picture").requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}freeMouse(){this.held&&document.exitPointerLock()}turnView(t,e){const n=.0032*K(this.fov/62,.12,1.2);t&&(this.byKeys=!1),this.lookedAt=this.clock,this.yawTo-=t*n;const[s,i]=this.flying?[-1.2,.35]:this.ride.kind==="unit"&&!this.soldier?[-.6,.3]:this.ride.kind==="car"&&this.seat==="in"?[-.6,1]:[-1.25,1.2];this.pitchTo=K(this.pitchTo-e*n,s,i)}escape(){const t=performance.now()/1e3-this.escAt;if(!(t<.12)){if(t<vf||this.ride.kind==="unit"&&!this.held&&!this.loose)return this.leave();this.escAt=performance.now()/1e3,this.selected().length&&this.select([],!1),this.film(!1),this.ride.kind==="unit"?this.loose=!1:this.note("Press Esc again to go back to the map",vf*1e3)}}nextSeat(){this.film(!1),this.ride.kind==="unit"?this.seat=this.seat==="chase"?"hatch":"chase":this.seat=this.seat==="in"?"hatch":this.seat==="hatch"?"chase":"in",this.refresh()}toggleClean(){const t=this.root.classList.toggle("clean");this.note(t?"Press H to bring the buttons back":"",2500)}act(t){if(t==="close")this.leave();else if(t==="keys")this.showKeys=!this.showKeys;else if(t==="pause")this.host.togglePause();else if(t==="tanks"||t==="men")this.selectAll(t==="men");else if(t==="hide")this.toggleClean();else if(t==="film")this.film(!this.filming);else if(t==="seat")this.nextSeat();else if(t==="sight")this.closeUp=!this.closeUp;else if(t==="send")this.send(this.sight);else if(t==="car")this.toCar();else if(t==="board"){const e=this.boardable();e&&this.board(e)}this.refresh()}pullTrigger(){var t,e;this.gun.fire=!0,this.trigger=((e=Gt[((t=this.soldier)==null?void 0:t.unit.defId)??""])==null?void 0:e.specialist)==="commando"||this.flying}listenToFingers(t,e){t.classList.add("touch"),this.showKeys=!1,this.touch=new wb(t,e,{turn:(n,s)=>{this.follows=null,this.turnView(n*xf,s*xf)},zoom:n=>this.fovTo=K(this.fovTo/n,8,80),tap:(n,s)=>{!this.ready||this.leaving||(this.ride.kind==="unit"?this.lockAt({x:n,y:s}):this.click({clientX:n,clientY:s,shiftKey:!1}))},fire:n=>{n&&(this.gun.fire=!0),this.trigger=n},machineGun:n=>this.gun.mg=n,lift:n=>this.liftBy=n,lie:()=>{this.low=!this.low,this.refresh()}},this.stop.signal),this.bigMap=new R2(t,{says:()=>{var s,i;const n=this.selected().length;return n?`Tap a place to send your ${n} selected there.`:this.ride.kind==="car"?"Tap a place, and the press car drives there.":this.driving?`Tap a place, and the ${((s=Gt[this.riddenKind])==null?void 0:s.shortName)??"tank"} goes there.`:`You are in the ${((i=Gt[this.riddenKind])==null?void 0:i.shortName)??"tank"}. Go to the press car to be driven to a place.`},goTo:n=>this.driveTo(n)},this.stop.signal),e.addEventListener("webglcontextlost",()=>{this.root&&(!document.hidden&&this.isAwake&&Ea.switchOff("restart"),this.close())},{signal:this.stop.signal})}openBigMap(t){var e;(e=this.touch)==null||e.release(),this.bigMap.open(t,{x:this.cam.position.x*jt,y:this.cam.position.z*jt})}listen(t,e){const{signal:n}=this.stop,s=(i,r)=>window.addEventListener(i,a=>void(this.resting||r(a)),{signal:n,capture:!0});t.addEventListener("click",i=>{const r=i.target.closest("[data-do]");r&&(r.blur(),this.act(r.dataset.do))}),t.addEventListener("contextmenu",i=>i.preventDefault()),this.$(".v-map").addEventListener("pointerdown",i=>{if(!this.sim||!this.ready||this.leaving)return;if(this.bigMap)return this.openBigMap(this.sim);const r=this.map.placeAt(i,this.sim);r&&this.driveTo(r)}),e.addEventListener("mousedown",i=>{if(this.touch||!this.ready||this.leaving||this.ride.kind!=="unit")return;const r=this.held||this.loose;this.held||(this.loose=!0,this.escAt=-9,this.lockTries++<3&&this.holdMouse()),r&&(i.button===0&&this.pullTrigger(),i.button===2&&this.soldier?this.closeUp=this.aims=!0:i.button===2&&this.startGlance())}),s("mouseup",i=>{i.button===0&&(this.trigger=!1),i.button===2&&this.soldier?this.closeUp=this.aims=!1:i.button===2&&this.endGlance()}),e.addEventListener("pointerdown",i=>{this.touch||!this.ready||this.leaving||this.ride.kind==="unit"||(this.pointer={x:i.clientX,y:i.clientY,id:i.pointerId,moved:0,down:!0},e.setPointerCapture(i.pointerId))}),e.addEventListener("pointermove",i=>{var c,l;if(this.touch)return;if(this.glance&&(this.glance.turned+=Math.hypot(i.movementX,i.movementY)),this.held){this.turnView(i.movementX,i.movementY);return}if(this.glance){this.turnView(i.clientX-(((c=this.cursor)==null?void 0:c.x)??i.clientX),i.clientY-(((l=this.cursor)==null?void 0:l.y)??i.clientY)),this.cursor={x:i.clientX,y:i.clientY};return}if(this.cursor={x:i.clientX,y:i.clientY},!this.pointer.down)return;const[r,a]=[i.clientX-this.pointer.x,i.clientY-this.pointer.y];this.pointer.moved+=Math.hypot(r,a),this.pointer.x=i.clientX,this.pointer.y=i.clientY,!(this.pointer.moved<5)&&(t.classList.add("drags"),this.follows=null,this.turnView(-r,-a))}),e.addEventListener("pointerleave",()=>this.cursor=null),s("pointerup",i=>{this.pointer.down&&(this.pointer.down=!1,t.classList.remove("drags"),this.pointer.moved<5&&this.ready&&this.ride.kind==="car"&&this.click(i))}),e.addEventListener("wheel",i=>{i.preventDefault(),this.fovTo=K(this.fovTo*Math.exp(i.deltaY*.0012),8,80)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.held=document.pointerLockElement===e,this.held&&(this.loose=!1,this.lockTries=0),this.held||(this.gun.mg=this.trigger=!1,this.soldier&&(this.closeUp=this.aims=!1),this.glance=null,this.ride.kind==="unit"&&this.isAwake&&!this.leaving&&(this.escAt=performance.now()/1e3,this.note("")))},{signal:n}),s("blur",()=>{var i;this.keys.clear(),this.glance=null,this.trigger=!1,(i=this.touch)==null||i.release()}),s("resize",()=>this.resize()),s("keydown",i=>{if(i.stopImmediatePropagation(),i.ctrlKey||i.metaKey||i.altKey)return;const r=i.key.toLowerCase();/^(arrow|[ wasd]$)/.test(r)&&i.preventDefault(),this.keys.add(r),!(i.repeat||!this.ready)&&(r==="v"?this.nextSeat():r==="h"?this.toggleClean():r==="f9"?this.host.toggleSpeed():r==="x"?this.aimAhead():r==="c"&&this.ride.kind==="car"?this.film(!this.filming):r==="m"?this.leave():r==="p"?this.host.togglePause():r==="1"||r==="2"?this.selectAll(r==="2"):r===(this.flying?"r":"e")?this.send(this.ride.kind==="unit"?this.sight:this.hitBy(this.rayAt(window.innerWidth/2,window.innerHeight/2),420,.01)):r==="shift"&&this.ride.kind==="unit"?this.closeUp=!0:this.ride.kind==="unit"&&r===" "?this.pullTrigger():this.flying&&r==="t"?this.lockAt(this.aimAt()):this.soldier&&r==="c"?this.low=!this.low:this.ride.kind==="unit"&&r==="f"?this.gun.mg=!0:r==="escape"&&this.escape())}),s("keyup",i=>{i.stopImmediatePropagation();const r=i.key.toLowerCase();this.keys.delete(r),r==="shift"&&(this.closeUp=this.aims),r==="f"&&(this.gun.mg=!1),r===" "&&(this.trigger=!1)})}}const qp="ra1970_scope_known_v1";let dr;function Mf(){if(dr===void 0)try{dr=localStorage.getItem(qp)==="1"}catch{dr=!1}return dr}function gS(){dr=!0;try{localStorage.setItem(qp,"1")}catch{}}const Bo=o=>Gt[o.defId].specialist==="sniper"&&o.defId!=="tribal_marksman",li=o=>Gt[o.defId].name.replace(/ \(.*/,""),wf=o=>o.cooldown>0?Math.max(0,Gt[o.defId].reloadTime-o.cooldown):99;function vS(o){const t=o.shapes.filter(i=>i.part==="hull"&&i.detail===0).map(i=>new ee(i.geometry,new Ue({side:Oe}))),e=new np,n=new A(-o.radius*.8,1.15,0);let s=1/0;for(let i=.95;i<=1.5;i+=.05){const r=[];for(const l of[-.18,0,.18])for(const h of[-.5,-.25,0,.25,.5]){e.set(new A(-o.radius*2,i+l,h),new A(1,0,0));const u=e.intersectObjects(t,!1)[0];r.push(u?u.point.x:0)}const a=Math.min(...r),c=Math.max(...r)-a;c>=s-.02||(s=c,n.set(a-.03,i,0))}return n}export{yS as View3D};
