var Sd=Object.defineProperty;var wd=(a,t,e)=>t in a?Sd(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var b=(a,t,e)=>wd(a,typeof t!="symbol"?t+"":t,e);import{t as yu,u as cn,v as bd,w as Ed,x as Su,y as Td,z as Fs,C as Ad,A as $l,T as Yl,D as Rd,E as Cd,H as jl,I as Pd,J as Dd,K as Ld,c as Id,L as Ud,p as Fd,N as Kl,P as Ys,O as On,Q as Nd,V as kd,X as Od,Y as zd,Z as Bd,_ as Hd,$ as Vd,a0 as Gd,a1 as wu,a2 as Wd,a3 as bu,a4 as Xd,a5 as Eu,s as wi,a6 as qd,a7 as $d,a8 as Zl,a9 as Jl,aa as Ql,ab as Yd,a as js,ac as tc,q as vn,ad as jd,ae as Kd,af as ec,ag as nc,ah as Zd,ai as Jd,aj as Qd,ak as tf,al as ef,am as ic,F as nf,an as Ks,ao as sf,ap as rf,aq as sc,ar as af,as as of,at as Pe,au as Is,U as We,av as rc,aw as Zs,ax as lf,ay as ac,az as oc,aA as cf,aB as hf,aC as uf,aD as df,aE as ga,aF as va,aG as xa,aH as ff,aI as pf,aJ as Js,aK as mf,aL as gf,aM as vf,aN as lc,aO as _a,aP as xf,aQ as _f,aR as Mf,aS as cc,aT as yf,W as Sf,aU as wf}from"./index-DaKfaktY.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yl="180",bf=0,hc=1,Ef=2,Tu=1,Au=2,Un=3,ti=0,Xe=1,ke=2,Fn=0,Zn=1,Ji=2,uc=3,dc=4,Ru=5,mi=100,Tf=101,Af=102,Rf=103,Cf=104,Cu=200,Pf=201,Df=202,Lf=203,Kr=204,Ns=205,If=206,Uf=207,Ff=208,Nf=209,kf=210,Of=211,zf=212,Bf=213,Hf=214,bo=0,Eo=1,To=2,Qi=3,Ao=4,Ro=5,Co=6,Po=7,Sl=0,Vf=1,Gf=2,Jn=0,Wf=1,Xf=2,qf=3,$f=4,Yf=5,jf=6,Kf=7,Pu=300,ts=301,es=302,Do=303,Lo=304,la=306,ns=1e3,vi=1001,Io=1002,qe=1003,Zf=1004,Qs=1005,Ye=1006,Ma=1007,xi=1008,Tn=1009,Du=1010,Lu=1011,ks=1012,wl=1013,ei=1014,wn=1015,os=1016,bl=1017,El=1018,Os=1020,Iu=35902,Uu=35899,Fu=1021,Nu=1022,un=1023,zs=1026,Bs=1027,Gs=1028,Tl=1029,ku=1030,Al=1031,Rl=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,Uo=35840,Fo=35841,No=35842,ko=35843,Oo=36196,zo=37492,Bo=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,$o=37814,Yo=37815,jo=37816,Ko=37817,Zo=37818,Jo=37819,Qo=37820,tl=37821,el=36492,nl=36494,il=36495,sl=36283,rl=36284,al=36285,ol=36286,Jf=3200,Qf=3201,Ou=0,tp=1,Kn="",Me="srgb",is="srgb-linear",Zr="linear",ne="srgb",bi=7680,fc=519,ep=512,np=513,ip=514,zu=515,sp=516,rp=517,ap=518,op=519,ll=35044,pc=35048,mc="300 es",bn=2e3,Jr=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ya=Math.PI/180,cl=180/Math.PI;function Qn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[a&255]+Ue[a>>8&255]+Ue[a>>16&255]+Ue[a>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function $t(a,t,e){return Math.max(t,Math.min(e,a))}function lp(a,t){return(a%t+t)%t}function Sa(a,t,e){return(1-e)*a+e*t}function Sn(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ie(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),A=Math.atan2(T,p*_);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*_;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-s*l,this._y=i*h+r*l+s*o-n*c,this._z=s*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+l*c+r*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wa=new R,gc=new nn;class Vt{constructor(t,e,n,i,s,r,o,l,c){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c)}set(t,e,n,i,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],M=i[4],x=i[7],T=i[2],A=i[5],C=i[8];return s[0]=r*v+o*_+l*T,s[3]=r*m+o*M+l*A,s[6]=r*p+o*x+l*C,s[1]=c*v+h*_+u*T,s[4]=c*m+h*M+u*A,s[7]=c*p+h*x+u*C,s[2]=d*v+f*_+g*T,s[5]=d*m+f*M+g*A,s[8]=d*p+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*s*h+n*o*l+i*s*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*s,f=c*s-r*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ba=new Vt;function Bu(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Hs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function cp(){const a=Hs("canvas");return a.style.display="block",a}const vc={};function Vs(a){a in vc||(vc[a]=!0,console.warn(a))}function hp(a,t,e){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const xc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){const a={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ne&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ne&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[is]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),a}const Zt=up();function Nn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Zi(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ei;class dp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ei===void 0&&(Ei=Hs("canvas")),Ei.width=t.width,Ei.height=t.height;const i=Ei.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ei}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Nn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fp=0;class Cl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ea(i[r].image)):s.push(Ea(i[r]))}else s=Ea(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ea(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?dp.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pp=0;const Ta=new R;class Le extends ls{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=vi,i=vi,s=Ye,r=xi,o=un,l=Tn,c=Le.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Qn(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=Pu;Le.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,C=(u+v)/4,P=(g+m)/4;return M>x&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=A/n,s=C/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=P/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=C/s,i=P/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mp extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Le(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends mp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gp extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(s,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),er.subVectors(this.max,ds),Ti.subVectors(t.a,ds),Ai.subVectors(t.b,ds),Ri.subVectors(t.c,ds),zn.subVectors(Ai,Ti),Bn.subVectors(Ri,Ai),ai.subVectors(Ti,Ri);let e=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-ai.z,ai.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,ai.z,0,-ai.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-ai.y,ai.x,0];return!Aa(e,Ti,Ai,Ri,er)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,Ti,Ai,Ri,er))?!1:(nr.crossVectors(zn,Bn),e=[nr.x,nr.y,nr.z],Aa(e,Ti,Ai,Ri,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new R,new R,new R,new R,new R,new R,new R,new R],fn=new R,tr=new ni,Ti=new R,Ai=new R,Ri=new R,zn=new R,Bn=new R,ai=new R,ds=new R,er=new R,nr=new R,oi=new R;function Aa(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){oi.fromArray(a,s);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),l=t.dot(oi),c=e.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const vp=new ni,fs=new R,Ra=new R;class kn{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Ra)),this.expandByPoint(fs.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Cn=new R,Ca=new R,ir=new R,Hn=new R,Pa=new R,sr=new R,Da=new R;class ca{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ca.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Hn.copy(this.origin).sub(Ca);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ir),o=Hn.dot(this.direction),l=-Hn.dot(ir),c=Hn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ca).addScaledVector(ir,d),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,s){Pa.subVectors(e,t),sr.subVectors(n,t),Da.crossVectors(Pa,sr);let r=this.direction.dot(Da),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Hn.subVectors(this.origin,t);const l=o*this.direction.dot(sr.crossVectors(Hn,sr));if(l<0)return null;const c=o*this.direction.dot(Pa.cross(Hn));if(c<0||l+c>r)return null;const h=-o*Hn.dot(Da);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(t,e,n,i,s,r,o,l,c,h,u,d,f,g,v,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,l,c,h,u,d,f,g,v,m)}set(t,e,n,i,s,r,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ci.setFromMatrixColumn(t,0).length(),s=1/Ci.setFromMatrixColumn(t,1).length(),r=1/Ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xp,t,_p)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Vn.crossVectors(n,Qe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Vn.crossVectors(n,Qe)),Vn.normalize(),rr.crossVectors(Qe,Vn),i[0]=Vn.x,i[4]=rr.x,i[8]=Qe.x,i[1]=Vn.y,i[5]=rr.y,i[9]=Qe.y,i[2]=Vn.z,i[6]=rr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],x=n[11],T=n[15],A=i[0],C=i[4],P=i[8],S=i[12],y=i[1],L=i[5],k=i[9],B=i[13],W=i[2],q=i[6],G=i[10],tt=i[14],X=i[3],ot=i[7],ft=i[11],gt=i[15];return s[0]=r*A+o*y+l*W+c*X,s[4]=r*C+o*L+l*q+c*ot,s[8]=r*P+o*k+l*G+c*ft,s[12]=r*S+o*B+l*tt+c*gt,s[1]=h*A+u*y+d*W+f*X,s[5]=h*C+u*L+d*q+f*ot,s[9]=h*P+u*k+d*G+f*ft,s[13]=h*S+u*B+d*tt+f*gt,s[2]=g*A+v*y+m*W+p*X,s[6]=g*C+v*L+m*q+p*ot,s[10]=g*P+v*k+m*G+p*ft,s[14]=g*S+v*B+m*tt+p*gt,s[3]=_*A+M*y+x*W+T*X,s[7]=_*C+M*L+x*q+T*ot,s[11]=_*P+M*k+x*G+T*ft,s[15]=_*S+M*B+x*tt+T*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+v*(+e*l*f-e*c*d+s*r*d-i*r*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*r*u+n*r*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,x=h*v*c-g*u*c+g*o*f-r*v*f-h*o*p+r*u*p,T=g*u*l-h*v*l-g*o*d+r*v*d+h*o*m-r*u*m,A=e*_+n*M+i*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=_*C,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(o*m*s-v*l*s+v*i*c-n*m*c-o*i*p+n*l*p)*C,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*C,t[4]=M*C,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*s-r*m*s-g*i*c+e*m*c+r*i*p-e*l*p)*C,t[7]=(r*d*s-h*l*s+h*i*c-e*d*c-r*i*f+e*l*f)*C,t[8]=x*C,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*C,t[10]=(r*v*s-g*o*s+g*n*c-e*v*c-r*n*p+e*o*p)*C,t[11]=(h*o*s-r*u*s-h*n*c+e*u*c+r*n*f-e*o*f)*C,t[12]=T*C,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*C,t[14]=(g*o*i-r*v*i-g*n*l+e*v*l+r*n*m-e*o*m)*C,t[15]=(r*u*i-h*o*i+h*n*l-e*u*l-r*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,h=r+r,u=o+o,d=s*c,f=s*h,g=s*u,v=r*h,m=r*u,p=o*u,_=l*c,M=l*h,x=l*u,T=n.x,A=n.y,C=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+x)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+p))*A,i[6]=(m+_)*A,i[7]=0,i[8]=(g+M)*C,i[9]=(m-_)*C,i[10]=(1-(d+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Ci.set(i[0],i[1],i[2]).length();const r=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const c=1/s,h=1/r,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=bn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(l)g=s/(r-s),v=r*s/(r-s);else if(o===bn)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===Jr)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=bn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(l)g=1/(r-s),v=r/(r-s);else if(o===bn)g=-2/(r-s),v=-(r+s)/(r-s);else if(o===Jr)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ci=new R,pn=new Pt,xp=new R(0,0,0),_p=new R(1,1,1),Vn=new R,rr=new R,Qe=new R,Mc=new Pt,yc=new nn;class ze{constructor(t=0,e=0,n=0,i=ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ze.DEFAULT_ORDER="XYZ";class Pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mp=0;const Sc=new R,Pi=new nn,Pn=new Pt,ar=new R,ps=new R,yp=new R,Sp=new nn,wc=new R(1,0,0),bc=new R(0,1,0),Ec=new R(0,0,1),Tc={type:"added"},wp={type:"removed"},Di={type:"childadded",child:null},La={type:"childremoved",child:null};class ve extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new ze,n=new nn,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Vt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Sc.copy(t).applyQuaternion(this.quaternion),this.position.add(Sc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ps,ar,this.up):Pn.lookAt(ar,ps,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Pi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wp),La.child=t,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,Dn=new R,Ia=new R,Ln=new R,Li=new R,Ii=new R,Ac=new R,Ua=new R,Fa=new R,Na=new R,ka=new jt,Oa=new jt,za=new jt;class hn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mn.subVectors(i,e),Dn.subVectors(n,e),Ia.subVectors(t,e);const r=mn.dot(mn),o=mn.dot(Dn),l=mn.dot(Ia),c=Dn.dot(Dn),h=Dn.dot(Ia),u=r*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,s,r,o,l){return this.getBarycoord(t,e,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ln.x),l.addScaledVector(r,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,i,s,r){return ka.setScalar(0),Oa.setScalar(0),za.setScalar(0),ka.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),za.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ka,s.x),r.addScaledVector(Oa,s.y),r.addScaledVector(za,s.z),r}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Dn.subVectors(t,e),mn.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,o;Li.subVectors(i,n),Ii.subVectors(s,n),Ua.subVectors(t,n);const l=Li.dot(Ua),c=Ii.dot(Ua);if(l<=0&&c<=0)return e.copy(n);Fa.subVectors(t,i);const h=Li.dot(Fa),u=Ii.dot(Fa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Li,r);Na.subVectors(t,s);const f=Li.dot(Na),g=Ii.dot(Na);if(g>=0&&f<=g)return e.copy(s);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ii,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ac.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Ac,o);const p=1/(m+v+d);return r=v*p,o=d*p,e.copy(n).addScaledVector(Li,r).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},or={h:0,s:0,l:0};function Ba(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=lp(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ba(r,s,t+1/3),this.g=Ba(r,s,t),this.b=Ba(r,s,t-1/3)}return Zt.colorSpaceToWorking(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Zt.workingToColorSpace(Fe.copy(this),t),Math.round($t(Fe.r*255,0,255))*65536+Math.round($t(Fe.g*255,0,255))*256+Math.round($t(Fe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Fe.copy(this),e);const n=Fe.r,i=Fe.g,s=Fe.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Me){Zt.workingToColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,i=Fe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(or);const n=Sa(Gn.h,or.h,e),i=Sa(Gn.s,or.s,e),s=Sa(Gn.l,or.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Lt;Lt.NAMES=Vu;let bp=0;class yi extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Zn,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Ns,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ns&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class je extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ye=new R,lr=new Rt;let Ep=0;class ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}}class Gu extends ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tp=0;const on=new Pt,Ha=new ve,Ui=new R,tn=new ni,ms=new ni,Ae=new R;class ae extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(tn.min,ms.min),tn.expandByPoint(Ae),Ae.addVectors(tn.max,ms.max),tn.expandByPoint(Ae)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Ui.fromBufferAttribute(t,c),Ae.add(Ui)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ce(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;const c=new R,h=new R,u=new R,d=new Rt,f=new Rt,g=new Rt,v=new R,m=new R;function p(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(v),o[S].add(v),o[y].add(v),l[P].add(m),l[S].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,S=_.length;P<S;++P){const y=_[P],L=y.start,k=y.count;for(let B=L,W=L+k;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new R,x=new R,T=new R,A=new R;function C(P){T.fromBufferAttribute(i,P),A.copy(T);const S=o[P];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(A,S);const L=x.dot(l[P])<0?-1:1;r.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,S=_.length;P<S;++P){const y=_[P],L=y.start,k=y.count;for(let B=L,W=L+k;B<W;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,r=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new Pt,li=new ca,cr=new kn,Cc=new R,hr=new R,ur=new R,dr=new R,Va=new R,fr=new R,Pc=new R,pr=new R;class se extends ve{constructor(t=new ae,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){fr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Va.fromBufferAttribute(u,t),r?fr.addScaledVector(Va,h):fr.addScaledVector(Va.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),li.copy(t.ray).recast(t.near),!(cr.containsPoint(li.origin)===!1&&(li.intersectSphere(cr,Cc)===null||li.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(s).invert(),li.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=M;x<T;x+=3){const A=o.getX(x),C=o.getX(x+1),P=o.getX(x+2);i=mr(this,p,t,n,c,h,u,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);i=mr(this,r,t,n,c,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=M;x<T;x+=3){const A=x,C=x+1,P=x+2;i=mr(this,p,t,n,c,h,u,A,C,P),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,M=m+1,x=m+2;i=mr(this,r,t,n,c,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ap(a,t,e,n,i,s,r,o){let l;if(t.side===Xe?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,t.side===ti,o),l===null)return null;pr.copy(o),pr.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:a}}function mr(a,t,e,n,i,s,r,o,l,c){a.getVertexPosition(o,hr),a.getVertexPosition(l,ur),a.getVertexPosition(c,dr);const h=Ap(a,t,e,n,hr,ur,dr,Pc);if(h){const u=new R;hn.getBarycoord(Pc,hr,ur,dr,u),i&&(h.uv=hn.getInterpolatedAttribute(i,o,l,c,u,new Rt)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,l,c,u,new Rt)),r&&(h.normal=hn.getInterpolatedAttribute(r,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};hn.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class Oe extends ae{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(v,m,p,_,M,x,T,A,C,P,S){const y=x/C,L=T/P,k=x/2,B=T/2,W=A/2,q=C+1,G=P+1;let tt=0,X=0;const ot=new R;for(let ft=0;ft<G;ft++){const gt=ft*L-B;for(let Wt=0;Wt<q;Wt++){const oe=Wt*y-k;ot[v]=oe*_,ot[m]=gt*M,ot[p]=W,c.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Wt/C),u.push(1-ft/P),tt+=1}}for(let ft=0;ft<P;ft++)for(let gt=0;gt<C;gt++){const Wt=d+gt+q*ft,oe=d+gt+q*(ft+1),ue=d+(gt+1)+q*(ft+1),Jt=d+(gt+1)+q*ft;l.push(Wt,oe,Jt),l.push(oe,ue,Jt),X+=6}o.addGroup(f,X,S),f+=X,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(a){const t={};for(let e=0;e<a.length;e++){const n=ss(a[e]);for(const i in n)t[i]=n[i]}return t}function Rp(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Xu(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Cp={clone:ss,merge:Ge};var Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Be extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qu extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new R,Dc=new Rt,Lc=new Rt;class en extends qu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Lc),e.subVectors(Lc,Dc)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Ni=1;class Lp extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Fi,Ni,t,e);i.layers=this.layers,this.add(i);const s=new en(Fi,Ni,t,e);s.layers=this.layers,this.add(s);const r=new en(Fi,Ni,t,e);r.layers=this.layers,this.add(r);const o=new en(Fi,Ni,t,e);o.layers=this.layers,this.add(o);const l=new en(Fi,Ni,t,e);l.layers=this.layers,this.add(l);const c=new en(Fi,Ni,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $u extends Le{constructor(t=[],e=ts,n,i,s,r,o,l,c,h){super(t,e,n,i,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ip extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $u(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Oe(5,5,5),s=new Be({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Fn});s.uniforms.tEquirect.value=e;const r=new se(i,s),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Ye),new Lp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class _i extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Up={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new Dl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fp extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ze,this.environmentIntensity=1,this.environmentRotation=new ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Np{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ve=new R;class Qr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yu extends yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ki;const gs=new R,Oi=new R,zi=new R,Bi=new Rt,vs=new Rt,ju=new Pt,gr=new R,xs=new R,vr=new R,Ic=new Rt,Wa=new Rt,Uc=new Rt;class kp extends ve{constructor(t=new Yu){if(super(),this.isSprite=!0,this.type="Sprite",ki===void 0){ki=new ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Np(e,5);ki.setIndex([0,1,2,0,2,3]),ki.setAttribute("position",new Qr(n,3,0,!1)),ki.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=ki,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oi.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oi.multiplyScalar(-zi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;xr(gr.set(-.5,-.5,0),zi,r,Oi,i,s),xr(xs.set(.5,-.5,0),zi,r,Oi,i,s),xr(vr.set(.5,.5,0),zi,r,Oi,i,s),Ic.set(0,0),Wa.set(1,0),Uc.set(1,1);let o=t.ray.intersectTriangle(gr,xs,vr,!1,gs);if(o===null&&(xr(xs.set(-.5,.5,0),zi,r,Oi,i,s),Wa.set(0,1),o=t.ray.intersectTriangle(gr,vr,xs,!1,gs),o===null))return;const l=t.ray.origin.distanceTo(gs);l<t.near||l>t.far||e.push({distance:l,point:gs.clone(),uv:hn.getInterpolation(gs,gr,xs,vr,Ic,Wa,Uc,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xr(a,t,e,n,i,s){Bi.subVectors(a,e).addScalar(.5).multiply(n),i!==void 0?(vs.x=s*Bi.x-i*Bi.y,vs.y=i*Bi.x+s*Bi.y):vs.copy(Bi),a.copy(t),a.x+=vs.x,a.y+=vs.y,a.applyMatrix4(ju)}class Ll extends Le{constructor(t=null,e=1,n=1,i,s,r,o,l,c=qe,h=qe,u,d){super(null,r,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn extends ce{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hi=new Pt,Fc=new Pt,_r=[],Nc=new ni,Op=new Pt,_s=new se,Ms=new kn;class De extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Nc.copy(t.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Nc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hi),Ms.copy(t.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Hi),Fc.multiplyMatrices(n,Hi),_s.matrixWorld=Fc,_s.raycast(t,_r);for(let r=0,o=_r.length;r<o;r++){const l=_r[r];l.instanceId=s,l.object=this,e.push(l)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(i*this.count),i,this.count,Gs,wn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new R,zp=new R,Bp=new Vt;class fi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Xa.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bp.getNormalMatrix(t),i=this.coplanarPoint(Xa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new kn,Hp=new Rt(.5,.5),Mr=new R;class ha{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,r=new fi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){const i=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],M=s[13],x=s[14],T=s[15];if(i[0].setComponents(c-r,f-h,p-g,T-_).normalize(),i[1].setComponents(c+r,f+h,p+g,T+_).normalize(),i[2].setComponents(c+o,f+u,p+v,T+M).normalize(),i[3].setComponents(c-o,f-u,p-v,T-M).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-x).normalize(),e===bn)i[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(e===Jr)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=Hp.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Mr.x=i.normal.x>0?t.max.x:t.min.x,Mr.y=i.normal.y>0?t.max.y:t.min.y,Mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vp extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new R,ea=new R,kc=new Pt,ys=new ca,yr=new kn,qa=new R,Oc=new R;class Gp extends ve{constructor(t=new ae,e=new Vp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ta.fromBufferAttribute(e,i-1),ea.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=s,t.ray.intersectsSphere(yr)===!1)return;kc.copy(i).invert(),ys.copy(t.ray).applyMatrix4(kc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),_=h.getX(v+1),M=Sr(this,t,ys,l,p,_,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Sr(this,t,ys,l,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=Sr(this,t,ys,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Sr(this,t,ys,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Sr(a,t,e,n,i,s,r){const o=a.geometry.attributes.position;if(ta.fromBufferAttribute(o,i),ea.fromBufferAttribute(o,s),e.distanceSqToSegment(ta,ea,qa,Oc)>n)return;qa.applyMatrix4(a.matrixWorld);const c=t.ray.origin.distanceTo(qa);if(!(c<t.near||c>t.far))return{distance:c,point:Oc.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const zc=new R,Bc=new R;class Wp extends Gp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)zc.fromBufferAttribute(e,i),Bc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zc.distanceTo(Bc);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dn extends Le{constructor(t,e,n,i,s,r,o,l,c){super(t,e,n,i,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Il extends Le{constructor(t,e,n=ei,i,s,r,o=qe,l=qe,c,h=zs,u=1){if(h!==zs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,r,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ku extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ul extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new R,h=new Rt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rs extends ae{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function _(){const x=new R,T=new R;let A=0;const C=(e-t)/n;for(let P=0;P<=s;P++){const S=[],y=P/s,L=y*(e-t)+t;for(let k=0;k<=i;k++){const B=k/i,W=B*l+o,q=Math.sin(W),G=Math.cos(W);T.x=L*q,T.y=-y*n+m,T.z=L*G,u.push(T.x,T.y,T.z),x.set(q,C,G).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-y),S.push(g++)}v.push(S)}for(let P=0;P<i;P++)for(let S=0;S<s;S++){const y=v[S][P],L=v[S+1][P],k=v[S+1][P+1],B=v[S][P+1];(t>0||S!==0)&&(h.push(y,L,B),A+=3),(e>0||S!==s-1)&&(h.push(L,k,B),A+=3)}c.addGroup(p,A,0),p+=A}function M(x){const T=g,A=new Rt,C=new R;let P=0;const S=x===!0?t:e,y=x===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const W=k/i*l+o,q=Math.cos(W),G=Math.sin(W);C.x=S*G,C.y=m*y,C.z=S*q,u.push(C.x,C.y,C.z),d.push(0,y,0),A.x=q*.5+.5,A.y=G*.5*y+.5,f.push(A.x,A.y),g++}for(let k=0;k<i;k++){const B=T+k,W=L+k;x===!0?h.push(W,W+1,B):h.push(W+1,W,B),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fl extends ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];o(i),c(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new R,x=new R,T=new R;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],x),f(e[A+2],T),l(M,x,T,_)}function l(_,M,x,T){const A=T+1,C=[];for(let P=0;P<=A;P++){C[P]=[];const S=_.clone().lerp(x,P/A),y=M.clone().lerp(x,P/A),L=A-P;for(let k=0;k<=L;k++)k===0&&P===A?C[P][k]=S:C[P][k]=S.clone().lerp(y,k/L)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){const y=Math.floor(S/2);S%2===0?(d(C[P][y+1]),d(C[P+1][y]),d(C[P][y])):(d(C[P][y+1]),d(C[P+1][y+1]),d(C[P+1][y]))}}function c(_){const M=new R;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(_),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const _=new R;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const x=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;r.push(x,1-T)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const M=r[_+0],x=r[_+2],T=r[_+4],A=Math.max(M,x,T),C=Math.min(M,x,T);A>.9&&C<.1&&(M<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const _=new R,M=new R,x=new R,T=new R,A=new Rt,C=new Rt,P=new Rt;for(let S=0,y=0;S<s.length;S+=9,y+=6){_.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),A.set(r[y+0],r[y+1]),C.set(r[y+2],r[y+3]),P.set(r[y+4],r[y+5]),T.copy(_).add(M).add(x).divideScalar(3);const L=m(T);v(A,y+0,_,L),v(C,y+2,M,L),v(P,y+4,x,L)}}function v(_,M,x,T){T<0&&_.x===1&&(r[M]=_.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.vertices,t.indices,t.radius,t.details)}}class Ws extends Fl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class Ke extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-r;for(let M=0;M<c;M++){const x=M*u-s;g.push(x,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const M=_+c*p,x=_+c*(p+1),T=_+1+c*(p+1),A=_+1+c*p;f.push(M,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xs extends ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(i+A*s)*Math.sin(r+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=h[p][_+1],x=h[p][_],T=h[p+1][_],A=h[p+1][_+1];(p!==0||r>0)&&f.push(M,x,A),(p!==n-1||l<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class we extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xp extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qp extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $a={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class $p{constructor(t,e,n){const i=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yp=new $p;class Nl{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Vi=new WeakMap;class jp extends Nl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=$a.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Vi.get(r);u===void 0&&(u=[],Vi.set(r,u)),u.push({onLoad:e,onError:i})}return r}const o=Hs("img");function l(){h(),e&&e(this);const u=Vi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Vi.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),$a.remove(`image:${t}`);const d=Vi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Vi.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$a.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Kp extends Nl{constructor(t){super(t)}load(t,e,n,i){const s=new Le,r=new jp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ua extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zp extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ya=new Pt,Hc=new R,Vc=new R;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Gc=new Pt,Ss=new R,ja=new R;class Jp extends Zu{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ss.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ss),ja.copy(n.position),ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ja),n.updateMatrixWorld(),i.makeTranslation(-Ss.x,-Ss.y,-Ss.z),Gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc,n.coordinateSystem,n.reversedDepth)}}class Wc extends ua{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kl extends qu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Qp extends Zu{constructor(){super(new kl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tm extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class em extends ua{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class da extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class nm extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Xc=new Pt;class Ju{constructor(t,e,n=0,i=1/0){this.ray=new ca(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(t,e=!0,n=[]){return hl(t,this,n,e),n.sort(qc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)hl(t[i],this,n,e);return n.sort(qc),n}}function qc(a,t){return a.distance-t.distance}function hl(a,t,e,n){let i=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)hl(s[r],t,e,!0)}}function $c(a,t,e,n){const i=im(n);switch(e){case Fu:return a*t;case Gs:return a*t/i.components*i.byteLength;case Tl:return a*t/i.components*i.byteLength;case ku:return a*t*2/i.components*i.byteLength;case Al:return a*t*2/i.components*i.byteLength;case Nu:return a*t*3/i.components*i.byteLength;case un:return a*t*4/i.components*i.byteLength;case Rl:return a*t*4/i.components*i.byteLength;case Gr:case Wr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Fo:case ko:return Math.max(a,16)*Math.max(t,8)/4;case Uo:case No:return Math.max(a,8)*Math.max(t,8)/2;case Oo:case zo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case tl:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case el:case nl:case il:return Math.ceil(a/4)*Math.ceil(t/4)*16;case sl:case rl:return Math.ceil(a/4)*Math.ceil(t/4)*8;case al:case ol:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function im(a){switch(a){case Tn:case Du:return{byteLength:1,components:1};case ks:case Lu:case os:return{byteLength:2,components:1};case bl:case El:return{byteLength:2,components:4};case ei:case wl:case wn:return{byteLength:4,components:1};case Iu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let a=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function sm(a){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=a.createBuffer();a.bindBuffer(l,d),a.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=a.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(a.bindBuffer(c,o),u.length===0)a.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];a.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(a.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:r}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Cm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Km=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:vm,iridescence_fragment:xm,bumpmap_pars_fragment:_m,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:wm,color_fragment:bm,color_pars_fragment:Em,color_pars_vertex:Tm,color_vertex:Am,common:Rm,cube_uv_reflection_fragment:Cm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Lm,emissivemap_fragment:Im,emissivemap_pars_fragment:Um,colorspace_fragment:Fm,colorspace_pars_fragment:Nm,envmap_fragment:km,envmap_common_pars_fragment:Om,envmap_pars_fragment:zm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:Hm,fog_vertex:Vm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:$m,lights_lambert_fragment:Ym,lights_lambert_pars_fragment:jm,lights_pars_begin:Km,lights_toon_fragment:Jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:v0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:M0,morphtarget_vertex:y0,normal_fragment_begin:S0,normal_fragment_maps:w0,normal_pars_fragment:b0,normal_pars_vertex:E0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:D0,opaque_fragment:L0,packing:I0,premultiplied_alpha_fragment:U0,project_vertex:F0,dithering_fragment:N0,dithering_pars_fragment:k0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:H0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:$0,specularmap_fragment:Y0,specularmap_pars_fragment:j0,tonemapping_fragment:K0,tonemapping_pars_fragment:Z0,transmission_fragment:J0,transmission_pars_fragment:Q0,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distanceRGBA_vert:dg,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:vg,meshbasic_vert:xg,meshbasic_frag:_g,meshlambert_vert:Mg,meshlambert_frag:yg,meshmatcap_vert:Sg,meshmatcap_frag:wg,meshnormal_vert:bg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Dg,points_vert:Lg,points_frag:Ig,shadow_vert:Ug,shadow_frag:Fg,sprite_vert:Ng,sprite_frag:kg},lt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},yn={basic:{uniforms:Ge([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ge([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ge([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ge([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ge([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ge([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ge([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ge([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ge([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ge([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ge([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Ge([lt.common,lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Ge([lt.lights,lt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};yn.physical={uniforms:Ge([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const wr={r:0,b:0,g:0},hi=new ze,Og=new Pt;function zg(a,t,e,n,i,s,r){const o=new Lt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=g(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);const A=a.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===la)?(h===void 0&&(h=new se(new Oe(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:ss(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),hi.copy(x.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(hi)),h.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ne,(u!==T||d!==T.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new se(new Ke(2,2),new Be({name:"BackgroundMaterial",uniforms:ss(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(T.colorSpace)!==ne,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(wr,Xu(a)),n.buffers.color.setClear(wr.r,wr.g,wr.b,x,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m,dispose:_}}function Bg(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function o(y,L,k,B,W){let q=!1;const G=u(B,k,L);s!==G&&(s=G,c(s.object)),q=f(y,B,k,W),q&&g(y,B,k,W),W!==null&&t.update(W,a.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(y,L,k,B),W!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return a.createVertexArray()}function c(y){return a.bindVertexArray(y)}function h(y){return a.deleteVertexArray(y)}function u(y,L,k){const B=k.wireframe===!0;let W=n[y.id];W===void 0&&(W={},n[y.id]=W);let q=W[L.id];q===void 0&&(q={},W[L.id]=q);let G=q[B];return G===void 0&&(G=d(l()),q[B]=G),G}function d(y){const L=[],k=[],B=[];for(let W=0;W<e;W++)L[W]=0,k[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:y,attributes:{},index:null}}function f(y,L,k,B){const W=s.attributes,q=L.attributes;let G=0;const tt=k.getAttributes();for(const X in tt)if(tt[X].location>=0){const ft=W[X];let gt=q[X];if(gt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(y,L,k,B){const W={},q=L.attributes;let G=0;const tt=k.getAttributes();for(const X in tt)if(tt[X].location>=0){let ft=q[X];ft===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),W[X]=gt,G++}s.attributes=W,s.attributesNum=G,s.index=B}function v(){const y=s.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;k[y]=1,B[y]===0&&(a.enableVertexAttribArray(y),B[y]=1),W[y]!==L&&(a.vertexAttribDivisor(y,L),W[y]=L)}function _(){const y=s.newAttributes,L=s.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==y[k]&&(a.disableVertexAttribArray(k),L[k]=0)}function M(y,L,k,B,W,q,G){G===!0?a.vertexAttribIPointer(y,L,k,W,q):a.vertexAttribPointer(y,L,k,B,W,q)}function x(y,L,k,B){v();const W=B.attributes,q=k.getAttributes(),G=L.defaultAttributeValues;for(const tt in q){const X=q[tt];if(X.location>=0){let ot=W[tt];if(ot===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ot!==void 0){const ft=ot.normalized,gt=ot.itemSize,Wt=t.get(ot);if(Wt===void 0)continue;const oe=Wt.buffer,ue=Wt.type,Jt=Wt.bytesPerElement,j=ue===a.INT||ue===a.UNSIGNED_INT||ot.gpuType===wl;if(ot.isInterleavedBufferAttribute){const Q=ot.data,vt=Q.stride,kt=ot.offset;if(Q.isInstancedInterleavedBuffer){for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt);a.bindBuffer(a.ARRAY_BUFFER,oe);for(let Tt=0;Tt<X.locationSize;Tt++)M(X.location+Tt,gt/X.locationSize,ue,ft,vt*Jt,(kt+gt/X.locationSize*Tt)*Jt,j)}else{if(ot.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)p(X.location+Q,ot.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q);a.bindBuffer(a.ARRAY_BUFFER,oe);for(let Q=0;Q<X.locationSize;Q++)M(X.location+Q,gt/X.locationSize,ue,ft,gt*Jt,gt/X.locationSize*Q*Jt,j)}}else if(G!==void 0){const ft=G[tt];if(ft!==void 0)switch(ft.length){case 2:a.vertexAttrib2fv(X.location,ft);break;case 3:a.vertexAttrib3fv(X.location,ft);break;case 4:a.vertexAttrib4fv(X.location,ft);break;default:a.vertexAttrib1fv(X.location,ft)}}}}_()}function T(){P();for(const y in n){const L=n[y];for(const k in L){const B=L[k];for(const W in B)h(B[W].object),delete B[W];delete L[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const B=L[k];for(const W in B)h(B[W].object),delete B[W];delete L[k]}delete n[y.id]}function C(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const B=k[y.id];for(const W in B)h(B[W].object),delete B[W];delete k[y.id]}}function P(){S(),r=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Hg(a,t,e){let n;function i(c){n=c}function s(c,h){a.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(a.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vg(a,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=a.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==un&&n.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const P=C===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Tn&&n.convert(C)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!P)}function l(C){if(C==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Gg(a){const t=this;let e=null,n=0,i=!1,s=!1;const r=new fi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=a.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const _=s?0:n,M=_*4;let x=p.clippingState||null;l.value=x,x=h(g,d,M,f);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Wg(a){let t=new WeakMap;function e(r,o){return o===Do?r.mapping=ts:o===Lo&&(r.mapping=es),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Do||o===Lo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Ip(l.height);return c.fromEquirectangularTexture(a,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ji=4,Yc=[.125,.215,.35,.446,.526,.582],gi=20,Ka=new kl,jc=new Lt;let Za=null,Ja=0,Qa=0,to=!1;const pi=(1+Math.sqrt(5))/2,Gi=1/pi,Kc=[new R(-pi,Gi,0),new R(pi,Gi,0),new R(-Gi,0,pi),new R(Gi,0,pi),new R(0,pi,-Gi),new R(0,pi,Gi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Xg=new R;class Zc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:o=Xg}=s;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ja,Qa),this._renderer.xr.enabled=to,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:os,format:un,colorSpace:is,depthBuffer:!1},i=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(s)),this._blurMaterial=$g(s,t,e)}return i}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,i,s){const l=new en(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jc),u.toneMapping=Jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new je({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new se(new Oe,v);let p=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(jc),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const T=this._cubeSize;br(i,x*T,M>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Kc[(i-s-1)%Kc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new se(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let _=0;for(let C=0;C<gi;++C){const P=C/v,S=Math.exp(-P*P/2);p.push(S),C===0?_+=S:C<m&&(_+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[i],T=3*x*(i>M-ji?i-M+ji:0),A=4*(this._cubeSize-x);br(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Ka)}}function qg(a){const t=[],e=[],n=[];let i=a;const s=a-ji+1+Yc.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>a-ji?l=Yc[r-a+ji-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,P=A>2?0:-1,S=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];_.set(S,v*g*A),M.set(d,m*g*A);const y=[A,A,A,A,A,A];x.set(y,p*g*A)}const T=new ae;T.setAttribute("position",new ce(_,v)),T.setAttribute("uv",new ce(M,m)),T.setAttribute("faceIndex",new ce(x,p)),t.push(T),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(a,t,e){const n=new En(a,t,e);return n.texture.mapping=la,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function $g(a,t,e){const n=new Float32Array(gi),i=new R(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Qc(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function th(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Yg(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Do||l===Lo,h=l===ts||l===es;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Zc(a)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Zc(a)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function jg(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kg(a,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],a.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let M=0,x=_.length;M<x;M+=3){const T=_[M+0],A=_[M+1],C=_[M+2];d.push(T,A,A,C,C,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const T=M+0,A=M+1,C=M+2;d.push(T,A,A,C,C,T)}}else return;const m=new(Bu(d)?Wu:Gu)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zg(a,t,e){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){a.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jg(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Qg(a,t,e){const n=new WeakMap,i=new jt;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*T*4*u),C=new Hu(A,x,T,u);C.type=wn,C.needsUpdate=!0;const P=M*4;for(let y=0;y<u;y++){const L=m[y],k=p[y],B=_[y],W=x*T*4*y;for(let q=0;q<L.count;q++){const G=q*P;f===!0&&(i.fromBufferAttribute(L,q),A[W+G+0]=i.x,A[W+G+1]=i.y,A[W+G+2]=i.z,A[W+G+3]=0),g===!0&&(i.fromBufferAttribute(k,q),A[W+G+4]=i.x,A[W+G+5]=i.y,A[W+G+6]=i.z,A[W+G+7]=0),v===!0&&(i.fromBufferAttribute(B,q),A[W+G+8]=i.x,A[W+G+9]=i.y,A[W+G+10]=i.z,A[W+G+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Rt(x,T)},n.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(a,"morphTargetBaseInfluence",g),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function tv(a,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const td=new Le,eh=new Il(1,1),ed=new Hu,nd=new gp,id=new $u,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function cs(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let s=nh[i];if(s===void 0&&(s=new Float32Array(i),nh[i]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function be(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function Ee(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function fa(a,t){let e=ih[t];e===void 0&&(e=new Int32Array(t),ih[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function ev(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function nv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;a.uniform2fv(this.addr,t),Ee(e,t)}}function iv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;a.uniform3fv(this.addr,t),Ee(e,t)}}function sv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;a.uniform4fv(this.addr,t),Ee(e,t)}}function rv(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;ah.set(n),a.uniformMatrix2fv(this.addr,!1,ah),Ee(e,n)}}function av(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;rh.set(n),a.uniformMatrix3fv(this.addr,!1,rh),Ee(e,n)}}function ov(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(be(e,n))return;sh.set(n),a.uniformMatrix4fv(this.addr,!1,sh),Ee(e,n)}}function lv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function cv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;a.uniform2iv(this.addr,t),Ee(e,t)}}function hv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;a.uniform3iv(this.addr,t),Ee(e,t)}}function uv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;a.uniform4iv(this.addr,t),Ee(e,t)}}function dv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function fv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;a.uniform2uiv(this.addr,t),Ee(e,t)}}function pv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;a.uniform3uiv(this.addr,t),Ee(e,t)}}function mv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;a.uniform4uiv(this.addr,t),Ee(e,t)}}function gv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(eh.compareFunction=zu,s=eh):s=td,e.setTexture2D(t||s,i)}function vv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nd,i)}function xv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||id,i)}function _v(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ed,i)}function Mv(a){switch(a){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return av;case 35676:return ov;case 5124:case 35670:return lv;case 35667:case 35671:return cv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return dv;case 36294:return fv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}function yv(a,t){a.uniform1fv(this.addr,t)}function Sv(a,t){const e=cs(t,this.size,2);a.uniform2fv(this.addr,e)}function wv(a,t){const e=cs(t,this.size,3);a.uniform3fv(this.addr,e)}function bv(a,t){const e=cs(t,this.size,4);a.uniform4fv(this.addr,e)}function Ev(a,t){const e=cs(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Tv(a,t){const e=cs(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Av(a,t){const e=cs(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Rv(a,t){a.uniform1iv(this.addr,t)}function Cv(a,t){a.uniform2iv(this.addr,t)}function Pv(a,t){a.uniform3iv(this.addr,t)}function Dv(a,t){a.uniform4iv(this.addr,t)}function Lv(a,t){a.uniform1uiv(this.addr,t)}function Iv(a,t){a.uniform2uiv(this.addr,t)}function Uv(a,t){a.uniform3uiv(this.addr,t)}function Fv(a,t){a.uniform4uiv(this.addr,t)}function Nv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);be(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||td,s[r])}function kv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);be(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||nd,s[r])}function Ov(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);be(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||id,s[r])}function zv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);be(n,s)||(a.uniform1iv(this.addr,s),Ee(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ed,s[r])}function Bv(a){switch(a){case 5126:return yv;case 35664:return Sv;case 35665:return wv;case 35666:return bv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Dv;case 5125:return Lv;case 36294:return Iv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return zv}}class Hv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}}class Vv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bv(e.type)}}class Gv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function oh(a,t){a.seq.push(t),a.map[t.id]=t}function Wv(a,t,e){const n=a.name,i=n.length;for(eo.lastIndex=0;;){const s=eo.exec(n),r=eo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){oh(e,c===void 0?new Hv(o,a,t):new Vv(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new Gv(o),oh(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Wv(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function lh(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Xv=37297;let qv=0;function $v(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ch=new Vt;function Yv(a){Zt._getMatrix(ch,Zt.workingColorSpace,a);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(a)){case Zr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function hh(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$v(a.getShaderSource(t),o)}else return s}function jv(a,t){const e=Yv(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kv(a,t){let e;switch(t){case Wf:e="Linear";break;case Xf:e="Reinhard";break;case qf:e="Cineon";break;case $f:e="ACESFilmic";break;case jf:e="AgX";break;case Kf:e="Neutral";break;case Yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new R;function Zv(){Zt.getLuminanceCoefficients(Er);const a=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jv(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Qv(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(t,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ls(a){return a!==""}function uh(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(a){return a.replace(ex,ix)}const nx=new Map;function ix(a,t){let e=zt[t];if(e===void 0){const n=nx.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ul(e)}const sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(a){return a.replace(sx,rx)}function rx(a,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function ph(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ax(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function ox(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function cx(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Gf:t="ENVMAP_BLENDING_ADD";break}return t}function hx(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(a,t,e,n){const i=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=ax(e),c=ox(e),h=lx(e),u=cx(e),d=hx(e),f=Jv(e),g=Qv(s),v=i.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,jv("linearToOutputTexel",e.outputColorSpace),Zv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),r=ul(r),r=uh(r,e),r=dh(r,e),o=ul(o),o=uh(o,e),o=dh(o,e),r=fh(r),o=fh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+r,x=_+p+o,T=lh(i,i.VERTEX_SHADER,M),A=lh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(L){if(a.debug.checkShaderErrors){const k=i.getProgramInfoLog(v)||"",B=i.getShaderInfoLog(T)||"",W=i.getShaderInfoLog(A)||"",q=k.trim(),G=B.trim(),tt=W.trim();let X=!0,ot=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,v,T,A);else{const ft=hh(i,T,"vertex"),gt=hh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+ft+`
`+gt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||tt==="")&&(ot=!1);ot&&(L.diagnostics={runnable:X,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:tt,prefix:p}})}i.deleteShader(T),i.deleteShader(A),P=new $r(i,v),S=tx(i,v)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Xv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let dx=0;class fx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new px(t),e.set(t,n)),n}}class px{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}}function mx(a,t,e,n,i,s,r){const o=new Pl,l=new fx,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,L,k,B){const W=k.fog,q=B.geometry,G=S.isMeshStandardMaterial?k.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),X=tt&&tt.mapping===la?tt.image.height:null,ot=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ft!==void 0?ft.length:0;let Wt=0;q.morphAttributes.position!==void 0&&(Wt=1),q.morphAttributes.normal!==void 0&&(Wt=2),q.morphAttributes.color!==void 0&&(Wt=3);let oe,ue,Jt,j;if(ot){const Qt=yn[ot];oe=Qt.vertexShader,ue=Qt.fragmentShader}else oe=S.vertexShader,ue=S.fragmentShader,l.update(S),Jt=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const Q=a.getRenderTarget(),vt=a.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,Yt=!!S.map,Ie=!!S.matcap,I=!!tt,de=!!S.aoMap,Bt=!!S.lightMap,Ft=!!S.bumpMap,Mt=!!S.normalMap,fe=!!S.displacementMap,yt=!!S.emissiveMap,Gt=!!S.metalnessMap,Te=!!S.roughnessMap,_e=S.anisotropy>0,D=S.clearcoat>0,w=S.dispersion>0,z=S.iridescence>0,Y=S.sheen>0,J=S.transmission>0,$=_e&&!!S.anisotropyMap,Et=D&&!!S.clearcoatMap,rt=D&&!!S.clearcoatNormalMap,St=D&&!!S.clearcoatRoughnessMap,wt=z&&!!S.iridescenceMap,it=z&&!!S.iridescenceThicknessMap,ut=Y&&!!S.sheenColorMap,Ut=Y&&!!S.sheenRoughnessMap,bt=!!S.specularMap,ct=!!S.specularColorMap,Ht=!!S.specularIntensityMap,U=J&&!!S.transmissionMap,st=J&&!!S.thicknessMap,at=!!S.gradientMap,mt=!!S.alphaMap,et=S.alphaTest>0,K=!!S.alphaHash,_t=!!S.extensions;let Ot=Jn;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ot=a.toneMapping);const le={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:oe,fragmentShader:ue,defines:S.defines,customVertexShaderID:Jt,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?a.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:is,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:Ie,envMap:I,envMapMode:I&&tt.mapping,envMapCubeUVHeight:X,aoMap:de,lightMap:Bt,bumpMap:Ft,normalMap:Mt,displacementMap:d&&fe,emissiveMap:yt,normalMapObjectSpace:Mt&&S.normalMapType===tp,normalMapTangentSpace:Mt&&S.normalMapType===Ou,metalnessMap:Gt,roughnessMap:Te,anisotropy:_e,anisotropyMap:$,clearcoat:D,clearcoatMap:Et,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:w,iridescence:z,iridescenceMap:wt,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:ut,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:ct,specularIntensityMap:Ht,transmission:J,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:S.transparent===!1&&S.blending===Zn&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:K,combine:S.combine,mapUv:Yt&&v(S.map.channel),aoMapUv:de&&v(S.aoMap.channel),lightMapUv:Bt&&v(S.lightMap.channel),bumpMapUv:Ft&&v(S.bumpMap.channel),normalMapUv:Mt&&v(S.normalMap.channel),displacementMapUv:fe&&v(S.displacementMap.channel),emissiveMapUv:yt&&v(S.emissiveMap.channel),metalnessMapUv:Gt&&v(S.metalnessMap.channel),roughnessMapUv:Te&&v(S.roughnessMap.channel),anisotropyMapUv:$&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(S.sheenRoughnessMap.channel),specularMapUv:bt&&v(S.specularMap.channel),specularColorMapUv:ct&&v(S.specularColorMap.channel),specularIntensityMapUv:Ht&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:st&&v(S.thicknessMap.channel),alphaMapUv:mt&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Mt||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Yt||mt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Wt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:a.shadowMap.enabled&&L.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ke,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(y,S),M(y,S),y.push(a.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function _(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const y=g[S.type];let L;if(y){const k=yn[y];L=Cp.clone(k.uniforms)}else L=S.uniforms;return L}function T(S,y){let L;for(let k=0,B=h.length;k<B;k++){const W=h[k];if(W.cacheKey===y){L=W,++L.usedTimes;break}}return L===void 0&&(L=new ux(a,y,S,s),h.push(L)),L}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:P}}function gx(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,l){a.get(r)[o]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function vx(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function mh(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function gh(){const a=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,m){let p=a[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},a[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||vx),n.length>1&&n.sort(d||mh),i.length>1&&i.sort(d||mh)}function h(){for(let u=t,d=a.length;u<d;u++){const f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function xx(){let a=new WeakMap;function t(n,i){const s=a.get(n);let r;return s===void 0?(r=new gh,a.set(n,[r])):i>=s.length?(r=new gh,s.push(r)):r=s[i],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function _x(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Lt};break;case"SpotLight":e={position:new R,direction:new R,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new R,halfWidth:new R,halfHeight:new R};break}return a[t.id]=e,e}}}function Mx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let yx=0;function Sx(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function wx(a){const t=new _x,e=Mx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,s=new Pt,r=new Pt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,T=0,A=0,C=0;c.sort(Sx);for(let S=0,y=c.length;S<y;S++){const L=c[S],k=L.color,B=L.intensity,W=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],B);C++}else if(L.isDirectionalLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=G,f++}else if(L.isSpotLight){const G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(k).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const tt=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,tt.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=tt.matrix,L.castShadow){const X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=q,x++}v++}else if(L.isRectAreaLight){const G=t.get(L);G.color.copy(k).multiplyScalar(B),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){const G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const tt=L.shadow,X=e.get(L);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=G,g++}else if(L.isHemisphereLight){const G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(B),G.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==_||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==T||P.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=_,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=T,P.numLightProbes=C,n.version=yx++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function vh(a){const t=new wx(a),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function bx(a){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let o;return r===void 0?(o=new vh(a),t.set(i,[o])):s>=r.length?(o=new vh(a),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ax(a,t,e){let n=new ha;const i=new Rt,s=new Rt,r=new jt,o=new Xp({depthPacking:Qf}),l=new qp,c={},h=e.maxTextureSize,u={[ti]:Xe,[Xe]:ti,[ke]:ke},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Ex,fragmentShader:Tx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(A,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=a.getRenderTarget(),y=a.getActiveCubeFace(),L=a.getActiveMipmapLevel(),k=a.state;k.setBlending(Fn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=p!==Un&&this.type===Un,W=p===Un&&this.type!==Un;for(let q=0,G=A.length;q<G;q++){const tt=A[q],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ot=X.getFrameExtents();if(i.multiply(ot),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ot.x),i.x=s.x*ot.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ot.y),i.y=s.y*ot.y,X.mapSize.y=s.y)),X.map===null||B===!0||W===!0){const gt=this.type!==Un?{minFilter:qe,magFilter:qe}:{};X.map!==null&&X.map.dispose(),X.map=new En(i.x,i.y,gt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}a.setRenderTarget(X.map),a.clear();const ft=X.getViewportCount();for(let gt=0;gt<ft;gt++){const Wt=X.getViewport(gt);r.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),k.viewport(r),X.updateMatrices(tt,gt),n=X.getFrustum(),x(C,P,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Un&&_(X,P),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(S,y,L)};function _(A,C){const P=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(C,null,P,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(C,null,P,f,v,null)}function M(A,C,P,S){let y=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?l:o,a.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=y.uuid,B=C.uuid;let W=c[k];W===void 0&&(W={},c[k]=W);let q=W[B];q===void 0&&(q=y.clone(),W[B]=q,C.addEventListener("dispose",T)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,S===Un?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=a.properties.get(y);k.light=P}return y}function x(A,C,P,S,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=t.update(A),W=A.material;if(Array.isArray(W)){const q=B.groups;for(let G=0,tt=q.length;G<tt;G++){const X=q[G],ot=W[X.materialIndex];if(ot&&ot.visible){const ft=M(A,ot,S,y);A.onBeforeShadow(a,A,C,P,B,ft,X),a.renderBufferDirect(P,null,B,ft,A,X),A.onAfterShadow(a,A,C,P,B,ft,X)}}}else if(W.visible){const q=M(A,W,S,y);A.onBeforeShadow(a,A,C,P,B,q,null),a.renderBufferDirect(P,null,B,q,A,null),A.onAfterShadow(a,A,C,P,B,q,null)}}const k=A.children;for(let B=0,W=k.length;B<W;B++)x(k[B],C,P,S,y)}function T(A){A.target.removeEventListener("dispose",T);for(const P in c){const S=c[P],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Rx={[bo]:Eo,[To]:Co,[Ao]:Po,[Qi]:Ro,[Eo]:bo,[Co]:To,[Po]:Ao,[Ro]:Qi};function Cx(a,t){function e(){let U=!1;const st=new jt;let at=null;const mt=new jt(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(a.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,K,_t,Ot,le){le===!0&&(et*=Ot,K*=Ot,_t*=Ot),st.set(et,K,_t,Ot),mt.equals(st)===!1&&(a.clearColor(et,K,_t,Ot),mt.copy(st))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,mt=null,et=null;return{setReversed:function(K){if(st!==K){const _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=K;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(K){K?Q(a.DEPTH_TEST):vt(a.DEPTH_TEST)},setMask:function(K){at!==K&&!U&&(a.depthMask(K),at=K)},setFunc:function(K){if(st&&(K=Rx[K]),mt!==K){switch(K){case bo:a.depthFunc(a.NEVER);break;case Eo:a.depthFunc(a.ALWAYS);break;case To:a.depthFunc(a.LESS);break;case Qi:a.depthFunc(a.LEQUAL);break;case Ao:a.depthFunc(a.EQUAL);break;case Ro:a.depthFunc(a.GEQUAL);break;case Co:a.depthFunc(a.GREATER);break;case Po:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}mt=K}},setLocked:function(K){U=K},setClear:function(K){et!==K&&(st&&(K=1-K),a.clearDepth(K),et=K)},reset:function(){U=!1,at=null,mt=null,et=null,st=!1}}}function i(){let U=!1,st=null,at=null,mt=null,et=null,K=null,_t=null,Ot=null,le=null;return{setTest:function(Qt){U||(Qt?Q(a.STENCIL_TEST):vt(a.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!U&&(a.stencilMask(Qt),st=Qt)},setFunc:function(Qt,An,_n){(at!==Qt||mt!==An||et!==_n)&&(a.stencilFunc(Qt,An,_n),at=Qt,mt=An,et=_n)},setOp:function(Qt,An,_n){(K!==Qt||_t!==An||Ot!==_n)&&(a.stencilOp(Qt,An,_n),K=Qt,_t=An,Ot=_n)},setLocked:function(Qt){U=Qt},setClear:function(Qt){le!==Qt&&(a.clearStencil(Qt),le=Qt)},reset:function(){U=!1,st=null,at=null,mt=null,et=null,K=null,_t=null,Ot=null,le=null}}}const s=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,A=null,C=new Lt(0,0,0),P=0,S=!1,y=null,L=null,k=null,B=null,W=null;const q=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=tt>=2);let ot=null,ft={};const gt=a.getParameter(a.SCISSOR_BOX),Wt=a.getParameter(a.VIEWPORT),oe=new jt().fromArray(gt),ue=new jt().fromArray(Wt);function Jt(U,st,at,mt){const et=new Uint8Array(4),K=a.createTexture();a.bindTexture(U,K),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let _t=0;_t<at;_t++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(st,0,a.RGBA,1,1,mt,0,a.RGBA,a.UNSIGNED_BYTE,et):a.texImage2D(st+_t,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,et);return K}const j={};j[a.TEXTURE_2D]=Jt(a.TEXTURE_2D,a.TEXTURE_2D,1),j[a.TEXTURE_CUBE_MAP]=Jt(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[a.TEXTURE_2D_ARRAY]=Jt(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),j[a.TEXTURE_3D]=Jt(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(a.DEPTH_TEST),r.setFunc(Qi),Ft(!1),Mt(hc),Q(a.CULL_FACE),de(Fn);function Q(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function kt(U,st){return u[U]!==st?(a.bindFramebuffer(U,st),u[U]=st,U===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=st),U===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(U,st){let at=f,mt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));const et=U.textures;if(at.length!==et.length||at[0]!==a.COLOR_ATTACHMENT0){for(let K=0,_t=et.length;K<_t;K++)at[K]=a.COLOR_ATTACHMENT0+K;at.length=et.length,mt=!0}}else at[0]!==a.BACK&&(at[0]=a.BACK,mt=!0);mt&&a.drawBuffers(at)}function Yt(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const Ie={[mi]:a.FUNC_ADD,[Tf]:a.FUNC_SUBTRACT,[Af]:a.FUNC_REVERSE_SUBTRACT};Ie[Rf]=a.MIN,Ie[Cf]=a.MAX;const I={[Cu]:a.ZERO,[Pf]:a.ONE,[Df]:a.SRC_COLOR,[Kr]:a.SRC_ALPHA,[kf]:a.SRC_ALPHA_SATURATE,[Ff]:a.DST_COLOR,[If]:a.DST_ALPHA,[Lf]:a.ONE_MINUS_SRC_COLOR,[Ns]:a.ONE_MINUS_SRC_ALPHA,[Nf]:a.ONE_MINUS_DST_COLOR,[Uf]:a.ONE_MINUS_DST_ALPHA,[Of]:a.CONSTANT_COLOR,[zf]:a.ONE_MINUS_CONSTANT_COLOR,[Bf]:a.CONSTANT_ALPHA,[Hf]:a.ONE_MINUS_CONSTANT_ALPHA};function de(U,st,at,mt,et,K,_t,Ot,le,Qt){if(U===Fn){v===!0&&(vt(a.BLEND),v=!1);return}if(v===!1&&(Q(a.BLEND),v=!0),U!==Ru){if(U!==m||Qt!==S){if((p!==mi||x!==mi)&&(a.blendEquation(a.FUNC_ADD),p=mi,x=mi),Qt)switch(U){case Zn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.ONE,a.ONE);break;case uc:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case dc:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case uc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,T=null,A=null,C.set(0,0,0),P=0,m=U,S=Qt}return}et=et||st,K=K||at,_t=_t||mt,(st!==p||et!==x)&&(a.blendEquationSeparate(Ie[st],Ie[et]),p=st,x=et),(at!==_||mt!==M||K!==T||_t!==A)&&(a.blendFuncSeparate(I[at],I[mt],I[K],I[_t]),_=at,M=mt,T=K,A=_t),(Ot.equals(C)===!1||le!==P)&&(a.blendColor(Ot.r,Ot.g,Ot.b,le),C.copy(Ot),P=le),m=U,S=!1}function Bt(U,st){U.side===ke?vt(a.CULL_FACE):Q(a.CULL_FACE);let at=U.side===Xe;st&&(at=!at),Ft(at),U.blending===Zn&&U.transparent===!1?de(Fn):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(a.SAMPLE_ALPHA_TO_COVERAGE):vt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){y!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),y=U)}function Mt(U){U!==bf?(Q(a.CULL_FACE),U!==L&&(U===hc?a.cullFace(a.BACK):U===Ef?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):vt(a.CULL_FACE),L=U}function fe(U){U!==k&&(G&&a.lineWidth(U),k=U)}function yt(U,st,at){U?(Q(a.POLYGON_OFFSET_FILL),(B!==st||W!==at)&&(a.polygonOffset(st,at),B=st,W=at)):vt(a.POLYGON_OFFSET_FILL)}function Gt(U){U?Q(a.SCISSOR_TEST):vt(a.SCISSOR_TEST)}function Te(U){U===void 0&&(U=a.TEXTURE0+q-1),ot!==U&&(a.activeTexture(U),ot=U)}function _e(U,st,at){at===void 0&&(ot===null?at=a.TEXTURE0+q-1:at=ot);let mt=ft[at];mt===void 0&&(mt={type:void 0,texture:void 0},ft[at]=mt),(mt.type!==U||mt.texture!==st)&&(ot!==at&&(a.activeTexture(at),ot=at),a.bindTexture(U,st||j[U]),mt.type=U,mt.texture=st)}function D(){const U=ft[ot];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){oe.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Ut(U){ue.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function bt(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let mt=at.get(U);mt===void 0&&(mt=a.getUniformBlockIndex(st,U.name),at.set(U,mt))}function ct(U,st){const mt=c.get(st).get(U);l.get(st)!==mt&&(a.uniformBlockBinding(st,mt,U.__bindingPointIndex),l.set(st,mt))}function Ht(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},ot=null,ft={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,A=null,C=new Lt(0,0,0),P=0,S=!1,y=null,L=null,k=null,B=null,W=null,oe.set(0,0,a.canvas.width,a.canvas.height),ue.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Q,disable:vt,bindFramebuffer:kt,drawBuffers:Tt,useProgram:Yt,setBlending:de,setMaterial:Bt,setFlipSided:Ft,setCullFace:Mt,setLineWidth:fe,setPolygonOffset:yt,setScissorTest:Gt,activeTexture:Te,bindTexture:_e,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:wt,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:St,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:$,compressedTexSubImage3D:Et,scissor:ut,viewport:Ut,reset:Ht}}function Px(a,t,e,n,i,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return f?new OffscreenCanvas(D,w):Hs("canvas")}function v(D,w,z){let Y=1;const J=_e(D);if((J.width>z||J.height>z)&&(Y=z/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const $=Math.floor(Y*J.width),Et=Math.floor(Y*J.height);u===void 0&&(u=g($,Et));const rt=w?g($,Et):u;return rt.width=$,rt.height=Et,rt.getContext("2d").drawImage(D,0,0,$,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Et+")."),rt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){a.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?a.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(D,w,z,Y,J=!1){if(D!==null){if(a[D]!==void 0)return a[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=w;if(w===a.RED&&(z===a.FLOAT&&($=a.R32F),z===a.HALF_FLOAT&&($=a.R16F),z===a.UNSIGNED_BYTE&&($=a.R8)),w===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.R8UI),z===a.UNSIGNED_SHORT&&($=a.R16UI),z===a.UNSIGNED_INT&&($=a.R32UI),z===a.BYTE&&($=a.R8I),z===a.SHORT&&($=a.R16I),z===a.INT&&($=a.R32I)),w===a.RG&&(z===a.FLOAT&&($=a.RG32F),z===a.HALF_FLOAT&&($=a.RG16F),z===a.UNSIGNED_BYTE&&($=a.RG8)),w===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RG8UI),z===a.UNSIGNED_SHORT&&($=a.RG16UI),z===a.UNSIGNED_INT&&($=a.RG32UI),z===a.BYTE&&($=a.RG8I),z===a.SHORT&&($=a.RG16I),z===a.INT&&($=a.RG32I)),w===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGB8UI),z===a.UNSIGNED_SHORT&&($=a.RGB16UI),z===a.UNSIGNED_INT&&($=a.RGB32UI),z===a.BYTE&&($=a.RGB8I),z===a.SHORT&&($=a.RGB16I),z===a.INT&&($=a.RGB32I)),w===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGBA8UI),z===a.UNSIGNED_SHORT&&($=a.RGBA16UI),z===a.UNSIGNED_INT&&($=a.RGBA32UI),z===a.BYTE&&($=a.RGBA8I),z===a.SHORT&&($=a.RGBA16I),z===a.INT&&($=a.RGBA32I)),w===a.RGB&&(z===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),z===a.UNSIGNED_INT_10F_11F_11F_REV&&($=a.R11F_G11F_B10F)),w===a.RGBA){const Et=J?Zr:Zt.getTransfer(Y);z===a.FLOAT&&($=a.RGBA32F),z===a.HALF_FLOAT&&($=a.RGBA16F),z===a.UNSIGNED_BYTE&&($=Et===ne?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(D,w){let z;return D?w===null||w===ei||w===Os?z=a.DEPTH24_STENCIL8:w===wn?z=a.DEPTH32F_STENCIL8:w===ks&&(z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===Os?z=a.DEPTH_COMPONENT24:w===wn?z=a.DEPTH_COMPONENT32F:w===ks&&(z=a.DEPTH_COMPONENT16),z}function T(D,w){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==qe&&D.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function A(D){const w=D.target;w.removeEventListener("dispose",A),P(w),w.isVideoTexture&&h.delete(w)}function C(D){const w=D.target;w.removeEventListener("dispose",C),y(w)}function P(D){const w=n.get(D);if(w.__webglInit===void 0)return;const z=D.source,Y=d.get(z);if(Y){const J=Y[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(D),Object.keys(Y).length===0&&d.delete(z)}n.remove(D)}function S(D){const w=n.get(D);a.deleteTexture(w.__webglTexture);const z=D.source,Y=d.get(z);delete Y[w.__cacheKey],r.memory.textures--}function y(D){const w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let J=0;J<w.__webglFramebuffer[Y].length;J++)a.deleteFramebuffer(w.__webglFramebuffer[Y][J]);else a.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)a.deleteFramebuffer(w.__webglFramebuffer[Y]);else a.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&a.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&a.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&a.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&a.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const z=D.textures;for(let Y=0,J=z.length;Y<J;Y++){const $=n.get(z[Y]);$.__webglTexture&&(a.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(z[Y])}n.remove(D)}let L=0;function k(){L=0}function B(){const D=L;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),L+=1,D}function W(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function q(D,w){const z=n.get(D);if(D.isVideoTexture&&Gt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&z.__version!==D.version){const Y=D.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,D,w);return}}else D.isExternalTexture&&(z.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+w)}function G(D,w){const z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){j(z,D,w);return}e.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+w)}function tt(D,w){const z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&z.__version!==D.version){j(z,D,w);return}e.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+w)}function X(D,w){const z=n.get(D);if(D.version>0&&z.__version!==D.version){Q(z,D,w);return}e.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+w)}const ot={[ns]:a.REPEAT,[vi]:a.CLAMP_TO_EDGE,[Io]:a.MIRRORED_REPEAT},ft={[qe]:a.NEAREST,[Zf]:a.NEAREST_MIPMAP_NEAREST,[Qs]:a.NEAREST_MIPMAP_LINEAR,[Ye]:a.LINEAR,[Ma]:a.LINEAR_MIPMAP_NEAREST,[xi]:a.LINEAR_MIPMAP_LINEAR},gt={[ep]:a.NEVER,[op]:a.ALWAYS,[np]:a.LESS,[zu]:a.LEQUAL,[ip]:a.EQUAL,[ap]:a.GEQUAL,[sp]:a.GREATER,[rp]:a.NOTEQUAL};function Wt(D,w){if(w.type===wn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ye||w.magFilter===Ma||w.magFilter===Qs||w.magFilter===xi||w.minFilter===Ye||w.minFilter===Ma||w.minFilter===Qs||w.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(D,a.TEXTURE_WRAP_S,ot[w.wrapS]),a.texParameteri(D,a.TEXTURE_WRAP_T,ot[w.wrapT]),(D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY)&&a.texParameteri(D,a.TEXTURE_WRAP_R,ot[w.wrapR]),a.texParameteri(D,a.TEXTURE_MAG_FILTER,ft[w.magFilter]),a.texParameteri(D,a.TEXTURE_MIN_FILTER,ft[w.minFilter]),w.compareFunction&&(a.texParameteri(D,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(D,a.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==Qs&&w.minFilter!==xi||w.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");a.texParameterf(D,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(D,w){let z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",A));const Y=w.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const $=W(w);if($!==D.__cacheKey){J[$]===void 0&&(J[$]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,z=!0),J[$].usedTimes++;const Et=J[D.__cacheKey];Et!==void 0&&(J[D.__cacheKey].usedTimes--,Et.usedTimes===0&&S(w)),D.__cacheKey=$,D.__webglTexture=J[$].texture}return z}function ue(D,w,z){return Math.floor(Math.floor(D/z)/w)}function Jt(D,w,z,Y){const $=D.updateRanges;if($.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,w.width,w.height,z,Y,w.data);else{$.sort((it,ut)=>it.start-ut.start);let Et=0;for(let it=1;it<$.length;it++){const ut=$[Et],Ut=$[it],bt=ut.start+ut.count,ct=ue(Ut.start,w.width,4),Ht=ue(ut.start,w.width,4);Ut.start<=bt+1&&ct===Ht&&ue(Ut.start+Ut.count-1,w.width,4)===ct?ut.count=Math.max(ut.count,Ut.start+Ut.count-ut.start):(++Et,$[Et]=Ut)}$.length=Et+1;const rt=a.getParameter(a.UNPACK_ROW_LENGTH),St=a.getParameter(a.UNPACK_SKIP_PIXELS),wt=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,w.width);for(let it=0,ut=$.length;it<ut;it++){const Ut=$[it],bt=Math.floor(Ut.start/4),ct=Math.ceil(Ut.count/4),Ht=bt%w.width,U=Math.floor(bt/w.width),st=ct,at=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ht),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,Ht,U,st,at,z,Y,w.data)}D.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,rt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,St),a.pixelStorei(a.UNPACK_SKIP_ROWS,wt)}}function j(D,w,z){let Y=a.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=a.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=a.TEXTURE_3D);const J=oe(D,w),$=w.source;e.bindTexture(Y,D.__webglTexture,a.TEXTURE0+z);const Et=n.get($);if($.version!==Et.__version||J===!0){e.activeTexture(a.TEXTURE0+z);const rt=Zt.getPrimaries(Zt.workingColorSpace),St=w.colorSpace===Kn?null:Zt.getPrimaries(w.colorSpace),wt=w.colorSpace===Kn||rt===St?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let it=v(w.image,!1,i.maxTextureSize);it=Te(w,it);const ut=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type);let bt=M(w.internalFormat,ut,Ut,w.colorSpace,w.isVideoTexture);Wt(Y,w);let ct;const Ht=w.mipmaps,U=w.isVideoTexture!==!0,st=Et.__version===void 0||J===!0,at=$.dataReady,mt=T(w,it);if(w.isDepthTexture)bt=x(w.format===Bs,w.type),st&&(U?e.texStorage2D(a.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(a.TEXTURE_2D,0,bt,it.width,it.height,0,ut,Ut,null));else if(w.isDataTexture)if(Ht.length>0){U&&st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let et=0,K=Ht.length;et<K;et++)ct=Ht[et],U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Ut,ct.data):e.texImage2D(a.TEXTURE_2D,et,bt,ct.width,ct.height,0,ut,Ut,ct.data);w.generateMipmaps=!1}else U?(st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,it.width,it.height),at&&Jt(w,it,ut,Ut)):e.texImage2D(a.TEXTURE_2D,0,bt,it.width,it.height,0,ut,Ut,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,mt,bt,Ht[0].width,Ht[0].height,it.depth);for(let et=0,K=Ht.length;et<K;et++)if(ct=Ht[et],w.format!==un)if(ut!==null)if(U){if(at)if(w.layerUpdates.size>0){const _t=$c(ct.width,ct.height,w.format,w.type);for(const Ot of w.layerUpdates){const le=ct.data.subarray(Ot*_t/ct.data.BYTES_PER_ELEMENT,(Ot+1)*_t/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,Ot,ct.width,ct.height,1,ut,le)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,et,bt,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,0,ct.width,ct.height,it.depth,ut,Ut,ct.data):e.texImage3D(a.TEXTURE_2D_ARRAY,et,bt,ct.width,ct.height,it.depth,0,ut,Ut,ct.data)}else{U&&st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let et=0,K=Ht.length;et<K;et++)ct=Ht[et],w.format!==un?ut!==null?U?at&&e.compressedTexSubImage2D(a.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(a.TEXTURE_2D,et,bt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,ct.width,ct.height,ut,Ut,ct.data):e.texImage2D(a.TEXTURE_2D,et,bt,ct.width,ct.height,0,ut,Ut,ct.data)}else if(w.isDataArrayTexture)if(U){if(st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,mt,bt,it.width,it.height,it.depth),at)if(w.layerUpdates.size>0){const et=$c(it.width,it.height,w.format,w.type);for(const K of w.layerUpdates){const _t=it.data.subarray(K*et/it.data.BYTES_PER_ELEMENT,(K+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ut,Ut,_t)}w.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Ut,it.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,ut,Ut,it.data);else if(w.isData3DTexture)U?(st&&e.texStorage3D(a.TEXTURE_3D,mt,bt,it.width,it.height,it.depth),at&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Ut,it.data)):e.texImage3D(a.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,ut,Ut,it.data);else if(w.isFramebufferTexture){if(st)if(U)e.texStorage2D(a.TEXTURE_2D,mt,bt,it.width,it.height);else{let et=it.width,K=it.height;for(let _t=0;_t<mt;_t++)e.texImage2D(a.TEXTURE_2D,_t,bt,et,K,0,ut,Ut,null),et>>=1,K>>=1}}else if(Ht.length>0){if(U&&st){const et=_e(Ht[0]);e.texStorage2D(a.TEXTURE_2D,mt,bt,et.width,et.height)}for(let et=0,K=Ht.length;et<K;et++)ct=Ht[et],U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,ut,Ut,ct):e.texImage2D(a.TEXTURE_2D,et,bt,ut,Ut,ct);w.generateMipmaps=!1}else if(U){if(st){const et=_e(it);e.texStorage2D(a.TEXTURE_2D,mt,bt,et.width,et.height)}at&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,ut,Ut,it)}else e.texImage2D(a.TEXTURE_2D,0,bt,ut,Ut,it);m(w)&&p(Y),Et.__version=$.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Q(D,w,z){if(w.image.length!==6)return;const Y=oe(D,w),J=w.source;e.bindTexture(a.TEXTURE_CUBE_MAP,D.__webglTexture,a.TEXTURE0+z);const $=n.get(J);if(J.version!==$.__version||Y===!0){e.activeTexture(a.TEXTURE0+z);const Et=Zt.getPrimaries(Zt.workingColorSpace),rt=w.colorSpace===Kn?null:Zt.getPrimaries(w.colorSpace),St=w.colorSpace===Kn||Et===rt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const wt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,ut=[];for(let K=0;K<6;K++)!wt&&!it?ut[K]=v(w.image[K],!0,i.maxCubemapSize):ut[K]=it?w.image[K].image:w.image[K],ut[K]=Te(w,ut[K]);const Ut=ut[0],bt=s.convert(w.format,w.colorSpace),ct=s.convert(w.type),Ht=M(w.internalFormat,bt,ct,w.colorSpace),U=w.isVideoTexture!==!0,st=$.__version===void 0||Y===!0,at=J.dataReady;let mt=T(w,Ut);Wt(a.TEXTURE_CUBE_MAP,w);let et;if(wt){U&&st&&e.texStorage2D(a.TEXTURE_CUBE_MAP,mt,Ht,Ut.width,Ut.height);for(let K=0;K<6;K++){et=ut[K].mipmaps;for(let _t=0;_t<et.length;_t++){const Ot=et[_t];w.format!==un?bt!==null?U?at&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,bt,ct,Ot.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,Ht,Ot.width,Ot.height,0,bt,ct,Ot.data)}}}else{if(et=w.mipmaps,U&&st){et.length>0&&mt++;const K=_e(ut[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,mt,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(it){U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ut[K].width,ut[K].height,bt,ct,ut[K].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,ut[K].width,ut[K].height,0,bt,ct,ut[K].data);for(let _t=0;_t<et.length;_t++){const le=et[_t].image[K].image;U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,le.width,le.height,bt,ct,le.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Ht,le.width,le.height,0,bt,ct,le.data)}}else{U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,bt,ct,ut[K]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,bt,ct,ut[K]);for(let _t=0;_t<et.length;_t++){const Ot=et[_t];U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,bt,ct,Ot.image[K]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,Ht,bt,ct,Ot.image[K])}}}m(w)&&p(a.TEXTURE_CUBE_MAP),$.__version=J.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function vt(D,w,z,Y,J,$){const Et=s.convert(z.format,z.colorSpace),rt=s.convert(z.type),St=M(z.internalFormat,Et,rt,z.colorSpace),wt=n.get(w),it=n.get(z);if(it.__renderTarget=w,!wt.__hasExternalTextures){const ut=Math.max(1,w.width>>$),Ut=Math.max(1,w.height>>$);J===a.TEXTURE_3D||J===a.TEXTURE_2D_ARRAY?e.texImage3D(J,$,St,ut,Ut,w.depth,0,Et,rt,null):e.texImage2D(J,$,St,ut,Ut,0,Et,rt,null)}e.bindFramebuffer(a.FRAMEBUFFER,D),yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Y,J,it.__webglTexture,0,fe(w)):(J===a.TEXTURE_2D||J>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Y,J,it.__webglTexture,$),e.bindFramebuffer(a.FRAMEBUFFER,null)}function kt(D,w,z){if(a.bindRenderbuffer(a.RENDERBUFFER,D),w.depthBuffer){const Y=w.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,$=x(w.stencilBuffer,J),Et=w.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=fe(w);yt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,rt,$,w.width,w.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,rt,$,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,$,w.width,w.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Et,a.RENDERBUFFER,D)}else{const Y=w.textures;for(let J=0;J<Y.length;J++){const $=Y[J],Et=s.convert($.format,$.colorSpace),rt=s.convert($.type),St=M($.internalFormat,Et,rt,$.colorSpace),wt=fe(w);z&&yt(w)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,wt,St,w.width,w.height):yt(w)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,wt,St,w.width,w.height):a.renderbufferStorage(a.RENDERBUFFER,St,w.width,w.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Tt(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const J=Y.__webglTexture,$=fe(w);if(w.depthTexture.format===zs)yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,J,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,J,0);else if(w.depthTexture.format===Bs)yt(w)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,J,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Yt(D){const w=n.get(D),z=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const Y=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){const J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=Y}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=D.texture.mipmaps;Y&&Y.length>0?Tt(w.__webglFramebuffer[0],D):Tt(w.__webglFramebuffer,D)}else if(z){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=a.createRenderbuffer(),kt(w.__webglDepthbuffer[Y],D,!1);else{const J=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Y];a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,$)}}else{const Y=D.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=a.createRenderbuffer(),kt(w.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,$)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Ie(D,w,z){const Y=n.get(D);w!==void 0&&vt(Y.__webglFramebuffer,D,D.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&Yt(D)}function I(D){const w=D.texture,z=n.get(D),Y=n.get(w);D.addEventListener("dispose",C);const J=D.textures,$=D.isWebGLCubeRenderTarget===!0,Et=J.length>1;if(Et||(Y.__webglTexture===void 0&&(Y.__webglTexture=a.createTexture()),Y.__version=w.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let St=0;St<w.mipmaps.length;St++)z.__webglFramebuffer[rt][St]=a.createFramebuffer()}else z.__webglFramebuffer[rt]=a.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)z.__webglFramebuffer[rt]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(Et)for(let rt=0,St=J.length;rt<St;rt++){const wt=n.get(J[rt]);wt.__webglTexture===void 0&&(wt.__webglTexture=a.createTexture(),r.memory.textures++)}if(D.samples>0&&yt(D)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const St=J[rt];z.__webglColorRenderbuffer[rt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const wt=s.convert(St.format,St.colorSpace),it=s.convert(St.type),ut=M(St.internalFormat,wt,it,St.colorSpace,D.isXRRenderTarget===!0),Ut=fe(D);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut,ut,D.width,D.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}a.bindRenderbuffer(a.RENDERBUFFER,null),D.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),kt(z.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if($){e.bindTexture(a.TEXTURE_CUBE_MAP,Y.__webglTexture),Wt(a.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)vt(z.__webglFramebuffer[rt][St],D,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else vt(z.__webglFramebuffer[rt],D,w,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(w)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,St=J.length;rt<St;rt++){const wt=J[rt],it=n.get(wt);let ut=a.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Wt(ut,wt),vt(z.__webglFramebuffer,D,wt,a.COLOR_ATTACHMENT0+rt,ut,0),m(wt)&&p(ut)}e.unbindTexture()}else{let rt=a.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Wt(rt,w),w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)vt(z.__webglFramebuffer[St],D,w,a.COLOR_ATTACHMENT0,rt,St);else vt(z.__webglFramebuffer,D,w,a.COLOR_ATTACHMENT0,rt,0);m(w)&&p(rt),e.unbindTexture()}D.depthBuffer&&Yt(D)}function de(D){const w=D.textures;for(let z=0,Y=w.length;z<Y;z++){const J=w[z];if(m(J)){const $=_(D),Et=n.get(J).__webglTexture;e.bindTexture($,Et),p($),e.unbindTexture()}}}const Bt=[],Ft=[];function Mt(D){if(D.samples>0){if(yt(D)===!1){const w=D.textures,z=D.width,Y=D.height;let J=a.COLOR_BUFFER_BIT;const $=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Et=n.get(D),rt=w.length>1;if(rt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const St=D.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=a.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=a.STENCIL_BUFFER_BIT)),rt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);const it=n.get(w[wt]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,it,0)}a.blitFramebuffer(0,0,z,Y,0,0,z,Y,J,a.NEAREST),l===!0&&(Bt.length=0,Ft.length=0,Bt.push(a.COLOR_ATTACHMENT0+wt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Bt.push($),Ft.push($),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Ft)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),rt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.RENDERBUFFER,Et.__webglColorRenderbuffer[wt]);const it=n.get(w[wt]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+wt,a.TEXTURE_2D,it,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[w])}}}function fe(D){return Math.min(i.maxSamples,D.samples)}function yt(D){const w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(D){const w=r.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Te(D,w){const z=D.colorSpace,Y=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||z!==is&&z!==Kn&&(Zt.getTransfer(z)===ne?(Y!==un||J!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function _e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Ie,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt}function Dx(a,t){function e(n,i=Kn){let s;const r=Zt.getTransfer(i);if(n===Tn)return a.UNSIGNED_BYTE;if(n===bl)return a.UNSIGNED_SHORT_4_4_4_4;if(n===El)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return a.BYTE;if(n===Lu)return a.SHORT;if(n===ks)return a.UNSIGNED_SHORT;if(n===wl)return a.INT;if(n===ei)return a.UNSIGNED_INT;if(n===wn)return a.FLOAT;if(n===os)return a.HALF_FLOAT;if(n===Fu)return a.ALPHA;if(n===Nu)return a.RGB;if(n===un)return a.RGBA;if(n===zs)return a.DEPTH_COMPONENT;if(n===Bs)return a.DEPTH_STENCIL;if(n===Gs)return a.RED;if(n===Tl)return a.RED_INTEGER;if(n===ku)return a.RG;if(n===Al)return a.RG_INTEGER;if(n===Rl)return a.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===qr)if(r===ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Fo||n===No||n===ko)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===zo||n===Bo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oo||n===zo)return r===ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===jo||n===Ko||n===Zo||n===Jo||n===Qo||n===tl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ho)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tl)return r===ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===nl||n===il)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===el)return r===ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===al||n===ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}const Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Ux{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ku(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Be({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fx extends ls{constructor(t,e){super();const n=this;let i=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Ux,p={},_=e.getContextAttributes();let M=null,x=null;const T=[],A=[],C=new Rt;let P=null;const S=new en;S.viewport=new jt;const y=new en;y.viewport=new jt;const L=[S,y],k=new nm;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=T[j];return Q===void 0&&(Q=new Ga,T[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=T[j];return Q===void 0&&(Q=new Ga,T[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=T[j];return Q===void 0&&(Q=new Ga,T[j]=Q),Q.getHandSpace()};function q(j){const Q=A.indexOf(j.inputSource);if(Q===-1)return;const vt=T[Q];vt!==void 0&&(vt.update(j.inputSource,j.frame,c||r),vt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",tt);for(let j=0;j<T.length;j++){const Q=A[j];Q!==null&&(A[j]=null,T[j].disconnect(Q))}B=null,W=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),f=null,d=null,u=null,i=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,kt=null,Tt=null;_.depth&&(Tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?Bs:zs,kt=_.stencil?Os:ei);const Yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:un,type:Tn,depthTexture:new Il(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:un,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(j){for(let Q=0;Q<j.removed.length;Q++){const vt=j.removed[Q],kt=A.indexOf(vt);kt>=0&&(A[kt]=null,T[kt].disconnect(vt))}for(let Q=0;Q<j.added.length;Q++){const vt=j.added[Q];let kt=A.indexOf(vt);if(kt===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=A.length){A.push(vt),kt=Yt;break}else if(A[Yt]===null){A[Yt]=vt,kt=Yt;break}if(kt===-1)break}const Tt=T[kt];Tt&&Tt.connect(vt)}}const X=new R,ot=new R;function ft(j,Q,vt){X.setFromMatrixPosition(Q.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const kt=X.distanceTo(ot),Tt=Q.projectionMatrix.elements,Yt=vt.projectionMatrix.elements,Ie=Tt[14]/(Tt[10]-1),I=Tt[14]/(Tt[10]+1),de=(Tt[9]+1)/Tt[5],Bt=(Tt[9]-1)/Tt[5],Ft=(Tt[8]-1)/Tt[0],Mt=(Yt[8]+1)/Yt[0],fe=Ie*Ft,yt=Ie*Mt,Gt=kt/(-Ft+Mt),Te=Gt*-Ft;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Te),j.translateZ(Gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Tt[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const _e=Ie+Gt,D=I+Gt,w=fe-Te,z=yt+(kt-Te),Y=de*I/D*_e,J=Bt*I/D*_e;j.projectionMatrix.makePerspective(w,z,Y,J,_e,D),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function gt(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let Q=j.near,vt=j.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=y.near=S.near=Q,k.far=y.far=S.far=vt,(B!==k.near||W!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,W=k.far),k.layers.mask=j.layers.mask|6,S.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;const kt=j.parent,Tt=k.cameras;gt(k,kt);for(let Yt=0;Yt<Tt.length;Yt++)gt(Tt[Yt],kt);Tt.length===2?ft(k,S,y):k.projectionMatrix.copy(S.projectionMatrix),Wt(j,k,kt)};function Wt(j,Q,vt){vt===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=cl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(j){return p[j]};let oe=null;function ue(j,Q){if(h=Q.getViewerPose(c||r),g=Q,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let kt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,kt=!0);for(let I=0;I<vt.length;I++){const de=vt[I];let Bt=null;if(f!==null)Bt=f.getViewport(de);else{const Mt=u.getViewSubImage(d,de);Bt=Mt.viewport,I===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let Ft=L[I];Ft===void 0&&(Ft=new en,Ft.layers.enable(I),Ft.viewport=new jt,L[I]=Ft),Ft.matrix.fromArray(de.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(de.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),I===0&&(k.matrix.copy(Ft.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kt===!0&&k.cameras.push(Ft)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const I=u.getDepthInformation(vt[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<vt.length;I++){const de=vt[I].camera;if(de){let Bt=p[de];Bt||(Bt=new Ku,p[de]=Bt);const Ft=u.getCameraImage(de);Bt.sourceTexture=Ft}}}}for(let vt=0;vt<T.length;vt++){const kt=A[vt],Tt=T[vt];kt!==null&&Tt!==void 0&&Tt.update(kt,Q,c||r)}oe&&oe(j,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Jt=new Qu;Jt.setAnimationLoop(ue),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}}const ui=new ze,Nx=new Pt;function kx(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,ui.copy(x),ui.x*=-1,ui.y*=-1,ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),m.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(ui)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ox(a,t,e,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function c(_,M){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(d(_),s[_.id]=A)}function h(_){const M=u();_.__bindingPointIndex=M;const x=a.createBuffer(),T=_.__size,A=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,T,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],x=_.uniforms,T=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let A=0,C=x.length;A<C;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let S=0,y=P.length;S<y;S++){const L=P[S];if(f(L,A,S,T)===!0){const k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let q=0;q<B.length;q++){const G=B[q],tt=v(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,a.bufferSubData(a.UNIFORM_BUFFER,k+W,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,k,L.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(_,M,x,T){const A=_.value,C=M+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const P=T[C];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[C]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(_){const M=_.uniforms;let x=0;const T=16;for(let C=0,P=M.length;C<P;C++){const S=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,L=S.length;y<L;y++){const k=S[y],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,q=B.length;W<q;W++){const G=B[W],tt=v(G),X=x%T,ot=X%tt.boundary,ft=X+ot;x+=ot,ft!==0&&T-ft<tt.storage&&(x+=T-ft),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=tt.storage}}}const A=x%T;return A>0&&(x+=T-A),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),a.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const _ in i)a.deleteBuffer(i[_]);r=[],i={},s={}}return{bind:l,update:c,dispose:p}}class zx{constructor(t={}){const{canvas:e=cp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Me;let A=0,C=0,P=null,S=-1,y=null;const L=new jt,k=new jt;let B=null;const W=new Lt(0);let q=0,G=e.width,tt=e.height,X=1,ot=null,ft=null;const gt=new jt(0,0,G,tt),Wt=new jt(0,0,G,tt);let oe=!1;const ue=new ha;let Jt=!1,j=!1;const Q=new Pt,vt=new R,kt=new jt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ie(){return P===null?X:1}let I=n;function de(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),I===null){const N="webgl2";if(I=de(N,E),I===null)throw de(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Bt,Ft,Mt,fe,yt,Gt,Te,_e,D,w,z,Y,J,$,Et,rt,St,wt,it,ut,Ut,bt,ct,Ht;function U(){Bt=new jg(I),Bt.init(),bt=new Dx(I,Bt),Ft=new Vg(I,Bt,t,bt),Mt=new Cx(I,Bt),Ft.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),fe=new Jg(I),yt=new gx,Gt=new Px(I,Bt,Mt,yt,Ft,bt,fe),Te=new Wg(x),_e=new Yg(x),D=new sm(I),ct=new Bg(I,D),w=new Kg(I,D,fe,ct),z=new tv(I,w,D,fe),it=new Qg(I,Ft,Gt),rt=new Gg(yt),Y=new mx(x,Te,_e,Bt,Ft,ct,rt),J=new kx(x,yt),$=new xx,Et=new bx(Bt),wt=new zg(x,Te,_e,Mt,z,f,l),St=new Ax(x,z,Ft),Ht=new Ox(I,fe,Ft,Mt),ut=new Hg(I,Bt,fe),Ut=new Zg(I,Bt,fe),fe.programs=Y.programs,x.capabilities=Ft,x.extensions=Bt,x.properties=yt,x.renderLists=$,x.shadowMap=St,x.state=Mt,x.info=fe}U();const st=new Fx(x,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(G,tt,!1))},this.getSize=function(E){return E.set(G,tt)},this.setSize=function(E,N,H=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,tt=N,e.width=Math.floor(E*X),e.height=Math.floor(N*X),H===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*X,tt*X).floor()},this.setDrawingBufferSize=function(E,N,H){G=E,tt=N,X=H,e.width=Math.floor(E*H),e.height=Math.floor(N*H),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,N,H,V){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,N,H,V),Mt.viewport(L.copy(gt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,N,H,V){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,N,H,V),Mt.scissor(k.copy(Wt).multiplyScalar(X).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Mt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,H=!0){let V=0;if(E){let O=!1;if(P!==null){const nt=P.texture.format;O=nt===Rl||nt===Al||nt===Tl}if(O){const nt=P.texture.type,ht=nt===Tn||nt===ei||nt===ks||nt===Os||nt===bl||nt===El,xt=wt.getClearColor(),pt=wt.getClearAlpha(),It=xt.r,Nt=xt.g,At=xt.b;ht?(g[0]=It,g[1]=Nt,g[2]=At,g[3]=pt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=It,v[1]=Nt,v[2]=At,v[3]=pt,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),wt.dispose(),$.dispose(),Et.dispose(),yt.dispose(),Te.dispose(),_e.dispose(),z.dispose(),ct.dispose(),Ht.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",_n),st.removeEventListener("sessionend",Hl),si.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=fe.autoReset,N=St.enabled,H=St.autoUpdate,V=St.needsUpdate,O=St.type;U(),fe.autoReset=E,St.enabled=N,St.autoUpdate=H,St.needsUpdate=V,St.type=O}function et(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){const N=E.target;N.removeEventListener("dispose",K),_t(N)}function _t(E){Ot(E),yt.remove(E)}function Ot(E){const N=yt.get(E).programs;N!==void 0&&(N.forEach(function(H){Y.releaseProgram(H)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,H,V,O,nt){N===null&&(N=Tt);const ht=O.isMesh&&O.matrixWorld.determinant()<0,xt=gd(E,N,H,V,O);Mt.setMaterial(V,ht);let pt=H.index,It=1;if(V.wireframe===!0){if(pt=w.getWireframeAttribute(H),pt===void 0)return;It=2}const Nt=H.drawRange,At=H.attributes.position;let qt=Nt.start*It,ee=(Nt.start+Nt.count)*It;nt!==null&&(qt=Math.max(qt,nt.start*It),ee=Math.min(ee,(nt.start+nt.count)*It)),pt!==null?(qt=Math.max(qt,0),ee=Math.min(ee,pt.count)):At!=null&&(qt=Math.max(qt,0),ee=Math.min(ee,At.count));const xe=ee-qt;if(xe<0||xe===1/0)return;ct.setup(O,V,xt,H,pt);let he,re=ut;if(pt!==null&&(he=D.get(pt),re=Ut,re.setIndex(he)),O.isMesh)V.wireframe===!0?(Mt.setLineWidth(V.wireframeLinewidth*Ie()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(O.isLine){let Ct=V.linewidth;Ct===void 0&&(Ct=1),Mt.setLineWidth(Ct*Ie()),O.isLineSegments?re.setMode(I.LINES):O.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else O.isPoints?re.setMode(I.POINTS):O.isSprite&&re.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ct=O._multiDrawStarts,pe=O._multiDrawCounts,Kt=O._multiDrawCount,Ze=pt?D.get(pt).bytesPerElement:1,Si=yt.get(V).currentProgram.getUniforms();for(let Je=0;Je<Kt;Je++)Si.setValue(I,"_gl_DrawID",Je),re.render(Ct[Je]/Ze,pe[Je])}else if(O.isInstancedMesh)re.renderInstances(qt,xe,O.count);else if(H.isInstancedBufferGeometry){const Ct=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pe=Math.min(H.instanceCount,Ct);re.renderInstances(qt,xe,pe)}else re.render(qt,xe)};function le(E,N,H){E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,$s(E,N,H),E.side=ti,E.needsUpdate=!0,$s(E,N,H),E.side=ke):$s(E,N,H)}this.compile=function(E,N,H=null){H===null&&(H=E),p=Et.get(H),p.init(N),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const xt=nt[ht];le(xt,H,O),V.add(xt)}else le(nt,H,O),V.add(nt)}),p=M.pop(),V},this.compileAsync=function(E,N,H=null){const V=this.compile(E,N,H);return new Promise(O=>{function nt(){if(V.forEach(function(ht){yt.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){O(E);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Qt=null;function An(E){Qt&&Qt(E)}function _n(){si.stop()}function Hl(){si.start()}const si=new Qu;si.setAnimationLoop(An),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(E){Qt=E,st.setAnimationLoop(E),E===null?si.stop():si.start()},st.addEventListener("sessionstart",_n),st.addEventListener("sessionend",Hl),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,P),p=Et.get(E,M.length),p.init(N),M.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ue.setFromProjectionMatrix(Q,bn,N.reversedDepth),j=this.localClippingEnabled,Jt=rt.init(this.clippingPlanes,j),m=$.get(E,_.length),m.init(),_.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&pa(nt,N,-1/0,x.sortObjects)}pa(E,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,ft),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&wt.addToRenderList(m,E),this.info.render.frame++,Jt===!0&&rt.beginShadows();const H=p.state.shadowsArray;St.render(H,E,N),Jt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const nt=N.cameras;if(O.length>0)for(let ht=0,xt=nt.length;ht<xt;ht++){const pt=nt[ht];Gl(V,O,E,pt)}Yt&&wt.render(E);for(let ht=0,xt=nt.length;ht<xt;ht++){const pt=nt[ht];Vl(m,E,pt,pt.viewport)}}else O.length>0&&Gl(V,O,E,N),Yt&&wt.render(E),Vl(m,E,N);P!==null&&C===0&&(Gt.updateMultisampleRenderTarget(P),Gt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(x,E,N),ct.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Jt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function pa(E,N,H,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ue.intersectsSprite(E)){V&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);const ht=z.update(E),xt=E.material;xt.visible&&m.push(E,ht,xt,H,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ue.intersectsObject(E))){const ht=z.update(E),xt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),kt.copy(ht.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(xt)){const pt=ht.groups;for(let It=0,Nt=pt.length;It<Nt;It++){const At=pt[It],qt=xt[At.materialIndex];qt&&qt.visible&&m.push(E,ht,qt,H,kt.z,At)}}else xt.visible&&m.push(E,ht,xt,H,kt.z,null)}}const nt=E.children;for(let ht=0,xt=nt.length;ht<xt;ht++)pa(nt[ht],N,H,V)}function Vl(E,N,H,V){const O=E.opaque,nt=E.transmissive,ht=E.transparent;p.setupLightsView(H),Jt===!0&&rt.setGlobalState(x.clippingPlanes,H),V&&Mt.viewport(L.copy(V)),O.length>0&&qs(O,N,H),nt.length>0&&qs(nt,N,H),ht.length>0&&qs(ht,N,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Gl(E,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?os:Tn,minFilter:xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[V.id],ht=V.viewport||L;nt.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);const xt=x.getRenderTarget(),pt=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(W),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&wt.render(H);const Nt=x.toneMapping;x.toneMapping=Jn;const At=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),Jt===!0&&rt.setGlobalState(x.clippingPlanes,V),qs(E,H,V),Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ee=0,xe=N.length;ee<xe;ee++){const he=N[ee],re=he.object,Ct=he.geometry,pe=he.material,Kt=he.group;if(pe.side===ke&&re.layers.test(V.layers)){const Ze=pe.side;pe.side=Xe,pe.needsUpdate=!0,Wl(re,H,V,Ct,pe,Kt),pe.side=Ze,pe.needsUpdate=!0,qt=!0}}qt===!0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt))}x.setRenderTarget(xt,pt,It),x.setClearColor(W,q),At!==void 0&&(V.viewport=At),x.toneMapping=Nt}function qs(E,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const ht=E[O],xt=ht.object,pt=ht.geometry,It=ht.group;let Nt=ht.material;Nt.allowOverride===!0&&V!==null&&(Nt=V),xt.layers.test(H.layers)&&Wl(xt,N,H,pt,Nt,It)}}function Wl(E,N,H,V,O,nt){E.onBeforeRender(x,N,H,V,O,nt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,N,H,V,E,nt),O.transparent===!0&&O.side===ke&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,E,nt),O.side=ti,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,E,nt),O.side=ke):x.renderBufferDirect(H,N,V,O,E,nt),E.onAfterRender(x,N,H,V,O,nt)}function $s(E,N,H){N.isScene!==!0&&(N=Tt);const V=yt.get(E),O=p.state.lights,nt=p.state.shadowsArray,ht=O.state.version,xt=Y.getParameters(E,O.state,nt,N,H),pt=Y.getProgramCacheKey(xt);let It=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?_e:Te).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",K),It=new Map,V.programs=It);let Nt=It.get(pt);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===ht)return ql(E,xt),Nt}else xt.uniforms=Y.getUniforms(E),E.onBeforeCompile(xt,x),Nt=Y.acquireProgram(xt,pt),It.set(pt,Nt),V.uniforms=xt.uniforms;const At=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=rt.uniform),ql(E,xt),V.needsLights=xd(E),V.lightsStateVersion=ht,V.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Nt,V.uniformsList=null,Nt}function Xl(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function ql(E,N){const H=yt.get(E);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function gd(E,N,H,V,O){N.isScene!==!0&&(N=Tt),Gt.resetTextureUnits();const nt=N.fog,ht=V.isMeshStandardMaterial?N.environment:null,xt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:is,pt=(V.isMeshStandardMaterial?_e:Te).get(V.envMap||ht),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,ee=!!H.morphAttributes.color;let xe=Jn;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=x.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=he!==void 0?he.length:0,Ct=yt.get(V),pe=p.state.lights;if(Jt===!0&&(j===!0||E!==y)){const He=E===y&&V.id===S;rt.setState(V,E,He)}let Kt=!1;V.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==pe.state.version||Ct.outputColorSpace!==xt||O.isBatchedMesh&&Ct.batching===!1||!O.isBatchedMesh&&Ct.batching===!0||O.isBatchedMesh&&Ct.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ct.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ct.instancing===!1||!O.isInstancedMesh&&Ct.instancing===!0||O.isSkinnedMesh&&Ct.skinning===!1||!O.isSkinnedMesh&&Ct.skinning===!0||O.isInstancedMesh&&Ct.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ct.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ct.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ct.instancingMorph===!1&&O.morphTexture!==null||Ct.envMap!==pt||V.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==It||Ct.vertexTangents!==Nt||Ct.morphTargets!==At||Ct.morphNormals!==qt||Ct.morphColors!==ee||Ct.toneMapping!==xe||Ct.morphTargetsCount!==re)&&(Kt=!0):(Kt=!0,Ct.__version=V.version);let Ze=Ct.currentProgram;Kt===!0&&(Ze=$s(V,N,O));let Si=!1,Je=!1,us=!1;const me=Ze.getUniforms(),rn=Ct.uniforms;if(Mt.useProgram(Ze.program)&&(Si=!0,Je=!0,us=!0),V.id!==S&&(S=V.id,Je=!0),Si||y!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(I,"projectionMatrix",E.projectionMatrix),me.setValue(I,"viewMatrix",E.matrixWorldInverse);const $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(I,vt.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&me.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Je=!0,us=!0)}if(O.isSkinnedMesh){me.setOptional(I,O,"bindMatrix"),me.setOptional(I,O,"bindMatrixInverse");const He=O.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),me.setValue(I,"boneTexture",He.boneTexture,Gt))}O.isBatchedMesh&&(me.setOptional(I,O,"batchingTexture"),me.setValue(I,"batchingTexture",O._matricesTexture,Gt),me.setOptional(I,O,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",O._indirectTexture,Gt),me.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",O._colorsTexture,Gt));const an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&it.update(O,H,Ze),(Je||Ct.receiveShadow!==O.receiveShadow)&&(Ct.receiveShadow=O.receiveShadow,me.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(rn.envMap.value=pt,rn.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(rn.envMapIntensity.value=N.environmentIntensity),Je&&(me.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&vd(rn,us),nt&&V.fog===!0&&J.refreshFogUniforms(rn,nt),J.refreshMaterialUniforms(rn,V,X,tt,p.state.transmissionRenderTarget[E.id]),$r.upload(I,Xl(Ct),rn,Gt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($r.upload(I,Xl(Ct),rn,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&me.setValue(I,"center",O.center),me.setValue(I,"modelViewMatrix",O.modelViewMatrix),me.setValue(I,"normalMatrix",O.normalMatrix),me.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const He=V.uniformsGroups;for(let $e=0,ma=He.length;$e<ma;$e++){const ri=He[$e];Ht.update(ri,Ze),Ht.bind(ri,Ze)}}return Ze}function vd(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function xd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,H){const V=yt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),yt.get(E.texture).__webglTexture=N,yt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const H=yt.get(E);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const _d=I.createFramebuffer();this.setRenderTarget=function(E,N=0,H=0){P=E,A=N,C=H;let V=!0,O=null,nt=!1,ht=!1;if(E){const pt=yt.get(E);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Gt.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const At=E.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&yt.has(At)&&(E.width!==At.image.width||E.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ht=!0);const Nt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?O=Nt[N][H]:O=Nt[N],nt=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?O=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[H]:O=Nt,L.copy(E.viewport),k.copy(E.scissor),B=E.scissorTest}else L.copy(gt).multiplyScalar(X).floor(),k.copy(Wt).multiplyScalar(X).floor(),B=oe;if(H!==0&&(O=_d),Mt.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&Mt.drawBuffers(E,O),Mt.viewport(L),Mt.scissor(k),Mt.setScissorTest(B),nt){const pt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,H)}else if(ht){const pt=N;for(let It=0;It<E.textures.length;It++){const Nt=yt.get(E.textures[It]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+It,Nt.__webglTexture,H,pt)}}else if(E!==null&&H!==0){const pt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(E,N,H,V,O,nt,ht,xt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt){Mt.bindFramebuffer(I.FRAMEBUFFER,pt);try{const It=E.textures[xt],Nt=It.format,At=It.type;if(!Ft.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&H>=0&&H<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(N,H,V,O,bt.convert(Nt),bt.convert(At),nt))}finally{const It=P!==null?yt.get(P).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,N,H,V,O,nt,ht,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(pt=pt[ht]),pt)if(N>=0&&N<=E.width-V&&H>=0&&H<=E.height-O){Mt.bindFramebuffer(I.FRAMEBUFFER,pt);const It=E.textures[xt],Nt=It.format,At=It.type;if(!Ft.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.bufferData(I.PIXEL_PACK_BUFFER,nt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(N,H,V,O,bt.convert(Nt),bt.convert(At),0);const ee=P!==null?yt.get(P).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,ee);const xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hp(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,nt),I.deleteBuffer(qt),I.deleteSync(xe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,H=0){const V=Math.pow(2,-H),O=Math.floor(E.image.width*V),nt=Math.floor(E.image.height*V),ht=N!==null?N.x:0,xt=N!==null?N.y:0;Gt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ht,xt,O,nt),Mt.unbindTexture()};const Md=I.createFramebuffer(),yd=I.createFramebuffer();this.copyTextureToTexture=function(E,N,H=null,V=null,O=0,nt=null){nt===null&&(O!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let ht,xt,pt,It,Nt,At,qt,ee,xe;const he=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(H!==null)ht=H.max.x-H.min.x,xt=H.max.y-H.min.y,pt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Nt=H.min.y,At=H.isBox3?H.min.z:0;else{const an=Math.pow(2,-O);ht=Math.floor(he.width*an),xt=Math.floor(he.height*an),E.isDataArrayTexture?pt=he.depth:E.isData3DTexture?pt=Math.floor(he.depth*an):pt=1,It=0,Nt=0,At=0}V!==null?(qt=V.x,ee=V.y,xe=V.z):(qt=0,ee=0,xe=0);const re=bt.convert(N.format),Ct=bt.convert(N.type);let pe;N.isData3DTexture?(Gt.setTexture3D(N,0),pe=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),pe=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),pe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Kt=I.getParameter(I.UNPACK_ROW_LENGTH),Ze=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Si=I.getParameter(I.UNPACK_SKIP_PIXELS),Je=I.getParameter(I.UNPACK_SKIP_ROWS),us=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,At);const me=E.isDataArrayTexture||E.isData3DTexture,rn=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const an=yt.get(E),He=yt.get(N),$e=yt.get(an.__renderTarget),ma=yt.get(He.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let ri=0;ri<pt;ri++)me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,O,At+ri),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,nt,xe+ri)),I.blitFramebuffer(It,Nt,ht,xt,qt,ee,ht,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||yt.has(E)){const an=yt.get(E),He=yt.get(N);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Md),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,yd);for(let $e=0;$e<pt;$e++)me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,an.__webglTexture,O,At+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,an.__webglTexture,O),rn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,nt,xe+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,nt),O!==0?I.blitFramebuffer(It,Nt,ht,xt,qt,ee,ht,xt,I.COLOR_BUFFER_BIT,I.NEAREST):rn?I.copyTexSubImage3D(pe,nt,qt,ee,xe+$e,It,Nt,ht,xt):I.copyTexSubImage2D(pe,nt,qt,ee,It,Nt,ht,xt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(pe,nt,qt,ee,xe,ht,xt,pt,re,Ct,he.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(pe,nt,qt,ee,xe,ht,xt,pt,re,he.data):I.texSubImage3D(pe,nt,qt,ee,xe,ht,xt,pt,re,Ct,he):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,nt,qt,ee,ht,xt,re,Ct,he.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,nt,qt,ee,he.width,he.height,re,he.data):I.texSubImage2D(I.TEXTURE_2D,nt,qt,ee,ht,xt,re,Ct,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Si),I.pixelStorei(I.UNPACK_SKIP_ROWS,Je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,us),nt===0&&N.generateMipmaps&&I.generateMipmap(pe),Mt.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){A=0,C=0,P=null,Mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Bx{constructor(t,e,n){b(this,"mesh");b(this,"tint");b(this,"run",null);b(this,"room",0);b(this,"count",0);this.scene=t,this.shape=e,this.shadow=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,i=new ae;for(const[c,h]of Object.entries(n.attributes))i.setAttribute(c,h);i.setIndex(n.index);const s=()=>new sn(new Float32Array(t*4),4).setUsage(pc),[r,o]=[s(),n.attributes.gear?s():null];this.tint&&r.array.set(this.tint.array),this.run&&o&&o.array.set(this.run.array),i.setAttribute("tint",r),o&&i.setAttribute("run",o);const l=new De(i,this.shape.material,t);l.instanceMatrix.setUsage(pc),e&&l.instanceMatrix.array.set(e.instanceMatrix.array),l.frustumCulled=!1,l.castShadow=this.shadow&&this.shape.detail<2&&this.shape.part!=="gear",l.receiveShadow=!0,e&&this.drop(e),this.scene.add(l),this.mesh=l,this.tint=r,this.run=o,this.room=t}add(t,e,n,i){this.count===this.room&&this.grow(this.room*2);const s=this.count++;this.mesh.setMatrixAt(s,t),this.tint.setXYZW(s,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(s,(i==null?void 0:i.x)??0,(i==null?void 0:i.y)??0,(i==null?void 0:i.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}class Hx{constructor(t){b(this,"near",new Map);b(this,"far",new Map);b(this,"frustum",new ha);b(this,"eye",new R);b(this,"perMetre",1);b(this,"m",new Pt);b(this,"t",new Pt);b(this,"b",new Pt);b(this,"sphere",new kn);b(this,"thrift",1);b(this,"shadowsTo",115);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<this.shadowsTo**2,i=n?this.near:this.far;let s=i.get(t.geometry);return s||i.set(t.geometry,s=new Bx(this.scene,t,n)),s}detail(t,e,n,i){const s=e/this.thrift,r=t.shapes.some(o=>o.detail===1);return s>=(r?n:Math.min(n,58))?0:r&&s>=i?1:t.shapes.some(o=>o.detail===2)?2:r?1:0}put(t,e,n,i,s=210,r=20){var h;const o=this.sphere.center.setFromMatrixPosition(e),l=Math.max(t.radius,t.height)*n;if(this.sphere.radius=l*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const c=this.detail(t,this.size(o,l),s,r);for(const u of t.shapes){if(u.detail!==c)continue;let d=e;if(u.part==="turret"||u.part==="barrel"){const f=((h=t.shapes.find(g=>g.detail===c&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(i.turret??0).setPosition(f),i.loose&&this.t.premultiply(i.loose),d=this.m.multiplyMatrices(e,this.t),u.part==="barrel"&&(this.b.makeRotationZ(i.barrel??0).setPosition(u.at.x-(i.kick??0),u.at.y,u.at.z),d=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),d=this.m.multiplyMatrices(e,this.b));this.batch(u,o).add(d,i.tint,i.burnt??0,i.run??null)}return!0}man(t,e,n,i,s=1,r="idle"){const o=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*s,!this.frustum.intersectsSphere(this.sphere))return;const l=this.size(o,s)/this.thrift>110?0:1,c=t.shapes.find(h=>h.part===e&&h.detail===l)??t.shapes.find(h=>h.part===r&&h.detail===l);c&&this.batch(c,o).add(n,i,0,null)}end(){for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear()}}const as={value:0},dl={value:0},na={value:0},ia={value:0};function Vx(a,t,e,n){const i="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return a.replace("#include <lights_lambert_pars_fragment>",`uniform float fine;uniform vec3 skyTone;float gloss=0.;
${t.replace(i,`${i}
       if(fine>.5){float nh=saturate(dot(geometryNormal,normalize(directLight.direction+geometryViewDir)));
         reflectedLight.directDiffuse+=irradiance*gloss*(pow(nh,36.)*.16+pow(nh,7.)*.03);}`)}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
       if(fine>.5){gloss=${e};
       ${n?`vec2 px=dFdx(vMapUv),py=dFdy(vMapUv);float h0=dot(texture2D(map,vMapUv).rgb,vec3(.33));
         vec2 dh=vec2(dot(texture2D(map,vMapUv+px).rgb,vec3(.33))-h0,dot(texture2D(map,vMapUv+py).rgb,vec3(.33))-h0)*.05*exp(-vViewPosition.z*.03);
         vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float det=dot(sx,r1);
         vec3 bent=abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2);if(dot(bent,bent)>1e-20)normal=normalize(mix(normal,normalize(bent),.75));`:""}}`).replace("#include <opaque_fragment>",`if(fine>.5){vec3 to=normalize(vViewPosition);float rim=pow(1.-saturate(dot(normal,to)),4.);
         vec3 seen=reflect(-to,normal);float up=saturate(dot(seen,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*1.5+.2);
         outgoingLight+=skyTone*gloss*up*(.02+.32*rim);}
       #include <opaque_fragment>`)}const xh={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},ii=new Lt,hs=new R,ge={middle:new Lt,top:new Lt,cloud:new Lt,clouds:{value:0},pictures:new Lt,ground:new Lt(1,1,1)},no=2600,Gx=new R(34,18,34);class Wx{constructor(t,e,n,i){b(this,"density",.0021);b(this,"rains",!1);b(this,"rain",null);b(this,"flash",new em("#cfe0ff",0));b(this,"nextFlash",9);const s=yu[i],o=t!=="dusk"&&t!=="monsoon"?{...xh.clear,haze:s.haze,below:s.below,density:s.density}:xh[t];ii.set(o.haze),hs.set(...o.sunAt).normalize(),ge.middle.setRGB(...o.middle),ge.top.setRGB(...o.top),ge.cloud.setRGB(...o.cloud),ge.clouds.value=o.clouds,ge.pictures.set(o.pictures),ge.ground.setRGB(...o.ground),this.density=o.density,this.rains=o.rain,n.color.set(o.sun),n.intensity=o.sunlight,n.castShadow=!o.rain,e.add(new Zp(o.above,o.below,o.daylight)),o.rain&&e.add(this.flash,this.rain=Xx())}frame(t,e,n){const{rain:i,flash:s}=this;if(!i)return!1;const r=i.material.uniforms;return r.t.value=(r.t.value+t)%3600,r.eye.value.setFromMatrixPosition(e.matrixWorld),r.roof.value=n,s.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(s.intensity=1.4),!0)}}function Xx(){const a=new ae,t=new Float32Array(no*6),e=new Float32Array(no*2);for(let s=0;s<no;s++){const r=[Math.random(),Math.random(),Math.random()];t.set([...r,...r],s*6),e[s*2+1]=1}a.setAttribute("position",new Xt(t,3)),a.setAttribute("end",new Xt(e,1));const n=new Be({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new R},box:{value:Gx},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),i=new Wp(a,n);return i.frustumCulled=!1,i.renderOrder=4,i}class Ki{constructor(t,e,n,i,s,r,o={}){b(this,"mesh");b(this,"at");b(this,"look");b(this,"count",0);this.max=s;const{narrow:l,light:c,hot:h,round:u,tone:d=new Lt(1,1,1)}=o,f=new da,g=new Ke(1,1);(r||l)&&g.translate(0,.5,0),f.index=g.index,f.setAttribute("position",g.attributes.position),f.setAttribute("uv",g.attributes.uv),this.at=new sn(new Float32Array(s*3),3),this.look=new sn(new Float32Array(s*4),4),f.setAttribute("at",this.at),f.setAttribute("look",this.look),f.instanceCount=0,this.mesh=new se(f,new Be({transparent:!r,depthWrite:r,...c?{blending:Ji}:{},side:ke,uniforms:{map:{value:e},grid:{value:new Rt(n,i)},haze:{value:ii},den:{value:.002},tone:{value:d},day:{value:r||d.r!==1?ge.pictures:new Lt(1,1,1)},fine:as,breeze:ia,sun:{value:hs}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;uniform float fine,breeze;varying vec2 u,u2,ball;varying float a,f,go;
          vec2 cell(float k){return (vec2(mod(k,grid.x),grid.y-1.-floor(k/grid.x))+uv)/grid;}
          void main(){
            vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
            ${r||l?"up=normalize(mix(vec3(0.,1.,0.),up,.4));":""}
            float c=cos(look.w),s=sin(look.w);vec2 p=position.xy;
            ${r?"p.x+=fine*p.y*p.y*.018*(sin(breeze*1.3+at.x*.21+at.z*.13)+.4*sin(breeze*3.1+at.x));":""}
            ${l?`p.x*=${l.toFixed(3)}*sign(look.w);`:r?"p.x*=sign(look.w);":"p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);"}ball=p*2.;
            vec4 m=viewMatrix*vec4(at+(r*p.x+up*p.y)*look.x,1.);gl_Position=projectionMatrix*m;f=-m.z;
            ${l?"float k=floor(look.y);u=cell(k);u2=cell(mod(k+1.,grid.x*grid.y));go=look.y-k;":"u=cell(floor(look.y+.5));"}a=look.z;}`,fragmentShader:`uniform sampler2D map;uniform vec3 haze,tone,day,sun;uniform float den,fine;varying vec2 u,u2,ball;varying float a,f,go;
          void main(){vec4 c=${l?"mix(texture2D(map,u),texture2D(map,u2),go)":"texture2D(map,u)"};
            ${r?"if(c.a<.42)discard;c.rgb*=a;c.a=1.;":"c.a*=a;if(c.a<.01)discard;"}
            c.rgb*=tone*day;
            ${u?"if(fine>.5){vec3 n=normalize(vec3(ball,sqrt(max(.05,1.-dot(ball,ball)))));float l=dot(n,normalize((viewMatrix*vec4(sun,0.)).xyz));c.rgb*=.72+.5*smoothstep(-.7,1.,l);c.a=1.-pow(1.-min(c.a,.99),1.5);}":""}
            ${h?"if(fine>.5){float w=dot(c.rgb,vec3(.5,.4,.1));c.rgb*=1.+3.2*smoothstep(.25,.9,w);}":""}
            float z=1.-exp(-den*den*f*f);gl_FragColor=${c?"vec4(c.rgb,c.a*(1.-z))":"vec4(mix(c.rgb,haze,z),c.a)"};
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,r?this.mesh.customDepthMaterial=this.shade():this.mesh.renderOrder=2,t.add(this.mesh)}shade(){const{material:t}=this.mesh;return new Be({side:ke,uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`#include <packing>
        uniform sampler2D map;varying vec2 u;void main(){if(texture2D(map,u).a<.42)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`})}veil(t){const{material:e}=this.mesh;e.blending!==Ji&&Object.assign(e,{blending:t?Ru:Zn,blendSrc:Kr,blendDst:Ns,blendSrcAlpha:Cu,blendDstAlpha:Ns})}put(t,e,n,i,s,r,o){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,i,s,r,o))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const qx=6;class $x{constructor(t,e){b(this,"boards",new Map);b(this,"groups",new Map);b(this,"at",new R(1e9,0,0));b(this,"state","");this.scene=t,this.store=e}add(t){const e=this.groups.get(t.picture);e?e.push(t):this.groups.set(t.picture,[t])}async build(t){await Promise.all([...this.groups].map(async([e,n])=>{const i=await this.store.texture(`tex/${e.split(":")[0]}.webp`);i.anisotropy=8;const s=new Ki(this.scene,i,1,1,n.length,!0),r=t[e];r&&s.mesh.material.uniforms.tone.value.set(...r),this.boards.set(e,s)}))}shadows(t){for(const e of this.boards.values())e.mesh.castShadow=t}frame(t,e,n,i,s){for(const l of this.boards.values())l.mesh.material.uniforms.den.value=i;const r=`${n}:${s.toFixed(1)}`;if(r===this.state&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<qx&&Math.abs(t.y-this.at.y)<12)return;this.state=r,this.at.copy(t);const o=(1+Math.max(0,t.y-25)/40)/Math.sqrt(s);for(const[l,c]of this.groups){const h=this.boards.get(l);if(!h)continue;const u=[];for(const d of c){const f=(d.x-t.x)**2+(d.z-t.z)**2;if(f>(d.far*o)**2)continue;const g=d.prop?e.visibility(d.prop):1;g>0&&u.push({p:d,d:f,v:g})}u.sort((d,f)=>d.d-f.d),h.count=0;for(const{p:d,d:f,v:g}of u){const v=Math.min(1,(d.far*o-Math.sqrt(f))/(d.far*o*.12));h.put(d.x,d.y,d.z,d.size*g*(d.far<200?v:1),0,d.tone,d.turn)}h.flush()}}}const te=6,Z=a=>a/te,dt=(a,t,e)=>Math.max(t,Math.min(e,a)),Se=(a,t,e)=>a+(t-a)*e,Dt=(a,t,e)=>{const n=dt((a-t)/(e-t),0,1);return n*n*(3-2*n)},Ne=a=>Math.atan2(Math.sin(a),Math.cos(a)),sd=(a,t,e)=>a+dt(Ne(t-a),-e,e),F=(a,t)=>a+(t-a)*Math.random(),xn=(a,t,e=0)=>{const n=Math.floor(a),i=Math.floor(t),s=a-n,r=t-i,o=s*s*(3-2*s),l=r*r*(3-2*r),c=(h,u)=>cn(h,u,e)/4294967296;return Se(Se(c(n,i),c(n+1,i),o),Se(c(n,i+1),c(n+1,i+1),o),l)},Tr=(a,t,e=4)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*xn(a,t,s),a=a*2.03+17,t=t*2.03+5,i*=.5;return n},ln=10,ws=ln/2,_h=[1,5.2,9.4],Mh=1.35,Yx=1.15,yh=3,jx=11.5,Kx=2200,Zx=.2,Jx=38,Qx=105,t_=[1,2,5],Sh=`{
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
}`,rd="float glint(vec3 at,vec3 eye){vec3 q=floor(at*26.);float r=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);return step(.82,r)*pow(max(0.,sin(r*400.+dot(eye,vec3(17.,11.,23.))*(1.+r))),18.)*2.5;}";class e_{constructor(t,e,n){b(this,"pits",[]);b(this,"of");b(this,"was");b(this,"left");b(this,"filled",new Set);b(this,"look",null);b(this,"wait",0);b(this,"wheels",[]);this.map=t,this.ts=e,this.firm=n,this.of=new Uint8Array(t.width*t.height),this.was=new Uint8Array(t.width*t.height),this.left=new Ll(new Uint8Array(t.width*t.height),t.width,t.height,Gs),this.left.magFilter=this.left.minFilter=Ye,this.left.unpackAlignment=1;const i=bd(t).map(({tiles:s})=>{const r=s.map(l=>l%t.width),o=s.map(l=>Math.floor(l/t.width));for(const l of s)this.was[l]=1;return{x0:Math.max(0,Math.min(...r)-1),x1:Math.min(t.width,Math.max(...r)+2),y0:Math.max(0,Math.min(...o)-1),y1:Math.min(t.height,Math.max(...o)+2),tiles:[...s]}});for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){const[o,l]=[i[s],i[r]];o.x0>=l.x1||l.x0>=o.x1||o.y0>=l.y1||l.y0>=o.y1||(i[s]={x0:Math.min(o.x0,l.x0),x1:Math.max(o.x1,l.x1),y0:Math.min(o.y0,l.y0),y1:Math.max(o.y1,l.y1),tiles:[...o.tiles,...l.tiles]},i.splice(r,1),r=s)}for(const s of i)this.dig(s.x0,s.y0,s.x1-s.x0,s.y1-s.y0,s.tiles)}had(t){return this.was[t]===1}covers(t,e){return this.of[e*this.map.width+t]>0}at(t,e){const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)];if(n<0||i<0||n>=this.map.width||i>=this.map.height)return null;const s=this.of[i*this.map.width+n];return s?this.pits[s-1]:null}lower(t,e){const n=this.at(t,e);if(!n)return 0;const i=dt((t/this.ts-n.x)*ln,0,n.cols-1.001),s=dt((e/this.ts-n.y)*ln,0,n.rows-1.001),r=Math.floor(i),o=Math.floor(s)*n.cols+r,{low:l}=n;return Se(Se(l[o],l[o+1],i-r),Se(l[o+n.cols],l[o+n.cols+1],i-r),s-Math.floor(s))}dig(t,e,n,i,s){const{map:r,ts:o}=this,[l,c]=[n*ln+1,i*ln+1],h=o/ln,d=n_(l,c,(P,S)=>{const[y,L]=[t+Math.floor((P-.5)/ln),e+Math.floor((S-.5)/ln)];return y>=0&&L>=0&&y<r.width&&L<r.height&&this.was[L*r.width+y]===1}).map(P=>P*h);for(let P=0;P<3;P++)i_(d,l,c,4);const f=s.reduce((P,S)=>P+S%r.width+.5,0)/s.length*o,g=s.reduce((P,S)=>P+Math.floor(S/r.width)+.5,0)/s.length*o,m=r.spawnPoints.map(P=>({dx:P.x*o-f,dz:P.y*o-g})).sort((P,S)=>Math.hypot(P.dx,P.dz)-Math.hypot(S.dx,S.dz))[0]??{dx:1,dz:0},p=Math.hypot(m.dx,m.dz)||1,[_,M]=[m.dx/p,m.dz/p],x=(P,S)=>{const[y,L]=[P-f,S-g];return y*_+L*M>-1?1-Dt(Math.abs(y*M-L*_),yh,yh+1.8):0},T=new Float32Array(l*c),A=new Float32Array(l*c);for(let P=0;P<c;P++)for(let S=0;S<l;S++){const[y,L]=[t*o+S*h,e*o+P*h],k=Math.min(S,P,l-1-S,c-1-P)*h,B=Dt(k,0,2.2);if(B===0)continue;const W=d[P*l+S],q=W+(xn(y/5.5+40,L/5.5+11,21)-.5)*2.6+(xn(y/1.6,L/1.6,22)-.5)*.7;let G=0;for(const tt of _h)G+=Mh*Dt(q,tt,tt+Yx);G-=.55*Dt(q,-2.6,-.4)*(1-Dt(q,.2,1.1))*xn(y/3,L/3,23)*1.5,G+=(xn(y/2.2,L/2.2,24)-.5)*.26*Dt(q,.5,2.5),G=Se(G,Mh*_h.length*dt((W-.3)/jx,0,1),x(y,L)),T[P*l+S]=G*B*this.firm(y,L),A[P*l+S]=Dt(q,-1.6,1.2)*B*Dt(this.firm(y,L),.35,1)}const C={x:t,y:e,w:n,h:i,cols:l,rows:c,low:T,inside:A,pieces:[],cx:f,cz:g,ground:null,meshes:null,indexes:[],shapes:null,detail:-1,key:""};C.pieces=this.strew(C,s,d,x),this.pits.push(C);for(let P=e;P<e+i;P++)for(let S=t;S<t+n;S++)this.of[P*r.width+S]=this.pits.length}strew(t,e,n,i){const{map:s,ts:r}=this,o=[],l=(u,d)=>cn(u,d,61)/4294967296,c=(u,d)=>n[dt(Math.round((d/r-t.y)*ln),0,t.rows-1)*t.cols+dt(Math.round((u/r-t.x)*ln),0,t.cols-1)],h=(u,d,f,g,v,m,p,_,M)=>{this.firm(d,f)>.97&&o.push({kind:u,x:d,z:f,size:g,tile:v,from:m,to:p,flat:!1,luck:_,gold:M})};for(const u of e){const[d,f]=[u%s.width,Math.floor(u/s.width)],g=v=>[(d+.08+l(u,v)*.84)*r,(f+.08+l(u,v+1)*.84)*r];for(let v=0;v<2;v++){const[m,p]=g(v*2);v===1&&l(u,50)<.45||i(m,p)>.5&&c(m,p)<8||h("heap",m,p,2.1+l(u,6+v)*1.5,u,0,9,l(u,8+v),.6+.4*l(u,52))}for(let v=0;v<7;v++){const[m,p]=g(10+v*2);h("chunk",m,p,.24+l(u,30+v)**3*.62,u,v/8,9,l(u,40+v),l(u,60+v)<.6?.9:.25)}for(let v=0;v<3;v++){const[m,p]=g(70+v*2);if(c(m,p)>1.4||i(m,p)>.05)continue;const M=1.1+l(u,80+v)**2*1.5,x=l(u,84+v);h("boulder",m,p,M,u,.5,9,x,1);for(let T=0;T<3;T++){const A=x*6+T*2.1;h("boulder",m+Math.cos(A)*M*.42,p+Math.sin(A)*M*.42,M*(.42+.1*T),u,0,.5,(x*7+T*.3)%1,1),h("chunk",m+Math.cos(A)*M*.5,p+Math.sin(A)*M*.5,M*.27,u,-1,0,(x*5+T*.3)%1,0)}}}return o.sort((u,d)=>d.size-u.size)}fill(t,e,n,i){const s=`${t},${e},${n},${i}`;if(this.filled.has(s))return;this.filled.add(s);const{ts:r}=this;for(const o of this.pits){if(t+n<=o.x||e+i<=o.y||t>=o.x+o.w||e>=o.y+o.h)continue;const l=r/ln;for(let c=0;c<o.rows;c++)for(let h=0;h<o.cols;h++){const[u,d]=[o.x*r+h*l,o.y*r+c*l],f=Math.hypot(Math.max(t*r-u,0,u-(t+n)*r),Math.max(e*r-d,0,d-(e+i)*r));f<5&&(o.low[c*o.cols+h]*=Dt(f,1.2,5))}o.pieces=o.pieces.filter(c=>c.x<t*r-1||c.z<e*r-1||c.x>(t+n)*r+1||c.z>(e+i)*r+1),o.key="",this.look&&this.lay(o)}}paint(t){t.uniforms.oreMap={value:this.left},t.uniforms.oreSize={value:new Rt(this.map.width*this.ts,this.map.height*this.ts)},t.vertexShader=`attribute float mine;varying float vMine;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMine=mine;`),t.fragmentShader=`uniform sampler2D oreMap;uniform vec2 oreSize;varying float vMine;float mineGold=0.;
${rd}
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.16)*mineGold*glint(vAt,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)}build(t,e,n){this.look={group:t,material:e,ground:n};const i={heap:[Yr(),Yr(4,9),Yr(2,6)],chunk:[Wi(1,3),Wi(0,3),Wi(0,3)],boulder:[Wi(2,8),Wi(1,8),Wi(0,8)]},s=fl(!1),r=fl(!0);for(const o of this.pits){this.lay(o),o.shapes={heap:[],chunk:[],boulder:[]};const l=c=>{const h=Math.max(1,o.pieces.filter(g=>g.kind===c).length),u=new sn(new Float32Array(h*2),2),d=i[c].map(g=>{const v=new ae;for(const m of["position","normal"])v.setAttribute(m,g.attributes[m]);return v.setIndex(g.index),v.setAttribute("lode",u)});o.shapes[c]=d;const f=new De(d[0],c==="heap"?s:r,h);return f.count=0,f.receiveShadow=!0,f.boundingSphere=new kn(new R(o.cx,n.height(o.cx,o.cz)+2,o.cz),Math.hypot(o.w,o.h)*this.ts*.5+3),t.add(f),f};o.meshes={heap:l("heap"),chunk:l("chunk"),boulder:l("boulder")}}this.measure()}lay(t){const{group:e,material:n,ground:i}=this.look,{cols:s,rows:r}=t,o=this.ts/ln,[l,c]=[t.x*this.ts,t.y*this.ts],h=new Float32Array(s*r*3),u=new Float32Array(s*r*3),d=new Float32Array(s*r*4),f=new Float32Array(s*r*3),g=(_,M)=>h[(M*s+_)*3+1];for(let _=0;_<r;_++)for(let M=0;M<s;M++){const[x,T,A]=[l+M*o,c+_*o,_*s+M];h.set([x,i.height(x,T),T],A*3),d.set(i.soil(x,T),A*4),f.set(i.cover(x,T),A*3)}const v=(_,M,x,T,A)=>{if(A===0)return;const[C,P]=[g(_-x*A,M-T*A),g(_+x*(ws-A),M+T*(ws-A))];h[(M*s+_)*3+1]=Se(C,P,A/ws)};for(const _ of[0,r-1])for(let M=0;M<s;M++)v(M,_,1,0,M%ws);for(const _ of[0,s-1])for(let M=0;M<r;M++)v(_,M,0,1,M%ws);const m=new R;for(let _=0;_<r;_++)for(let M=0;M<s;M++)M===0||_===0||M===s-1||_===r-1?i.lean(l+M*o,c+_*o,m):m.set(g(M-1,_)-g(M+1,_),2*o,g(M,_-1)-g(M,_+1)).normalize(),m.toArray(u,(_*s+M)*3);t.indexes=t_.map(_=>{const M=[];for(let x=0;x<r-1;x+=_)for(let T=0;T<s-1;T+=_){const[A,C,P,S]=[x*s+T,x*s+T+_,(x+_)*s+T,(x+_)*s+T+_];Math.abs(h[A*3+1]-h[S*3+1])<Math.abs(h[C*3+1]-h[P*3+1])?M.push(A,P,S,A,S,C):M.push(A,P,C,C,P,S)}return new ce(new Uint32Array(M),1)});const p=new ae;if(p.setAttribute("position",new ce(h,3)),p.setAttribute("normal",new ce(u,3)),p.setAttribute("soil",new ce(d,4)),p.setAttribute("cover",new ce(f,3)),p.setAttribute("mine",new ce(t.inside,1)),p.setIndex(t.indexes[Math.max(0,t.detail)]),t.ground){t.ground.geometry.dispose(),t.ground.geometry=p;return}t.ground=new se(p,n),t.ground.receiveShadow=!0,e.add(t.ground)}share(t){return this.map.tiles[t]==="ore"?dt(this.map.oreAmount[t]/Kx,0,1):0}measure(){const t=this.left.image.data;let e=!1;for(let n=0;n<t.length;n++){if(!this.was[n])continue;const i=Math.round(this.share(n)*255);i!==t[n]&&(e=!0),t[n]=i}e&&(this.left.needsUpdate=!0)}press(t,e){this.at(t,e)&&this.wheels.push({x:t,z:e})}frame(t,e,n){if(!(!this.look||(this.wait-=e)>0)){this.wait=Zx,this.measure();for(const i of this.pits){for(const h of this.wheels)if(this.at(h.x,h.z)===i)for(const u of i.pieces)u.flat||Math.abs(u.x-h.x)>2.7||Math.abs(u.z-h.z)>2.7||(u.flat=!0,i.key="");const s=(Math.hypot(t.x-i.cx,t.z-i.cz)-Math.hypot(i.w,i.h)*this.ts*.35)*n,r=h=>i.detail>=0&&i.detail<=h?6:0,o=s<Jx+r(0)?0:s<Qx+r(1)?1:2;let l=0;for(const h of i.pieces)l+=Math.round(this.share(h.tile)*40);const c=`${o}:${l}`;c!==i.key&&(i.key=c,this.simplify(i,o),this.place(i,o))}this.wheels.length=0}}simplify(t,e){if(t.detail!==e){t.detail=e,t.ground.geometry.setIndex(t.indexes[e]);for(const[n,i]of Object.entries(t.meshes))i.geometry=t.shapes[n][e],i.castShadow=e===0&&n!=="chunk"}}place(t,e){const n=new ve,i=new R,{height:s,lean:r}=this.look.ground,o={heap:0,chunk:0,boulder:0};for(const l of t.pieces){const c=this.share(l.tile);if(!(c>l.from||l.from===0&&c>0||l.to===0&&c===0)||c>l.to||l.size<[0,.6,1.1][e])continue;const h=t.meshes[l.kind],u=o[l.kind];if(u>=h.instanceMatrix.count)continue;o[l.kind]++;const d=l.kind==="heap"?l.size*(.42+.58*Math.sqrt(c)):l.size,f=l.luck;l.kind==="heap"?(r(l.x,l.z,i),n.quaternion.setFromUnitVectors(n.up,i),n.rotateY(f*6.28),n.scale.set(d,d*(.8+.4*f)*(l.flat?.3:1),d*(.8+f*7%1*.35))):(n.rotation.set(f*13%6.28,f*6.28,f*29%6.28),n.scale.set(d,d*(.72+f*5%1*.3),d*(.8+f*11%1*.3)));const g=l.kind==="heap"?-.06:d*(l.flat?-.22:l.kind==="boulder"?.2:.16);n.position.set(l.x,s(l.x,l.z)+g,l.z),n.updateMatrix(),h.setMatrixAt(u,n.matrix),h.geometry.attributes.lode.setXY(u,l.gold,f*17)}for(const[l,c]of Object.entries(t.meshes))c.count=o[l],c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.lode.needsUpdate=!0}}function n_(a,t,e){const n=r=>{const o=new Float32Array(a*t);for(let c=0;c<t;c++)for(let h=0;h<a;h++)o[c*a+h]=e(h,c)===r?0:1e6;const l=(c,h,u)=>{const d=h*a+c,f=(g,v,m)=>{const[p,_]=[c+g,h+v];p>=0&&_>=0&&p<a&&_<t&&(o[d]=Math.min(o[d],o[_*a+p]+m))};f(-u,0,1),f(0,-u,1),f(-u,-u,1.41),f(u,-u,1.41)};for(let c=0;c<t;c++)for(let h=0;h<a;h++)l(h,c,1);for(let c=t-1;c>=0;c--)for(let h=a-1;h>=0;h--)l(h,c,-1);return o},[i,s]=[n(!0),n(!1)];return i.map((r,o)=>s[o]-r)}function i_(a,t,e,n){const i=new Float32Array(Math.max(t,e)),s=(r,o)=>{for(let l=0;l<r;l++){let c=0;for(let h=-n;h<=n;h++)c+=a[o(dt(l+h,0,r-1))];i[l]=c/(2*n+1)}for(let l=0;l<r;l++)a[o(l)]=i[l]};for(let r=0;r<e;r++)s(t,o=>r*t+o);for(let r=0;r<t;r++)s(e,o=>o*t+r)}function Wi(a,t){const e=new Ws(.5,a),n=e.attributes.position,i=o=>cn(t,o,71)/4294967296,s=Array.from({length:9},(o,l)=>({n:new R(i(l)-.5,i(l+20)-.5,i(l+40)-.5).normalize(),d:.3+i(l+60)*.12})),r=new R;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o),r.multiplyScalar(.9+.25*xn(r.x*5+9,r.y*5+r.z*7+9,t));for(const l of s){const c=r.dot(l.n)-l.d;c>0&&r.addScaledVector(l.n,-c)}n.setXYZ(o,r.x,r.y,r.z)}return e.computeVertexNormals(),e}function Yr(a=6,t=16){const e=[],n=[];for(let s=0;s<=a;s++)for(let r=0;r<t;r++){const o=r/t*Math.PI*2,l=s/a,c=l*.5*(.84+.32*xn(Math.cos(o)*1.7+5,Math.sin(o)*1.7+5,31)),h=.34*(1-l)**1.15*(s===0?.93:1)+(s&&s<a?(xn(r*(14.4/t)+3,s*(10.2/a),32)-.5)*.085:0);if(e.push(Math.cos(o)*c,Math.max(0,h),Math.sin(o)*c),s===a)continue;const[u,d]=[s*t+r,s*t+(r+1)%t];n.push(u,d,u+t,d,d+t,u+t)}const i=new ae;return i.setAttribute("position",new Xt(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function fl(a){const t=new we({flatShading:a});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 lode;varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLode=lode;vSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vIn=position*vSize;`),e.fragmentShader=`varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;float gold_=0.;
${rd}
       float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
       float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
         return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
       // Loose stones: the nearest one's number, and how close its middle is
       vec2 stones(vec3 p){vec3 i=floor(p-.5);vec2 b=vec2(9.,0.);for(int x=0;x<=1;x++)for(int y=0;y<=1;y++)for(int z=0;z<=1;z++){vec3 q=i+vec3(x,y,z);float r=h3(q);vec3 c=q+.5+.3*sin(vec3(r*31.,r*57.,r*93.));float d=dot(p-c,p-c);if(d<b.x)b=vec2(d,r);}return b;}
      `+e.fragmentShader.replace("#include <color_fragment>",a?`vec3 q=vIn+vLode.y;float a=n3(q*2.1),b=n3(q*7.);
               vec3 c=mix(vec3(.085,.077,.07),vec3(.25,.232,.205),a*.65+b*.35)*(.8+.4*n3(q*19.));
               float v=abs(n3(q*1.3+7.)+.22*b-.61);gold_=smoothstep(.032,.01,v)*smoothstep(.3,.5,n3(q*3.7))*vLode.x;
               gold_=max(gold_,smoothstep(.84,.89,b)*vLode.x*.8);
               diffuseColor.rgb=mix(c,vec3(.70,.38,.055)*(.45+.75*b),gold_);`:`vec3 q=vIn+vLode.y;float far=smoothstep(35.,90.,vFogDepth);vec2 k=far<1.?stones(q*7.5):vec2(.3,.5);
               float shade=mix(smoothstep(.62,.05,k.x),.62,far);
               vec3 earth=mix(vec3(.105,.058,.03),vec3(.27,.165,.09),fract(k.y*7.));
               float rich=smoothstep(.42,.72,n3(q*1.9+3.))*.62+.07;gold_=mix(step(1.-rich*vLode.x,k.y),rich*vLode.x*.9,far);
               diffuseColor.rgb=mix(earth,vec3(.60,.31,.04)*(.62+.6*fract(k.y*13.)),gold_)*(.32+.85*shade);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.68,.18)*gold_*glint(vIn+vLode.y,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)},t.customProgramCacheKey=()=>`ra-ore-${a}`,t}const io=-.5,bs=5.15,s_=.9;function r_(a,t,e,n){const i=new Float32Array(t*e).fill(io);for(const s of a)for(let r=1;r<s.length;r++){const[o,l]=[s[r-1],s[r]],[c,h]=[l.x-o.x,l.z-o.z],u=c*c+h*h||1,[d,f]=[Math.max(0,Math.ceil((Math.min(o.z,l.z)-bs)/n)),Math.min(e-1,(Math.max(o.z,l.z)+bs)/n)],[g,v]=[Math.max(0,Math.ceil((Math.min(o.x,l.x)-bs)/n)),Math.min(t-1,(Math.max(o.x,l.x)+bs)/n)];for(let m=d;m<=f;m++)for(let p=g;p<=v;p++){const _=dt(((p*n-o.x)*c+(m*n-o.z)*h)/u,0,1),M=io+(bs-Math.hypot(p*n-o.x-_*c,m*n-o.z-_*h))/2;M>i[m*t+p]&&(i[m*t+p]=M)}}for(let s=0;s<e;s++)for(let r=0;r<t;r++){const o=s*t+r;i[o]>io&&(i[o]-=.2+s_*(xn(r*n/11,s*n/11,71)-.5))}return i}const wh=`float way=smoothstep(.15,.95,vSoil.x+(e2.g-1.)*.8+(e1.g-1.)*.4);
           way*=mix(.62,1.,smoothstep(.55,.05,abs(vSoil.x-1.25)))*mix(.6,1.,smoothstep(.75,1.15,big*.5+e2.g*.5));`;function bh(a,t,e,n){const i=Math.min(Math.floor(t),n-2),s=Math.min(Math.floor(e),a.length/n-2),[r,o,l]=[t-i,e-s,s*n+i];return(a[l]*(1-r)+a[l+1]*r)*(1-o)+(a[l+n]*(1-r)+a[l+n+1]*r)*o}const ad=a=>Td(a)&&!Fs(),so=78,Es=620,ro=48,pl=6,Eh={x:25,z:32},od={value:Array.from({length:pl},()=>new jt)};function Th(a){return!ad(a)||Su(a).shadow===0?{head:"",body:"",key:"",use:()=>{}}:{head:`uniform vec4 cloudShades[${pl}];`,body:`float overcast=0.;for(int i=0;i<${pl};i++){vec4 q=cloudShades[i];vec2 o=(vAt.xz-q.xy)*q.z;o.y*=1.35;overcast=max(overcast,q.w*(1.-smoothstep(.45,1.,length(o)+(big-1.)*.5)));}diffuseColor.rgb*=1.-overcast;`,key:"-clouds",use:t=>void(t.cloudShades=od)}}const $n=256,Yn=144;function a_(){const a=document.createElement("canvas");a.width=$n*2,a.height=Yn*2;const t=a.getContext("2d");for(let e=0;e<Ad;e++){const n=t.createImageData($n,Yn),i=300+e*20,s=(o,l)=>$l(o*3.7+.5,l*5.3+.5,i),r=Array.from({length:11},(o,l)=>{const c=.16+.68*l/10,h=1-Math.abs(c-.5)*2,u=.045+.1*h*(.45+s(l,1));return{x:c,y:.17+u*.6+.15*h*s(l,2),r:u}});for(let o=0;o<Yn;o++)for(let l=0;l<$n;l++){const c=(l+.5)/$n,h=(Yn-o-.5)/Yn*(Yn/$n),u=$l(c*9,h*9,i+5)-.48;let d=0,f=0;for(const _ of r){const M=Math.exp(7*(1-Math.hypot(c-_.x,h-_.y)/_.r));d+=M,f+=M*(.6+(h-_.y)/_.r*.34-(c-_.x)/_.r*.14)}const g=Math.log(d)/7+u*1.5;f=dt(f/d+u*.6,0,1);const v=Dt(h+u*.05,.12,.18)*Dt(h,.55,.46),m=(o*$n+l)*4,p=255*f*(.4+.6*Dt(h+u*.12,.13,.33));n.data[m]=n.data[m+1]=n.data[m+2]=p,n.data[m+3]=255*Dt(g,0,.45)*v}t.putImageData(n,e%2*$n,Math.floor(e/2)*Yn)}return a}class zl{constructor(t){b(this,"mesh");b(this,"at",new sn(new Float32Array(ro*4),4));b(this,"kind",new sn(new Float32Array(ro*2),2));b(this,"art");this.art=new dn(a_());const e=new da,n=new Ke(1,1);e.index=n.index,e.setAttribute("position",n.getAttribute("position")),e.setAttribute("uv",n.getAttribute("uv")),e.setAttribute("at",this.at),e.setAttribute("kind",this.kind),e.instanceCount=0;const i=new Be({transparent:!0,depthWrite:!1,blending:Zn,uniforms:{art:{value:this.art},haze:{value:ii},cloud:{value:ge.cloud},show:{value:1}},vertexShader:`attribute vec4 at;attribute vec2 kind;varying vec2 vUv;varying float far;
        void main(){vec3 to=normalize(cameraPosition-at.xyz);vec3 side=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,side);
          vUv=vec2((kind.y>.5?1.-uv.x:uv.x)*.5+mod(kind.x,2.)*.5,uv.y*.5+(kind.x<1.5?.5:0.));
          far=distance(cameraPosition.xz,at.xz);
          gl_Position=projectionMatrix*viewMatrix*vec4(at.xyz+side*position.x*at.w+up*position.y*at.w*${(Yn/$n).toFixed(4)},1.);}`,fragmentShader:`uniform sampler2D art;uniform vec3 haze,cloud;uniform float show;varying vec2 vUv;varying float far;
        void main(){vec4 p=texture2D(art,vUv);float a=p.a*show*.92*(1.-smoothstep(${(Es*.62).toFixed(1)},${Es.toFixed(1)},far));if(a<.01)discard;
          vec3 c=cloud*mix(.34,1.12,p.r);
          gl_FragColor=vec4(mix(c,haze,smoothstep(60.,${Es.toFixed(1)},far)*.75),a);
          #include <colorspace_fragment>
        }`});this.mesh=new se(e,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}static for(t,e){return ad(t)?new zl(e):null}frame(t,e,n){const{x:i,y:s,z:r}=e.position,{material:o,geometry:l}=this.mesh,c=1-Dt(s-n,so*.45,so*.85);o.uniforms.show.value=c,this.mesh.visible=c>0;const h=Es*te,u=v=>Math.hypot(v.x-i,v.z-r),d=Ed(t,i*te-h,r*te-h,i*te+h,r*te+h).map(v=>({...v,x:Z(v.x),z:Z(v.y),size:Z(v.size)})).sort((v,m)=>u(v)-u(m)),f=Su(t).shadow*1.35;if(od.value.forEach((v,m)=>{const p=d[m];p?v.set(p.x+Eh.x,p.z+Eh.z,2/p.size,f):v.set(0,0,1,0)}),!this.mesh.visible)return;const g=d.filter(v=>u(v)<Es).slice(0,ro).reverse();g.forEach((v,m)=>{this.at.setXYZW(m,v.x,n+so+v.size*.2+v.kind*5,v.z,v.size*1.5),this.kind.setXY(m,v.kind,v.flip?1:0)}),l.instanceCount=g.length,this.at.needsUpdate=this.kind.needsUpdate=!0}dispose(){this.art.dispose()}}const Ar=1.15,o_=.13,$i=1.55,Ah=.43,jr=.6,l_=.18,Rh=9e3,c_=40,Ch=[{off:.2,rows:2,gaps:0},{off:.6,rows:2,gaps:.1},{off:1.05,rows:1,gaps:.62}],h_=1.45,u_=4,Ph=6,In=22,gn=8,ld=4,Mi={map:{value:null},size:{value:new Rt(1,1)},any:{value:0}},sa=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeAny;
  float trenchAt(vec2 p){if(holeAny<.5)return 9.;float d=texture2D(holeMap,p/holeSize).r;return d>.995?9.:(d*2.-1.)*${ld.toFixed(1)};}`,ml="float dug=trenchAt(vAt.xz);if(dug<-.05)discard;",Dh="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(.55,1.5+e1.g*2.4,dug))*.8);";function ra(a){a.holeMap=Mi.map,a.holeSize=Mi.size,a.holeAny=Mi.any}const Xi=a=>a.state>0;class d_{constructor(t,e,n){b(this,"line",new Yl([],1));b(this,"dug",new Map);b(this,"level",!0);b(this,"ts");b(this,"wide");b(this,"picture");b(this,"walls");b(this,"floor");b(this,"bags");b(this,"key","");b(this,"shape","");b(this,"made",new Map);this.land=e;const{map:i}=n.state;this.ts=Z(i.tileSize),this.wide=i.width;const[s,r]=[i.width*gn,i.height*gn];this.picture=new Ll(new Uint8Array(s*r).fill(255),s,r,Gs),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=Ye,this.picture.needsUpdate=!0,Mi.map.value=this.picture,Mi.size.value.set(i.width*this.ts,i.height*this.ts),Mi.any.value=0;const o=l=>{const c=new dn(Pd(l));return c.colorSpace=Me,c.wrapS=c.wrapT=ns,c.anisotropy=4,new se(new ae,new we({map:c,vertexColors:!0}))};this.walls=o(!1),this.floor=o(!0),this.bags=new De(m_(),new we({map:g_()}),Rh),this.bags.count=0;for(const l of[this.walls,this.floor,this.bags])l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.visible=!1,t.add(l)}update(t){const{state:e}=t,n=t.getVisionTeam(),i=e.trenches.filter(l=>t.isFullVisionActive()||t.canShareVision(n,l.team)||l.known>>n&1),s=l=>l.progress>=1?1:Math.ceil(l.progress*Ph)/(Ph+1),r=i.map(l=>`${l.id}:${s(l)}`).join();if(r===this.key)return;this.key=r,this.line=new Yl(i.map(l=>({tx:l.tx,ty:l.ty,state:l.progress>0?2:0})),this.wide),this.dug.clear(),i.forEach((l,c)=>this.dug.set(this.line.nodes[c],s(l))),this.level=i.every(l=>l.progress>=1||l.progress===0);const o=i.map(l=>`${l.id}:${l.progress>0}`).join();o!==this.shape&&this.cutOut(),this.shape=o,this.build()}edge(t,e,n){return t*this.ts-Ar-o_*Rd(e,n)}cutOut(){const t=this.picture.image.data;t.fill(255);const e=this.wide*gn,n=new Set;for(const i of this.line.nodes){if(!Xi(i))continue;const s=this.line.around(i,Xi);for(let r=Math.max(0,i.ty-1);r<=i.ty+1;r++)for(let o=Math.max(0,i.tx-1);o<=Math.min(this.wide-1,i.tx+1);o++){const l=r*this.wide+o;if(!n.has(l)){n.add(l);for(let c=0;c<gn*gn;c++){const[h,u]=[o*gn+c%gn,r*gn+Math.floor(c/gn)],d=u*e+h;if(d>=t.length)continue;const[f,g]=[(h+.5)/gn,(u+.5)/gn];t[d]=dt(Math.round((this.edge(this.line.near(f,g,s).far,f,g)/ld+1)*127.5),0,255)}}}}this.picture.needsUpdate=!0,Mi.any.value=n.size?1:0}share(t,e){if(this.level)return 1;let[n,i]=[0,0];for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){const o=this.line.node(Math.floor(t)+r,Math.floor(e)+s);if(!o||!Xi(o))continue;const l=1/(.02+(t-o.x)**2+(e-o.y)**2)**3;n+=l*(this.dug.get(o)??1),i+=l}return i?n/i:1}build(){const t=new Rr,e=new Rr,n=this.line.nodes.filter(Xi),i=n.length<=c_,s=new Map;let r=0;for(const o of n){let l=`${i}${this.line.keyOf(o)}`;for(let d=0;d<25;d++){const f=this.line.node(o.tx-2+d%5,o.ty-2+Math.floor(d/5));l+=f?`,${this.dug.get(f)}`:","}const c=o.ty*this.wide+o.tx,h=this.made.get(c),u=(h==null?void 0:h.key)===l?h:this.make(o,l,i);s.set(c,u),t.add(u.walls),e.add(u.floor);for(const d of u.bags){if(r>=Rh)break;this.bags.setMatrixAt(r,d.at),this.bags.setColorAt(r++,f_.setHSL(d.hue,d.full,d.light))}}this.made=s;for(const[o,l]of[[this.walls,t],[this.floor,e]])o.geometry.dispose(),o.geometry=l.make(),o.visible=n.length>0;this.bags.count=r,this.bags.visible=r>0,this.bags.instanceMatrix.needsUpdate=!0,this.bags.instanceColor&&(this.bags.instanceColor.needsUpdate=!0)}make(t,e,n){const{ts:i,line:s}=this,[r,o,l]=[new Rr,new Rr,new ve],c=[],h=(x,T)=>this.land.height(x*i,T*i),u=s.around(t,Xi),d=(x,T=0)=>s.edges(t,u,(A,C,P)=>this.edge(A,C,P)-x,.02,T),f=this.dug.get(t)===1;for(const x of d(0,4)){const A=x.filter((P,S)=>S%3===0||S===x.length-1),C=6;r.grid(A.length,C+1,(P,S)=>{const y=A[P],L=-.06+($i*this.share(y.x,y.y)+.16)*S/C;return{at:[y.x*i,h(y.x,y.y)-L,y.y*i],down:L,uv:null}})}const[g,v]=[Math.floor((t.x-.95)*In),Math.floor((t.y-.95)*In)],m=Math.ceil(1.9*In)+1,p=new Map,_=(x,T)=>{const A=T*1e3+x;let C=p.get(A);if(C===void 0){const[P,S]=[(g+x)/In,(v+T)/In];p.set(A,C=this.edge(s.near(P,S,u).far,P,S))}return C};o.cells(m,(x,T)=>Math.min(_(x,T),_(x+1,T),_(x,T+1),_(x+1,T+1))>.12?!1:s.near((g+x+.5)/In,(v+T+.5)/In,u).node===t,(x,T)=>{const[A,C]=[(g+x)/In,(v+T)/In],P=this.share(A,C),S=Ah*Dt(_(x,T),-.55-.1,-.55+.1)*Dt(P,.8,1),y=$i*P-S;return{at:[A*i,h(A,C)-y,C*i],down:y,uv:[A*i/2,C*i/2]}});const M=f?n?Ch:Ch.slice(0,1):[{off:.2,rows:1,gaps:.35}];for(const[x,{off:T,rows:A,gaps:C}]of M.entries())for(const P of d(T)){if(P.length<8)continue;const S=(Math.hypot(P[1].x-P[0].x,P[1].y-P[0].y)||.02)*(P.length-1)*i;for(let y=0;y<(A>1&&n?u_-x:A);y++)for(const L of Cd(P,jr/i,y)){const k=jl(L.x*4,L.y*4,y*3+x*17),B=jl(L.y*4,L.x*4,y+5);if(k<C)continue;const W=Math.sqrt(Math.max(0,((L.x-t.x)**2+(L.y-t.y)**2)*i*i-(Ar+T)**2));if(y>=A&&W<h_+(y-A)*.3)continue;const q=B*.06+y*.02,[G,tt]=[L.x*i+L.nx*q,L.y*i+L.ny*q];l.position.set(G,this.land.height(G,tt)+.08+y*l_,tt),l.rotation.set((k-.5)*.1,Math.atan2(L.nx,L.ny)+(B-.5)*(C>.3?.9:.24),(B-.5)*.12);const X=S/Math.max(1,Math.round(S/jr))/jr*(.97+B*.08);l.scale.set(Math.min(1.25,X),.94+k*.12,.95+B*.15),l.updateMatrix(),c.push({at:l.matrix.clone(),hue:.1+k*.02,full:.32+k*.12,light:.34+B*.13})}}return{key:e,walls:r,floor:o,bags:c}}depth(t,e){if(this.dug.size===0)return 0;const[n,i]=[t/this.ts,e/this.ts];return this.edge(this.line.near(n,i,Xi).far,n,i)<0?$i*this.share(n,i):0}place(t,e,n,i,s,r){if(this.dug.size===0)return null;const o=this.line.spot(t/this.ts,e/this.ts);if(!o||(this.dug.get(o.node)??0)<1||o.off*this.ts>Ar)return null;const[l,c]=[o.x*this.ts,o.y*this.ts],[h,u]=[Math.cos(n),-Math.sin(n)];if(i)return r.set(l+o.ax*s*.45,c+o.ay*s*.45,$i,0);const d=h*-o.ay+u*o.ax,f=(Math.abs(d)<.12?1:Math.sign(d))*(Ar-.42);return r.set(l+o.ax*s*.72-o.ay*f,c+o.ay*s*.72+o.ax*f,$i-Ah,1)}}const f_=new Lt;function p_(a,t,e,n){const i=dt(n/.4,0,1)*.075,s=(r,o,l,c)=>Math.sin(a*r+t*o+e*l+c)+.7*Math.sin(a*l*1.9-t*r*1.3+e*o*2.1+c*3);return[s(2.3,3.1,1.7,.4)*i,s(3.7,1.3,2.9,2.1)*i*.5,s(1.9,2.7,3.3,4.2)*i]}class Rr{constructor(){b(this,"places",[]);b(this,"uvs",[]);b(this,"colours",[]);b(this,"index",[])}corner({at:[t,e,n],down:i,uv:s},r=0){const o=p_(t,e,n,i);this.places.push(t+o[0],e+o[1],n+o[2]),this.uvs.push(...s??[r/2,e/2]);const l=1.05-.45*dt(i/$i,0,1);return this.colours.push(l,l,l),this.places.length/3-1}grid(t,e,n){const i=this.places.length/3,s=n(0,0).at;let r=s[0]+s[2],o=s;for(let l=0;l<t;l++){const c=n(l,0).at;r+=Math.hypot(c[0]-o[0],c[2]-o[2]),o=c;for(let h=0;h<e;h++)this.corner(n(l,h),r)}for(let l=0;l<t-1;l++)for(let c=0;c<e-1;c++){const h=i+l*e+c;this.index.push(h,h+1,h+e,h+1,h+e+1,h+e)}}cells(t,e,n){const i=new Map,s=(r,o)=>{const l=o*1e3+r;return i.has(l)||i.set(l,this.corner(n(r,o))),i.get(l)};for(let r=0;r<t;r++)for(let o=0;o<t;o++){if(!e(o,r))continue;const[l,c,h,u]=[s(o,r),s(o,r+1),s(o+1,r+1),s(o+1,r)];this.index.push(l,c,h,l,h,u)}}add(t){const e=this.places.length/3;for(const n of t.places)this.places.push(n);for(const n of t.uvs)this.uvs.push(n);for(const n of t.colours)this.colours.push(n);for(const n of t.index)this.index.push(e+n)}make(){const t=new ae;return t.setAttribute("position",new Xt(this.places,3)),t.setAttribute("uv",new Xt(this.uvs,2)),t.setAttribute("color",new Xt(this.colours,3)),t.setIndex(this.index),t.computeVertexNormals(),t}}function m_(){const a=new Oe(1,1,1,3,2,2),t=a.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e)*2,t.getY(e)*2,t.getZ(e)*2],r=(Math.abs(n)**4+Math.abs(i)**4+Math.abs(s)**4)**.25||1;t.setXYZ(e,n/r*(jr+.03)/2,i/r*.23/2,s/r*.38/2)}return a.computeVertexNormals(),a}function g_(){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=2)for(let i=0;i<64;i+=2)t.fillStyle=`rgba(60,44,20,${.05+.22*Dd(n*7+i*131)})`,t.fillRect(n,i,(n+i)%4?2:1,2);t.fillStyle="rgba(50,36,18,0.45)",t.fillRect(5,0,2,64);const e=new dn(a);return e.colorSpace=Me,e}const Re=.25,ao=2.4,v_=1.7,Lh=9;class x_{constructor(t,e,n){b(this,"shore");b(this,"any");b(this,"bridges",[]);this.map=t,this.ts=e,this.bed=n;const{width:i,height:s,tiles:r}=t,o=r.map(u=>u==="water"||u==="bridge");if(this.any=o.includes(!0),this.shore=new Float32Array(i*s),!this.any)return;const l=aa(i,s,u=>o[u]),c=aa(i,s,u=>!o[u]);for(let u=0;u<o.length;u++)this.shore[u]=o[u]?.5-c[u]:l[u]-.5;const h=new Set;for(let u=0;u<r.length;u++){if(r[u]!=="bridge"||h.has(u))continue;const d=[u];h.add(u);let[f,g,v,m]=[i,0,s,0];for(;d.length;){const p=d.pop(),[_,M]=[p%i,Math.floor(p/i)];[f,g,v,m]=[Math.min(f,_),Math.max(g,_),Math.min(v,M),Math.max(m,M)];for(const x of[_>0?p-1:-1,_<i-1?p+1:-1,p-i,p+i])x<0||x>=r.length||r[x]!=="bridge"||h.has(x)||(h.add(x),d.push(x))}this.bridges.push({x0:(f-1)*e,x1:(g+2)*e,z0:v*e,z1:(m+1)*e})}}shoreAt(t,e){if(!this.any)return 99;const{width:n,height:i}=this.map,s=dt(t/this.ts-.5,0,n-1.001),r=dt(e/this.ts-.5,0,i-1.001),[o,l]=[Math.floor(s),Math.floor(r)],c=(h,u)=>this.shore[u*n+h];return Se(Se(c(o,l),c(o+1,l),s-o),Se(c(o,l+1),c(o+1,l+1),s-o),r-l)}carve(t,e){return e>5?t:Se(Re+.5,t,Dt(e,.2,5))-Dt(-e,-.35,1.3)*ao}deck(t,e){for(const n of this.bridges){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)continue;const i=(n.z0+n.z1)/2,s=(t-n.x0)/(n.x1-n.x0),r=Math.min(Dt(t-n.x0,0,Lh),Dt(n.x1-t,0,Lh));return Se(Se(this.bed(n.x0,i),this.bed(n.x1,i),s),Re+v_,r)+.04}return null}sheet(t){if(!this.any)return null;const{ts:e}=this,{width:n,height:i}=this.map,s=Math.ceil(t/e),r=[],o=[],l=[],c=new Map,h=n+s*2+1,u=(g,v)=>{const m=(v+s)*h+g+s;let p=c.get(m);return p===void 0&&(c.set(m,p=o.length),r.push(g*e,Re,v*e),o.push(Re-this.bed(g*e,v*e))),p};for(let g=-s;g<i+s;g++)for(let v=-s;v<n+s;v++){if(this.shoreAt((v+.5)*e,(g+.5)*e)>.95)continue;const[m,p,_,M]=[u(v,g),u(v+1,g),u(v,g+1),u(v+1,g+1)];l.push(m,_,p,p,_,M)}const d=new ae;d.setAttribute("position",new Xt(r,3)),d.setAttribute("deep",new Xt(o,1)),d.setIndex(l);const f=new se(d,M_());return f.frustumCulled=!1,f.renderOrder=1,f}build(){const t=new _i;if(!this.bridges.length)return t;const e=new ve,n=new Oe(1,1,1),i=[],s=[],r=[];for(const o of this.bridges){const[l,c]=[o.z1-o.z0,(o.z0+o.z1)/2],h=Math.round((o.x1-o.x0)/1.33),u=(o.x1-o.x0)/h,d=f=>this.deck(dt(f,o.x0,o.x1),c);for(let f=0;f<h;f++){const g=o.x0+(f+.5)*u,v=Math.atan2(d(g+u/2)-d(g-u/2),u),m=d(g);for(let p=0;p<4;p++)i.push([g+(p-1.5)*u/4,m-.12+(p-1.5)*u/4*Math.tan(v),c,u/4-.035,.2,l,v]);for(const p of[-1,1]){const _=c+p*(l/2+.02);s.push([g,m-.35,_,u+.04,.5,.16,v]),s.push([g,m+1,_,u+.04,.09,.09,v],[g,m+.55,_,u+.04,.06,.06,v]),f%2===0&&s.push([g,m+.45,_,.1,1.15,.1,0])}if(f%6===3&&m>Re+1)for(const p of[-.36,0,.36])r.push([g,(m+Re-ao-.6)/2,c+p*l,1,m-Re+ao+.6-.4,1.3,0])}}for(const[o,l]of[[i,"#6d5a43"],[s,"#575c54"],[r,"#8b8474"]]){const c=new De(n,new we({color:l}),o.length);o.forEach(([h,u,d,f,g,v,m],p)=>{e.position.set(h,u,d),e.scale.set(f,g,v),e.rotation.set(0,0,m),e.updateMatrix(),c.setMatrixAt(p,e.matrix)}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,t.add(c)}return t}}function aa(a,t,e){const n=new Float32Array(a*t).fill(1e6);for(let s=0;s<n.length;s++)e(s)&&(n[s]=0);const i=(s,r,o)=>{const l=r*a+s;for(const[c,h,u]of o){const[d,f]=[s+c,r+h];d>=0&&f>=0&&d<a&&f<t&&(n[l]=Math.min(n[l],n[f*a+d]+u))}};for(let s=0;s<t;s++)for(let r=0;r<a;r++)i(r,s,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);for(let s=t-1;s>=0;s--)for(let r=a-1;r>=0;r--)i(r,s,[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);return n}function __(){const t=new Float32Array(16384),e=Array.from({length:26},(o,l)=>{const c=l*2.399,h=2+l*7%11;return[Math.round(Math.cos(c)*h),Math.round(Math.sin(c)*h),l*1.7,1/(h+2)]});for(let o=0;o<128;o++)for(let l=0;l<128;l++)for(const[c,h,u,d]of e)t[o*128+l]+=d*Math.sin((l*c+o*h)/128*Math.PI*2+u);const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let l=0;l<128;l++){const c=(h,u)=>t[(u+128)%128*128+(h+128)%128];s.data.set([128+(c(l+1,o)-c(l-1,o))*150,128+(c(l,o+1)-c(l,o-1))*150,128+c(l,o)*60,255],(o*128+l)*4)}i.putImageData(s,0,0);const r=new dn(n);return r.wrapS=r.wrapT=ns,r}const gl={value:0};function M_(){return new Be({transparent:!0,depthWrite:!1,uniforms:{waves:{value:__()},t:gl,haze:{value:ii},middle:{value:ge.middle},sun:{value:hs},day:{value:ge.pictures},clouds:ge.clouds,den:{value:.002},fine:as},vertexShader:`attribute float deep;varying float d,f;varying vec3 p;
      void main(){p=position;d=deep;vec4 m=viewMatrix*vec4(position,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform sampler2D waves;uniform vec3 haze,middle,sun,day;uniform float t,den,clouds,fine;varying float d,f;varying vec3 p;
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
        float foam=smoothstep(.20,.04,dd)*smoothstep(-.06,.03,dd)*(.35+.65*b.z);c=mix(c,vec3(.62,.63,.58)*day,foam*.55);
        float z=1.-exp(-den*den*f*f);
        gl_FragColor=vec4(mix(c,haze,z),max(smoothstep(-.03,.55,dd)*.93,foam*.5));
        #include <colorspace_fragment>
      }`})}const y_=.3,S_=.5,w_=new jt(1,1,1,0),Ih=a=>`if(fine>.5){vec2 q=vAt.xz;float e=.02,k=exp(-vFogDepth*.045);
  #define HIGH(v) (texture2D(earthMap,(v)/5.).g*1.6+texture2D(earthMap,(v)/1.3).g*.45+texture2D(${a},(v)/6.).g*.5)
  float h0=HIGH(q);vec3 up=normalize(vUp+vec3(h0-HIGH(q+vec2(e,0.)),0.,h0-HIGH(q+vec2(0.,e)))*2.2*k);
  normal=normalize((viewMatrix*vec4(up,0.)).xyz);}`,oo=7.4/te,Cr=420,Xn=32,Uh=[[0,0],[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]];class b_{constructor(t,e,n){b(this,"width");b(this,"depth");b(this,"inRock");b(this,"scenery");b(this,"group",new _i);b(this,"homes",[]);b(this,"flora");b(this,"trunks",[]);b(this,"biome");b(this,"waters");b(this,"wood",null);b(this,"shade",null);b(this,"mines");b(this,"planted","");b(this,"water",null);b(this,"sky");b(this,"groundOf");b(this,"ts");b(this,"clearable");b(this,"roads");b(this,"step",1);b(this,"ways",new Float32Array(0));this.scene=t,this.store=e,this.state=n;const{map:i}=n;if(this.ts=Z(i.tileSize),this.width=i.width*this.ts,this.depth=i.height*this.ts,this.biome=yu[i.theme],this.flora=new $x(t,e),this.inRock=Ld(i),this.waters=new x_(i,this.ts,(o,l)=>this.bed(o,l)),this.mines=new e_(i,this.ts,(o,l)=>(1-Dt(this.rockAt(o,l),0,.7))*Dt(this.waters.shoreAt(o,l),1.3,2.6)),i.tiles.includes("forest")){const o=aa(i.width,i.height,c=>i.tiles[c]==="forest"),l=aa(i.width,i.height,c=>i.tiles[c]!=="forest");this.wood=o.map((c,h)=>c>0?c-.5:.5-l[h])}const s={...i,tiles:i.tiles.map((o,l)=>this.mines.had(l)?"ore":o)},r=Id(s);this.scenery=new Ud(Fd(s,r,n.oilDerricks)),this.sky=this.paintSky(),t.add(this.group),this.clearable=[...this.scenery.props.filter(o=>o.stands),...this.scenery.fields],this.roads=r.map(o=>o.map(l=>({x:Z(l.x),z:Z(l.y)})))}rockAt(t,e){const{width:n,height:i}=this.state.map,s=dt(t/this.ts-.5,0,n-1.001),r=dt(e/this.ts-.5,0,i-1.001),o=Math.floor(s),l=Math.floor(r),c=(h,u)=>this.inRock[u*n+h];return Se(Se(c(o,l),c(o+1,l),s-o),Se(c(o,l+1),c(o+1,l+1),s-o),r-l)}get props(){return this.scenery.props}height(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95?this.bed(t,e):this.waters.deck(t,e)??Math.max(this.bed(t,e),Re-.45)}bed(t,e){var l,c;const{biome:n}=this;let i=n.hills*Tr(t/61+20,e/61+20,3)+.16*xn(t/6,e/6,7);const s=this.rockAt(t,e);if(s>.02){const h=s<1?s*(1.6-.6*s):1+(s-1)*.62,u=Math.abs(Tr(t/13+3,e/13+9,3)-.44)*2.6;i+=n.rock*h*(.52+.95*dt(u,0,1))}const r=((l=this.waters)==null?void 0:l.shoreAt(t,e))??99,o=Math.max(-t,t-this.width,-e,e-this.depth,0);if(o>0){const h=1-Math.abs(Tr(t/95+31,e/95+7)-.47)*3.4,[u,d]=n.around;i+=Dt(o,8,130)*(u+d*Math.max(0,h))*(.5+.9*Dt(o,60,380))*Dt(r,1,12)}return this.mines&&(i-=this.mines.lower(t,e)),(c=this.waters)!=null&&c.any?this.waters.carve(i,r):i}under(t,e){if(!this.mines.at(t,e))return this.height(t,e);let n=0;for(const[i,s]of Uh)n+=this.height(t+i,e+s);return n/Uh.length}wet(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95||this.waters.deck(t,e)!==null?0:Math.max(0,Re-this.bed(t,e))}shallow(t,e){return this.waters.any&&this.waters.shoreAt(t,e)>-1.2}isWater(t,e){if(!this.waters.any||this.waters.deck(t,e)!==null)return!1;const{map:n}=this.state;return n.tiles[Math.floor(e/this.ts)*n.width+Math.floor(t/this.ts)]==="water"}shore(t,e){return this.waters.shoreAt(t,e)}press(t,e){this.mines.press(t,e)}level(t,e,n,i){this.mines.fill(t,e,n,i)}slope(t,e,n,i=1.6){return this.waters.any&&this.waters.deck(t,e)!==null?n.set(this.height(t-i,e)-this.height(t+i,e),2*i,0).normalize():n.set(this.height(t-i,e)-this.height(t+i,e),2*i,this.height(t,e-i)-this.height(t,e+i)).normalize()}closed(t,e){const{map:n}=this.state,i=Math.floor(t/this.ts),s=Math.floor(e/this.ts);if(i<1||s<1||i>=n.width-1||s>=n.height-1)return!0;const r=n.tiles[s*n.width+i];return r==="rock"||r==="water"||r==="forest"}async build(){const t=this.biome.main==="snow",[e,n,i]=await Promise.all(["earth","grass",...t?["snow"]:[]].map(c=>this.store.texture(`tex/${c}.webp`)));for(const c of t?[e,n,i]:[e,n])c.wrapS=c.wrapT=ns,c.anisotropy=8;const s=this.state.map.theme==="mountains";this.groundOf=c=>s?this.groundMaterial(e,n,c):this.landMaterial(e,n,i??null,c);const r=this.groundOf(!1);this.sow(),this.layGround(r),this.layCountry(r);const o=this.waters.sheet(Cr);o&&(this.water=o,this.group.add(o,this.waters.build()));const l={tuft0:s?[1.05,.9,.62]:t?[.95,.92,.8]:[.72,.86,.48]};for(const[c,{kind:h,tone:u}]of Object.entries(Kl))l[`${Ys[h][0][0]}:${c}`]=u;await Promise.all([this.flora.build(l),this.layFields(),...this.build3D()])}soil(t,e,n,i,s){const{map:r}=this.state;dt(Math.floor(t/this.ts),0,r.width-1),dt(Math.floor(e/this.ts),0,r.height-1);const o=t>=0&&e>=0&&t<=this.width&&e<=this.depth,l=h=>{let u=0;const d=t/this.ts-.5,f=e/this.ts-.5,g=Math.floor(d),v=Math.floor(f);for(const[m,p,_]of[[g,v,(1-d+g)*(1-f+v)],[g+1,v,(d-g)*(1-f+v)],[g,v+1,(1-d+g)*(f-v)],[g+1,v+1,(d-g)*(f-v)]]){const M=dt(p,0,r.height-1)*r.width+dt(m,0,r.width-1);(h==="ore"?this.mines.had(M):r.tiles[M]===h)&&(u+=_)}return u};return[o?bh(n,t/s,e/s,i):0,o?l("ore"):0,o?l("grass"):0,Tr(t/24+50,e/24+50)]}lean(t,e,n,i){n.set(this.bed(t-i,e)-this.bed(t+i,e),2*i,this.bed(t,e-i)-this.bed(t,e+i)).normalize()}cover(t,e,n,i){const s=this.waters.shoreAt(t,e),r=this.shade&&n&&t>=0&&e>=0&&t<=this.width&&e<=this.depth?bh(this.shade,t/n,e/n,i):0;return[t<0||e<0||t>this.width||e>this.depth?0:Dt(-this.woodAt(t,e),-.9,.6),1-Dt(s,0,1.5),Math.min(1,r)]}woodAt(t,e){if(!this.wood)return 99;const{width:n,height:i}=this.state.map;return this.wood[dt(Math.floor(e/this.ts),0,i-1)*n+dt(Math.floor(t/this.ts),0,n-1)]}layGround(t){const e=this.step=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=this.ways=r_(this.roads,n,i,e);for(let r=0;r<i-1;r+=Xn)for(let o=0;o<n-1;o+=Xn){const l=Math.min(Xn,n-1-o),c=Math.min(Xn,i-1-r);this.patch(o,r,l,c,e,t,(h,u)=>this.soil(h,u,s,n,e),0,(h,u)=>this.mines.covers(h>>1,u>>1),(h,u)=>this.cover(h,u,e,n))}this.mines.build(this.group,this.groundOf(!0),{height:(r,o)=>this.bed(r,o),lean:(r,o,l)=>this.lean(r,o,l,1.4),soil:(r,o)=>this.soil(r,o,s,n,e),cover:(r,o)=>this.cover(r,o,e,n)})}layCountry(t){const n=-Math.ceil(Cr/11),[i,s]=[Math.ceil((this.width+Cr)/11),Math.ceil((this.depth+Cr)/11)],r=(l,c)=>l*11>=0&&c*11>=0&&(l+1)*11<=this.width&&(c+1)*11<=this.depth,o=new Float32Array(1);for(let l=n;l<s;l+=Xn)for(let c=n;c<i;c+=Xn)this.patch(c,l,Math.min(Xn,i-c),Math.min(Xn,s-l),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,o,1,11),1,r,(h,u)=>this.cover(h,u,0,0))}patch(t,e,n,i,s,r,o,l,c,h){const u=[],d=[],f=[],g=[],v=[],m=new R;for(let M=0;M<=i;M++)for(let x=0;x<=n;x++){const T=(t+x)*s,A=(e+M)*s,C=T>.1&&A>.1&&T<this.width-.1&&A<this.depth-.1;u.push(T,this.bed(T,A)-(l?C?1.2:.05:0),A),this.lean(T,A,m,l?5:1.4),d.push(m.x,m.y,m.z),f.push(...o(T,A)),h&&g.push(...h(T,A))}for(let M=0;M<i;M++)for(let x=0;x<n;x++){if(c!=null&&c(t+x,e+M))continue;const T=M*(n+1)+x;v.push(T,T+n+1,T+1,T+1,T+n+1,T+n+2)}if(v.length===0)return;const p=new ae;p.setAttribute("position",new Xt(u,3)),p.setAttribute("normal",new Xt(d,3)),p.setAttribute("soil",new Xt(f,4)),h&&p.setAttribute("cover",new Xt(g,3)),p.setIndex(v);const _=new se(p,r);_.receiveShadow=!0,_.renderOrder=y_,this.group.add(_)}groundMaterial(t,e,n){const i=Th(this.state),s=new we;return s.onBeforeCompile=r=>{ra(r.uniforms),r.uniforms.fine=as,r.uniforms.plain=dl,r.uniforms.oneShade=na,i.use(r.uniforms),n&&this.mines.paint(r),r.uniforms.earthMap={value:t},r.uniforms.grassMap={value:e},r.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),r.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${sa}${i.head}
`+r.fragmentShader.replace("#include <color_fragment>",`${ml}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 sand=mix(vec3(.47,.345,.177),vec3(.62,.47,.265),smoothstep(.36,.60,vSoil.w+(big-1.)*.12));
           vec3 c=sand*mix(vec3(1.),grain,.62);
           vec3 g=texture2D(grassMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(grassMap,r*p/21.).rgb,.4);g/=vec3(.056,.0646,.0153);
           c=mix(c,vec3(.17,.17,.062)*g,smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.75);
           ${wh}
           c=mix(c,vec3(.33,.225,.118)*mix(vec3(1.),grain,.5),way*.85);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(.93,.72,vUp.y+(e2.g-1.)*.05);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.);
           vec3 rock=mix(vec3(.20,.095,.045),vec3(.60,.385,.195),layers*.5+.25*e2.g)*mix(vec3(1.),grain,.75);
           c=mix(c,rock,steep);
           ${n?Sh:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Dh}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ge.ground.toArray().map(o=>o.toFixed(3)).join(",")});${i.body}`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Ih("grassMap")}`)},s.customProgramCacheKey=()=>`ra-ground${n}${ge.ground.getHexString()}${i.key}`,s}landMaterial(t,e,n,i){const s=this.biome,r=n??e,o=n?"vec3(.690,.717,.730)":"vec3(.056,.0646,.0153)",l=Th(this.state),c=new we;return c.onBeforeCompile=h=>{ra(h.uniforms),h.uniforms.fine=as,h.uniforms.plain=dl,h.uniforms.oneShade=na,l.use(h.uniforms),i&&this.mines.paint(h),h.uniforms.earthMap={value:t},h.uniforms.mainMap={value:r},h.vertexShader=`attribute vec4 soil;attribute vec3 cover;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vCover=cover;vAt=position;vUp=normal;`),h.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,mainMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
${sa}${l.head}
`+h.fragmentShader.replace("#include <color_fragment>",`${ml}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 g=texture2D(mainMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(mainMap,r*p/21.).rgb,.4);g/=${o};g=mix(vec3(1.),g,${n?"1.":".85"});
           float dry=smoothstep(.34,.62,vSoil.w+(big-1.)*.12);
           vec3 c=mix(${On(s.lush)},${On(s.dry)},dry)*g;
           float bare=smoothstep(1.36-${s.wear.toFixed(2)},1.75-${s.wear.toFixed(2)},big*.55+e2.g*.45+vSoil.w*.35);c=mix(c,${On(s.bare)}*${n?"g":"mix(vec3(1.),grain,.7)"},bare*.8);
           c=mix(c,${On(s.patchColour)}*${s.patch==="grass"&&!n?"g":"mix(vec3(1.),grain,.7)"},smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.85);
           ${n?"":"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.82);"}
           c=mix(c,${On(s.floor)}*mix(vec3(1.),grain,.8),smoothstep(.2,.8,vCover.x+(e1.g-1.)*.3)*.9);
           float mud=smoothstep(.25,.95,vCover.y+(e2.g-1.)*.3);c=mix(c,vec3(.152,.104,.056)*grain,mud*.85);
           ${wh}c=mix(c,${On(s.road)}*mix(vec3(1.),grain,.6),way*.88);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(${s.steep[0]},${s.steep[1]},vUp.y+(e2.g-1.)*.09);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.)*exp(-vFogDepth*.012);
           c=mix(c,mix(${On(s.rockDark)},${On(s.rockLight)},layers*.4+.35*e2.g)*mix(vec3(1.),grain,.75),steep);
           c*=1.-.5*vCover.z*(1.-fine*(1.-smoothstep(75.,100.,vFogDepth)));
           ${i?Sh:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Dh}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ge.ground.toArray().map(u=>u.toFixed(3)).join(",")});${l.body}`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Ih("mainMap")}`)},c.customProgramCacheKey=()=>`ra-land-${i}${this.state.map.theme}${ge.ground.getHexString()}${l.key}`,c}paintSky(){const t=new Be({side:Xe,depthWrite:!1,fog:!1,uniforms:{h:{value:ii},s:{value:hs},t:{value:0},middle:{value:ge.middle},top:{value:ge.top},cloud:{value:ge.cloud},clouds:ge.clouds,day:{value:ge.pictures},peaks:{value:this.biome.peaks}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud,day;uniform float t,clouds,peaks;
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
        }`}),e=new se(new Xs(1400,32,20),t);return e.renderOrder=S_,e.frustumCulled=!1,e.onBeforeRender=(n,i,s)=>{e.position.setFromMatrixPosition(s.matrixWorld),e.updateMatrixWorld()},this.scene.add(e),t}get meadow(){const{biome:t,step:e,state:n}=this,{map:i}=n,s=Math.round(this.width/e)+1,r=i.theme==="mountains",o=t.main==="snow",l=new R,c=new Set([...this.scenery.fields,...this.scenery.props.filter(f=>f.covers.length>1)].flatMap(f=>f.covers)),h=(f,g)=>{const[v,m]=[Math.floor(f/this.ts),Math.floor(g/this.ts)];if(this.mines.covers(v,m))return!0;const p=m*i.width+v;return this.scenery.built.has(p)||c.has(p)},u=(f,g)=>{const[v,m]=[Math.min(this.width,f*e),Math.min(this.depth,g*e)],[p,_,M,x]=this.soil(v,m,this.ways,s,e),[T,A,C]=this.cover(v,m,e,s);this.lean(v,m,l,1.4);const P=(1-Dt(p,.15,.55))*(1-Dt(_,.1,.4)),S=Dt(l.y,.86,.96),y=Dt(xn(v/5.3,m/5.3,41),.25,.7),L=r?.05*y+.75*Dt(M,.3,.8):o?.75*Dt(M,.3,.8):(t.patch==="earth"?1-.93*Dt(M,.2,.6):1)*(.35+.65*y);return{y:this.bed(v,m),grass:L*P*S*(1-.75*T)*(1-Dt(A,.55,.9))*(1-.35*Math.min(1,C)),stones:(r?.3+.7*y:.12+.3*Dt(p,.2,.6))*(1-.5*_)*(1-Dt(A,.8,1))+.6*(1-S),dry:r?.9:Dt(x,.34,.62)}},d=(f,g)=>Od(f).map(v=>v*g);return{step:e,width:this.width,depth:this.depth,corner:u,taken:h,version:()=>this.scenery.built.size,green:d(o?t.patchColour:r?[120,116,66]:t.lush,1.1),straw:d(r?[186,158,98]:o?[150,142,98]:t.dry,1.05),stone:d(t.rockLight,.75),tufts:r||o?10:30,stonesEach:r?1.1:.4,high:r?.24:i.theme==="forest"?.3:.22}}sow(){const{map:t}=this.state,e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=t.theme!=="mountains",r=new R,o=s?this.shade=new Float32Array(n*i):null,l=(h,u,d)=>{if(o){[h,u]=[h+d*.55,u+d*.45];for(let f=Math.max(0,Math.ceil((u-d)/e));f<=Math.min(i-1,(u+d)/e);f++)for(let g=Math.max(0,Math.ceil((h-d)/e));g<=Math.min(n-1,(h+d)/e);g++)o[f*n+g]+=1-Dt(Math.hypot(g*e-h,f*e-u),d*.35,d)}},c=(h,u,d,f,g,v,m,p,_="")=>{const M=Ys[h],[x,T]=M[g%M.length];this.flora.add({picture:x+_,x:u,y:this.bed(u,d)-.08,z:d,size:T*f*oo,tone:.84+v*.3,turn:v>.5?1:-1,far:m,prop:p})};for(const h of this.scenery.props){const u=h.stands;if(!u||!Ys[u.kind])continue;const[d,f]=[Z(u.x),Z(u.y)],g=cn(u.x|0,u.y|0,77)/4294967296;s&&h.small&&(this.lean(d,f,r,1.4),r.y<.9)||(c(u.kind,d,f,u.size,u.variant,g,s?h.small?130:420:1e4,h),h.small||(this.trunks.push({prop:h,x:d,z:f}),l(d,f,3.6)))}this.sowWoods(c,l),this.sowFields(c)}species(t,e){let n=e*t.reduce((i,[,s])=>i+s,0);return(t.find(([,i])=>(n-=i)<0)??t[0])[0]}sowWoods(t,e){const{map:n,theme:i}={map:this.state.map,theme:this.state.map.theme},{woods:s,beyond:r,beyondDensity:o}=this.biome,l=(u,d,f)=>cn(u,d,f)/4294967296;for(let u=0;u<n.height;u++)for(let d=0;d<n.width;d++){if(n.tiles[u*n.width+d]!=="forest")continue;const f=-this.wood[u*n.width+d],g=f<1?2:1;for(let v=0;v<g;v++){const[m,p]=[(d+(v+l(d,u,80+v))/g)*this.ts,(u+.1+l(d,u,84+v)*.8)*this.ts],_=this.species(s,l(d,u,88+v));t(_,m,p,(f>1.5?1.18:.94)+l(d,u,92+v)*.3,cn(d,u,96+v),l(d,u,100+v)*.85,420,null),f<1&&e(m,p,4.4)}if(f<1&&i!=="himalaya"){const v=(i==="forest"||i==="delta")&&l(d,u,104)<.4?"banana":"bush";t(v,(d+l(d,u,105))*this.ts,(u+l(d,u,106))*this.ts,.8+l(d,u,107)*.35,cn(d,u,108),l(d,u,109)*.7,150,null)}}if(!o)return;const[c,h]=[230,10];for(let u=Math.floor(-c/h);u<(this.depth+c)/h;u++)for(let d=Math.floor(-c/h);d<(this.width+c)/h;d++){const[f,g]=[(d+l(d,u,110))*h,(u+l(d,u,111))*h],v=Math.max(-f,f-this.width,-g,g-this.depth);if(v<3)continue;const m=i==="forest"?1:cn(d>>2,u>>2,112)%100<45?1.6:.35;l(d,u,113)>o*m*(1.15-v/c)||this.waters.shoreAt(f,g)<.8||t(this.species(r,l(d,u,114)),f,g,.95+l(d,u,115)*.4,cn(d,u,116),l(d,u,117)*.8,420,null)}}sowFields(t){if(this.state.map.theme==="mountains")return;const e=Nd[this.state.map.theme],[n,i]=[Math.cos(e),Math.sin(e)],[s,r]=[Z(zd)*.93,Z(Bd)*.88];for(const o of this.scenery.fields){const l=o.crop&&Kl[o.crop.name];if(!l)continue;const[c,h]=[Z(o.crop.x),Z(o.crop.y)],u=Ys[l.kind][0][1]*oo;let d=0;for(let f=-r/2;f<=r/2;f+=l.step)for(let g=-s/2;g<=s/2;g+=l.step){const v=cn(d++,o.x+o.y|0,120)/4294967296,[m,p]=[g+(v-.5)*l.step*.7,f+(v*7%1-.5)*l.step*.35];t(l.kind,c+m*n-p*i,h+m*i+p*n,l.high/u*(.85+v*.3),0,v*3%1,l.high>4?130:75,o,`:${o.crop.name}`)}}}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,i=n&&kd[n.kind];if(!n||!i)continue;const s=`p_${n.kind}${n.variant%i}`;t.add(s);const[r,o]=[Z(n.x),Z(n.y)],l=n.size*oo;this.homes.push({prop:e,model:s,scale:l,at:new Pt().makeScale(l,l,l).setPosition(r,this.height(r,o)+.02,o)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const i=new we({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(const s of this.scenery.fields){const[r,o]=[Z(s.w),Z(s.h)],l=new Ke(r,o,14,9);l.rotateX(-Math.PI/2),l.translate(Z(s.x),0,Z(s.y));const c=l.attributes.position,h=l.attributes.uv;for(let d=0;d<c.count;d++)c.setY(d,this.height(c.getX(d),c.getZ(d))+.1),h.setXY(d,(s.frame.x+h.getX(d)*s.frame.w)/e,1-(s.frame.y+(1-h.getY(d))*s.frame.h)/n);l.computeVertexNormals();const u=new se(l,i);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=s,this.group.add(u)}}frame(t,e,n,i){ia.value=(ia.value+i)%3600,this.sky.uniforms.t.value+=2e-5,gl.value=(gl.value+i)%3600,this.water&&(this.water.material.uniforms.den.value=e),this.scenery.update(this.state,2);let s=0;for(const o of this.clearable){const l=this.scenery.visibility(o);l<1&&(s+=1+Math.round(l*10))}const r=String(s);if(r!==this.planted){this.planted=r;for(const o of this.group.children){const l=o.userData.prop;l&&(o.visible=this.scenery.visibility(l)>.5)}}this.flora.frame(n,this.scenery,r,e,t.thrift);for(const o of this.homes){const l=this.scenery.visibility(o.prop)>.5&&this.store.get(o.model);l&&t.put(l,o.at,o.scale,{tint:w_},170,60)}this.mines.frame(n,i,t.thrift)}*obstacles(t,e,n){for(const i of this.homes){const s=i.at.elements;Math.abs(s[12]-t)>n||Math.abs(s[14]-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:s[12],z:s[14],r:i.prop.covers.length>1?5.2:1.8})}for(const i of this.trunks)Math.abs(i.x-t)>n||Math.abs(i.z-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:i.x,z:i.z,r:.6})}}function Fh(a,t=128){const e=document.createElement("canvas");return e.width=e.height=t,a(e.getContext("2d"),t),e}const E_=(a,t)=>new je({map:a,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),Nh=420,vl=260,lo=160,Pr=1.35,kh=2.7;class T_{constructor(t,e){b(this,"board");b(this,"rings");b(this,"drops",[]);b(this,"marks",[]);b(this,"eye",new R);b(this,"a",new R);this.land=e,this.board=new Ki(t,R_(),4,2,Nh,!1,{tone:new Lt(1.05,1.14,1.2)}),this.rings=new A_(t)}throwUp(t,e,n,i,s,r,o,l=.35){this.drops.length>=Nh||this.drops.push({p:t.clone(),v:e,size:n,grow:s,t:0,life:i,picture:Math.floor(F(0,3.99))+(o?4:0),strength:r,turn:F(-3,3),drag:l,far:0})}mark(t,e,n,i,s,r,o,l=0,c=0){this.marks.length>=vl&&this.marks.shift(),this.marks.push({x:t,z:e,vx:l,vz:c,from:n,to:i,t:0,life:s,strength:r,foam:o,luck:F(0,9)})}hit(t,e){const n=this.a.set(t.x,Re,t.z),i=n.distanceTo(this.eye)<220?1:.5,s=Math.sqrt(e);for(let r=0;r<34*i*s;r++){const o=r/(34*i*s),l=F(.2,2.1)*s*(1.15-o*.75),c=F(0,6.28);this.throwUp(n,new R(Math.cos(c)*l,(4+9.5*o**1.3)*s*F(.8,1.1),Math.sin(c)*l),F(2.3,3.3)*s*(1.15-o*.45),F(1.3,2.1)*s,.9,.95,r%4===0,.15)}for(let r=0;r<22*i;r++){const o=r/(22*i)*6.28+F(-.1,.1),l=F(3.4,5.6)*s;this.throwUp(n,new R(Math.cos(o)*l,F(4,7.5)*s,Math.sin(o)*l),F(.9,1.6)*s,F(1,1.5)*s,1,.85,!1)}for(let r=0;r<9*i;r++)this.throwUp(n.setY(Re+F(.5,5)*s),new R(F(-1,1),F(1.5,3.5),F(-1,1)),F(3,4.5)*s,F(2.4,3.6),1.2,.34,!0,3);for(let r=0;r<3;r++)this.mark(t.x,t.z,1+r*.4,(13+r*5)*s,3+r*.9,.75-r*.16,!1);this.mark(t.x,t.z,2.5*s,7*s,5.5,.85,!0)}drop(t,e){const n=this.a.set(t.x,Re,t.z);for(let i=0;i<3;i++)this.throwUp(n,new R(F(-.4,.4),F(3,5.4)*Math.sqrt(e),F(-.4,.4)),.75*Math.sqrt(e)+.1,.75,1,.85,!1);this.mark(t.x,t.z,.2,2.6*Math.sqrt(e)+.4,1.4,.7,!1)}step(t,e){if(Math.hypot(t-this.eye.x,e-this.eye.z)>lo*.6)return;const n=this.a.set(t,Re+.05,e);for(let i=0;i<3;i++)this.throwUp(n,new R(F(-1.1,1.1),F(1.2,2.4),F(-1.1,1.1)),F(.3,.5),.55,.9,.75,!1);this.mark(t,e,.25,1.9,1.5,.55,!1)}puddle(t,e,n){if(!(t.distanceTo(this.eye)>lo))for(const i of[Pr,-Pr]){const s=this.a.set(t.x+Math.sin(n)*i,t.y-.3,t.z+Math.cos(n)*i);this.throwUp(s,new R(-Math.cos(n)*e*.2+F(-.6,.6),F(1.2,2.2),Math.sin(n)*e*.2+F(-.6,.6)),F(.6,.95),F(.4,.6),1.4,.42,Math.random()<.5)}}wade(t,e){t.wet=!1;const n=Math.abs(t.speed);if(e<=0||n<.5||Math.hypot(t.x-this.eye.x,t.z-this.eye.z)>lo)return 0;const[i,s]=[Math.cos(t.heading),Math.sin(t.heading)],r=Math.sign(t.speed),o=(t.wake-=n*e)<0;o&&(t.wake=.75);let l=0;for(const c of[kh*r,-kh*r])for(const h of[Pr,-Pr]){const[u,d]=[t.x+i*c+s*h,t.z-s*c+i*h];if(this.land.wet(u,d)<.03)continue;l++;const f=c*r>0,[g,v]=[s*Math.sign(h),i*Math.sign(h)],m=e*(f?9+n*3.4:5+n*1.8);for(let p=Math.floor(m+Math.random());p>0;p--){const _=F(.5,2.2)*(.5+n*.13),M=f?t.speed*F(.25,.7):-t.speed*F(0,.35);this.throwUp(this.a.set(u+F(-.3,.3),Re+.1,d+F(-.3,.3)),new R(g*_+i*M,F(1.4,2.6)+n*F(.12,.34),v*_-s*M),F(.5,1)*(.75+n*.045),F(.6,1),1.3,.62,Math.random()<.3)}o&&(f?this.mark(u,d,.8,2.9,F(2.2,3.2),.42+Math.min(.3,n*.03),!0,g*(.7+n*.09),v*(.7+n*.09)):this.mark(u,d,.8,1.9,F(1.8,2.6),.6,!0),f&&Math.random()<.3&&this.mark(u,d,.6,4.6,2.6,.4,!1))}return t.wet=l>0,!l||(t.noise-=e)>0?0:(t.noise=F(.22,.42),dt(n/10,.1,.8)*.12*l)}frame(t,e,n){this.eye.copy(e);const{drops:i,marks:s,board:r,rings:o}=this;for(let c=i.length-1;c>=0;c--){const h=i[c];h.t+=t,h.v.y-=(h.drag>1?1.6:9.8)*t,h.v.multiplyScalar(Math.exp(-t*h.drag)),h.p.addScaledVector(h.v,t),h.far=h.p.distanceToSquared(e),!(h.t<h.life&&(h.p.y>Re-.3||h.v.y>0))&&(i[c]=i[i.length-1],i.pop())}i.sort((c,h)=>h.far-c.far),r.count=0,r.mesh.material.uniforms.den.value=n;for(const c of i){const h=c.t/c.life;r.put(c.p.x,c.p.y,c.p.z,c.size*(1+c.grow*h),c.picture,c.strength*Dt(h,0,.06)*(1-h)**.9,c.turn)}r.flush();let l=0;for(let c=s.length-1;c>=0;c--){const h=s[c];if((h.t+=t)>=h.life){s.splice(c,1);continue}const u=Math.exp(-t*.5);h.x+=h.vx*t,h.z+=h.vz*t,h.vx*=u,h.vz*=u;const d=h.t/h.life,f=h.from+(h.to-h.from)*(1-(1-d)**(h.foam?1.5:1.8));o.put(l++,h.x,h.z,f,h.strength*(1-d)**1.3*Dt(d,0,.05),h.foam,h.luck)}o.flush(l,n)}}class A_{constructor(t){b(this,"at");b(this,"look");b(this,"mesh");const e=new da,n=new Ke(2,2).rotateX(-Math.PI/2);e.index=n.index,e.setAttribute("position",n.attributes.position),this.at=new sn(new Float32Array(vl*3),3),this.look=new sn(new Float32Array(vl*3),3),e.setAttribute("at",this.at),e.setAttribute("look",this.look),e.instanceCount=0,this.mesh=new se(e,new Be({transparent:!0,depthWrite:!1,uniforms:{haze:{value:ii},day:{value:ge.pictures},den:{value:.002}},vertexShader:`attribute vec3 at;attribute vec3 look;varying vec2 q;varying vec3 l;varying float f,s;
          void main(){q=position.xz;l=look;s=at.z;vec4 m=viewMatrix*vec4(at.x+q.x*s,${(Re+.03).toFixed(3)},at.y+q.y*s,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 haze,day;uniform float den;varying vec2 q;varying vec3 l;varying float f,s;
          float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+1.),k.x),k.y);}
          void main(){float r=length(q);if(r>1.)discard;vec2 p=q*s+l.z*7.;float a,w=n(p*1.1);
            if(l.y>.5){float web=abs(n(p*2.3)-.5)*2.;float fine=n(p*6.);a=smoothstep(1.,.2,r+.45*(w-.5))*(.18+.5*smoothstep(.5,.1,web)*smoothstep(.3,.65,fine)+.5*smoothstep(.55,.85,w*.6+fine*.4));}
            else{float wide=min(.22,.34/s+.03);a=smoothstep(wide,0.,abs(r-.84+.05*(w-.5)))*(.45+.75*w)+.4*smoothstep(wide*.8,0.,abs(r-.56))*w;}
            a*=l.x;if(a<.01)discard;float z=1.-exp(-den*den*f*f);
            gl_FragColor=vec4(mix(vec3(.72,.77,.76)*day,haze,z),min(a,.95));
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.5,this.mesh.visible=!1,t.add(this.mesh)}put(t,e,n,i,s,r,o){this.at.setXYZ(t,e,n,i),this.look.setXYZ(t,s,r?1:0,o)}flush(t,e){this.mesh.geometry.instanceCount=t,this.mesh.visible=t>0,this.mesh.material.uniforms.den.value=e,this.at.needsUpdate=this.look.needsUpdate=!0}}function R_(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(s,r,o,l)=>{const c=e.createRadialGradient(s,r,0,s,r,o);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(246,250,252,${l*.6})`),c.addColorStop(1,"rgba(240,246,250,0)"),e.fillStyle=c,e.fillRect(s-o,r-o,o*2,o*2)};for(let s=0;s<8;s++){const[r,o]=[s%4*128+64,s<4?64:192],l=s>=4;for(let c=0;c<(l?46:26);c++){const[h,u]=[F(0,6.28),Math.random()**.8*128*.25];n(r+Math.cos(h)*u,o+Math.sin(h)*u,F(10,21),l?.1:.2)}for(let c=0;c<(l?26:90);c++){const[h,u]=[F(0,6.28),F(.1,.46)*128],d=F(1.2,4.2)*(1-u/128*1.3);for(let f=0;f<3;f++)n(r+Math.cos(h)*(u-f*d*.9),o+Math.sin(h)*(u-f*d*.9),d,.75)}}const i=new dn(t);return i.colorSpace=Me,i}const co={blast:[1.5,60],hit:[.9,60],muzzle:[.55,60],dust:[1.6,60],fire:[1.1,190]},Oh=16,C_=780,zh=560,P_=110,Ts=260,As=90,ho=110,Bh=90,D_=140,Hh=14,L_=[8,4],I_=17,U_=1.33,qi=new R(-1.1,0,.45),Vh=8,Rs=22;class F_{constructor(t,e){b(this,"boards");b(this,"live",[]);b(this,"bits",[]);b(this,"bitMesh");b(this,"spots");b(this,"spotCount",0);b(this,"beams");b(this,"heads");b(this,"shells");b(this,"streaks",[]);b(this,"fires",[]);b(this,"tended",new Map);b(this,"jets",[]);b(this,"flames");b(this,"halos");b(this,"hoses");b(this,"burning",0);b(this,"smokeLimit",5);b(this,"smokiness",0);b(this,"puffs",0);b(this,"ahead",new R);b(this,"lens",1);b(this,"drop",new R);b(this,"glow");b(this,"flash");b(this,"o",new ve);b(this,"c",new Lt);b(this,"a",new R);b(this,"b",new R);b(this,"later",[]);b(this,"water");b(this,"boxes",new Oe(1,1,1));b(this,"clods",new Ws(.62,0));b(this,"jolt",0);b(this,"eye",new R);this.scene=t,this.land=e,this.water=new T_(t,e);const n=o=>(o.count=0,o.frustumCulled=!1,t.add(o),o);this.bitMesh=n(new De(this.boxes,new we,Ts)),this.bitMesh.castShadow=!0;const i=Fh((o,l)=>{for(let c=0;c<90;c++){const h=F(0,6.28),u=Math.random()**.7*l*.31,d=F(5,20)*(1-u/60),[f,g]=[l/2+Math.cos(h)*u,l/2+Math.sin(h)*u],v=o.createRadialGradient(f,g,0,f,g,d);v.addColorStop(0,"rgba(24,18,12,.42)"),v.addColorStop(1,"rgba(24,18,12,0)"),o.fillStyle=v,o.fillRect(0,0,l,l)}});this.spots=n(new De(new Ul(.5,18).rotateX(-Math.PI/2),E_(new dn(i),.9),ho)),this.spots.renderOrder=1,this.spots.material.onBeforeCompile=o=>{ra(o.uniforms),o.vertexShader=`varying vec3 vAt;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(instanceMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`varying vec3 vAt;
${sa}
${o.fragmentShader.replace("#include <map_fragment>",`${ml}
#include <map_fragment>`)}`};const s=new je({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1,blending:Ji,fog:!1});this.beams=n(new De(new rs(1,.25,1,6,1,!0).rotateX(Math.PI/2),s,As)),this.heads=n(new De(new Xs(1,8,6),new je({color:"#ffffff",fog:!1}),As)),this.shells=n(new De(new Oe(.1,.1,2.4),new je({color:"#ffd98a",fog:!1}),As));const r=new je({color:"#dcebf5",transparent:!0,opacity:.42,depthWrite:!1});this.hoses=n(new De(new rs(1,1,1,6,1,!0).rotateX(Math.PI/2),r,Vh*Rs)),this.hoses.renderOrder=4,this.glow=[0,1].map(()=>new Wc("#ff8a30",0,26,1.6)),this.flash=new Wc("#ffc27a",0,70,1.5),t.add(...this.glow,this.flash)}async build(t){const e=async(r,o,l,c)=>{const h=await t.texture(`tex/${r}.webp`);return[r,new Ki(this.scene,h,o,l,c,!1,{hot:r!=="dust"&&!r.startsWith("puff"),round:r.startsWith("puff")})]},n=Object.keys(co).map(r=>e(r,8,2,co[r][1]));this.boards=Object.fromEntries(await Promise.all([...n,e("puffk",8,1,420),e("puffw",8,1,260)])),this.flames=new Ki(this.scene,await t.texture("tex/flame.webp"),...L_,D_,!1,{narrow:U_,hot:!0}),this.flames.mesh.renderOrder=3;const i=Fh((r,o)=>{const l=r.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);for(const[c,h]of[[0,.42],[.25,.2],[.6,.05],[1,0]])l.addColorStop(c,`rgba(255,92,24,${h})`);r.fillStyle=l,r.fillRect(0,0,o,o)});this.halos=new Ki(this.scene,new dn(i),1,1,Hh,!1,{light:!0}),this.halos.mesh.renderOrder=3;const s=this.boards.puffw.mesh.material.uniforms.map.value;this.boards.puffe=new Ki(this.scene,s,8,1,160,!1,{tone:new Lt(.86,.6,.37),round:!0})}veil(t){if(this.bitMesh.geometry=t?this.clods:this.boxes,!!this.halos)for(const e of[...Object.values(this.boards),this.flames])e.veil(t)}film(t,e,n,i=1,s=0){this.live.length>=C_||this.live.push({kind:t,p:e.clone(),size:n,t:0,life:co[t][0]*i,turn:s,film:!0,picture:0,grow:0,rise:0,strength:1,drift:null,far:0})}puff(t,e,n,i,s,r,o,l){if(this.puffs>=zh||this.smokiness>1&&Math.random()*this.smokiness>1||this.puffs>zh*.6&&Math.random()<.6&&e.distanceToSquared(this.eye)>P_**2)return;this.puffs++;const c=l??new R(qi.x*.6+F(-.3,.3),0,qi.z*.6+F(-.3,.3));this.live.push({kind:t,p:e.clone(),size:n,t:0,life:i,turn:F(-3,3),film:!1,picture:Math.floor(F(0,7.99)),grow:s,rise:r,strength:o,drift:c,far:0})}kindle(t,e,n,i,s){const r={p:t.clone(),size:.1,goal:e,plume:n,smoke:F(0,.4),life:i,far:t.distanceTo(this.eye),seed:F(0,99),tended:s};return this.fires.push(r),r}burn(t,e,n,i=e*3.5){this.fires.length<Bh&&this.kindle(t,e,i,n,!1)}tend(t,e,n,i){let s=this.tended.get(t);if(!s){if(this.fires.length>=Bh+30)return;s=this.kindle(e,n,i,1,!0),this.tended.set(t,s)}s.p.copy(e),s.goal=n,s.plume=i,s.life=.3}light(t,e){e<this.flash.intensity||(this.flash.position.copy(t).y+=2,this.flash.intensity=e)}shake(t,e){this.jolt=Math.min(1,this.jolt+e*6/(12+t.distanceTo(this.eye)))}scatter(t,e,n,i){for(let s=0;s<e;s++){this.bits.length>=Ts&&this.bits.shift();const r=F(0,6.28),o=F(.2,1);this.bits.push({p:t.clone(),v:new R(Math.cos(r)*o*n,F(.7,1.9)*n,Math.sin(r)*o*n),turn:F(0,6),spin:F(-9,9),size:i?new R(F(.08,.42),F(.03,.07),F(.07,.28)):new R(1,1,1).multiplyScalar(F(.08,.34)),t:F(4,9),kind:i?Math.random()<.4?"hot":"metal":"earth",smoke:0,rests:!1})}}spark(t){this.bits.length>=Ts||this.bits.push({p:t.clone(),v:new R(F(-1,1),F(2.5,5.5),F(-1,1)),turn:0,spin:3,size:new R(.035,.035,.035),t:F(.5,1.1),kind:"spark",smoke:1,rests:!1})}ember(t){if(this.bits.length>=Ts)return;const e=F(.018,.04);this.bits.push({p:t.clone(),v:new R(qi.x*F(.3,1)+F(-.5,.5),F(1.6,3.6),qi.z+F(-.5,.5)),turn:F(0,6),spin:F(-6,6),size:new R(e,e,e*.4),t:F(1.2,3),kind:"ember",smoke:1,rests:!1})}toss(t,e,n,i){if(this.bits.length>=Ts)return;const s=new R((e.x-t.x)/n,(e.y-t.y)/n+4.9*n,(e.z-t.z)/n),r=F(.1,.27);this.bits.push({p:t.clone(),v:s,turn:F(0,6),spin:F(-8,8),size:new R(r,r*.8,r*.9),t:n+F(0,.5),kind:i?"ore":"soil",smoke:0,rests:!1})}scorch(t,e,n){if(this.land.wet(t,e)>0)return;const{o:i}=this;this.lay(i,t,e,.1),i.rotateY(F(0,6)),i.scale.set(n,1,n),i.updateMatrix(),this.spots.setMatrixAt(this.spotCount++%ho,i.matrix),this.spots.count=Math.min(this.spotCount,ho),this.spots.instanceMatrix.needsUpdate=!0}lay(t,e,n,i){t.position.set(e,this.land.height(e,n)+i,n),t.quaternion.setFromUnitVectors(this.a.set(0,1,0),this.land.slope(e,n,this.b))}burst(t,e){if(this.land.wet(t.x,t.z)>.05)return this.light(t,e?420:200),this.water.hit(t,e?1.5:1);this.a.copy(t).y+=e?3.6:2.4,this.film("blast",this.a,e?15:10),this.a.copy(t).y+=.4,this.scatter(this.a,e?20:11,e?8:6.5,!1),this.scorch(t.x,t.z,e?9:F(4,6)),this.light(t,e?900:380),Math.random()<(e?.35:.2)&&this.burn(t,F(.6,e?1.3:1),F(6,14))}strike(t,e){this.film("hit",t,e),this.scatter(t,Math.round(e*1.3),6,!0),this.light(t,300)}destroy(t,e){const n=t.clone(),i=(l,c=0)=>new R(n.x+F(-c,c),n.y+l,n.z+F(-c,c)),s=n.distanceTo(this.eye)<160;this.film("hit",i(1.6),13),this.film("blast",i(4.4),23),this.scatter(i(1.6),s?52:20,11,!0),this.scatter(i(.4),s?16:8,8,!1);for(let l=0;l<(s?16:0);l++)this.spark(i(2,.8));this.scorch(n.x,n.z,14),this.land.wet(n.x,n.z)>.05&&this.water.hit(n,1.2);for(let l=0;l<(s?2:1);l++){const c=F(0,6.28),[h,u]=[n.x+Math.cos(c)*F(3,5.5),n.z+Math.sin(c)*F(3,5.5)];this.land.wet(h,u)<=.05&&this.burn(new R(h,this.land.height(h,u),u),F(.6,1.1),F(8,18))}this.light(n,1500),this.shake(n,3),e(n,2.4);for(let l=0;l<(s?12:6);l++){const c=l/(s?12:6)*6.28+F(-.2,.2);this.puff("puffw",i(.8),3.4,F(1.6,2.6),2.6,.5,.5,new R(Math.cos(c)*8,0,Math.sin(c)*8))}const r=(l,c)=>this.later.push({in:l,run:c});let o=F(.45,.7);for(let l=0;l<(s?3:1);l++,o+=F(.4,.9))r(o,()=>{this.film("blast",i(3.2,1.3),F(9,14)),this.scatter(i(1.8),14,9,!0);for(let c=0;c<7;c++)this.spark(i(2,.6));this.light(n,520),this.shake(n,1.5),e(n,1.1)});for(let l=0;s&&l<26;l++)r(.25+l*.1,()=>{const c=1-l/34;this.film("fire",i(2.2+c*1.2,.2),4.6*c,.55),this.film("fire",i(3.6+c*2.6,.3),3.6*c,.5),l%3===0&&this.spark(i(3))});for(let l=0;l<(s?14:6);l++)r(.5+l*.35,()=>this.puff("puffk",i(3.2,.7),F(3,5.5),F(5,8),2.4,F(2.9,3.9),.65))}frame(t,e,n,i,s){this.eye.setFromMatrixPosition(n.matrixWorld),this.jolt*=Math.exp(-t*3.2),this.flash.intensity*=Math.exp(-t*11),this.goOn(t*e),this.cam(n),this.burning+=t*e,this.moveFires(t*e,i,s),this.drawJets(t*e),this.moveBits(t*e),this.drawStreaks(t*e,n),this.drawSmoke(t*e,s),this.water.frame(t*e,this.eye,s)}goOn(t){if(!this.later.length)return;const e=this.later.filter(n=>(n.in-=t)<=0);if(e.length){this.later=this.later.filter(n=>n.in>0);for(const n of e)n.run()}}cam(t){t.getWorldDirection(this.ahead),this.lens=1/((2*Math.tan(t.fov*Math.PI/360))**2*t.aspect)}drawSmoke(t,e){const{live:n,boards:i}=this;let s=0,r=0;for(const o of Object.values(i))o.count=0,o.mesh.material.uniforms.den.value=e;for(let o=n.length-1;o>=0;o--){const l=n[o];if(l.t+=t,l.t<l.life){l.far=l.p.distanceToSquared(this.eye);continue}n[o]=n[n.length-1],n.pop()}n.sort((o,l)=>l.far-o.far);for(const o of n){const l=o.t/o.life;if(o.film){i[o.kind].put(o.p.x,o.p.y,o.p.z,o.size,Math.min(Oh-1,Math.floor(l**.75*Oh)),1-Dt(l,.75,1),o.turn);continue}o.drift&&o.p.addScaledVector(o.drift,t),o.p.y+=o.rise*t,r++;const c=o.size*(1+o.grow*l);if(this.a.subVectors(o.p,this.eye).dot(this.ahead)<-c)continue;const h=c*c*this.lens/Math.max(1,o.far);s+=Math.min(1,h),i[o.kind].put(o.p.x,o.p.y,o.p.z,c,o.picture,o.strength*Dt(l,0,.05)*(1-l)**1.2,o.turn+l*.6)}this.puffs=r,this.smokiness=s/this.smokeLimit;for(const o of Object.values(i))o.flush()}moveFires(t,e,n){const{fires:i,flames:s,halos:r,a:o}=this,l=1-Math.exp(-t*1.6);for(let c=i.length-1;c>=0;c--){const h=i[c];h.life-=t,h.far=h.p.distanceTo(this.eye);const u=h.life>0;if(h.size+=((u?h.goal*(h.tended?1:dt(h.life/5,.3,1)):0)-h.size)*l,!(u||h.size>.1)&&(i.splice(c,1),h.tended))for(const[d,f]of this.tended)f===h&&this.tended.delete(d)}i.sort((c,h)=>c.far-h.far),s.count=r.count=0;for(const c of[s,r])c.mesh.material.uniforms.den.value=n;for(let c=i.length-1;c>=0;c--){const h=i[c],u=h.size,d=h.seed%2<1?1:-1;if(h.plume>1.5&&h.life>0&&(h.smoke-=t)<0){const f=.5+.5*Math.sin(this.burning*(.5+h.seed%1*.5)+h.seed*5)*Math.sin(this.burning*.31+h.seed),g=h.plume*.19*F(.7,1.3);h.smoke=(c<14?.24:.46)*F(.65,1.35)*(1.2-.45*f),o.set(h.p.x+F(-.25,.25)*g,h.p.y+u*.8+g*.3,h.p.z+F(-.25,.25)*g);const v=.35+.8*f;this.puff("puffk",o,g,F(4.5,7.5)*(h.plume>12?1.3:1),F(2.4,3.8),(h.plume>12?3:2.1)*F(.88,1.14),F(.42,.62),new R(qi.x*v+F(-.16,.16),0,qi.z*v+F(-.16,.16)))}if(!(u<.12)){for(let f=c<12?1:0;f>=0;f--){const g=h.seed+f*2.3,v=u*(1.15-.4*f)*(1+.1*Math.sin(this.burning*5+g*3)),m=(this.burning*I_*(1+.13*f)+g*17)%32;s.put(h.p.x+Math.cos(g)*u*.4*f,h.p.y-v*.1,h.p.z+Math.sin(g)*u*.4*f,v,m,1,f?-d:d)}c<Hh&&r.put(h.p.x,h.p.y+u*.35,h.p.z,u*3,0,.7+.2*Math.sin(this.burning*13+h.seed),0),c<8&&Math.random()<t*(2+u*2)&&this.ember(o.set(h.p.x+F(-.4,.4)*u,h.p.y+u*F(.3,1),h.p.z+F(-.4,.4)*u))}}s.flush(),r.flush();for(const[c,h]of this.glow.entries()){const u=i[c];h.intensity=u?u.size*22*(.75+.25*Math.sin(e*17+c*2)*Math.sin(e*11.3)):0,u&&h.position.set(u.p.x,u.p.y+u.size*.6+.4,u.p.z)}}torn(t){return this.drop.set(F(-t,t),F(-t,t),F(-t,t))}drawJets(t){const{o:e,a:n,b:i,hoses:s}=this;let r=0;for(const o of this.jets.slice(0,Vh)){const l=Math.min(3.5,o.from.distanceTo(o.to)*.16),c=(h,u)=>(u.lerpVectors(o.from,o.to,h),u.y+=Math.sin(h*Math.PI)*l,u);for(let h=0;h<Rs;h++){c(h/Rs,n),c((h+1.5)/Rs,i);const u=(h/Rs)**1.5;n.add(this.torn(u*.35)),i.add(this.torn(u*.35));const d=(.05+.2*u)*(1+(.2+.5*u)*Math.sin(this.burning*26-h*1.9));e.position.addVectors(n,i).multiplyScalar(.5),e.lookAt(i),e.scale.set(d,d,n.distanceTo(i)),e.updateMatrix(),s.setMatrixAt(r++,e.matrix)}Math.random()<t*12&&this.puff("puffw",c(F(.55,.95),n),.7,.7,1.6,-2.4,.5),Math.random()<t*7&&this.puff("puffw",n.copy(o.to).add(i.set(F(-.8,.8),F(-.3,.5),F(-.8,.8))),1.5,2.4,2,1.4,.55)}this.show(s,r)}moveBits(t){const{bits:e,bitMesh:n,o:i,c:s}=this;let r=0;for(let o=e.length-1;o>=0;o--){const l=e[o];if((l.t-=t)<=0){e.splice(o,1);continue}if(!l.rests){l.v.y-=(l.kind==="ember"?.7:9.8)*t,l.p.addScaledVector(l.v,t),l.turn+=l.spin*t;const c=this.land.height(l.p.x,l.p.z)+.06;if(l.v.y<0&&l.p.y<Re&&l.kind!=="spark"&&l.kind!=="ember"&&this.land.wet(l.p.x,l.p.z)>0){this.water.drop(l.p,.25),e.splice(o,1);continue}l.p.y<c&&l.v.y<0&&(l.p.y=c,l.v.set(l.v.x*.5,l.v.y*-.3,l.v.z*.5),l.spin*=.5,l.rests=Math.abs(l.v.y)<.8),l.kind==="hot"&&(l.smoke-=t)<0&&(l.smoke=.06,this.puff("puffk",l.p,.4,1,2.4,.5,.3))}i.position.copy(l.p),i.rotation.set(l.turn,l.turn*.7,l.turn*.4),i.scale.copy(l.size).multiplyScalar(Math.min(1,l.t)),i.updateMatrix(),n.setMatrixAt(r,i.matrix),l.kind==="spark"?s.setRGB(6,2.6,.6):l.kind==="ember"?s.setRGB(3.4*Math.min(1,l.t),.95*Math.min(1,l.t),.16):l.kind==="earth"?s.setRGB(.36,.25,.14):l.kind==="ore"?s.setRGB(.8,.45,.06):l.kind==="soil"?s.setRGB(.2,.115,.06):s.setRGB(.12,.11,.09),n.setColorAt(r++,s)}this.show(n,r)}show(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}pointOn(t,e,n){return n.lerpVectors(t.from,t.to,e),n.y+=Math.sin(e*Math.PI)*t.arc,n}drawStreaks(t,e){const{o:n,a:i,b:s,c:r}=this,o=u=>dt(u*.0021*e.fov/60,.012,.3);let l=0,c=0,h=0;for(let u=this.streaks.length-1;u>=0;u--){const d=this.streaks[u];if(d.way>=1&&(d.after+=t)>(d.kind==="bullet"?.16:0)){this.streaks.splice(u,1);continue}const f=Math.max(1,d.from.distanceTo(d.to)),g=Math.min(1,d.way);if(this.pointOn(d,g,s),d.kind==="shell"){if(h>=As)continue;this.pointOn(d,Math.min(1.02,g+.02),i),n.position.copy(s),n.lookAt(i),n.scale.setScalar(1),n.updateMatrix(),this.shells.setMatrixAt(h++,n.matrix);continue}if(l>=As)continue;const v=1-d.after/.16;this.pointOn(d,Math.max(0,g-Math.min(.6,20/f)*(.5+.5*v)),i);const m=o(s.distanceTo(this.eye))*(.45+.55*v);n.position.addVectors(i,s).multiplyScalar(.5),n.lookAt(s),n.scale.set(m,m,Math.max(.05,i.distanceTo(s))),n.updateMatrix(),this.beams.setMatrixAt(l,n.matrix),this.beams.setColorAt(l++,r.set(d.own?"#ff7a1f":"#7dff5a").multiplyScalar(1.5*v)),!(g>=1)&&(n.position.copy(s),n.scale.setScalar(m*1.7),n.updateMatrix(),this.heads.setMatrixAt(c,n.matrix),this.heads.setColorAt(c++,r.set(d.own?"#fff0b0":"#d8ffc8")))}this.show(this.beams,l),this.show(this.heads,c),this.show(this.shells,h)}}const N_=new kl(-1,1,1,-1,0,1);class k_ extends ae{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const O_=new k_;class z_{constructor(t){this._mesh=new se(O_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const B_=45e5,Dr=5,uo=1.3,H_="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Cs=(a,t)=>new Be({vertexShader:H_,fragmentShader:a,depthTest:!1,depthWrite:!1,blending:Fn,uniforms:Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:n}]))}),V_=`varying vec2 u;uniform sampler2D depth;uniform mat4 back;uniform vec2 dot1;uniform float lens,wide;
  vec3 at(vec2 q){vec4 p=back*vec4(vec3(q,texture2D(depth,q).x)*2.-1.,1.);return p.xyz/p.w;}
  void main(){vec2 s=(floor(u/dot1)+.5)*dot1;vec3 p=at(s);float z=-p.z;if(z>120.){gl_FragColor=vec4(1.,z,0.,1.);return;}
    vec2 x=vec2(dot1.x,0.),y=vec2(0.,dot1.y);
    vec3 r=at(s+x)-p,l=p-at(s-x),t=at(s+y)-p,b=p-at(s-y);
    vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
    vec2 cell=floor(mod(gl_FragCoord.xy,4.));float turn=mod(cell.x*4.+cell.y*7.+cell.x*cell.y*2.,16.)/16.*6.2832;
    float r0=min(.09,lens*${uo.toFixed(1)}/z),sum=0.;
    for(int i=0;i<TAPS;i++){float k=(float(i)+.5)/float(TAPS),a=float(i)*2.39996+turn;
      vec3 v=at(s+vec2(cos(a)/wide,sin(a))*r0*k)-p;float far=dot(v,v),near=max(0.,1.-far/${(uo*uo).toFixed(2)});
      sum+=near*near*max(0.,dot(v,n)-.012-z*.0012)/(far+.03);}
    float open=max(0.,1.-sum*${1.5.toFixed(2)}/float(TAPS));
    gl_FragColor=vec4(mix(open,1.,smoothstep(60.,120.,z)),z,0.,1.);}`,G_=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(vec2 o){vec3 c=min(texture2D(map,u+o*dot1).rgb,vec3(12.));return max(c-1.,0.);}
  void main(){gl_FragColor=vec4((g(vec2(-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.)))*.25,1.);}`,W_=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){gl_FragColor=vec4(g(0.,0.)*.25+(g(-1.5,-1.5)+g(1.5,-1.5)+g(-1.5,1.5)+g(1.5,1.5))*.1875,1.);}`,X_=`varying vec2 u;uniform sampler2D map,own;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){vec3 c=g(0.,0.)*4.+(g(-1.,0.)+g(1.,0.)+g(0.,-1.)+g(0.,1.))*2.+g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.);
    gl_FragColor=vec4(texture2D(own,u).rgb+c/16.*.85,1.);}`,q_=`varying vec2 u;uniform sampler2D map,depth,corners,glow;uniform mat4 back,turned;uniform vec2 dot1;uniform vec3 sun,haze;uniform float clouds,dense;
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
    gl_FragColor=vec4(s+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;class Gh{constructor(t,e,n){b(this,"picture");b(this,"corners");b(this,"glows");b(this,"quad",new z_);b(this,"paints",{corners:Cs(V_,{depth:null,back:new Pt,dot1:new Rt,lens:1,wide:1}),bright:Cs(G_,{map:null,dot1:new Rt}),smaller:Cs(W_,{map:null,dot1:new Rt}),larger:Cs(X_,{map:null,own:null,dot1:new Rt}),together:Cs(q_,{map:null,depth:null,corners:null,glow:null,back:new Pt,turned:new Pt,dot1:new Rt,sun:new R,haze:ii,clouds:0,dense:.002})});b(this,"wideOnes",null);this.renderer=t;const i={type:os,format:un,minFilter:Ye,magFilter:Ye,depthBuffer:!1},s=new Il(e,n,ei);this.picture=new En(e,n,{...i,depthBuffer:!0,depthTexture:s,samples:e*n>B_?2:4});const r=(o,l)=>Math.max(1,Math.round(o/2**l));this.corners=new En(r(e,1),r(n,1),{...i,minFilter:qe,magFilter:qe}),this.glows=Array.from({length:Dr},(o,l)=>new En(r(e,l+1),r(n,l+1),i)),this.paints.corners.defines={TAPS:14}}static works(t){var n;if(t.capabilities.isWebGL2===!1||!t.extensions.get("EXT_color_buffer_float")&&!t.extensions.get("EXT_color_buffer_half_float"))return!1;const e=t.getContext();return((n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES))==null?void 0:n[0])>=2}fits(t,e){return this.picture.width===t&&this.picture.height===e}render(t,e,n){const{renderer:i,picture:s,corners:r,glows:o,paints:l}=this,{info:c}=i;c.autoReset=!1,c.reset(),i.setRenderTarget(s),i.render(t,e);const h=(f,g)=>g.uniforms.dot1.value.set(1/f.width,1/f.height),u=l.corners.uniforms;u.depth.value=s.depthTexture,u.back.value.copy(e.projectionMatrixInverse),u.lens.value=e.projectionMatrix.elements[5]/2,u.wide.value=s.width/s.height,h(s,l.corners),this.lay(l.corners,r),l.bright.uniforms.map.value=s.texture,h(s,l.bright),this.lay(l.bright,o[0]);for(let f=1;f<Dr;f++)l.smaller.uniforms.map.value=o[f-1].texture,h(o[f-1],l.smaller),this.lay(l.smaller,o[f]);const d=l.together.uniforms;d.glow.value=this.widen(),d.map.value=s.texture,d.depth.value=s.depthTexture,d.corners.value=r.texture,d.back.value.copy(e.projectionMatrixInverse),d.turned.value.copy(e.matrixWorld),d.sun.value.copy(hs),d.clouds.value=ge.clouds.value,d.dense.value=n,h(r,l.together),this.lay(l.together,null),c.autoReset=!0}widen(){const{glows:t,paints:e,wide:n}=this;let i=t[Dr-1];for(let s=Dr-2;s>=0;s--){const r=n[s];e.larger.uniforms.map.value=i.texture,e.larger.uniforms.own.value=t[s].texture,e.larger.uniforms.dot1.value.set(1/i.width,1/i.height),this.lay(e.larger,r),i=r}return i.texture}get wide(){return this.wideOnes??(this.wideOnes=this.glows.slice(0,-1).map(t=>t.clone()))}lay(t,e){this.renderer.setRenderTarget(e),this.quad.material=t,this.quad.render(this.renderer)}dispose(){var t;(t=this.picture.depthTexture)==null||t.dispose();for(const e of[this.picture,this.corners,...this.glows,...this.wideOnes??[]])e.dispose();for(const e of Object.values(this.paints))e.dispose();this.quad.dispose()}}const di=4,$_=7;class Y_{constructor(t,e){b(this,"patches",new Map);b(this,"tuft",j_());b(this,"pebble",K_());b(this,"blades");b(this,"rocks");b(this,"fade",{value:40});b(this,"version",-1);this.scene=t,this.land=e,this.blades=this.grassPaint(),this.rocks=this.stonePaint()}frame(t,e,n=2){const{patches:i,land:s}=this;if(e===0){i.size&&this.clear();return}const r=s.version();r!==this.version&&(this.version=r,this.clear()),this.fade.value=e;const o=di*s.step,{x:l,z:c}=t.position,h=[],u=Math.ceil(e/o),[d,f]=[Math.floor(l/o),Math.floor(c/o)],g=new Set;for(let v=f-u;v<=f+u;v++)for(let m=d-u;m<=d+u;m++){if(m<0||v<0||m*o>=s.width||v*o>=s.depth)continue;const p=Math.hypot(Math.max(m*o-l,0,l-(m+1)*o),Math.max(v*o-c,0,c-(v+1)*o));if(p>e)continue;const _=`${m},${v}`;g.add(_);const M=i.get(_);if(!M)h.push({key:_,i:m,j:v,far:p});else if(M.grass){const x=M.grass.userData.all;M.grass.geometry.instanceCount=Math.ceil(x*dt((16/Math.max(1,p))**1.4,.12,1))}}for(const[v,m]of i)g.has(v)||this.drop(v,m);h.sort((v,m)=>v.far-m.far);for(const{key:v,i:m,j:p}of h.slice(0,n))i.set(v,this.grow(m,p))}grow(t,e){const{land:n}=this,{step:i}=n,s=di+1,r=Array.from({length:s*s},(m,p)=>n.corner(t*di+p%s,e*di+Math.floor(p/s))),o=di*i,[l,c]=[t*o,e*o],h=[],u=[],d=(m,p)=>cn(t*131+m,e*173+p,500+p)/4294967296,f=(m,p,_,M,x)=>{const[T,A]=[d(m,p)*di,d(m,p+1)*di],[C,P]=[Math.floor(T),Math.floor(A)],[S,y]=[T-C,A-P],L=(gt,Wt)=>r[(P+Wt)*s+C+gt],[k,B,W,q]=[L(0,0),L(1,0),L(0,1),L(1,1)],G=gt=>Se(Se(k[gt],B[gt],S),Se(W[gt],q[gt],S),y),tt=G(_);if(tt<.04||d(m,p+2)>tt)return;const[X,ot]=[l+T*i,c+A*i];if(n.taken(X,ot))return;const ft=S+y<1?k.y+(B.y-k.y)*S+(W.y-k.y)*y:q.y+(W.y-q.y)*(1-S)+(B.y-q.y)*(1-y);M.push(X,ft,ot,x(d(m,p+3)),d(m,p+4)*6.283,dt(G("dry")+(d(m,p+5)-.5)*.5,0,1),.75+d(m,p+6)*.5,0)},g=o*o;for(let m=0;m<g*n.tufts;m++)f(m,0,"grass",h,p=>n.high*(.55+.75*p));for(let m=0;m<g*n.stonesEach;m++)f(m,10,"stones",u,p=>.03+.15*p**5);const v=new R(l+o/2,r[(s*s-1)/2].y,c+o/2);return{grass:this.mesh(this.tuft,this.blades,h,v,o),stones:this.mesh(this.pebble,this.rocks,u,v,o),middle:v}}mesh(t,e,n,i,s){if(n.length===0)return null;const r=n.length/8,o=new Float32Array(r*4),l=new Float32Array(r*4);for(let u=0;u<r;u++)o.set(n.slice(u*8,u*8+4),u*4),l.set(n.slice(u*8+4,u*8+8),u*4);const c=new da;for(const[u,d]of Object.entries(t.attributes))c.setAttribute(u,d);c.setIndex(t.index),c.setAttribute("at",new sn(o,4)),c.setAttribute("look",new sn(l,4)),c.instanceCount=r,c.boundingSphere=new kn(i,s*.72+4);const h=new se(c,e);return h.receiveShadow=!0,h.userData.all=r,this.scene.add(h),h}place(t,e,n,i,s){return t.onBeforeCompile=r=>{ra(r.uniforms),r.uniforms.breeze=ia,r.uniforms.fade=this.fade,r.vertexShader=`attribute vec4 at,look;uniform float breeze,fade;varying vec3 vTone;${sa}${e}
${r.vertexShader.replace("#include <beginnormal_vertex>",`float ca=cos(look.x),sa=sin(look.x);mat2 turned=mat2(ca,sa,-sa,ca);
          float far=distance(cameraPosition,at.xyz),big=at.w*(1.-smoothstep(.72,1.,far/fade));if(trenchAt(at.xz)<.25)big=0.;
          #include <beginnormal_vertex>`).replace("#include <begin_vertex>",`vec3 transformed=position;${n}`)}`,r.fragmentShader=`varying vec3 vTone;
${r.fragmentShader.replace("#include <color_fragment>",`diffuseColor.rgb=vTone;${i}`)}`},t.customProgramCacheKey=()=>`ra-${s}-${this.land.green}${this.land.stone}`,t}grassPaint(){const t=i=>`vec3(${i.map(s=>s.toFixed(4)).join(",")})`,e=new we({side:ke});this.place(e,"varying float vHigh;",`objectNormal=vec3(0.,1.,0.);transformedNormal=normalMatrix*objectNormal;
       #ifndef FLAT_SHADED
       vNormal=normalize(transformedNormal);
       #endif
       vHigh=position.y;transformed.xz=turned*transformed.xz*(1.+far*.045);transformed*=big;
       float gust=sin(breeze*1.7+at.x*.35+at.z*.22)+.5*sin(breeze*4.3+at.x*1.9);
       transformed.xz+=vec2(-.10,.04)*(gust+.8)*position.y*position.y*big;transformed+=at.xyz;
       vTone=mix(${t(this.land.green)},${t(this.land.straw)},look.y)*look.z;`,"diffuseColor.rgb*=mix(.6,1.3,vHigh);","grass");const n=e.onBeforeCompile;return e.onBeforeCompile=(i,s)=>{n.call(e,i,s),i.fragmentShader=`varying float vHigh;
${i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)}`},e}stonePaint(){const t=`vec3(${this.land.stone.map(e=>e.toFixed(4)).join(",")})`;return this.place(new we({flatShading:!0}),"",`transformed*=vec3(1.,.62+.3*look.y,.8+.35*look.y);transformed.xz=turned*transformed.xz;transformed=transformed*big+at.xyz;vTone=${t}*look.z;`,"","stones")}drop(t,e){for(const n of[e.grass,e.stones])if(n){this.scene.remove(n);for(const i of["position","normal","uv"])n.geometry.deleteAttribute(i);n.geometry.setIndex(null),n.geometry.dispose()}this.patches.delete(t)}clear(){for(const[t,e]of this.patches)this.drop(t,e)}}function j_(){const a=[],t=[];for(let n=0;n<$_;n++){const i=n*2.4+.3,[s,r]=[Math.cos(i),Math.sin(i)],o=.18+.12*(n%3),l=.7+.3*(n*.618%1),c=.1+.16*(n%3),h=a.length/3;for(const[d,f]of[[0,.036],[.5,.028]]){const g=c+o*d*d*2;for(const v of[-1,1])a.push(s*g-r*f*v,d*l,r*g+s*f*v)}const u=c+o*2;a.push(s*u,l*.95,r*u),t.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}const e=new ae;return e.setAttribute("position",new Xt(a,3)),e.setAttribute("normal",new Xt(a.map((n,i)=>i%3===1?1:0),3)),e.setIndex(t),e}function K_(){const a=new Ws(1,1),t=a.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e),t.getY(e),t.getZ(e)],r=.78+.34*(cn(Math.round(n*50),Math.round(i*50),Math.round(s*50)+900)/4294967296);t.setXYZ(e,n*r,i*r+.2,s*r)}return a.deleteAttribute("uv"),a}const Wh={sand:[176,150,108],grass:[128,128,78],rock:[104,76,54],ore:[214,158,46],water:[40,78,96],bridge:[120,110,96],snow:[206,217,228],forest:[58,82,40]},Z_=.12;class J_{constructor(t){b(this,"ctx");b(this,"ground",document.createElement("canvas"));b(this,"wait",0);this.canvas=t,this.ctx=t.getContext("2d")}frameOf(t){const{width:e,height:n}=t.state.map,i=this.canvas.width/Math.max(e,n);return{k:i,left:(this.canvas.width-e*i)/2,top:(this.canvas.height-n*i)/2}}placeAt(t,e){const n=this.canvas.getBoundingClientRect(),{map:i}=e.state,{k:s,left:r,top:o}=this.frameOf(e),l=((t.clientX-n.left)/n.width*this.canvas.width-r)/s,c=((t.clientY-n.top)/n.height*this.canvas.height-o)/s;return l>0&&c>0&&l<i.width&&c<i.height?{x:l*i.tileSize,y:c*i.tileSize}:null}frame(t,e,n,i){if(Hd(t).update(t),(this.wait-=i)>0)return;this.wait=Z_;const{ctx:s,ground:r,canvas:o}=this,{map:l,players:c}=t.state;(r.width!==l.width||r.height!==l.height)&&(r.width=l.width,r.height=l.height);const h=r.getContext("2d"),u=h.createImageData(l.width,l.height),d=t.isFullVisionActive();for(let C=0;C<l.tiles.length;C++){const P=Wh[l.tiles[C]]??Wh.sand,S=d?1:[.08,.6,1][Vd(l,C)];for(let y=0;y<3;y++)u.data[C*4+y]=P[y]*S;u.data[C*4+3]=255}h.putImageData(u,0,0);const{k:f,left:g,top:v}=this.frameOf(t);s.clearRect(0,0,o.width,o.height),s.imageSmoothingEnabled=!1,s.drawImage(r,g,v,l.width*f,l.height*f);const m=f/l.tileSize,p=C=>{var P;return((P=c[C])==null?void 0:P.color)??"#cccccc"};for(const C of[...t.state.buildings.filter(P=>t.isBuildingInSight(P)),...t.getRememberedBuildings()])s.fillStyle=p(C.team),s.fillRect(g+C.tileX*f,v+C.tileY*f,C.tileW*f,C.tileH*f);for(const C of e.seen.values()){const P=C.man?5:8;s.fillStyle=C.unit.selected?"#ffffff":p(C.unit.team),s.fillRect(g+C.unit.x*m-P/2,v+C.unit.y*m-P/2,P,P)}s.save(),s.translate(g,v),Gd(s,t,f,f,13),s.restore();const[_,M]=[g+n.position.x*te*m,v+n.position.z*te*m],x=n.getWorldDirection(new R),T=Math.atan2(x.z,x.x),A=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);s.fillStyle="rgba(255,255,255,.22)",s.beginPath(),s.moveTo(_,M),s.arc(_,M,90,T-A,T+A),s.closePath(),s.fill(),s.fillStyle="#ffffff",s.strokeStyle="#10151d",s.lineWidth=3,s.beginPath(),s.arc(_,M,7,0,7),s.stroke(),s.fill()}}const xl=9;function Q_(a){let t=a;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fo(a,t,e,n){const i=new Float32Array(a),s=Array.from({length:7},()=>({n:Math.round(t+(e-t)*n()),at:n()*6.283})),r=128,o=l=>{let c=0;for(const h of s)c+=Math.sin(6.283185307*h.n*l/a+h.at);return Math.min(1,Math.max(0,.5+c/6))};for(let l=0;l<a;l+=r){const c=Math.min(a,l+r),[h,u]=[o(l),o(c)];for(let d=l;d<c;d++)i[d]=h+(u-h)*(d-l)/(c-l)}return i}function po(a,t,e,n,i){const s=a.length,r=new Float32Array(s),[o,l]=[1-Math.exp(-6.2832*n/t),1-Math.exp(-6.2832*e/t)];let c=0,h=0,u=0;for(let d=-Math.min(s,t>>1);d<s;d++)c+=(a[(d+s)%s]-c)*o,h+=(c-h)*(i?o:1),u+=(h-u)*l,d>=0&&(r[d]=h-u);return r}function tM(a){let t=0;for(const e of a)t+=e*e;return Math.sqrt(t/a.length)||1}function eM(a,t=7){const e=Q_(t),n=Math.round(a*xl),i=fo(n,1,9,e),s=fo(n,28,95,e),r=[0,1].map(()=>{const l=new Float32Array(n);for(let d=0;d<n;d++)l[d]=e()*2-1;const c=fo(n,3,16,e),h=[[po(l,a,28,130,!0),.085,d=>.5+.9*i[d]],[po(l,a,170,620,!0),.05,d=>(.25+1.1*c[d])*(.55+.75*s[d])],[po(l,a,2400,6500,!1),.0075,d=>.3+1.2*c[d]*s[d]]],u=new Float32Array(n);for(const[d,f,g]of h){const v=f/tM(d);for(let m=0;m<n;m++)u[m]+=d[m]*v*g(m)}return u}),o=(l,c,h,u,d)=>{const f=Math.floor(h*a*7),[g,v]=[u*Math.cos(d*Math.PI/2),u*Math.sin(d*Math.PI/2)],m=1-.25*e();let p=0,_=0;const M=1-Math.exp(-6.2832*c*1.6/a);for(let x=0;x<f;x++){const T=x/a,A=Math.exp(-T/h)*Math.min(1,x/(a*25e-5));_+=6.2832*c*(m+(1-m)*Math.exp(-T/h))/a,p+=(e()*2-1-p)*M;const C=(.45*Math.sin(_)+.9*p)*A,P=(l+x)%n;r[0][P]+=C*g,r[1][P]+=C*v}};for(let l=0;l<xl;l+=-Math.log(1-e())*.1){const c=e(),h=1+Math.floor(e()**3*9);let u=l;for(let d=0;d<h;d++,u+=.008+e()**2*.07){const f=.05+.75*e()**3.5;o(Math.floor(u*a)%n,700*6**e(),.0012+.005*e()**2,f,.15+.7*c)}}for(let l=0;l<9;l++)o(Math.floor(e()*n),170+330*e(),.012+.016*e(),.3+.35*e(),.25+.5*e());return r}const nM={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},Lr={x:165,y:359,height:32,length:35};function iM(a,t,e){const n=a.image,i=document.createElement("canvas");i.width=n.width,i.height=n.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const r=bu[e],o=s.getImageData(0,0,i.width,i.height);wu(o.data,i.width,i.height,r,{crossWithin:0}),s.putImageData(o,0,0),s.fillStyle=Wd(r.cross),s.globalCompositeOperation="multiply";for(const h of nM[t]??[])s.fillRect(...h);s.globalCompositeOperation="source-over";const l=t==="ambulance_mil"?Xd.getFlagBitmap(e):null;l&&(s.translate(Lr.x,Lr.y),s.rotate(Math.PI/2),s.drawImage(l,0,0,Lr.length,Lr.height));const c=new dn(i);return c.colorSpace=Me,c.anisotropy=a.anisotropy,a.dispose(),c}function sM(a,t){const e=new Uint8ClampedArray(a);for(let n=3;n<e.length;n+=4)e[n]=255;wu(e,e.length/4,1,bu[t],{crossWithin:0});for(let n=3;n<e.length;n+=4)e[n]=a[n];return new Uint8Array(e.buffer)}const cd="./view3d/";async function hd(a){const t=Eu.take(a);return t?new Response(t):fetch(cd+a)}const rM=1024;function aM(a){const t=a.image;if(t.width<rM)return a;const e=document.createElement("canvas");e.width=t.width/2,e.height=t.height/2;const n=e.getContext("2d");return n.imageSmoothingQuality="high",n.drawImage(t,0,0,e.width,e.height),a.image=e,a.onUpdate=()=>{e.width=e.height=0,a.onUpdate=null},a}async function oM(a){const t=await a.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const lM=`
attribute vec4 tint;
varying vec4 vTint;
#ifdef ROLLS
attribute vec4 gear;
attribute vec3 hop;
attribute vec4 run;
vec2 spin(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x+s*v.y,c*v.y-s*v.x);}
#endif
#ifdef PAINTED
attribute vec4 paint;
varying vec4 vPaint;
#endif
`;function Bl(a,t,e){const n=(e?`#define ROLLS
`:"")+(t==="men"?`#define PAINTED
`:"");return a.onBeforeCompile=i=>{i.uniforms.oneShade=na,i.uniforms.fine=as,i.uniforms.skyTone={value:ge.middle},t!=="men"&&(i.fragmentShader=Vx(i.fragmentShader,zt.lights_lambert_pars_fragment,`(1.-.85*vTint.a)*${t==="gear"?".6":"1."}`,t==="skin")),i.vertexShader=n+lM+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
           vTint=tint;
           #ifdef PAINTED
           vPaint=paint;
           #endif
           #ifdef ROLLS
           float far=gear.w>0.?run.y:run.x;bool whl=gear.x>.5&&gear.x<2.5;
           if(whl){objectNormal.xy=spin(objectNormal.xy,far/gear.z);if(gear.x>1.5)objectNormal.xz=spin(objectNormal.xz,run.z);}
           #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
           #ifdef ROLLS
           if(whl){vec3 c=gear.yzw;vec3 v=position-c;v.xy=spin(v.xy,far/c.y);if(gear.x>1.5)v.xz=spin(v.xz,run.z);transformed=c+v;}
           else if(gear.x>2.5)transformed+=hop*fract(far/run.w);
           #endif`);const s=t==="skin"?`float team=clamp((1.-diffuseColor.a)*2.,0.,1.);
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vTint.rgb*1.7,team);diffuseColor.a=1.;`:t==="men"?`float team=vPaint.a;vec3 cloth=pow(vPaint.rgb,vec3(2.2));
             diffuseColor.rgb=mix(cloth,cloth*vTint.rgb*1.7,team);`:"";i.fragmentShader=n+`varying vec4 vTint;
       #ifdef PAINTED
       varying vec4 vPaint;
       #endif
      `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         ${s}
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`)},a.customProgramCacheKey=()=>`ra-${t}-${e}`,a}const ud=Bl(new we({vertexColors:!0}),"gear",!0),dd=Bl(new we,"men",!1);function cM(a,t,e){const n=new DataView(a).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,n))),s=4+n;let r=0,o=0;return{shapes:i.map(c=>{const h=new ae,u=new Uint16Array(a,s+c.p[0],c.p[1]),d=new Float32Array(u.length);for(let m=0;m<u.length;m++)d[m]=u[m]*c.s+c.lo[m%3];for(let m=0;m<d.length;m+=3)r=Math.max(r,Math.hypot(d[m]+c.at[0],d[m+2]+c.at[2])),o=Math.max(o,d[m+1]+c.at[1]);h.setAttribute("position",new ce(d,3));const f=new Int8Array(a,s+c.n[0],c.n[1]),g=new Int8Array(f.length/3*4);for(let m=0,p=0;m<f.length;m+=3,p+=4)g.set(f.subarray(m,m+3),p);if(h.setAttribute("normal",new ce(g,4,!0)),c.u&&h.setAttribute("uv",new ce(new Uint16Array(a,s+c.u[0],c.u[1]),2,!0)),c.k){const m=new Uint8Array(a,s+c.k[0],c.k[1]);h.setAttribute("paint",new ce(e?sM(m,e):m,4,!0))}if(c.c){const m=new Uint8Array(a,s+c.c[0],c.c[1]);h.setAttribute("color",new ce(Float32Array.from(m,p=>(p/255)**2.2),3))}if(c.g&&c.d){const m=new Int16Array(a,s+c.g[0],c.g[1]),p=new Int16Array(a,s+c.d[0],c.d[1]);h.setAttribute("gear",new ce(Float32Array.from(m,(_,M)=>M%4?_/1e3:_),4)),h.setAttribute("hop",new ce(Float32Array.from(p,_=>_/1e4),3))}const v=c.wide?new Uint32Array(a,s+c.i[0],c.i[1]):new Uint16Array(a,s+c.i[0],c.i[1]);return h.setIndex(new ce(v,1)),{detail:c.lod,part:c.part,at:new R(...c.at),geometry:h,material:c.k?dd:c.c?ud:t(!!c.g),link:c.step??.14}}),radius:r,height:o}}class hM{constructor(){b(this,"models",new Map);b(this,"waiting",new Map);b(this,"textures",new Kp)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=Eu.take(t),i=n?URL.createObjectURL(n):cd+t,s=await this.textures.loadAsync(i).finally(()=>n&&URL.revokeObjectURL(i));return e&&(s.colorSpace=Me),s.anisotropy=Fs()?2:4,s}async fetch(t){const[e,n]=t.split("@"),i=e.startsWith("s_"),[s,r]=await Promise.all([hd(`models/${e}.bin`).then(c=>{if(!c.ok)throw new Error(`No 3D model ${e}`);return oM(c)}),i?null:this.texture(`models/${e}.webp`)]),o=r&&n?iM(r,e,n):r;o&&(Fs()&&aM(o),o.flipY=!1,o.needsUpdate=!0);const l=new Map;return cM(s,c=>{let h=l.get(c);return h||l.set(c,h=Bl(new we({map:o,side:2}),"skin",c)),h},n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();ud.dispose(),dd.dispose(),this.models.clear(),this.waiting.clear()}}function fd(a){const t=parseInt(a.slice(1),16),e=n=>((n&255)/255)**2.2;return new jt(e(t>>16),e(t>>8),e(t),0)}const uM=4.5,dM=2,fM=1.7;class pM{constructor(){b(this,"ctx",null);b(this,"master");b(this,"muff");b(this,"noise");b(this,"clips",new Map);b(this,"sources",[]);b(this,"playing",0);b(this,"sirens",new Map);b(this,"sirenOut");b(this,"own");b(this,"other");b(this,"props");b(this,"chug");b(this,"bonnet");b(this,"motor");b(this,"rumble");b(this,"track");b(this,"wind");b(this,"flames");b(this,"flamesFrom");b(this,"rain");b(this,"hiss");b(this,"roof");b(this,"clank");b(this,"at",new R);b(this,"right",new R(1,0,0));b(this,"distant",2);const t=wi.openGround();if(!t)return;const{ctx:e}=t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7;const i=e.createWaveShaper();i.curve=Float32Array.from({length:2049},(f,g)=>Math.tanh((g/1024-1)*1.6)*.96);const s=e.createGain();s.gain.value=.5,n.connect(s).connect(i).connect(t.out),this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(n),this.muff=e.createBiquadFilter(),this.muff.type="lowpass",this.muff.frequency.value=9e3,this.muff.connect(this.master),this.sirenOut=e.createGain(),this.sirenOut.gain.value=uM,this.sirenOut.connect(this.muff);const r=e.sampleRate*3;this.noise=e.createBuffer(1,r,e.sampleRate);const o=this.noise.getChannelData(0);for(let f=0;f<r;f++)o[f]=Math.random()*2-1;const l=e.createBuffer(1,r,e.sampleRate),c=l.getChannelData(0);for(let f=0;f<60;f++){const g=Math.floor(Math.random()*(r-900)),v=Math.random()**2;for(let m=0;m<700;m++)c[g+m]+=(Math.random()*2-1)*v*Math.exp(-m/90)}this.chug=this.beaten("lowpass",330,2.2),this.bonnet=this.beaten("bandpass",2300,1.6),this.motor=this.hum(this.noise,"bandpass",640,7,this.master),this.own=this.engine(),this.other=this.engine(),this.props=this.engine(),this.rumble=this.hum(this.noise,"lowpass",90,5,this.master),this.track=this.hum(this.noise,"bandpass",1500,1.2,this.master),this.wind=this.hum(this.noise,"bandpass",420,.5,this.master);const h=e.createBuffer(2,Math.round(e.sampleRate*xl),e.sampleRate);for(const[f,g]of eM(e.sampleRate).entries())h.getChannelData(f).set(g);this.flamesFrom=e.createStereoPanner(),this.flamesFrom.connect(this.muff),this.flames=this.hum(h,"lowpass",900,.4,this.flamesFrom),this.rain=this.hum(this.noise,"highpass",1700,.3,this.master),this.hiss=this.hum(this.noise,"bandpass",2600,.6,this.muff),this.roof=this.hum(l,"bandpass",900,.8,this.master);const u=e.createOscillator();u.type="square",u.frequency.value=8;const d=e.createGain();d.gain.value=0,u.connect(d).connect(this.track.volume),u.start(),this.sources.push(u),this.clank={osc:u,volume:d.gain},this.loadClips()}beaten(t,e,n){const i=this.ctx,s=i.createGain();s.gain.value=.55,s.connect(this.master);const r=i.createOscillator(),o=i.createGain();return r.type="square",o.gain.value=.45,r.connect(o).connect(s.gain),r.start(),this.sources.push(r),{...this.hum(this.noise,t,e,n,s),beat:r.frequency}}hum(t,e,n,i,s){const r=this.ctx,o=r.createBufferSource(),l=r.createBiquadFilter(),c=r.createGain();return o.buffer=t,o.loop=!0,l.type=e,l.frequency.value=n,l.Q.value=i,c.gain.value=0,o.connect(l).connect(c).connect(s),o.start(),this.sources.push(o),{filter:l,volume:c.gain}}engine(){const t=this.ctx,e=t.createGain(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,e.gain.value=0;const i=[[1,.5,"sawtooth"],[1.51,.22,"sawtooth"],[.5,.35,"square"]].map(([s,r,o])=>{const l=t.createOscillator(),c=t.createGain();return l.type=o,c.gain.value=r,l.connect(c).connect(n),l.start(),this.sources.push(l),{osc:l,part:s}});return n.connect(e).connect(this.master),{voices:i,filter:n,volume:e.gain}}async loadClips(){try{const t=await(await hd("sounds.json")).json();await Promise.all(Object.entries(t).map(async([e,n])=>{const i=await this.ctx.decodeAudioData(Uint8Array.from(atob(n),r=>r.charCodeAt(0)).buffer),s=e.slice(0,-1);this.clips.set(s,[...this.clips.get(s)??[],i])}))}catch{}}get on(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!wi.effectsOff}set(t,e,n=.12){t.setTargetAtTime(e,this.ctx.currentTime,n)}frame(t,e){if(this.at.copy(t.at),this.right.set(1,0,0).applyQuaternion(t.turn),!this.ctx||(this.set(this.master.gain,wi.effectsOff||t.quiet?0:.7,.05),!this.on))return;const n=Math.abs(t.speed),i=t.gas?1:0;this.set(this.muff.frequency,t.cabin?1300:14e3);const{feel:s}=t,r=s.tracks,o=(r?27+n*2.6+i*7:34+n%5*5+n*1.5+i*6)*s.pitch,l=1+F(-1,1)*((r?.07:.1)-dt(n/14,0,1)*.05)*s.rough;for(const d of this.own.voices)this.set(d.osc.frequency,o*d.part*l,r?.07:.04);this.set(this.chug.beat,o*.5*l,.04),this.set(this.bonnet.beat,o*.25*l,.04),this.set(this.chug.volume,(r?.75+i*.55+n*.02:.5+i*.35+n*.012)*s.loud),this.set(this.chug.filter.frequency,((r?170:300)+n*22+i*(r?90:140))*(.4+s.pitch*.6)),this.set(this.bonnet.filter.frequency,s.knock),this.set(this.bonnet.volume,(r?.06+i*.06+n*.004:(.035+i*.03+n*.003)*(t.cabin?1.3:.8))*s.rattle),this.set(this.own.filter.frequency,(r?210:260)+n*34+i*160),this.set(this.own.volume,(r?.34:.17)*(1+i*.5)*s.loud),this.set(this.rumble.volume,(r?.8:.4)+n*.07);const c=r?dt(n/8,0,1):0;if(this.set(this.track.volume,c*.13+(r?0:dt(n/14,0,1)*.035)),this.set(this.clank.volume,c*.125),this.clank.osc.frequency.value=3+n*2.2,this.set(this.motor.volume,t.turning?.22:0,.05),this.set(this.wind.volume,(t.cabin?.012:.04)+n*(t.cabin?.002:.006),.4),t.other)for(const d of this.other.voices)this.set(d.osc.frequency,(25+t.other.speed*3)*d.part,.2);this.set(this.other.volume,t.other?.3/(1+(t.other.far/9)**1.6)*(t.cabin?.5:1):0,.2);const h=t.plane===null?0:1/(1+(t.plane/75)**2);for(const[d,f]of this.props.voices.entries())this.set(f.osc.frequency,74*f.part*(1+d*.006),.3);this.set(this.props.filter.frequency,240+h*700,.3),this.set(this.props.volume,h*(t.cabin?.13:.22),.4);const u=1-Math.exp(-t.fire*.4);this.set(this.flames.volume,u*1.5,.3),this.set(this.flames.filter.frequency,260*45**u,.3),this.set(this.flamesFrom.pan,t.fireSide*.7,.2),this.set(this.rain.volume,t.rain?t.cabin?.018:.05:0,.5),this.set(this.hiss.volume,t.quiet?0:t.water*.16,.3),this.set(this.roof.volume,t.rain&&t.cabin?.5:0,.5),t.quiet||this.wail(t.sirens),!t.quiet&&(this.distant-=e)<0&&(this.distant=F(5,14),this.play("far",F(.12,.3),null,F(.75,1.05),F(300,900)))}wail(t){const e=[...t].map(n=>({...n,far:n.at.distanceTo(this.at)})).sort((n,i)=>n.far-i.far).filter((n,i,s)=>s.filter(r=>r.kind==="fire"==(n.kind==="fire")).indexOf(n)<dM);for(const[n,i]of this.sirens)e.some(s=>s.id===n)||(i.set(0),!t.some(s=>s.id===n)&&(this.sirens.delete(n),setTimeout(()=>i.stop(),800)));for(const{id:n,kind:i,at:s,far:r}of e){let o=this.sirens.get(n);o||this.sirens.set(n,o=qd(this.ctx,this.sirenOut,i,n));const l=r>3?((s.x-this.at.x)*this.right.x+(s.z-this.at.z)*this.right.z)/r:0;o.set($d(r*te/(i==="fire"?fM:1)),l*.8)}}play(t,e,n,i=1,s=0){const r=this.clips.get(t);if(!r||!this.on||e<.004||this.playing>30)return;const o=this.ctx,l=n?n.distanceTo(this.at):0,c=o.createBufferSource(),h=o.createGain(),u=o.createStereoPanner();c.buffer=r[Math.floor(Math.random()*r.length)],c.playbackRate.value=i,h.gain.value=e;let d=c;if(s){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=s,d=c.connect(f)}n&&l>3&&(u.pan.value=dt(((n.x-this.at.x)*this.right.x+(n.z-this.at.z)*this.right.z)/l,-1,1)*.8),d.connect(h).connect(u).connect(this.muff),this.playing++,c.onended=()=>this.playing--,c.start(o.currentTime+Math.min(1.6,l/340))}cannon(t,e){if(e){this.play("own",3.2,null,F(.96,1.04)),this.clack(.55,.05),this.clack(1.4,.09);return}const n=t.distanceTo(this.at),i=dt((n-35)/110,0,1);this.play("near",2.3*(1-i)/(1+n/60),t,F(.92,1.06),14e3/(1+n/40)),this.play("far",1.8*i**.6/(1+n/190),t,F(.88,1.1))}thunder(){const t=this.at.clone().add(new R(F(-1,1),0,F(-1,1)).setLength(F(350,520)));this.play("boomf",1.1,t,F(.32,.42),420),this.play("far",.8,t,F(.25,.34),260)}rifle(t,e=!1){const n=t.distanceTo(this.at);this.play("mg",e?.8:.6/(1+n/24),e?null:t,F(1,1.2),e?0:9e3/(1+n/50))}explosion(t,e){const n=t.distanceTo(this.at),i=dt((n-25)/100,0,1),s=Math.min(2.5,.9+e*.65);this.play("boomn",s*(1-i)/(1+n/45),t,F(.85,1.1),14e3/(1+n/35)),this.play("boomf",s*i**.6/(1+n/170),t,F(.8,1.1))}rocket(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?1.5:1.2/(1+n/45),e?null:t,F(1.25,1.4),e?0:14e3/(1+n/35)),this.play("far",e?1.2:.9/(1+n/90),e?null:t,F(1.7,1.95))}splash(t,e){const n=t.distanceTo(this.at),i=.5*Math.sqrt(e)/(1+n/(12+30*e));if(!this.on||i<.01)return;const s=this.ctx,r=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain(),c=s.currentTime+Math.min(1.6,n/340),h=.35+e*1.1;r.buffer=this.noise,o.type="bandpass",o.Q.value=.5,o.frequency.setValueAtTime(F(1500,2300)/(1+e*.5),c),o.frequency.exponentialRampToValueAtTime(420,c+h),l.gain.setValueAtTime(5e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.04+e*.09),l.gain.exponentialRampToValueAtTime(5e-4,c+h),r.connect(o).connect(l).connect(this.muff),r.start(c,Math.random()*1.5),r.stop(c+h+.05)}clack(t,e){if(!this.on)return;const n=this.ctx;for(const[i,s]of[[0,2600],[.05,1500]]){const r=n.createBufferSource(),o=n.createBiquadFilter(),l=n.createGain(),c=n.currentTime+t+i;r.buffer=this.noise,o.type="bandpass",o.frequency.value=s,o.Q.value=.7,l.gain.setValueAtTime(e,c),l.gain.exponentialRampToValueAtTime(5e-4,c+.12),r.connect(o).connect(l).connect(this.muff),r.start(c,Math.random()*2),r.stop(c+.15)}}rest(){this.ctx&&this.master.gain.setValueAtTime(0,this.ctx.currentTime),wi.closeGround()}wake(){this.ctx&&wi.openGround()}dispose(){if(wi.closeGround(),!!this.ctx){for(const t of this.sources)t.stop();for(const t of this.sirens.values())t.stop();this.sirens.clear(),this.master.disconnect()}}}function mM(){const a=zt.shadowmap_pars_fragment;if(a.includes("float five"))return;const t=a.indexOf("shadow = (",a.indexOf("defined( SHADOWMAP_TYPE_PCF_SOFT )"));if(t<0)return;const e=(i,s)=>`texture2DCompare( shadowMap, uv + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`,n=(i,s)=>`texture2DCompare( shadowMap, near + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`;zt.shadowmap_pars_fragment=`uniform float oneShade;
${a.slice(0,t)}if ( oneShade > .5 ) {
				vec2 part = fract( shadowCoord.xy * shadowMapSize - .5 ), near = ( floor( shadowCoord.xy * shadowMapSize - .5 ) + .5 ) * texelSize;
				return mix( mix( ${n("0.","0.")}, ${n("1.","0.")}, part.x ), mix( ${n("0.","1.")}, ${n("1.","1.")}, part.x ), part.y );
			}
			float five = ${e("-1.","-1.")} + ${e("2.","-1.")} + ${e("-1.","2.")} + ${e("2.","2.")} + ${e(".5",".5")};
			if ( five < .5 || five > 4.5 ) shadow = five * .2;
			else ${a.slice(t)}`}const Mn={tracks:!0,pitch:1,loud:1,rough:1,knock:1150,rattle:1,hum:.0034,bump:.017,beat:1,dip:1,back:12,high:4.8},oa={tracks:!1,pitch:1,loud:1,rough:1,knock:2300,rattle:1,hum:.0018,bump:.013,beat:1,dip:1,back:8.5,high:3.4},Ir={...Mn,pitch:.88,loud:1.12,rough:1.7,knock:860,rattle:1.7,hum:.005,bump:.02,beat:1.08,dip:1.2},Xh={...oa,pitch:.78,loud:1.2,rough:1.3,knock:1500,rattle:1.5,hum:.003,bump:.018,beat:.9,dip:1.5,back:11.5,high:4.6},gM={patton_m48:Mn,type59_pk:Ir,vijayanta:{...Mn,pitch:1.34,loud:.92,rough:.7,knock:1500,rattle:.75,hum:.0026,bump:.013,beat:1.15,dip:1.35},centurion:{...Mn,pitch:.76,loud:1.18,rough:.85,knock:780,rattle:.8,hum:.003,bump:.012,beat:.72,dip:.65},m109_howitzer:{...Mn,pitch:1.55,loud:.95,rough:.8,knock:1800,rattle:1.1,hum:.0038,bump:.02,beat:.9,dip:1.3},field_artillery_in:{...Mn,pitch:1.2,loud:.85,rough:1.25,knock:1350,rattle:1.3,hum:.0036,bump:.019,beat:1.05,dip:1.25},cobra_atgm_jeep:{...oa,pitch:1.18,loud:1.15,rough:1.2,knock:2600,rattle:1.35,hum:.0024,bump:.022,beat:1.3,dip:1.8,back:8.6,high:3.5},type59_cn:{...Ir,pitch:.9},type62_light:{...Ir,pitch:1.12,loud:.95,rough:1.35,beat:1.25,dip:1.5,back:11,high:4.4},type63_mlrs:{...Xh,above:.9},captured_t55:{...Ir,loud:1.2,rough:1.9,rattle:1.9},technical:{...oa,pitch:1.1,loud:1.2,rough:1.3,knock:2400,rattle:1.5,hum:.0022,bump:.021,beat:1.25,dip:1.7,back:9,high:3.7,above:.6},zpu_truck:{...Xh,above:.3},pt76_amphib:{...Mn,pitch:1.18,loud:.95,rough:1.3,knock:1e3,rattle:1.4,hum:.0042,bump:.019,beat:1.1,dip:1.5,back:11.5,high:4.5},m24_chaffee:{...Mn,pitch:1.45,loud:.88,rough:.75,knock:1600,rattle:.9,hum:.0028,bump:.016,beat:1.3,dip:1.5,back:10.5,high:4.2},delta_mortar_carrier:{...Mn,pitch:1.3,loud:.85,rough:1.1,knock:1500,rattle:1.2,hum:.0032,bump:.018,beat:1.2,dip:1.4,back:10.5,high:4.4,above:.6}},qh=oa,Ur=a=>gM[a]??Mn,$h=2.7,Yh=3.2,vM=-.75,jh=.8,xM=4,_M=3;function pd(a,t,e,n,i,s){const r=l=>a(t+n*l,e+i*l);let o=0;for(;o<s&&r(o+.4);)o+=.4;if(o>=s)return s;for(let l=.2;l>.002;l/=2)r(o+l)&&(o+=l);return o}function md(a,t,e){if(t<.004)return 0;const n=a*a/(2*t);return n>1?Math.max(0,a-n*e):a}function MM(a,t,e,n,i,s,r,o,l,c){if(c<=0)return;const h=Math.sign(o),[u,d]=[Math.cos(r)*h,-Math.sin(r)*h],f=Math.hypot(i,s);if(h&&t.isWater(e+u*jh,n+d*jh)){const _=pd((A,C)=>t.isWater(A+u*$h,C+d*$h)&&t.shore(A,C)>vM&&Math.hypot(A-e,C-n)<Yh,e+a.x,n+a.z,u,d,Yh);a.speed<=0&&(a.speed=Math.max(0,l*h)),a.speed<xM&&a.speed**2<2*_&&(a.speed+=_M*c),a.speed=md(a.speed,_,c);const M=Math.min(a.speed*c,_);let[x,T]=[u*M,d*M];if(f>1e-4){const A=(x*i+T*s)/(f*f);x-=i*A,T-=s*A}a.x+=x,a.z+=T;return}a.speed=0;const g=Math.hypot(a.x,a.z);if(!g)return;const v=f*(.25+.35*Math.abs(i*a.x+s*a.z)/(f*g||1)),m=dt(1-v/g,0,1);a.x*=m,a.z*=m}const Kh=12,yM=6.5,mo=2.1,Fr=2.2;class SM{constructor(t){b(this,"x",0);b(this,"z",0);b(this,"heading",0);b(this,"speed",0);b(this,"steer",0);b(this,"wet",!1);b(this,"wake",0);b(this,"noise",0);b(this,"up",new R(0,1,0));b(this,"run",new R);this.land=t}settle(){this.land.slope(this.x,this.z,this.up,2),this.steer=0}roll(t){this.run.x=(this.run.x+this.speed*t)%9e3,this.run.y=this.run.x,this.up.lerp(this.land.slope(this.x,this.z,new R,2),1-Math.exp(-t*7)).normalize()}drive(t,e,n,i){if(e<=0)return;const{gas:s}=t,r=this.land.wet(this.x,this.z)>.2?yM:Kh,o=s>0?r:s<0?-Kh*.4:0;this.speed+=dt(o-this.speed,-(s?7:5)*e,(this.speed<0?7:4)*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-e*7)),this.heading+=this.steer*e*dt(this.speed/6,-1,1)*.75;const l=Math.sign(this.speed);if(l&&this.land.shore(this.x,this.z)<2.5){const[d,f]=[Math.cos(this.heading)*l,-Math.sin(this.heading)*l],g=pd((v,m)=>!this.tooDeep(v,m)&&!this.tooDeep(v+d*Fr,m+f*Fr),this.x,this.z,d,f,8);g<8&&(this.speed=l*Math.min(md(Math.abs(this.speed),g,e),Math.sqrt(8*g)))}const[c,h]=[Math.cos(this.heading)*this.speed*e,-Math.sin(this.heading)*this.speed*e];this.blocked(this.x+c,this.z+h)?this.blocked(this.x+c,this.z)?this.blocked(this.x,this.z+h)?this.speed*=Math.exp(-e*12):this.z+=h:this.x+=c:(this.x+=c,this.z+=h),this.pushOut(n,i)&&(this.speed*=Math.exp(-e*6)),this.run.x=(this.run.x+this.speed*e)%9e3,this.run.y=this.run.x,this.run.z=this.steer*.5;const u=this.land.slope(this.x,this.z,new R,2);this.up.lerp(u,1-Math.exp(-e*7)).normalize()}tooDeep(t,e){return this.land.isWater(t,e)&&!this.land.shallow(t,e)}blocked(t,e){const[n,i]=[Math.cos(this.heading)*Fr*Math.sign(this.speed||1),-Math.sin(this.heading)*Fr*Math.sign(this.speed||1)],s=(r,o)=>this.land.closed(r,o)&&!this.land.shallow(r,o);return s(t,e)||s(t+n,e+i)}pushOut(t,e){let n=!1;const i=(s,r,o)=>{const[l,c]=[this.x-s,this.z-r],h=Math.hypot(l,c)||.01;h>=o||(this.x+=l/h*(o-h),this.z+=c/h*(o-h),n=!0)};for(const s of this.land.obstacles(this.x,this.z,9))i(s.x,s.z,s.r+mo*.8);for(const s of e.seen.values())!s.man&&Math.abs(s.x-this.x)<8&&Math.abs(s.z-this.z)<8&&i(s.x,s.z,5.2);for(const s of t.state.buildings){const[r,o]=[Z(s.tileW*16)+mo,Z(s.tileH*16)+mo],[l,c]=[this.x-Z(s.x),this.z-Z(s.y)];Math.abs(l)>=r||Math.abs(c)>=o||(r-Math.abs(l)<o-Math.abs(c)?this.x+=Math.sign(l||1)*(r-Math.abs(l)):this.z+=Math.sign(c||1)*(o-Math.abs(c)),n=!0)}return n}}const Zh=10,wM=350,Nr=.34,bM=["arrowup","arrowdown","arrowleft","arrowright"];class EM{constructor(t,e,n,i,s){b(this,"stick");b(this,"knob");b(this,"steering",-1);b(this,"fingers",new Map);this.root=t,this.keys=n,this.host=i,this.signal=s;const r=document.createElement("div");r.className="t-pads",r.innerHTML=`
      <div class="t-stick" aria-label="Drive"><svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-52l8 10H-8zM0 52l8-10H-8zM-52 0l10-8V8zM52 0L42-8V8z"/></svg><i></i></div>
      <button class="t-mg" aria-label="Machine gun">Machine gun</button>
      <button class="t-fire" aria-label="Fire">Fire</button>`,t.appendChild(r),this.stick=r.querySelector(".t-stick"),this.knob=this.stick.querySelector("i"),this.listenToStick(),this.listenToPicture(e),this.listenToGun(r.querySelector(".t-fire"),o=>i.fire(o)),this.listenToGun(r.querySelector(".t-mg"),o=>i.machineGun(o));for(const o of[e,r])o.addEventListener("touchstart",l=>l.preventDefault(),{signal:s,passive:!1})}release(){this.steering=-1,this.fingers.clear(),this.push(0,0),this.host.fire(!1),this.host.machineGun(!1)}on(t,e,n){t.addEventListener(e,n,{signal:this.signal})}listenToStick(){const{stick:t}=this,e=i=>{if(i.pointerId!==this.steering)return;const s=t.getBoundingClientRect();this.push((i.clientX-s.left-s.width/2)/(s.width/2),(i.clientY-s.top-s.height/2)/(s.height/2))},n=i=>{i.pointerId===this.steering&&(this.steering=-1,this.push(0,0))};this.on(t,"pointerdown",i=>{this.steering===-1&&(this.steering=i.pointerId,t.setPointerCapture(i.pointerId),e(i))}),this.on(t,"pointermove",e),this.on(t,"pointerup",n),this.on(t,"pointercancel",n),this.on(t,"lostpointercapture",n)}push(t,e){const n=Math.hypot(t,e),i=n>1?1/n:1;this.knob.style.transform=`translate(${(t*i*50).toFixed(1)}%, ${(e*i*50).toFixed(1)}%)`;const s=[e*i<-Nr,e*i>Nr,t*i<-Nr,t*i>Nr];bM.forEach((r,o)=>s[o]?this.keys.add(r):this.keys.delete(r))}listenToGun(t,e){let n=null;this.on(t,"pointerdown",s=>{n||(n={id:s.pointerId,x:s.clientX,y:s.clientY},t.setPointerCapture(s.pointerId),t.classList.add("on"),e(!0))}),this.on(t,"pointermove",s=>{(n==null?void 0:n.id)===s.pointerId&&(this.host.turn(s.clientX-n.x,s.clientY-n.y),[n.x,n.y]=[s.clientX,s.clientY])});const i=s=>{(n==null?void 0:n.id)===s.pointerId&&(n=null,t.classList.remove("on"),e(!1))};this.on(t,"pointerup",i),this.on(t,"pointercancel",i),this.on(t,"lostpointercapture",i)}listenToPicture(t){const{fingers:e,host:n}=this;this.on(t,"pointerdown",s=>{t.setPointerCapture(s.pointerId);const r=e.size===0;for(const o of e.values())o.alone=!1;e.size<2&&e.set(s.pointerId,{x:s.clientX,y:s.clientY,from:performance.now(),way:0,alone:r})}),this.on(t,"pointermove",s=>{const r=e.get(s.pointerId);if(!r)return;const[o,l]=[s.clientX-r.x,s.clientY-r.y],c=[...e.values()].find(h=>h!==r);if(r.way+=Math.hypot(o,l),c){const h=Math.hypot(r.x-c.x,r.y-c.y),u=Math.hypot(s.clientX-c.x,s.clientY-c.y);h>20&&u>20&&n.zoom(u/h)}else r.way>Zh&&n.turn(o,l);[r.x,r.y]=[s.clientX,s.clientY]});const i=s=>{const r=e.get(s.pointerId);e.delete(s.pointerId),r!=null&&r.alone&&s.type==="pointerup"&&r.way<=Zh&&performance.now()-r.from<wM&&n.tap(s.clientX,s.clientY)};this.on(t,"pointerup",i),this.on(t,"pointercancel",i)}show(t){this.root.classList.toggle("t-guns",t.guns),this.root.classList.toggle("t-has-mg",t.guns&&t.mg);const e=this.root.querySelector(".t-fire");e.textContent!==t.gun&&(e.textContent=t.gun)}}const TM=2,Ps=[[-2.6,1.2,1.57],[-3.7,1.2,1.57],[2.6,1.2,1.57],[3.7,1.2,1.57],[-1,2.9,0],[1,2.9,0],[-2.6,-1.4,1.57],[2.6,-1.4,1.57]],AM=125,Jh=65,Qh=.35,RM=.85,CM=.4,tu=12,PM=.9,DM=.12,LM=.55,IM=.03,UM=.022,FM=.4,NM=14,kM=2.5,OM=.5,zM=(a,t,e)=>Math.max(0,Math.min(1,(a-t)/(e-t)));class BM{constructor(){b(this,"trucks",[]);b(this,"van",null);b(this,"fires",new Map);b(this,"map",null);b(this,"lastTime",0);b(this,"planIn",0);b(this,"nextId",1);b(this,"round",0)}update(t){(t.map!==this.map||t.elapsedTime<this.lastTime)&&this.reset(t);const e=Math.min(.25,t.elapsedTime-this.lastTime);if(this.lastTime=t.elapsedTime,!(e<=0)){this.burn(t,e),(this.planIn-=e)<=0&&(this.planIn=OM,this.station(t),this.sendOut(t));for(const n of this.trucks)this.step(n,t,e)}}reset(t){this.map=t.map,this.lastTime=t.elapsedTime,this.trucks=[],this.fires.clear(),this.planIn=0,this.burn(t,0),this.station(t)}burn(t,e){this.round++;const n=t.map.tileSize;for(const s of t.buildings)s.underConstruction||s.hp<=0||this.feed(s,Math.min(s.tileW,s.tileH)*n/2,Qh,t.elapsedTime,e);const i=new Set(t.buildings.flatMap(s=>s.repairing??[]));for(const s of t.units)s.hp>0&&(i.has(s.id)||this.fires.has(s.id))&&this.feed(s,14,CM,t.elapsedTime,e);for(const[s,r]of this.fires)(r.seen!==this.round||r.heat<=0&&r.steam<=0&&r.health>1-Qh)&&this.fires.delete(s)}feed(t,e,n,i,s){const r=t.hp/t.maxHp,o=zM(1-r,n,RM);let l=this.fires.get(t.id);if(!l){if(o<=0)return;l={id:t.id,team:t.team,x:t.x,y:t.y,wide:e,heat:s>0?0:o,steam:0,wet:!1,out:!1,health:r,hitAt:s>0?i:-tu,seen:0},this.fires.set(t.id,l)}l.seen=this.round,l.x=t.x,l.y=t.y,l.team=t.team,r<l.health-.002&&(l.hitAt=i,l.out=!1),l.health=r;const c=l.out?0:o,h=this.trucks.reduce((u,d)=>u+(d.mode==="spraying"&&d.target===t.id?1:0),0);l.wet=h>0,h>0?(l.heat=Math.max(0,l.heat-h*IM*s),l.steam=Math.min(1,l.steam+s*.5),l.heat===0&&(l.out=!0)):(l.steam=Math.max(0,l.steam-s/NM),l.heat=c>l.heat?Math.min(c,l.heat+FM*s):Math.max(c,l.heat-UM*s))}station(t){const e=new Map;for(const n of t.buildings)n.defId==="hq"&&n.hp>0&&!n.underConstruction&&!e.has(n.team)&&e.set(n.team,n);this.trucks=this.trucks.filter(n=>{var i;return((i=e.get(n.team))==null?void 0:i.id)===n.homeId});for(const n of e.values())for(let i=this.trucks.filter(s=>s.homeId===n.id).length;i<TM;i++){const s=this.freePlace(t,n);if(s<0)break;this.trucks.push({id:this.nextId++,team:n.team,homeId:n.id,place:s,...this.spot(t,n,s),angle:Ps[s][2],speed:Jh,path:[],mode:"parked",time:0,target:null})}}spot(t,e,n){const i=t.map.tileSize;return{x:e.x+Ps[n][0]*i,y:e.y+Ps[n][1]*i}}freePlace(t,e){const n=this.trucks.filter(i=>i.homeId===e.id).map(i=>i.place);return Ps.findIndex((i,s)=>!n.includes(s)&&this.isFree(t,this.spot(t,e,s)))}isFree(t,e){return Zl(t,e)&&(!this.van||Math.hypot(e.x-this.van.x,e.y-this.van.y)>t.map.tileSize*2)}sendOut(t){const e=[...this.fires.values()].filter(n=>n.heat>DM&&(n.health>PM||t.elapsedTime-n.hitAt>=tu)).sort((n,i)=>i.heat-n.heat);for(const n of e){const i=n.heat>LM?2:1;let s=this.trucks.filter(o=>o.target===n.id).length;const r=this.trucks.filter(o=>o.team===n.team&&o.target===null).sort((o,l)=>Math.hypot(o.x-n.x,o.y-n.y)-Math.hypot(l.x-n.x,l.y-n.y));for(const o of r){if(s>=i)break;const l=this.wayTo(t,o,n);l&&(o.target=n.id,o.speed=AM,this.go(o,"out",l),s++)}}}wayTo(t,e,n){const i=t.map.tileSize,s=[];for(const l of[n.wide+i*1.5,n.wide+i*2.5])for(let c=0;c<12;c++)s.push({x:n.x+Math.cos(c*Math.PI/6)*l,y:n.y+Math.sin(c*Math.PI/6)*l});const r=this.trucks.filter(l=>l!==e&&l.target===n.id).map(l=>l.path[l.path.length-1]??l),o=s.filter(l=>Zl(t,l)&&r.every(c=>Math.hypot(c.x-l.x,c.y-l.y)>i*2)).sort((l,c)=>Math.hypot(l.x-e.x,l.y-e.y)-Math.hypot(c.x-e.x,c.y-e.y));for(const l of o.slice(0,3)){const c=Jl(t,e,l),h=c[c.length-1]??e;if(Math.hypot(h.x-l.x,h.y-l.y)<i*1.5)return c}return null}go(t,e,n=[]){t.mode=e,t.time=0,t.path=n}goHome(t,e){const n=e.buildings.find(s=>s.id===t.homeId);if(t.target=null,!n)return;if(!this.isFree(e,this.spot(e,n,t.place))){const s=this.freePlace(e,n);s>=0&&(t.place=s)}const i=this.spot(e,n,t.place);t.speed=Jh,this.go(t,"home",[...Jl(e,t,i),i])}step(t,e,n){t.time+=n;const i=t.target===null?null:this.fires.get(t.target);switch(t.mode){case"parked":t.angle=Yd(t.angle,Ps[t.place][2],n*1.6);return;case"out":i?Ql(t,n)&&this.go(t,"spraying"):this.goHome(t,e);return;case"spraying":i&&i.heat>0?t.time=0:(!i||t.time>kM)&&this.goHome(t,e);return;case"home":Ql(t,n)&&this.go(t,"parked")}}}const Yi=new BM,Ds=1.1,HM=new R(1.15,.72,0),VM=[new R(1.12,2.52,.7),new R(1.12,2.52,-.7)],go=1.04,eu=1.22,GM=.62,WM=2.5,nu=1.25,XM=3.2,iu=240,su=1600;class qM{constructor(t,e,n,i,s,r,o){b(this,"m",new Pt);b(this,"q",new nn);b(this,"v",new R);b(this,"one",new R(1,1,1));b(this,"rolling",new Map);b(this,"cannons",new Map);b(this,"bodies",new Map);b(this,"legs",new WeakMap);b(this,"crosses",[]);b(this,"lamps",[]);b(this,"truckLamps",[]);b(this,"signs",[]);b(this,"art",new Map);b(this,"mines",[]);b(this,"sirens",[]);b(this,"danger",null);b(this,"groundIn",0);b(this,"plain",fd("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=i,this.body=s,this.fx=r,this.fireAt=o}frame(t,e,n,i,s,r){const o=t.getVisionTeam(),l=h=>t.isFullVisionActive()||t.canShareVision(o,h),c=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,l,c,s),this.drawFireTrucks(t,e,n,l,c,s),this.drawWounded(t,n,l,i,s,r),this.drawAnimals(t,e,i,c),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,i,s,r){js.update(t.state,tc.level>0&&!vn.light);let o=0;this.sirens.length=0;for(const l of js.list){const c=this.roll(`a${l.id}`,l,e);if(!(i(l.team)||s(l.x,l.y)))continue;jd(l)&&this.sirens.push({id:l.id,kind:l.kind,at:new R(Z(l.x),this.land.height(Z(l.x),Z(l.y))+2.4,Z(l.y))});const{faction:h}=t.state.players[l.team],u=Kd(l);u&&this.drawCrew(u,r(l.team),h);const d=this.store.get(ec(`ambulance_${l.kind}`,h));if(!d)continue;const[f,g]=[Z(l.x),Z(l.y)];if(this.stand(f,this.land.height(f,g),g,-l.angle,Ds,c.up),this.crowd.put(d,this.m,Ds,{tint:r(l.team),run:c.run}),l.errand||l.mode==="parked"||l.mode==="parking")continue;const v=Math.max(0,Math.sin(n*11+l.id));if(v<.05)continue;const m=this.sprite(this.lamps,o++,"glow");this.v.set(l.kind==="mil"?1.1:.45,l.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*v)}this.hideFrom(this.lamps,o)}roll(t,e,n){let i=this.rolling.get(t);if((!i||Math.hypot(i.x-e.x,i.y-e.y)>60)&&(i={x:e.x,y:e.y,angle:e.angle,up:this.land.slope(Z(e.x),Z(e.y),new R,2).clone(),run:new R},this.rolling.set(t,i)),n<=0)return i;const s=Z((e.x-i.x)*Math.cos(e.angle)+(e.y-i.y)*Math.sin(e.angle))/Ds,r=Math.atan2(Math.sin(i.angle-e.angle),Math.cos(i.angle-e.angle));return i.run.x=(i.run.x+s)%9e3,i.run.y=(i.run.y+s)%9e3,i.run.z+=(dt(s>.005?r*3.8/s:0,-.5,.5)-i.run.z)*(1-Math.exp(-n*7)),i.up.lerp(this.land.slope(Z(e.x),Z(e.y),this.v,2),1-Math.exp(-n*7)).normalize(),i.x=e.x,i.y=e.y,i.angle=e.angle,i}drawFireTrucks(t,e,n,i,s,r){var l;this.fx.jets.length=0;let o=0;for(const c of Yi.trucks){const h=this.roll(`f${c.id}`,c,e);if(!(i(c.team)||s(c.x,c.y)))continue;const u=this.store.get("firetruck");if(!u)break;const[d,f]=[Z(c.x),Z(c.y)],g=this.stand(d,this.land.height(d,f),f,-c.angle,Ds,h.up),v=c.mode==="spraying"&&c.target!==null?this.fireAt(c.target):null,m=sd(this.cannons.get(c.id)??0,v?c.angle-Math.atan2(v.z-f,v.x-d):0,e*1.7);this.cannons.set(c.id,m),this.crowd.put(u,g,Ds,{tint:r(c.team),run:h.run,turret:m});const p=(l=u.shapes.find(_=>_.part==="turret"))==null?void 0:l.at;if(v&&p&&Math.abs(Ne(c.angle-Math.atan2(v.z-f,v.x-d)-m))<.1){const _=HM.clone().applyAxisAngle(vo,m).add(p).applyMatrix4(g),M=new R(Math.sin(n*1.3+c.id)*.9,Math.sin(n*.9)*.4,Math.cos(n*1.1+c.id)*.9);this.fx.jets.push({from:_,to:v.clone().add(M)})}if(!(c.mode==="parked"||c.mode==="home")){c.mode==="out"&&this.sirens.push({id:-c.id,kind:"fire",at:new R(d,this.land.height(d,f)+2.6,f)});for(const[_,M]of VM.entries()){const x=Math.max(0,Math.sin(n*11+c.id+_*Math.PI));if(x<.05)continue;const T=this.sprite(this.truckLamps,o++,"glow");T.position.copy(this.v.copy(M).applyMatrix4(g)),T.scale.setScalar(.5+1.6*x)}}}this.hideFrom(this.truckLamps,o)}stand(t,e,n,i,s,r){return this.q.setFromAxisAngle(vo,i),r&&this.q.premultiply(new nn().setFromUnitVectors(vo,r)),this.m.compose(new R(t,e,n),this.q,this.one.setScalar(s))}drawCrew(t,e,n){const[i,s]=[Z(t.x),Z(t.y)],[r,o]=[Math.cos(t.angle)*eu,Math.sin(t.angle)*eu],l=this.store.get(ec("s_medic",n));if(l&&t.medics>.5)for(const[u,d,f]of[[-1,t.back,0],[1,t.front,.5]]){const[g,v]=[i+r*u,s+o*u],m=Z(t.walked)/WM+f,p=t.walking?`run${Math.floor((m-Math.floor(m))*8)%8}`:t.height<.5?"kneel":"idle";this.crowd.man(l,p,this.stand(g,this.land.height(g,v),v,-d,go),e)}const c=this.store.get("s_stretcher");if(!c||t.stretcher<.3)return;const h=(this.land.height(i-r,s-o)+this.land.height(i+r,s+o))/2;this.crowd.man(c,t.loaded?"full":"idle",this.stand(i,h-(1-t.height)*GM,s,-t.angle,go),e)}drawWounded(t,e,n,i,s,r){let o=0;for(const l of this.bodies.keys())js.waiting.some(c=>c.id===l)||this.bodies.delete(l);for(const l of js.waiting){if(!n(l.team)||e-l.fellAt<.3)continue;let c=this.bodies.get(l.id);if(!c){const[m,p]=[Z(l.x),Z(l.y)];this.bodies.set(l.id,c=this.body(m,p)??{x:m,z:p,heading:l.id*2.4})}const{x:h,z:u}=c,d=this.land.height(h,u),{faction:f}=t.state.players[l.team],g=this.store.get(r({defId:l.defId,faction:f}));g&&this.crowd.man(g,"fall1",this.stand(h,d,u,c.heading,go),s(l.team));const v=this.sprite(this.crosses,o++,"cross",f);v.position.set(h,d+2.3+.1*Math.sin(e*3+l.id),u),v.scale.setScalar(dt(v.position.distanceTo(i)*.03,.8,4))}this.hideFrom(this.crosses,o)}drawAnimals(t,e,n,i){const[s,r,o]=[n.x*te,n.z*te,620];nc.wildlife.update(t.state,this.land.props,{minX:s-o,maxX:s+o,minY:r-o,maxY:r+o},tc.level,i);for(const l of nc.wildlife.herds)for(const c of l.animals){if(!i(c.x,c.y))continue;const h=this.store.get(c.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(c);u||this.legs.set(c,u={x:c.x,y:c.y,phase:c.phase});const d=c.mode==="run"||c.mode==="walk"&&c.time>=0,f=c.mode==="run"||c.kind!=="camel",g=Zd[c.kind],v=Z(Math.hypot(c.x-u.x,c.y-u.y))/((f?g.trotCycle:g.walkCycle)*nu);u.phase=(u.phase+Math.min(v,XM*e))%1,u.x=c.x,u.y=c.y;const m=d?f?Jd+Math.floor(u.phase*5)*2:Math.floor(u.phase*Qd):$M(tf(c)),[p,_]=[Z(c.x),Z(c.y)],M=nu*Math.min(1,.4+c.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(p,this.land.height(p,_),_,-c.angle,M),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:i,tileSize:s}=e.map,r=t.getVisionTeam(),o=ef(e,r),l=t.isFullVisionActive(),c=e.mines.filter(d=>l||((o==null?void 0:o[d.ty*n+d.tx])??0)>ic).slice(0,iu);c.length&&!this.mines.length&&this.buildMines();for(const[d,f]of c.entries()){const[g,v]=[Z((f.tx+.5)*s),Z((f.ty+.5)*s)];this.stand(g,this.land.height(g,v),v,.6,1,this.land.slope(g,v,this.v,1));const m=f.team===r||t.areAllies(r,f.team)||l&&e.isObserver,p=e.players[f.team];for(const _ of this.mines)_.setMatrixAt(d,this.m);this.mines[2].setColorAt(d,new Lt(m?p.color??nf[p.faction].color:"#dc2626"))}for(const d of this.mines)d.count=c.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0,u=0;if(o){const d=f=>o[f]===ic;for(let f=0;f<n*i&&h<su;f++){if(!d(f))continue;const[g,v]=[f%n,Math.floor(f/n)],[m,p]=[Z((g+.5)*s),Z((v+.5)*s)];if(this.danger??(this.danger=this.buildDanger(Z(s))),this.stand(m,this.land.height(m,p)+.12,p,0,1,this.land.slope(m,p,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%Ks!==Ks/2||v%Ks!==Ks/2)continue;const _=this.sprite(this.signs,u++,"sign");_.position.set(Z(g*s),this.land.height(Z(g*s),Z(v*s))+1.7,Z(v*s)),_.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const i=new De(e,new we({color:n,side:ke}),iu);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.scene.add(i),this.mines.push(i)};t(new rs(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new Oe(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new Ke(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new dn(sf(0));e.colorSpace=Me;const n=new De(new Ke(t,t).rotateX(-Math.PI/2),new je({map:e,transparent:!0,depthWrite:!1,opacity:.8}),su);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,i="pakistan"){const s=`${n}_${i}`;let r=this.art.get(s);if(!r){const l=new dn(n==="sign"?rf():n==="glow"?sc.glow():sc.cross(i));l.colorSpace=Me,r=new Yu({map:l,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(r.blending=Ji),this.art.set(s,r)}let o=t[e];return o||(o=t[e]=new kp(r),this.scene.add(o)),o.material=r,o.visible=!0,o}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,i;for(const s of this.art.values())(e=s.map)==null||e.dispose(),s.dispose();const t=this.danger;(i=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||i.dispose()}}const vo=new R(0,1,0);function $M(a){return a<=af+1?22:a<27?25:28}const jn=1.1,kr=1.04,Or=8,ru=2.28,YM=.24*6,au=[[-1.08,-.58],[1.08,.5]],ou=[[0,0]],xo=14,lu=4,_o=16,Mo=48,yo=18,zr=4,cu=new R(0,1,0),Us=new R(.1,.3,1.02);function jM(){const a=new _i,t=new we({color:"#23241f"}),e=new we({color:"#4a4d33"}),n=(i,s,r,o,l=0)=>{const c=new se(i.translate(Us.x+r,Us.y+o,Us.z+l),s);c.castShadow=!0,a.add(c)};return n(new Oe(.42,.13,.09),t,-.12,0),n(new rs(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new Oe(.16,.05,.05),t,-.4,-.02),n(new Oe(.2,.16,.12),e,-.1,-.03,.11),n(new Oe(.05,.3,.05),t,-.1,-.2),n(new Oe(.06,.05,.4),t,-.1,-.33,-.18),a.matrixAutoUpdate=!1,a.visible=!1,a}const hu=3.2,qn=(a,t)=>a.shapes.some(e=>e.part===t),KM=["cobra_atgm_jeep","bofors_flak_truck","technical","zpu_truck","type63_mlrs"],uu=a=>KM.includes(a.defId),ZM={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]},a_kj1:{size:4.5,at:[[10.1,.05,4.9],[9.4,.42,10.3]]},a_y5:{size:3.6,at:[[4.8,-.07,0]]},a_il38:{size:4.5,at:[[13.8,-.25,4.9],[12.8,.02,10.2]]},a_il14:{size:3.9,at:[[7.12,-.55,4]]},a_sunderland:{size:3.9,at:[[7.94,2,3.9],[7.24,2.25,8.2]]},a_otter:{size:3.3,at:[[5.1,-.13,0]]},a_dakota:{size:3.5,at:[[6.62,-.55,2.85]]}},du=48,So=48,Br=a=>a.tier===3&&!!a.defId&&hf(a.defId),JM=2.75;function QM(){const a=document.createElement("canvas");a.width=a.height=128;const t=a.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[i,s]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${s})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-i,n*Math.PI/2+i),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new dn(a);return e.colorSpace=Me,e}class t1{constructor(t,e,n,i,s,r,o){b(this,"seen",new Map);b(this,"houses",new Map);b(this,"hearths",new WeakMap);b(this,"flights",new Map);b(this,"rattle",0);b(this,"hulks",new Map);b(this,"fallen",[]);b(this,"visitors",[]);b(this,"rubble",[]);b(this,"frameNo",0);b(this,"tints",new Map);b(this,"crates",[]);b(this,"chutes");b(this,"loads");b(this,"loadCount",0);b(this,"trenches");b(this,"jeepGun",jM());b(this,"propellers");b(this,"heights",new Map);b(this,"falling",new Map);b(this,"planeNear",null);b(this,"bystanders");b(this,"m",new Pt);b(this,"m2",new Pt);b(this,"q",new nn);b(this,"q2",new nn);b(this,"stand",new jt);b(this,"v",new R);b(this,"w",new R);b(this,"one",new R(1,1,1));b(this,"riding",null);b(this,"hideRidden",!1);b(this,"onShot",null);b(this,"onImpact",null);b(this,"eye",new R);this.scene=e,this.land=n,this.store=i,this.crowd=s,this.fx=r,this.ears=o,this.chutes=new De(new Xs(3.2,14,6,0,Math.PI*2,0,1.25),new we({color:"#c9c7a8",side:2}),40),this.loads=new De(Yr().setAttribute("lode",new sn(new Float32Array(So*2),2)),fl(!1),So),this.trenches=new d_(e,n,t),this.propellers=new De(new Ke(1,1).rotateY(Math.PI/2),new je({map:QM(),transparent:!0,depthWrite:!1,side:2}),du);for(const l of[this.chutes,this.propellers,this.loads])l.count=0,l.frustumCulled=!1,l.receiveShadow=!0,e.add(l);e.add(this.jeepGun),this.bystanders=new qM(e,n,i,s,(l,c)=>this.takeFallen(l,c),r,l=>this.fireAt(l))}tint(t,e){var s;const n=((s=t.state.players[e])==null?void 0:s.color)??"#8a8a7a";let i=this.tints.get(n);return i||this.tints.set(n,i=fd(n)),i}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!of(e,n)}frame(t,e){this.frameNo++,Yi.van=Pe,Yi.update(t.state),this.takeEvents(t),this.trenches.update(t),this.loadCount=0;for(const n of t.state.units)this.shows(t,n)&&this.drawUnit(t,n,e);this.loads.count=this.loadCount,this.loadCount&&(this.loads.instanceMatrix.needsUpdate=this.loads.geometry.attributes.lode.needsUpdate=!0),this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,n=>this.tint(t,n),Is);for(const n of t.state.smokeClouds??[]){if(Math.random()>e*9)continue;const[i,s]=[Z(n.x)+F(-.7,.7)*Z(n.radius),Z(n.y)+F(-.7,.7)*Z(n.radius)];this.fx.puff("puffw",this.v.set(i,this.land.height(i,s)+1.4,s),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear(),this.falling.clear()}drawUnit(t,e,n){const i=Is(e),[s,r]=[Z(e.x),Z(e.y)];let o=this.seen.get(e.id);(!o||Math.hypot(o.at.x-s,o.at.z-r)>12)&&(o={id:e.id,unit:e,x:s,y:this.land.height(s,r),z:r,heading:-e.angle,up:this.land.slope(s,r,new R),speed:0,run:new R(F(0,5),F(0,5),0),turret:Ne(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,wet:!1,wake:0,noise:0,at:{x:s,z:r},out:{x:0,z:0,speed:0},model:i,man:i.startsWith("s_"),matrix:new Pt,frame:0,alt:0,dug:0},this.seen.set(e.id,o)),o.unit=e,o.frame=this.frameNo;const l=this.store.get(i);o.man?this.drawMen(t,e,o,l,s,r,n):this.drawVehicle(t,e,o,l,s,r,n)}drawMen(t,e,n,i,s,r,o){n.speed=Math.hypot(s-n.x,r-n.z),(n.wake-=n.speed)<0&&(n.wake=.95,n.wet=this.land.wet(s,r)>.02,n.wet&&this.fx.water.step(s+F(-.3,.3),r+F(-.3,.3))),n.x=s,n.z=r,n.heading=-e.angle;const l=Math.hypot(e.vx,e.vy)>4,c=this.trenches.place(s,r,n.heading,l,0,this.stand),h=o>0?1-Math.exp(-o*5):0;if(n.alt+=(((c==null?void 0:c.z)??0)-n.alt)*h,n.y=this.land.height(s,r)-n.alt,!i)return;const u=e.defId==="rifleman",d=this.tint(t,e.team),f=this.land.closed(s,r)?0:1;for(const[g,[v,m]]of(u?au:ou).entries()){let p=this.pose(e,l,g,u,i),[_,M]=[s+v*f,r+m*f];const x=c&&this.trenches.place(s,r,n.heading,l,u?g*2-1:0,this.stand);x?(n.dug=Math.min(1,n.dug+o*1.8),[_,M]=[_+(x.x-_)*n.dug,M+(x.y-M)*n.dug],l||(p=/fire$/.test(p)&&qn(i,"fire")?"fire":qn(i,"aim")?"aim":"idle")):n.dug=0;const T=n.heading-(p==="idle"?g*.7:0);this.m.makeRotationY(T).scale(this.w.setScalar(kr)).setPosition(_,this.land.height(_,M)-n.alt-(l?0:.02),M),this.crowd.man(i,p,this.m,d)}}pose(t,e,n,i,s){var u;if(e&&t.recoil<.25){const d=t.walkPhase/(YM*ru*kr)+n*.5;return`run${Math.floor((d-Math.floor(d))*Or)%Or}`}const r=((u=We[t.defId])==null?void 0:u.reloadTime)||1,o=dt(t.cooldown/r,0,1),l=t.cooldown<=0;if((t.stillFor??0)>=1&&qn(s,"prone"))return!l&&1-o<.3&&qn(s,"pronefire")?"pronefire":"prone";if(l)return"idle";const h=1-(i&&n===0?o>.5?o-.5:o+.5:o)<.25;return i&&n===1&&qn(s,"kneel")?h&&qn(s,"kneelfire")?"kneelfire":"kneel":h&&qn(s,"fire")?"fire":qn(s,"aim")?"aim":"idle"}drawVehicle(t,e,n,i,s,r,o){var f;const l=o>0?1-Math.exp(-o*16):0,c={x:n.x,z:n.z,heading:n.heading},h=e.driven,u=!!((f=We[e.defId])!=null&&f.amphibious);if(MM(n.out,this.land,s,r,s-n.at.x,r-n.at.z,n.heading,h&&!u?h.gas:0,n.speed,o),n.at.x=s,n.at.z=r,n.x+=(s+n.out.x-n.x)*l,n.z+=(r+n.out.z-n.z)*l,n.heading+=Ne(-e.angle-n.heading)*l,n.y=this.land.under(n.x,n.z)-(u?dt(this.land.wet(n.x,n.z)-.45,0,.45):0),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,o>0?1-Math.exp(-o*7):0).normalize(),o>0){const g=(n.x-c.x)*Math.cos(n.heading)-(n.z-c.z)*Math.sin(n.heading),v=Ne(n.heading-c.heading);n.speed+=(g/o-n.speed)*(1-Math.exp(-o*9));const m=uu(e),p=m?0:v*1.4;n.run.x=(n.run.x+(g-p)/jn)%9e3,n.run.y=(n.run.y+(g+p)/jn)%9e3;const _=m&&Math.abs(n.speed)>.5?dt(v/o*2.6/n.speed,-.55,.55):0;n.run.z+=(_-n.run.z)*(1-Math.exp(-o*8));let M=Ne(-e.turretAngle+e.angle);if(h&&(n.out.x||n.out.z)){const[A,C]=[Z(h.x),Z(h.y)];Math.hypot(A-s,C-r)>8&&(M=Ne(M+Math.atan2(C-r,A-s)-Math.atan2(C-r-n.out.z,A-s-n.out.x)))}n.turret=sd(n.turret,M,Math.max(1.2,Math.abs(Ne(M-n.turret))*10)*o);const x=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(x-n.barrel)*(1-Math.exp(-o*6)),n.kick=Math.max(0,e.recoil||0),this.land.press(n.x,n.z);const T=this.fx.water.wade(n,o);T>0&&this.ears.splash(this.v.set(n.x,n.y,n.z),T),Math.abs(n.speed)>1.5&&!n.wet&&(n.dust-=o)<0&&(n.dust=.26,this.v.set(n.x-Math.cos(n.heading)*3.2,n.y+.6,n.z+Math.sin(n.heading)*3.2),t.state.weather==="monsoon"?this.fx.water.puddle(this.v,n.speed,n.heading):this.fx.puff("puffw",this.v,2.3,2.6,1.8,.5,.34))}if(this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,jn),e.defId==="harvester"&&this.showLoad(t,e,n,o),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!i||e.id===this.riding&&this.hideRidden)return;const d=1-e.hp/e.maxHp;if(this.crowd.put(i,n.matrix,jn,{tint:this.tint(t,e.team),burnt:Math.max(0,d-.4)*.5,turret:n.turret,barrel:n.barrel,kick:n.kick*.36,run:n.run}),d>.5&&d<=.65&&Math.random()<o*2&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*d),d>.65){const g=-.9*jn,v=Yi.fires.get(e.id),m=(v&&(v.wet||v.out)?v.heat:1)*(e.id===this.riding?.35:1),p=d>.78?.5+(d-.78)*2.5:0;m>.1&&this.fx.tend(`u${e.id}`,this.v.set(n.x+Math.cos(n.heading)*g,n.y+1.7,n.z-Math.sin(n.heading)*g),p*m,(4+(d-.65)*12)*m)}}showLoad(t,e,n,i){var u;const{map:s}=t.state,r=Math.floor(e.y/s.tileSize)*s.width+Math.floor(e.x/s.tileSize),o=dt(e.oreCarried/(((u=We[e.defId])==null?void 0:u.harvestCapacity)??700),0,1);if(o>0&&this.loadCount<So){const d=this.loads.geometry.attributes.lode;this.loads.setMatrixAt(this.loadCount,this.m.makeScale(4.5,1.1+2.1*o,2.45).setPosition(-1.35,1.72+.4*o,0).premultiply(n.matrix)),d.setXY(this.loadCount++,.9,e.id%13)}if(e.order!=="harvest"||e.path.length>0||s.tiles[r]!=="ore"||s.oreAmount[r]<=0)return;const l=this.v.set(n.x,n.y,n.z).distanceTo(this.eye);if(l>170)return;const c=(d,f,g,v)=>v.set(d,f,g).applyMatrix4(n.matrix),h=l<70?1:.4;if(Math.random()<i*15*h){const d=F(-1.1,1.1),f=c(F(3.5,4),.5,d,this.v);this.fx.toss(f,c(F(-2.8,0),2.5,d*.6,this.w),F(1.15,1.35),Math.random()<.6)}Math.random()<i*5*h&&this.fx.toss(c(F(-3,0),2.7,1.2*(Math.random()<.5?1:-1),this.v),c(F(-3,0),.2,F(2,2.9)*Math.sign(Math.random()-.5),this.w),.75,Math.random()<.5),Math.random()<i*9*h&&this.fx.puff("puffe",c(F(2.6,4.6),.8,F(-1.7,1.7),this.v),F(2,3),F(2,3.2),1.9,.8,.6),Math.random()<i*3*h&&this.fx.puff("puffe",c(F(-2.6,-.5),2.9,F(-.8,.8),this.v),1.6,2.2,1.8,.7,.5)}throwAbout(t,e){const n=this.rattle,i=new ze(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new Pt().makeRotationFromEuler(i).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,i,s,r,o){return this.q.setFromUnitVectors(cu,r),this.q2.setFromAxisAngle(cu,s),t.compose(this.w.set(e,n,i),this.q.multiply(this.q2),this.one.setScalar(o))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(i=>i.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n){const i=this.store.get(t.model);if(t.man||!i)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+((t.unit.stillFor??0)>=1&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const s=i.shapes.find(h=>h.part==="turret"),r=i.shapes.find(h=>h.part==="barrel"),o=r??s;if(!s||!o)return e.set(t.x,t.y+1.6,t.z);const l=e1(o);this.m.makeRotationY(t.turret).setPosition(s.at).premultiply(t.matrix);const c=r?this.m.multiply(new Pt().makeRotationZ(t.barrel).setPosition(r.at)):this.m;return e.copy(l).applyMatrix4(c),n==null||n.set(l.x-1,l.y,l.z).applyMatrix4(c).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,i;rc.update(t.state);for(const s of[...rc.list,...t.state.wrecks]){const r=this.hulks.get(s.id);if(r){r.last=this.frameNo,r.life=Math.max(lu,s.life);continue}const o=s.maxLife-s.life<1;let l=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-s.x,g.unit.y-s.y)<2&&(l=g);const c=!!((e=s.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),s.kept.team);if(!l&&!c&&!t.isPointInSight(s.x,s.y))continue;const[h,u]=[Z(s.x)+((l==null?void 0:l.out.x)??0),Z(s.y)+((l==null?void 0:l.out.z)??0)],d={seen:{x:h,z:u,heading:(l==null?void 0:l.heading)??-s.angle,model:(l==null?void 0:l.model)??this.guess(s),tint:l||s.kept?this.tint(t,(l==null?void 0:l.unit.team)??s.kept.team):new jt(.3,.3,.25,0),turret:(l==null?void 0:l.turret)??.4},loose:null,last:this.frameNo,life:Math.max(lu,s.life),general:!!((n=s.kept)!=null&&n.general),known:c,kept:!!s.kept,burnt:o?0:Mo};if(this.hulks.set(s.id,d),l&&this.seen.delete(l.id),!o)continue;const f=new R(h,this.land.height(h,u),u);this.fx.destroy(f,(g,v)=>this.ears.explosion(g,v)),(i=this.store.get(d.seen.model))!=null&&i.shapes.some(g=>g.part==="barrel")&&(d.loose={y:0,v:F(12,16),turn:0,spin:F(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&Zs[t.kept.defId])return Zs[t.kept.defId];const e=Object.values(We).find(n=>n.visualType===t.visualType&&Zs[n.id]);return Zs[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,i,s;for(const[r,o]of this.hulks){if(o.last!==this.frameNo){this.hulks.delete(r);continue}const{x:l,z:c,heading:h,model:u,tint:d,turret:f}=o.seen;if(!o.known&&!t.isPointInSight(l*te,c*te))continue;o.known=!0;const g=this.land.height(l,c);let v=null;const m=o.loose;if(m){if(!m.rests){m.v-=9.8*e,m.y+=m.v*e,m.turn+=m.spin*e,m.out+=e;const x=((i=(n=this.store.get(u))==null?void 0:n.shapes.find(A=>A.part==="turret"))==null?void 0:i.at.y)??1.4,T=m.out>1.35?.45-x:-.25;m.y<T?(m.rests=!0,m.y=T,this.fx.shake(this.v.set(l,g,c),1.1)):(m.trail-=e)<0&&m.out<2.4&&(m.trail=.05,this.fx.film("fire",this.v.set(l,g+1.6+m.y,c),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const _=m.rests?new ze(.35,1,.22):new ze(m.turn,0,m.turn*.5);v=new Pt().makeTranslation(m.side*m.out*.9,m.y,m.out*1.5);const M=(s=this.store.get(u))==null?void 0:s.shapes.find(x=>x.part==="turret");if(M){const x=M.at;v.multiply(new Pt().makeTranslation(x.x,x.y,x.z)).multiply(new Pt().makeRotationFromEuler(_)).multiply(new Pt().makeTranslation(-x.x,-x.y,-x.z))}}const p=this.store.get(u);p&&this.crowd.put(p,this.place(this.m.clone(),l,g,c,h,this.land.slope(l,c,this.v,2),jn),jn,{tint:d,burnt:1,turret:f,barrel:-.06,loose:v}),o.burnt+=e,o.burnt<Mo?this.fx.tend(`w${r}`,this.v.set(l,g+1.6,c),1.8*(1-.75*Dt(o.burnt,yo*.5,yo*1.6)),19-9*Dt(o.burnt,yo,Mo)):o.life>5&&this.fx.tend(`w${r}`,this.v.set(l,g+1.4,c),0,o.kept&&o.life<11?4:7)}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo||(this.seen.delete(n.id),!n.man||n.unit.hp>0))continue;const i=lf(n.unit,t.state);if(i){const r={x:Z(i.x),z:Z(i.y)},o=Math.max(.5,Math.hypot(r.x-n.x,r.z-n.z)-Z(i.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(r.z-n.z),r.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:r,far:o});continue}const s=n.unit.defId==="rifleman"?au:ou;for(const[r,o]of s)this.fallen.push({x:n.x+r,z:n.z+o,heading:n.heading+F(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:e});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(i=>Math.hypot(i.x-t,i.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){const e=t.state.elapsedTime;this.visitors=this.visitors.filter(n=>e>=n.since&&(e-n.since)*hu<n.far);for(const n of this.visitors){const i=this.store.get(n.model),s=(e-n.since)*hu,[r,o]=[n.x+Math.cos(n.heading)*s,n.z-Math.sin(n.heading)*s];this.m.makeRotationY(n.heading).scale(this.w.setScalar(kr)).setPosition(r,this.land.height(r,o),o),i&&this.crowd.man(i,`run${Math.floor(s/(ru*kr)*Or)%Or}`,this.m,n.tint)}this.fallen=this.fallen.filter(n=>e-n.since<xo&&e>=n.since);for(const n of this.fallen){const i=this.store.get(n.model);if(!i)continue;const s=e-n.since,r=this.land.height(n.x,n.z)-Dt(s,xo-3,xo)*.6-this.trenches.depth(n.x,n.z);this.m.makeRotationY(n.heading).setPosition(n.x,r,n.z),this.crowd.man(i,s<.22?"fall0":"fall1",this.m,n.tint)}}drawBuildings(t,e){for(const i of t.state.buildings)this.showsBuilding(t,i)&&this.drawBuilding(t,i,e);for(const i of t.getRememberedBuildings()){this.land.level(i.tileX,i.tileY,i.tileW,i.tileH);const s=this.store.get(ac(i));if(!s)continue;const r=this.buildingScale(i);this.crowd.put(s,this.standBuilding(this.m,i,r),r,{tint:this.tint(t,i.team),turret:-i.turretAngle},58,58)}for(const[i,s]of this.houses){if(s.frame===this.frameNo||(this.houses.delete(i),s.b.hp>0))continue;const r=new R().setFromMatrixPosition(s.at);this.rubble.push({model:s.model,at:s.at.clone(),scale:s.scale,tint:s.tint,p:r,wide:5*s.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(r,(o,l)=>this.ears.explosion(o,l));for(let o=0;o<4;o++){const[l,c]=[r.x+F(-.75,.75)*4*s.scale,r.z+F(-.75,.75)*4*s.scale];this.fx.burn(new R(l,this.land.height(l,c),c),F(.9,1.6)*s.scale**.5,F(18,42),o<2?F(13,19):6)}}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(i=>n-i.since<_o&&n>=i.since);for(const i of this.rubble){const s=n-i.since,r=this.store.get(i.model),o=Dt(s,0,4.5)*.72+Dt(s,_o-4,_o)*.4;if(r&&(this.m.copy(i.at).multiply(new Pt().makeRotationZ(Dt(s,0,4)*.05)),this.m.elements[13]-=o*r.height*i.scale,this.crowd.put(r,this.m,i.scale,{tint:i.tint,burnt:.9},58,58)),s<3.6&&(i.next-=e)<0){i.next=.42;const l=this.v.set(i.p.x+F(-.8,.8)*i.wide,i.p.y+F(1,4),i.p.z+F(-.8,.8)*i.wide).clone();this.fx.film("blast",l,F(9,17)),this.fx.light(l,800),this.fx.scatter(l,12,9,!0),this.ears.explosion(l,1.8),this.fx.shake(l,1),Math.random()<.4&&this.fx.burn(l.setY(i.p.y+.6),F(1,1.8),F(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:Br(t)?2/3:1)}standBuilding(t,e,n,i=0){const[s,r]=[Z(e.x),Z(e.y)],o=(Br(e)?6:4)*n;let l=-1/0;for(let h=0;h<9;h++)l=Math.max(l,this.land.height(s+(h%3-1)*o,r+(Math.floor(h/3)-1)*o));const c=Br(e)?JM*n:0;return t.makeScale(n,n,n).setPosition(s+c,l+.02-i,r+c)}hearthsOf(t){let e=this.hearths.get(t);if(e)return e;e=[],this.hearths.set(t,e);const i=(t.shapes.find(h=>h.detail===0&&h.part==="hull")??t.shapes[0]).geometry.attributes.position,s=[];for(let h=0,u=Math.max(1,Math.floor(i.count/900));h<i.count;h+=u){const d=new R().fromBufferAttribute(i,h);d.y>.9&&s.push(d)}if(!s.length)return e;const r=s.map(h=>h.y).sort((h,u)=>h-u),o=r[Math.floor(r.length*.65)],l=s.filter(h=>h.y<=o&&h.y>o*.3);let c=l.reduce((h,u)=>u.y>h.y?u:h,l[0]);for(;c&&e.length<zr;){e.push(c);const h=u=>Math.min(...e.map(d=>d.distanceToSquared(u)));c=l.reduce((u,d)=>h(d)>h(u)?d:u,l[0])}return e}fireAt(t){var l;const e=this.seen.get(t);if(e)return new R(e.x,e.y+1.5,e.z);const n=this.houses.get(t),i=n&&this.store.get(n.model);if(!n||!i)return null;const s=this.hearthsOf(i),r=Math.ceil((((l=Yi.fires.get(t))==null?void 0:l.heat)??0)*zr),o=s[dt(r-1,0,s.length-1)];return o?o.clone().applyMatrix4(n.at):null}drawBuilding(t,e,n){const i=ac(e),s=this.store.get(i);let r=this.houses.get(e.id);r||this.land.level(e.tileX,e.tileY,e.tileW,e.tileH),r||this.houses.set(e.id,r={b:e,model:i,at:new Pt,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),r.frame=this.frameNo,r.b=e,r.model=i,r.tint=this.tint(t,e.team),r.scale=this.buildingScale(e);const o=e.underConstruction?dt(e.constructionProgress??0,0,1):1;if(this.standBuilding(r.at,e,r.scale,s?(1-o)*s.height*r.scale*.94:0),!s)return;const l=1-e.hp/e.maxHp;this.crowd.put(s,r.at,r.scale,{tint:r.tint,burnt:e.underConstruction?0:Math.max(0,l-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const c=Yi.fires.get(e.id),h=(c==null?void 0:c.heat)??0,u=c?this.hearthsOf(s):[];for(let g=0;g<Math.min(u.length,Math.ceil(h*zr));g++){const v=dt(h*zr-g,0,1);this.fx.tend(`b${e.id}_${g}`,this.w.copy(u[g]).applyMatrix4(r.at),(.3+.5*v+.7*h)*r.scale**.5,g%2?0:(6+9*h)*r.scale**.5)}const d=this.v.set(Z(e.x),r.at.elements[13],Z(e.y));if((r.smoke-=n)>0)return;r.smoke=.35;const f=(Br(e)?6:4)*r.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",d.set(d.x+F(-1,1)*f,this.land.height(d.x,d.z)+.8,d.z+F(-1,1)*f),2.4,2.4,1.6,.7,.4);else if(c&&u.length){const g=this.w.copy(u[Math.floor(F(0,u.length))]).applyMatrix4(r.at);c.steam>.05?this.fx.puff("puffw",g,2,3.4,2,1.9,.2+.4*c.steam):h<.05&&l>.35&&this.fx.puff("puffk",g,1.4,5,3,2,.22)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(oc(e.owner===-1?null:e.faction))??this.store.get(oc(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(Z(e.x),Z(e.y),Z(e.radius)*2)}drawShots(t,e){const{state:n}=t;for(const i of n.projectiles){let s=this.flights.get(i.id);if(!s){const l=t.isPointInSight(i.startX,i.startY)||t.isPointInSight(i.targetX,i.targetY);s=this.launch(t,i,l),this.flights.set(i.id,s)}s.frame=this.frameNo,s.p=i;const r=s.streak,o=Math.hypot(i.targetX-i.x,i.targetY-i.y);r.way=Math.max(r.way,dt(1-o/Math.max(1,o+Math.hypot(i.x-i.startX,i.y-i.startY)),0,.995)),i.targetEntityId!==null&&i.damageType!=="artillery"&&this.target(t,i,r.to),s.heard&&i.damageType!=="bullet"&&i.damageType!=="shell"&&(s.smoke-=e)<0&&(s.smoke=.03,i.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(r,r.way,this.v),.7,1.4,2.4,.3,.5))}for(const[i,s]of this.flights)s.frame!==this.frameNo&&(this.flights.delete(i),s.streak.way=1,s.heard&&this.land_(t,s))}target(t,e,n){let[i,s]=[Z(e.targetX),Z(e.targetY)],r=.1;if(e.targetPlaneId)r=38;else if(e.targetEntityId!==null){const o=this.seen.get(e.targetEntityId);o&&([i,s]=[i+o.out.x,s+o.out.z]),r=o?o.man?o.alt>.3?1.5:1:1.5:t.state.buildings.some(l=>l.id===e.targetEntityId)?2.6:.1}return n.set(i,this.land.height(i,s)+r,s)}launch(t,e,n){var u;const i=e._shooterId,s=i!==void 0?this.seen.get(i)??null:null,r=new R;if(s){const d=this.w;if(this.muzzle(s,r,d),e.damageType==="bullet"&&!s.man){const f=uu(s.unit)&&this.turretOf(s);f?r.copy(Us).setX(Us.x+.62).applyMatrix4(f):r.addScaledVector(d,-2.1).add(this.v.set(-d.z,0,d.x).multiplyScalar(.42))}}else{const[d,f]=[Z(e.startX),Z(e.startY)];r.set(d,this.land.height(d,f)+2.4,f)}const o=this.target(t,e,new R);e.damageType==="bullet"&&o.add(this.v.set(F(-.4,.4),F(-.4,.4),F(-.4,.4)));const l={from:r,to:o,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?r.distanceTo(o)*.24:r.distanceTo(o)*.012,after:0},c={p:e,streak:l,smoke:0,frame:this.frameNo,heard:n};if(!n)return c;this.fx.streaks.push(l);const h=s!==null&&s.id===this.riding;if(e.damageType==="bullet")this.fx.film("muzzle",r,h?.42:.9,.3),this.ears.rifle(r,h);else{const d=!(s!=null&&s.man);this.fx.film("muzzle",r,e.damageType==="atgm"&&d?2.6:d?5.4:2),this.fx.puff("puffw",r,d?2.4:1.4,2.2,2,.5,.5),this.fx.light(r,d?260:90),d&&e.damageType==="atgm"?this.ears.rocket(r,h):d?this.ears.cannon(r,h):this.ears.explosion(r,.7),this.fx.shake(r,d?.9:.3),d&&!h&&this.fx.puff("puffw",this.v.set(r.x,this.land.height(r.x,r.z)+.4,r.z),3,2,1.6,.4,.35)}return(u=this.onShot)==null||u.call(this,e,s,r),c}land_(t,e){var o,l;const{p:n,streak:i}=e,s=i.to;(o=this.onImpact)==null||o.call(this,n,s);const r=n.targetEntityId!==null&&!((l=this.seen.get(n.targetEntityId))!=null&&l.man)&&s.y-this.land.height(s.x,s.z)>.8;if(n.damageType==="bullet"){const c=dt(s.distanceTo(this.eye)/55,.8,2.6);if(r){this.fx.film("hit",s,1.3*c,.35);for(let h=0;h<3;h++)this.fx.spark(s)}else this.land.wet(s.x,s.z)>.05&&s.y<Re+.4?this.fx.water.drop(s,.5*c):this.fx.film("dust",this.v.set(s.x,s.y+.3*c,s.z),1.5*c,.55);return}n.targetPlaneId?(this.fx.film("blast",s,7),this.ears.explosion(s,.9)):r&&n.damageType!=="artillery"?(this.fx.strike(s,7),this.ears.explosion(s,1.3)):(this.land.wet(s.x,s.z)>.05&&this.ears.splash(s,n.damageType==="artillery"?1.6:1),this.fx.burst(s.setY(this.land.height(s.x,s.z)),n.damageType==="artillery"),this.ears.explosion(s,n.damageType==="artillery"?2:1.5)),this.fx.shake(s,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*Dt(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;this.planeNear=null;for(const i of this.heights.keys())t.state.airstrikes.some(s=>s.id===i)||this.heights.delete(i);for(const[i,s]of this.falling)t.state.airstrikes.some(r=>r.id===i)||(this.falling.delete(i),!(this.land.wet(s.x,s.z)<=.05)&&(this.fx.water.hit(s,2.2),this.ears.splash(s,2)));for(const i of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),i.team)&&!t.isPointInSight(i.x,i.y))continue;const s=i.kind==="recon"||i.shotDownAs==="recon"?"recon":i.kind==="transport"||i.shotDownAs==="paradrop"?"transport":"strike",r=cf[i.faction][s],o=this.store.get(r),[l,c]=[Z(i.x),Z(i.y)],h=i.kind==="falling";h&&this.falling.set(i.id,new R(l,this.land.height(l,c),c));const u=t.state.elapsedTime+i.id*1.7,d=ZM[r],f=this.land.height(l,c),g=this.heights.get(i.id)??f,v=h?f:g+(f-g)*(1-Math.exp(-e*.5));this.heights.set(i.id,v);const m=v+this.planeHeight(i)+(d&&!h?Math.sin(u*.7)*.9:0),p=d?Math.sin(u*.5)*.09:0;if(o){const _=h?-.45:0;this.m.makeRotationY(-i.angle).multiply(new Pt().makeRotationZ(_)).multiply(new Pt().makeRotationX(h?(i.fallTime??0)*2.2:p)).setPosition(l,m,c),this.crowd.put(o,this.m,1,{tint:this.tint(t,i.team),burnt:h?.5:0},150,40);for(const[M,x,T]of(d==null?void 0:d.at)??[])for(const A of T?[T,-T]:[0]){if(n>=du)break;this.m2.makeRotationX(u*(h?5:17)+T).scale(this.w.setScalar(d.size)).setPosition(M,x,A).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}d&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(l,m,c))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(l,m,c),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[i,s]=[Z(n.x),Z(n.y)],r=this.land.height(i,s)+Z(n.altitude)*1.6,o=Math.sin(n.swayPhase)*.16;this.m.makeRotationZ(o).setPosition(i,r+3.4,s),this.chutes.setMatrixAt(e++,this.m);const l=this.store.get(Is(n));this.m.makeRotationZ(o).setPosition(i,r,s),l&&this.crowd.man(l,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new se(new Oe(1.5,1.1,1.1),new we({color:new Lt("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,i]of this.crates.entries()){const s=e[n];if(i.visible=!!s&&t.isPointInSight(s.x,s.y),!s)continue;const[r,o]=[Z(s.x),Z(s.y)];i.position.set(r,this.land.height(r,o)+.55,o),i.rotation.y=s.id}}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.id===this.riding)continue;const i=Math.hypot(n.x-t.x,n.z-t.z);i<90&&(!e||i<e.far)&&(e={far:i,speed:Math.abs(n.speed)})}return e}}const fu=new WeakMap;function e1(a){let t=fu.get(a);if(!t){a.geometry.computeBoundingBox();const{min:e,max:n}=a.geometry.boundingBox;t=new R(n.x,a.part==="barrel"?0:(e.y+n.y)*.6,0),fu.set(a,t)}return t}const n1=new R(-.35,1.98,.42),pu=5,i1=.015,wo=90,s1=60,r1=16,Hr=600,a1=1.5,o1=6,l1=new R(-.2,1.555,-.36),mu=new R(-.32,2.62,-.36),c1=new jt(1,1,1,0),gu=new R(0,1,0),vu=330,h1=1.5,u1=2.2,xu=30,_u=3,d1=.25,f1=6e4,p1=12,m1=15,Mu=1.7,Ce=a=>`<kbd>${a}</kbd>`,_l="cobra_atgm_jeep",Ml={[_l]:{it:"Jeep",gun:"Launcher",fire:"Fire a missile"},technical:{it:"Truck",gun:"Gun",fire:"Fire the gun"},zpu_truck:{it:"Truck",gun:"Gun",fire:"Fire the gun"},type63_mlrs:{it:"Truck",gun:"Launcher",fire:"Fire the rockets"},delta_mortar_carrier:{it:"Carrier",gun:"Mortar",fire:"Fire the mortar"}},Vr=(a,t="")=>{const e=Ml[t];return e?a.replace(/Fire the cannon/,e.fire).replace(/cannon/g,e.gun.toLowerCase()).replace(/Cannon/g,e.gun).replace(/^Tank$/,e.it):a},g1=[["","Press car","car"],["","Tank","tank"],[`${Ce("↑")} ${Ce("↓")}`,"Drive forward and back","both"],[`${Ce("←")} ${Ce("→")}`,"Turn left and right","both"],["","(W A S D do the same)","both"],["Move the mouse","Move the cannon","tank"],[`Left click, ${Ce("Space")}`,"Fire the cannon","tank"],["Right click","Lock the cannon on an enemy, or let go","tank"],["Hold right click","Look around, the cannon stays","tank"],[Ce("F"),"Fire the machine gun (hold)","tank"],[Ce("X"),"Turn the cannon to the front","tank"],[Ce("Shift"),"Gun sight, closer view","tank"],["Drag the mouse","Look around","car"],["Click the small map","The car drives there by itself","car"],[Ce("C"),"Camera: zoom in, follow a unit","car"],["","Command","both"],["Click your troops","Select them (Shift: add more)","car"],[`${Ce("1")} ${Ce("2")}`,"Select all tanks, all soldiers","both"],["Click the ground","Send them there","car"],["Click an enemy","Attack it","car"],[Ce("E"),"Send them where you aim","tank"],["","View","both"],[Ce("V"),"Inside or from behind","both"],["Mouse wheel","Zoom","both"],[Ce("H"),"Hide or show all buttons","both"],[Ce("F9"),"Pictures per second","both"],[`${Ce("Esc")} ${Ce("Esc")}`,"Back to the map","both"]];class M1{constructor(t){b(this,"root",null);b(this,"renderer");b(this,"scene");b(this,"cam");b(this,"sun");b(this,"land");b(this,"store");b(this,"crowd");b(this,"fx");b(this,"ears");b(this,"war");b(this,"car");b(this,"map");b(this,"cabin",null);b(this,"marks");b(this,"sim",null);b(this,"ready",!1);b(this,"ride",{kind:"car"});b(this,"seat","in");b(this,"yaw",0);b(this,"yawTo",0);b(this,"pitch",-.08);b(this,"pitchTo",-.08);b(this,"fov",66);b(this,"fovTo",66);b(this,"closeUp",!1);b(this,"keys",new Set);b(this,"touch",null);b(this,"packUp",0);b(this,"trigger",!1);b(this,"pointer",{x:0,y:0,id:-1,moved:0,down:!1});b(this,"held",!1);b(this,"gun",{fire:!1,mg:!1});b(this,"driving",!1);b(this,"lastDrive","");b(this,"driveAt",0);b(this,"sight",{p:new R,target:null});b(this,"locked",null);b(this,"glance",null);b(this,"bumps",0);b(this,"filming",!1);b(this,"follows",null);b(this,"hull",0);b(this,"loose",!1);b(this,"cursor",null);b(this,"kick",0);b(this,"health",{id:-1,hp:0});b(this,"plates",[]);b(this,"backPlates",[]);b(this,"weather");b(this,"clouds",null);b(this,"dip",0);b(this,"wasSpeed",0);b(this,"bars");b(this,"points");b(this,"shade",new Lt);b(this,"clear",new Map);b(this,"lostSince",0);b(this,"backs",new Map);b(this,"lastTime",0);b(this,"clock",0);b(this,"ratio",1);b(this,"pacer");b(this,"pacedAt",0);b(this,"pacedFor",vn.mode);b(this,"gpu");b(this,"noteUntil",0);b(this,"endedAt",0);b(this,"resting",!1);b(this,"glide",1);b(this,"leaving",!1);b(this,"visit",0);b(this,"byMap",!1);b(this,"from",{at:new R,turn:new nn,fov:66,x:0,z:0});b(this,"fell",null);b(this,"escAt",-99);b(this,"lockTries",0);b(this,"showKeys",!0);b(this,"ray",new Ju);b(this,"v",new R);b(this,"m",new Pt);b(this,"stop",new AbortController);b(this,"fps",60);b(this,"finishes",!1);b(this,"finish",null);b(this,"grass",null);b(this,"onTrial",!1);b(this,"warm",!1);b(this,"crawls",0);b(this,"tooSlow",!1);b(this,"flags",[]);b(this,"plateArt",[!1,!0].map(t=>{const e=new dn(yf(6,t));return e.colorSpace=Me,e}));this.host=t}get isOpen(){return this.root!==null}get isReady(){return this.ready}get isAwake(){return this.ready&&!this.resting}get showsMap(){return this.byMap&&this.glide<.6}shows(t){return!this.root||this.sim===t}async open(t,e=null){this.sim=t;const n=document.createElement("div");n.id="view3d",n.innerHTML=`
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
      <div class="v-arms" hidden><b class="v-name"></b><span class="v-health"></span><div class="v-meter armour"><i></i></div><span class="v-gun">Cannon</span><div class="v-meter load"><i></i></div></div>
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
      <div class="v-finder" hidden><i></i><i></i><i></i><i></i><span></span></div>
      <div class="v-note" role="status" hidden></div>
      <div class="v-load"><h2>${this.onTrial?"Speed test":"Going to the front"}</h2><p>${this.onTrial?"Loading a battlefield, then drawing it at every level":"Loading the battlefield in 3D"}</p><div class="v-meter"><i style="transform:scaleX(0)"></i></div></div>`,document.body.appendChild(n),this.root=n;const i=this.$(".v-picture");mM(),this.renderer=new zx({canvas:i,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Au,this.gpu=new uf(this.renderer.getContext()),this.marks=this.$(".v-marks").getContext("2d"),this.scene=new Fp,this.cam=new en(66,1,.12,1700),this.sun=new tm,this.weather=new Wx(t.state.weather,this.scene,this.sun,t.state.map.theme),this.scene.fog=new Dl(ii,this.weather.density),this.clouds=zl.for(t.state,this.scene),Object.assign(this.sun.shadow.camera,{near:10,far:330}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.store=new hM,this.crowd=new Hx(this.scene),this.land=new b_(this.scene,this.store,t.state),this.fx=new F_(this.scene,this.land),this.ears=new pM,this.war=new t1(t,this.scene,this.land,this.store,this.crowd,this.fx,this.ears),this.car=new SM(this.land);const s=new ae;s.setAttribute("position",new Xt([-10,12,0,0,-3,0,10,12,0,-7,10,.3,0,0,.3,7,10,.3],3)),s.setAttribute("color",new Xt([...Array(3).fill([.01,.015,.005]),...Array(3).fill([.33,.76,.045])].flat(),3)),this.bars=new De(new Ke(1,1),new je({fog:!1,toneMapped:!1}),Hr),this.points=new De(s,new je({vertexColors:!0,fog:!1,toneMapped:!1,side:ke}),Hr);for(const c of[this.bars,this.points])c.frustumCulled=!1,c.count=0,this.scene.add(c);this.map=new J_(this.$(".v-map")),this.listen(n,i),Fs()&&this.listenToFingers(n,i),this.startPacing();const r=[this.fx.build(this.store),this.land.build(),...df(t,c=>t.isBuildingInSight(c)).map(c=>this.store.load(c))];let o=0;const l=n.querySelector(".v-load .v-meter i");await Promise.all(r.map(c=>c.then(()=>void(l.style.transform=`scaleX(${++o/r.length})`)))),this.root&&(this.fitCabin(),this.useStep(),!this.onTrial&&(!this.touch&&vn.mode==="auto"&&ga()===null&&await this.findStep(t,e),this.root&&(this.ready=!0,n.querySelector(".v-load").remove(),this.enter(e),this.loadRest(t))))}resume(t){!this.ready||!this.resting||(clearTimeout(this.packUp),this.resting=!1,this.root.hidden=!1,this.ears.wake(),this.war.forget(),this.resize(),this.enter(t))}enter(t){const e=this.sim;this.visit++,this.lastTime=e.state.elapsedTime,this.keys.clear(),this.glide=0,this.byMap=!0,this.leaving=!1,this.fell=null,this.escAt=-99,this.root.classList.remove("clean","drags","leaves"),this.ride={kind:"car"},this.sitInCar(),this.readVan(),this.car.settle();const n=t===null?null:e.state.units.find(i=>i.id===t);if(n){if(this.war.frame(e,0),this.canBoard(n))return this.board(n);va(n)&&this.boardOnceLoaded(n)}this.note(n?va(n)?`The ${We[n.defId].shortName} is still loading. You get in as soon as it is there.`:`Nobody can get into the ${We[n.defId].shortName}. You sit in the press car.`:this.touch?"You sit in the press car. Nobody shoots at you here. The left thumb drives. Move a finger over the picture to look around.":"You sit in the press car. Nobody shoots at you here. Press C or the Camera button to film.",8e3),this.refresh()}async boardOnceLoaded(t){const e=this.visit;await this.store.load(Is(t)),!(!this.root||this.visit!==e||this.leaving||this.resting||this.ride.kind!=="car")&&(this.canBoard(t)?this.board(t):this.note(`The ${We[t.defId].shortName} could not be loaded. You sit in the press car.`,8e3))}leave(){var n,i;if(this.leaving)return;const{x:t,z:e}=((n=this.fell)==null?void 0:n.at)??this.ridden??this.car;this.leaving=!0,(i=this.touch)==null||i.release(),this.fell=null,this.leaveDriving(),this.freeMouse(),this.note(""),this.glide=1,this.byMap=!0,this.from.at.copy(this.cam.position),this.from.turn.copy(this.cam.quaternion),this.from.fov=this.cam.fov,this.from.x=t,this.from.z=e,this.host.left({x:t*te,y:e*te})}rest(){this.leaveUnit(),this.film(!1),this.note(""),this.ears.rest(),Pe.byHand=!1,this.resting=!0,this.root.hidden=!0,this.root.classList.remove("leaves"),this.tooSlow?(xa.switchOff("slow"),this.close()):this.touch&&(this.packUp=window.setTimeout(()=>this.close(),f1))}readVan(){const{car:t}=this;t.x=Z(Pe.x),t.z=Z(Pe.y),t.heading=-Pe.angle,t.speed=Z(Pe.speed)}driveCar(t,e){const n=this.wheel();(n.gas||n.turn)&&Pe.halt();const i=this.ride.kind==="car"&&!Pe.underWay;if(Pe.byHand=i,!i){this.readVan(),this.car.roll(t);return}this.car.drive(n,t,e,this.war),Pe.x=this.car.x*te,Pe.y=this.car.z*te,Pe.angle=-this.car.heading,Pe.speed=this.car.speed*te}async loadRest(t){if(!this.touch)for(const e of ff(t)){if(!this.root)return;await this.store.load(e)}}step(t){this.frame(t)}fitCabin(){var n;const t=(n=this.store.get("cabin"))==null?void 0:n.shapes[0];if(!t)return;const{map:e}=t.material;this.cabin=new se(t.geometry,new je({map:e,side:ke,fog:!1})),this.cabin.matrixAutoUpdate=!1,this.cabin.frustumCulled=!1,this.cabin.renderOrder=-1,this.cabin.visible=!1,this.scene.add(this.cabin)}close(){var e,n,i,s,r,o,l,c;if(!this.root)return;clearTimeout(this.packUp);const t=this.ready&&!this.resting?{x:this.cam.position.x*te,y:this.cam.position.z*te}:null;this.leaveUnit(),this.freeMouse(),Pe.byHand=!1,this.stop.abort(),(e=this.ears)==null||e.dispose(),(n=this.crowd)==null||n.dispose(),(i=this.store)==null||i.dispose(),(s=this.clouds)==null||s.dispose(),this.clouds=null,(r=this.scene)==null||r.traverse(h=>{const u=h;if(u.isMesh){u.geometry.dispose();for(const d of[u.material].flat())d.dispose()}});for(const h of this.plateArt)h.dispose();(o=this.finish)==null||o.dispose(),this.finish=this.grass=null,(l=this.renderer)==null||l.dispose(),(c=this.renderer)==null||c.forceContextLoss(),this.root.remove(),this.root=null,this.touch=null,this.ready=!1,this.sim=null,this.resting=!1,t&&this.host.left(t)}$(t){return this.root.querySelector(t)}resize(){if(!this.root)return;const[t,e]=[window.innerWidth,window.innerHeight];this.ratio=pf(Js[this.pacer.step],window.devicePixelRatio||1,t,e),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1);const n=Math.min(2,window.devicePixelRatio||1);this.marks.canvas.width=t*n,this.marks.canvas.height=e*n,this.marks.setTransform(n,0,0,n,0,0),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}frame(t){var o;const{sim:e}=this;if(!this.root||!this.isAwake||!e)return;const n=dt(e.state.elapsedTime-this.lastTime,0,.25);this.lastTime=e.state.elapsedTime,this.clock+=t;const i=n>0?1:0;this.pace(),this.driveCar(t*i,e),this.land.press(this.car.x,this.car.z);const s=this.fx.water.wade(this.car,t*i);s>0&&this.ears.splash(this.v.set(this.car.x,this.land.height(this.car.x,this.car.z),this.car.z),s),!this.leaving&&this.ride.kind==="unit"&&!e.state.units.some(l=>l.id===this.ride.id&&l.hp>0)&&this.lostTank(),this.war.riding=this.ride.kind==="unit"?this.ride.id:null,this.feelHits(t),this.cam.updateMatrixWorld(),this.crowd.begin(this.cam,window.innerHeight*this.ratio),this.war.eye.setFromMatrixPosition(this.cam.matrixWorld),this.war.frame(e,n),this.land.frame(this.crowd,this.weather.density,this.cam.position,t),this.growGrass(),this.drawCar(),this.crowd.end(),this.fx.frame(t,i,this.cam,this.clock,this.weather.density),this.moveCamera(t),this.aim(),this.steerUnit(),this.listenIn(t,i),this.lightUp();const r=this.ride.kind==="car"&&this.seat==="in"&&!this.fell&&this.glide>=1?2.4:0;this.weather.frame(t*i,this.cam,r)&&this.ears.thunder(),(o=this.clouds)==null||o.frame(e.state,this.cam,this.land.height(this.cam.position.x,this.cam.position.z)),this.placePlates(e),this.drawBars(e),this.gpu.time(()=>this.draw()),this.drawMarks(e),this.map.frame(e,this.war,this.cam,t),this.tellFacts(e),this.tellEdge(),this.noteUntil&&this.clock>this.noteUntil&&this.note(""),e.state.status!=="playing"&&(this.endedAt||(this.endedAt=this.clock),this.clock-this.endedAt>5&&this.leave()),this.leaving&&this.glide<=0&&this.rest()}feelHits(t){const{war:e,health:n}=this;e.rattle*=Math.exp(-t*1.9);const i=this.ridden;if(!i)return;const{id:s,hp:r,maxHp:o}=i.unit,l=n.id===s?n.hp-r:0;if(this.health={id:s,hp:r},l<o*i1)return;const c=r/l,h=c<=1?1:c<=2||r<o*.15?.75:.2;if(e.rattle=Math.max(e.rattle,h),h<.5)return;const u=new R(i.x,i.y+1.8,i.z);this.fx.scatter(u,14,7,!0);for(let d=0;d<8;d++)this.fx.spark(u);this.ears.explosion(u,1+h)}growGrass(t){var n;const e=Js[this.pacer.step].rich??0;e&&(this.grass??(this.grass=new Y_(this.scene,this.land.meadow))),(n=this.grass)==null||n.frame(this.cam,e,t)}draw(){const{renderer:t,scene:e,cam:n}=this,{width:i,height:s}=t.domElement;if(this.finish&&!(this.finishes&&this.finish.fits(i,s))&&(this.finish.dispose(),this.finish=null),!this.finishes)return t.render(e,n);this.finish??(this.finish=new Gh(t,i,s)),this.finish.render(e,n,this.weather.density)}get drawn(){const{ms:t}=this.gpu;return`${mf(vn.mode,Js[this.pacer.step].name)}${t===null?"":` | GPU ${t.toFixed(1)}ms`}`}async findStep(t,e){const n=t.state.units.find(s=>s.id===e)??t.state.buildings.find(s=>s.team===t.state.localPlayerId)??t.state.units[0],i=await gf(s=>this.timed(t,s,Z((n==null?void 0:n.x)??0),Z((n==null?void 0:n.y)??0)));this.root&&(vf(i),lc(i.step),this.pacer=new _a(vn.mode,i.step),this.useStep())}async trial(t){if(this.onTrial=!0,await this.open(t),!this.root)throw new Error("closed");const{x:e,y:n}=t.state.units.at(-1),i=new R;for(const[o,l]of[[14,-20],[22,6],[34,-8]])this.fx.burn(i.set(Z(e)+o,this.land.height(Z(e)+o,Z(n)+l),Z(n)+l),2,60,9);this.survey(t,Z(e)-45,Z(n));for(let o=0;o<120;o++)this.fx.frame(1/30,1,this.cam,o/30,this.weather.density);const s=o=>this.timed(t,o,Z(e)-45,Z(n)),r=await(Fs()?xf(s,wf()):_f(s));if(!this.root||this.renderer.getContext().isContextLost())throw new Error("stopped");return r}survey(t,e,n){const{cam:i,crowd:s,land:r,war:o}=this;i.fov=66,i.updateProjectionMatrix(),i.position.set(e,r.height(e,n)+5,n),i.lookAt(r.width/2,r.height(e,n)+2,r.depth/2),i.updateMatrixWorld(),s.begin(i,window.innerHeight*this.ratio),o.eye.copy(i.position),o.frame(t,0),r.frame(s,this.weather.density,i.position,0),s.end(),this.lightUp()}async timed(t,e,n,i){if(!this.root)return 0;this.pacer.step=e,this.useStep(),this.survey(t,n,i),this.growGrass(400);const s=this.renderer.getContext(),r=new Uint8Array(4),o=()=>s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,r),l=()=>new Promise(g=>{const v=setTimeout(g,250);requestAnimationFrame(()=>(clearTimeout(v),g()))}),c=async(g,v)=>{o();const m=performance.now();let p=0;for(;this.root&&(p<v||performance.now()-m<g*1e3);p++)this.draw(),await l();return this.root&&o(),(performance.now()-m)/Math.max(1,p)},h=!this.warm;this.warm=!0,await c(this.onTrial?h?2:.6:h?.8:.2,2);const u=await c(this.onTrial?1:.4,3);if(!this.root||u>20)return u;const d=[],f=performance.now();for(;d.length<8||d.length<60&&performance.now()-f<250;){const g=performance.now();this.draw(),o(),d.push(performance.now()-g)}return d.sort((g,v)=>g-v),Math.min(u,d[d.length>>1])}startPacing(){this.pacedFor=vn.mode,this.pacer=this.touch?new _a(vn.mode,ga()??0,Mf(vn.mode),0):new _a(vn.mode,ga()),this.useStep()}pace(){const t=performance.now(),e=(t-this.pacedAt)/1e3;if(this.pacedAt=t,!(e>2)){if(this.fps+=(1/Math.max(e,.001)-this.fps)*.05,this.pacedFor!==vn.mode)return this.startPacing();this.glide<1||this.leaving||(this.touch&&this.pacer.step===0&&!this.tooSlow&&xa.mode!=="on"&&(this.crawls=this.fps<p1?this.crawls+e:0,this.crawls>m1&&(this.tooSlow=!0,this.note("3D runs too slowly on this device. It is switched off when you go back to the map.",12e3))),this.pacer.tell(e,this.fps,this.gpu.ms)&&(vn.mode==="auto"&&lc(this.pacer.step),this.useStep()))}}useStep(){var u;const{shadow:t,shadowTo:e,thrift:n,smoke:i,plain:s,hard:r,rich:o,finish:l}=Js[this.pacer.step];dl.value=s?1:0,na.value=r?1:0,as.value=o?1:0,this.land.flora.shadows(!!o),this.finishes=!!l&&Gh.works(this.renderer),this.fx.veil(this.finishes),this.gpu.forget(),this.fx.smokeLimit=i,this.crowd.thrift=n,this.crowd.shadowsTo=e+35,this.resize();const c=this.sun.shadow;c.camera.right!==e&&(Object.assign(c.camera,{left:-e,right:e,top:e,bottom:-e}),c.camera.updateProjectionMatrix());const h=Math.min(t,this.renderer.capabilities.maxTextureSize);c.mapSize.x!==h&&(c.mapSize.setScalar(h),(u=c.map)==null||u.dispose(),c.map=null)}wheel(){if(this.fell)return{gas:0,turn:0};const t=(...e)=>e.some(n=>this.keys.has(n))?1:0;return{gas:t("w","arrowup")-t("s","arrowdown"),turn:t("a","arrowleft")-t("d","arrowright")}}carMatrix(){const{car:t}=this;return this.war.place(this.m,t.x,this.land.under(t.x,t.z),t.z,t.heading,t.up,1)}drawCar(){const t=this.ride.kind==="car"&&this.seat==="in"&&!this.fell,e=this.carMatrix();this.cabin&&(this.cabin.visible=t,this.cabin.matrix.copy(e),this.cabin.matrixWorldNeedsUpdate=!0);const n=this.store.get("press");n&&!t&&!(this.filming&&this.ride.kind==="car")&&this.crowd.put(n,e,1,{tint:c1,run:this.car.run},120,1)}get ridden(){return this.ride.kind==="unit"?this.war.seen.get(this.ride.id)??null:null}look(t,e){return new nn().setFromEuler(new ze(e,t-Math.PI/2,0,"YXZ"))}followCursor(t){if(!this.loose||!this.cursor||this.glance)return;const e=(i,s)=>Math.sign(i)*Math.max(0,Math.abs(i)-s)/(1-s),n=dt(this.fov/62,.2,1);this.yawTo-=e(this.cursor.x/window.innerWidth*2-1,.3)*1.9*n*t,this.pitchTo=dt(this.pitchTo-e(this.cursor.y/window.innerHeight*2-1,.6)*.6*n*t,-.6,.3)}filmIt(t){if(this.follows===null)return;const e=this.war.seen.get(this.follows);if(!e||e.unit.hp<=0){this.follows=null;return}const n=new R(e.x,e.y+(e.man?1:1.6),e.z).applyMatrix4(new Pt().copy(t).invert()).sub(mu);this.yawTo=this.yaw+Ne(Math.atan2(-n.z,n.x)-this.yaw),this.pitchTo=Math.atan2(n.y,Math.hypot(n.x,n.z))}film(t){t!==this.filming&&(this.filming=t,this.follows=null,t&&(this.seat="hatch"),this.fovTo=t?34:66,this.note(t?this.touch?"Camera: two fingers zoom. Tap a tank or soldier to follow it.":"Camera: turn the mouse wheel to zoom. Click a tank or soldier to follow it.":"",7e3),this.refresh())}moveCamera(t){var r,o;const{cam:e}=this,n=1-Math.exp(-t*16);this.yaw+=(this.yawTo-this.yaw)*n,this.pitch+=(this.pitchTo-this.pitch)*n,this.fov+=((this.closeUp?Math.min(20,this.fovTo):this.fovTo)-this.fov)*n,e.fov=this.fov;const i=this.ridden;let s=0;if(i){const l=Ne(i.heading-this.hull);this.hull=i.heading,this.closeUp||(this.yaw+=l,this.yawTo+=l),this.followCursor(t);const c=this.v.set(i.x,i.y,i.z),h=this.look(this.yaw,this.pitch);if(s=Math.abs(i.speed),this.seat==="chase"&&!this.closeUp){const{back:u,high:d}=Ur(i.unit.defId);e.position.set(c.x-Math.cos(this.yaw)*u*Math.cos(this.pitch),c.y+d-Math.sin(this.pitch)*u,c.z+Math.sin(this.yaw)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7)}else if(i.unit.defId===_l)e.position.copy(n1).applyMatrix4(i.matrix);else{const u=(o=(r=this.store.get(i.model))==null?void 0:r.shapes.find(f=>f.part==="turret"))==null?void 0:o.at,d=((u?u.y+1.62:3.1)+(Ur(i.unit.defId).above??0))*jn;e.position.set(u?u.x:0,0,0).applyAxisAngle(gu,i.heading).add(c).addScaledVector(i.up,d)}e.quaternion.copy(h)}else{const{car:l}=this,c=this.carMatrix();if(s=Math.abs(l.speed),this.filming&&this.filmIt(c),this.fell)this.watchItBurn(t);else if(this.seat==="chase"){const h=l.heading+this.yaw,u=8.5;e.position.set(l.x-Math.cos(h)*u*Math.cos(this.pitch),this.land.under(l.x,l.z)+3.4-Math.sin(this.pitch)*u,l.z+Math.sin(h)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7),e.quaternion.copy(this.look(h,this.pitch))}else e.position.copy(this.seat==="in"?l1:mu).applyMatrix4(c),e.quaternion.setFromRotationMatrix(c).multiply(this.look(this.yaw,this.pitch))}if(this.kick*=Math.exp(-t*6),!matchMedia("(prefers-reduced-motion: reduce)").matches){const l=this.clock,c=i?Ur(i.unit.defId):qh,h=dt(this.fov/62,.15,1),u=dt(s/8,0,1.4),{hum:d}=c,f=u*c.bump,g=this.fx.jolt**2*.055;this.bumps+=t*(3+s*2.4)*c.beat;const v=t>0?dt((s-this.wasSpeed)/t,-14,14):0;this.wasSpeed=s,this.dip+=(v*.0016*c.dip-this.dip)*(1-Math.exp(-t*5)),e.rotateX(this.dip*h),e.position.y+=Math.sin(l*61)*d*.6+(Math.sin(this.bumps)+.6*Math.sin(this.bumps*2.7+1))*f*1.6+Math.sin(l*37)*this.fx.jolt*.07,e.rotateZ((Math.sin(l*43)*(d*.5+g)+Math.sin(this.bumps*.8+2)*f*.5)*h),e.rotateX((Math.sin(l*53+1)*(d*.4+g)+Math.sin(this.bumps*1.3)*f*.45+this.kick*.045)*h),e.rotateY(Math.sin(l*47+3)*g*.8*h);const m=this.war.rattle;m>.02&&(e.position.x+=Math.sin(l*41)*.3*m,e.position.y+=Math.sin(l*34+1)*.36*m,e.position.z+=Math.sin(l*38+2)*.3*m,e.rotateZ(Math.sin(l*29)*.075*m*h),e.rotateX(Math.sin(l*36+1)*.045*m*h),e.rotateY(Math.sin(l*32+2)*.045*m*h))}this.glideCamera(t),e.near=this.seat==="in"&&!i?.05:.12,e.updateProjectionMatrix(),e.updateMatrixWorld()}glideCamera(t){this.leaving?this.glide=Math.max(0,this.glide-t/u1):this.glide<1&&(this.glide=Math.min(1,this.glide+t/h1));const{cam:e}=this;if(this.byMap)return this.glideToMap();if(this.glide>=1)return;const n=this.glide*this.glide*(3-2*this.glide),{x:i,z:s}=this.ridden??this.car,r=this.v.set(i,this.land.height(i,s)+62,s+50),o=new nn().setFromEuler(new ze(-Math.atan2(62,50),0,0));e.quaternion.copy(o.slerp(e.quaternion,n)),e.position.lerpVectors(r,e.position,n)}glideToMap(){const{cam:t,from:e}=this,n=this.root.style,i=this.scene.fog;if(this.glide>=1&&!this.leaving){this.byMap=!1,t.clearViewOffset(),n.opacity="",i.density=this.weather.density;return}const s=1-this.glide,r=s*s*(3-2*s);this.leaving||(e.at.copy(t.position),e.turn.copy(t.quaternion),e.fov=t.fov,{x:e.x,z:e.z}=this.ridden??this.car);const o=dt((s-.6)/.4,0,1);if(this.root.classList.toggle("leaves",this.leaving||s>.4),n.opacity=String(1-o*o*(3-2*o)),i.density=this.weather.density*(1-r),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const{x:l,z:c}=e,h=this.host.onScreen({x:l*te,y:c*te}),[u,d]=[window.innerWidth,window.innerHeight],f=d/(2*Math.tan(xu*Math.PI/360)*h.perUnit*te),g=Math.asin(Sf),v=this.v.set(l,this.land.height(l,c),c),m=Math.max(1.5,f/Math.max(4,e.at.distanceTo(v)));v.y+=Math.sin(g)*f,v.z+=Math.cos(g)*f,t.position.lerpVectors(e.at,v,(m**r-1)/(m-1)),t.quaternion.slerpQuaternions(e.turn,new nn().setFromEuler(new ze(-g,0,0)),Math.min(1,r*1.25)),t.fov=e.fov+(xu-e.fov)*r,t.setViewOffset(u,d,(u/2-h.x)*r,(d/2-h.y)*r,u,d)}lightUp(){const{cam:t,sun:e}=this;t.getWorldDirection(this.v);const n=Math.hypot(this.v.x,this.v.z)||1,i=Math.round((t.position.x+this.v.x/n*40)/6)*6,s=Math.round((t.position.z+this.v.z/n*40)/6)*6;e.target.position.set(i,this.land.height(i,s),s),e.position.copy(e.target.position).addScaledVector(hs,160)}listenIn(t,e){const n=this.ridden,{gas:i}=this.wheel();let s=0,r=0;this.v.set(1,0,0).applyQuaternion(this.cam.quaternion);for(const o of this.fx.fires){const l=o.size*2/(1+(o.far/8)**2.6);s+=l,r+=l*((o.p.x-this.cam.position.x)*this.v.x+(o.p.z-this.cam.position.z)*this.v.z)/Math.max(3,o.far)}this.ears.frame({at:this.cam.position,turn:this.cam.quaternion,speed:n?n.speed:this.car.speed,gas:i!==0||!!n&&!this.driving&&Math.abs(n.speed)>1,feel:n?Ur(n.unit.defId):qh,plane:this.war.planeNear,rain:this.weather.rains,sirens:this.war.bystanders.sirens,cabin:!n&&this.seat==="in"&&!this.fell,turning:!!n&&Math.abs(Ne(-n.unit.turretAngle-(n.turret+n.heading)))>.05,other:this.war.nearestVehicle(this.cam.position),fire:s,fireSide:s>.01?dt(r/s,-1,1):0,water:this.fx.jets.reduce((o,l)=>Math.max(o,1/(1+(l.from.distanceTo(this.cam.position)/9)**2)),0),quiet:e===0||this.leaving&&this.glide<.45},t)}rayAt(t,e){return this.ray.setFromCamera(new Rt(t/window.innerWidth*2-1,1-e/window.innerHeight*2),this.cam),this.ray.ray}groundOn(t,e,n){const i=new R;let s=e;for(let r=e;r<n;r+=Math.max(.6,r*.02)){if(t.at(r,i),i.y<this.land.height(i.x,i.z)){let[o,l]=[s,r];for(let c=0;c<12;c++){const h=(o+l)/2;t.at(h,i),i.y<this.land.height(i.x,i.z)?l=h:o=h}return t.at(l,i)}s=r}return null}boxOf(t){const[e,n]=[Z(t.x),Z(t.y)];return{x:e,z:n,y:this.land.height(e,n),w:Z(t.tileW*14),d:Z(t.tileH*14),h:t.tileW>1?5.5:2.6}}hitBy(t,e,n,i=5){const s=this.sim,o={p:this.groundOn(t,i,e)??t.at(e,new R),target:null};let l=t.origin.distanceTo(o.p)+5;const c=new R;for(const h of this.war.seen.values()){if(h.id===this.war.riding||h.unit.hp<=0)continue;c.set(h.x,h.y+(h.man?.9:1.3),h.z);const u=this.v.subVectors(c,t.origin).dot(t.direction);u<i||u>l||Math.sqrt(t.distanceSqToPoint(c))>(h.man?.9:2.4)+u*n||(l=u,o.p.copy(c),o.target=h.unit)}for(const h of s.state.buildings){if(!s.isBuildingInSight(h))continue;const u=this.boxOf(h),d=Math.hypot(u.x-t.origin.x,u.z-t.origin.z);if(!(d>l+12)){for(let f=Math.max(i,d-9);f<d+9&&f<l;f+=.5)if(t.at(f,c),!(Math.abs(c.x-u.x)>u.w||Math.abs(c.z-u.z)>u.d||c.y>u.y+u.h||c.y<u.y-1)){l=f,o.p.copy(c),o.target=h;break}}}return o}aim(){var s;const t=this.ridden;if(!t)return;if(((s=this.locked)==null?void 0:s.kind)==="unit"&&!this.isInView(this.war.seen.get(this.locked.id)??t)||(this.lostSince=this.clock),this.locked&&(!this.canLock(this.locked)||this.clock-this.lostSince>a1)){const r=this.locked.hp<=0;this.locked=null,this.say(`${r?"Target destroyed":"You lost sight of the target"}. ${this.touch?"Your finger moves":"The mouse moves"} the cannon again.`,3e3)}if(this.locked){this.sight={p:this.middleOf(this.locked),target:this.locked};return}const n=this.glance;if(n){const r=t.heading+n.yaw;this.sight={p:new R(t.x+Math.cos(r)*n.far,t.y+n.up,t.z-Math.sin(r)*n.far),target:n.sight.target};return}const i=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2};this.sight=this.hitBy(this.rayAt(i.x,i.y),vu,.004,this.seat==="chase"?15:5)}middleOf(t){const e=t.kind==="unit"?this.war.seen.get(t.id):null;if(e)return new R(e.x,e.y+(e.man?.9:1.3),e.z);const n=t.kind==="building"?this.boxOf(t):null;return n?new R(n.x,n.y+n.h/2,n.z):this.sight.p}canLock(t){const e=this.sim;return t.hp<=0||!e.canAttack(e.state.localPlayerId,t.team)?!1:t.kind==="building"?e.state.buildings.includes(t)&&e.isBuildingInSight(t):this.war.seen.has(t.id)}startGlance(){const t=this.ridden;if(!t)return;const{p:e}=this.sight;this.glance={since:this.clock,turned:0,yaw:Ne(Math.atan2(-(e.z-t.z),e.x-t.x)-t.heading),pitch:this.pitchTo,far:Math.hypot(e.x-t.x,e.z-t.z),up:e.y-t.y,sight:this.sight}}endGlance(){const[t,e]=[this.glance,this.ridden];if(this.glance=null,!(!t||!e)){if(this.clock-t.since>d1||t.turned>40){if(this.locked)return;this.yawTo=this.yaw+Ne(e.heading+t.yaw-this.yaw),this.pitchTo=t.pitch;return}this.lockAt(this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2})}}lockAt(t){const e=this.hitBy(this.rayAt(t.x,t.y),vu,this.touch?.04:.02,this.seat==="chase"?15:5).target,n=e&&this.canLock(e)?e:null;this.touch?this.say(n?"Locked. The cannon follows this enemy, and you can look around. Tap beside it to let go.":this.locked?"Your finger moves the cannon again.":"Tap an enemy to lock the cannon on it.",4e3):!n&&!this.locked?this.say("Right click on an enemy to lock the cannon on it. Hold the right button to look around.",4e3):n?this.say("Locked. The cannon follows this enemy, and you can look around. Right click beside it to let go.",4500):this.say("The mouse moves the cannon again.",2500),this.locked=n}mine(t){return!this.host.watching()&&this.sim.canCommandUnit(this.sim.state.localPlayerId,t)&&t.hp>0}select(t,e){const{state:n}=this.sim,i=e&&t.every(r=>r.selected);if(!e){for(const r of n.units)r.selected=!1;for(const r of n.buildings)r.selected=!1}for(const r of t)r.selected=!i;t.length&&!i&&(Pe.selected=!1),this.refresh();const s=n.units.filter(r=>r.selected).length;s&&this.note(`${s} selected. ${this.ride.kind==="car"?"Click the ground to send them.":this.touch?"Aim, and press Send here.":"Press E to send them where you aim."}`,3e3)}selected(){var t;return((t=this.sim)==null?void 0:t.state.units.filter(e=>e.selected&&this.mine(e)))??[]}selectAll(t){const e=this.war.riding;this.select(this.sim.state.units.filter(n=>{var i,s;return this.mine(n)&&n.id!==e&&!((i=We[n.defId])!=null&&i.isHarvester)&&((s=We[n.defId])==null?void 0:s.category)==="infantry"===t}),!1)}send(t){const e=this.selected();if(e.length===0)return;const n=this.sim,i=t.target&&n.canAttack(n.state.localPlayerId,t.target.team)?t.target:null;this.host.orderTo(t.p.x*te,t.p.z*te,(i==null?void 0:i.id)??null),this.flags.push({p:t.p.clone(),t:0,foe:!!i}),this.note(i?"Attacking":e.length===1?"On the way":`All ${e.length} are on the way`,1800)}click(t){const e=this.hitBy(this.rayAt(t.clientX,t.clientY),420,this.filming||this.touch?.03:.012,this.ride.kind==="car"&&this.seat==="chase"?10:3),n=e.target;if(this.filming){this.follows=(n==null?void 0:n.kind)==="unit"?n.id:null,(n==null?void 0:n.kind)==="unit"&&this.note(`The camera follows the ${We[n.defId].shortName}. ${this.touch?"Move a finger":"Drag the mouse"} to let go.`,4e3);return}(n==null?void 0:n.kind)==="unit"&&this.mine(n)?this.select([n],t.shiftKey):this.selected().length&&this.send(e)}canBoard(t){return va(t)&&this.mine(t)&&t.team===this.sim.state.localPlayerId&&!!this.store.get(Is(t))}boardable(){const t=this.selected().find(i=>this.canBoard(i));if(t)return t;let e=null,n=1/0;for(const i of this.sim.state.units){if(!this.canBoard(i)||We[i.defId].visualType==="artillery")continue;const s=Math.hypot(Z(i.x)-this.cam.position.x,Z(i.y)-this.cam.position.z);s<n&&([e,n]=[i,s])}return e}board(t){var e;this.leaveUnit(),this.fell=null,this.film(!1),this.ride={kind:"unit",id:t.id},t.selected=!1,this.seat="chase",this.fovTo=66,this.cursor=null,this.hull=((e=this.war.seen.get(t.id))==null?void 0:e.heading)??-t.angle,this.yaw=this.yawTo=-t.turretAngle,this.pitch=this.pitchTo=-.05,this.driving=!0,this.lastDrive="",this.glide===1&&this.changeSeat(),this.lockTries=0,this.loose=!0,this.holdMouse(),this.touch?this.say(`The left thumb drives the ${We[t.defId].shortName}. Move a finger over the picture to move the cannon. Tap an enemy to lock the cannon on it.`,9e3):this.say(`Arrow keys drive the ${We[t.defId].shortName}. The mouse moves the cannon. Click or Space fires it, F fires the machine gun. Right click locks the cannon on an enemy.`,9e3),this.refresh()}changeSeat(){this.leaving||(this.glide=.35,this.byMap=!1)}leaveDriving(){this.driving&&this.ride.kind==="unit"&&this.sim&&this.host.command({type:"drive",team:this.sim.state.localPlayerId,unitId:this.ride.id,off:!0}),this.driving=!1}leaveUnit(){this.ride.kind!=="unit"||!this.sim||(this.leaveDriving(),this.gun={fire:!1,mg:!1},this.locked=this.glance=null,this.closeUp=!1)}toCar(){this.leaveUnit(),this.ride={kind:"car"},this.sitInCar(),this.freeMouse(),this.changeSeat(),this.refresh()}sitInCar(){this.filming=this.closeUp=!1,this.follows=null,this.seat="in",this.fov=this.fovTo=66,this.yaw=this.yawTo=0,this.pitch=this.pitchTo=-.08}lostTank(){var n,i,s;const t=this.ridden,{yaw:e}=this;if(this.driving=!1,this.toCar(),t&&!this.leaving){this.fell={at:new R(t.x,t.y,t.z),yaw:e,t:0},this.glide=1,this.war.rattle=1.3;const r=(i=(n=this.sim.state.wrecks.filter(l=>{var c;return(c=l.kept)==null?void 0:c.general}).pop())==null?void 0:n.kept)==null?void 0:i.paid,o=r?` Losing the General cost you $${r.toLocaleString("en-US")}.`:"";this.note(`Your ${(((s=Ml[t.unit.defId])==null?void 0:s.it)??"Tank").toLowerCase()} was destroyed.${o} Its wreck stays here until the battle ends.`,pu*1e3)}else this.backInCar()}backInCar(){this.fell=null,this.changeSeat(),this.note("You are back in the press car, where you left it.",5e3)}watchItBurn(t){const e=this.fell;e.t+=t;const n=e.yaw+e.t*.16,i=13+e.t*1.3,{cam:s}=this;s.position.set(e.at.x-Math.cos(n)*i,e.at.y+4.6+e.t*.35,e.at.z+Math.sin(n)*i),s.position.y=Math.max(s.position.y,this.land.height(s.position.x,s.position.z)+.9),s.up.copy(gu),s.lookAt(e.at.x,e.at.y+2.6,e.at.z),e.t>pu&&this.backInCar()}steerUnit(){const{ride:t,sim:e}=this;if(t.kind!=="unit"||!this.driving||!e||this.glide<1)return;const{gas:n,turn:i}=this.wheel(),{p:s,target:r}=this.sight;this.touch&&this.trigger&&(this.gun.fire=!0);const o={type:"drive",team:e.state.localPlayerId,unitId:t.id,gas:n,turn:-i,x:Math.round(s.x*te),y:Math.round(s.z*te),targetId:r&&e.canAttack(e.state.localPlayerId,r.team)?r.id:null,fire:this.gun.fire,mg:this.gun.mg},l=JSON.stringify(o),c=this.gun.fire;l===this.lastDrive||!c&&this.clock-this.driveAt<.05||(this.lastDrive=l,this.driveAt=this.clock,this.host.command(o),this.gun.fire=!1)}onScreen(t){return this.v.copy(t).project(this.cam),this.v.z<1?{x:(this.v.x+1)*window.innerWidth/2,y:(1-this.v.y)*window.innerHeight/2}:null}placePlates(t){let e=0;const n=(i,s,r,o)=>{var d;const l=this.cam.position.distanceTo(this.v.set(i,s,r));if(l>wo||this.root.classList.contains("clean"))return;const c=(d=this.plates)[e]??(d[e]=this.makePlate());e++;const h=c.material,u=this.plateArt[o?1:0];h.map!==u&&(h.map=u),h.opacity=dt((wo-l)/(wo-s1),0,1),c.position.copy(this.v),c.quaternion.copy(this.cam.quaternion),c.visible=!0};for(const{general:i,known:s,seen:r}of this.war.hulks.values())i&&(s||t.isPointInSight(r.x*te,r.z*te))&&n(r.x,this.land.height(r.x,r.z)+4.6,r.z,!0);for(const i of this.war.seen.values())cc(i.unit)&&i.id!==this.war.riding&&n(i.x,i.y+4.8,i.z,!1);for(;e<this.plates.length;e++)this.plates[e].visible=!1;this.screwOnPlates()}screwOnPlates(){let t=0;for(const e of this.war.seen.values()){const n=!e.man&&cc(e.unit)&&!(e.id===this.war.riding&&this.war.hideRidden)&&this.store.get(e.model);if(!n||e.matrix.elements[15]===0)continue;let i=this.backs.get(e.model);i||this.backs.set(e.model,i=v1(n));let s=this.backPlates[t];s||(s=this.backPlates[t]=new se(new Ke(1.05,.38).rotateY(-Math.PI/2),new we({map:this.plateArt[0],emissive:"#ffffff",emissiveMap:this.plateArt[0],emissiveIntensity:.25,alphaTest:.5})),s.matrixAutoUpdate=!1,s.frustumCulled=!1,this.scene.add(s)),t++,s.matrix.copy(e.matrix).multiply(this.m.makeTranslation(i.x,i.y,i.z)),s.visible=!0}for(;t<this.backPlates.length;t++)this.backPlates[t].visible=!1}makePlate(){const t=new se(new Ke(3.2,1.15),new je({map:this.plateArt[0],transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}drawBars(t){let e=0,n=0;const i=t.getVisionTeam(),s=new R,{bars:r,points:o,cam:l}=this,c=2*Math.tan(l.fov*Math.PI/360)/window.innerHeight,[h,u]=[new R(1,0,0).applyQuaternion(l.quaternion),new R(0,1,0).applyQuaternion(l.quaternion)],d=l.getWorldDirection(new R);if(!this.root.classList.contains("clean"))for(const f of this.war.seen.values()){if(e>Hr-2)break;const g=l.position.distanceTo(s.set(f.x,f.y+(f.man?2.3:3.6),f.z));if(f.id===this.war.riding||g>260)continue;const{unit:v}=f,m=t.canAttack(i,v.team);if(!v.selected&&g>=130||!v.selected&&!m&&v.hp>=v.maxHp)continue;const p=this.v.subVectors(s,l.position).dot(d);if(p<1||!this.isInView(f))continue;const _=c*p,M=dt(900/g,14,f.man?34:64),x=dt(v.hp/v.maxHp,0,1),T=(A,C,P,S,y,L)=>{this.m.compose(this.v.copy(s).addScaledVector(h,A*_).addScaledVector(u,C*_).addScaledVector(d,-L),l.quaternion,new R(P*_,S*_,1)),r.setMatrixAt(e,this.m),r.setColorAt(e++,this.shade.set(y))};T(0,0,M+2,5,"#0b0f16",0),T(-M*(1-x)/2,0,Math.max(.5,M*x),3,m?"#ff6a4d":x>.5?"#7fd66b":"#f2b33d",.02+p*.002),!(!v.selected||n>=Hr)&&(this.m.compose(this.v.copy(s).addScaledVector(u,4*_),l.quaternion,new R(_,_,1)),o.setMatrixAt(n++,this.m))}r.count=e,o.count=n,r.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}isInView(t){let e=this.clear.get(t.id);return(!e||this.clock>e.until)&&(e={until:this.clock+.15+Math.random()*.1,clear:this.isClear(new R(t.x,t.y+(t.man?1.4:1.9),t.z))},this.clear.set(t.id,e)),e.clear}isClear(t){const e=this.cam.position,n=e.distanceTo(t),i=new ca(e.clone(),t.clone().sub(e).normalize());if(this.groundOn(i,1,n-1.5))return!1;const s=new ni,r=new R;for(const o of this.sim.state.buildings){if(!this.sim.isBuildingInSight(o))continue;const l=this.boxOf(o);if(s.min.set(l.x-l.w*.8,l.y-1,l.z-l.d*.8),s.max.set(l.x+l.w*.8,l.y+l.h*.7,l.z+l.d*.8),!(s.containsPoint(e)||s.containsPoint(t))&&i.intersectBox(s,r)&&e.distanceTo(r)<n-1)return!1}return!0}drawMarks(t){const{marks:e}=this;if(e.clearRect(0,0,window.innerWidth,window.innerHeight),this.root.classList.contains("clean"))return;const n=new R;this.flags=this.flags.filter(i=>(i.t+=1/60)<1.6);for(const i of this.flags){e.strokeStyle=i.foe?"#ff5a3c":"#9be23c",e.lineWidth=3,e.globalAlpha=dt(1.6-i.t,0,1),e.beginPath();const s=2.2+2*Math.exp(-i.t*4);for(let r=0;r<=24;r++){const[o,l]=[i.p.x+Math.cos(r/24*6.2832)*s,i.p.z+Math.sin(r/24*6.2832)*s],c=this.onScreen(n.set(o,this.land.height(o,l)+.15,l));c&&e.lineTo(c.x,c.y)}e.stroke(),e.globalAlpha=1}this.drawSight(t),this.filming&&(this.$(".v-finder span").textContent=`Camera  ${(Math.tan(.576)/Math.tan(this.fov*Math.PI/360)).toFixed(1)}x`)}drawSight(t){var u;const e=this.ridden,[n,i]=[this.$(".v-aim"),this.$(".v-bore")],s=!!e&&!this.held&&!this.loose;if(n.hidden=i.hidden=!e||s,this.$(".v-free").hidden=!s||!!this.leaving,this.root.classList.toggle("free",s),this.$(".v-arms").hidden=this.$(".v-lie").hidden=!e,!e)return;const r=(d,f)=>{const g=this.onScreen(f);d.style.visibility=g?"":"hidden",g&&(d.style.left=`${g.x}px`,d.style.top=`${g.y}px`)};r(n,this.sight.p);const{unit:o}=e,l=new R,c=this.war.muzzle(e,new R,l);r(i,c.addScaledVector(l,c.distanceTo(this.sight.p))),n.classList.toggle("locked",!!this.locked),n.classList.toggle("wait",o.cooldown>0),n.classList.toggle("foe",!!this.sight.target&&t.canAttack(t.state.localPlayerId,this.sight.target.team));const h=We[o.defId];this.$(".v-name").textContent=h.name,this.$(".v-gun").textContent=this.inJeep?"Missile":((u=Ml[this.riddenKind])==null?void 0:u.gun)??"Cannon",this.$(".v-health").textContent=`Armour ${Math.max(0,Math.round(o.hp/o.maxHp*100))}%`,this.$(".v-meter.armour i").style.transform=`scaleX(${dt(o.hp/o.maxHp,0,1)})`,this.showLie(e),this.$(".v-meter.load i").style.transform=`scaleX(${dt(1-o.cooldown/h.reloadTime,0,1)})`}showLie(t){const e=l=>Ne(l)*180/Math.PI,n=Math.round(e(t.turret)),i=Math.abs(n)<=o1;this.$(".v-hull").setAttribute("transform",`rotate(${e(this.yaw-t.heading).toFixed(1)})`),this.$(".v-cannon").setAttribute("transform",`rotate(${e(this.yaw-t.heading-t.turret).toFixed(1)})`);const s=this.$(".v-lie");s.classList.toggle("straight",i);const r=Vr(i?"Cannon points to the front":Math.abs(n)>150?"Cannon points to the back":`Cannon ${Math.abs(n)}° to the ${n>0?"left":"right"}`,this.riddenKind),o=s.lastElementChild;o.textContent!==r&&(o.textContent=r)}aimAhead(){const t=this.ridden;t&&(this.locked=null,this.cursor=null,this.yawTo=this.yaw+Ne(t.heading-this.yaw),this.pitchTo=-.05)}tellEdge(){const t=this.$(".v-edge"),e=this.ride.kind==="unit"?this.war.seen.get(this.ride.id):this.driving&&!Pe.underWay?this.car:null;let n="";if(e&&!this.leaving&&this.glide>=1){const{width:i,depth:s}=this.land,r=u=>u<r1?1:0,[o,l]=[r(e.x)-r(i-e.x),r(e.z)-r(s-e.z)],c=(Math.cos(e.heading)*o-Math.sin(e.heading)*l)/(Math.hypot(o,l)||1),h=Ne(Math.atan2(l,o)+e.heading);(o||l)&&c<(t.hidden?-.2:.1)&&(n=!t.hidden&&Math.abs(h)>2.6?t.dataset.side:h>0?"right":"left")}t.hidden!==!n&&(t.hidden=!n),!(!n||t.dataset.side===n)&&(t.dataset.side=n,t.querySelector("span").textContent=this.touch?`Turn ${n}`:n==="right"?"Turn right: D or →":"Turn left: A or ←")}tellFacts(t){const e=t.state.players[t.state.localPlayerId],n=Math.floor(t.state.elapsedTime),i=`$${Math.floor((e==null?void 0:e.credits)??0).toLocaleString("en-US")}   ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,s=this.$(".v-facts");s.textContent!==i&&(s.textContent=i);const r=t.state.paused?"Go on":"Pause",o=this.$("[data-do=pause]");o.textContent!==r&&(o.textContent=r),Math.floor(this.clock*4)!==Math.floor((this.clock-.02)*4)&&this.refresh()}refresh(){var d;if(!this.root||!this.sim)return;const t=this.ride.kind==="unit",e=this.inJeep,n=`${t}${this.riddenKind}`,s=g1.filter(([,,f])=>f==="both"||f===(t?"tank":"car")).map(([f,g])=>f||g.startsWith("(")?`<tr><th>${f}</th><td>${Vr(g,this.riddenKind)}</td></tr>`:`<tr class="h"><th>${Vr(g,this.riddenKind)}</th><td></td></tr>`).join(""),r=this.$(".v-keys tbody");r.dataset.for!==n&&(r.innerHTML=s,r.dataset.for=n),this.$(".v-keys").hidden=!this.showKeys||this.filming,this.$("[data-do=keys]").setAttribute("aria-pressed",String(this.showKeys));const o={in:"Stand up through the roof",hatch:"See it from behind",chase:e?"Take the seat":t?"Back to the hatch":"Sit inside again"}[this.seat];this.$("[data-do=seat]").textContent=o,this.$("[data-do=car]").hidden=!t;const l=this.$("[data-do=film]");l.hidden=t,l.textContent=this.filming?"Put the camera down":"Camera",l.setAttribute("aria-pressed",String(this.filming)),this.$(".v-finder").hidden=!this.filming;const c=this.$("[data-do=board]"),h=t?null:this.boardable();c.hidden=!h;const u=this.$("[data-do=sight]");u.hidden=!this.touch||!t,u.setAttribute("aria-pressed",String(this.closeUp)),this.$("[data-do=send]").hidden=!this.touch||!t||this.selected().length===0,(d=this.touch)==null||d.show({guns:t,gun:e?"Missile":"Fire",mg:!e}),h&&(c.textContent=`Drive ${We[h.defId].shortName}`)}say(t,e){this.note(Vr(t,this.riddenKind),e)}get riddenKind(){var t;return((t=this.ridden)==null?void 0:t.unit.defId)??""}get inJeep(){return this.riddenKind===_l}note(t,e=0){const n=this.$(".v-note");n.textContent=t,n.hidden=!t,this.noteUntil=t?this.clock+e/1e3:0}holdMouse(){var t;if(!(this.held||!this.root||this.touch))try{const e=this.$(".v-picture").requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}freeMouse(){this.held&&document.exitPointerLock()}turnView(t,e){const n=.0032*dt(this.fov/62,.12,1.2);this.yawTo-=t*n;const[i,s]=this.ride.kind==="unit"?[-.6,.3]:[-1.25,1.2];this.pitchTo=dt(this.pitchTo-e*n,i,s)}escape(){const t=performance.now()/1e3-this.escAt;if(!(t<.12)){if(t<_u||this.ride.kind==="unit"&&!this.held&&!this.loose)return this.leave();this.escAt=performance.now()/1e3,this.selected().length&&this.select([],!1),this.film(!1),this.ride.kind==="unit"?this.loose=!1:this.note("Press Esc again to go back to the map",_u*1e3)}}nextSeat(){this.film(!1),this.ride.kind==="unit"?this.seat=this.seat==="chase"?"hatch":"chase":this.seat=this.seat==="in"?"hatch":this.seat==="hatch"?"chase":"in",this.refresh()}toggleClean(){const t=this.root.classList.toggle("clean");this.note(t?"Press H to bring the buttons back":"",2500)}act(t){if(t==="close")this.leave();else if(t==="keys")this.showKeys=!this.showKeys;else if(t==="pause")this.host.togglePause();else if(t==="tanks"||t==="men")this.selectAll(t==="men");else if(t==="hide")this.toggleClean();else if(t==="film")this.film(!this.filming);else if(t==="seat")this.nextSeat();else if(t==="sight")this.closeUp=!this.closeUp;else if(t==="send")this.send(this.sight);else if(t==="car")this.toCar();else if(t==="board"){const e=this.boardable();e&&this.board(e)}this.refresh()}listenToFingers(t,e){t.classList.add("touch"),this.showKeys=!1,this.touch=new EM(t,e,this.keys,{turn:(n,i)=>{this.follows=null,this.turnView(n*Mu,i*Mu)},zoom:n=>this.fovTo=dt(this.fovTo/n,8,80),tap:(n,i)=>{!this.ready||this.leaving||(this.ride.kind==="unit"?this.lockAt({x:n,y:i}):this.click({clientX:n,clientY:i,shiftKey:!1}))},fire:n=>{n&&(this.gun.fire=!0),this.trigger=n},machineGun:n=>this.gun.mg=n},this.stop.signal),e.addEventListener("webglcontextlost",()=>{this.root&&(!document.hidden&&this.isAwake&&xa.switchOff("restart"),this.close())},{signal:this.stop.signal})}listen(t,e){const{signal:n}=this.stop,i=(s,r)=>window.addEventListener(s,o=>void(this.resting||r(o)),{signal:n,capture:!0});t.addEventListener("click",s=>{const r=s.target.closest("[data-do]");r&&(r.blur(),this.act(r.dataset.do))}),t.addEventListener("contextmenu",s=>s.preventDefault()),this.$(".v-map").addEventListener("pointerdown",s=>{const r=this.sim&&this.map.placeAt(s,this.sim);if(!r)return;const o=new R(Z(r.x),0,Z(r.y));o.y=this.land.height(o.x,o.z),this.selected().length?this.send({p:o,target:null}):this.ride.kind==="car"&&(Pe.send(r.x,r.y),this.note(`The press car drives there. ${this.touch?"The left thumb gives":"An arrow key gives"} you the wheel.`,3500))}),e.addEventListener("pointerdown",s=>{if(this.touch||!this.ready||this.leaving)return;const r=this.held||this.loose;if(this.ride.kind==="unit"&&!this.held&&(this.loose=!0,this.escAt=-9,this.lockTries++<3&&this.holdMouse()),this.ride.kind==="unit"){if(!r)return;s.button===0&&(this.gun.fire=!0),s.button===2&&this.startGlance();return}this.pointer={x:s.clientX,y:s.clientY,id:s.pointerId,moved:0,down:!0},e.setPointerCapture(s.pointerId)}),e.addEventListener("pointermove",s=>{var l,c;if(this.touch)return;if(this.glance&&(this.glance.turned+=Math.hypot(s.movementX,s.movementY)),this.held){this.turnView(s.movementX,s.movementY);return}if(this.glance){this.turnView(s.clientX-(((l=this.cursor)==null?void 0:l.x)??s.clientX),s.clientY-(((c=this.cursor)==null?void 0:c.y)??s.clientY)),this.cursor={x:s.clientX,y:s.clientY};return}if(this.cursor={x:s.clientX,y:s.clientY},!this.pointer.down)return;const[r,o]=[s.clientX-this.pointer.x,s.clientY-this.pointer.y];this.pointer.moved+=Math.hypot(r,o),this.pointer.x=s.clientX,this.pointer.y=s.clientY,!(this.pointer.moved<5)&&(t.classList.add("drags"),this.follows=null,this.turnView(-r,-o))}),e.addEventListener("pointerleave",()=>this.cursor=null),i("pointerup",s=>{s.button===2&&this.endGlance(),this.pointer.down&&(this.pointer.down=!1,t.classList.remove("drags"),this.pointer.moved<5&&this.ready&&this.ride.kind==="car"&&this.click(s))}),e.addEventListener("wheel",s=>{s.preventDefault(),this.fovTo=dt(this.fovTo*Math.exp(s.deltaY*.0012),8,80)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.held=document.pointerLockElement===e,this.held&&(this.loose=!1,this.lockTries=0),this.held||(this.gun.mg=!1,this.glance=null,this.ride.kind==="unit"&&this.isAwake&&!this.leaving&&(this.escAt=performance.now()/1e3,this.note("")))},{signal:n}),i("blur",()=>{var s;this.keys.clear(),this.glance=null,this.trigger=!1,(s=this.touch)==null||s.release()}),i("resize",()=>this.resize()),i("keydown",s=>{if(s.stopImmediatePropagation(),s.ctrlKey||s.metaKey||s.altKey)return;const r=s.key.toLowerCase();/^(arrow|[ wasd]$)/.test(r)&&s.preventDefault(),this.keys.add(r),!(s.repeat||!this.ready)&&(r==="v"?this.nextSeat():r==="h"?this.toggleClean():r==="f9"?this.host.toggleSpeed():r==="x"?this.aimAhead():r==="c"&&this.ride.kind==="car"?this.film(!this.filming):r==="m"?this.leave():r==="p"?this.host.togglePause():r==="1"||r==="2"?this.selectAll(r==="2"):r==="e"?this.send(this.ride.kind==="unit"?this.sight:this.hitBy(this.rayAt(window.innerWidth/2,window.innerHeight/2),420,.01)):r==="shift"&&this.ride.kind==="unit"?this.closeUp=!0:this.ride.kind==="unit"&&r===" "?this.gun.fire=!0:this.ride.kind==="unit"&&r==="f"?this.gun.mg=!0:r==="escape"&&this.escape())}),i("keyup",s=>{s.stopImmediatePropagation();const r=s.key.toLowerCase();this.keys.delete(r),r==="shift"&&(this.closeUp=!1),r==="f"&&(this.gun.mg=!1)})}}function v1(a){const t=a.shapes.filter(s=>s.part==="hull"&&s.detail===0).map(s=>new se(s.geometry,new je({side:ke}))),e=new Ju,n=new R(-a.radius*.8,1.15,0);let i=1/0;for(let s=.95;s<=1.5;s+=.05){const r=[];for(const c of[-.18,0,.18])for(const h of[-.5,-.25,0,.25,.5]){e.set(new R(-a.radius*2,s+c,h),new R(1,0,0));const u=e.intersectObjects(t,!1)[0];r.push(u?u.point.x:0)}const o=Math.min(...r),l=Math.max(...r)-o;l>=i-.02||(i=l,n.set(o-.03,s,0))}return n}export{M1 as View3D};
