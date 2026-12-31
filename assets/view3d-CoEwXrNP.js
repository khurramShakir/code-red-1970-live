var Sd=Object.defineProperty;var bd=(a,t,e)=>t in a?Sd(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var S=(a,t,e)=>bd(a,typeof t!="symbol"?t+"":t,e);import{t as yu,u as hn,v as Ed,w as Td,x as wu,y as Ad,z as Fs,C as Rd,A as $c,T as Yc,D as Cd,E as Pd,H as jc,I as Ld,J as Dd,K as Id,c as Ud,L as Fd,p as Nd,N as Kc,P as Ys,O as zn,Q as kd,V as Od,X as Fn,Y as zd,Z as Bd,_ as Hd,$ as Vd,a0 as Gd,a1 as Wd,a2 as Xd,a3 as _e,a4 as Su,a5 as qd,a6 as bu,a7 as $d,a8 as Eu,s as bi,a9 as Yd,aa as jd,ab as Kd,ac as Vr,ad as Zd,a as js,ae as Zc,q as vn,af as Jd,ag as Qd,ah as Jc,ai as tf,aj as Qc,ak as ef,al as nf,am as sf,an as rf,ao as af,ap as tl,F as of,aq as Ks,ar as cf,as as lf,at as el,au as hf,av as uf,aw as df,ax as Is,U as ke,ay as nl,az as Zs,aA as ff,aB as il,aC as sl,aD as pf,aE as mf,aF as gf,aG as vf,aH as ga,aI as va,aJ as xa,aK as xf,aL as _f,aM as Js,aN as Mf,aO as yf,aP as wf,aQ as rl,aR as _a,aS as Sf,aT as bf,aU as Ef,aV as al,aW as Tf,aX as Af,aY as Rf,W as Cf,aZ as Pf}from"./index-DpWk4yXw.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yc="180",Lf=0,ol=1,Df=2,Tu=1,Au=2,Un=3,ei=0,$e=1,ze=2,Nn=0,Jn=1,Ji=2,cl=3,ll=4,Ru=5,gi=100,If=101,Uf=102,Ff=103,Nf=104,Cu=200,kf=201,Of=202,zf=203,Kr=204,Ns=205,Bf=206,Hf=207,Vf=208,Gf=209,Wf=210,Xf=211,qf=212,$f=213,Yf=214,bo=0,Eo=1,To=2,Qi=3,Ao=4,Ro=5,Co=6,Po=7,wc=0,jf=1,Kf=2,Qn=0,Zf=1,Jf=2,Qf=3,tp=4,ep=5,np=6,ip=7,Pu=300,ts=301,es=302,Lo=303,Do=304,ca=306,ns=1e3,xi=1001,Io=1002,Ye=1003,sp=1004,Qs=1005,Ke=1006,Ma=1007,_i=1008,Tn=1009,Lu=1010,Du=1011,ks=1012,Sc=1013,ni=1014,Sn=1015,os=1016,bc=1017,Ec=1018,Os=1020,Iu=35902,Uu=35899,Fu=1021,Nu=1022,dn=1023,zs=1026,Bs=1027,Gs=1028,Tc=1029,ku=1030,Ac=1031,Rc=1033,Gr=33776,Wr=33777,Xr=33778,qr=33779,Uo=35840,Fo=35841,No=35842,ko=35843,Oo=36196,zo=37492,Bo=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,Xo=37812,qo=37813,$o=37814,Yo=37815,jo=37816,Ko=37817,Zo=37818,Jo=37819,Qo=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,ac=36285,oc=36286,rp=3200,ap=3201,Ou=0,op=1,Zn="",Me="srgb",is="srgb-linear",Zr="linear",ie="srgb",Ei=7680,hl=519,cp=512,lp=513,hp=514,zu=515,up=516,dp=517,fp=518,pp=519,cc=35044,ul=35048,dl="300 es",bn=2e3,Jr=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ya=Math.PI/180,lc=180/Math.PI;function ti(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[a&255]+Fe[a>>8&255]+Fe[a>>16&255]+Fe[a>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function $t(a,t,e){return Math.max(t,Math.min(e,a))}function mp(a,t){return(a%t+t)%t}function wa(a,t,e){return(1-e)*a+e*t}function wn(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function se(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),A=Math.atan2(T,p*_);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const x=o*_;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),f=c(i/2),g=c(s/2);switch(r){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+i*l-s*c,this._y=i*h+r*c+s*o-n*l,this._z=s*h+r*l+n*c-i*o,this._w=r*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*i-o*n),h=2*(o*e-s*i),u=2*(s*n-r*e);return this.x=e+c*l+r*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*r-n*c,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sa=new R,fl=new nn;class Vt{constructor(t,e,n,i,s,r,o,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,c,l)}set(t,e,n,i,s,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],_=i[1],M=i[4],x=i[7],T=i[2],A=i[5],L=i[8];return s[0]=r*v+o*_+c*T,s[3]=r*m+o*M+c*A,s[6]=r*p+o*x+c*L,s[1]=l*v+h*_+u*T,s[4]=l*m+h*M+u*A,s[7]=l*p+h*x+u*L,s[2]=d*v+f*_+g*T,s[5]=d*m+f*M+g*A,s[8]=d*p+f*x+g*L,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*s*h+n*o*c+i*s*l-i*r*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*r-o*l,d=o*c-h*s,f=l*s-r*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(o*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*c)*v,t[5]=(i*s-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-i*l,i*c,-i*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ba.makeScale(t,e)),this}rotate(t){return this.premultiply(ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ba=new Vt;function Bu(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Hs(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function gp(){const a=Hs("canvas");return a.style.display="block",a}const pl={};function Vs(a){a in pl||(pl[a]=!0,console.warn(a))}function vp(a,t,e){return new Promise(function(n,i){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ml=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){const a={enabled:!0,workingColorSpace:is,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ie&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ie&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Zr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[is]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),a}const Jt=xp();function kn(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Zi(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ti;class _p{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ti===void 0&&(Ti=Hs("canvas")),Ti.width=t.width,Ti.height=t.height;const i=Ti.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ti}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=kn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mp=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Ea(i[r].image)):s.push(Ea(i[r]))}else s=Ea(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ea(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?_p.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;const Ta=new R;class Ie extends cs{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=xi,i=xi,s=Ke,r=_i,o=dn,c=Tn,l=Ie.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ti(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Pu;Ie.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,e=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(f+1)/2,T=(p+1)/2,A=(h+d)/4,L=(u+v)/4,C=(g+m)/4;return M>x&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=A/n,s=L/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=C/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=L/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wp extends cs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Ie(i);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends wp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hu extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sp extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(s,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ds),er.subVectors(this.max,ds),Ai.subVectors(t.a,ds),Ri.subVectors(t.b,ds),Ci.subVectors(t.c,ds),Bn.subVectors(Ri,Ai),Hn.subVectors(Ci,Ri),oi.subVectors(Ai,Ci);let e=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-oi.z,oi.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,oi.z,0,-oi.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-oi.y,oi.x,0];return!Aa(e,Ai,Ri,Ci,er)||(e=[1,0,0,0,1,0,0,0,1],!Aa(e,Ai,Ri,Ci,er))?!1:(nr.crossVectors(Bn,Hn),e=[nr.x,nr.y,nr.z],Aa(e,Ai,Ri,Ci,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Rn=[new R,new R,new R,new R,new R,new R,new R,new R],fn=new R,tr=new ii,Ai=new R,Ri=new R,Ci=new R,Bn=new R,Hn=new R,oi=new R,ds=new R,er=new R,nr=new R,ci=new R;function Aa(a,t,e,n,i){for(let s=0,r=a.length-3;s<=r;s+=3){ci.fromArray(a,s);const o=i.x*Math.abs(ci.x)+i.y*Math.abs(ci.y)+i.z*Math.abs(ci.z),c=t.dot(ci),l=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const bp=new ii,fs=new R,Ra=new R;class On{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);const e=fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Ra)),this.expandByPoint(fs.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Cn=new R,Ca=new R,ir=new R,Vn=new R,Pa=new R,sr=new R,La=new R;class la{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ca.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Ca);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ir),o=Vn.dot(this.direction),c=-Vn.dot(ir),l=Vn.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*c-o,d=r*o-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*c)+l}else d=s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-r*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(r*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=r>0?-s:s,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ca).addScaledVector(ir,d),f}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);const n=Cn.dot(this.direction),i=Cn.dot(Cn)-n*n,s=t.radius*t.radius;if(i>s)return null;const r=Math.sqrt(s-i),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,i,s){Pa.subVectors(e,t),sr.subVectors(n,t),La.crossVectors(Pa,sr);let r=this.direction.dot(La),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Vn.subVectors(this.origin,t);const c=o*this.direction.dot(sr.crossVectors(Vn,sr));if(c<0)return null;const l=o*this.direction.dot(Pa.cross(Vn));if(l<0||c+l>r)return null;const h=-o*Vn.dot(La);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(t,e,n,i,s,r,o,c,l,h,u,d,f,g,v,m){Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,c,l,h,u,d,f,g,v,m)}set(t,e,n,i,s,r,o,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Pi.setFromMatrixColumn(t,0).length(),s=1/Pi.setFromMatrixColumn(t,1).length(),r=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=r*l,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=r*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=v-d*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const d=r*c,f=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*c,f=r*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Gn.crossVectors(n,Qe),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Gn.crossVectors(n,Qe)),Gn.normalize(),rr.crossVectors(Qe,Gn),i[0]=Gn.x,i[4]=rr.x,i[8]=Qe.x,i[1]=Gn.y,i[5]=rr.y,i[9]=Qe.y,i[2]=Gn.z,i[6]=rr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],x=n[11],T=n[15],A=i[0],L=i[4],C=i[8],y=i[12],w=i[1],D=i[5],k=i[9],B=i[13],W=i[2],q=i[6],G=i[10],tt=i[14],X=i[3],ot=i[7],ft=i[11],gt=i[15];return s[0]=r*A+o*w+c*W+l*X,s[4]=r*L+o*D+c*q+l*ot,s[8]=r*C+o*k+c*G+l*ft,s[12]=r*y+o*B+c*tt+l*gt,s[1]=h*A+u*w+d*W+f*X,s[5]=h*L+u*D+d*q+f*ot,s[9]=h*C+u*k+d*G+f*ft,s[13]=h*y+u*B+d*tt+f*gt,s[2]=g*A+v*w+m*W+p*X,s[6]=g*L+v*D+m*q+p*ot,s[10]=g*C+v*k+m*G+p*ft,s[14]=g*y+v*B+m*tt+p*gt,s[3]=_*A+M*w+x*W+T*X,s[7]=_*L+M*D+x*q+T*ot,s[11]=_*C+M*k+x*G+T*ft,s[15]=_*y+M*B+x*tt+T*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*f-n*c*f)+v*(+e*c*f-e*l*d+s*r*d-i*r*f+i*l*h-s*c*h)+m*(+e*l*u-e*o*f-s*r*u+n*r*f+s*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*r*u-n*r*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,M=g*d*l-h*m*l-g*c*f+r*m*f+h*c*p-r*d*p,x=h*v*l-g*u*l+g*o*f-r*v*f-h*o*p+r*u*p,T=g*u*c-h*v*c-g*o*d+r*v*d+h*o*m-r*u*m,A=e*_+n*M+i*x+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/A;return t[0]=_*L,t[1]=(v*d*s-u*m*s-v*i*f+n*m*f+u*i*p-n*d*p)*L,t[2]=(o*m*s-v*c*s+v*i*l-n*m*l-o*i*p+n*c*p)*L,t[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*f-n*c*f)*L,t[4]=M*L,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*L,t[6]=(g*c*s-r*m*s-g*i*l+e*m*l+r*i*p-e*c*p)*L,t[7]=(r*d*s-h*c*s+h*i*l-e*d*l-r*i*f+e*c*f)*L,t[8]=x*L,t[9]=(g*u*s-h*v*s-g*n*f+e*v*f+h*n*p-e*u*p)*L,t[10]=(r*v*s-g*o*s+g*n*l-e*v*l-r*n*p+e*o*p)*L,t[11]=(h*o*s-r*u*s-h*n*l+e*u*l+r*n*f-e*o*f)*L,t[12]=T*L,t[13]=(h*v*i-g*u*i+g*n*d-e*v*d-h*n*m+e*u*m)*L,t[14]=(g*o*i-r*v*i-g*n*c+e*v*c+r*n*m-e*o*m)*L,t[15]=(r*u*i-h*o*i+h*n*c-e*u*c-r*n*d+e*o*d)*L,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,c=t.z,l=s*r,h=s*o;return this.set(l*r+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*r,0,l*c-i*o,h*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,r=e._y,o=e._z,c=e._w,l=s+s,h=r+r,u=o+o,d=s*l,f=s*h,g=s*u,v=r*h,m=r*u,p=o*u,_=c*l,M=c*h,x=c*u,T=n.x,A=n.y,L=n.z;return i[0]=(1-(v+p))*T,i[1]=(f+x)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-x)*A,i[5]=(1-(d+p))*A,i[6]=(m+_)*A,i[7]=0,i[8]=(g+M)*L,i[9]=(m-_)*L,i[10]=(1-(d+v))*L,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Pi.set(i[0],i[1],i[2]).length();const r=Pi.set(i[4],i[5],i[6]).length(),o=Pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const l=1/s,h=1/r,u=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=bn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,v;if(c)g=s/(r-s),v=r*s/(r-s);else if(o===bn)g=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===Jr)g=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=bn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,v;if(c)g=1/(r-s),v=r/(r-s);else if(o===bn)g=-2/(r-s),v=-(r+s)/(r-s);else if(o===Jr)g=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new R,pn=new Ct,Ep=new R(0,0,0),Tp=new R(1,1,1),Gn=new R,rr=new R,Qe=new R,vl=new Ct,xl=new nn;class He{constructor(t=0,e=0,n=0,i=He.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],r=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xl.setFromEuler(this),this.setFromQuaternion(xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}He.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ap=0;const _l=new R,Li=new nn,Pn=new Ct,ar=new R,ps=new R,Rp=new R,Cp=new nn,Ml=new R(1,0,0),yl=new R(0,1,0),wl=new R(0,0,1),Sl={type:"added"},Pp={type:"removed"},Di={type:"childadded",child:null},Da={type:"childremoved",child:null};class ve extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new He,n=new nn,i=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Vt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Ml,t)}rotateY(t){return this.rotateOnAxis(yl,t)}rotateZ(t){return this.rotateOnAxis(wl,t)}translateOnAxis(t,e){return _l.copy(t).applyQuaternion(this.quaternion),this.position.add(_l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ml,t)}translateY(t){return this.translateOnAxis(yl,t)}translateZ(t){return this.translateOnAxis(wl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ar.copy(t):ar.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ps,ar,this.up):Pn.lookAt(ar,ps,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Pn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Di.child=t,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new R,Ln=new R,Ia=new R,Dn=new R,Ii=new R,Ui=new R,bl=new R,Ua=new R,Fa=new R,Na=new R,ka=new Yt,Oa=new Yt,za=new Yt;class un{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mn.subVectors(i,e),Ln.subVectors(n,e),Ia.subVectors(t,e);const r=mn.dot(mn),o=mn.dot(Ln),c=mn.dot(Ia),l=Ln.dot(Ln),h=Ln.dot(Ia),u=r*l-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(r*h-o*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,i,s,r,o,c){return this.getBarycoord(t,e,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dn.x),c.addScaledVector(r,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return ka.setScalar(0),Oa.setScalar(0),za.setScalar(0),ka.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),za.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ka,s.x),r.addScaledVector(Oa,s.y),r.addScaledVector(za,s.z),r}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Ln.subVectors(t,e),mn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return un.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let r,o;Ii.subVectors(i,n),Ui.subVectors(s,n),Ua.subVectors(t,n);const c=Ii.dot(Ua),l=Ui.dot(Ua);if(c<=0&&l<=0)return e.copy(n);Fa.subVectors(t,i);const h=Ii.dot(Fa),u=Ui.dot(Fa);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(Ii,r);Na.subVectors(t,s);const f=Ii.dot(Na),g=Ui.dot(Na);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ui,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return bl.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(bl,o);const p=1/(m+v+d);return r=v*p,o=d*p,e.copy(n).addScaledVector(Ii,r).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},or={h:0,s:0,l:0};function Ba(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=mp(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ba(r,s,t+1/3),this.g=Ba(r,s,t),this.b=Ba(r,s,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Jt.workingToColorSpace(Ne.copy(this),t),Math.round($t(Ne.r*255,0,255))*65536+Math.round($t(Ne.g*255,0,255))*256+Math.round($t(Ne.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ne.copy(this),e);const n=Ne.r,i=Ne.g,s=Ne.b,r=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const u=r-o;switch(l=h<=.5?u/(r+o):u/(2-r-o),r){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Me){Jt.workingToColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,i=Ne.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(or);const n=wa(Wn.h,or.h,e),i=wa(Wn.s,or.s,e),s=wa(Wn.l,or.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Dt;Dt.NAMES=Vu;let Lp=0;class wi extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=Jn,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Ns,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jn&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ns&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const r=[];for(const o in s){const c=s[o];delete c.metadata,r.push(c)}return r}if(e){const s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Be extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new R,cr=new Rt;let Dp=0;class le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}}class Gu extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wu extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xt extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ip=0;const cn=new Ct,Ha=new ve,Fi=new R,tn=new ii,ms=new ii,Re=new R;class ae extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Wu:Gu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Vt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(tn.min,ms.min),tn.expandByPoint(Re),Re.addVectors(tn.max,ms.max),tn.expandByPoint(Re)):(tn.expandByPoint(ms.min),tn.expandByPoint(ms.max))}tn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Re.fromBufferAttribute(o,l),c&&(Fi.fromBufferAttribute(t,l),Re.add(Fi)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new R,c[C]=new R;const l=new R,h=new R,u=new R,d=new Rt,f=new Rt,g=new Rt,v=new R,m=new R;function p(C,y,w){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[C].add(v),o[y].add(v),o[w].add(v),c[C].add(m),c[y].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,y=_.length;C<y;++C){const w=_[C],D=w.start,k=w.count;for(let B=D,W=D+k;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new R,x=new R,T=new R,A=new R;function L(C){T.fromBufferAttribute(i,C),A.copy(T);const y=o[C];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(A,y);const D=x.dot(c[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,D)}for(let C=0,y=_.length;C<y;++C){const w=_[C],D=w.start,k=w.count;for(let B=D,W=D+k;B<W;B+=3)L(t.getX(B+0)),L(t.getX(B+1)),L(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new R,s=new R,r=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new le(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ae,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new Ct,li=new la,lr=new On,Tl=new R,hr=new R,ur=new R,dr=new R,Va=new R,fr=new R,Al=new R,pr=new R;class Qt extends ve{constructor(t=new ae,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){fr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(Va.fromBufferAttribute(u,t),r?fr.addScaledVector(Va,h):fr.addScaledVector(Va.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(s),li.copy(t.ray).recast(t.near),!(lr.containsPoint(li.origin)===!1&&(li.intersectSphere(lr,Tl)===null||li.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(El.copy(s).invert(),li.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=M;x<T;x+=3){const A=o.getX(x),L=o.getX(x+1),C=o.getX(x+2);i=mr(this,p,t,n,l,h,u,A,L,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);i=mr(this,r,t,n,l,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],_=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=M;x<T;x+=3){const A=x,L=x+1,C=x+2;i=mr(this,p,t,n,l,h,u,A,L,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,M=m+1,x=m+2;i=mr(this,r,t,n,l,h,u,_,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Up(a,t,e,n,i,s,r,o){let c;if(t.side===$e?c=n.intersectTriangle(r,s,i,!0,o):c=n.intersectTriangle(i,s,r,t.side===ei,o),c===null)return null;pr.copy(o),pr.applyMatrix4(a.matrixWorld);const l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:a}}function mr(a,t,e,n,i,s,r,o,c,l){a.getVertexPosition(o,hr),a.getVertexPosition(c,ur),a.getVertexPosition(l,dr);const h=Up(a,t,e,n,hr,ur,dr,Al);if(h){const u=new R;un.getBarycoord(Al,hr,ur,dr,u),i&&(h.uv=un.getInterpolatedAttribute(i,o,c,l,u,new Rt)),s&&(h.uv1=un.getInterpolatedAttribute(s,o,c,l,u,new Rt)),r&&(h.normal=un.getInterpolatedAttribute(r,o,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new R,materialIndex:0};un.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class De extends ae{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};const o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function g(v,m,p,_,M,x,T,A,L,C,y){const w=x/L,D=T/C,k=x/2,B=T/2,W=A/2,q=L+1,G=C+1;let tt=0,X=0;const ot=new R;for(let ft=0;ft<G;ft++){const gt=ft*D-B;for(let Wt=0;Wt<q;Wt++){const oe=Wt*w-k;ot[v]=oe*_,ot[m]=gt*M,ot[p]=W,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=A>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Wt/L),u.push(1-ft/C),tt+=1}}for(let ft=0;ft<C;ft++)for(let gt=0;gt<L;gt++){const Wt=d+gt+q*ft,oe=d+gt+q*(ft+1),ue=d+(gt+1)+q*(ft+1),te=d+(gt+1)+q*ft;c.push(Wt,oe,te),c.push(oe,ue,te),X+=6}o.addGroup(f,X,y),f+=X,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ss(a){const t={};for(const e in a){t[e]={};for(const n in a[e]){const i=a[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(a){const t={};for(let e=0;e<a.length;e++){const n=ss(a[e]);for(const i in n)t[i]=n[i]}return t}function Fp(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Xu(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Np={clone:ss,merge:Xe};var kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ve extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qu extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new R,Rl=new Rt,Cl=new Rt;class en extends qu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Rl,Cl),e.subVectors(Cl,Rl)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/c,e-=r.offsetY*n/l,i*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,ki=1;class zp extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Ni,ki,t,e);i.layers=this.layers,this.add(i);const s=new en(Ni,ki,t,e);s.layers=this.layers,this.add(s);const r=new en(Ni,ki,t,e);r.layers=this.layers,this.add(r);const o=new en(Ni,ki,t,e);o.layers=this.layers,this.add(o);const c=new en(Ni,ki,t,e);c.layers=this.layers,this.add(c);const l=new en(Ni,ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,c]=e;for(const l of e)this.remove(l);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $u extends Ie{constructor(t=[],e=ts,n,i,s,r,o,c,l,h){super(t,e,n,i,s,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Bp extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new $u(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),s=new Ve({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Nn});s.uniforms.tEquirect.value=e;const r=new Qt(i,s),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Ke),new zp(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Mi extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hp={type:"move"};class Ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Lc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new Lc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vp extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new R;class Qr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yu extends wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Oi;const gs=new R,zi=new R,Bi=new R,Hi=new Rt,vs=new Rt,ju=new Ct,gr=new R,xs=new R,vr=new R,Pl=new Rt,Wa=new Rt,Ll=new Rt;class Wp extends ve{constructor(t=new Yu){if(super(),this.isSprite=!0,this.type="Sprite",Oi===void 0){Oi=new ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gp(e,5);Oi.setIndex([0,1,2,0,2,3]),Oi.setAttribute("position",new Qr(n,3,0,!1)),Oi.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Oi,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-Bi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const r=this.center;xr(gr.set(-.5,-.5,0),Bi,r,zi,i,s),xr(xs.set(.5,-.5,0),Bi,r,zi,i,s),xr(vr.set(.5,.5,0),Bi,r,zi,i,s),Pl.set(0,0),Wa.set(1,0),Ll.set(1,1);let o=t.ray.intersectTriangle(gr,xs,vr,!1,gs);if(o===null&&(xr(xs.set(-.5,.5,0),Bi,r,zi,i,s),Wa.set(0,1),o=t.ray.intersectTriangle(gr,vr,xs,!1,gs),o===null))return;const c=t.ray.origin.distanceTo(gs);c<t.near||c>t.far||e.push({distance:c,point:gs.clone(),uv:un.getInterpolation(gs,gr,xs,vr,Pl,Wa,Ll,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function xr(a,t,e,n,i,s){Hi.subVectors(a,e).addScalar(.5).multiply(n),i!==void 0?(vs.x=s*Hi.x-i*Hi.y,vs.y=i*Hi.x+s*Hi.y):vs.copy(Hi),a.copy(t),a.x+=vs.x,a.y+=vs.y,a.applyMatrix4(ju)}class Dc extends Ie{constructor(t=null,e=1,n=1,i,s,r,o,c,l=Ye,h=Ye,u,d){super(null,r,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sn extends le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vi=new Ct,Dl=new Ct,_r=[],Il=new ii,Xp=new Ct,_s=new Qt,Ms=new On;class Le extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Il.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Ms.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Vi),Dl.multiplyMatrices(n,Vi),_s.matrixWorld=Dl,_s.raycast(t,_r);for(let r=0,o=_r.length;r<o;r++){const c=_r[r];c.instanceId=s,c.object=this,e.push(c)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dc(new Float32Array(i*this.count),i,this.count,Gs,Sn));const s=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=i*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xa=new R,qp=new R,$p=new Vt;class pi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Xa.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Xa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$p.getNormalMatrix(t),i=this.coplanarPoint(Xa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hi=new On,Yp=new Rt(.5,.5),Mr=new R;class ha{constructor(t=new pi,e=new pi,n=new pi,i=new pi,s=new pi,r=new pi){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){const i=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],M=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,f-h,p-g,T-_).normalize(),i[1].setComponents(l+r,f+h,p+g,T+_).normalize(),i[2].setComponents(l+o,f+u,p+v,T+M).normalize(),i[3].setComponents(l-o,f-u,p-v,T-M).normalize(),n)i[4].setComponents(c,d,m,x).normalize(),i[5].setComponents(l-c,f-d,p-m,T-x).normalize();else if(i[4].setComponents(l-c,f-d,p-m,T-x).normalize(),e===bn)i[5].setComponents(l+c,f+d,p+m,T+x).normalize();else if(e===Jr)i[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);const e=Yp.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Mr.x=i.normal.x>0?t.max.x:t.min.x,Mr.y=i.normal.y>0?t.max.y:t.min.y,Mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class jp extends wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new R,ea=new R,Ul=new Ct,ys=new la,yr=new On,qa=new R,Fl=new R;class Kp extends ve{constructor(t=new ae,e=new jp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)ta.fromBufferAttribute(e,i-1),ea.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(i),yr.radius+=s,t.ray.intersectsSphere(yr)===!1)return;Ul.copy(i).invert(),ys.copy(t.ray).applyMatrix4(Ul);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=h.getX(v),_=h.getX(v+1),M=wr(this,t,ys,c,p,_,v);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=wr(this,t,ys,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=l){const p=wr(this,t,ys,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=wr(this,t,ys,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function wr(a,t,e,n,i,s,r){const o=a.geometry.attributes.position;if(ta.fromBufferAttribute(o,i),ea.fromBufferAttribute(o,s),e.distanceSqToSegment(ta,ea,qa,Fl)>n)return;qa.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(qa);if(!(l<t.near||l>t.far))return{distance:l,point:Fl.clone().applyMatrix4(a.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:a}}const Nl=new R,kl=new R;class Zp extends Kp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Nl.fromBufferAttribute(e,i),kl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nl.distanceTo(kl);t.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rn extends Ie{constructor(t,e,n,i,s,r,o,c,l){super(t,e,n,i,s,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ic extends Ie{constructor(t,e,n=ni,i,s,r,o=Ye,c=Ye,l,h=zs,u=1){if(h!==zs&&h!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,r,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ku extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Uc extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],r=[],o=[],c=[],l=new R,h=new Rt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rs extends ae{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function _(){const x=new R,T=new R;let A=0;const L=(e-t)/n;for(let C=0;C<=s;C++){const y=[],w=C/s,D=w*(e-t)+t;for(let k=0;k<=i;k++){const B=k/i,W=B*c+o,q=Math.sin(W),G=Math.cos(W);T.x=D*q,T.y=-w*n+m,T.z=D*G,u.push(T.x,T.y,T.z),x.set(q,L,G).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-w),y.push(g++)}v.push(y)}for(let C=0;C<i;C++)for(let y=0;y<s;y++){const w=v[y][C],D=v[y+1][C],k=v[y+1][C+1],B=v[y][C+1];(t>0||y!==0)&&(h.push(w,D,B),A+=3),(e>0||y!==s-1)&&(h.push(D,k,B),A+=3)}l.addGroup(p,A,0),p+=A}function M(x){const T=g,A=new Rt,L=new R;let C=0;const y=x===!0?t:e,w=x===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const D=g;for(let k=0;k<=i;k++){const W=k/i*c+o,q=Math.cos(W),G=Math.sin(W);L.x=y*G,L.y=m*w,L.z=y*q,u.push(L.x,L.y,L.z),d.push(0,w,0),A.x=q*.5+.5,A.y=G*.5*w+.5,f.push(A.x,A.y),g++}for(let k=0;k<i;k++){const B=T+k,W=D+k;x===!0?h.push(W,W+1,B):h.push(W+1,W,B),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],r=[];o(i),l(n),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new R,x=new R,T=new R;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],x),f(e[A+2],T),c(M,x,T,_)}function c(_,M,x,T){const A=T+1,L=[];for(let C=0;C<=A;C++){L[C]=[];const y=_.clone().lerp(x,C/A),w=M.clone().lerp(x,C/A),D=A-C;for(let k=0;k<=D;k++)k===0&&C===A?L[C][k]=y:L[C][k]=y.clone().lerp(w,k/D)}for(let C=0;C<A;C++)for(let y=0;y<2*(A-C)-1;y++){const w=Math.floor(y/2);y%2===0?(d(L[C][w+1]),d(L[C+1][w]),d(L[C][w])):(d(L[C][w+1]),d(L[C+1][w+1]),d(L[C+1][w]))}}function l(_){const M=new R;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(_),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const _=new R;for(let M=0;M<s.length;M+=3){_.x=s[M+0],_.y=s[M+1],_.z=s[M+2];const x=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;r.push(x,1-T)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const M=r[_+0],x=r[_+2],T=r[_+4],A=Math.max(M,x,T),L=Math.min(M,x,T);A>.9&&L<.1&&(M<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const _=new R,M=new R,x=new R,T=new R,A=new Rt,L=new Rt,C=new Rt;for(let y=0,w=0;y<s.length;y+=9,w+=6){_.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),A.set(r[w+0],r[w+1]),L.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),T.copy(_).add(M).add(x).divideScalar(3);const D=m(T);v(A,w+0,_,D),v(L,w+2,M,D),v(C,w+4,x,D)}}function v(_,M,x,T){T<0&&_.x===1&&(r[M]=_.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class Ws extends Fc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ws(t.radius,t.detail)}}class qe extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,r=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-r;for(let M=0;M<l;M++){const x=M*u-s;g.push(x,-_,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const M=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),A=_+1+l*p;f.push(M,x,A),f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xs extends ae{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*s)*Math.sin(r+M*o),u.y=t*Math.cos(r+M*o),u.z=t*Math.sin(i+A*s)*Math.sin(r+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-M),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=h[p][_+1],x=h[p][_],T=h[p+1][_],A=h[p+1][_+1];(p!==0||r>0)&&f.push(M,x,A),(p!==n-1||c<Math.PI)&&f.push(x,T,A)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class be extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ou,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jp extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qp extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $a={enabled:!1,files:{},add:function(a,t){this.enabled!==!1&&(this.files[a]=t)},get:function(a){if(this.enabled!==!1)return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};class tm{constructor(t,e,n){const i=this;let s=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,o),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const em=new tm;class Nc{constructor(t){this.manager=t!==void 0?t:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gi=new WeakMap;class nm extends Nc{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=$a.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let u=Gi.get(r);u===void 0&&(u=[],Gi.set(r,u)),u.push({onLoad:e,onError:i})}return r}const o=Hs("img");function c(){h(),e&&e(this);const u=Gi.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Gi.delete(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),$a.remove(`image:${t}`);const d=Gi.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Gi.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$a.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class im extends Nc{constructor(t){super(t)}load(t,e,n,i){const s=new Ie,r=new nm(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class ua extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sm extends ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ya=new Ct,Ol=new R,zl=new R;class Zu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ol.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ol),zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zl),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bl=new Ct,ws=new R,ja=new R;class rm extends Zu{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(ws),ja.copy(n.position),ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ja),n.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),Bl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bl,n.coordinateSystem,n.reversedDepth)}}class Hl extends ua{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kc extends qu{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class am extends Zu{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class om extends ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new am}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cm extends ua{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class da extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class lm extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Vl=new Ct;class Ju{constructor(t,e,n=0,i=1/0){this.ray=new la(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(t,e=!0,n=[]){return hc(t,this,n,e),n.sort(Gl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)hc(t[i],this,n,e);return n.sort(Gl),n}}function Gl(a,t){return a.distance-t.distance}function hc(a,t,e,n){let i=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=a.children;for(let r=0,o=s.length;r<o;r++)hc(s[r],t,e,!0)}}function Wl(a,t,e,n){const i=hm(n);switch(e){case Fu:return a*t;case Gs:return a*t/i.components*i.byteLength;case Tc:return a*t/i.components*i.byteLength;case ku:return a*t*2/i.components*i.byteLength;case Ac:return a*t*2/i.components*i.byteLength;case Nu:return a*t*3/i.components*i.byteLength;case dn:return a*t*4/i.components*i.byteLength;case Rc:return a*t*4/i.components*i.byteLength;case Gr:case Wr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Xr:case qr:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Fo:case ko:return Math.max(a,16)*Math.max(t,8)/4;case Uo:case No:return Math.max(a,8)*Math.max(t,8)/2;case Oo:case zo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case qo:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(a/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(a/4)*Math.ceil(t/4)*8;case ac:case oc:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(a){switch(a){case Tn:case Lu:return{byteLength:1,components:1};case ks:case Du:case os:return{byteLength:2,components:1};case bc:case Ec:return{byteLength:2,components:4};case ni:case Sc:case Sn:return{byteLength:4,components:1};case Iu:case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qu(){let a=null,t=!1,e=null,n=null;function i(s,r){e(s,r),n=a.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=a.requestAnimationFrame(i),t=!0)},stop:function(){a.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function um(a){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=a.createBuffer();a.bindBuffer(c,d),a.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=a.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=a.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=a.SHORT;else if(l instanceof Uint32Array)f=a.UNSIGNED_INT;else if(l instanceof Int32Array)f=a.INT;else if(l instanceof Int8Array)f=a.BYTE;else if(l instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(a.bindBuffer(l,o),u.length===0)a.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];a.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(a.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:r}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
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
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Eg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Og=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:vm,aomap_fragment:xm,aomap_pars_fragment:_m,batching_pars_vertex:Mm,batching_vertex:ym,begin_vertex:wm,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:Em,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Im,color_vertex:Um,common:Fm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:km,displacementmap_pars_vertex:Om,displacementmap_vertex:zm,emissivemap_fragment:Bm,emissivemap_pars_fragment:Hm,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:jm,fog_pars_vertex:Km,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:v0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:M0,map_particle_pars_fragment:y0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:I0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:O0,opaque_fragment:z0,packing:B0,premultiplied_alpha_fragment:H0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Y0,shadowmap_vertex:j0,shadowmask_pars_fragment:K0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:ag,uv_pars_fragment:og,uv_pars_vertex:cg,uv_vertex:lg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:vg,depth_frag:xg,distanceRGBA_vert:_g,distanceRGBA_frag:Mg,equirect_vert:yg,equirect_frag:wg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:Eg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ig,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Ng,meshtoon_vert:kg,meshtoon_frag:Og,points_vert:zg,points_frag:Bg,shadow_vert:Hg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Wg},lt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},yn={basic:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Xe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Xe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Xe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Xe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Xe([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Xe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Xe([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Xe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Xe([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Xe([lt.common,lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Xe([lt.lights,lt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};yn.physical={uniforms:Xe([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const Sr={r:0,b:0,g:0},ui=new He,Xg=new Ct;function qg(a,t,e,n,i,s,r){const o=new Dt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=g(M);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);const A=a.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(a.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===ca)?(h===void 0&&(h=new Qt(new De(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:ss(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ui.copy(x.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(ui)),h.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ie,(u!==T||d!==T.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Qt(new qe(2,2),new Ve({name:"BackgroundMaterial",uniforms:ss(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(T.colorSpace)!==ie,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==a.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=a.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Sr,Xu(a)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,x,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m,dispose:_}}function $g(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,r=!1;function o(w,D,k,B,W){let q=!1;const G=u(B,k,D);s!==G&&(s=G,l(s.object)),q=f(w,B,k,W),q&&g(w,B,k,W),W!==null&&t.update(W,a.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(w,D,k,B),W!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return a.createVertexArray()}function l(w){return a.bindVertexArray(w)}function h(w){return a.deleteVertexArray(w)}function u(w,D,k){const B=k.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let q=W[D.id];q===void 0&&(q={},W[D.id]=q);let G=q[B];return G===void 0&&(G=d(c()),q[B]=G),G}function d(w){const D=[],k=[],B=[];for(let W=0;W<e;W++)D[W]=0,k[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,D,k,B){const W=s.attributes,q=D.attributes;let G=0;const tt=k.getAttributes();for(const X in tt)if(tt[X].location>=0){const ft=W[X];let gt=q[X];if(gt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(w,D,k,B){const W={},q=D.attributes;let G=0;const tt=k.getAttributes();for(const X in tt)if(tt[X].location>=0){let ft=q[X];ft===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));const gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),W[X]=gt,G++}s.attributes=W,s.attributesNum=G,s.index=B}function v(){const w=s.newAttributes;for(let D=0,k=w.length;D<k;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){const k=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;k[w]=1,B[w]===0&&(a.enableVertexAttribArray(w),B[w]=1),W[w]!==D&&(a.vertexAttribDivisor(w,D),W[w]=D)}function _(){const w=s.newAttributes,D=s.enabledAttributes;for(let k=0,B=D.length;k<B;k++)D[k]!==w[k]&&(a.disableVertexAttribArray(k),D[k]=0)}function M(w,D,k,B,W,q,G){G===!0?a.vertexAttribIPointer(w,D,k,W,q):a.vertexAttribPointer(w,D,k,B,W,q)}function x(w,D,k,B){v();const W=B.attributes,q=k.getAttributes(),G=D.defaultAttributeValues;for(const tt in q){const X=q[tt];if(X.location>=0){let ot=W[tt];if(ot===void 0&&(tt==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),tt==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor)),ot!==void 0){const ft=ot.normalized,gt=ot.itemSize,Wt=t.get(ot);if(Wt===void 0)continue;const oe=Wt.buffer,ue=Wt.type,te=Wt.bytesPerElement,K=ue===a.INT||ue===a.UNSIGNED_INT||ot.gpuType===Sc;if(ot.isInterleavedBufferAttribute){const Q=ot.data,vt=Q.stride,kt=ot.offset;if(Q.isInstancedInterleavedBuffer){for(let Tt=0;Tt<X.locationSize;Tt++)p(X.location+Tt,Q.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt);a.bindBuffer(a.ARRAY_BUFFER,oe);for(let Tt=0;Tt<X.locationSize;Tt++)M(X.location+Tt,gt/X.locationSize,ue,ft,vt*te,(kt+gt/X.locationSize*Tt)*te,K)}else{if(ot.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)p(X.location+Q,ot.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q);a.bindBuffer(a.ARRAY_BUFFER,oe);for(let Q=0;Q<X.locationSize;Q++)M(X.location+Q,gt/X.locationSize,ue,ft,gt*te,gt/X.locationSize*Q*te,K)}}else if(G!==void 0){const ft=G[tt];if(ft!==void 0)switch(ft.length){case 2:a.vertexAttrib2fv(X.location,ft);break;case 3:a.vertexAttrib3fv(X.location,ft);break;case 4:a.vertexAttrib4fv(X.location,ft);break;default:a.vertexAttrib1fv(X.location,ft)}}}}_()}function T(){C();for(const w in n){const D=n[w];for(const k in D){const B=D[k];for(const W in B)h(B[W].object),delete B[W];delete D[k]}delete n[w]}}function A(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const k in D){const B=D[k];for(const W in B)h(B[W].object),delete B[W];delete D[k]}delete n[w.id]}function L(w){for(const D in n){const k=n[D];if(k[w.id]===void 0)continue;const B=k[w.id];for(const W in B)h(B[W].object),delete B[W];delete k[w.id]}}function C(){y(),r=!0,s!==i&&(s=i,l(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Yg(a,t,e){let n;function i(l){n=l}function s(l,h){a.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,u){u!==0&&(a.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function jg(a,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const L=t.get("EXT_texture_filter_anisotropic");i=a.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){return!(L!==dn&&n.convert(L)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const C=L===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Tn&&n.convert(L)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Sn&&!C)}function c(L){if(L==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),_=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),M=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function Kg(a){const t=this;let e=null,n=0,i=!1,s=!1;const r=new pi,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=a.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const _=s?0:n,M=_*4;let x=p.clippingState||null;c.value=x,x=h(g,d,M,f);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Zg(a){let t=new WeakMap;function e(r,o){return o===Lo?r.mapping=ts:o===Do&&(r.mapping=es),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Lo||o===Do)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Bp(c.height);return l.fromEquirectangularTexture(a,r),t.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const ji=4,Xl=[.125,.215,.35,.446,.526,.582],vi=20,Ka=new kc,ql=new Dt;let Za=null,Ja=0,Qa=0,to=!1;const mi=(1+Math.sqrt(5))/2,Wi=1/mi,$l=[new R(-mi,Wi,0),new R(mi,Wi,0),new R(-Wi,0,mi),new R(Wi,0,mi),new R(0,mi,-Wi),new R(0,mi,Wi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Jg=new R;class Yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:r=256,position:o=Jg}=s;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,Ja,Qa),this._renderer.xr.enabled=to,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:os,format:dn,colorSpace:is,depthBuffer:!1},i=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(s)),this._blurMaterial=tv(s,t,e)}return i}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,i,s){const c=new en(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ql),u.toneMapping=Qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const v=new Be({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new Qt(new De,v);let p=!1;const _=t.background;_?_.isColor&&(v.color.copy(_),t.background=null,p=!0):(v.color.copy(ql),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const T=this._cubeSize;br(i,x*T,M>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ts||t.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());const s=i?this._cubemapMaterial:this._equirectMaterial,r=new Qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;br(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$l[(i-s-1)%$l.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,i,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Qt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):vi;m>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let _=0;for(let L=0;L<vi;++L){const C=L/v,y=Math.exp(-C*C/2);p.push(y),L===0?_+=y:L<m&&(_+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[i],T=3*x*(i>M-ji?i-M+ji:0),A=4*(this._cubeSize-x);br(e,T,A,3*x,2*x),c.setRenderTarget(e),c.render(u,Ka)}}function Qg(a){const t=[],e=[],n=[];let i=a;const s=a-ji+1+Xl.length;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);let c=1/o;r>a-ji?c=Xl[r-a+ji-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const L=A%3*2/3-1,C=A>2?0:-1,y=[L,C,0,L+2/3,C,0,L+2/3,C+1,0,L,C,0,L+2/3,C+1,0,L,C+1,0];_.set(y,v*g*A),M.set(d,m*g*A);const w=[A,A,A,A,A,A];x.set(w,p*g*A)}const T=new ae;T.setAttribute("position",new le(_,v)),T.setAttribute("uv",new le(M,m)),T.setAttribute("faceIndex",new le(x,p)),t.push(T),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(a,t,e){const n=new En(a,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(a,t,e,n,i){a.viewport.set(t,e,n,i),a.scissor.set(t,e,n,i)}function tv(a,t,e){const n=new Float32Array(vi),i=new R(0,1,0);return new Ve({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Kl(){return new Ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Zl(){return new Ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function ev(a){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Lo||c===Do,h=c===ts||c===es;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Yl(a)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Yl(a)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function nv(a){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=a.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function iv(a,t,e,n){const i={},s=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],a.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let M=0,x=_.length;M<x;M+=3){const T=_[M+0],A=_[M+1],L=_[M+2];d.push(T,A,A,L,L,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const T=M+0,A=M+1,L=M+2;d.push(T,A,A,L,L,T)}}else return;const m=new(Bu(d)?Wu:Gu)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function sv(a,t,e){let n;function i(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function c(d,f){a.drawElements(n,f,s,d*r),e.update(f,n,1)}function l(d,f,g){g!==0&&(a.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rv(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case a.TRIANGLES:e.triangles+=o*(s/3);break;case a.LINES:e.lines+=o*(s/2);break;case a.LINE_STRIP:e.lines+=o*(s-1);break;case a.LINE_LOOP:e.lines+=o*s;break;case a.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function av(a,t,e){const n=new WeakMap,i=new Yt;function s(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*T*4*u),L=new Hu(A,x,T,u);L.type=Sn,L.needsUpdate=!0;const C=M*4;for(let w=0;w<u;w++){const D=m[w],k=p[w],B=_[w],W=x*T*4*w;for(let q=0;q<D.count;q++){const G=q*C;f===!0&&(i.fromBufferAttribute(D,q),A[W+G+0]=i.x,A[W+G+1]=i.y,A[W+G+2]=i.z,A[W+G+3]=0),g===!0&&(i.fromBufferAttribute(k,q),A[W+G+4]=i.x,A[W+G+5]=i.y,A[W+G+6]=i.z,A[W+G+7]=0),v===!0&&(i.fromBufferAttribute(B,q),A[W+G+8]=i.x,A[W+G+9]=i.y,A[W+G+10]=i.z,A[W+G+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:L,size:new Rt(x,T)},n.set(o,d),o.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(a,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(a,"morphTargetBaseInfluence",g),c.getUniforms().setValue(a,"morphTargetInfluences",l)}c.getUniforms().setValue(a,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(a,"morphTargetsTextureSize",d.size)}return{update:s}}function ov(a,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,a.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,a.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function r(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}const td=new Ie,Jl=new Ic(1,1),ed=new Hu,nd=new Sp,id=new $u,Ql=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function ls(a,t,e){const n=a[0];if(n<=0||n>0)return a;const i=t*e;let s=Ql[i];if(s===void 0&&(s=new Float32Array(i),Ql[i]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,a[r].toArray(s,o)}return s}function Ee(a,t){if(a.length!==t.length)return!1;for(let e=0,n=a.length;e<n;e++)if(a[e]!==t[e])return!1;return!0}function Te(a,t){for(let e=0,n=t.length;e<n;e++)a[e]=t[e]}function fa(a,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=a.allocateTextureUnit();return e}function cv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function lv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2fv(this.addr,t),Te(e,t)}}function hv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;a.uniform3fv(this.addr,t),Te(e,t)}}function uv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4fv(this.addr,t),Te(e,t)}}function dv(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ih.set(n),a.uniformMatrix2fv(this.addr,!1,ih),Te(e,n)}}function fv(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;nh.set(n),a.uniformMatrix3fv(this.addr,!1,nh),Te(e,n)}}function pv(a,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;eh.set(n),a.uniformMatrix4fv(this.addr,!1,eh),Te(e,n)}}function mv(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function gv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2iv(this.addr,t),Te(e,t)}}function vv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;a.uniform3iv(this.addr,t),Te(e,t)}}function xv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4iv(this.addr,t),Te(e,t)}}function _v(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function Mv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;a.uniform2uiv(this.addr,t),Te(e,t)}}function yv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;a.uniform3uiv(this.addr,t),Te(e,t)}}function wv(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;a.uniform4uiv(this.addr,t),Te(e,t)}}function Sv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i);let s;this.type===a.SAMPLER_2D_SHADOW?(Jl.compareFunction=zu,s=Jl):s=td,e.setTexture2D(t||s,i)}function bv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nd,i)}function Ev(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||id,i)}function Tv(a,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ed,i)}function Av(a){switch(a){case 5126:return cv;case 35664:return lv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return Mv;case 36295:return yv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(a,t){a.uniform1fv(this.addr,t)}function Cv(a,t){const e=ls(t,this.size,2);a.uniform2fv(this.addr,e)}function Pv(a,t){const e=ls(t,this.size,3);a.uniform3fv(this.addr,e)}function Lv(a,t){const e=ls(t,this.size,4);a.uniform4fv(this.addr,e)}function Dv(a,t){const e=ls(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Iv(a,t){const e=ls(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Uv(a,t){const e=ls(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Fv(a,t){a.uniform1iv(this.addr,t)}function Nv(a,t){a.uniform2iv(this.addr,t)}function kv(a,t){a.uniform3iv(this.addr,t)}function Ov(a,t){a.uniform4iv(this.addr,t)}function zv(a,t){a.uniform1uiv(this.addr,t)}function Bv(a,t){a.uniform2uiv(this.addr,t)}function Hv(a,t){a.uniform3uiv(this.addr,t)}function Vv(a,t){a.uniform4uiv(this.addr,t)}function Gv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);Ee(n,s)||(a.uniform1iv(this.addr,s),Te(n,s));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||td,s[r])}function Wv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);Ee(n,s)||(a.uniform1iv(this.addr,s),Te(n,s));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||nd,s[r])}function Xv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);Ee(n,s)||(a.uniform1iv(this.addr,s),Te(n,s));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||id,s[r])}function qv(a,t,e){const n=this.cache,i=t.length,s=fa(e,i);Ee(n,s)||(a.uniform1iv(this.addr,s),Te(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ed,s[r])}function $v(a){switch(a){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Iv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Nv;case 35668:case 35672:return kv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return Bv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}class Yv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Av(e.type)}}class jv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$v(e.type)}}class Kv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,r=i.length;s!==r;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const eo=/(\w+)(\])?(\[|\.)?/g;function sh(a,t){a.seq.push(t),a.map[t.id]=t}function Zv(a,t,e){const n=a.name,i=n.length;for(eo.lastIndex=0;;){const s=eo.exec(n),r=eo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===i){sh(e,l===void 0?new Yv(o,a,t):new jv(o,a,t));break}else{let u=e.map[o];u===void 0&&(u=new Kv(o),sh(e,u)),e=u}}}class $r{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);Zv(s,r,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function rh(a,t,e){const n=a.createShader(t);return a.shaderSource(n,e),a.compileShader(n),n}const Jv=37297;let Qv=0;function tx(a,t){const e=a.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=i;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ah=new Vt;function ex(a){Jt._getMatrix(ah,Jt.workingColorSpace,a);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(a)){case Zr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function oh(a,t,e){const n=a.getShaderParameter(t,a.COMPILE_STATUS),s=(a.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tx(a.getShaderSource(t),o)}else return s}function nx(a,t){const e=ex(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(a,t){let e;switch(t){case Zf:e="Linear";break;case Jf:e="Reinhard";break;case Qf:e="Cineon";break;case tp:e="ACESFilmic";break;case np:e="AgX";break;case ip:e="Neutral";break;case ep:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new R;function sx(){Jt.getLuminanceCoefficients(Er);const a=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function ax(a){const t=[];for(const e in a){const n=a[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ox(a,t){const e={},n=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=a.getActiveAttrib(t,i),r=s.name;let o=1;s.type===a.FLOAT_MAT2&&(o=2),s.type===a.FLOAT_MAT3&&(o=3),s.type===a.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:a.getAttribLocation(t,r),locationSize:o}}return e}function Ds(a){return a!==""}function ch(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(a){return a.replace(cx,hx)}const lx=new Map;function hx(a,t){let e=zt[t];if(e===void 0){const n=lx.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return uc(e)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(a){return a.replace(ux,dx)}function dx(a,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function uh(a){let t=`precision ${a.precision} float;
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
#define LOW_PRECISION`),t}function fx(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function px(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mx(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function gx(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case wc:t="ENVMAP_BLENDING_MULTIPLY";break;case jf:t="ENVMAP_BLENDING_MIX";break;case Kf:t="ENVMAP_BLENDING_ADD";break}return t}function vx(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xx(a,t,e,n){const i=a.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=fx(e),l=px(e),h=mx(e),u=gx(e),d=vx(e),f=rx(e),g=ax(s),v=i.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),sx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),r=uc(r),r=ch(r,e),r=lh(r,e),o=uc(o),o=ch(o,e),o=lh(o,e),r=hh(r),o=hh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+r,x=_+p+o,T=rh(i,i.VERTEX_SHADER,M),A=rh(i,i.FRAGMENT_SHADER,x);i.attachShader(v,T),i.attachShader(v,A),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function L(D){if(a.debug.checkShaderErrors){const k=i.getProgramInfoLog(v)||"",B=i.getShaderInfoLog(T)||"",W=i.getShaderInfoLog(A)||"",q=k.trim(),G=B.trim(),tt=W.trim();let X=!0,ot=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(X=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,v,T,A);else{const ft=oh(i,T,"vertex"),gt=oh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+ft+`
`+gt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||tt==="")&&(ot=!1);ot&&(D.diagnostics={runnable:X,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:tt,prefix:p}})}i.deleteShader(T),i.deleteShader(A),C=new $r(i,v),y=ox(i,v)}let C;this.getUniforms=function(){return C===void 0&&L(this),C};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(v,Jv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let _x=0;class Mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yx(t),e.set(t,n)),n}}class yx{constructor(t){this.id=_x++,this.code=t,this.usedTimes=0}}function wx(a,t,e,n,i,s,r){const o=new Pc,c=new Mx,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,w,D,k,B){const W=k.fog,q=B.geometry,G=y.isMeshStandardMaterial?k.environment:null,tt=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),X=tt&&tt.mapping===ca?tt.image.height:null,ot=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gt=ft!==void 0?ft.length:0;let Wt=0;q.morphAttributes.position!==void 0&&(Wt=1),q.morphAttributes.normal!==void 0&&(Wt=2),q.morphAttributes.color!==void 0&&(Wt=3);let oe,ue,te,K;if(ot){const ee=yn[ot];oe=ee.vertexShader,ue=ee.fragmentShader}else oe=y.vertexShader,ue=y.fragmentShader,c.update(y),te=c.getVertexShaderID(y),K=c.getFragmentShaderID(y);const Q=a.getRenderTarget(),vt=a.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,jt=!!y.map,Ue=!!y.matcap,I=!!tt,de=!!y.aoMap,Bt=!!y.lightMap,Ft=!!y.bumpMap,Mt=!!y.normalMap,fe=!!y.displacementMap,yt=!!y.emissiveMap,Gt=!!y.metalnessMap,Ae=!!y.roughnessMap,ye=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,z=y.iridescence>0,Y=y.sheen>0,J=y.transmission>0,$=ye&&!!y.anisotropyMap,Et=P&&!!y.clearcoatMap,rt=P&&!!y.clearcoatNormalMap,wt=P&&!!y.clearcoatRoughnessMap,St=z&&!!y.iridescenceMap,it=z&&!!y.iridescenceThicknessMap,dt=Y&&!!y.sheenColorMap,Ut=Y&&!!y.sheenRoughnessMap,bt=!!y.specularMap,ht=!!y.specularColorMap,Ht=!!y.specularIntensityMap,U=J&&!!y.transmissionMap,st=J&&!!y.thicknessMap,at=!!y.gradientMap,mt=!!y.alphaMap,et=y.alphaTest>0,Z=!!y.alphaHash,_t=!!y.extensions;let Ot=Qn;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ot=a.toneMapping);const ce={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:oe,fragmentShader:ue,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:K,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?a.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:is,alphaToCoverage:!!y.alphaToCoverage,map:jt,matcap:Ue,envMap:I,envMapMode:I&&tt.mapping,envMapCubeUVHeight:X,aoMap:de,lightMap:Bt,bumpMap:Ft,normalMap:Mt,displacementMap:d&&fe,emissiveMap:yt,normalMapObjectSpace:Mt&&y.normalMapType===op,normalMapTangentSpace:Mt&&y.normalMapType===Ou,metalnessMap:Gt,roughnessMap:Ae,anisotropy:ye,anisotropyMap:$,clearcoat:P,clearcoatMap:Et,clearcoatNormalMap:rt,clearcoatRoughnessMap:wt,dispersion:b,iridescence:z,iridescenceMap:St,iridescenceThicknessMap:it,sheen:Y,sheenColorMap:dt,sheenRoughnessMap:Ut,specularMap:bt,specularColorMap:ht,specularIntensityMap:Ht,transmission:J,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:y.transparent===!1&&y.blending===Jn&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:et,alphaHash:Z,combine:y.combine,mapUv:jt&&v(y.map.channel),aoMapUv:de&&v(y.aoMap.channel),lightMapUv:Bt&&v(y.lightMap.channel),bumpMapUv:Ft&&v(y.bumpMap.channel),normalMapUv:Mt&&v(y.normalMap.channel),displacementMapUv:fe&&v(y.displacementMap.channel),emissiveMapUv:yt&&v(y.emissiveMap.channel),metalnessMapUv:Gt&&v(y.metalnessMap.channel),roughnessMapUv:Ae&&v(y.roughnessMap.channel),anisotropyMapUv:$&&v(y.anisotropyMap.channel),clearcoatMapUv:Et&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:it&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(y.sheenRoughnessMap.channel),specularMapUv:bt&&v(y.specularMap.channel),specularColorMapUv:ht&&v(y.specularColorMap.channel),specularIntensityMapUv:Ht&&v(y.specularIntensityMap.channel),transmissionMapUv:U&&v(y.transmissionMap.channel),thicknessMapUv:st&&v(y.thicknessMap.channel),alphaMapUv:mt&&v(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Mt||ye),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(jt||mt),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Wt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:a.shadowMap.enabled&&D.length>0,shadowMapType:a.shadowMap.type,toneMapping:Ot,decodeVideoTexture:jt&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===ie,decodeVideoTextureEmissive:yt&&y.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(y.emissiveMap.colorSpace)===ie,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ze,flipSided:y.side===$e,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:_t&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&y.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)w.push(D),w.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(w,y),M(w,y),w.push(a.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function _(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const w=g[y.type];let D;if(w){const k=yn[w];D=Np.clone(k.uniforms)}else D=y.uniforms;return D}function T(y,w){let D;for(let k=0,B=h.length;k<B;k++){const W=h[k];if(W.cacheKey===w){D=W,++D.usedTimes;break}}return D===void 0&&(D=new xx(a,w,y,s),h.push(D)),D}function A(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:C}}function Sx(){let a=new WeakMap;function t(r){return a.has(r)}function e(r){let o=a.get(r);return o===void 0&&(o={},a.set(r,o)),o}function n(r){a.delete(r)}function i(r,o,c){a.get(r)[o]=c}function s(){a=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function bx(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function dh(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function fh(){const a=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,g,v,m){let p=a[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},a[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||bx),n.length>1&&n.sort(d||dh),i.length>1&&i.sort(d||dh)}function h(){for(let u=t,d=a.length;u<d;u++){const f=a[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function Ex(){let a=new WeakMap;function t(n,i){const s=a.get(n);let r;return s===void 0?(r=new fh,a.set(n,[r])):i>=s.length?(r=new fh,s.push(r)):r=s[i],r}function e(){a=new WeakMap}return{get:t,dispose:e}}function Tx(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Dt};break;case"SpotLight":e={position:new R,direction:new R,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new R,halfWidth:new R,halfHeight:new R};break}return a[t.id]=e,e}}}function Ax(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let Rx=0;function Cx(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Px(a){const t=new Tx,e=Ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const i=new R,s=new Ct,r=new Ct;function o(l){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,T=0,A=0,L=0;l.sort(Cx);for(let y=0,w=l.length;y<w;y++){const D=l[y],k=D.color,B=D.intensity,W=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],B);L++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const tt=D.shadow,X=e.get(D);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,_++}n.directional[f]=G,f++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(k).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[v]=G;const tt=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,tt.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[v]=tt.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=q,x++}v++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(k).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=G,m++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const tt=D.shadow,X=e.get(D);X.shadowIntensity=tt.intensity,X.shadowBias=tt.bias,X.shadowNormalBias=tt.normalBias,X.shadowRadius=tt.radius,X.shadowMapSize=tt.mapSize,X.shadowCameraNear=tt.camera.near,X.shadowCameraFar=tt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=G,g++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==L)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=L,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=L,n.version=Rx++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function ph(a){const t=new Px(a),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:r}}function Lx(a){let t=new WeakMap;function e(i,s=0){const r=t.get(i);let o;return r===void 0?(o=new ph(a),t.set(i,[o])):s>=r.length?(o=new ph(a),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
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
}`;function Ux(a,t,e){let n=new ha;const i=new Rt,s=new Rt,r=new Yt,o=new Jp({depthPacking:ap}),c=new Qp,l={},h=e.maxTextureSize,u={[ei]:$e,[$e]:ei,[ze]:ze},d=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Dx,fragmentShader:Ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ae;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let p=this.type;this.render=function(A,L,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=a.getRenderTarget(),w=a.getActiveCubeFace(),D=a.getActiveMipmapLevel(),k=a.state;k.setBlending(Nn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=p!==Un&&this.type===Un,W=p===Un&&this.type!==Un;for(let q=0,G=A.length;q<G;q++){const tt=A[q],X=tt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ot=X.getFrameExtents();if(i.multiply(ot),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ot.x),i.x=s.x*ot.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ot.y),i.y=s.y*ot.y,X.mapSize.y=s.y)),X.map===null||B===!0||W===!0){const gt=this.type!==Un?{minFilter:Ye,magFilter:Ye}:{};X.map!==null&&X.map.dispose(),X.map=new En(i.x,i.y,gt),X.map.texture.name=tt.name+".shadowMap",X.camera.updateProjectionMatrix()}a.setRenderTarget(X.map),a.clear();const ft=X.getViewportCount();for(let gt=0;gt<ft;gt++){const Wt=X.getViewport(gt);r.set(s.x*Wt.x,s.y*Wt.y,s.x*Wt.z,s.y*Wt.w),k.viewport(r),X.updateMatrices(tt,gt),n=X.getFrustum(),x(L,C,X.camera,tt,this.type)}X.isPointLightShadow!==!0&&this.type===Un&&_(X,C),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(y,w,D)};function _(A,L){const C=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(L,null,C,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(L,null,C,f,v,null)}function M(A,L,C,y){let w=null;const D=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)w=D;else if(w=C.isPointLight===!0?c:o,a.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const k=w.uuid,B=L.uuid;let W=l[k];W===void 0&&(W={},l[k]=W);let q=W[B];q===void 0&&(q=w.clone(),W[B]=q,L.addEventListener("dispose",T)),w=q}if(w.visible=L.visible,w.wireframe=L.wireframe,y===Un?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const k=a.properties.get(w);k.light=C}return w}function x(A,L,C,y,w){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Un)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const B=t.update(A),W=A.material;if(Array.isArray(W)){const q=B.groups;for(let G=0,tt=q.length;G<tt;G++){const X=q[G],ot=W[X.materialIndex];if(ot&&ot.visible){const ft=M(A,ot,y,w);A.onBeforeShadow(a,A,L,C,B,ft,X),a.renderBufferDirect(C,null,B,ft,A,X),A.onAfterShadow(a,A,L,C,B,ft,X)}}}else if(W.visible){const q=M(A,W,y,w);A.onBeforeShadow(a,A,L,C,B,q,null),a.renderBufferDirect(C,null,B,q,A,null),A.onAfterShadow(a,A,L,C,B,q,null)}}const k=A.children;for(let B=0,W=k.length;B<W;B++)x(k[B],L,C,y,w)}function T(A){A.target.removeEventListener("dispose",T);for(const C in l){const y=l[C],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const Fx={[bo]:Eo,[To]:Co,[Ao]:Po,[Qi]:Ro,[Eo]:bo,[Co]:To,[Po]:Ao,[Ro]:Qi};function Nx(a,t){function e(){let U=!1;const st=new Yt;let at=null;const mt=new Yt(0,0,0,0);return{setMask:function(et){at!==et&&!U&&(a.colorMask(et,et,et,et),at=et)},setLocked:function(et){U=et},setClear:function(et,Z,_t,Ot,ce){ce===!0&&(et*=Ot,Z*=Ot,_t*=Ot),st.set(et,Z,_t,Ot),mt.equals(st)===!1&&(a.clearColor(et,Z,_t,Ot),mt.copy(st))},reset:function(){U=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,mt=null,et=null;return{setReversed:function(Z){if(st!==Z){const _t=t.get("EXT_clip_control");Z?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=Z;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(Z){Z?Q(a.DEPTH_TEST):vt(a.DEPTH_TEST)},setMask:function(Z){at!==Z&&!U&&(a.depthMask(Z),at=Z)},setFunc:function(Z){if(st&&(Z=Fx[Z]),mt!==Z){switch(Z){case bo:a.depthFunc(a.NEVER);break;case Eo:a.depthFunc(a.ALWAYS);break;case To:a.depthFunc(a.LESS);break;case Qi:a.depthFunc(a.LEQUAL);break;case Ao:a.depthFunc(a.EQUAL);break;case Ro:a.depthFunc(a.GEQUAL);break;case Co:a.depthFunc(a.GREATER);break;case Po:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}mt=Z}},setLocked:function(Z){U=Z},setClear:function(Z){et!==Z&&(st&&(Z=1-Z),a.clearDepth(Z),et=Z)},reset:function(){U=!1,at=null,mt=null,et=null,st=!1}}}function i(){let U=!1,st=null,at=null,mt=null,et=null,Z=null,_t=null,Ot=null,ce=null;return{setTest:function(ee){U||(ee?Q(a.STENCIL_TEST):vt(a.STENCIL_TEST))},setMask:function(ee){st!==ee&&!U&&(a.stencilMask(ee),st=ee)},setFunc:function(ee,An,_n){(at!==ee||mt!==An||et!==_n)&&(a.stencilFunc(ee,An,_n),at=ee,mt=An,et=_n)},setOp:function(ee,An,_n){(Z!==ee||_t!==An||Ot!==_n)&&(a.stencilOp(ee,An,_n),Z=ee,_t=An,Ot=_n)},setLocked:function(ee){U=ee},setClear:function(ee){ce!==ee&&(a.clearStencil(ee),ce=ee)},reset:function(){U=!1,st=null,at=null,mt=null,et=null,Z=null,_t=null,Ot=null,ce=null}}}const s=new e,r=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,A=null,L=new Dt(0,0,0),C=0,y=!1,w=null,D=null,k=null,B=null,W=null;const q=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=tt>=1):X.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=tt>=2);let ot=null,ft={};const gt=a.getParameter(a.SCISSOR_BOX),Wt=a.getParameter(a.VIEWPORT),oe=new Yt().fromArray(gt),ue=new Yt().fromArray(Wt);function te(U,st,at,mt){const et=new Uint8Array(4),Z=a.createTexture();a.bindTexture(U,Z),a.texParameteri(U,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(U,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let _t=0;_t<at;_t++)U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY?a.texImage3D(st,0,a.RGBA,1,1,mt,0,a.RGBA,a.UNSIGNED_BYTE,et):a.texImage2D(st+_t,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,et);return Z}const K={};K[a.TEXTURE_2D]=te(a.TEXTURE_2D,a.TEXTURE_2D,1),K[a.TEXTURE_CUBE_MAP]=te(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[a.TEXTURE_2D_ARRAY]=te(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),K[a.TEXTURE_3D]=te(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Q(a.DEPTH_TEST),r.setFunc(Qi),Ft(!1),Mt(ol),Q(a.CULL_FACE),de(Nn);function Q(U){h[U]!==!0&&(a.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(a.disable(U),h[U]=!1)}function kt(U,st){return u[U]!==st?(a.bindFramebuffer(U,st),u[U]=st,U===a.DRAW_FRAMEBUFFER&&(u[a.FRAMEBUFFER]=st),U===a.FRAMEBUFFER&&(u[a.DRAW_FRAMEBUFFER]=st),!0):!1}function Tt(U,st){let at=f,mt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));const et=U.textures;if(at.length!==et.length||at[0]!==a.COLOR_ATTACHMENT0){for(let Z=0,_t=et.length;Z<_t;Z++)at[Z]=a.COLOR_ATTACHMENT0+Z;at.length=et.length,mt=!0}}else at[0]!==a.BACK&&(at[0]=a.BACK,mt=!0);mt&&a.drawBuffers(at)}function jt(U){return g!==U?(a.useProgram(U),g=U,!0):!1}const Ue={[gi]:a.FUNC_ADD,[If]:a.FUNC_SUBTRACT,[Uf]:a.FUNC_REVERSE_SUBTRACT};Ue[Ff]=a.MIN,Ue[Nf]=a.MAX;const I={[Cu]:a.ZERO,[kf]:a.ONE,[Of]:a.SRC_COLOR,[Kr]:a.SRC_ALPHA,[Wf]:a.SRC_ALPHA_SATURATE,[Vf]:a.DST_COLOR,[Bf]:a.DST_ALPHA,[zf]:a.ONE_MINUS_SRC_COLOR,[Ns]:a.ONE_MINUS_SRC_ALPHA,[Gf]:a.ONE_MINUS_DST_COLOR,[Hf]:a.ONE_MINUS_DST_ALPHA,[Xf]:a.CONSTANT_COLOR,[qf]:a.ONE_MINUS_CONSTANT_COLOR,[$f]:a.CONSTANT_ALPHA,[Yf]:a.ONE_MINUS_CONSTANT_ALPHA};function de(U,st,at,mt,et,Z,_t,Ot,ce,ee){if(U===Nn){v===!0&&(vt(a.BLEND),v=!1);return}if(v===!1&&(Q(a.BLEND),v=!0),U!==Ru){if(U!==m||ee!==y){if((p!==gi||x!==gi)&&(a.blendEquation(a.FUNC_ADD),p=gi,x=gi),ee)switch(U){case Jn:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFunc(a.ONE,a.ONE);break;case cl:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case ll:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Jn:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Ji:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,T=null,A=null,L.set(0,0,0),C=0,m=U,y=ee}return}et=et||st,Z=Z||at,_t=_t||mt,(st!==p||et!==x)&&(a.blendEquationSeparate(Ue[st],Ue[et]),p=st,x=et),(at!==_||mt!==M||Z!==T||_t!==A)&&(a.blendFuncSeparate(I[at],I[mt],I[Z],I[_t]),_=at,M=mt,T=Z,A=_t),(Ot.equals(L)===!1||ce!==C)&&(a.blendColor(Ot.r,Ot.g,Ot.b,ce),L.copy(Ot),C=ce),m=U,y=!1}function Bt(U,st){U.side===ze?vt(a.CULL_FACE):Q(a.CULL_FACE);let at=U.side===$e;st&&(at=!at),Ft(at),U.blending===Jn&&U.transparent===!1?de(Nn):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const mt=U.stencilWrite;o.setTest(mt),mt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(a.SAMPLE_ALPHA_TO_COVERAGE):vt(a.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(U){w!==U&&(U?a.frontFace(a.CW):a.frontFace(a.CCW),w=U)}function Mt(U){U!==Lf?(Q(a.CULL_FACE),U!==D&&(U===ol?a.cullFace(a.BACK):U===Df?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):vt(a.CULL_FACE),D=U}function fe(U){U!==k&&(G&&a.lineWidth(U),k=U)}function yt(U,st,at){U?(Q(a.POLYGON_OFFSET_FILL),(B!==st||W!==at)&&(a.polygonOffset(st,at),B=st,W=at)):vt(a.POLYGON_OFFSET_FILL)}function Gt(U){U?Q(a.SCISSOR_TEST):vt(a.SCISSOR_TEST)}function Ae(U){U===void 0&&(U=a.TEXTURE0+q-1),ot!==U&&(a.activeTexture(U),ot=U)}function ye(U,st,at){at===void 0&&(ot===null?at=a.TEXTURE0+q-1:at=ot);let mt=ft[at];mt===void 0&&(mt={type:void 0,texture:void 0},ft[at]=mt),(mt.type!==U||mt.texture!==st)&&(ot!==at&&(a.activeTexture(at),ot=at),a.bindTexture(U,st||K[U]),mt.type=U,mt.texture=st)}function P(){const U=ft[ot];U!==void 0&&U.type!==void 0&&(a.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function b(){try{a.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{a.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{a.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{a.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{a.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{a.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{a.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{a.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{a.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{a.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(U){oe.equals(U)===!1&&(a.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Ut(U){ue.equals(U)===!1&&(a.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function bt(U,st){let at=l.get(st);at===void 0&&(at=new WeakMap,l.set(st,at));let mt=at.get(U);mt===void 0&&(mt=a.getUniformBlockIndex(st,U.name),at.set(U,mt))}function ht(U,st){const mt=l.get(st).get(U);c.get(st)!==mt&&(a.uniformBlockBinding(st,mt,U.__bindingPointIndex),c.set(st,mt))}function Ht(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),r.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},ot=null,ft={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,A=null,L=new Dt(0,0,0),C=0,y=!1,w=null,D=null,k=null,B=null,W=null,oe.set(0,0,a.canvas.width,a.canvas.height),ue.set(0,0,a.canvas.width,a.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Q,disable:vt,bindFramebuffer:kt,drawBuffers:Tt,useProgram:jt,setBlending:de,setMaterial:Bt,setFlipSided:Ft,setCullFace:Mt,setLineWidth:fe,setPolygonOffset:yt,setScissorTest:Gt,activeTexture:Ae,bindTexture:ye,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:St,texImage3D:it,updateUBOMapping:bt,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:wt,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:$,compressedTexSubImage3D:Et,scissor:dt,viewport:Ut,reset:Ht}}function kx(a,t,e,n,i,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Hs("canvas")}function v(P,b,z){let Y=1;const J=ye(P);if((J.width>z||J.height>z)&&(Y=z/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Y*J.width),Et=Math.floor(Y*J.height);u===void 0&&(u=g($,Et));const rt=b?g($,Et):u;return rt.width=$,rt.height=Et,rt.getContext("2d").drawImage(P,0,0,$,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Et+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){a.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?a.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function M(P,b,z,Y,J=!1){if(P!==null){if(a[P]!==void 0)return a[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=b;if(b===a.RED&&(z===a.FLOAT&&($=a.R32F),z===a.HALF_FLOAT&&($=a.R16F),z===a.UNSIGNED_BYTE&&($=a.R8)),b===a.RED_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.R8UI),z===a.UNSIGNED_SHORT&&($=a.R16UI),z===a.UNSIGNED_INT&&($=a.R32UI),z===a.BYTE&&($=a.R8I),z===a.SHORT&&($=a.R16I),z===a.INT&&($=a.R32I)),b===a.RG&&(z===a.FLOAT&&($=a.RG32F),z===a.HALF_FLOAT&&($=a.RG16F),z===a.UNSIGNED_BYTE&&($=a.RG8)),b===a.RG_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RG8UI),z===a.UNSIGNED_SHORT&&($=a.RG16UI),z===a.UNSIGNED_INT&&($=a.RG32UI),z===a.BYTE&&($=a.RG8I),z===a.SHORT&&($=a.RG16I),z===a.INT&&($=a.RG32I)),b===a.RGB_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGB8UI),z===a.UNSIGNED_SHORT&&($=a.RGB16UI),z===a.UNSIGNED_INT&&($=a.RGB32UI),z===a.BYTE&&($=a.RGB8I),z===a.SHORT&&($=a.RGB16I),z===a.INT&&($=a.RGB32I)),b===a.RGBA_INTEGER&&(z===a.UNSIGNED_BYTE&&($=a.RGBA8UI),z===a.UNSIGNED_SHORT&&($=a.RGBA16UI),z===a.UNSIGNED_INT&&($=a.RGBA32UI),z===a.BYTE&&($=a.RGBA8I),z===a.SHORT&&($=a.RGBA16I),z===a.INT&&($=a.RGBA32I)),b===a.RGB&&(z===a.UNSIGNED_INT_5_9_9_9_REV&&($=a.RGB9_E5),z===a.UNSIGNED_INT_10F_11F_11F_REV&&($=a.R11F_G11F_B10F)),b===a.RGBA){const Et=J?Zr:Jt.getTransfer(Y);z===a.FLOAT&&($=a.RGBA32F),z===a.HALF_FLOAT&&($=a.RGBA16F),z===a.UNSIGNED_BYTE&&($=Et===ie?a.SRGB8_ALPHA8:a.RGBA8),z===a.UNSIGNED_SHORT_4_4_4_4&&($=a.RGBA4),z===a.UNSIGNED_SHORT_5_5_5_1&&($=a.RGB5_A1)}return($===a.R16F||$===a.R32F||$===a.RG16F||$===a.RG32F||$===a.RGBA16F||$===a.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(P,b){let z;return P?b===null||b===ni||b===Os?z=a.DEPTH24_STENCIL8:b===Sn?z=a.DEPTH32F_STENCIL8:b===ks&&(z=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ni||b===Os?z=a.DEPTH_COMPONENT24:b===Sn?z=a.DEPTH_COMPONENT32F:b===ks&&(z=a.DEPTH_COMPONENT16),z}function T(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==Ke?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),C(b),b.isVideoTexture&&h.delete(b)}function L(P){const b=P.target;b.removeEventListener("dispose",L),w(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const z=P.source,Y=d.get(z);if(Y){const J=Y[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(P),Object.keys(Y).length===0&&d.delete(z)}n.remove(P)}function y(P){const b=n.get(P);a.deleteTexture(b.__webglTexture);const z=P.source,Y=d.get(z);delete Y[b.__cacheKey],r.memory.textures--}function w(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let J=0;J<b.__webglFramebuffer[Y].length;J++)a.deleteFramebuffer(b.__webglFramebuffer[Y][J]);else a.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)a.deleteFramebuffer(b.__webglFramebuffer[Y]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=P.textures;for(let Y=0,J=z.length;Y<J;Y++){const $=n.get(z[Y]);$.__webglTexture&&(a.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(z[Y])}n.remove(P)}let D=0;function k(){D=0}function B(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function W(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function q(P,b){const z=n.get(P);if(P.isVideoTexture&&Gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,P,b);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(a.TEXTURE_2D,z.__webglTexture,a.TEXTURE0+b)}function G(P,b){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){K(z,P,b);return}e.bindTexture(a.TEXTURE_2D_ARRAY,z.__webglTexture,a.TEXTURE0+b)}function tt(P,b){const z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){K(z,P,b);return}e.bindTexture(a.TEXTURE_3D,z.__webglTexture,a.TEXTURE0+b)}function X(P,b){const z=n.get(P);if(P.version>0&&z.__version!==P.version){Q(z,P,b);return}e.bindTexture(a.TEXTURE_CUBE_MAP,z.__webglTexture,a.TEXTURE0+b)}const ot={[ns]:a.REPEAT,[xi]:a.CLAMP_TO_EDGE,[Io]:a.MIRRORED_REPEAT},ft={[Ye]:a.NEAREST,[sp]:a.NEAREST_MIPMAP_NEAREST,[Qs]:a.NEAREST_MIPMAP_LINEAR,[Ke]:a.LINEAR,[Ma]:a.LINEAR_MIPMAP_NEAREST,[_i]:a.LINEAR_MIPMAP_LINEAR},gt={[cp]:a.NEVER,[pp]:a.ALWAYS,[lp]:a.LESS,[zu]:a.LEQUAL,[hp]:a.EQUAL,[fp]:a.GEQUAL,[up]:a.GREATER,[dp]:a.NOTEQUAL};function Wt(P,b){if(b.type===Sn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ke||b.magFilter===Ma||b.magFilter===Qs||b.magFilter===_i||b.minFilter===Ke||b.minFilter===Ma||b.minFilter===Qs||b.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(P,a.TEXTURE_WRAP_S,ot[b.wrapS]),a.texParameteri(P,a.TEXTURE_WRAP_T,ot[b.wrapT]),(P===a.TEXTURE_3D||P===a.TEXTURE_2D_ARRAY)&&a.texParameteri(P,a.TEXTURE_WRAP_R,ot[b.wrapR]),a.texParameteri(P,a.TEXTURE_MAG_FILTER,ft[b.magFilter]),a.texParameteri(P,a.TEXTURE_MIN_FILTER,ft[b.minFilter]),b.compareFunction&&(a.texParameteri(P,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(P,a.TEXTURE_COMPARE_FUNC,gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==Qs&&b.minFilter!==_i||b.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");a.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function oe(P,b){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const Y=b.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const $=W(b);if($!==P.__cacheKey){J[$]===void 0&&(J[$]={texture:a.createTexture(),usedTimes:0},r.memory.textures++,z=!0),J[$].usedTimes++;const Et=J[P.__cacheKey];Et!==void 0&&(J[P.__cacheKey].usedTimes--,Et.usedTimes===0&&y(b)),P.__cacheKey=$,P.__webglTexture=J[$].texture}return z}function ue(P,b,z){return Math.floor(Math.floor(P/z)/b)}function te(P,b,z,Y){const $=P.updateRanges;if($.length===0)e.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,z,Y,b.data);else{$.sort((it,dt)=>it.start-dt.start);let Et=0;for(let it=1;it<$.length;it++){const dt=$[Et],Ut=$[it],bt=dt.start+dt.count,ht=ue(Ut.start,b.width,4),Ht=ue(dt.start,b.width,4);Ut.start<=bt+1&&ht===Ht&&ue(Ut.start+Ut.count-1,b.width,4)===ht?dt.count=Math.max(dt.count,Ut.start+Ut.count-dt.start):(++Et,$[Et]=Ut)}$.length=Et+1;const rt=a.getParameter(a.UNPACK_ROW_LENGTH),wt=a.getParameter(a.UNPACK_SKIP_PIXELS),St=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let it=0,dt=$.length;it<dt;it++){const Ut=$[it],bt=Math.floor(Ut.start/4),ht=Math.ceil(Ut.count/4),Ht=bt%b.width,U=Math.floor(bt/b.width),st=ht,at=1;a.pixelStorei(a.UNPACK_SKIP_PIXELS,Ht),a.pixelStorei(a.UNPACK_SKIP_ROWS,U),e.texSubImage2D(a.TEXTURE_2D,0,Ht,U,st,at,z,Y,b.data)}P.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,rt),a.pixelStorei(a.UNPACK_SKIP_PIXELS,wt),a.pixelStorei(a.UNPACK_SKIP_ROWS,St)}}function K(P,b,z){let Y=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=a.TEXTURE_3D);const J=oe(P,b),$=b.source;e.bindTexture(Y,P.__webglTexture,a.TEXTURE0+z);const Et=n.get($);if($.version!==Et.__version||J===!0){e.activeTexture(a.TEXTURE0+z);const rt=Jt.getPrimaries(Jt.workingColorSpace),wt=b.colorSpace===Zn?null:Jt.getPrimaries(b.colorSpace),St=b.colorSpace===Zn||rt===wt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let it=v(b.image,!1,i.maxTextureSize);it=Ae(b,it);const dt=s.convert(b.format,b.colorSpace),Ut=s.convert(b.type);let bt=M(b.internalFormat,dt,Ut,b.colorSpace,b.isVideoTexture);Wt(Y,b);let ht;const Ht=b.mipmaps,U=b.isVideoTexture!==!0,st=Et.__version===void 0||J===!0,at=$.dataReady,mt=T(b,it);if(b.isDepthTexture)bt=x(b.format===Bs,b.type),st&&(U?e.texStorage2D(a.TEXTURE_2D,1,bt,it.width,it.height):e.texImage2D(a.TEXTURE_2D,0,bt,it.width,it.height,0,dt,Ut,null));else if(b.isDataTexture)if(Ht.length>0){U&&st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let et=0,Z=Ht.length;et<Z;et++)ht=Ht[et],U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,Ut,ht.data):e.texImage2D(a.TEXTURE_2D,et,bt,ht.width,ht.height,0,dt,Ut,ht.data);b.generateMipmaps=!1}else U?(st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,it.width,it.height),at&&te(b,it,dt,Ut)):e.texImage2D(a.TEXTURE_2D,0,bt,it.width,it.height,0,dt,Ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){U&&st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,mt,bt,Ht[0].width,Ht[0].height,it.depth);for(let et=0,Z=Ht.length;et<Z;et++)if(ht=Ht[et],b.format!==dn)if(dt!==null)if(U){if(at)if(b.layerUpdates.size>0){const _t=Wl(ht.width,ht.height,b.format,b.type);for(const Ot of b.layerUpdates){const ce=ht.data.subarray(Ot*_t/ht.data.BYTES_PER_ELEMENT,(Ot+1)*_t/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,Ot,ht.width,ht.height,1,dt,ce)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,ht.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,et,bt,ht.width,ht.height,it.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,it.depth,dt,Ut,ht.data):e.texImage3D(a.TEXTURE_2D_ARRAY,et,bt,ht.width,ht.height,it.depth,0,dt,Ut,ht.data)}else{U&&st&&e.texStorage2D(a.TEXTURE_2D,mt,bt,Ht[0].width,Ht[0].height);for(let et=0,Z=Ht.length;et<Z;et++)ht=Ht[et],b.format!==dn?dt!==null?U?at&&e.compressedTexSubImage2D(a.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,ht.data):e.compressedTexImage2D(a.TEXTURE_2D,et,bt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,ht.width,ht.height,dt,Ut,ht.data):e.texImage2D(a.TEXTURE_2D,et,bt,ht.width,ht.height,0,dt,Ut,ht.data)}else if(b.isDataArrayTexture)if(U){if(st&&e.texStorage3D(a.TEXTURE_2D_ARRAY,mt,bt,it.width,it.height,it.depth),at)if(b.layerUpdates.size>0){const et=Wl(it.width,it.height,b.format,b.type);for(const Z of b.layerUpdates){const _t=it.data.subarray(Z*et/it.data.BYTES_PER_ELEMENT,(Z+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,dt,Ut,_t)}b.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Ut,it.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,bt,it.width,it.height,it.depth,0,dt,Ut,it.data);else if(b.isData3DTexture)U?(st&&e.texStorage3D(a.TEXTURE_3D,mt,bt,it.width,it.height,it.depth),at&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Ut,it.data)):e.texImage3D(a.TEXTURE_3D,0,bt,it.width,it.height,it.depth,0,dt,Ut,it.data);else if(b.isFramebufferTexture){if(st)if(U)e.texStorage2D(a.TEXTURE_2D,mt,bt,it.width,it.height);else{let et=it.width,Z=it.height;for(let _t=0;_t<mt;_t++)e.texImage2D(a.TEXTURE_2D,_t,bt,et,Z,0,dt,Ut,null),et>>=1,Z>>=1}}else if(Ht.length>0){if(U&&st){const et=ye(Ht[0]);e.texStorage2D(a.TEXTURE_2D,mt,bt,et.width,et.height)}for(let et=0,Z=Ht.length;et<Z;et++)ht=Ht[et],U?at&&e.texSubImage2D(a.TEXTURE_2D,et,0,0,dt,Ut,ht):e.texImage2D(a.TEXTURE_2D,et,bt,dt,Ut,ht);b.generateMipmaps=!1}else if(U){if(st){const et=ye(it);e.texStorage2D(a.TEXTURE_2D,mt,bt,et.width,et.height)}at&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,dt,Ut,it)}else e.texImage2D(a.TEXTURE_2D,0,bt,dt,Ut,it);m(b)&&p(Y),Et.__version=$.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Q(P,b,z){if(b.image.length!==6)return;const Y=oe(P,b),J=b.source;e.bindTexture(a.TEXTURE_CUBE_MAP,P.__webglTexture,a.TEXTURE0+z);const $=n.get(J);if(J.version!==$.__version||Y===!0){e.activeTexture(a.TEXTURE0+z);const Et=Jt.getPrimaries(Jt.workingColorSpace),rt=b.colorSpace===Zn?null:Jt.getPrimaries(b.colorSpace),wt=b.colorSpace===Zn||Et===rt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const St=b.isCompressedTexture||b.image[0].isCompressedTexture,it=b.image[0]&&b.image[0].isDataTexture,dt=[];for(let Z=0;Z<6;Z++)!St&&!it?dt[Z]=v(b.image[Z],!0,i.maxCubemapSize):dt[Z]=it?b.image[Z].image:b.image[Z],dt[Z]=Ae(b,dt[Z]);const Ut=dt[0],bt=s.convert(b.format,b.colorSpace),ht=s.convert(b.type),Ht=M(b.internalFormat,bt,ht,b.colorSpace),U=b.isVideoTexture!==!0,st=$.__version===void 0||Y===!0,at=J.dataReady;let mt=T(b,Ut);Wt(a.TEXTURE_CUBE_MAP,b);let et;if(St){U&&st&&e.texStorage2D(a.TEXTURE_CUBE_MAP,mt,Ht,Ut.width,Ut.height);for(let Z=0;Z<6;Z++){et=dt[Z].mipmaps;for(let _t=0;_t<et.length;_t++){const Ot=et[_t];b.format!==dn?bt!==null?U?at&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Ot.width,Ot.height,bt,Ot.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Ht,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,Ot.width,Ot.height,bt,ht,Ot.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Ht,Ot.width,Ot.height,0,bt,ht,Ot.data)}}}else{if(et=b.mipmaps,U&&st){et.length>0&&mt++;const Z=ye(dt[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,mt,Ht,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,dt[Z].width,dt[Z].height,bt,ht,dt[Z].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,dt[Z].width,dt[Z].height,0,bt,ht,dt[Z].data);for(let _t=0;_t<et.length;_t++){const ce=et[_t].image[Z].image;U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,ce.width,ce.height,bt,ht,ce.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Ht,ce.width,ce.height,0,bt,ht,ce.data)}}else{U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt,ht,dt[Z]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ht,bt,ht,dt[Z]);for(let _t=0;_t<et.length;_t++){const Ot=et[_t];U?at&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,bt,ht,Ot.image[Z]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Ht,bt,ht,Ot.image[Z])}}}m(b)&&p(a.TEXTURE_CUBE_MAP),$.__version=J.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function vt(P,b,z,Y,J,$){const Et=s.convert(z.format,z.colorSpace),rt=s.convert(z.type),wt=M(z.internalFormat,Et,rt,z.colorSpace),St=n.get(b),it=n.get(z);if(it.__renderTarget=b,!St.__hasExternalTextures){const dt=Math.max(1,b.width>>$),Ut=Math.max(1,b.height>>$);J===a.TEXTURE_3D||J===a.TEXTURE_2D_ARRAY?e.texImage3D(J,$,wt,dt,Ut,b.depth,0,Et,rt,null):e.texImage2D(J,$,wt,dt,Ut,0,Et,rt,null)}e.bindFramebuffer(a.FRAMEBUFFER,P),yt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Y,J,it.__webglTexture,0,fe(b)):(J===a.TEXTURE_2D||J>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,Y,J,it.__webglTexture,$),e.bindFramebuffer(a.FRAMEBUFFER,null)}function kt(P,b,z){if(a.bindRenderbuffer(a.RENDERBUFFER,P),b.depthBuffer){const Y=b.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,$=x(b.stencilBuffer,J),Et=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=fe(b);yt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,rt,$,b.width,b.height):z?a.renderbufferStorageMultisample(a.RENDERBUFFER,rt,$,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,$,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Et,a.RENDERBUFFER,P)}else{const Y=b.textures;for(let J=0;J<Y.length;J++){const $=Y[J],Et=s.convert($.format,$.colorSpace),rt=s.convert($.type),wt=M($.internalFormat,Et,rt,$.colorSpace),St=fe(b);z&&yt(b)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,St,wt,b.width,b.height):yt(b)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,St,wt,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,wt,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Tt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const J=Y.__webglTexture,$=fe(b);if(b.depthTexture.format===zs)yt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,J,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,J,0);else if(b.depthTexture.format===Bs)yt(b)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,J,0,$):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function jt(P){const b=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=Y}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?Tt(b.__webglFramebuffer[0],P):Tt(b.__webglFramebuffer,P)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=a.createRenderbuffer(),kt(b.__webglDepthbuffer[Y],P,!1);else{const J=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Y];a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,$)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),kt(b.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,$),a.framebufferRenderbuffer(a.FRAMEBUFFER,J,a.RENDERBUFFER,$)}}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Ue(P,b,z){const Y=n.get(P);b!==void 0&&vt(Y.__webglFramebuffer,P,P.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),z!==void 0&&jt(P)}function I(P){const b=P.texture,z=n.get(P),Y=n.get(b);P.addEventListener("dispose",L);const J=P.textures,$=P.isWebGLCubeRenderTarget===!0,Et=J.length>1;if(Et||(Y.__webglTexture===void 0&&(Y.__webglTexture=a.createTexture()),Y.__version=b.version,r.memory.textures++),$){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)z.__webglFramebuffer[rt][wt]=a.createFramebuffer()}else z.__webglFramebuffer[rt]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)z.__webglFramebuffer[rt]=a.createFramebuffer()}else z.__webglFramebuffer=a.createFramebuffer();if(Et)for(let rt=0,wt=J.length;rt<wt;rt++){const St=n.get(J[rt]);St.__webglTexture===void 0&&(St.__webglTexture=a.createTexture(),r.memory.textures++)}if(P.samples>0&&yt(P)===!1){z.__webglMultisampledFramebuffer=a.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const wt=J[rt];z.__webglColorRenderbuffer[rt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const St=s.convert(wt.format,wt.colorSpace),it=s.convert(wt.type),dt=M(wt.internalFormat,St,it,wt.colorSpace,P.isXRRenderTarget===!0),Ut=fe(P);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ut,dt,P.width,P.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}a.bindRenderbuffer(a.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=a.createRenderbuffer(),kt(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if($){e.bindTexture(a.TEXTURE_CUBE_MAP,Y.__webglTexture),Wt(a.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)vt(z.__webglFramebuffer[rt][wt],P,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt);else vt(z.__webglFramebuffer[rt],P,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let rt=0,wt=J.length;rt<wt;rt++){const St=J[rt],it=n.get(St);let dt=a.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),Wt(dt,St),vt(z.__webglFramebuffer,P,St,a.COLOR_ATTACHMENT0+rt,dt,0),m(St)&&p(dt)}e.unbindTexture()}else{let rt=a.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Wt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)vt(z.__webglFramebuffer[wt],P,b,a.COLOR_ATTACHMENT0,rt,wt);else vt(z.__webglFramebuffer,P,b,a.COLOR_ATTACHMENT0,rt,0);m(b)&&p(rt),e.unbindTexture()}P.depthBuffer&&jt(P)}function de(P){const b=P.textures;for(let z=0,Y=b.length;z<Y;z++){const J=b[z];if(m(J)){const $=_(P),Et=n.get(J).__webglTexture;e.bindTexture($,Et),p($),e.unbindTexture()}}}const Bt=[],Ft=[];function Mt(P){if(P.samples>0){if(yt(P)===!1){const b=P.textures,z=P.width,Y=P.height;let J=a.COLOR_BUFFER_BIT;const $=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Et=n.get(P),rt=b.length>1;if(rt)for(let St=0;St<b.length;St++)e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+St,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+St,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer);const wt=P.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<b.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=a.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=a.STENCIL_BUFFER_BIT)),rt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);const it=n.get(b[St]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,it,0)}a.blitFramebuffer(0,0,z,Y,0,0,z,Y,J,a.NEAREST),c===!0&&(Bt.length=0,Ft.length=0,Bt.push(a.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Bt.push($),Ft.push($),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,Ft)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<b.length;St++){e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+St,a.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);const it=n.get(b[St]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Et.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+St,a.TEXTURE_2D,it,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function fe(P){return Math.min(i.maxSamples,P.samples)}function yt(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(P){const b=r.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Ae(P,b){const z=P.colorSpace,Y=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==is&&z!==Zn&&(Jt.getTransfer(z)===ie?(Y!==dn||J!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=X,this.rebindTextures=Ue,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt}function Ox(a,t){function e(n,i=Zn){let s;const r=Jt.getTransfer(i);if(n===Tn)return a.UNSIGNED_BYTE;if(n===bc)return a.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return a.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return a.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return a.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return a.BYTE;if(n===Du)return a.SHORT;if(n===ks)return a.UNSIGNED_SHORT;if(n===Sc)return a.INT;if(n===ni)return a.UNSIGNED_INT;if(n===Sn)return a.FLOAT;if(n===os)return a.HALF_FLOAT;if(n===Fu)return a.ALPHA;if(n===Nu)return a.RGB;if(n===dn)return a.RGBA;if(n===zs)return a.DEPTH_COMPONENT;if(n===Bs)return a.DEPTH_STENCIL;if(n===Gs)return a.RED;if(n===Tc)return a.RED_INTEGER;if(n===ku)return a.RG;if(n===Ac)return a.RG_INTEGER;if(n===Rc)return a.RGBA_INTEGER;if(n===Gr||n===Wr||n===Xr||n===qr)if(r===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Fo||n===No||n===ko)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===zo||n===Bo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oo||n===zo)return r===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Bo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===jo||n===Ko||n===Zo||n===Jo||n===Qo||n===tc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ho)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return r===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ec)return r===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===ac||n===oc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?a.UNSIGNED_INT_24_8:a[n]!==void 0?a[n]:null}return{convert:e}}const zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`;class Hx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ku(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ve({vertexShader:zx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vx extends cs{constructor(t,e){super();const n=this;let i=null,s=1,r=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Hx,p={},_=e.getContextAttributes();let M=null,x=null;const T=[],A=[],L=new Rt;let C=null;const y=new en;y.viewport=new Yt;const w=new en;w.viewport=new Yt;const D=[y,w],k=new lm;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=T[K];return Q===void 0&&(Q=new Ga,T[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=T[K];return Q===void 0&&(Q=new Ga,T[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=T[K];return Q===void 0&&(Q=new Ga,T[K]=Q),Q.getHandSpace()};function q(K){const Q=A.indexOf(K.inputSource);if(Q===-1)return;const vt=T[Q];vt!==void 0&&(vt.update(K.inputSource,K.frame,l||r),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",tt);for(let K=0;K<T.length;K++){const Q=A[K];Q!==null&&(A[K]=null,T[K].disconnect(Q))}B=null,W=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(M),f=null,d=null,u=null,i=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(L),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,kt=null,Tt=null;_.depth&&(Tt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=_.stencil?Bs:zs,kt=_.stencil?Os:ni);const jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(jt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new En(d.textureWidth,d.textureHeight,{format:dn,type:Tn,depthTexture:new Ic(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new En(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(K){for(let Q=0;Q<K.removed.length;Q++){const vt=K.removed[Q],kt=A.indexOf(vt);kt>=0&&(A[kt]=null,T[kt].disconnect(vt))}for(let Q=0;Q<K.added.length;Q++){const vt=K.added[Q];let kt=A.indexOf(vt);if(kt===-1){for(let jt=0;jt<T.length;jt++)if(jt>=A.length){A.push(vt),kt=jt;break}else if(A[jt]===null){A[jt]=vt,kt=jt;break}if(kt===-1)break}const Tt=T[kt];Tt&&Tt.connect(vt)}}const X=new R,ot=new R;function ft(K,Q,vt){X.setFromMatrixPosition(Q.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const kt=X.distanceTo(ot),Tt=Q.projectionMatrix.elements,jt=vt.projectionMatrix.elements,Ue=Tt[14]/(Tt[10]-1),I=Tt[14]/(Tt[10]+1),de=(Tt[9]+1)/Tt[5],Bt=(Tt[9]-1)/Tt[5],Ft=(Tt[8]-1)/Tt[0],Mt=(jt[8]+1)/jt[0],fe=Ue*Ft,yt=Ue*Mt,Gt=kt/(-Ft+Mt),Ae=Gt*-Ft;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ae),K.translateZ(Gt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Tt[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const ye=Ue+Gt,P=I+Gt,b=fe-Ae,z=yt+(kt-Ae),Y=de*I/P*ye,J=Bt*I/P*ye;K.projectionMatrix.makePerspective(b,z,Y,J,ye,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function gt(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Q=K.near,vt=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),k.near=w.near=y.near=Q,k.far=w.far=y.far=vt,(B!==k.near||W!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,W=k.far),k.layers.mask=K.layers.mask|6,y.layers.mask=k.layers.mask&3,w.layers.mask=k.layers.mask&5;const kt=K.parent,Tt=k.cameras;gt(k,kt);for(let jt=0;jt<Tt.length;jt++)gt(Tt[jt],kt);Tt.length===2?ft(k,y,w):k.projectionMatrix.copy(y.projectionMatrix),Wt(K,k,kt)};function Wt(K,Q,vt){vt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(K){return p[K]};let oe=null;function ue(K,Q){if(h=Q.getViewerPose(l||r),g=Q,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let kt=!1;vt.length!==k.cameras.length&&(k.cameras.length=0,kt=!0);for(let I=0;I<vt.length;I++){const de=vt[I];let Bt=null;if(f!==null)Bt=f.getViewport(de);else{const Mt=u.getViewSubImage(d,de);Bt=Mt.viewport,I===0&&(t.setRenderTargetTextures(x,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(x))}let Ft=D[I];Ft===void 0&&(Ft=new en,Ft.layers.enable(I),Ft.viewport=new Yt,D[I]=Ft),Ft.matrix.fromArray(de.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(de.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),I===0&&(k.matrix.copy(Ft.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kt===!0&&k.cameras.push(Ft)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const I=u.getDepthInformation(vt[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<vt.length;I++){const de=vt[I].camera;if(de){let Bt=p[de];Bt||(Bt=new Ku,p[de]=Bt);const Ft=u.getCameraImage(de);Bt.sourceTexture=Ft}}}}for(let vt=0;vt<T.length;vt++){const kt=A[vt],Tt=T[vt];kt!==null&&Tt!==void 0&&Tt.update(kt,Q,l||r)}oe&&oe(K,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const te=new Qu;te.setAnimationLoop(ue),this.setAnimationLoop=function(K){oe=K},this.dispose=function(){}}}const di=new He,Gx=new Ct;function Wx(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,di.copy(x),di.x*=-1,di.y*=-1,di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(di)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Xx(a,t,e,n){let i={},s={},r=[];const o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function l(_,M){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(_,T);const A=t.render.frame;s[_.id]!==A&&(d(_),s[_.id]=A)}function h(_){const M=u();_.__bindingPointIndex=M;const x=a.createBuffer(),T=_.__size,A=_.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,T,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,M,x),x}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const M=i[_.id],x=_.uniforms,T=_.__cache;a.bindBuffer(a.UNIFORM_BUFFER,M);for(let A=0,L=x.length;A<L;A++){const C=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,w=C.length;y<w;y++){const D=C[y];if(f(D,A,y,T)===!0){const k=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let q=0;q<B.length;q++){const G=B[q],tt=v(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,a.bufferSubData(a.UNIFORM_BUFFER,k+W,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,W),W+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,k,D.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(_,M,x,T){const A=_.value,L=M+"_"+x;if(T[L]===void 0)return typeof A=="number"||typeof A=="boolean"?T[L]=A:T[L]=A.clone(),!0;{const C=T[L];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[L]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function g(_){const M=_.uniforms;let x=0;const T=16;for(let L=0,C=M.length;L<C;L++){const y=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,D=y.length;w<D;w++){const k=y[w],B=Array.isArray(k.value)?k.value:[k.value];for(let W=0,q=B.length;W<q;W++){const G=B[W],tt=v(G),X=x%T,ot=X%tt.boundary,ft=X+ot;x+=ot,ft!==0&&T-ft<tt.storage&&(x+=T-ft),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=tt.storage}}}const A=x%T;return A>0&&(x+=T-A),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),a.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const _ in i)a.deleteBuffer(i[_]);r=[],i={},s={}}return{bind:c,update:l,dispose:p}}class qx{constructor(t={}){const{canvas:e=gp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Me;let A=0,L=0,C=null,y=-1,w=null;const D=new Yt,k=new Yt;let B=null;const W=new Dt(0);let q=0,G=e.width,tt=e.height,X=1,ot=null,ft=null;const gt=new Yt(0,0,G,tt),Wt=new Yt(0,0,G,tt);let oe=!1;const ue=new ha;let te=!1,K=!1;const Q=new Ct,vt=new R,kt=new Yt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Ue(){return C===null?X:1}let I=n;function de(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",et,!1),I===null){const N="webgl2";if(I=de(N,E),I===null)throw de(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Bt,Ft,Mt,fe,yt,Gt,Ae,ye,P,b,z,Y,J,$,Et,rt,wt,St,it,dt,Ut,bt,ht,Ht;function U(){Bt=new nv(I),Bt.init(),bt=new Ox(I,Bt),Ft=new jg(I,Bt,t,bt),Mt=new Nx(I,Bt),Ft.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),fe=new rv(I),yt=new Sx,Gt=new kx(I,Bt,Mt,yt,Ft,bt,fe),Ae=new Zg(x),ye=new ev(x),P=new um(I),ht=new $g(I,P),b=new iv(I,P,fe,ht),z=new ov(I,b,P,fe),it=new av(I,Ft,Gt),rt=new Kg(yt),Y=new wx(x,Ae,ye,Bt,Ft,ht,rt),J=new Wx(x,yt),$=new Ex,Et=new Lx(Bt),St=new qg(x,Ae,ye,Mt,z,f,c),wt=new Ux(x,z,Ft),Ht=new Xx(I,fe,Ft,Mt),dt=new Yg(I,Bt,fe),Ut=new sv(I,Bt,fe),fe.programs=Y.programs,x.capabilities=Ft,x.extensions=Bt,x.properties=yt,x.renderLists=$,x.shadowMap=wt,x.state=Mt,x.info=fe}U();const st=new Vx(x,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(G,tt,!1))},this.getSize=function(E){return E.set(G,tt)},this.setSize=function(E,N,H=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,tt=N,e.width=Math.floor(E*X),e.height=Math.floor(N*X),H===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*X,tt*X).floor()},this.setDrawingBufferSize=function(E,N,H){G=E,tt=N,X=H,e.width=Math.floor(E*H),e.height=Math.floor(N*H),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(gt)},this.setViewport=function(E,N,H,V){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,N,H,V),Mt.viewport(D.copy(gt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,N,H,V){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,N,H,V),Mt.scissor(k.copy(Wt).multiplyScalar(X).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Mt.setScissorTest(oe=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,H=!0){let V=0;if(E){let O=!1;if(C!==null){const nt=C.texture.format;O=nt===Rc||nt===Ac||nt===Tc}if(O){const nt=C.texture.type,ut=nt===Tn||nt===ni||nt===ks||nt===Os||nt===bc||nt===Ec,xt=St.getClearColor(),pt=St.getClearAlpha(),It=xt.r,Nt=xt.g,At=xt.b;ut?(g[0]=It,g[1]=Nt,g[2]=At,g[3]=pt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=It,v[1]=Nt,v[2]=At,v[3]=pt,I.clearBufferiv(I.COLOR,0,v))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),St.dispose(),$.dispose(),Et.dispose(),yt.dispose(),Ae.dispose(),ye.dispose(),z.dispose(),ht.dispose(),Ht.dispose(),Y.dispose(),st.dispose(),st.removeEventListener("sessionstart",_n),st.removeEventListener("sessionend",Hc),ri.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=fe.autoReset,N=wt.enabled,H=wt.autoUpdate,V=wt.needsUpdate,O=wt.type;U(),fe.autoReset=E,wt.enabled=N,wt.autoUpdate=H,wt.needsUpdate=V,wt.type=O}function et(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Z(E){const N=E.target;N.removeEventListener("dispose",Z),_t(N)}function _t(E){Ot(E),yt.remove(E)}function Ot(E){const N=yt.get(E).programs;N!==void 0&&(N.forEach(function(H){Y.releaseProgram(H)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,H,V,O,nt){N===null&&(N=Tt);const ut=O.isMesh&&O.matrixWorld.determinant()<0,xt=vd(E,N,H,V,O);Mt.setMaterial(V,ut);let pt=H.index,It=1;if(V.wireframe===!0){if(pt=b.getWireframeAttribute(H),pt===void 0)return;It=2}const Nt=H.drawRange,At=H.attributes.position;let qt=Nt.start*It,ne=(Nt.start+Nt.count)*It;nt!==null&&(qt=Math.max(qt,nt.start*It),ne=Math.min(ne,(nt.start+nt.count)*It)),pt!==null?(qt=Math.max(qt,0),ne=Math.min(ne,pt.count)):At!=null&&(qt=Math.max(qt,0),ne=Math.min(ne,At.count));const xe=ne-qt;if(xe<0||xe===1/0)return;ht.setup(O,V,xt,H,pt);let he,re=dt;if(pt!==null&&(he=P.get(pt),re=Ut,re.setIndex(he)),O.isMesh)V.wireframe===!0?(Mt.setLineWidth(V.wireframeLinewidth*Ue()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(O.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),Mt.setLineWidth(Pt*Ue()),O.isLineSegments?re.setMode(I.LINES):O.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else O.isPoints?re.setMode(I.POINTS):O.isSprite&&re.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Pt=O._multiDrawStarts,pe=O._multiDrawCounts,Zt=O._multiDrawCount,Ze=pt?P.get(pt).bytesPerElement:1,Si=yt.get(V).currentProgram.getUniforms();for(let Je=0;Je<Zt;Je++)Si.setValue(I,"_gl_DrawID",Je),re.render(Pt[Je]/Ze,pe[Je])}else if(O.isInstancedMesh)re.renderInstances(qt,xe,O.count);else if(H.isInstancedBufferGeometry){const Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,pe=Math.min(H.instanceCount,Pt);re.renderInstances(qt,xe,pe)}else re.render(qt,xe)};function ce(E,N,H){E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,$s(E,N,H),E.side=ei,E.needsUpdate=!0,$s(E,N,H),E.side=ze):$s(E,N,H)}this.compile=function(E,N,H=null){H===null&&(H=E),p=Et.get(H),p.init(N),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==H&&E.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const V=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const xt=nt[ut];ce(xt,H,O),V.add(xt)}else ce(nt,H,O),V.add(nt)}),p=M.pop(),V},this.compileAsync=function(E,N,H=null){const V=this.compile(E,N,H);return new Promise(O=>{function nt(){if(V.forEach(function(ut){yt.get(ut).currentProgram.isReady()&&V.delete(ut)}),V.size===0){O(E);return}setTimeout(nt,10)}Bt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let ee=null;function An(E){ee&&ee(E)}function _n(){ri.stop()}function Hc(){ri.start()}const ri=new Qu;ri.setAnimationLoop(An),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(E){ee=E,st.setAnimationLoop(E),E===null?ri.stop():ri.start()},st.addEventListener("sessionstart",_n),st.addEventListener("sessionend",Hc),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(N),N=st.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,N,C),p=Et.get(E,M.length),p.init(N),M.push(p),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ue.setFromProjectionMatrix(Q,bn,N.reversedDepth),K=this.localClippingEnabled,te=rt.init(this.clippingPlanes,K),m=$.get(E,_.length),m.init(),_.push(m),st.enabled===!0&&st.isPresenting===!0){const nt=x.xr.getDepthSensingMesh();nt!==null&&pa(nt,N,-1/0,x.sortObjects)}pa(E,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,ft),jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,jt&&St.addToRenderList(m,E),this.info.render.frame++,te===!0&&rt.beginShadows();const H=p.state.shadowsArray;wt.render(H,E,N),te===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const nt=N.cameras;if(O.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){const pt=nt[ut];Gc(V,O,E,pt)}jt&&St.render(E);for(let ut=0,xt=nt.length;ut<xt;ut++){const pt=nt[ut];Vc(m,E,pt,pt.viewport)}}else O.length>0&&Gc(V,O,E,N),jt&&St.render(E),Vc(m,E,N);C!==null&&L===0&&(Gt.updateMultisampleRenderTarget(C),Gt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,N),ht.resetDefaultState(),y=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],te===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function pa(E,N,H,V){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ue.intersectsSprite(E)){V&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);const ut=z.update(E),xt=E.material;xt.visible&&m.push(E,ut,xt,H,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ue.intersectsObject(E))){const ut=z.update(E),xt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),kt.copy(ut.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(xt)){const pt=ut.groups;for(let It=0,Nt=pt.length;It<Nt;It++){const At=pt[It],qt=xt[At.materialIndex];qt&&qt.visible&&m.push(E,ut,qt,H,kt.z,At)}}else xt.visible&&m.push(E,ut,xt,H,kt.z,null)}}const nt=E.children;for(let ut=0,xt=nt.length;ut<xt;ut++)pa(nt[ut],N,H,V)}function Vc(E,N,H,V){const O=E.opaque,nt=E.transmissive,ut=E.transparent;p.setupLightsView(H),te===!0&&rt.setGlobalState(x.clippingPlanes,H),V&&Mt.viewport(D.copy(V)),O.length>0&&qs(O,N,H),nt.length>0&&qs(nt,N,H),ut.length>0&&qs(ut,N,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Gc(E,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new En(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?os:Tn,minFilter:_i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[V.id],ut=V.viewport||D;nt.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const xt=x.getRenderTarget(),pt=x.getActiveCubeFace(),It=x.getActiveMipmapLevel();x.setRenderTarget(nt),x.getClearColor(W),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),jt&&St.render(H);const Nt=x.toneMapping;x.toneMapping=Qn;const At=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),te===!0&&rt.setGlobalState(x.clippingPlanes,V),qs(E,H,V),Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ne=0,xe=N.length;ne<xe;ne++){const he=N[ne],re=he.object,Pt=he.geometry,pe=he.material,Zt=he.group;if(pe.side===ze&&re.layers.test(V.layers)){const Ze=pe.side;pe.side=$e,pe.needsUpdate=!0,Wc(re,H,V,Pt,pe,Zt),pe.side=Ze,pe.needsUpdate=!0,qt=!0}}qt===!0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt))}x.setRenderTarget(xt,pt,It),x.setClearColor(W,q),At!==void 0&&(V.viewport=At),x.toneMapping=Nt}function qs(E,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const ut=E[O],xt=ut.object,pt=ut.geometry,It=ut.group;let Nt=ut.material;Nt.allowOverride===!0&&V!==null&&(Nt=V),xt.layers.test(H.layers)&&Wc(xt,N,H,pt,Nt,It)}}function Wc(E,N,H,V,O,nt){E.onBeforeRender(x,N,H,V,O,nt),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,N,H,V,E,nt),O.transparent===!0&&O.side===ze&&O.forceSinglePass===!1?(O.side=$e,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,E,nt),O.side=ei,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,E,nt),O.side=ze):x.renderBufferDirect(H,N,V,O,E,nt),E.onAfterRender(x,N,H,V,O,nt)}function $s(E,N,H){N.isScene!==!0&&(N=Tt);const V=yt.get(E),O=p.state.lights,nt=p.state.shadowsArray,ut=O.state.version,xt=Y.getParameters(E,O.state,nt,N,H),pt=Y.getProgramCacheKey(xt);let It=V.programs;V.environment=E.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(E.isMeshStandardMaterial?ye:Ae).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Z),It=new Map,V.programs=It);let Nt=It.get(pt);if(Nt!==void 0){if(V.currentProgram===Nt&&V.lightsStateVersion===ut)return qc(E,xt),Nt}else xt.uniforms=Y.getUniforms(E),E.onBeforeCompile(xt,x),Nt=Y.acquireProgram(xt,pt),It.set(pt,Nt),V.uniforms=xt.uniforms;const At=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=rt.uniform),qc(E,xt),V.needsLights=_d(E),V.lightsStateVersion=ut,V.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Nt,V.uniformsList=null,Nt}function Xc(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function qc(E,N){const H=yt.get(E);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function vd(E,N,H,V,O){N.isScene!==!0&&(N=Tt),Gt.resetTextureUnits();const nt=N.fog,ut=V.isMeshStandardMaterial?N.environment:null,xt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:is,pt=(V.isMeshStandardMaterial?ye:Ae).get(V.envMap||ut),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),At=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,ne=!!H.morphAttributes.color;let xe=Qn;V.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=x.toneMapping);const he=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,re=he!==void 0?he.length:0,Pt=yt.get(V),pe=p.state.lights;if(te===!0&&(K===!0||E!==w)){const Ge=E===w&&V.id===y;rt.setState(V,E,Ge)}let Zt=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==pe.state.version||Pt.outputColorSpace!==xt||O.isBatchedMesh&&Pt.batching===!1||!O.isBatchedMesh&&Pt.batching===!0||O.isBatchedMesh&&Pt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pt.instancing===!1||!O.isInstancedMesh&&Pt.instancing===!0||O.isSkinnedMesh&&Pt.skinning===!1||!O.isSkinnedMesh&&Pt.skinning===!0||O.isInstancedMesh&&Pt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pt.instancingMorph===!1&&O.morphTexture!==null||Pt.envMap!==pt||V.fog===!0&&Pt.fog!==nt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==It||Pt.vertexTangents!==Nt||Pt.morphTargets!==At||Pt.morphNormals!==qt||Pt.morphColors!==ne||Pt.toneMapping!==xe||Pt.morphTargetsCount!==re)&&(Zt=!0):(Zt=!0,Pt.__version=V.version);let Ze=Pt.currentProgram;Zt===!0&&(Ze=$s(V,N,O));let Si=!1,Je=!1,us=!1;const me=Ze.getUniforms(),an=Pt.uniforms;if(Mt.useProgram(Ze.program)&&(Si=!0,Je=!0,us=!0),V.id!==y&&(y=V.id,Je=!0),Si||w!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(I,"projectionMatrix",E.projectionMatrix),me.setValue(I,"viewMatrix",E.matrixWorldInverse);const je=me.map.cameraPosition;je!==void 0&&je.setValue(I,vt.setFromMatrixPosition(E.matrixWorld)),Ft.logarithmicDepthBuffer&&me.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&me.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,Je=!0,us=!0)}if(O.isSkinnedMesh){me.setOptional(I,O,"bindMatrix"),me.setOptional(I,O,"bindMatrixInverse");const Ge=O.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),me.setValue(I,"boneTexture",Ge.boneTexture,Gt))}O.isBatchedMesh&&(me.setOptional(I,O,"batchingTexture"),me.setValue(I,"batchingTexture",O._matricesTexture,Gt),me.setOptional(I,O,"batchingIdTexture"),me.setValue(I,"batchingIdTexture",O._indirectTexture,Gt),me.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&me.setValue(I,"batchingColorTexture",O._colorsTexture,Gt));const on=H.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&it.update(O,H,Ze),(Je||Pt.receiveShadow!==O.receiveShadow)&&(Pt.receiveShadow=O.receiveShadow,me.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(an.envMap.value=pt,an.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(an.envMapIntensity.value=N.environmentIntensity),Je&&(me.setValue(I,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&xd(an,us),nt&&V.fog===!0&&J.refreshFogUniforms(an,nt),J.refreshMaterialUniforms(an,V,X,tt,p.state.transmissionRenderTarget[E.id]),$r.upload(I,Xc(Pt),an,Gt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&($r.upload(I,Xc(Pt),an,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&me.setValue(I,"center",O.center),me.setValue(I,"modelViewMatrix",O.modelViewMatrix),me.setValue(I,"normalMatrix",O.normalMatrix),me.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ge=V.uniformsGroups;for(let je=0,ma=Ge.length;je<ma;je++){const ai=Ge[je];Ht.update(ai,Ze),Ht.bind(ai,Ze)}}return Ze}function xd(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function _d(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,H){const V=yt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),yt.get(E.texture).__webglTexture=N,yt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const H=yt.get(E);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Md=I.createFramebuffer();this.setRenderTarget=function(E,N=0,H=0){C=E,A=N,L=H;let V=!0,O=null,nt=!1,ut=!1;if(E){const pt=yt.get(E);if(pt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(pt.__hasExternalTextures)Gt.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const At=E.depthTexture;if(pt.__boundDepthTexture!==At){if(At!==null&&yt.has(At)&&(E.width!==At.image.width||E.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);const Nt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?O=Nt[N][H]:O=Nt[N],nt=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?O=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[H]:O=Nt,D.copy(E.viewport),k.copy(E.scissor),B=E.scissorTest}else D.copy(gt).multiplyScalar(X).floor(),k.copy(Wt).multiplyScalar(X).floor(),B=oe;if(H!==0&&(O=Md),Mt.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&Mt.drawBuffers(E,O),Mt.viewport(D),Mt.scissor(k),Mt.setScissorTest(B),nt){const pt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,pt.__webglTexture,H)}else if(ut){const pt=N;for(let It=0;It<E.textures.length;It++){const Nt=yt.get(E.textures[It]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+It,Nt.__webglTexture,H,pt)}}else if(E!==null&&H!==0){const pt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pt.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(E,N,H,V,O,nt,ut,xt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt){Mt.bindFramebuffer(I.FRAMEBUFFER,pt);try{const It=E.textures[xt],Nt=It.format,At=It.type;if(!Ft.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-V&&H>=0&&H<=E.height-O&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(N,H,V,O,bt.convert(Nt),bt.convert(At),nt))}finally{const It=C!==null?yt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(E,N,H,V,O,nt,ut,xt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(pt=pt[ut]),pt)if(N>=0&&N<=E.width-V&&H>=0&&H<=E.height-O){Mt.bindFramebuffer(I.FRAMEBUFFER,pt);const It=E.textures[xt],Nt=It.format,At=It.type;if(!Ft.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.bufferData(I.PIXEL_PACK_BUFFER,nt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+xt),I.readPixels(N,H,V,O,bt.convert(Nt),bt.convert(At),0);const ne=C!==null?yt.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,ne);const xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await vp(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,nt),I.deleteBuffer(qt),I.deleteSync(xe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,H=0){const V=Math.pow(2,-H),O=Math.floor(E.image.width*V),nt=Math.floor(E.image.height*V),ut=N!==null?N.x:0,xt=N!==null?N.y:0;Gt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,ut,xt,O,nt),Mt.unbindTexture()};const yd=I.createFramebuffer(),wd=I.createFramebuffer();this.copyTextureToTexture=function(E,N,H=null,V=null,O=0,nt=null){nt===null&&(O!==0?(Vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=O,O=0):nt=0);let ut,xt,pt,It,Nt,At,qt,ne,xe;const he=E.isCompressedTexture?E.mipmaps[nt]:E.image;if(H!==null)ut=H.max.x-H.min.x,xt=H.max.y-H.min.y,pt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Nt=H.min.y,At=H.isBox3?H.min.z:0;else{const on=Math.pow(2,-O);ut=Math.floor(he.width*on),xt=Math.floor(he.height*on),E.isDataArrayTexture?pt=he.depth:E.isData3DTexture?pt=Math.floor(he.depth*on):pt=1,It=0,Nt=0,At=0}V!==null?(qt=V.x,ne=V.y,xe=V.z):(qt=0,ne=0,xe=0);const re=bt.convert(N.format),Pt=bt.convert(N.type);let pe;N.isData3DTexture?(Gt.setTexture3D(N,0),pe=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),pe=I.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),pe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Zt=I.getParameter(I.UNPACK_ROW_LENGTH),Ze=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Si=I.getParameter(I.UNPACK_SKIP_PIXELS),Je=I.getParameter(I.UNPACK_SKIP_ROWS),us=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,At);const me=E.isDataArrayTexture||E.isData3DTexture,an=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const on=yt.get(E),Ge=yt.get(N),je=yt.get(on.__renderTarget),ma=yt.get(Ge.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,je.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let ai=0;ai<pt;ai++)me&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,O,At+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,nt,xe+ai)),I.blitFramebuffer(It,Nt,ut,xt,qt,ne,ut,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||yt.has(E)){const on=yt.get(E),Ge=yt.get(N);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,yd),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,wd);for(let je=0;je<pt;je++)me?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,O,At+je):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,O),an?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.__webglTexture,nt,xe+je):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,nt),O!==0?I.blitFramebuffer(It,Nt,ut,xt,qt,ne,ut,xt,I.COLOR_BUFFER_BIT,I.NEAREST):an?I.copyTexSubImage3D(pe,nt,qt,ne,xe+je,It,Nt,ut,xt):I.copyTexSubImage2D(pe,nt,qt,ne,It,Nt,ut,xt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else an?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(pe,nt,qt,ne,xe,ut,xt,pt,re,Pt,he.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(pe,nt,qt,ne,xe,ut,xt,pt,re,he.data):I.texSubImage3D(pe,nt,qt,ne,xe,ut,xt,pt,re,Pt,he):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,nt,qt,ne,ut,xt,re,Pt,he.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,nt,qt,ne,he.width,he.height,re,he.data):I.texSubImage2D(I.TEXTURE_2D,nt,qt,ne,ut,xt,re,Pt,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,Zt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Si),I.pixelStorei(I.UNPACK_SKIP_ROWS,Je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,us),nt===0&&N.generateMipmaps&&I.generateMipmap(pe),Mt.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){A=0,L=0,C=null,Mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Kt=6,j=a=>a/Kt,ct=(a,t,e)=>Math.max(t,Math.min(e,a)),Se=(a,t,e)=>a+(t-a)*e,Lt=(a,t,e)=>{const n=ct((a-t)/(e-t),0,1);return n*n*(3-2*n)},Oe=a=>Math.atan2(Math.sin(a),Math.cos(a)),sd=(a,t,e)=>a+ct(Oe(t-a),-e,e),F=(a,t)=>a+(t-a)*Math.random(),$x=new R(-.2,1.555,.36),Yx=new R(Math.sin(1),-Math.cos(1),0),jx=new R(.4735,1.324,.296),Kx=new R(.99,-.139,0),mh=.05,Zx=2,Jx=-2.18,Qx=4.36,t_=25,e_=a=>a==="china"||a==="afghanistan";function n_(a){const t=a.clone();for(const n of["position","normal"]){const i=t.getAttribute(n);for(let s=0;s<i.count;s++)i.setZ(s,-i.getZ(s))}const e=t.index;for(let n=0;n<e.count;n+=3){const i=e.getX(n+1);e.setX(n+1,e.getX(n+2)),e.setX(n+2,i)}return t}class i_{constructor(t,e,n){S(this,"eyes",$x.clone());S(this,"body");S(this,"wheel",null);S(this,"needle");S(this,"turned",0);S(this,"lastHeading",0);S(this,"flip",new Ct);this.left=n;const[i,s]=["hull","wheel"].map(l=>e.shapes.find(h=>h.part===l)),{map:r}=i.material,o=new Be({map:r,side:ze,fog:!1});this.body=new Qt(i.geometry,o),this.body.matrixAutoUpdate=!1,this.body.visible=!1,s&&(this.wheel=new Qt(s.geometry,o),this.wheel.position.copy(s.at),this.body.add(this.wheel));const c=new De(.002,mh*.95,.005).translate(0,mh*.33,0);this.needle=new Qt(c,new Be({color:"#b3261a",fog:!1})),this.needle.position.copy(jx),this.body.add(this.needle),this.body.traverse(l=>{l.frustumCulled=!1,l.renderOrder=-1}),n&&(this.eyes.z*=-1,this.flip.makeScale(1,1,-1)),t.add(this.body)}frame(t,e,n,i){var o;const s=Math.atan2(Math.sin(n.heading-this.lastHeading),Math.cos(n.heading-this.lastHeading));if(this.lastHeading=n.heading,this.body.visible=e,i>0){const c=Math.abs(n.speed)>.5?ct(s/i*Math.sign(n.speed),-1,1):0,l=Math.abs(n.steer)>.02?n.steer:c;this.turned+=(l-this.turned)*(1-Math.exp(-i*9))}if(!e)return;this.body.matrix.multiplyMatrices(t,this.flip),this.body.matrixWorldNeedsUpdate=!0;const r=this.left?-1:1;(o=this.wheel)==null||o.quaternion.setFromAxisAngle(Yx,-this.turned*Zx*r),this.needle.quaternion.setFromAxisAngle(Kx,(Jx+Qx*ct(Math.abs(n.speed)/t_,0,1))*r)}}class s_{constructor(t,e,n){S(this,"mesh");S(this,"tint");S(this,"run",null);S(this,"room",0);S(this,"count",0);this.scene=t,this.shape=e,this.shadow=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,i=new ae;for(const[l,h]of Object.entries(n.attributes))i.setAttribute(l,h);i.setIndex(n.index);const s=()=>new sn(new Float32Array(t*4),4).setUsage(ul),[r,o]=[s(),n.attributes.gear?s():null];this.tint&&r.array.set(this.tint.array),this.run&&o&&o.array.set(this.run.array),i.setAttribute("tint",r),o&&i.setAttribute("run",o);const c=new Le(i,this.shape.material,t);c.instanceMatrix.setUsage(ul),e&&c.instanceMatrix.array.set(e.instanceMatrix.array),c.frustumCulled=!1,c.castShadow=this.shadow&&this.shape.detail<2&&this.shape.part!=="gear",c.receiveShadow=!0,e&&this.drop(e),this.scene.add(c),this.mesh=c,this.tint=r,this.run=o,this.room=t}add(t,e,n,i){this.count===this.room&&this.grow(this.room*2);const s=this.count++;this.mesh.setMatrixAt(s,t),this.tint.setXYZW(s,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(s,(i==null?void 0:i.x)??0,(i==null?void 0:i.y)??0,(i==null?void 0:i.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}class r_{constructor(t){S(this,"near",new Map);S(this,"far",new Map);S(this,"frustum",new ha);S(this,"eye",new R);S(this,"perMetre",1);S(this,"m",new Ct);S(this,"t",new Ct);S(this,"b",new Ct);S(this,"sphere",new On);S(this,"thrift",1);S(this,"shadowsTo",115);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<this.shadowsTo**2,i=n?this.near:this.far;let s=i.get(t.geometry);return s||i.set(t.geometry,s=new s_(this.scene,t,n)),s}detail(t,e,n,i){const s=e/this.thrift,r=t.shapes.some(o=>o.detail===1);return s>=(r?n:Math.min(n,58))?0:r&&s>=i?1:t.shapes.some(o=>o.detail===2)?2:r?1:0}put(t,e,n,i,s=210,r=20){var h;const o=this.sphere.center.setFromMatrixPosition(e),c=Math.max(t.radius,t.height)*n;if(this.sphere.radius=c*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const l=this.detail(t,this.size(o,c),s,r);for(const u of t.shapes){if(u.detail!==l)continue;let d=e;if(u.part==="turret"||u.part==="barrel"){const f=((h=t.shapes.find(g=>g.detail===l&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(i.turret??0).setPosition(f),i.loose&&this.t.premultiply(i.loose),d=this.m.multiplyMatrices(e,this.t),u.part==="barrel"&&(this.b.makeRotationZ(i.barrel??0).setPosition(u.at.x-(i.kick??0),u.at.y,u.at.z),d=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),d=this.m.multiplyMatrices(e,this.b));this.batch(u,o).add(d,i.tint,i.burnt??0,i.run??null)}return!0}man(t,e,n,i,s=1,r="idle"){const o=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*s,!this.frustum.intersectsSphere(this.sphere))return;const c=this.size(o,s)/this.thrift>110?0:1,l=t.shapes.find(h=>h.part===e&&h.detail===c)??t.shapes.find(h=>h.part===r&&h.detail===c);l&&this.batch(l,o).add(n,i,0,null)}end(){for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear()}}const as={value:0},dc={value:0},na={value:0},ia={value:0};function a_(a,t,e,n){const i="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return a.replace("#include <lights_lambert_pars_fragment>",`uniform float fine;uniform vec3 skyTone;float gloss=0.;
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
       #include <opaque_fragment>`)}const gh={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},si=new Dt,hs=new R,ge={middle:new Dt,top:new Dt,cloud:new Dt,clouds:{value:0},pictures:new Dt,ground:new Dt(1,1,1)},no=2600,o_=new R(34,18,34);class c_{constructor(t,e,n,i){S(this,"density",.0021);S(this,"rains",!1);S(this,"rain",null);S(this,"flash",new cm("#cfe0ff",0));S(this,"nextFlash",9);const s=yu[i],o=t!=="dusk"&&t!=="monsoon"?{...gh.clear,haze:s.haze,below:s.below,density:s.density}:gh[t];si.set(o.haze),hs.set(...o.sunAt).normalize(),ge.middle.setRGB(...o.middle),ge.top.setRGB(...o.top),ge.cloud.setRGB(...o.cloud),ge.clouds.value=o.clouds,ge.pictures.set(o.pictures),ge.ground.setRGB(...o.ground),this.density=o.density,this.rains=o.rain,n.color.set(o.sun),n.intensity=o.sunlight,n.castShadow=!o.rain,e.add(new sm(o.above,o.below,o.daylight)),o.rain&&e.add(this.flash,this.rain=l_())}frame(t,e,n){const{rain:i,flash:s}=this;if(!i)return!1;const r=i.material.uniforms;return r.t.value=(r.t.value+t)%3600,r.eye.value.setFromMatrixPosition(e.matrixWorld),r.roof.value=n,s.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(s.intensity=1.4),!0)}}function l_(){const a=new ae,t=new Float32Array(no*6),e=new Float32Array(no*2);for(let s=0;s<no;s++){const r=[Math.random(),Math.random(),Math.random()];t.set([...r,...r],s*6),e[s*2+1]=1}a.setAttribute("position",new Xt(t,3)),a.setAttribute("end",new Xt(e,1));const n=new Ve({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new R},box:{value:o_},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),i=new Zp(a,n);return i.frustumCulled=!1,i.renderOrder=4,i}class Ki{constructor(t,e,n,i,s,r,o={}){S(this,"mesh");S(this,"at");S(this,"look");S(this,"count",0);this.max=s;const{narrow:c,light:l,hot:h,round:u,tone:d=new Dt(1,1,1)}=o,f=new da,g=new qe(1,1);(r||c)&&g.translate(0,.5,0),f.index=g.index,f.setAttribute("position",g.attributes.position),f.setAttribute("uv",g.attributes.uv),this.at=new sn(new Float32Array(s*3),3),this.look=new sn(new Float32Array(s*4),4),f.setAttribute("at",this.at),f.setAttribute("look",this.look),f.instanceCount=0,this.mesh=new Qt(f,new Ve({transparent:!r,depthWrite:r,...l?{blending:Ji}:{},side:ze,uniforms:{map:{value:e},grid:{value:new Rt(n,i)},haze:{value:si},den:{value:.002},tone:{value:d},day:{value:r||d.r!==1?ge.pictures:new Dt(1,1,1)},fine:as,breeze:ia,sun:{value:hs}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;uniform float fine,breeze;varying vec2 u,u2,ball;varying float a,f,go;
          vec2 cell(float k){return (vec2(mod(k,grid.x),grid.y-1.-floor(k/grid.x))+uv)/grid;}
          void main(){
            vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
            ${r||c?"up=normalize(mix(vec3(0.,1.,0.),up,.4));":""}
            float c=cos(look.w),s=sin(look.w);vec2 p=position.xy;
            ${r?"p.x+=fine*p.y*p.y*.018*(sin(breeze*1.3+at.x*.21+at.z*.13)+.4*sin(breeze*3.1+at.x));":""}
            ${c?`p.x*=${c.toFixed(3)}*sign(look.w);`:r?"p.x*=sign(look.w);":"p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);"}ball=p*2.;
            vec4 m=viewMatrix*vec4(at+(r*p.x+up*p.y)*look.x,1.);gl_Position=projectionMatrix*m;f=-m.z;
            ${c?"float k=floor(look.y);u=cell(k);u2=cell(mod(k+1.,grid.x*grid.y));go=look.y-k;":"u=cell(floor(look.y+.5));"}a=look.z;}`,fragmentShader:`uniform sampler2D map;uniform vec3 haze,tone,day,sun;uniform float den,fine;varying vec2 u,u2,ball;varying float a,f,go;
          void main(){vec4 c=${c?"mix(texture2D(map,u),texture2D(map,u2),go)":"texture2D(map,u)"};
            ${r?"if(c.a<.42)discard;c.rgb*=a;c.a=1.;":"c.a*=a;if(c.a<.01)discard;"}
            c.rgb*=tone*day;
            ${u?"if(fine>.5){vec3 n=normalize(vec3(ball,sqrt(max(.05,1.-dot(ball,ball)))));float l=dot(n,normalize((viewMatrix*vec4(sun,0.)).xyz));c.rgb*=.72+.5*smoothstep(-.7,1.,l);c.a=1.-pow(1.-min(c.a,.99),1.5);}":""}
            ${h?"if(fine>.5){float w=dot(c.rgb,vec3(.5,.4,.1));c.rgb*=1.+3.2*smoothstep(.25,.9,w);}":""}
            float z=1.-exp(-den*den*f*f);gl_FragColor=${l?"vec4(c.rgb,c.a*(1.-z))":"vec4(mix(c.rgb,haze,z),c.a)"};
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,r?this.mesh.customDepthMaterial=this.shade():this.mesh.renderOrder=2,t.add(this.mesh)}shade(){const{material:t}=this.mesh;return new Ve({side:ze,uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`#include <packing>
        uniform sampler2D map;varying vec2 u;void main(){if(texture2D(map,u).a<.42)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`})}veil(t){const{material:e}=this.mesh;e.blending!==Ji&&Object.assign(e,{blending:t?Ru:Jn,blendSrc:Kr,blendDst:Ns,blendSrcAlpha:Cu,blendDstAlpha:Ns})}put(t,e,n,i,s,r,o){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,i,s,r,o))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const h_=6;class u_{constructor(t,e){S(this,"boards",new Map);S(this,"groups",new Map);S(this,"at",new R(1e9,0,0));S(this,"state","");this.scene=t,this.store=e}add(t){const e=this.groups.get(t.picture);e?e.push(t):this.groups.set(t.picture,[t])}async build(t){await Promise.all([...this.groups].map(async([e,n])=>{const i=await this.store.texture(`tex/${e.split(":")[0]}.webp`);i.anisotropy=8;const s=new Ki(this.scene,i,1,1,n.length,!0),r=t[e];r&&s.mesh.material.uniforms.tone.value.set(...r),this.boards.set(e,s)}))}shadows(t){for(const e of this.boards.values())e.mesh.castShadow=t}frame(t,e,n,i,s){for(const c of this.boards.values())c.mesh.material.uniforms.den.value=i;const r=`${n}:${s.toFixed(1)}`;if(r===this.state&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<h_&&Math.abs(t.y-this.at.y)<12)return;this.state=r,this.at.copy(t);const o=(1+Math.max(0,t.y-25)/40)/Math.sqrt(s);for(const[c,l]of this.groups){const h=this.boards.get(c);if(!h)continue;const u=[];for(const d of l){const f=(d.x-t.x)**2+(d.z-t.z)**2;if(f>(d.far*o)**2)continue;const g=d.prop?e.visibility(d.prop):1;g>0&&u.push({p:d,d:f,v:g})}u.sort((d,f)=>d.d-f.d),h.count=0;for(const{p:d,d:f,v:g}of u){const v=Math.min(1,(d.far*o-Math.sqrt(f))/(d.far*o*.12));h.put(d.x,d.y,d.z,d.size*g*(d.far<200?v:1),0,d.tone,d.turn)}h.flush()}}}const xn=(a,t,e=0)=>{const n=Math.floor(a),i=Math.floor(t),s=a-n,r=t-i,o=s*s*(3-2*s),c=r*r*(3-2*r),l=(h,u)=>hn(h,u,e)/4294967296;return Se(Se(l(n,i),l(n+1,i),o),Se(l(n,i+1),l(n+1,i+1),o),c)},Tr=(a,t,e=4)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*xn(a,t,s),a=a*2.03+17,t=t*2.03+5,i*=.5;return n},ln=10,Ss=ln/2,vh=[1,5.2,9.4],xh=1.35,d_=1.15,_h=3,f_=11.5,p_=2200,m_=.2,g_=38,v_=105,x_=[1,2,5],Mh=`{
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
}`,rd="float glint(vec3 at,vec3 eye){vec3 q=floor(at*26.);float r=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);return step(.82,r)*pow(max(0.,sin(r*400.+dot(eye,vec3(17.,11.,23.))*(1.+r))),18.)*2.5;}";class __{constructor(t,e,n){S(this,"pits",[]);S(this,"of");S(this,"was");S(this,"left");S(this,"filled",new Set);S(this,"look",null);S(this,"wait",0);S(this,"wheels",[]);this.map=t,this.ts=e,this.firm=n,this.of=new Uint8Array(t.width*t.height),this.was=new Uint8Array(t.width*t.height),this.left=new Dc(new Uint8Array(t.width*t.height),t.width,t.height,Gs),this.left.magFilter=this.left.minFilter=Ke,this.left.unpackAlignment=1;const i=Ed(t).map(({tiles:s})=>{const r=s.map(c=>c%t.width),o=s.map(c=>Math.floor(c/t.width));for(const c of s)this.was[c]=1;return{x0:Math.max(0,Math.min(...r)-1),x1:Math.min(t.width,Math.max(...r)+2),y0:Math.max(0,Math.min(...o)-1),y1:Math.min(t.height,Math.max(...o)+2),tiles:[...s]}});for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){const[o,c]=[i[s],i[r]];o.x0>=c.x1||c.x0>=o.x1||o.y0>=c.y1||c.y0>=o.y1||(i[s]={x0:Math.min(o.x0,c.x0),x1:Math.max(o.x1,c.x1),y0:Math.min(o.y0,c.y0),y1:Math.max(o.y1,c.y1),tiles:[...o.tiles,...c.tiles]},i.splice(r,1),r=s)}for(const s of i)this.dig(s.x0,s.y0,s.x1-s.x0,s.y1-s.y0,s.tiles)}moveTo(t){this.map=t}had(t){return this.was[t]===1}covers(t,e){return this.of[e*this.map.width+t]>0}at(t,e){const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)];if(n<0||i<0||n>=this.map.width||i>=this.map.height)return null;const s=this.of[i*this.map.width+n];return s?this.pits[s-1]:null}lower(t,e){const n=this.at(t,e);if(!n)return 0;const i=ct((t/this.ts-n.x)*ln,0,n.cols-1.001),s=ct((e/this.ts-n.y)*ln,0,n.rows-1.001),r=Math.floor(i),o=Math.floor(s)*n.cols+r,{low:c}=n;return Se(Se(c[o],c[o+1],i-r),Se(c[o+n.cols],c[o+n.cols+1],i-r),s-Math.floor(s))}dig(t,e,n,i,s){const{map:r,ts:o}=this,[c,l]=[n*ln+1,i*ln+1],h=o/ln,d=M_(c,l,(C,y)=>{const[w,D]=[t+Math.floor((C-.5)/ln),e+Math.floor((y-.5)/ln)];return w>=0&&D>=0&&w<r.width&&D<r.height&&this.was[D*r.width+w]===1}).map(C=>C*h);for(let C=0;C<3;C++)y_(d,c,l,4);const f=s.reduce((C,y)=>C+y%r.width+.5,0)/s.length*o,g=s.reduce((C,y)=>C+Math.floor(y/r.width)+.5,0)/s.length*o,m=r.spawnPoints.map(C=>({dx:C.x*o-f,dz:C.y*o-g})).sort((C,y)=>Math.hypot(C.dx,C.dz)-Math.hypot(y.dx,y.dz))[0]??{dx:1,dz:0},p=Math.hypot(m.dx,m.dz)||1,[_,M]=[m.dx/p,m.dz/p],x=(C,y)=>{const[w,D]=[C-f,y-g];return w*_+D*M>-1?1-Lt(Math.abs(w*M-D*_),_h,_h+1.8):0},T=new Float32Array(c*l),A=new Float32Array(c*l);for(let C=0;C<l;C++)for(let y=0;y<c;y++){const[w,D]=[t*o+y*h,e*o+C*h],k=Math.min(y,C,c-1-y,l-1-C)*h,B=Lt(k,0,2.2);if(B===0)continue;const W=d[C*c+y],q=W+(xn(w/5.5+40,D/5.5+11,21)-.5)*2.6+(xn(w/1.6,D/1.6,22)-.5)*.7;let G=0;for(const tt of vh)G+=xh*Lt(q,tt,tt+d_);G-=.55*Lt(q,-2.6,-.4)*(1-Lt(q,.2,1.1))*xn(w/3,D/3,23)*1.5,G+=(xn(w/2.2,D/2.2,24)-.5)*.26*Lt(q,.5,2.5),G=Se(G,xh*vh.length*ct((W-.3)/f_,0,1),x(w,D)),T[C*c+y]=G*B*this.firm(w,D),A[C*c+y]=Lt(q,-1.6,1.2)*B*Lt(this.firm(w,D),.35,1)}const L={x:t,y:e,w:n,h:i,cols:c,rows:l,low:T,inside:A,pieces:[],cx:f,cz:g,ground:null,meshes:null,indexes:[],shapes:null,detail:-1,key:""};L.pieces=this.strew(L,s,d,x),this.pits.push(L);for(let C=e;C<e+i;C++)for(let y=t;y<t+n;y++)this.of[C*r.width+y]=this.pits.length}strew(t,e,n,i){const{map:s,ts:r}=this,o=[],c=(u,d)=>hn(u,d,61)/4294967296,l=(u,d)=>n[ct(Math.round((d/r-t.y)*ln),0,t.rows-1)*t.cols+ct(Math.round((u/r-t.x)*ln),0,t.cols-1)],h=(u,d,f,g,v,m,p,_,M)=>{this.firm(d,f)>.97&&o.push({kind:u,x:d,z:f,size:g,tile:v,from:m,to:p,flat:!1,luck:_,gold:M})};for(const u of e){const[d,f]=[u%s.width,Math.floor(u/s.width)],g=v=>[(d+.08+c(u,v)*.84)*r,(f+.08+c(u,v+1)*.84)*r];for(let v=0;v<2;v++){const[m,p]=g(v*2);v===1&&c(u,50)<.45||i(m,p)>.5&&l(m,p)<8||h("heap",m,p,2.1+c(u,6+v)*1.5,u,0,9,c(u,8+v),.6+.4*c(u,52))}for(let v=0;v<7;v++){const[m,p]=g(10+v*2);h("chunk",m,p,.24+c(u,30+v)**3*.62,u,v/8,9,c(u,40+v),c(u,60+v)<.6?.9:.25)}for(let v=0;v<3;v++){const[m,p]=g(70+v*2);if(l(m,p)>1.4||i(m,p)>.05)continue;const M=1.1+c(u,80+v)**2*1.5,x=c(u,84+v);h("boulder",m,p,M,u,.5,9,x,1);for(let T=0;T<3;T++){const A=x*6+T*2.1;h("boulder",m+Math.cos(A)*M*.42,p+Math.sin(A)*M*.42,M*(.42+.1*T),u,0,.5,(x*7+T*.3)%1,1),h("chunk",m+Math.cos(A)*M*.5,p+Math.sin(A)*M*.5,M*.27,u,-1,0,(x*5+T*.3)%1,0)}}}return o.sort((u,d)=>d.size-u.size)}fill(t,e,n,i){const s=`${t},${e},${n},${i}`;if(this.filled.has(s))return;this.filled.add(s);const{ts:r}=this;for(const o of this.pits){if(t+n<=o.x||e+i<=o.y||t>=o.x+o.w||e>=o.y+o.h)continue;const c=r/ln;for(let l=0;l<o.rows;l++)for(let h=0;h<o.cols;h++){const[u,d]=[o.x*r+h*c,o.y*r+l*c],f=Math.hypot(Math.max(t*r-u,0,u-(t+n)*r),Math.max(e*r-d,0,d-(e+i)*r));f<5&&(o.low[l*o.cols+h]*=Lt(f,1.2,5))}o.pieces=o.pieces.filter(l=>l.x<t*r-1||l.z<e*r-1||l.x>(t+n)*r+1||l.z>(e+i)*r+1),o.key="",this.look&&this.lay(o)}}paint(t){t.uniforms.oreMap={value:this.left},t.uniforms.oreSize={value:new Rt(this.map.width*this.ts,this.map.height*this.ts)},t.vertexShader=`attribute float mine;varying float vMine;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMine=mine;`),t.fragmentShader=`uniform sampler2D oreMap;uniform vec2 oreSize;varying float vMine;float mineGold=0.;
${rd}
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.16)*mineGold*glint(vAt,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)}build(t,e,n){this.look={group:t,material:e,ground:n};const i={heap:[Yr(),Yr(4,9),Yr(2,6)],chunk:[Xi(1,3),Xi(0,3),Xi(0,3)],boulder:[Xi(2,8),Xi(1,8),Xi(0,8)]},s=fc(!1),r=fc(!0);for(const o of this.pits){this.lay(o),o.shapes={heap:[],chunk:[],boulder:[]};const c=l=>{const h=Math.max(1,o.pieces.filter(g=>g.kind===l).length),u=new sn(new Float32Array(h*2),2),d=i[l].map(g=>{const v=new ae;for(const m of["position","normal"])v.setAttribute(m,g.attributes[m]);return v.setIndex(g.index),v.setAttribute("lode",u)});o.shapes[l]=d;const f=new Le(d[0],l==="heap"?s:r,h);return f.count=0,f.receiveShadow=!0,f.boundingSphere=new On(new R(o.cx,n.height(o.cx,o.cz)+2,o.cz),Math.hypot(o.w,o.h)*this.ts*.5+3),t.add(f),f};o.meshes={heap:c("heap"),chunk:c("chunk"),boulder:c("boulder")}}this.measure()}lay(t){const{group:e,material:n,ground:i}=this.look,{cols:s,rows:r}=t,o=this.ts/ln,[c,l]=[t.x*this.ts,t.y*this.ts],h=new Float32Array(s*r*3),u=new Float32Array(s*r*3),d=new Float32Array(s*r*4),f=new Float32Array(s*r*3),g=(_,M)=>h[(M*s+_)*3+1];for(let _=0;_<r;_++)for(let M=0;M<s;M++){const[x,T,A]=[c+M*o,l+_*o,_*s+M];h.set([x,i.height(x,T),T],A*3),d.set(i.soil(x,T),A*4),f.set(i.cover(x,T),A*3)}const v=(_,M,x,T,A)=>{if(A===0)return;const[L,C]=[g(_-x*A,M-T*A),g(_+x*(Ss-A),M+T*(Ss-A))];h[(M*s+_)*3+1]=Se(L,C,A/Ss)};for(const _ of[0,r-1])for(let M=0;M<s;M++)v(M,_,1,0,M%Ss);for(const _ of[0,s-1])for(let M=0;M<r;M++)v(_,M,0,1,M%Ss);const m=new R;for(let _=0;_<r;_++)for(let M=0;M<s;M++)M===0||_===0||M===s-1||_===r-1?i.lean(c+M*o,l+_*o,m):m.set(g(M-1,_)-g(M+1,_),2*o,g(M,_-1)-g(M,_+1)).normalize(),m.toArray(u,(_*s+M)*3);t.indexes=x_.map(_=>{const M=[];for(let x=0;x<r-1;x+=_)for(let T=0;T<s-1;T+=_){const[A,L,C,y]=[x*s+T,x*s+T+_,(x+_)*s+T,(x+_)*s+T+_];Math.abs(h[A*3+1]-h[y*3+1])<Math.abs(h[L*3+1]-h[C*3+1])?M.push(A,C,y,A,y,L):M.push(A,C,L,L,C,y)}return new le(new Uint32Array(M),1)});const p=new ae;if(p.setAttribute("position",new le(h,3)),p.setAttribute("normal",new le(u,3)),p.setAttribute("soil",new le(d,4)),p.setAttribute("cover",new le(f,3)),p.setAttribute("mine",new le(t.inside,1)),p.setIndex(t.indexes[Math.max(0,t.detail)]),t.ground){t.ground.geometry.dispose(),t.ground.geometry=p;return}t.ground=new Qt(p,n),t.ground.receiveShadow=!0,e.add(t.ground)}share(t){return this.map.tiles[t]==="ore"?ct(this.map.oreAmount[t]/p_,0,1):0}measure(){const t=this.left.image.data;let e=!1;for(let n=0;n<t.length;n++){if(!this.was[n])continue;const i=Math.round(this.share(n)*255);i!==t[n]&&(e=!0),t[n]=i}e&&(this.left.needsUpdate=!0)}press(t,e){this.at(t,e)&&this.wheels.push({x:t,z:e})}frame(t,e,n){if(!(!this.look||(this.wait-=e)>0)){this.wait=m_,this.measure();for(const i of this.pits){for(const h of this.wheels)if(this.at(h.x,h.z)===i)for(const u of i.pieces)u.flat||Math.abs(u.x-h.x)>2.7||Math.abs(u.z-h.z)>2.7||(u.flat=!0,i.key="");const s=(Math.hypot(t.x-i.cx,t.z-i.cz)-Math.hypot(i.w,i.h)*this.ts*.35)*n,r=h=>i.detail>=0&&i.detail<=h?6:0,o=s<g_+r(0)?0:s<v_+r(1)?1:2;let c=0;for(const h of i.pieces)c+=Math.round(this.share(h.tile)*40);const l=`${o}:${c}`;l!==i.key&&(i.key=l,this.simplify(i,o),this.place(i,o))}this.wheels.length=0}}simplify(t,e){if(t.detail!==e){t.detail=e,t.ground.geometry.setIndex(t.indexes[e]);for(const[n,i]of Object.entries(t.meshes))i.geometry=t.shapes[n][e],i.castShadow=e===0&&n!=="chunk"}}place(t,e){const n=new ve,i=new R,{height:s,lean:r}=this.look.ground,o={heap:0,chunk:0,boulder:0};for(const c of t.pieces){const l=this.share(c.tile);if(!(l>c.from||c.from===0&&l>0||c.to===0&&l===0)||l>c.to||c.size<[0,.6,1.1][e])continue;const h=t.meshes[c.kind],u=o[c.kind];if(u>=h.instanceMatrix.count)continue;o[c.kind]++;const d=c.kind==="heap"?c.size*(.42+.58*Math.sqrt(l)):c.size,f=c.luck;c.kind==="heap"?(r(c.x,c.z,i),n.quaternion.setFromUnitVectors(n.up,i),n.rotateY(f*6.28),n.scale.set(d,d*(.8+.4*f)*(c.flat?.3:1),d*(.8+f*7%1*.35))):(n.rotation.set(f*13%6.28,f*6.28,f*29%6.28),n.scale.set(d,d*(.72+f*5%1*.3),d*(.8+f*11%1*.3)));const g=c.kind==="heap"?-.06:d*(c.flat?-.22:c.kind==="boulder"?.2:.16);n.position.set(c.x,s(c.x,c.z)+g,c.z),n.updateMatrix(),h.setMatrixAt(u,n.matrix),h.geometry.attributes.lode.setXY(u,c.gold,f*17)}for(const[c,l]of Object.entries(t.meshes))l.count=o[c],l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.lode.needsUpdate=!0}}function M_(a,t,e){const n=r=>{const o=new Float32Array(a*t);for(let l=0;l<t;l++)for(let h=0;h<a;h++)o[l*a+h]=e(h,l)===r?0:1e6;const c=(l,h,u)=>{const d=h*a+l,f=(g,v,m)=>{const[p,_]=[l+g,h+v];p>=0&&_>=0&&p<a&&_<t&&(o[d]=Math.min(o[d],o[_*a+p]+m))};f(-u,0,1),f(0,-u,1),f(-u,-u,1.41),f(u,-u,1.41)};for(let l=0;l<t;l++)for(let h=0;h<a;h++)c(h,l,1);for(let l=t-1;l>=0;l--)for(let h=a-1;h>=0;h--)c(h,l,-1);return o},[i,s]=[n(!0),n(!1)];return i.map((r,o)=>s[o]-r)}function y_(a,t,e,n){const i=new Float32Array(Math.max(t,e)),s=(r,o)=>{for(let c=0;c<r;c++){let l=0;for(let h=-n;h<=n;h++)l+=a[o(ct(c+h,0,r-1))];i[c]=l/(2*n+1)}for(let c=0;c<r;c++)a[o(c)]=i[c]};for(let r=0;r<e;r++)s(t,o=>r*t+o);for(let r=0;r<t;r++)s(e,o=>o*t+r)}function Xi(a,t){const e=new Ws(.5,a),n=e.attributes.position,i=o=>hn(t,o,71)/4294967296,s=Array.from({length:9},(o,c)=>({n:new R(i(c)-.5,i(c+20)-.5,i(c+40)-.5).normalize(),d:.3+i(c+60)*.12})),r=new R;for(let o=0;o<n.count;o++){r.fromBufferAttribute(n,o),r.multiplyScalar(.9+.25*xn(r.x*5+9,r.y*5+r.z*7+9,t));for(const c of s){const l=r.dot(c.n)-c.d;l>0&&r.addScaledVector(c.n,-l)}n.setXYZ(o,r.x,r.y,r.z)}return e.computeVertexNormals(),e}function Yr(a=6,t=16){const e=[],n=[];for(let s=0;s<=a;s++)for(let r=0;r<t;r++){const o=r/t*Math.PI*2,c=s/a,l=c*.5*(.84+.32*xn(Math.cos(o)*1.7+5,Math.sin(o)*1.7+5,31)),h=.34*(1-c)**1.15*(s===0?.93:1)+(s&&s<a?(xn(r*(14.4/t)+3,s*(10.2/a),32)-.5)*.085:0);if(e.push(Math.cos(o)*l,Math.max(0,h),Math.sin(o)*l),s===a)continue;const[u,d]=[s*t+r,s*t+(r+1)%t];n.push(u,d,u+t,d,d+t,u+t)}const i=new ae;return i.setAttribute("position",new Xt(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function fc(a){const t=new be({flatShading:a});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 lode;varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;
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
totalEmissiveRadiance+=vec3(1.,.68,.18)*gold_*glint(vIn+vLode.y,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)},t.customProgramCacheKey=()=>`ra-ore-${a}`,t}const io=-.5,bs=5.15,w_=.9;function S_(a,t,e,n){const i=new Float32Array(t*e).fill(io);for(const s of a)for(let r=1;r<s.length;r++){const[o,c]=[s[r-1],s[r]],[l,h]=[c.x-o.x,c.z-o.z],u=l*l+h*h||1,[d,f]=[Math.max(0,Math.ceil((Math.min(o.z,c.z)-bs)/n)),Math.min(e-1,(Math.max(o.z,c.z)+bs)/n)],[g,v]=[Math.max(0,Math.ceil((Math.min(o.x,c.x)-bs)/n)),Math.min(t-1,(Math.max(o.x,c.x)+bs)/n)];for(let m=d;m<=f;m++)for(let p=g;p<=v;p++){const _=ct(((p*n-o.x)*l+(m*n-o.z)*h)/u,0,1),M=io+(bs-Math.hypot(p*n-o.x-_*l,m*n-o.z-_*h))/2;M>i[m*t+p]&&(i[m*t+p]=M)}}for(let s=0;s<e;s++)for(let r=0;r<t;r++){const o=s*t+r;i[o]>io&&(i[o]-=.2+w_*(xn(r*n/11,s*n/11,71)-.5))}return i}const yh=`float way=smoothstep(.15,.95,vSoil.x+(e2.g-1.)*.8+(e1.g-1.)*.4);
           way*=mix(.62,1.,smoothstep(.55,.05,abs(vSoil.x-1.25)))*mix(.6,1.,smoothstep(.75,1.15,big*.5+e2.g*.5));`;function wh(a,t,e,n){const i=Math.min(Math.floor(t),n-2),s=Math.min(Math.floor(e),a.length/n-2),[r,o,c]=[t-i,e-s,s*n+i];return(a[c]*(1-r)+a[c+1]*r)*(1-o)+(a[c+n]*(1-r)+a[c+n+1]*r)*o}const ad=a=>Ad(a)&&!Fs(),so=78,Es=620,ro=48,pc=6,Sh={x:25,z:32},od={value:Array.from({length:pc},()=>new Yt)};function bh(a){return!ad(a)||wu(a).shadow===0?{head:"",body:"",key:"",use:()=>{}}:{head:`uniform vec4 cloudShades[${pc}];`,body:`float overcast=0.;for(int i=0;i<${pc};i++){vec4 q=cloudShades[i];vec2 o=(vAt.xz-q.xy)*q.z;o.y*=1.35;overcast=max(overcast,q.w*(1.-smoothstep(.45,1.,length(o)+(big-1.)*.5)));}diffuseColor.rgb*=1.-overcast;`,key:"-clouds",use:t=>void(t.cloudShades=od)}}const Yn=256,jn=144;function b_(){const a=document.createElement("canvas");a.width=Yn*2,a.height=jn*2;const t=a.getContext("2d");for(let e=0;e<Rd;e++){const n=t.createImageData(Yn,jn),i=300+e*20,s=(o,c)=>$c(o*3.7+.5,c*5.3+.5,i),r=Array.from({length:11},(o,c)=>{const l=.16+.68*c/10,h=1-Math.abs(l-.5)*2,u=.045+.1*h*(.45+s(c,1));return{x:l,y:.17+u*.6+.15*h*s(c,2),r:u}});for(let o=0;o<jn;o++)for(let c=0;c<Yn;c++){const l=(c+.5)/Yn,h=(jn-o-.5)/jn*(jn/Yn),u=$c(l*9,h*9,i+5)-.48;let d=0,f=0;for(const _ of r){const M=Math.exp(7*(1-Math.hypot(l-_.x,h-_.y)/_.r));d+=M,f+=M*(.6+(h-_.y)/_.r*.34-(l-_.x)/_.r*.14)}const g=Math.log(d)/7+u*1.5;f=ct(f/d+u*.6,0,1);const v=Lt(h+u*.05,.12,.18)*Lt(h,.55,.46),m=(o*Yn+c)*4,p=255*f*(.4+.6*Lt(h+u*.12,.13,.33));n.data[m]=n.data[m+1]=n.data[m+2]=p,n.data[m+3]=255*Lt(g,0,.45)*v}t.putImageData(n,e%2*Yn,Math.floor(e/2)*jn)}return a}class zc{constructor(t){S(this,"mesh");S(this,"at",new sn(new Float32Array(ro*4),4));S(this,"kind",new sn(new Float32Array(ro*2),2));S(this,"art");this.art=new rn(b_());const e=new da,n=new qe(1,1);e.index=n.index,e.setAttribute("position",n.getAttribute("position")),e.setAttribute("uv",n.getAttribute("uv")),e.setAttribute("at",this.at),e.setAttribute("kind",this.kind),e.instanceCount=0;const i=new Ve({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{art:{value:this.art},haze:{value:si},cloud:{value:ge.cloud},show:{value:1}},vertexShader:`attribute vec4 at;attribute vec2 kind;varying vec2 vUv;varying float far;
        void main(){vec3 to=normalize(cameraPosition-at.xyz);vec3 side=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,side);
          vUv=vec2((kind.y>.5?1.-uv.x:uv.x)*.5+mod(kind.x,2.)*.5,uv.y*.5+(kind.x<1.5?.5:0.));
          far=distance(cameraPosition.xz,at.xz);
          gl_Position=projectionMatrix*viewMatrix*vec4(at.xyz+side*position.x*at.w+up*position.y*at.w*${(jn/Yn).toFixed(4)},1.);}`,fragmentShader:`uniform sampler2D art;uniform vec3 haze,cloud;uniform float show;varying vec2 vUv;varying float far;
        void main(){vec4 p=texture2D(art,vUv);float a=p.a*show*.92*(1.-smoothstep(${(Es*.62).toFixed(1)},${Es.toFixed(1)},far));if(a<.01)discard;
          vec3 c=cloud*mix(.34,1.12,p.r);
          gl_FragColor=vec4(mix(c,haze,smoothstep(60.,${Es.toFixed(1)},far)*.75),a);
          #include <colorspace_fragment>
        }`});this.mesh=new Qt(e,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}static for(t,e){return ad(t)?new zc(e):null}frame(t,e,n){const{x:i,y:s,z:r}=e.position,{material:o,geometry:c}=this.mesh,l=1-Lt(s-n,so*.45,so*.85);o.uniforms.show.value=l,this.mesh.visible=l>0;const h=Es*Kt,u=v=>Math.hypot(v.x-i,v.z-r),d=Td(t,i*Kt-h,r*Kt-h,i*Kt+h,r*Kt+h).map(v=>({...v,x:j(v.x),z:j(v.y),size:j(v.size)})).sort((v,m)=>u(v)-u(m)),f=wu(t).shadow*1.35;if(od.value.forEach((v,m)=>{const p=d[m];p?v.set(p.x+Sh.x,p.z+Sh.z,2/p.size,f):v.set(0,0,1,0)}),!this.mesh.visible)return;const g=d.filter(v=>u(v)<Es).slice(0,ro).reverse();g.forEach((v,m)=>{this.at.setXYZW(m,v.x,n+so+v.size*.2+v.kind*5,v.z,v.size*1.5),this.kind.setXY(m,v.kind,v.flip?1:0)}),c.instanceCount=g.length,this.at.needsUpdate=this.kind.needsUpdate=!0}dispose(){this.art.dispose()}}const Ar=1.15,E_=.13,Yi=1.55,Eh=.43,jr=.6,T_=.18,Th=9e3,A_=40,Ah=[{off:.2,rows:2,gaps:0},{off:.6,rows:2,gaps:.1},{off:1.05,rows:1,gaps:.62}],R_=1.45,C_=4,Rh=6,In=22,gn=8,cd=4,yi={map:{value:null},size:{value:new Rt(1,1)},any:{value:0}},sa=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeAny;
  float trenchAt(vec2 p){if(holeAny<.5)return 9.;float d=texture2D(holeMap,p/holeSize).r;return d>.995?9.:(d*2.-1.)*${cd.toFixed(1)};}`,mc="float dug=trenchAt(vAt.xz);if(dug<-.05)discard;",Ch="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(.55,1.5+e1.g*2.4,dug))*.8);";function ra(a){a.holeMap=yi.map,a.holeSize=yi.size,a.holeAny=yi.any}const qi=a=>a.state>0;class P_{constructor(t,e,n){S(this,"line",new Yc([],1));S(this,"dug",new Map);S(this,"level",!0);S(this,"ts");S(this,"wide");S(this,"picture");S(this,"walls");S(this,"floor");S(this,"bags");S(this,"key","");S(this,"shape","");S(this,"made",new Map);this.land=e;const{map:i}=n.state;this.ts=j(i.tileSize),this.wide=i.width;const[s,r]=[i.width*gn,i.height*gn];this.picture=new Dc(new Uint8Array(s*r).fill(255),s,r,Gs),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=Ke,this.picture.needsUpdate=!0,yi.map.value=this.picture,yi.size.value.set(i.width*this.ts,i.height*this.ts),yi.any.value=0;const o=c=>{const l=new rn(Ld(c));return l.colorSpace=Me,l.wrapS=l.wrapT=ns,l.anisotropy=4,new Qt(new ae,new be({map:l,vertexColors:!0}))};this.walls=o(!1),this.floor=o(!0),this.bags=new Le(I_(),new be({map:U_()}),Th),this.bags.count=0;for(const c of[this.walls,this.floor,this.bags])c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,c.visible=!1,t.add(c)}update(t){const{state:e}=t,n=t.getVisionTeam(),i=e.trenches.filter(c=>t.isFullVisionActive()||t.canShareVision(n,c.team)||c.known>>n&1),s=c=>c.progress>=1?1:Math.ceil(c.progress*Rh)/(Rh+1),r=i.map(c=>`${c.id}:${s(c)}`).join();if(r===this.key)return;this.key=r,this.line=new Yc(i.map(c=>({tx:c.tx,ty:c.ty,state:c.progress>0?2:0})),this.wide),this.dug.clear(),i.forEach((c,l)=>this.dug.set(this.line.nodes[l],s(c))),this.level=i.every(c=>c.progress>=1||c.progress===0);const o=i.map(c=>`${c.id}:${c.progress>0}`).join();o!==this.shape&&this.cutOut(),this.shape=o,this.build()}edge(t,e,n){return t*this.ts-Ar-E_*Cd(e,n)}cutOut(){const t=this.picture.image.data;t.fill(255);const e=this.wide*gn,n=new Set;for(const i of this.line.nodes){if(!qi(i))continue;const s=this.line.around(i,qi);for(let r=Math.max(0,i.ty-1);r<=i.ty+1;r++)for(let o=Math.max(0,i.tx-1);o<=Math.min(this.wide-1,i.tx+1);o++){const c=r*this.wide+o;if(!n.has(c)){n.add(c);for(let l=0;l<gn*gn;l++){const[h,u]=[o*gn+l%gn,r*gn+Math.floor(l/gn)],d=u*e+h;if(d>=t.length)continue;const[f,g]=[(h+.5)/gn,(u+.5)/gn];t[d]=ct(Math.round((this.edge(this.line.near(f,g,s).far,f,g)/cd+1)*127.5),0,255)}}}}this.picture.needsUpdate=!0,yi.any.value=n.size?1:0}share(t,e){if(this.level)return 1;let[n,i]=[0,0];for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){const o=this.line.node(Math.floor(t)+r,Math.floor(e)+s);if(!o||!qi(o))continue;const c=1/(.02+(t-o.x)**2+(e-o.y)**2)**3;n+=c*(this.dug.get(o)??1),i+=c}return i?n/i:1}build(){const t=new Rr,e=new Rr,n=this.line.nodes.filter(qi),i=n.length<=A_,s=new Map;let r=0;for(const o of n){let c=`${i}${this.line.keyOf(o)}`;for(let d=0;d<25;d++){const f=this.line.node(o.tx-2+d%5,o.ty-2+Math.floor(d/5));c+=f?`,${this.dug.get(f)}`:","}const l=o.ty*this.wide+o.tx,h=this.made.get(l),u=(h==null?void 0:h.key)===c?h:this.make(o,c,i);s.set(l,u),t.add(u.walls),e.add(u.floor);for(const d of u.bags){if(r>=Th)break;this.bags.setMatrixAt(r,d.at),this.bags.setColorAt(r++,L_.setHSL(d.hue,d.full,d.light))}}this.made=s;for(const[o,c]of[[this.walls,t],[this.floor,e]])o.geometry.dispose(),o.geometry=c.make(),o.visible=n.length>0;this.bags.count=r,this.bags.visible=r>0,this.bags.instanceMatrix.needsUpdate=!0,this.bags.instanceColor&&(this.bags.instanceColor.needsUpdate=!0)}make(t,e,n){const{ts:i,line:s}=this,[r,o,c]=[new Rr,new Rr,new ve],l=[],h=(x,T)=>this.land.height(x*i,T*i),u=s.around(t,qi),d=(x,T=0)=>s.edges(t,u,(A,L,C)=>this.edge(A,L,C)-x,.02,T),f=this.dug.get(t)===1;for(const x of d(0,4)){const A=x.filter((C,y)=>y%3===0||y===x.length-1),L=6;r.grid(A.length,L+1,(C,y)=>{const w=A[C],D=-.06+(Yi*this.share(w.x,w.y)+.16)*y/L;return{at:[w.x*i,h(w.x,w.y)-D,w.y*i],down:D,uv:null}})}const[g,v]=[Math.floor((t.x-.95)*In),Math.floor((t.y-.95)*In)],m=Math.ceil(1.9*In)+1,p=new Map,_=(x,T)=>{const A=T*1e3+x;let L=p.get(A);if(L===void 0){const[C,y]=[(g+x)/In,(v+T)/In];p.set(A,L=this.edge(s.near(C,y,u).far,C,y))}return L};o.cells(m,(x,T)=>Math.min(_(x,T),_(x+1,T),_(x,T+1),_(x+1,T+1))>.12?!1:s.near((g+x+.5)/In,(v+T+.5)/In,u).node===t,(x,T)=>{const[A,L]=[(g+x)/In,(v+T)/In],C=this.share(A,L),y=Eh*Lt(_(x,T),-.55-.1,-.55+.1)*Lt(C,.8,1),w=Yi*C-y;return{at:[A*i,h(A,L)-w,L*i],down:w,uv:[A*i/2,L*i/2]}});const M=f?n?Ah:Ah.slice(0,1):[{off:.2,rows:1,gaps:.35}];for(const[x,{off:T,rows:A,gaps:L}]of M.entries())for(const C of d(T)){if(C.length<8)continue;const y=(Math.hypot(C[1].x-C[0].x,C[1].y-C[0].y)||.02)*(C.length-1)*i;for(let w=0;w<(A>1&&n?C_-x:A);w++)for(const D of Pd(C,jr/i,w)){const k=jc(D.x*4,D.y*4,w*3+x*17),B=jc(D.y*4,D.x*4,w+5);if(k<L)continue;const W=Math.sqrt(Math.max(0,((D.x-t.x)**2+(D.y-t.y)**2)*i*i-(Ar+T)**2));if(w>=A&&W<R_+(w-A)*.3)continue;const q=B*.06+w*.02,[G,tt]=[D.x*i+D.nx*q,D.y*i+D.ny*q];c.position.set(G,this.land.height(G,tt)+.08+w*T_,tt),c.rotation.set((k-.5)*.1,Math.atan2(D.nx,D.ny)+(B-.5)*(L>.3?.9:.24),(B-.5)*.12);const X=y/Math.max(1,Math.round(y/jr))/jr*(.97+B*.08);c.scale.set(Math.min(1.25,X),.94+k*.12,.95+B*.15),c.updateMatrix(),l.push({at:c.matrix.clone(),hue:.1+k*.02,full:.32+k*.12,light:.34+B*.13})}}return{key:e,walls:r,floor:o,bags:l}}depth(t,e){if(this.dug.size===0)return 0;const[n,i]=[t/this.ts,e/this.ts];return this.edge(this.line.near(n,i,qi).far,n,i)<0?Yi*this.share(n,i):0}place(t,e,n,i,s,r){if(this.dug.size===0)return null;const o=this.line.spot(t/this.ts,e/this.ts);if(!o||(this.dug.get(o.node)??0)<1||o.off*this.ts>Ar)return null;const[c,l]=[o.x*this.ts,o.y*this.ts],[h,u]=[Math.cos(n),-Math.sin(n)];if(i)return r.set(c+o.ax*s*.45,l+o.ay*s*.45,Yi,0);const d=h*-o.ay+u*o.ax,f=(Math.abs(d)<.12?1:Math.sign(d))*(Ar-.42);return r.set(c+o.ax*s*.72-o.ay*f,l+o.ay*s*.72+o.ax*f,Yi-Eh,1)}}const L_=new Dt;function D_(a,t,e,n){const i=ct(n/.4,0,1)*.075,s=(r,o,c,l)=>Math.sin(a*r+t*o+e*c+l)+.7*Math.sin(a*c*1.9-t*r*1.3+e*o*2.1+l*3);return[s(2.3,3.1,1.7,.4)*i,s(3.7,1.3,2.9,2.1)*i*.5,s(1.9,2.7,3.3,4.2)*i]}class Rr{constructor(){S(this,"places",[]);S(this,"uvs",[]);S(this,"colours",[]);S(this,"index",[])}corner({at:[t,e,n],down:i,uv:s},r=0){const o=D_(t,e,n,i);this.places.push(t+o[0],e+o[1],n+o[2]),this.uvs.push(...s??[r/2,e/2]);const c=1.05-.45*ct(i/Yi,0,1);return this.colours.push(c,c,c),this.places.length/3-1}grid(t,e,n){const i=this.places.length/3,s=n(0,0).at;let r=s[0]+s[2],o=s;for(let c=0;c<t;c++){const l=n(c,0).at;r+=Math.hypot(l[0]-o[0],l[2]-o[2]),o=l;for(let h=0;h<e;h++)this.corner(n(c,h),r)}for(let c=0;c<t-1;c++)for(let l=0;l<e-1;l++){const h=i+c*e+l;this.index.push(h,h+1,h+e,h+1,h+e+1,h+e)}}cells(t,e,n){const i=new Map,s=(r,o)=>{const c=o*1e3+r;return i.has(c)||i.set(c,this.corner(n(r,o))),i.get(c)};for(let r=0;r<t;r++)for(let o=0;o<t;o++){if(!e(o,r))continue;const[c,l,h,u]=[s(o,r),s(o,r+1),s(o+1,r+1),s(o+1,r)];this.index.push(c,l,h,c,h,u)}}add(t){const e=this.places.length/3;for(const n of t.places)this.places.push(n);for(const n of t.uvs)this.uvs.push(n);for(const n of t.colours)this.colours.push(n);for(const n of t.index)this.index.push(e+n)}make(){const t=new ae;return t.setAttribute("position",new Xt(this.places,3)),t.setAttribute("uv",new Xt(this.uvs,2)),t.setAttribute("color",new Xt(this.colours,3)),t.setIndex(this.index),t.computeVertexNormals(),t}}function I_(){const a=new De(1,1,1,3,2,2),t=a.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e)*2,t.getY(e)*2,t.getZ(e)*2],r=(Math.abs(n)**4+Math.abs(i)**4+Math.abs(s)**4)**.25||1;t.setXYZ(e,n/r*(jr+.03)/2,i/r*.23/2,s/r*.38/2)}return a.computeVertexNormals(),a}function U_(){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=2)for(let i=0;i<64;i+=2)t.fillStyle=`rgba(60,44,20,${.05+.22*Dd(n*7+i*131)})`,t.fillRect(n,i,(n+i)%4?2:1,2);t.fillStyle="rgba(50,36,18,0.45)",t.fillRect(5,0,2,64);const e=new rn(a);return e.colorSpace=Me,e}const Ce=.25,ao=2.4,F_=1.7,Ph=9;class N_{constructor(t,e,n){S(this,"shore");S(this,"any");S(this,"bridges",[]);this.map=t,this.ts=e,this.bed=n;const{width:i,height:s,tiles:r}=t,o=r.map(u=>u==="water"||u==="bridge");if(this.any=o.includes(!0),this.shore=new Float32Array(i*s),!this.any)return;const c=aa(i,s,u=>o[u]),l=aa(i,s,u=>!o[u]);for(let u=0;u<o.length;u++)this.shore[u]=o[u]?.5-l[u]:c[u]-.5;const h=new Set;for(let u=0;u<r.length;u++){if(r[u]!=="bridge"||h.has(u))continue;const d=[u];h.add(u);let[f,g,v,m]=[i,0,s,0];for(;d.length;){const p=d.pop(),[_,M]=[p%i,Math.floor(p/i)];[f,g,v,m]=[Math.min(f,_),Math.max(g,_),Math.min(v,M),Math.max(m,M)];for(const x of[_>0?p-1:-1,_<i-1?p+1:-1,p-i,p+i])x<0||x>=r.length||r[x]!=="bridge"||h.has(x)||(h.add(x),d.push(x))}this.bridges.push({x0:(f-1)*e,x1:(g+2)*e,z0:v*e,z1:(m+1)*e})}}shoreAt(t,e){if(!this.any)return 99;const{width:n,height:i}=this.map,s=ct(t/this.ts-.5,0,n-1.001),r=ct(e/this.ts-.5,0,i-1.001),[o,c]=[Math.floor(s),Math.floor(r)],l=(h,u)=>this.shore[u*n+h];return Se(Se(l(o,c),l(o+1,c),s-o),Se(l(o,c+1),l(o+1,c+1),s-o),r-c)}carve(t,e){return e>5?t:Se(Ce+.5,t,Lt(e,.2,5))-Lt(-e,-.35,1.3)*ao}deck(t,e){for(const n of this.bridges){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)continue;const i=(n.z0+n.z1)/2,s=(t-n.x0)/(n.x1-n.x0),r=Math.min(Lt(t-n.x0,0,Ph),Lt(n.x1-t,0,Ph));return Se(Se(this.bed(n.x0,i),this.bed(n.x1,i),s),Ce+F_,r)+.04}return null}sheet(t){if(!this.any)return null;const{ts:e}=this,{width:n,height:i}=this.map,s=Math.ceil(t/e),r=[],o=[],c=[],l=new Map,h=n+s*2+1,u=(g,v)=>{const m=(v+s)*h+g+s;let p=l.get(m);return p===void 0&&(l.set(m,p=o.length),r.push(g*e,Ce,v*e),o.push(Ce-this.bed(g*e,v*e))),p};for(let g=-s;g<i+s;g++)for(let v=-s;v<n+s;v++){if(this.shoreAt((v+.5)*e,(g+.5)*e)>.95)continue;const[m,p,_,M]=[u(v,g),u(v+1,g),u(v,g+1),u(v+1,g+1)];c.push(m,_,p,p,_,M)}const d=new ae;d.setAttribute("position",new Xt(r,3)),d.setAttribute("deep",new Xt(o,1)),d.setIndex(c);const f=new Qt(d,O_());return f.frustumCulled=!1,f.renderOrder=1,f}build(){const t=new Mi;if(!this.bridges.length)return t;const e=new ve,n=new De(1,1,1),i=[],s=[],r=[];for(const o of this.bridges){const[c,l]=[o.z1-o.z0,(o.z0+o.z1)/2],h=Math.round((o.x1-o.x0)/1.33),u=(o.x1-o.x0)/h,d=f=>this.deck(ct(f,o.x0,o.x1),l);for(let f=0;f<h;f++){const g=o.x0+(f+.5)*u,v=Math.atan2(d(g+u/2)-d(g-u/2),u),m=d(g);for(let p=0;p<4;p++)i.push([g+(p-1.5)*u/4,m-.12+(p-1.5)*u/4*Math.tan(v),l,u/4-.035,.2,c,v]);for(const p of[-1,1]){const _=l+p*(c/2+.02);s.push([g,m-.35,_,u+.04,.5,.16,v]),s.push([g,m+1,_,u+.04,.09,.09,v],[g,m+.55,_,u+.04,.06,.06,v]),f%2===0&&s.push([g,m+.45,_,.1,1.15,.1,0])}if(f%6===3&&m>Ce+1)for(const p of[-.36,0,.36])r.push([g,(m+Ce-ao-.6)/2,l+p*c,1,m-Ce+ao+.6-.4,1.3,0])}}for(const[o,c]of[[i,"#6d5a43"],[s,"#575c54"],[r,"#8b8474"]]){const l=new Le(n,new be({color:c}),o.length);o.forEach(([h,u,d,f,g,v,m],p)=>{e.position.set(h,u,d),e.scale.set(f,g,v),e.rotation.set(0,0,m),e.updateMatrix(),l.setMatrixAt(p,e.matrix)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,t.add(l)}return t}}function aa(a,t,e){const n=new Float32Array(a*t).fill(1e6);for(let s=0;s<n.length;s++)e(s)&&(n[s]=0);const i=(s,r,o)=>{const c=r*a+s;for(const[l,h,u]of o){const[d,f]=[s+l,r+h];d>=0&&f>=0&&d<a&&f<t&&(n[c]=Math.min(n[c],n[f*a+d]+u))}};for(let s=0;s<t;s++)for(let r=0;r<a;r++)i(r,s,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);for(let s=t-1;s>=0;s--)for(let r=a-1;r>=0;r--)i(r,s,[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);return n}function k_(){const t=new Float32Array(16384),e=Array.from({length:26},(o,c)=>{const l=c*2.399,h=2+c*7%11;return[Math.round(Math.cos(l)*h),Math.round(Math.sin(l)*h),c*1.7,1/(h+2)]});for(let o=0;o<128;o++)for(let c=0;c<128;c++)for(const[l,h,u,d]of e)t[o*128+c]+=d*Math.sin((c*l+o*h)/128*Math.PI*2+u);const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let c=0;c<128;c++){const l=(h,u)=>t[(u+128)%128*128+(h+128)%128];s.data.set([128+(l(c+1,o)-l(c-1,o))*150,128+(l(c,o+1)-l(c,o-1))*150,128+l(c,o)*60,255],(o*128+c)*4)}i.putImageData(s,0,0);const r=new rn(n);return r.wrapS=r.wrapT=ns,r}const gc={value:0};function O_(){return new Ve({transparent:!0,depthWrite:!1,uniforms:{waves:{value:k_()},t:gc,haze:{value:si},middle:{value:ge.middle},sun:{value:hs},day:{value:ge.pictures},clouds:ge.clouds,den:{value:.002},fine:as},vertexShader:`attribute float deep;varying float d,f;varying vec3 p;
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
      }`})}const z_=.3,B_=.5,H_=new Yt(1,1,1,0),Lh=a=>`if(fine>.5){vec2 q=vAt.xz;float e=.02,k=exp(-vFogDepth*.045);
  #define HIGH(v) (texture2D(earthMap,(v)/5.).g*1.6+texture2D(earthMap,(v)/1.3).g*.45+texture2D(${a},(v)/6.).g*.5)
  float h0=HIGH(q);vec3 up=normalize(vUp+vec3(h0-HIGH(q+vec2(e,0.)),0.,h0-HIGH(q+vec2(0.,e)))*2.2*k);
  normal=normalize((viewMatrix*vec4(up,0.)).xyz);}`,oo=7.4/Kt,Cr=420,qn=32,Dh=[[0,0],[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]];class V_{constructor(t,e,n){S(this,"width");S(this,"depth");S(this,"inRock");S(this,"scenery");S(this,"group",new Mi);S(this,"homes",[]);S(this,"flora");S(this,"biome");S(this,"waters");S(this,"wood",null);S(this,"shade",null);S(this,"mines");S(this,"planted","");S(this,"water",null);S(this,"sky");S(this,"groundOf");S(this,"ts");S(this,"clearable");S(this,"roads");S(this,"step",1);S(this,"ways",new Float32Array(0));this.scene=t,this.store=e,this.state=n;const{map:i}=n;if(this.ts=j(i.tileSize),this.width=i.width*this.ts,this.depth=i.height*this.ts,this.biome=yu[i.theme],this.flora=new u_(t,e),this.inRock=Id(i),this.waters=new N_(i,this.ts,(o,c)=>this.bed(o,c)),this.mines=new __(i,this.ts,(o,c)=>(1-Lt(this.rockAt(o,c),0,.7))*Lt(this.waters.shoreAt(o,c),1.3,2.6)),i.tiles.includes("forest")){const o=aa(i.width,i.height,l=>i.tiles[l]==="forest"),c=aa(i.width,i.height,l=>i.tiles[l]!=="forest");this.wood=o.map((l,h)=>l>0?l-.5:.5-c[h])}const s={...i,tiles:i.tiles.map((o,c)=>this.mines.had(c)?"ore":o)},r=Ud(s);this.scenery=new Fd(Nd(s,r,n.oilDerricks)),this.sky=this.paintSky(),t.add(this.group),this.clearable=[...this.scenery.props.filter(o=>o.stands),...this.scenery.fields],this.roads=r.map(o=>o.map(c=>({x:j(c.x),z:j(c.y)})))}moveTo(t){this.state=t,this.mines.moveTo(t.map)}rockAt(t,e){const{width:n,height:i}=this.state.map,s=ct(t/this.ts-.5,0,n-1.001),r=ct(e/this.ts-.5,0,i-1.001),o=Math.floor(s),c=Math.floor(r),l=(h,u)=>this.inRock[u*n+h];return Se(Se(l(o,c),l(o+1,c),s-o),Se(l(o,c+1),l(o+1,c+1),s-o),r-c)}get props(){return this.scenery.props}height(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95?this.bed(t,e):this.waters.deck(t,e)??Math.max(this.bed(t,e),Ce-.45)}bed(t,e){var c,l;const{biome:n}=this;let i=n.hills*Tr(t/61+20,e/61+20,3)+.16*xn(t/6,e/6,7);const s=this.rockAt(t,e);if(s>.02){const h=s<1?s*(1.6-.6*s):1+(s-1)*.62,u=Math.abs(Tr(t/13+3,e/13+9,3)-.44)*2.6;i+=n.rock*h*(.52+.95*ct(u,0,1))}const r=((c=this.waters)==null?void 0:c.shoreAt(t,e))??99,o=Math.max(-t,t-this.width,-e,e-this.depth,0);if(o>0){const h=1-Math.abs(Tr(t/95+31,e/95+7)-.47)*3.4,[u,d]=n.around;i+=Lt(o,8,130)*(u+d*Math.max(0,h))*(.5+.9*Lt(o,60,380))*Lt(r,1,12)}return this.mines&&(i-=this.mines.lower(t,e)),(l=this.waters)!=null&&l.any?this.waters.carve(i,r):i}under(t,e){if(!this.mines.at(t,e))return this.height(t,e);let n=0;for(const[i,s]of Dh)n+=this.height(t+i,e+s);return n/Dh.length}wet(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95||this.waters.deck(t,e)!==null?0:Math.max(0,Ce-this.bed(t,e))}shallow(t,e){return this.waters.any&&this.waters.shoreAt(t,e)>-1.2}isWater(t,e){if(!this.waters.any||this.waters.deck(t,e)!==null)return!1;const{map:n}=this.state;return n.tiles[Math.floor(e/this.ts)*n.width+Math.floor(t/this.ts)]==="water"}shore(t,e){return this.waters.shoreAt(t,e)}press(t,e){this.mines.press(t,e)}level(t,e,n,i){this.mines.fill(t,e,n,i)}slope(t,e,n,i=1.6){return this.waters.any&&this.waters.deck(t,e)!==null?n.set(this.height(t-i,e)-this.height(t+i,e),2*i,0).normalize():n.set(this.height(t-i,e)-this.height(t+i,e),2*i,this.height(t,e-i)-this.height(t,e+i)).normalize()}closed(t,e){const{map:n}=this.state,i=Math.floor(t/this.ts),s=Math.floor(e/this.ts);if(i<1||s<1||i>=n.width-1||s>=n.height-1)return!0;const r=n.tiles[s*n.width+i];return r==="rock"||r==="water"||r==="forest"}async build(){const t=this.biome.main==="snow",[e,n,i]=await Promise.all(["earth","grass",...t?["snow"]:[]].map(l=>this.store.texture(`tex/${l}.webp`)));for(const l of t?[e,n,i]:[e,n])l.wrapS=l.wrapT=ns,l.anisotropy=8;const s=this.state.map.theme==="mountains";this.groundOf=l=>s?this.groundMaterial(e,n,l):this.landMaterial(e,n,i??null,l);const r=this.groundOf(!1);this.sow(),this.layGround(r),this.layCountry(r);const o=this.waters.sheet(Cr);o&&(this.water=o,this.group.add(o,this.waters.build()));const c={tuft0:s?[1.05,.9,.62]:t?[.95,.92,.8]:[.72,.86,.48]};for(const[l,{kind:h,tone:u}]of Object.entries(Kc))c[`${Ys[h][0][0]}:${l}`]=u;await Promise.all([this.flora.build(c),this.layFields(),...this.build3D()])}soil(t,e,n,i,s){const{map:r}=this.state;ct(Math.floor(t/this.ts),0,r.width-1),ct(Math.floor(e/this.ts),0,r.height-1);const o=t>=0&&e>=0&&t<=this.width&&e<=this.depth,c=h=>{let u=0;const d=t/this.ts-.5,f=e/this.ts-.5,g=Math.floor(d),v=Math.floor(f);for(const[m,p,_]of[[g,v,(1-d+g)*(1-f+v)],[g+1,v,(d-g)*(1-f+v)],[g,v+1,(1-d+g)*(f-v)],[g+1,v+1,(d-g)*(f-v)]]){const M=ct(p,0,r.height-1)*r.width+ct(m,0,r.width-1);(h==="ore"?this.mines.had(M):r.tiles[M]===h)&&(u+=_)}return u};return[o?wh(n,t/s,e/s,i):0,o?c("ore"):0,o?c("grass"):0,Tr(t/24+50,e/24+50)]}lean(t,e,n,i){n.set(this.bed(t-i,e)-this.bed(t+i,e),2*i,this.bed(t,e-i)-this.bed(t,e+i)).normalize()}cover(t,e,n,i){const s=this.waters.shoreAt(t,e),r=this.shade&&n&&t>=0&&e>=0&&t<=this.width&&e<=this.depth?wh(this.shade,t/n,e/n,i):0;return[t<0||e<0||t>this.width||e>this.depth?0:Lt(-this.woodAt(t,e),-.9,.6),1-Lt(s,0,1.5),Math.min(1,r)]}woodAt(t,e){if(!this.wood)return 99;const{width:n,height:i}=this.state.map;return this.wood[ct(Math.floor(e/this.ts),0,i-1)*n+ct(Math.floor(t/this.ts),0,n-1)]}layGround(t){const e=this.step=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=this.ways=S_(this.roads,n,i,e);for(let r=0;r<i-1;r+=qn)for(let o=0;o<n-1;o+=qn){const c=Math.min(qn,n-1-o),l=Math.min(qn,i-1-r);this.patch(o,r,c,l,e,t,(h,u)=>this.soil(h,u,s,n,e),0,(h,u)=>this.mines.covers(h>>1,u>>1),(h,u)=>this.cover(h,u,e,n))}this.mines.build(this.group,this.groundOf(!0),{height:(r,o)=>this.bed(r,o),lean:(r,o,c)=>this.lean(r,o,c,1.4),soil:(r,o)=>this.soil(r,o,s,n,e),cover:(r,o)=>this.cover(r,o,e,n)})}layCountry(t){const n=-Math.ceil(Cr/11),[i,s]=[Math.ceil((this.width+Cr)/11),Math.ceil((this.depth+Cr)/11)],r=(c,l)=>c*11>=0&&l*11>=0&&(c+1)*11<=this.width&&(l+1)*11<=this.depth,o=new Float32Array(1);for(let c=n;c<s;c+=qn)for(let l=n;l<i;l+=qn)this.patch(l,c,Math.min(qn,i-l),Math.min(qn,s-c),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,o,1,11),1,r,(h,u)=>this.cover(h,u,0,0))}patch(t,e,n,i,s,r,o,c,l,h){const u=[],d=[],f=[],g=[],v=[],m=new R;for(let M=0;M<=i;M++)for(let x=0;x<=n;x++){const T=(t+x)*s,A=(e+M)*s,L=T>.1&&A>.1&&T<this.width-.1&&A<this.depth-.1;u.push(T,this.bed(T,A)-(c?L?1.2:.05:0),A),this.lean(T,A,m,c?5:1.4),d.push(m.x,m.y,m.z),f.push(...o(T,A)),h&&g.push(...h(T,A))}for(let M=0;M<i;M++)for(let x=0;x<n;x++){if(l!=null&&l(t+x,e+M))continue;const T=M*(n+1)+x;v.push(T,T+n+1,T+1,T+1,T+n+1,T+n+2)}if(v.length===0)return;const p=new ae;p.setAttribute("position",new Xt(u,3)),p.setAttribute("normal",new Xt(d,3)),p.setAttribute("soil",new Xt(f,4)),h&&p.setAttribute("cover",new Xt(g,3)),p.setIndex(v);const _=new Qt(p,r);_.receiveShadow=!0,_.renderOrder=z_,this.group.add(_)}groundMaterial(t,e,n){const i=bh(this.state),s=new be;return s.onBeforeCompile=r=>{ra(r.uniforms),r.uniforms.fine=as,r.uniforms.plain=dc,r.uniforms.oneShade=na,i.use(r.uniforms),n&&this.mines.paint(r),r.uniforms.earthMap={value:t},r.uniforms.grassMap={value:e},r.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),r.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${sa}${i.head}
`+r.fragmentShader.replace("#include <color_fragment>",`${mc}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 sand=mix(vec3(.47,.345,.177),vec3(.62,.47,.265),smoothstep(.36,.60,vSoil.w+(big-1.)*.12));
           vec3 c=sand*mix(vec3(1.),grain,.62);
           vec3 g=texture2D(grassMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(grassMap,r*p/21.).rgb,.4);g/=vec3(.056,.0646,.0153);
           c=mix(c,vec3(.17,.17,.062)*g,smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.75);
           ${yh}
           c=mix(c,vec3(.33,.225,.118)*mix(vec3(1.),grain,.5),way*.85);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(.93,.72,vUp.y+(e2.g-1.)*.05);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.);
           vec3 rock=mix(vec3(.20,.095,.045),vec3(.60,.385,.195),layers*.5+.25*e2.g)*mix(vec3(1.),grain,.75);
           c=mix(c,rock,steep);
           ${n?Mh:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Ch}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ge.ground.toArray().map(o=>o.toFixed(3)).join(",")});${i.body}`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Lh("grassMap")}`)},s.customProgramCacheKey=()=>`ra-ground${n}${ge.ground.getHexString()}${i.key}`,s}landMaterial(t,e,n,i){const s=this.biome,r=n??e,o=n?"vec3(.690,.717,.730)":"vec3(.056,.0646,.0153)",c=bh(this.state),l=new be;return l.onBeforeCompile=h=>{ra(h.uniforms),h.uniforms.fine=as,h.uniforms.plain=dc,h.uniforms.oneShade=na,c.use(h.uniforms),i&&this.mines.paint(h),h.uniforms.earthMap={value:t},h.uniforms.mainMap={value:r},h.vertexShader=`attribute vec4 soil;attribute vec3 cover;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vCover=cover;vAt=position;vUp=normal;`),h.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,mainMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
${sa}${c.head}
`+h.fragmentShader.replace("#include <color_fragment>",`${mc}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 g=texture2D(mainMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(mainMap,r*p/21.).rgb,.4);g/=${o};g=mix(vec3(1.),g,${n?"1.":".85"});
           float dry=smoothstep(.34,.62,vSoil.w+(big-1.)*.12);
           vec3 c=mix(${zn(s.lush)},${zn(s.dry)},dry)*g;
           float bare=smoothstep(1.36-${s.wear.toFixed(2)},1.75-${s.wear.toFixed(2)},big*.55+e2.g*.45+vSoil.w*.35);c=mix(c,${zn(s.bare)}*${n?"g":"mix(vec3(1.),grain,.7)"},bare*.8);
           c=mix(c,${zn(s.patchColour)}*${s.patch==="grass"&&!n?"g":"mix(vec3(1.),grain,.7)"},smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.85);
           ${n?"":"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.82);"}
           c=mix(c,${zn(s.floor)}*mix(vec3(1.),grain,.8),smoothstep(.2,.8,vCover.x+(e1.g-1.)*.3)*.9);
           float mud=smoothstep(.25,.95,vCover.y+(e2.g-1.)*.3);c=mix(c,vec3(.152,.104,.056)*grain,mud*.85);
           ${yh}c=mix(c,${zn(s.road)}*mix(vec3(1.),grain,.6),way*.88);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(${s.steep[0]},${s.steep[1]},vUp.y+(e2.g-1.)*.09);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.)*exp(-vFogDepth*.012);
           c=mix(c,mix(${zn(s.rockDark)},${zn(s.rockLight)},layers*.4+.35*e2.g)*mix(vec3(1.),grain,.75),steep);
           c*=1.-.5*vCover.z*(1.-fine*(1.-smoothstep(75.,100.,vFogDepth)));
           ${i?Mh:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Ch}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ge.ground.toArray().map(u=>u.toFixed(3)).join(",")});${c.body}`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Lh("mainMap")}`)},l.customProgramCacheKey=()=>`ra-land-${i}${this.state.map.theme}${ge.ground.getHexString()}${c.key}`,l}paintSky(){const t=new Ve({side:$e,depthWrite:!1,fog:!1,uniforms:{h:{value:si},s:{value:hs},t:{value:0},middle:{value:ge.middle},top:{value:ge.top},cloud:{value:ge.cloud},clouds:ge.clouds,day:{value:ge.pictures},peaks:{value:this.biome.peaks}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud,day;uniform float t,clouds,peaks;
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
        }`}),e=new Qt(new Xs(1400,32,20),t);return e.renderOrder=B_,e.frustumCulled=!1,e.onBeforeRender=(n,i,s)=>{e.position.setFromMatrixPosition(s.matrixWorld),e.updateMatrixWorld()},this.scene.add(e),t}get meadow(){const{biome:t,step:e,state:n}=this,{map:i}=n,s=Math.round(this.width/e)+1,r=i.theme==="mountains",o=t.main==="snow",c=new R,l=new Set([...this.scenery.fields,...this.scenery.props.filter(f=>f.covers.length>1)].flatMap(f=>f.covers)),h=(f,g)=>{const[v,m]=[Math.floor(f/this.ts),Math.floor(g/this.ts)];if(this.mines.covers(v,m))return!0;const p=m*i.width+v;return this.scenery.built.has(p)||l.has(p)},u=(f,g)=>{const[v,m]=[Math.min(this.width,f*e),Math.min(this.depth,g*e)],[p,_,M,x]=this.soil(v,m,this.ways,s,e),[T,A,L]=this.cover(v,m,e,s);this.lean(v,m,c,1.4);const C=(1-Lt(p,.15,.55))*(1-Lt(_,.1,.4)),y=Lt(c.y,.86,.96),w=Lt(xn(v/5.3,m/5.3,41),.25,.7),D=r?.05*w+.75*Lt(M,.3,.8):o?.75*Lt(M,.3,.8):(t.patch==="earth"?1-.93*Lt(M,.2,.6):1)*(.35+.65*w);return{y:this.bed(v,m),grass:D*C*y*(1-.75*T)*(1-Lt(A,.55,.9))*(1-.35*Math.min(1,L)),stones:(r?.3+.7*w:.12+.3*Lt(p,.2,.6))*(1-.5*_)*(1-Lt(A,.8,1))+.6*(1-y),dry:r?.9:Lt(x,.34,.62)}},d=(f,g)=>zd(f).map(v=>v*g);return{step:e,width:this.width,depth:this.depth,corner:u,taken:h,version:()=>this.scenery.built.size,green:d(o?t.patchColour:r?[120,116,66]:t.lush,1.1),straw:d(r?[186,158,98]:o?[150,142,98]:t.dry,1.05),stone:d(t.rockLight,.75),tufts:r||o?10:30,stonesEach:r?1.1:.4,high:r?.24:i.theme==="forest"?.3:.22}}sow(){const{map:t}=this.state,e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=t.theme!=="mountains",r=new R,o=s?this.shade=new Float32Array(n*i):null,c=(h,u,d)=>{if(o){[h,u]=[h+d*.55,u+d*.45];for(let f=Math.max(0,Math.ceil((u-d)/e));f<=Math.min(i-1,(u+d)/e);f++)for(let g=Math.max(0,Math.ceil((h-d)/e));g<=Math.min(n-1,(h+d)/e);g++)o[f*n+g]+=1-Lt(Math.hypot(g*e-h,f*e-u),d*.35,d)}},l=(h,u,d,f,g,v,m,p,_="")=>{const M=Ys[h],[x,T]=M[g%M.length];this.flora.add({picture:x+_,x:u,y:this.bed(u,d)-.08,z:d,size:T*f*oo,tone:.84+v*.3,turn:v>.5?1:-1,far:m,prop:p})};for(const h of this.scenery.props){const u=h.stands;if(!u||!Ys[u.kind])continue;const[d,f]=[j(u.x),j(u.y)],g=hn(u.x|0,u.y|0,77)/4294967296;s&&h.small&&(this.lean(d,f,r,1.4),r.y<.9)||(l(u.kind,d,f,u.size,u.variant,g,s?h.small?130:420:1e4,h),h.small||c(d,f,3.6))}this.sowWoods(l,c),this.sowFields(l)}species(t,e){let n=e*t.reduce((i,[,s])=>i+s,0);return(t.find(([,i])=>(n-=i)<0)??t[0])[0]}sowWoods(t,e){const{map:n,theme:i}={map:this.state.map,theme:this.state.map.theme},{woods:s,beyond:r,beyondDensity:o}=this.biome,c=(u,d,f)=>hn(u,d,f)/4294967296;for(let u=0;u<n.height;u++)for(let d=0;d<n.width;d++){if(n.tiles[u*n.width+d]!=="forest")continue;const f=-this.wood[u*n.width+d],g=f<1?2:1;for(let v=0;v<g;v++){const[m,p]=[(d+(v+c(d,u,80+v))/g)*this.ts,(u+.1+c(d,u,84+v)*.8)*this.ts],_=this.species(s,c(d,u,88+v));t(_,m,p,(f>1.5?1.18:.94)+c(d,u,92+v)*.3,hn(d,u,96+v),c(d,u,100+v)*.85,420,null),f<1&&e(m,p,4.4)}if(f<1&&i!=="himalaya"){const v=(i==="forest"||i==="delta")&&c(d,u,104)<.4?"banana":"bush";t(v,(d+c(d,u,105))*this.ts,(u+c(d,u,106))*this.ts,.8+c(d,u,107)*.35,hn(d,u,108),c(d,u,109)*.7,150,null)}}if(!o)return;const[l,h]=[230,10];for(let u=Math.floor(-l/h);u<(this.depth+l)/h;u++)for(let d=Math.floor(-l/h);d<(this.width+l)/h;d++){const[f,g]=[(d+c(d,u,110))*h,(u+c(d,u,111))*h],v=Math.max(-f,f-this.width,-g,g-this.depth);if(v<3)continue;const m=i==="forest"?1:hn(d>>2,u>>2,112)%100<45?1.6:.35;c(d,u,113)>o*m*(1.15-v/l)||this.waters.shoreAt(f,g)<.8||t(this.species(r,c(d,u,114)),f,g,.95+c(d,u,115)*.4,hn(d,u,116),c(d,u,117)*.8,420,null)}}sowFields(t){if(this.state.map.theme==="mountains")return;const e=kd[this.state.map.theme],[n,i]=[Math.cos(e),Math.sin(e)],[s,r]=[j(Bd)*.93,j(Hd)*.88];for(const o of this.scenery.fields){const c=o.crop&&Kc[o.crop.name];if(!c)continue;const[l,h]=[j(o.crop.x),j(o.crop.y)],u=Ys[c.kind][0][1]*oo;let d=0;for(let f=-r/2;f<=r/2;f+=c.step)for(let g=-s/2;g<=s/2;g+=c.step){const v=hn(d++,o.x+o.y|0,120)/4294967296,[m,p]=[g+(v-.5)*c.step*.7,f+(v*7%1-.5)*c.step*.35];t(c.kind,l+m*n-p*i,h+m*i+p*n,c.high/u*(.85+v*.3),0,v*3%1,c.high>4?130:75,o,`:${o.crop.name}`)}}}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,i=n&&Od[n.kind];if(!n||!i)continue;const s=`p_${n.kind}${n.variant%i}`;t.add(s);const[r,o]=[j(n.x),j(n.y)],c=n.size*oo;this.homes.push({prop:e,model:s,scale:c,at:new Ct().makeScale(c,c,c).setPosition(r,this.height(r,o)+.02,o)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const i=new be({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(const s of this.scenery.fields){const[r,o]=[j(s.w),j(s.h)],c=new qe(r,o,14,9);c.rotateX(-Math.PI/2),c.translate(j(s.x),0,j(s.y));const l=c.attributes.position,h=c.attributes.uv;for(let d=0;d<l.count;d++)l.setY(d,this.height(l.getX(d),l.getZ(d))+.1),h.setXY(d,(s.frame.x+h.getX(d)*s.frame.w)/e,1-(s.frame.y+(1-h.getY(d))*s.frame.h)/n);c.computeVertexNormals();const u=new Qt(c,i);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=s,this.group.add(u)}}frame(t,e,n,i){ia.value=(ia.value+i)%3600,this.sky.uniforms.t.value+=2e-5,gc.value=(gc.value+i)%3600,this.water&&(this.water.material.uniforms.den.value=e),this.scenery.update(this.state,2,Fn.stations);let s=0;for(const o of this.clearable){const c=this.scenery.visibility(o);c<1&&(s+=1+Math.round(c*10))}const r=String(s);if(r!==this.planted){this.planted=r;for(const o of this.group.children){const c=o.userData.prop;c&&(o.visible=this.scenery.visibility(c)>.5)}}this.flora.frame(n,this.scenery,r,e,t.thrift);for(const o of this.homes){const c=this.scenery.visibility(o.prop)>.5&&this.store.get(o.model);c&&t.put(c,o.at,o.scale,{tint:H_},170,60)}this.mines.frame(n,i,t.thrift)}}function Ih(a,t=128){const e=document.createElement("canvas");return e.width=e.height=t,a(e.getContext("2d"),t),e}const G_=(a,t)=>new Be({map:a,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),Uh=420,vc=260,co=160,Pr=1.35,Fh=2.7;class W_{constructor(t,e){S(this,"board");S(this,"rings");S(this,"drops",[]);S(this,"marks",[]);S(this,"eye",new R);S(this,"a",new R);this.land=e,this.board=new Ki(t,q_(),4,2,Uh,!1,{tone:new Dt(1.05,1.14,1.2)}),this.rings=new X_(t)}throwUp(t,e,n,i,s,r,o,c=.35){this.drops.length>=Uh||this.drops.push({p:t.clone(),v:e,size:n,grow:s,t:0,life:i,picture:Math.floor(F(0,3.99))+(o?4:0),strength:r,turn:F(-3,3),drag:c,far:0})}mark(t,e,n,i,s,r,o,c=0,l=0){this.marks.length>=vc&&this.marks.shift(),this.marks.push({x:t,z:e,vx:c,vz:l,from:n,to:i,t:0,life:s,strength:r,foam:o,luck:F(0,9)})}hit(t,e){const n=this.a.set(t.x,Ce,t.z),i=n.distanceTo(this.eye)<220?1:.5,s=Math.sqrt(e);for(let r=0;r<34*i*s;r++){const o=r/(34*i*s),c=F(.2,2.1)*s*(1.15-o*.75),l=F(0,6.28);this.throwUp(n,new R(Math.cos(l)*c,(4+9.5*o**1.3)*s*F(.8,1.1),Math.sin(l)*c),F(2.3,3.3)*s*(1.15-o*.45),F(1.3,2.1)*s,.9,.95,r%4===0,.15)}for(let r=0;r<22*i;r++){const o=r/(22*i)*6.28+F(-.1,.1),c=F(3.4,5.6)*s;this.throwUp(n,new R(Math.cos(o)*c,F(4,7.5)*s,Math.sin(o)*c),F(.9,1.6)*s,F(1,1.5)*s,1,.85,!1)}for(let r=0;r<9*i;r++)this.throwUp(n.setY(Ce+F(.5,5)*s),new R(F(-1,1),F(1.5,3.5),F(-1,1)),F(3,4.5)*s,F(2.4,3.6),1.2,.34,!0,3);for(let r=0;r<3;r++)this.mark(t.x,t.z,1+r*.4,(13+r*5)*s,3+r*.9,.75-r*.16,!1);this.mark(t.x,t.z,2.5*s,7*s,5.5,.85,!0)}drop(t,e){const n=this.a.set(t.x,Ce,t.z);for(let i=0;i<3;i++)this.throwUp(n,new R(F(-.4,.4),F(3,5.4)*Math.sqrt(e),F(-.4,.4)),.75*Math.sqrt(e)+.1,.75,1,.85,!1);this.mark(t.x,t.z,.2,2.6*Math.sqrt(e)+.4,1.4,.7,!1)}step(t,e){if(Math.hypot(t-this.eye.x,e-this.eye.z)>co*.6)return;const n=this.a.set(t,Ce+.05,e);for(let i=0;i<3;i++)this.throwUp(n,new R(F(-1.1,1.1),F(1.2,2.4),F(-1.1,1.1)),F(.3,.5),.55,.9,.75,!1);this.mark(t,e,.25,1.9,1.5,.55,!1)}puddle(t,e,n){if(!(t.distanceTo(this.eye)>co))for(const i of[Pr,-Pr]){const s=this.a.set(t.x+Math.sin(n)*i,t.y-.3,t.z+Math.cos(n)*i);this.throwUp(s,new R(-Math.cos(n)*e*.2+F(-.6,.6),F(1.2,2.2),Math.sin(n)*e*.2+F(-.6,.6)),F(.6,.95),F(.4,.6),1.4,.42,Math.random()<.5)}}wade(t,e){t.wet=!1;const n=Math.abs(t.speed);if(e<=0||n<.5||Math.hypot(t.x-this.eye.x,t.z-this.eye.z)>co)return 0;const[i,s]=[Math.cos(t.heading),Math.sin(t.heading)],r=Math.sign(t.speed),o=(t.wake-=n*e)<0;o&&(t.wake=.75);let c=0;for(const l of[Fh*r,-Fh*r])for(const h of[Pr,-Pr]){const[u,d]=[t.x+i*l+s*h,t.z-s*l+i*h];if(this.land.wet(u,d)<.03)continue;c++;const f=l*r>0,[g,v]=[s*Math.sign(h),i*Math.sign(h)],m=e*(f?9+n*3.4:5+n*1.8);for(let p=Math.floor(m+Math.random());p>0;p--){const _=F(.5,2.2)*(.5+n*.13),M=f?t.speed*F(.25,.7):-t.speed*F(0,.35);this.throwUp(this.a.set(u+F(-.3,.3),Ce+.1,d+F(-.3,.3)),new R(g*_+i*M,F(1.4,2.6)+n*F(.12,.34),v*_-s*M),F(.5,1)*(.75+n*.045),F(.6,1),1.3,.62,Math.random()<.3)}o&&(f?this.mark(u,d,.8,2.9,F(2.2,3.2),.42+Math.min(.3,n*.03),!0,g*(.7+n*.09),v*(.7+n*.09)):this.mark(u,d,.8,1.9,F(1.8,2.6),.6,!0),f&&Math.random()<.3&&this.mark(u,d,.6,4.6,2.6,.4,!1))}return t.wet=c>0,!c||(t.noise-=e)>0?0:(t.noise=F(.22,.42),ct(n/10,.1,.8)*.12*c)}frame(t,e,n){this.eye.copy(e);const{drops:i,marks:s,board:r,rings:o}=this;for(let l=i.length-1;l>=0;l--){const h=i[l];h.t+=t,h.v.y-=(h.drag>1?1.6:9.8)*t,h.v.multiplyScalar(Math.exp(-t*h.drag)),h.p.addScaledVector(h.v,t),h.far=h.p.distanceToSquared(e),!(h.t<h.life&&(h.p.y>Ce-.3||h.v.y>0))&&(i[l]=i[i.length-1],i.pop())}i.sort((l,h)=>h.far-l.far),r.count=0,r.mesh.material.uniforms.den.value=n;for(const l of i){const h=l.t/l.life;r.put(l.p.x,l.p.y,l.p.z,l.size*(1+l.grow*h),l.picture,l.strength*Lt(h,0,.06)*(1-h)**.9,l.turn)}r.flush();let c=0;for(let l=s.length-1;l>=0;l--){const h=s[l];if((h.t+=t)>=h.life){s.splice(l,1);continue}const u=Math.exp(-t*.5);h.x+=h.vx*t,h.z+=h.vz*t,h.vx*=u,h.vz*=u;const d=h.t/h.life,f=h.from+(h.to-h.from)*(1-(1-d)**(h.foam?1.5:1.8));o.put(c++,h.x,h.z,f,h.strength*(1-d)**1.3*Lt(d,0,.05),h.foam,h.luck)}o.flush(c,n)}}class X_{constructor(t){S(this,"at");S(this,"look");S(this,"mesh");const e=new da,n=new qe(2,2).rotateX(-Math.PI/2);e.index=n.index,e.setAttribute("position",n.attributes.position),this.at=new sn(new Float32Array(vc*3),3),this.look=new sn(new Float32Array(vc*3),3),e.setAttribute("at",this.at),e.setAttribute("look",this.look),e.instanceCount=0,this.mesh=new Qt(e,new Ve({transparent:!0,depthWrite:!1,uniforms:{haze:{value:si},day:{value:ge.pictures},den:{value:.002}},vertexShader:`attribute vec3 at;attribute vec3 look;varying vec2 q;varying vec3 l;varying float f,s;
          void main(){q=position.xz;l=look;s=at.z;vec4 m=viewMatrix*vec4(at.x+q.x*s,${(Ce+.03).toFixed(3)},at.y+q.y*s,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 haze,day;uniform float den;varying vec2 q;varying vec3 l;varying float f,s;
          float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+1.),k.x),k.y);}
          void main(){float r=length(q);if(r>1.)discard;vec2 p=q*s+l.z*7.;float a,w=n(p*1.1);
            if(l.y>.5){float web=abs(n(p*2.3)-.5)*2.;float fine=n(p*6.);a=smoothstep(1.,.2,r+.45*(w-.5))*(.18+.5*smoothstep(.5,.1,web)*smoothstep(.3,.65,fine)+.5*smoothstep(.55,.85,w*.6+fine*.4));}
            else{float wide=min(.22,.34/s+.03);a=smoothstep(wide,0.,abs(r-.84+.05*(w-.5)))*(.45+.75*w)+.4*smoothstep(wide*.8,0.,abs(r-.56))*w;}
            a*=l.x;if(a<.01)discard;float z=1.-exp(-den*den*f*f);
            gl_FragColor=vec4(mix(vec3(.72,.77,.76)*day,haze,z),min(a,.95));
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.5,this.mesh.visible=!1,t.add(this.mesh)}put(t,e,n,i,s,r,o){this.at.setXYZ(t,e,n,i),this.look.setXYZ(t,s,r?1:0,o)}flush(t,e){this.mesh.geometry.instanceCount=t,this.mesh.visible=t>0,this.mesh.material.uniforms.den.value=e,this.at.needsUpdate=this.look.needsUpdate=!0}}function q_(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(s,r,o,c)=>{const l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,`rgba(255,255,255,${c})`),l.addColorStop(.55,`rgba(246,250,252,${c*.6})`),l.addColorStop(1,"rgba(240,246,250,0)"),e.fillStyle=l,e.fillRect(s-o,r-o,o*2,o*2)};for(let s=0;s<8;s++){const[r,o]=[s%4*128+64,s<4?64:192],c=s>=4;for(let l=0;l<(c?46:26);l++){const[h,u]=[F(0,6.28),Math.random()**.8*128*.25];n(r+Math.cos(h)*u,o+Math.sin(h)*u,F(10,21),c?.1:.2)}for(let l=0;l<(c?26:90);l++){const[h,u]=[F(0,6.28),F(.1,.46)*128],d=F(1.2,4.2)*(1-u/128*1.3);for(let f=0;f<3;f++)n(r+Math.cos(h)*(u-f*d*.9),o+Math.sin(h)*(u-f*d*.9),d,.75)}}const i=new rn(t);return i.colorSpace=Me,i}const lo={blast:[1.5,60],hit:[.9,60],muzzle:[.55,60],dust:[1.6,60],fire:[1.1,190]},Nh=16,$_=780,kh=560,Y_=110,Ts=260,As=90,ho=110,Oh=90,j_=140,zh=14,K_=[8,4],Z_=17,J_=1.33,$i=new R(-1.1,0,.45),Bh=8,Rs=22;class Q_{constructor(t,e){S(this,"boards");S(this,"live",[]);S(this,"bits",[]);S(this,"bitMesh");S(this,"spots");S(this,"spotCount",0);S(this,"beams");S(this,"heads");S(this,"shells");S(this,"streaks",[]);S(this,"fires",[]);S(this,"tended",new Map);S(this,"jets",[]);S(this,"flames");S(this,"halos");S(this,"hoses");S(this,"burning",0);S(this,"smokeLimit",5);S(this,"smokiness",0);S(this,"puffs",0);S(this,"ahead",new R);S(this,"lens",1);S(this,"drop",new R);S(this,"glow");S(this,"flash");S(this,"o",new ve);S(this,"c",new Dt);S(this,"a",new R);S(this,"b",new R);S(this,"later",[]);S(this,"water");S(this,"boxes",new De(1,1,1));S(this,"clods",new Ws(.62,0));S(this,"jolt",0);S(this,"eye",new R);this.scene=t,this.land=e,this.water=new W_(t,e);const n=o=>(o.count=0,o.frustumCulled=!1,t.add(o),o);this.bitMesh=n(new Le(this.boxes,new be,Ts)),this.bitMesh.castShadow=!0;const i=Ih((o,c)=>{for(let l=0;l<90;l++){const h=F(0,6.28),u=Math.random()**.7*c*.31,d=F(5,20)*(1-u/60),[f,g]=[c/2+Math.cos(h)*u,c/2+Math.sin(h)*u],v=o.createRadialGradient(f,g,0,f,g,d);v.addColorStop(0,"rgba(24,18,12,.42)"),v.addColorStop(1,"rgba(24,18,12,0)"),o.fillStyle=v,o.fillRect(0,0,c,c)}});this.spots=n(new Le(new Uc(.5,18).rotateX(-Math.PI/2),G_(new rn(i),.9),ho)),this.spots.renderOrder=1,this.spots.material.onBeforeCompile=o=>{ra(o.uniforms),o.vertexShader=`varying vec3 vAt;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(instanceMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`varying vec3 vAt;
${sa}
${o.fragmentShader.replace("#include <map_fragment>",`${mc}
#include <map_fragment>`)}`};const s=new Be({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1,blending:Ji,fog:!1});this.beams=n(new Le(new rs(1,.25,1,6,1,!0).rotateX(Math.PI/2),s,As)),this.heads=n(new Le(new Xs(1,8,6),new Be({color:"#ffffff",fog:!1}),As)),this.shells=n(new Le(new De(.1,.1,2.4),new Be({color:"#ffd98a",fog:!1}),As));const r=new Be({color:"#dcebf5",transparent:!0,opacity:.42,depthWrite:!1});this.hoses=n(new Le(new rs(1,1,1,6,1,!0).rotateX(Math.PI/2),r,Bh*Rs)),this.hoses.renderOrder=4,this.glow=[0,1].map(()=>new Hl("#ff8a30",0,26,1.6)),this.flash=new Hl("#ffc27a",0,70,1.5),t.add(...this.glow,this.flash)}async build(t){const e=async(r,o,c,l)=>{const h=await t.texture(`tex/${r}.webp`);return[r,new Ki(this.scene,h,o,c,l,!1,{hot:r!=="dust"&&!r.startsWith("puff"),round:r.startsWith("puff")})]},n=Object.keys(lo).map(r=>e(r,8,2,lo[r][1]));this.boards=Object.fromEntries(await Promise.all([...n,e("puffk",8,1,420),e("puffw",8,1,260)])),this.flames=new Ki(this.scene,await t.texture("tex/flame.webp"),...K_,j_,!1,{narrow:J_,hot:!0}),this.flames.mesh.renderOrder=3;const i=Ih((r,o)=>{const c=r.createRadialGradient(o/2,o/2,0,o/2,o/2,o/2);for(const[l,h]of[[0,.42],[.25,.2],[.6,.05],[1,0]])c.addColorStop(l,`rgba(255,92,24,${h})`);r.fillStyle=c,r.fillRect(0,0,o,o)});this.halos=new Ki(this.scene,new rn(i),1,1,zh,!1,{light:!0}),this.halos.mesh.renderOrder=3;const s=this.boards.puffw.mesh.material.uniforms.map.value;this.boards.puffe=new Ki(this.scene,s,8,1,160,!1,{tone:new Dt(.86,.6,.37),round:!0})}veil(t){if(this.bitMesh.geometry=t?this.clods:this.boxes,!!this.halos)for(const e of[...Object.values(this.boards),this.flames])e.veil(t)}film(t,e,n,i=1,s=0){this.live.length>=$_||this.live.push({kind:t,p:e.clone(),size:n,t:0,life:lo[t][0]*i,turn:s,film:!0,picture:0,grow:0,rise:0,strength:1,drift:null,far:0})}puff(t,e,n,i,s,r,o,c){if(this.puffs>=kh||this.smokiness>1&&Math.random()*this.smokiness>1||this.puffs>kh*.6&&Math.random()<.6&&e.distanceToSquared(this.eye)>Y_**2)return;this.puffs++;const l=c??new R($i.x*.6+F(-.3,.3),0,$i.z*.6+F(-.3,.3));this.live.push({kind:t,p:e.clone(),size:n,t:0,life:i,turn:F(-3,3),film:!1,picture:Math.floor(F(0,7.99)),grow:s,rise:r,strength:o,drift:l,far:0})}kindle(t,e,n,i,s){const r={p:t.clone(),size:.1,goal:e,plume:n,smoke:F(0,.4),life:i,far:t.distanceTo(this.eye),seed:F(0,99),tended:s};return this.fires.push(r),r}burn(t,e,n,i=e*3.5){this.fires.length<Oh&&this.kindle(t,e,i,n,!1)}tend(t,e,n,i){let s=this.tended.get(t);if(!s){if(this.fires.length>=Oh+30)return;s=this.kindle(e,n,i,1,!0),this.tended.set(t,s)}s.p.copy(e),s.goal=n,s.plume=i,s.life=.3}light(t,e){e<this.flash.intensity||(this.flash.position.copy(t).y+=2,this.flash.intensity=e)}shake(t,e){this.jolt=Math.min(1,this.jolt+e*6/(12+t.distanceTo(this.eye)))}scatter(t,e,n,i){for(let s=0;s<e;s++){this.bits.length>=Ts&&this.bits.shift();const r=F(0,6.28),o=F(.2,1);this.bits.push({p:t.clone(),v:new R(Math.cos(r)*o*n,F(.7,1.9)*n,Math.sin(r)*o*n),turn:F(0,6),spin:F(-9,9),size:i?new R(F(.08,.42),F(.03,.07),F(.07,.28)):new R(1,1,1).multiplyScalar(F(.08,.34)),t:F(4,9),kind:i?Math.random()<.4?"hot":"metal":"earth",smoke:0,rests:!1})}}spark(t){this.bits.length>=Ts||this.bits.push({p:t.clone(),v:new R(F(-1,1),F(2.5,5.5),F(-1,1)),turn:0,spin:3,size:new R(.035,.035,.035),t:F(.5,1.1),kind:"spark",smoke:1,rests:!1})}ember(t){if(this.bits.length>=Ts)return;const e=F(.018,.04);this.bits.push({p:t.clone(),v:new R($i.x*F(.3,1)+F(-.5,.5),F(1.6,3.6),$i.z+F(-.5,.5)),turn:F(0,6),spin:F(-6,6),size:new R(e,e,e*.4),t:F(1.2,3),kind:"ember",smoke:1,rests:!1})}toss(t,e,n,i){if(this.bits.length>=Ts)return;const s=new R((e.x-t.x)/n,(e.y-t.y)/n+4.9*n,(e.z-t.z)/n),r=F(.1,.27);this.bits.push({p:t.clone(),v:s,turn:F(0,6),spin:F(-8,8),size:new R(r,r*.8,r*.9),t:n+F(0,.5),kind:i?"ore":"soil",smoke:0,rests:!1})}scorch(t,e,n){if(this.land.wet(t,e)>0)return;const{o:i}=this;this.lay(i,t,e,.1),i.rotateY(F(0,6)),i.scale.set(n,1,n),i.updateMatrix(),this.spots.setMatrixAt(this.spotCount++%ho,i.matrix),this.spots.count=Math.min(this.spotCount,ho),this.spots.instanceMatrix.needsUpdate=!0}lay(t,e,n,i){t.position.set(e,this.land.height(e,n)+i,n),t.quaternion.setFromUnitVectors(this.a.set(0,1,0),this.land.slope(e,n,this.b))}burst(t,e){if(this.land.wet(t.x,t.z)>.05)return this.light(t,e?420:200),this.water.hit(t,e?1.5:1);this.a.copy(t).y+=e?3.6:2.4,this.film("blast",this.a,e?15:10),this.a.copy(t).y+=.4,this.scatter(this.a,e?20:11,e?8:6.5,!1),this.scorch(t.x,t.z,e?9:F(4,6)),this.light(t,e?900:380),Math.random()<(e?.35:.2)&&this.burn(t,F(.6,e?1.3:1),F(6,14))}strike(t,e){this.film("hit",t,e),this.scatter(t,Math.round(e*1.3),6,!0),this.light(t,300)}destroy(t,e){const n=t.clone(),i=(c,l=0)=>new R(n.x+F(-l,l),n.y+c,n.z+F(-l,l)),s=n.distanceTo(this.eye)<160;this.film("hit",i(1.6),13),this.film("blast",i(4.4),23),this.scatter(i(1.6),s?52:20,11,!0),this.scatter(i(.4),s?16:8,8,!1);for(let c=0;c<(s?16:0);c++)this.spark(i(2,.8));this.scorch(n.x,n.z,14),this.land.wet(n.x,n.z)>.05&&this.water.hit(n,1.2);for(let c=0;c<(s?2:1);c++){const l=F(0,6.28),[h,u]=[n.x+Math.cos(l)*F(3,5.5),n.z+Math.sin(l)*F(3,5.5)];this.land.wet(h,u)<=.05&&this.burn(new R(h,this.land.height(h,u),u),F(.6,1.1),F(8,18))}this.light(n,1500),this.shake(n,3),e(n,2.4);for(let c=0;c<(s?12:6);c++){const l=c/(s?12:6)*6.28+F(-.2,.2);this.puff("puffw",i(.8),3.4,F(1.6,2.6),2.6,.5,.5,new R(Math.cos(l)*8,0,Math.sin(l)*8))}const r=(c,l)=>this.later.push({in:c,run:l});let o=F(.45,.7);for(let c=0;c<(s?3:1);c++,o+=F(.4,.9))r(o,()=>{this.film("blast",i(3.2,1.3),F(9,14)),this.scatter(i(1.8),14,9,!0);for(let l=0;l<7;l++)this.spark(i(2,.6));this.light(n,520),this.shake(n,1.5),e(n,1.1)});for(let c=0;s&&c<26;c++)r(.25+c*.1,()=>{const l=1-c/34;this.film("fire",i(2.2+l*1.2,.2),4.6*l,.55),this.film("fire",i(3.6+l*2.6,.3),3.6*l,.5),c%3===0&&this.spark(i(3))});for(let c=0;c<(s?14:6);c++)r(.5+c*.35,()=>this.puff("puffk",i(3.2,.7),F(3,5.5),F(5,8),2.4,F(2.9,3.9),.65))}frame(t,e,n,i,s){this.eye.setFromMatrixPosition(n.matrixWorld),this.jolt*=Math.exp(-t*3.2),this.flash.intensity*=Math.exp(-t*11),this.goOn(t*e),this.cam(n),this.burning+=t*e,this.moveFires(t*e,i,s),this.drawJets(t*e),this.moveBits(t*e),this.drawStreaks(t*e,n),this.drawSmoke(t*e,s),this.water.frame(t*e,this.eye,s)}goOn(t){if(!this.later.length)return;const e=this.later.filter(n=>(n.in-=t)<=0);if(e.length){this.later=this.later.filter(n=>n.in>0);for(const n of e)n.run()}}cam(t){t.getWorldDirection(this.ahead),this.lens=1/((2*Math.tan(t.fov*Math.PI/360))**2*t.aspect)}drawSmoke(t,e){const{live:n,boards:i}=this;let s=0,r=0;for(const o of Object.values(i))o.count=0,o.mesh.material.uniforms.den.value=e;for(let o=n.length-1;o>=0;o--){const c=n[o];if(c.t+=t,c.t<c.life){c.far=c.p.distanceToSquared(this.eye);continue}n[o]=n[n.length-1],n.pop()}n.sort((o,c)=>c.far-o.far);for(const o of n){const c=o.t/o.life;if(o.film){i[o.kind].put(o.p.x,o.p.y,o.p.z,o.size,Math.min(Nh-1,Math.floor(c**.75*Nh)),1-Lt(c,.75,1),o.turn);continue}o.drift&&o.p.addScaledVector(o.drift,t),o.p.y+=o.rise*t,r++;const l=o.size*(1+o.grow*c);if(this.a.subVectors(o.p,this.eye).dot(this.ahead)<-l)continue;const h=l*l*this.lens/Math.max(1,o.far);s+=Math.min(1,h),i[o.kind].put(o.p.x,o.p.y,o.p.z,l,o.picture,o.strength*Lt(c,0,.05)*(1-c)**1.2,o.turn+c*.6)}this.puffs=r,this.smokiness=s/this.smokeLimit;for(const o of Object.values(i))o.flush()}moveFires(t,e,n){const{fires:i,flames:s,halos:r,a:o}=this,c=1-Math.exp(-t*1.6);for(let l=i.length-1;l>=0;l--){const h=i[l];h.life-=t,h.far=h.p.distanceTo(this.eye);const u=h.life>0;if(h.size+=((u?h.goal*(h.tended?1:ct(h.life/5,.3,1)):0)-h.size)*c,!(u||h.size>.1)&&(i.splice(l,1),h.tended))for(const[d,f]of this.tended)f===h&&this.tended.delete(d)}i.sort((l,h)=>l.far-h.far),s.count=r.count=0;for(const l of[s,r])l.mesh.material.uniforms.den.value=n;for(let l=i.length-1;l>=0;l--){const h=i[l],u=h.size,d=h.seed%2<1?1:-1;if(h.plume>1.5&&h.life>0&&(h.smoke-=t)<0){const f=.5+.5*Math.sin(this.burning*(.5+h.seed%1*.5)+h.seed*5)*Math.sin(this.burning*.31+h.seed),g=h.plume*.19*F(.7,1.3);h.smoke=(l<14?.24:.46)*F(.65,1.35)*(1.2-.45*f),o.set(h.p.x+F(-.25,.25)*g,h.p.y+u*.8+g*.3,h.p.z+F(-.25,.25)*g);const v=.35+.8*f;this.puff("puffk",o,g,F(4.5,7.5)*(h.plume>12?1.3:1),F(2.4,3.8),(h.plume>12?3:2.1)*F(.88,1.14),F(.42,.62),new R($i.x*v+F(-.16,.16),0,$i.z*v+F(-.16,.16)))}if(!(u<.12)){for(let f=l<12?1:0;f>=0;f--){const g=h.seed+f*2.3,v=u*(1.15-.4*f)*(1+.1*Math.sin(this.burning*5+g*3)),m=(this.burning*Z_*(1+.13*f)+g*17)%32;s.put(h.p.x+Math.cos(g)*u*.4*f,h.p.y-v*.1,h.p.z+Math.sin(g)*u*.4*f,v,m,1,f?-d:d)}l<zh&&r.put(h.p.x,h.p.y+u*.35,h.p.z,u*3,0,.7+.2*Math.sin(this.burning*13+h.seed),0),l<8&&Math.random()<t*(2+u*2)&&this.ember(o.set(h.p.x+F(-.4,.4)*u,h.p.y+u*F(.3,1),h.p.z+F(-.4,.4)*u))}}s.flush(),r.flush();for(const[l,h]of this.glow.entries()){const u=i[l];h.intensity=u?u.size*22*(.75+.25*Math.sin(e*17+l*2)*Math.sin(e*11.3)):0,u&&h.position.set(u.p.x,u.p.y+u.size*.6+.4,u.p.z)}}torn(t){return this.drop.set(F(-t,t),F(-t,t),F(-t,t))}drawJets(t){const{o:e,a:n,b:i,hoses:s}=this;let r=0;for(const o of this.jets.slice(0,Bh)){const c=Math.min(3.5,o.from.distanceTo(o.to)*.16),l=(h,u)=>(u.lerpVectors(o.from,o.to,h),u.y+=Math.sin(h*Math.PI)*c,u);for(let h=0;h<Rs;h++){l(h/Rs,n),l((h+1.5)/Rs,i);const u=(h/Rs)**1.5;n.add(this.torn(u*.35)),i.add(this.torn(u*.35));const d=(.05+.2*u)*(1+(.2+.5*u)*Math.sin(this.burning*26-h*1.9));e.position.addVectors(n,i).multiplyScalar(.5),e.lookAt(i),e.scale.set(d,d,n.distanceTo(i)),e.updateMatrix(),s.setMatrixAt(r++,e.matrix)}Math.random()<t*12&&this.puff("puffw",l(F(.55,.95),n),.7,.7,1.6,-2.4,.5),Math.random()<t*7&&this.puff("puffw",n.copy(o.to).add(i.set(F(-.8,.8),F(-.3,.5),F(-.8,.8))),1.5,2.4,2,1.4,.55)}this.show(s,r)}moveBits(t){const{bits:e,bitMesh:n,o:i,c:s}=this;let r=0;for(let o=e.length-1;o>=0;o--){const c=e[o];if((c.t-=t)<=0){e.splice(o,1);continue}if(!c.rests){c.v.y-=(c.kind==="ember"?.7:9.8)*t,c.p.addScaledVector(c.v,t),c.turn+=c.spin*t;const l=this.land.height(c.p.x,c.p.z)+.06;if(c.v.y<0&&c.p.y<Ce&&c.kind!=="spark"&&c.kind!=="ember"&&this.land.wet(c.p.x,c.p.z)>0){this.water.drop(c.p,.25),e.splice(o,1);continue}c.p.y<l&&c.v.y<0&&(c.p.y=l,c.v.set(c.v.x*.5,c.v.y*-.3,c.v.z*.5),c.spin*=.5,c.rests=Math.abs(c.v.y)<.8),c.kind==="hot"&&(c.smoke-=t)<0&&(c.smoke=.06,this.puff("puffk",c.p,.4,1,2.4,.5,.3))}i.position.copy(c.p),i.rotation.set(c.turn,c.turn*.7,c.turn*.4),i.scale.copy(c.size).multiplyScalar(Math.min(1,c.t)),i.updateMatrix(),n.setMatrixAt(r,i.matrix),c.kind==="spark"?s.setRGB(6,2.6,.6):c.kind==="ember"?s.setRGB(3.4*Math.min(1,c.t),.95*Math.min(1,c.t),.16):c.kind==="earth"?s.setRGB(.36,.25,.14):c.kind==="ore"?s.setRGB(.8,.45,.06):c.kind==="soil"?s.setRGB(.2,.115,.06):s.setRGB(.12,.11,.09),n.setColorAt(r++,s)}this.show(n,r)}show(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}pointOn(t,e,n){return n.lerpVectors(t.from,t.to,e),n.y+=Math.sin(e*Math.PI)*t.arc,n}drawStreaks(t,e){const{o:n,a:i,b:s,c:r}=this,o=u=>ct(u*.0021*e.fov/60,.012,.3);let c=0,l=0,h=0;for(let u=this.streaks.length-1;u>=0;u--){const d=this.streaks[u];if(d.way>=1&&(d.after+=t)>(d.kind==="bullet"?.16:0)){this.streaks.splice(u,1);continue}const f=Math.max(1,d.from.distanceTo(d.to)),g=Math.min(1,d.way);if(this.pointOn(d,g,s),d.kind==="shell"){if(h>=As)continue;this.pointOn(d,Math.min(1.02,g+.02),i),n.position.copy(s),n.lookAt(i),n.scale.setScalar(1),n.updateMatrix(),this.shells.setMatrixAt(h++,n.matrix);continue}if(c>=As)continue;const v=1-d.after/.16;this.pointOn(d,Math.max(0,g-Math.min(.6,20/f)*(.5+.5*v)),i);const m=o(s.distanceTo(this.eye))*(.45+.55*v);n.position.addVectors(i,s).multiplyScalar(.5),n.lookAt(s),n.scale.set(m,m,Math.max(.05,i.distanceTo(s))),n.updateMatrix(),this.beams.setMatrixAt(c,n.matrix),this.beams.setColorAt(c++,r.set(d.own?"#ff7a1f":"#7dff5a").multiplyScalar(1.5*v)),!(g>=1)&&(n.position.copy(s),n.scale.setScalar(m*1.7),n.updateMatrix(),this.heads.setMatrixAt(l,n.matrix),this.heads.setColorAt(l++,r.set(d.own?"#fff0b0":"#d8ffc8")))}this.show(this.beams,c),this.show(this.heads,l),this.show(this.shells,h)}}const tM=new kc(-1,1,1,-1,0,1);class eM extends ae{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}}const nM=new eM;class iM{constructor(t){this._mesh=new Qt(nM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const sM=45e5,Lr=5,uo=1.3,rM="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Cs=(a,t)=>new Ve({vertexShader:rM,fragmentShader:a,depthTest:!1,depthWrite:!1,blending:Nn,uniforms:Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:n}]))}),aM=`varying vec2 u;uniform sampler2D depth;uniform mat4 back;uniform vec2 dot1;uniform float lens,wide;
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
    gl_FragColor=vec4(mix(open,1.,smoothstep(60.,120.,z)),z,0.,1.);}`,oM=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(vec2 o){vec3 c=min(texture2D(map,u+o*dot1).rgb,vec3(12.));return max(c-1.,0.);}
  void main(){gl_FragColor=vec4((g(vec2(-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.)))*.25,1.);}`,cM=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){gl_FragColor=vec4(g(0.,0.)*.25+(g(-1.5,-1.5)+g(1.5,-1.5)+g(-1.5,1.5)+g(1.5,1.5))*.1875,1.);}`,lM=`varying vec2 u;uniform sampler2D map,own;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){vec3 c=g(0.,0.)*4.+(g(-1.,0.)+g(1.,0.)+g(0.,-1.)+g(0.,1.))*2.+g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.);
    gl_FragColor=vec4(texture2D(own,u).rgb+c/16.*.85,1.);}`,hM=`varying vec2 u;uniform sampler2D map,depth,corners,glow;uniform mat4 back,turned;uniform vec2 dot1;uniform vec3 sun,haze;uniform float clouds,dense;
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
    gl_FragColor=vec4(s+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;class Hh{constructor(t,e,n){S(this,"picture");S(this,"corners");S(this,"glows");S(this,"quad",new iM);S(this,"paints",{corners:Cs(aM,{depth:null,back:new Ct,dot1:new Rt,lens:1,wide:1}),bright:Cs(oM,{map:null,dot1:new Rt}),smaller:Cs(cM,{map:null,dot1:new Rt}),larger:Cs(lM,{map:null,own:null,dot1:new Rt}),together:Cs(hM,{map:null,depth:null,corners:null,glow:null,back:new Ct,turned:new Ct,dot1:new Rt,sun:new R,haze:si,clouds:0,dense:.002})});S(this,"wideOnes",null);this.renderer=t;const i={type:os,format:dn,minFilter:Ke,magFilter:Ke,depthBuffer:!1},s=new Ic(e,n,ni);this.picture=new En(e,n,{...i,depthBuffer:!0,depthTexture:s,samples:e*n>sM?2:4});const r=(o,c)=>Math.max(1,Math.round(o/2**c));this.corners=new En(r(e,1),r(n,1),{...i,minFilter:Ye,magFilter:Ye}),this.glows=Array.from({length:Lr},(o,c)=>new En(r(e,c+1),r(n,c+1),i)),this.paints.corners.defines={TAPS:14}}static works(t){var n;if(t.capabilities.isWebGL2===!1||!t.extensions.get("EXT_color_buffer_float")&&!t.extensions.get("EXT_color_buffer_half_float"))return!1;const e=t.getContext();return((n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES))==null?void 0:n[0])>=2}fits(t,e){return this.picture.width===t&&this.picture.height===e}render(t,e,n){const{renderer:i,picture:s,corners:r,glows:o,paints:c}=this,{info:l}=i;l.autoReset=!1,l.reset(),i.setRenderTarget(s),i.render(t,e);const h=(f,g)=>g.uniforms.dot1.value.set(1/f.width,1/f.height),u=c.corners.uniforms;u.depth.value=s.depthTexture,u.back.value.copy(e.projectionMatrixInverse),u.lens.value=e.projectionMatrix.elements[5]/2,u.wide.value=s.width/s.height,h(s,c.corners),this.lay(c.corners,r),c.bright.uniforms.map.value=s.texture,h(s,c.bright),this.lay(c.bright,o[0]);for(let f=1;f<Lr;f++)c.smaller.uniforms.map.value=o[f-1].texture,h(o[f-1],c.smaller),this.lay(c.smaller,o[f]);const d=c.together.uniforms;d.glow.value=this.widen(),d.map.value=s.texture,d.depth.value=s.depthTexture,d.corners.value=r.texture,d.back.value.copy(e.projectionMatrixInverse),d.turned.value.copy(e.matrixWorld),d.sun.value.copy(hs),d.clouds.value=ge.clouds.value,d.dense.value=n,h(r,c.together),this.lay(c.together,null),l.autoReset=!0}widen(){const{glows:t,paints:e,wide:n}=this;let i=t[Lr-1];for(let s=Lr-2;s>=0;s--){const r=n[s];e.larger.uniforms.map.value=i.texture,e.larger.uniforms.own.value=t[s].texture,e.larger.uniforms.dot1.value.set(1/i.width,1/i.height),this.lay(e.larger,r),i=r}return i.texture}get wide(){return this.wideOnes??(this.wideOnes=this.glows.slice(0,-1).map(t=>t.clone()))}lay(t,e){this.renderer.setRenderTarget(e),this.quad.material=t,this.quad.render(this.renderer)}dispose(){var t;(t=this.picture.depthTexture)==null||t.dispose();for(const e of[this.picture,this.corners,...this.glows,...this.wideOnes??[]])e.dispose();for(const e of Object.values(this.paints))e.dispose();this.quad.dispose()}}const fi=4,uM=7;class dM{constructor(t,e){S(this,"patches",new Map);S(this,"tuft",fM());S(this,"pebble",pM());S(this,"blades");S(this,"rocks");S(this,"fade",{value:40});S(this,"version",-1);this.scene=t,this.land=e,this.blades=this.grassPaint(),this.rocks=this.stonePaint()}frame(t,e,n=2){const{patches:i,land:s}=this;if(e===0){i.size&&this.clear();return}const r=s.version();r!==this.version&&(this.version=r,this.clear()),this.fade.value=e;const o=fi*s.step,{x:c,z:l}=t.position,h=[],u=Math.ceil(e/o),[d,f]=[Math.floor(c/o),Math.floor(l/o)],g=new Set;for(let v=f-u;v<=f+u;v++)for(let m=d-u;m<=d+u;m++){if(m<0||v<0||m*o>=s.width||v*o>=s.depth)continue;const p=Math.hypot(Math.max(m*o-c,0,c-(m+1)*o),Math.max(v*o-l,0,l-(v+1)*o));if(p>e)continue;const _=`${m},${v}`;g.add(_);const M=i.get(_);if(!M)h.push({key:_,i:m,j:v,far:p});else if(M.grass){const x=M.grass.userData.all;M.grass.geometry.instanceCount=Math.ceil(x*ct((16/Math.max(1,p))**1.4,.12,1))}}for(const[v,m]of i)g.has(v)||this.drop(v,m);h.sort((v,m)=>v.far-m.far);for(const{key:v,i:m,j:p}of h.slice(0,n))i.set(v,this.grow(m,p))}grow(t,e){const{land:n}=this,{step:i}=n,s=fi+1,r=Array.from({length:s*s},(m,p)=>n.corner(t*fi+p%s,e*fi+Math.floor(p/s))),o=fi*i,[c,l]=[t*o,e*o],h=[],u=[],d=(m,p)=>hn(t*131+m,e*173+p,500+p)/4294967296,f=(m,p,_,M,x)=>{const[T,A]=[d(m,p)*fi,d(m,p+1)*fi],[L,C]=[Math.floor(T),Math.floor(A)],[y,w]=[T-L,A-C],D=(gt,Wt)=>r[(C+Wt)*s+L+gt],[k,B,W,q]=[D(0,0),D(1,0),D(0,1),D(1,1)],G=gt=>Se(Se(k[gt],B[gt],y),Se(W[gt],q[gt],y),w),tt=G(_);if(tt<.04||d(m,p+2)>tt)return;const[X,ot]=[c+T*i,l+A*i];if(n.taken(X,ot))return;const ft=y+w<1?k.y+(B.y-k.y)*y+(W.y-k.y)*w:q.y+(W.y-q.y)*(1-y)+(B.y-q.y)*(1-w);M.push(X,ft,ot,x(d(m,p+3)),d(m,p+4)*6.283,ct(G("dry")+(d(m,p+5)-.5)*.5,0,1),.75+d(m,p+6)*.5,0)},g=o*o;for(let m=0;m<g*n.tufts;m++)f(m,0,"grass",h,p=>n.high*(.55+.75*p));for(let m=0;m<g*n.stonesEach;m++)f(m,10,"stones",u,p=>.03+.15*p**5);const v=new R(c+o/2,r[(s*s-1)/2].y,l+o/2);return{grass:this.mesh(this.tuft,this.blades,h,v,o),stones:this.mesh(this.pebble,this.rocks,u,v,o),middle:v}}mesh(t,e,n,i,s){if(n.length===0)return null;const r=n.length/8,o=new Float32Array(r*4),c=new Float32Array(r*4);for(let u=0;u<r;u++)o.set(n.slice(u*8,u*8+4),u*4),c.set(n.slice(u*8+4,u*8+8),u*4);const l=new da;for(const[u,d]of Object.entries(t.attributes))l.setAttribute(u,d);l.setIndex(t.index),l.setAttribute("at",new sn(o,4)),l.setAttribute("look",new sn(c,4)),l.instanceCount=r,l.boundingSphere=new On(i,s*.72+4);const h=new Qt(l,e);return h.receiveShadow=!0,h.userData.all=r,this.scene.add(h),h}place(t,e,n,i,s){return t.onBeforeCompile=r=>{ra(r.uniforms),r.uniforms.breeze=ia,r.uniforms.fade=this.fade,r.vertexShader=`attribute vec4 at,look;uniform float breeze,fade;varying vec3 vTone;${sa}${e}
${r.vertexShader.replace("#include <beginnormal_vertex>",`float ca=cos(look.x),sa=sin(look.x);mat2 turned=mat2(ca,sa,-sa,ca);
          float far=distance(cameraPosition,at.xyz),big=at.w*(1.-smoothstep(.72,1.,far/fade));if(trenchAt(at.xz)<.25)big=0.;
          #include <beginnormal_vertex>`).replace("#include <begin_vertex>",`vec3 transformed=position;${n}`)}`,r.fragmentShader=`varying vec3 vTone;
${r.fragmentShader.replace("#include <color_fragment>",`diffuseColor.rgb=vTone;${i}`)}`},t.customProgramCacheKey=()=>`ra-${s}-${this.land.green}${this.land.stone}`,t}grassPaint(){const t=i=>`vec3(${i.map(s=>s.toFixed(4)).join(",")})`,e=new be({side:ze});this.place(e,"varying float vHigh;",`objectNormal=vec3(0.,1.,0.);transformedNormal=normalMatrix*objectNormal;
       #ifndef FLAT_SHADED
       vNormal=normalize(transformedNormal);
       #endif
       vHigh=position.y;transformed.xz=turned*transformed.xz*(1.+far*.045);transformed*=big;
       float gust=sin(breeze*1.7+at.x*.35+at.z*.22)+.5*sin(breeze*4.3+at.x*1.9);
       transformed.xz+=vec2(-.10,.04)*(gust+.8)*position.y*position.y*big;transformed+=at.xyz;
       vTone=mix(${t(this.land.green)},${t(this.land.straw)},look.y)*look.z;`,"diffuseColor.rgb*=mix(.6,1.3,vHigh);","grass");const n=e.onBeforeCompile;return e.onBeforeCompile=(i,s)=>{n.call(e,i,s),i.fragmentShader=`varying float vHigh;
${i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)}`},e}stonePaint(){const t=`vec3(${this.land.stone.map(e=>e.toFixed(4)).join(",")})`;return this.place(new be({flatShading:!0}),"",`transformed*=vec3(1.,.62+.3*look.y,.8+.35*look.y);transformed.xz=turned*transformed.xz;transformed=transformed*big+at.xyz;vTone=${t}*look.z;`,"","stones")}drop(t,e){for(const n of[e.grass,e.stones])if(n){this.scene.remove(n);for(const i of["position","normal","uv"])n.geometry.deleteAttribute(i);n.geometry.setIndex(null),n.geometry.dispose()}this.patches.delete(t)}clear(){for(const[t,e]of this.patches)this.drop(t,e)}}function fM(){const a=[],t=[];for(let n=0;n<uM;n++){const i=n*2.4+.3,[s,r]=[Math.cos(i),Math.sin(i)],o=.18+.12*(n%3),c=.7+.3*(n*.618%1),l=.1+.16*(n%3),h=a.length/3;for(const[d,f]of[[0,.036],[.5,.028]]){const g=l+o*d*d*2;for(const v of[-1,1])a.push(s*g-r*f*v,d*c,r*g+s*f*v)}const u=l+o*2;a.push(s*u,c*.95,r*u),t.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}const e=new ae;return e.setAttribute("position",new Xt(a,3)),e.setAttribute("normal",new Xt(a.map((n,i)=>i%3===1?1:0),3)),e.setIndex(t),e}function pM(){const a=new Ws(1,1),t=a.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e),t.getY(e),t.getZ(e)],r=.78+.34*(hn(Math.round(n*50),Math.round(i*50),Math.round(s*50)+900)/4294967296);t.setXYZ(e,n*r,i*r+.2,s*r)}return a.deleteAttribute("uv"),a}const Vh={sand:[176,150,108],grass:[128,128,78],rock:[104,76,54],ore:[214,158,46],water:[40,78,96],bridge:[120,110,96],snow:[206,217,228],forest:[58,82,40]},mM=.12,gM=8;class ld{constructor(t){S(this,"ctx");S(this,"ground",document.createElement("canvas"));S(this,"wait",0);S(this,"marks",1);S(this,"zoom",1);S(this,"middle",{x:0,y:0});this.canvas=t,this.ctx=t.getContext("2d")}frameOf(t){const{width:e,height:n,tileSize:i}=t.state.map,{canvas:s,middle:r}=this,o=Math.min(s.width/e,s.height/n)*this.zoom,c=(l,h,u)=>h*o<=l?(l-h*o)/2:ct(l/2-u/i*o,l-h*o,0);return{k:o,left:c(s.width,e,r.x),top:c(s.height,n,r.y)}}soon(){this.wait=0}lookAt(t,e){[this.middle.x,this.middle.y,this.zoom]=[t.x,t.y,e],this.soon()}under(t,e,n){const{k:i,left:s,top:r}=this.frameOf(t),{tileSize:o}=t.state.map,c=this.canvas.width/this.canvas.clientWidth;return{x:(e*c-s)/i*o,y:(n*c-r)/i*o}}move(t,e,n){const{clientWidth:i,clientHeight:s}=this.canvas;this.lookAt(this.under(t,i/2-e,s/2-n),this.zoom)}zoomBy(t,e,n,i){const{clientWidth:s,clientHeight:r}=this.canvas,o=this.under(t,n,i);this.lookAt(this.middle,ct(this.zoom*e,1,gM));const c=this.under(t,n,i),l=this.under(t,s/2,r/2);this.lookAt({x:l.x+o.x-c.x,y:l.y+o.y-c.y},this.zoom)}placeAt(t,e){const n=this.canvas.getBoundingClientRect(),{map:i}=e.state,{k:s,left:r,top:o}=this.frameOf(e),c=((t.clientX-n.left)/n.width*this.canvas.width-r)/s,l=((t.clientY-n.top)/n.height*this.canvas.height-o)/s;return c>0&&l>0&&c<i.width&&l<i.height?{x:c*i.tileSize,y:l*i.tileSize}:null}frame(t,e,n,i){if(Vd(t).update(t),(this.wait-=i)>0)return;this.wait=mM;const{ctx:s,ground:r,canvas:o}=this,{map:c,players:l}=t.state;(r.width!==c.width||r.height!==c.height)&&(r.width=c.width,r.height=c.height);const h=r.getContext("2d"),u=h.createImageData(c.width,c.height),d=t.isFullVisionActive();for(let C=0;C<c.tiles.length;C++){const y=Vh[c.tiles[C]]??Vh.sand,w=d?1:[.08,.6,1][Gd(c,C)];for(let D=0;D<3;D++)u.data[C*4+D]=y[D]*w;u.data[C*4+3]=255}h.putImageData(u,0,0);const{k:f,left:g,top:v}=this.frameOf(t);s.clearRect(0,0,o.width,o.height),s.imageSmoothingEnabled=!1,s.drawImage(r,g,v,c.width*f,c.height*f);const m=f/c.tileSize,p=this.marks,_=C=>{var y;return((y=l[C])==null?void 0:y.color)??"#cccccc"};for(const C of[...t.state.buildings.filter(y=>t.isBuildingInSight(y)),...t.getRememberedBuildings()])s.fillStyle=_(C.team),s.fillRect(g+C.tileX*f,v+C.tileY*f,C.tileW*f,C.tileH*f);for(const C of e.seen.values()){const y=(C.man?5:8)*p;s.fillStyle=C.unit.selected?"#ffffff":_(C.unit.team),s.fillRect(g+C.unit.x*m-y/2,v+C.unit.y*m-y/2,y,y)}s.save(),s.translate(g,v),Wd(s,t,f,f,13*p),Xd(s,t,f,f,24*p),s.restore(),this.drawWay(g,v,m);const[M,x]=[g+n.position.x*Kt*m,v+n.position.z*Kt*m],T=n.getWorldDirection(new R),A=Math.atan2(T.z,T.x),L=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);s.fillStyle="rgba(255,255,255,.22)",s.beginPath(),s.moveTo(M,x),s.arc(M,x,90*p,A-L,A+L),s.closePath(),s.fill(),s.fillStyle="#ffffff",s.strokeStyle="#10151d",s.lineWidth=3*p,s.beginPath(),s.arc(M,x,7*p,0,7),s.stroke(),s.fill()}drawWay(t,e,n){const{way:i,goal:s}=_e;if(!s)return;const{ctx:r,marks:o}=this;r.save(),r.beginPath(),r.moveTo(t+_e.x*n,e+_e.y*n);for(const c of i)r.lineTo(t+c.x*n,e+c.y*n);r.lineJoin="round";for(const[c,l]of[["#10151d",6],["#38bdf8",3]])r.strokeStyle=c,r.lineWidth=l*o,r.stroke();r.beginPath(),r.arc(t+s.x*n,e+s.y*n,9*o,0,7),r.fillStyle="#38bdf8",r.strokeStyle="#ffffff",r.fill(),r.stroke(),r.restore()}}const Gh=10;class vM{constructor(t,e,n){S(this,"box",document.createElement("div"));S(this,"canvas");S(this,"map");S(this,"fingers",new Map);S(this,"moved",0);S(this,"alone",!0);S(this,"sim",null);this.host=e,this.box.className="v-bigmap",this.box.hidden=!0,this.box.innerHTML='<div><span role="status"></span><button type="button">Close map</button></div><canvas aria-label="Large map"></canvas>',t.appendChild(this.box),this.canvas=this.box.querySelector("canvas"),this.map=new ld(this.canvas),this.box.querySelector("button").addEventListener("click",()=>this.close(),{signal:n}),this.listen(n)}get isOpen(){return!this.box.hidden}open(t,e){this.sim=t,this.box.hidden=!1,this.box.querySelector("span").textContent=this.host.says(),this.fit(),this.map.lookAt(e,1)}close(){this.box.hidden=!0,this.fingers.clear()}frame(t,e,n,i){this.fit(),this.map.frame(t,e,n,i)}fit(){const{clientWidth:t,clientHeight:e}=this.canvas,n=Math.min(2,window.devicePixelRatio||1),[i,s]=[Math.round(t*n),Math.round(e*n)];!i||!s||this.canvas.width===i&&this.canvas.height===s||(this.canvas.width=i,this.canvas.height=s,this.map.marks=n*1.1,this.map.soon())}listen(t){const{canvas:e,fingers:n}=this,i=(s,r)=>e.addEventListener(s,r,{signal:t});i("pointerdown",s=>{e.setPointerCapture(s.pointerId),n.size===0?[this.moved,this.alone]=[0,!0]:this.alone=!1,n.size<2&&n.set(s.pointerId,{x:s.clientX,y:s.clientY})}),i("pointermove",s=>{const r=n.get(s.pointerId);if(!r||!this.sim)return;const o=[...n.values()].find(h=>h!==r),[c,l]=[s.clientX-r.x,s.clientY-r.y];if(this.moved+=Math.hypot(c,l),o){const[h,u]=[Math.hypot(r.x-o.x,r.y-o.y),Math.hypot(s.clientX-o.x,s.clientY-o.y)],d=e.getBoundingClientRect();this.map.move(this.sim,c/2,l/2),h>20&&u>20&&this.map.zoomBy(this.sim,u/h,(s.clientX+o.x)/2-d.left,(s.clientY+o.y)/2-d.top)}else this.moved>Gh&&this.map.move(this.sim,c,l);[r.x,r.y]=[s.clientX,s.clientY]}),i("pointerup",s=>{if(!n.delete(s.pointerId)||n.size||!this.alone||this.moved>Gh||!this.sim)return;const r=this.map.placeAt(s,this.sim);r&&this.host.goTo(r)&&this.close()}),i("pointercancel",s=>void n.delete(s.pointerId)),e.addEventListener("touchstart",s=>s.preventDefault(),{signal:t,passive:!1})}}const xc=9;function xM(a){let t=a;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fo(a,t,e,n){const i=new Float32Array(a),s=Array.from({length:7},()=>({n:Math.round(t+(e-t)*n()),at:n()*6.283})),r=128,o=c=>{let l=0;for(const h of s)l+=Math.sin(6.283185307*h.n*c/a+h.at);return Math.min(1,Math.max(0,.5+l/6))};for(let c=0;c<a;c+=r){const l=Math.min(a,c+r),[h,u]=[o(c),o(l)];for(let d=c;d<l;d++)i[d]=h+(u-h)*(d-c)/(l-c)}return i}function po(a,t,e,n,i){const s=a.length,r=new Float32Array(s),[o,c]=[1-Math.exp(-6.2832*n/t),1-Math.exp(-6.2832*e/t)];let l=0,h=0,u=0;for(let d=-Math.min(s,t>>1);d<s;d++)l+=(a[(d+s)%s]-l)*o,h+=(l-h)*(i?o:1),u+=(h-u)*c,d>=0&&(r[d]=h-u);return r}function _M(a){let t=0;for(const e of a)t+=e*e;return Math.sqrt(t/a.length)||1}function MM(a,t=7){const e=xM(t),n=Math.round(a*xc),i=fo(n,1,9,e),s=fo(n,28,95,e),r=[0,1].map(()=>{const c=new Float32Array(n);for(let d=0;d<n;d++)c[d]=e()*2-1;const l=fo(n,3,16,e),h=[[po(c,a,28,130,!0),.085,d=>.5+.9*i[d]],[po(c,a,170,620,!0),.05,d=>(.25+1.1*l[d])*(.55+.75*s[d])],[po(c,a,2400,6500,!1),.0075,d=>.3+1.2*l[d]*s[d]]],u=new Float32Array(n);for(const[d,f,g]of h){const v=f/_M(d);for(let m=0;m<n;m++)u[m]+=d[m]*v*g(m)}return u}),o=(c,l,h,u,d)=>{const f=Math.floor(h*a*7),[g,v]=[u*Math.cos(d*Math.PI/2),u*Math.sin(d*Math.PI/2)],m=1-.25*e();let p=0,_=0;const M=1-Math.exp(-6.2832*l*1.6/a);for(let x=0;x<f;x++){const T=x/a,A=Math.exp(-T/h)*Math.min(1,x/(a*25e-5));_+=6.2832*l*(m+(1-m)*Math.exp(-T/h))/a,p+=(e()*2-1-p)*M;const L=(.45*Math.sin(_)+.9*p)*A,C=(c+x)%n;r[0][C]+=L*g,r[1][C]+=L*v}};for(let c=0;c<xc;c+=-Math.log(1-e())*.1){const l=e(),h=1+Math.floor(e()**3*9);let u=c;for(let d=0;d<h;d++,u+=.008+e()**2*.07){const f=.05+.75*e()**3.5;o(Math.floor(u*a)%n,700*6**e(),.0012+.005*e()**2,f,.15+.7*l)}}for(let c=0;c<9;c++)o(Math.floor(e()*n),170+330*e(),.012+.016*e(),.3+.35*e(),.25+.5*e());return r}const yM={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},Dr={x:165,y:359,height:32,length:35};function wM(a,t,e){const n=a.image,i=document.createElement("canvas");i.width=n.width,i.height=n.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const r=bu[e],o=s.getImageData(0,0,i.width,i.height);Su(o.data,i.width,i.height,r,{crossWithin:0}),s.putImageData(o,0,0),s.fillStyle=qd(r.cross),s.globalCompositeOperation="multiply";for(const h of yM[t]??[])s.fillRect(...h);s.globalCompositeOperation="source-over";const c=t==="ambulance_mil"?$d.getFlagBitmap(e):null;c&&(s.translate(Dr.x,Dr.y),s.rotate(Math.PI/2),s.drawImage(c,0,0,Dr.length,Dr.height));const l=new rn(i);return l.colorSpace=Me,l.anisotropy=a.anisotropy,a.dispose(),l}function SM(a,t){const e=new Uint8ClampedArray(a);for(let n=3;n<e.length;n+=4)e[n]=255;Su(e,e.length/4,1,bu[t],{crossWithin:0});for(let n=3;n<e.length;n+=4)e[n]=a[n];return new Uint8Array(e.buffer)}const hd="./view3d/";async function ud(a){const t=Eu.take(a);return t?new Response(t):fetch(hd+a)}const bM=1024;function EM(a){const t=a.image;if(t.width<bM)return a;const e=document.createElement("canvas");e.width=t.width/2,e.height=t.height/2;const n=e.getContext("2d");return n.imageSmoothingQuality="high",n.drawImage(t,0,0,e.width,e.height),a.image=e,a.onUpdate=()=>{e.width=e.height=0,a.onUpdate=null},a}async function TM(a){const t=await a.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const AM=`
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
`;function Bc(a,t,e){const n=(e?`#define ROLLS
`:"")+(t==="men"?`#define PAINTED
`:"");return a.onBeforeCompile=i=>{i.uniforms.oneShade=na,i.uniforms.fine=as,i.uniforms.skyTone={value:ge.middle},t!=="men"&&(i.fragmentShader=a_(i.fragmentShader,zt.lights_lambert_pars_fragment,`(1.-.85*vTint.a)*${t==="gear"?".6":"1."}`,t==="skin")),i.vertexShader=n+AM+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`)},a.customProgramCacheKey=()=>`ra-${t}-${e}`,a}const dd=Bc(new be({vertexColors:!0}),"gear",!0),fd=Bc(new be,"men",!1);function RM(a,t,e){const n=new DataView(a).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,n))),s=4+n;let r=0,o=0;return{shapes:i.map(l=>{const h=new ae,u=new Uint16Array(a,s+l.p[0],l.p[1]),d=new Float32Array(u.length);for(let m=0;m<u.length;m++)d[m]=u[m]*l.s+l.lo[m%3];for(let m=0;m<d.length;m+=3)r=Math.max(r,Math.hypot(d[m]+l.at[0],d[m+2]+l.at[2])),o=Math.max(o,d[m+1]+l.at[1]);h.setAttribute("position",new le(d,3));const f=new Int8Array(a,s+l.n[0],l.n[1]),g=new Int8Array(f.length/3*4);for(let m=0,p=0;m<f.length;m+=3,p+=4)g.set(f.subarray(m,m+3),p);if(h.setAttribute("normal",new le(g,4,!0)),l.u&&h.setAttribute("uv",new le(new Uint16Array(a,s+l.u[0],l.u[1]),2,!0)),l.k){const m=new Uint8Array(a,s+l.k[0],l.k[1]);h.setAttribute("paint",new le(e?SM(m,e):m,4,!0))}if(l.c){const m=new Uint8Array(a,s+l.c[0],l.c[1]);h.setAttribute("color",new le(Float32Array.from(m,p=>(p/255)**2.2),3))}if(l.g&&l.d){const m=new Int16Array(a,s+l.g[0],l.g[1]),p=new Int16Array(a,s+l.d[0],l.d[1]);h.setAttribute("gear",new le(Float32Array.from(m,(_,M)=>M%4?_/1e3:_),4)),h.setAttribute("hop",new le(Float32Array.from(p,_=>_/1e4),3))}const v=l.wide?new Uint32Array(a,s+l.i[0],l.i[1]):new Uint16Array(a,s+l.i[0],l.i[1]);return h.setIndex(new le(v,1)),{detail:l.lod,part:l.part,at:new R(...l.at),geometry:h,material:l.k?fd:l.c?dd:t(!!l.g),link:l.step??.14}}),radius:r,height:o}}class CM{constructor(){S(this,"models",new Map);S(this,"waiting",new Map);S(this,"textures",new im)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=Eu.take(t),i=n?URL.createObjectURL(n):hd+t,s=await this.textures.loadAsync(i).finally(()=>n&&URL.revokeObjectURL(i));return e&&(s.colorSpace=Me),s.anisotropy=Fs()?2:4,s}async fetch(t){const[e,n]=t.split("@"),i=e.startsWith("s_"),[s,r]=await Promise.all([ud(`models/${e}.bin`).then(l=>{if(!l.ok)throw new Error(`No 3D model ${e}`);return TM(l)}),i?null:this.texture(`models/${e}.webp`)]),o=r&&n?wM(r,e,n):r;o&&(Fs()&&EM(o),o.flipY=!1,o.needsUpdate=!0);const c=new Map;return RM(s,l=>{let h=c.get(l);return h||c.set(l,h=Bc(new be({map:o,side:2}),"skin",l)),h},n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();dd.dispose(),fd.dispose(),this.models.clear(),this.waiting.clear()}}function pd(a){const t=parseInt(a.slice(1),16),e=n=>((n&255)/255)**2.2;return new Yt(e(t>>16),e(t>>8),e(t),0)}const PM=4.5,LM=2;class DM{constructor(){S(this,"ctx",null);S(this,"master");S(this,"muff");S(this,"noise");S(this,"clips",new Map);S(this,"sources",[]);S(this,"playing",0);S(this,"sirens",new Map);S(this,"sirenOut");S(this,"own");S(this,"other");S(this,"props");S(this,"chug");S(this,"bonnet");S(this,"motor");S(this,"rumble");S(this,"track");S(this,"wind");S(this,"flames");S(this,"flamesFrom");S(this,"rain");S(this,"hiss");S(this,"roof");S(this,"clank");S(this,"at",new R);S(this,"right",new R(1,0,0));S(this,"distant",2);const t=bi.openGround();if(!t)return;const{ctx:e}=t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7;const i=e.createWaveShaper();i.curve=Float32Array.from({length:2049},(f,g)=>Math.tanh((g/1024-1)*1.6)*.96);const s=e.createGain();s.gain.value=.5,n.connect(s).connect(i).connect(t.out),this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(n),this.muff=e.createBiquadFilter(),this.muff.type="lowpass",this.muff.frequency.value=9e3,this.muff.connect(this.master),this.sirenOut=e.createGain(),this.sirenOut.gain.value=PM,this.sirenOut.connect(this.muff);const r=e.sampleRate*3;this.noise=e.createBuffer(1,r,e.sampleRate);const o=this.noise.getChannelData(0);for(let f=0;f<r;f++)o[f]=Math.random()*2-1;const c=e.createBuffer(1,r,e.sampleRate),l=c.getChannelData(0);for(let f=0;f<60;f++){const g=Math.floor(Math.random()*(r-900)),v=Math.random()**2;for(let m=0;m<700;m++)l[g+m]+=(Math.random()*2-1)*v*Math.exp(-m/90)}this.chug=this.beaten("lowpass",330,2.2),this.bonnet=this.beaten("bandpass",2300,1.6),this.motor=this.hum(this.noise,"bandpass",640,7,this.master),this.own=this.engine(),this.other=this.engine(),this.props=this.engine(),this.rumble=this.hum(this.noise,"lowpass",90,5,this.master),this.track=this.hum(this.noise,"bandpass",1500,1.2,this.master),this.wind=this.hum(this.noise,"bandpass",420,.5,this.master);const h=e.createBuffer(2,Math.round(e.sampleRate*xc),e.sampleRate);for(const[f,g]of MM(e.sampleRate).entries())h.getChannelData(f).set(g);this.flamesFrom=e.createStereoPanner(),this.flamesFrom.connect(this.muff),this.flames=this.hum(h,"lowpass",900,.4,this.flamesFrom),this.rain=this.hum(this.noise,"highpass",1700,.3,this.master),this.hiss=this.hum(this.noise,"bandpass",2600,.6,this.muff),this.roof=this.hum(c,"bandpass",900,.8,this.master);const u=e.createOscillator();u.type="square",u.frequency.value=8;const d=e.createGain();d.gain.value=0,u.connect(d).connect(this.track.volume),u.start(),this.sources.push(u),this.clank={osc:u,volume:d.gain},this.loadClips()}beaten(t,e,n){const i=this.ctx,s=i.createGain();s.gain.value=.55,s.connect(this.master);const r=i.createOscillator(),o=i.createGain();return r.type="square",o.gain.value=.45,r.connect(o).connect(s.gain),r.start(),this.sources.push(r),{...this.hum(this.noise,t,e,n,s),beat:r.frequency}}hum(t,e,n,i,s){const r=this.ctx,o=r.createBufferSource(),c=r.createBiquadFilter(),l=r.createGain();return o.buffer=t,o.loop=!0,c.type=e,c.frequency.value=n,c.Q.value=i,l.gain.value=0,o.connect(c).connect(l).connect(s),o.start(),this.sources.push(o),{filter:c,volume:l.gain}}engine(){const t=this.ctx,e=t.createGain(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,e.gain.value=0;const i=[[1,.5,"sawtooth"],[1.51,.22,"sawtooth"],[.5,.35,"square"]].map(([s,r,o])=>{const c=t.createOscillator(),l=t.createGain();return c.type=o,l.gain.value=r,c.connect(l).connect(n),c.start(),this.sources.push(c),{osc:c,part:s}});return n.connect(e).connect(this.master),{voices:i,filter:n,volume:e.gain}}async loadClips(){try{const t=await(await ud("sounds.json")).json();await Promise.all(Object.entries(t).map(async([e,n])=>{const i=await this.ctx.decodeAudioData(Uint8Array.from(atob(n),r=>r.charCodeAt(0)).buffer),s=e.slice(0,-1);this.clips.set(s,[...this.clips.get(s)??[],i])}))}catch{}}get on(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!bi.effectsOff}set(t,e,n=.12){t.setTargetAtTime(e,this.ctx.currentTime,n)}frame(t,e){if(this.at.copy(t.at),this.right.set(1,0,0).applyQuaternion(t.turn),!this.ctx||(this.set(this.master.gain,bi.effectsOff||t.quiet?0:.7,.05),!this.on))return;const n=Math.abs(t.speed),i=t.gas?1:0;this.set(this.muff.frequency,t.cabin?1300:14e3);const{feel:s}=t,r=s.tracks,o=(r?27+n*2.6+i*7:34+n%5*5+n*1.5+i*6)*s.pitch,c=1+F(-1,1)*((r?.07:.1)-ct(n/14,0,1)*.05)*s.rough;for(const d of this.own.voices)this.set(d.osc.frequency,o*d.part*c,r?.07:.04);this.set(this.chug.beat,o*.5*c,.04),this.set(this.bonnet.beat,o*.25*c,.04),this.set(this.chug.volume,(r?.75+i*.55+n*.02:.5+i*.35+n*.012)*s.loud),this.set(this.chug.filter.frequency,((r?170:300)+n*22+i*(r?90:140))*(.4+s.pitch*.6)),this.set(this.bonnet.filter.frequency,s.knock),this.set(this.bonnet.volume,(r?.06+i*.06+n*.004:(.035+i*.03+n*.003)*(t.cabin?1.3:.8))*s.rattle),this.set(this.own.filter.frequency,(r?210:260)+n*34+i*160),this.set(this.own.volume,(r?.34:.17)*(1+i*.5)*s.loud),this.set(this.rumble.volume,(r?.8:.4)+n*.07);const l=r?ct(n/8,0,1):0;if(this.set(this.track.volume,l*.13+(r?0:ct(n/14,0,1)*.035)),this.set(this.clank.volume,l*.125),this.clank.osc.frequency.value=3+n*2.2,this.set(this.motor.volume,t.turning?.22:0,.05),this.set(this.wind.volume,(t.cabin?.012:.04)+n*(t.cabin?.002:.006),.4),t.other)for(const d of this.other.voices)this.set(d.osc.frequency,(25+t.other.speed*3)*d.part,.2);this.set(this.other.volume,t.other?.3/(1+(t.other.far/9)**1.6)*(t.cabin?.5:1):0,.2);const h=t.plane===null?0:1/(1+(t.plane/75)**2);for(const[d,f]of this.props.voices.entries())this.set(f.osc.frequency,74*f.part*(1+d*.006),.3);this.set(this.props.filter.frequency,240+h*700,.3),this.set(this.props.volume,h*(t.cabin?.13:.22),.4);const u=1-Math.exp(-t.fire*.4);this.set(this.flames.volume,u*1.5,.3),this.set(this.flames.filter.frequency,260*45**u,.3),this.set(this.flamesFrom.pan,t.fireSide*.7,.2),this.set(this.rain.volume,t.rain?t.cabin?.018:.05:0,.5),this.set(this.hiss.volume,t.quiet?0:t.water*.16,.3),this.set(this.roof.volume,t.rain&&t.cabin?.5:0,.5),t.quiet||this.wail(t.sirens),!t.quiet&&(this.distant-=e)<0&&(this.distant=F(5,14),this.play("far",F(.12,.3),null,F(.75,1.05),F(300,900)))}wail(t){const e=[...t].map(n=>({...n,far:n.at.distanceTo(this.at)})).sort((n,i)=>n.far-i.far).filter((n,i,s)=>s.filter(r=>r.kind==="fire"==(n.kind==="fire")).indexOf(n)<LM);for(const[n,i]of this.sirens)e.some(s=>s.id===n)||(i.set(0),!t.some(s=>s.id===n)&&(this.sirens.delete(n),setTimeout(()=>i.stop(),800)));for(const{id:n,kind:i,at:s,far:r}of e){let o=this.sirens.get(n);o||this.sirens.set(n,o=Yd(this.ctx,this.sirenOut,i,n));const c=r>3?((s.x-this.at.x)*this.right.x+(s.z-this.at.z)*this.right.z)/r:0;o.set(jd(r*Kt/(i==="fire"?Kd:1)),c*.8)}}play(t,e,n,i=1,s=0){const r=this.clips.get(t);if(!r||!this.on||e<.004||this.playing>30)return;const o=this.ctx,c=n?n.distanceTo(this.at):0,l=o.createBufferSource(),h=o.createGain(),u=o.createStereoPanner();l.buffer=r[Math.floor(Math.random()*r.length)],l.playbackRate.value=i,h.gain.value=e;let d=l;if(s){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=s,d=l.connect(f)}n&&c>3&&(u.pan.value=ct(((n.x-this.at.x)*this.right.x+(n.z-this.at.z)*this.right.z)/c,-1,1)*.8),d.connect(h).connect(u).connect(this.muff),this.playing++,l.onended=()=>this.playing--,l.start(o.currentTime+Math.min(1.6,c/340))}cannon(t,e){if(e){this.play("own",3.2,null,F(.96,1.04)),this.clack(.55,.05),this.clack(1.4,.09);return}const n=t.distanceTo(this.at),i=ct((n-35)/110,0,1);this.play("near",2.3*(1-i)/(1+n/60),t,F(.92,1.06),14e3/(1+n/40)),this.play("far",1.8*i**.6/(1+n/190),t,F(.88,1.1))}thunder(){const t=this.at.clone().add(new R(F(-1,1),0,F(-1,1)).setLength(F(350,520)));this.play("boomf",1.1,t,F(.32,.42),420),this.play("far",.8,t,F(.25,.34),260)}rifle(t,e=!1){const n=t.distanceTo(this.at);this.play("mg",e?.8:.6/(1+n/24),e?null:t,F(1,1.2),e?0:9e3/(1+n/50))}explosion(t,e){const n=t.distanceTo(this.at),i=ct((n-25)/100,0,1),s=Math.min(2.5,.9+e*.65);this.play("boomn",s*(1-i)/(1+n/45),t,F(.85,1.1),14e3/(1+n/35)),this.play("boomf",s*i**.6/(1+n/170),t,F(.8,1.1))}rocket(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?1.5:1.2/(1+n/45),e?null:t,F(1.25,1.4),e?0:14e3/(1+n/35)),this.play("far",e?1.2:.9/(1+n/90),e?null:t,F(1.7,1.95))}splash(t,e){const n=t.distanceTo(this.at),i=.5*Math.sqrt(e)/(1+n/(12+30*e));if(!this.on||i<.01)return;const s=this.ctx,r=s.createBufferSource(),o=s.createBiquadFilter(),c=s.createGain(),l=s.currentTime+Math.min(1.6,n/340),h=.35+e*1.1;r.buffer=this.noise,o.type="bandpass",o.Q.value=.5,o.frequency.setValueAtTime(F(1500,2300)/(1+e*.5),l),o.frequency.exponentialRampToValueAtTime(420,l+h),c.gain.setValueAtTime(5e-4,l),c.gain.exponentialRampToValueAtTime(i,l+.04+e*.09),c.gain.exponentialRampToValueAtTime(5e-4,l+h),r.connect(o).connect(c).connect(this.muff),r.start(l,Math.random()*1.5),r.stop(l+h+.05)}clack(t,e){if(!this.on)return;const n=this.ctx;for(const[i,s]of[[0,2600],[.05,1500]]){const r=n.createBufferSource(),o=n.createBiquadFilter(),c=n.createGain(),l=n.currentTime+t+i;r.buffer=this.noise,o.type="bandpass",o.frequency.value=s,o.Q.value=.7,c.gain.setValueAtTime(e,l),c.gain.exponentialRampToValueAtTime(5e-4,l+.12),r.connect(o).connect(c).connect(this.muff),r.start(l,Math.random()*2),r.stop(l+.15)}}rest(){this.ctx&&this.master.gain.setValueAtTime(0,this.ctx.currentTime),bi.closeGround()}wake(){this.ctx&&bi.openGround()}dispose(){if(bi.closeGround(),!!this.ctx){for(const t of this.sources)t.stop();for(const t of this.sirens.values())t.stop();this.sirens.clear(),this.master.disconnect()}}}function IM(){const a=zt.shadowmap_pars_fragment;if(a.includes("float five"))return;const t=a.indexOf("shadow = (",a.indexOf("defined( SHADOWMAP_TYPE_PCF_SOFT )"));if(t<0)return;const e=(i,s)=>`texture2DCompare( shadowMap, uv + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`,n=(i,s)=>`texture2DCompare( shadowMap, near + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`;zt.shadowmap_pars_fragment=`uniform float oneShade;
${a.slice(0,t)}if ( oneShade > .5 ) {
				vec2 part = fract( shadowCoord.xy * shadowMapSize - .5 ), near = ( floor( shadowCoord.xy * shadowMapSize - .5 ) + .5 ) * texelSize;
				return mix( mix( ${n("0.","0.")}, ${n("1.","0.")}, part.x ), mix( ${n("0.","1.")}, ${n("1.","1.")}, part.x ), part.y );
			}
			float five = ${e("-1.","-1.")} + ${e("2.","-1.")} + ${e("-1.","2.")} + ${e("2.","2.")} + ${e(".5",".5")};
			if ( five < .5 || five > 4.5 ) shadow = five * .2;
			else ${a.slice(t)}`}const Mn={tracks:!0,pitch:1,loud:1,rough:1,knock:1150,rattle:1,hum:.0034,bump:.017,beat:1,dip:1,back:12,high:4.8},oa={tracks:!1,pitch:1,loud:1,rough:1,knock:2300,rattle:1,hum:.0018,bump:.013,beat:1,dip:1,back:8.5,high:3.4},Ir={...Mn,pitch:.88,loud:1.12,rough:1.7,knock:860,rattle:1.7,hum:.005,bump:.02,beat:1.08,dip:1.2},Wh={...oa,pitch:.78,loud:1.2,rough:1.3,knock:1500,rattle:1.5,hum:.003,bump:.018,beat:.9,dip:1.5,back:11.5,high:4.6},UM={patton_m48:Mn,type59_pk:Ir,vijayanta:{...Mn,pitch:1.34,loud:.92,rough:.7,knock:1500,rattle:.75,hum:.0026,bump:.013,beat:1.15,dip:1.35},centurion:{...Mn,pitch:.76,loud:1.18,rough:.85,knock:780,rattle:.8,hum:.003,bump:.012,beat:.72,dip:.65},m109_howitzer:{...Mn,pitch:1.55,loud:.95,rough:.8,knock:1800,rattle:1.1,hum:.0038,bump:.02,beat:.9,dip:1.3},field_artillery_in:{...Mn,pitch:1.2,loud:.85,rough:1.25,knock:1350,rattle:1.3,hum:.0036,bump:.019,beat:1.05,dip:1.25},cobra_atgm_jeep:{...oa,pitch:1.18,loud:1.15,rough:1.2,knock:2600,rattle:1.35,hum:.0024,bump:.022,beat:1.3,dip:1.8,back:8.6,high:3.5},type59_cn:{...Ir,pitch:.9},type62_light:{...Ir,pitch:1.12,loud:.95,rough:1.35,beat:1.25,dip:1.5,back:11,high:4.4},type63_mlrs:{...Wh,above:.9},captured_t55:{...Ir,loud:1.2,rough:1.9,rattle:1.9},technical:{...oa,pitch:1.1,loud:1.2,rough:1.3,knock:2400,rattle:1.5,hum:.0022,bump:.021,beat:1.25,dip:1.7,back:9,high:3.7,above:.6},zpu_truck:{...Wh,above:.3},pt76_amphib:{...Mn,pitch:1.18,loud:.95,rough:1.3,knock:1e3,rattle:1.4,hum:.0042,bump:.019,beat:1.1,dip:1.5,back:11.5,high:4.5},m24_chaffee:{...Mn,pitch:1.45,loud:.88,rough:.75,knock:1600,rattle:.9,hum:.0028,bump:.016,beat:1.3,dip:1.5,back:10.5,high:4.2},delta_mortar_carrier:{...Mn,pitch:1.3,loud:.85,rough:1.1,knock:1500,rattle:1.2,hum:.0032,bump:.018,beat:1.2,dip:1.4,back:10.5,high:4.4,above:.6}},Xh=oa,Ps=a=>UM[a]??Mn,qh=2.7,$h=3.2,FM=-.75,Yh=.8,NM=4,kM=3;function md(a,t,e,n,i,s){const r=c=>a(t+n*c,e+i*c);let o=0;for(;o<s&&r(o+.4);)o+=.4;if(o>=s)return s;for(let c=.2;c>.002;c/=2)r(o+c)&&(o+=c);return o}function gd(a,t,e){if(t<.004)return 0;const n=a*a/(2*t);return n>1?Math.max(0,a-n*e):a}function OM(a,t,e,n,i,s,r,o,c,l){if(l<=0)return;const h=Math.sign(o),[u,d]=[Math.cos(r)*h,-Math.sin(r)*h],f=Math.hypot(i,s);if(h&&t.isWater(e+u*Yh,n+d*Yh)){const _=md((A,L)=>t.isWater(A+u*qh,L+d*qh)&&t.shore(A,L)>FM&&Math.hypot(A-e,L-n)<$h,e+a.x,n+a.z,u,d,$h);a.speed<=0&&(a.speed=Math.max(0,c*h)),a.speed<NM&&a.speed**2<2*_&&(a.speed+=kM*l),a.speed=gd(a.speed,_,l);const M=Math.min(a.speed*l,_);let[x,T]=[u*M,d*M];if(f>1e-4){const A=(x*i+T*s)/(f*f);x-=i*A,T-=s*A}a.x+=x,a.z+=T;return}a.speed=0;const g=Math.hypot(a.x,a.z);if(!g)return;const v=f*(.25+.35*Math.abs(i*a.x+s*a.z)/(f*g||1)),m=ct(1-v/g,0,1);a.x*=m,a.z*=m}const jh=16,zM=10,BM=7,Kh=2.1,Ur=2.2,HM=[1.1,-1.3],VM=1.15,GM=.25,WM=130;class XM{constructor(t){S(this,"x",0);S(this,"z",0);S(this,"heading",0);S(this,"speed",0);S(this,"steer",0);S(this,"wet",!1);S(this,"wake",0);S(this,"noise",0);S(this,"up",new R(0,1,0));S(this,"run",new R);S(this,"near",[]);S(this,"lookIn",0);this.land=t}settle(){this.land.slope(this.x,this.z,this.up,2),this.steer=0,this.lookIn=0}roll(t){this.run.x=(this.run.x+this.speed*t)%9e3,this.run.y=this.run.x,this.up.lerp(this.land.slope(this.x,this.z,new R,2),1-Math.exp(-t*7)).normalize()}drive(t,e,n,i){if(e<=0)return;const{gas:s}=t,r=this.land.wet(this.x,this.z)>.2?BM:jh,o=s>0?r*s:jh*.4*s;this.speed+=ct(o-this.speed,-(s?8:5)*e,zM*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-e*7)),this.heading+=this.steer*e*ct(this.speed/6,-1,1)*.75;const c=Math.sign(this.speed);if(c&&this.land.shore(this.x,this.z)<2.5){const[d,f]=[Math.cos(this.heading)*c,-Math.sin(this.heading)*c],g=md((v,m)=>!this.tooDeep(v,m)&&!this.tooDeep(v+d*Ur,m+f*Ur),this.x,this.z,d,f,8);g<8&&(this.speed=c*Math.min(gd(Math.abs(this.speed),g,e),Math.sqrt(8*g)))}const[l,h]=[Math.cos(this.heading)*this.speed*e,-Math.sin(this.heading)*this.speed*e];if(this.blocked(this.x+l,this.z+h)?this.blocked(this.x+l,this.z)?this.blocked(this.x,this.z+h)?this.speed*=Math.exp(-e*12):this.z+=h:this.x+=l:(this.x+=l,this.z+=h),(this.lookIn-=e)<=0){this.lookIn=GM;const[d,f]=[this.x*Kt,this.z*Kt];this.near=[...Vr.scene(n.state),...Vr.steel(n)].filter(g=>Zd(g,d,f)<WM)}this.pushOut(n,i)&&(this.speed*=Math.exp(-e*6)),this.run.x=(this.run.x+this.speed*e)%9e3,this.run.y=this.run.x,this.run.z=this.steer*.5;const u=this.land.slope(this.x,this.z,new R,2);this.up.lerp(u,1-Math.exp(-e*7)).normalize()}tooDeep(t,e){return this.land.isWater(t,e)&&!this.land.shallow(t,e)}blocked(t,e){const[n,i]=[Math.cos(this.heading)*Ur*Math.sign(this.speed||1),-Math.sin(this.heading)*Ur*Math.sign(this.speed||1)],s=(r,o)=>this.land.closed(r,o)&&!this.land.shallow(r,o);return s(t,e)||s(t+n,e+i)}pushOut(t,e){let n=!1;const i=(s,r,o)=>{const[c,l]=[this.x-s,this.z-r],h=Math.hypot(c,l)||.01;h>=o||(this.x+=c/h*(o-h),this.z+=l/h*(o-h),n=!0)};for(const s of this.near)this.pushFrom(s)&&(n=!0);for(const s of Vr.helpers(t))i(j(s.x),j(s.y),5.2);for(const s of e.seen.values())!s.man&&Math.abs(s.x-this.x)<8&&Math.abs(s.z-this.z)<8&&i(s.x,s.z,5.2);for(const s of t.state.buildings){const[r,o]=[j(s.tileW*16)+Kh,j(s.tileH*16)+Kh],[c,l]=[this.x-j(s.x),this.z-j(s.y)];Math.abs(c)>=r||Math.abs(l)>=o||(r-Math.abs(c)<o-Math.abs(l)?this.x+=Math.sign(c||1)*(r-Math.abs(c)):this.z+=Math.sign(l||1)*(o-Math.abs(l)),n=!0)}return n}pushFrom(t){let e=!1;for(const n of HM){const i=this.x+Math.cos(this.heading)*n-j(t.x),s=this.z-Math.sin(this.heading)*n-j(t.y),[r,o,c]=[j(t.w),j(t.h),j(t.r)+VM],[l,h]=[i-ct(i,-r,r),s-ct(s,-o,o)],u=Math.hypot(l,h);u>=c||(e=!0,u>0?(this.x+=l/u*(c-u),this.z+=h/u*(c-u)):r-Math.abs(i)<o-Math.abs(s)?this.x+=(i<0?-1:1)*(r-Math.abs(i)+c):this.z+=(s<0?-1:1)*(o-Math.abs(s)+c))}return e}}const qM=.14,$M=.85,Zh=Math.PI/2,YM=.12,jM=1.25,KM=2.2,ZM=.55,Fr=(a,t,e)=>Math.max(0,Math.min(1,(a-t)/(e-t)));function JM(a,t,e){const n=Fr(Math.hypot(a,t),qM,$M);if(!n)return{gas:0,turn:0};const i=Math.abs(Math.atan2(a,-t)),s=e?i>Zh:i>KM,r=Fr(s?Math.PI-i:i,YM,jM),o=-Math.sign(a)*r**1.4*(.5+n/2),c=e?1-Fr(Math.min(i,Math.PI-i),.9,1.35):s?1:1-(1-ZM)*Fr(i,.8,Zh);return{gas:Jh(n*c*(s?-1:1)),turn:Jh(o)}}const Jh=a=>Math.round(a*20)/20||0,Qh=10,QM=350;class t1{constructor(t,e,n,i){S(this,"stick");S(this,"knob");S(this,"steering",-1);S(this,"thumb",{x:0,y:0});S(this,"fingers",new Map);this.root=t,this.host=n,this.signal=i;const s=document.createElement("div");s.className="t-pads",s.innerHTML=`
      <div class="t-stick" aria-label="Drive"><svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-52l8 10H-8zM0 52l8-10H-8zM-52 0l10-8V8zM52 0L42-8V8z"/></svg><i></i></div>
      <button class="t-mg" aria-label="Machine gun">Machine gun</button>
      <button class="t-fire" aria-label="Fire">Fire</button>`,t.appendChild(s),this.stick=s.querySelector(".t-stick"),this.knob=this.stick.querySelector("i"),this.listenToStick(),this.listenToPicture(e),this.listenToGun(s.querySelector(".t-fire"),r=>n.fire(r)),this.listenToGun(s.querySelector(".t-mg"),r=>n.machineGun(r));for(const r of[e,s])r.addEventListener("touchstart",o=>o.preventDefault(),{signal:i,passive:!1})}release(){this.steering=-1,this.fingers.clear(),this.push(0,0),this.host.fire(!1),this.host.machineGun(!1)}on(t,e,n){t.addEventListener(e,n,{signal:this.signal})}listenToStick(){const{stick:t}=this,e=i=>{if(i.pointerId!==this.steering)return;const s=t.getBoundingClientRect();this.push((i.clientX-s.left-s.width/2)/(s.width/2),(i.clientY-s.top-s.height/2)/(s.height/2))},n=i=>{i.pointerId===this.steering&&(this.steering=-1,this.push(0,0))};this.on(t,"pointerdown",i=>{this.steering===-1&&(this.steering=i.pointerId,t.setPointerCapture(i.pointerId),e(i))}),this.on(t,"pointermove",e),this.on(t,"pointerup",n),this.on(t,"pointercancel",n),this.on(t,"lostpointercapture",n)}push(t,e){const n=Math.hypot(t,e),i=n>1?1/n:1;this.knob.style.transform=`translate(${(t*i*50).toFixed(1)}%, ${(e*i*50).toFixed(1)}%)`,[this.thumb.x,this.thumb.y]=[t,e]}wheel(t){return JM(this.thumb.x,this.thumb.y,t)}listenToGun(t,e){let n=null;this.on(t,"pointerdown",s=>{n||(n={id:s.pointerId,x:s.clientX,y:s.clientY},t.setPointerCapture(s.pointerId),t.classList.add("on"),e(!0))}),this.on(t,"pointermove",s=>{(n==null?void 0:n.id)===s.pointerId&&(this.host.turn(s.clientX-n.x,s.clientY-n.y),[n.x,n.y]=[s.clientX,s.clientY])});const i=s=>{(n==null?void 0:n.id)===s.pointerId&&(n=null,t.classList.remove("on"),e(!1))};this.on(t,"pointerup",i),this.on(t,"pointercancel",i),this.on(t,"lostpointercapture",i)}listenToPicture(t){const{fingers:e,host:n}=this;this.on(t,"pointerdown",s=>{t.setPointerCapture(s.pointerId);const r=e.size===0;for(const o of e.values())o.alone=!1;e.size<2&&e.set(s.pointerId,{x:s.clientX,y:s.clientY,from:performance.now(),way:0,alone:r})}),this.on(t,"pointermove",s=>{const r=e.get(s.pointerId);if(!r)return;const[o,c]=[s.clientX-r.x,s.clientY-r.y],l=[...e.values()].find(h=>h!==r);if(r.way+=Math.hypot(o,c),l){const h=Math.hypot(r.x-l.x,r.y-l.y),u=Math.hypot(s.clientX-l.x,s.clientY-l.y);h>20&&u>20&&n.zoom(u/h)}else r.way>Qh&&n.turn(o,c);[r.x,r.y]=[s.clientX,s.clientY]});const i=s=>{const r=e.get(s.pointerId);e.delete(s.pointerId),r!=null&&r.alone&&s.type==="pointerup"&&r.way<=Qh&&performance.now()-r.from<QM&&n.tap(s.clientX,s.clientY)};this.on(t,"pointerup",i),this.on(t,"pointercancel",i)}show(t){this.root.classList.toggle("t-guns",t.guns),this.root.classList.toggle("t-has-mg",t.guns&&t.mg);const e=this.root.querySelector(".t-fire");e.textContent!==t.gun&&(e.textContent=t.gun)}}const Ls=1.1,e1=new R(1.15,.72,0),n1=[new R(1.12,2.52,.7),new R(1.12,2.52,-.7)],mo=j(hf),i1=new Yt(1,1,1,0),go=1.04,tu=1.22,s1=.62,r1=2.5,eu=1.25,a1=3.2,nu=240,iu=1600;class o1{constructor(t,e,n,i,s,r,o){S(this,"m",new Ct);S(this,"q",new nn);S(this,"v",new R);S(this,"one",new R(1,1,1));S(this,"rolling",new Map);S(this,"cannons",new Map);S(this,"bodies",new Map);S(this,"legs",new WeakMap);S(this,"crosses",[]);S(this,"lamps",[]);S(this,"truckLamps",[]);S(this,"signs",[]);S(this,"art",new Map);S(this,"mines",[]);S(this,"sirens",[]);S(this,"danger",null);S(this,"groundIn",0);S(this,"plain",pd("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=i,this.body=s,this.fx=r,this.fireAt=o}frame(t,e,n,i,s,r){const o=t.getVisionTeam(),c=h=>t.isFullVisionActive()||t.canShareVision(o,h),l=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,c,l,s),this.drawFireTrucks(t,e,n,c,l,s),this.drawWounded(t,n,c,i,s,r),this.drawAnimals(t,e,i,l),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,i,s,r){js.update(t.state,Zc.level>0&&!vn.light);let o=0;this.sirens.length=0;for(const c of js.list){const l=this.roll(`a${c.id}`,c,e);if(!(i(c.team)||s(c.x,c.y)))continue;Jd(c)&&this.sirens.push({id:c.id,kind:c.kind,at:new R(j(c.x),this.land.height(j(c.x),j(c.y))+2.4,j(c.y))});const{faction:h}=t.state.players[c.team],u=Qd(c);u&&this.drawCrew(u,r(c.team),h);const d=this.store.get(Jc(`ambulance_${c.kind}`,h));if(!d)continue;const[f,g]=[j(c.x),j(c.y)];if(this.stand(f,this.land.height(f,g),g,-c.angle,Ls,l.up),this.crowd.put(d,this.m,Ls,{tint:r(c.team),run:l.run}),c.errand||c.mode==="parked"||c.mode==="parking")continue;const v=Math.max(0,Math.sin(n*11+c.id));if(v<.05)continue;const m=this.sprite(this.lamps,o++,"glow");this.v.set(c.kind==="mil"?1.1:.45,c.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*v)}this.hideFrom(this.lamps,o)}roll(t,e,n){let i=this.rolling.get(t);if((!i||Math.hypot(i.x-e.x,i.y-e.y)>60)&&(i={x:e.x,y:e.y,angle:e.angle,up:this.land.slope(j(e.x),j(e.y),new R,2).clone(),run:new R},this.rolling.set(t,i)),n<=0)return i;const s=j((e.x-i.x)*Math.cos(e.angle)+(e.y-i.y)*Math.sin(e.angle))/Ls,r=Math.atan2(Math.sin(i.angle-e.angle),Math.cos(i.angle-e.angle));return i.run.x=(i.run.x+s)%9e3,i.run.y=(i.run.y+s)%9e3,i.run.z+=(ct(s>.005?r*3.8/s:0,-.5,.5)-i.run.z)*(1-Math.exp(-n*7)),i.up.lerp(this.land.slope(j(e.x),j(e.y),this.v,2),1-Math.exp(-n*7)).normalize(),i.x=e.x,i.y=e.y,i.angle=e.angle,i}drawStations(t,e,n){for(const i of Fn.stations){const s=this.store.get(tf(t.state.players[i.team].faction));if(!s||!Fn.knows(t.getVisionTeam(),i,e(i.team)||n(i.x,i.y)))continue;const[r,o]=[j(i.x),j(i.y)];let c=-1/0;for(let l=0;l<9;l++)c=Math.max(c,this.land.height(r+(l%3-1)*5,o+(Math.floor(l/3)-1)*5));this.stand(r,c+.02-(1-i.shown)*s.height*mo,o,-Math.PI/4,mo),this.crowd.put(s,this.m,mo,{tint:i1},58,58)}}drawFireTrucks(t,e,n,i,s,r){var c;this.fx.jets.length=0,this.drawStations(t,i,s);let o=0;for(const l of Fn.trucks){const h=this.roll(`f${l.id}`,l,e);if(!(i(l.team)||s(l.x,l.y)))continue;const u=this.store.get("firetruck");if(!u)break;const[d,f]=[j(l.x),j(l.y)],g=this.stand(d,this.land.height(d,f),f,-l.angle,Ls,h.up),v=l.mode==="spraying"&&l.target!==null?this.fireAt(l.target):null,m=sd(this.cannons.get(l.id)??0,v?l.angle-Math.atan2(v.z-f,v.x-d):0,e*1.7);this.cannons.set(l.id,m),this.crowd.put(u,g,Ls,{tint:r(l.team),run:h.run,turret:m});const p=(c=u.shapes.find(_=>_.part==="turret"))==null?void 0:c.at;if(v&&p&&Math.abs(Oe(l.angle-Math.atan2(v.z-f,v.x-d)-m))<.1){const _=e1.clone().applyAxisAngle(vo,m).add(p).applyMatrix4(g),M=new R(Math.sin(n*1.3+l.id)*.9,Math.sin(n*.9)*.4,Math.cos(n*1.1+l.id)*.9);this.fx.jets.push({from:_,to:v.clone().add(M)})}if(!(l.mode!=="out"&&l.mode!=="spraying")){l.mode==="out"&&this.sirens.push({id:-l.id,kind:"fire",at:new R(d,this.land.height(d,f)+2.6,f)});for(const[_,M]of n1.entries()){const x=Math.max(0,Math.sin(n*11+l.id+_*Math.PI));if(x<.05)continue;const T=this.sprite(this.truckLamps,o++,"glow");T.position.copy(this.v.copy(M).applyMatrix4(g)),T.scale.setScalar(.5+1.6*x)}}}this.hideFrom(this.truckLamps,o)}stand(t,e,n,i,s,r){return this.q.setFromAxisAngle(vo,i),r&&this.q.premultiply(new nn().setFromUnitVectors(vo,r)),this.m.compose(new R(t,e,n),this.q,this.one.setScalar(s))}drawCrew(t,e,n){const[i,s]=[j(t.x),j(t.y)],[r,o]=[Math.cos(t.angle)*tu,Math.sin(t.angle)*tu],c=this.store.get(Jc("s_medic",n));if(c&&t.medics>.5)for(const[u,d,f]of[[-1,t.back,0],[1,t.front,.5]]){const[g,v]=[i+r*u,s+o*u],m=j(t.walked)/r1+f,p=t.walking?`run${Math.floor((m-Math.floor(m))*8)%8}`:t.height<.5?"kneel":"idle";this.crowd.man(c,p,this.stand(g,this.land.height(g,v),v,-d,go),e)}const l=this.store.get("s_stretcher");if(!l||t.stretcher<.3)return;const h=(this.land.height(i-r,s-o)+this.land.height(i+r,s+o))/2;this.crowd.man(l,t.loaded?"full":"idle",this.stand(i,h-(1-t.height)*s1,s,-t.angle,go),e)}drawWounded(t,e,n,i,s,r){let o=0;for(const c of this.bodies.keys())js.waiting.some(l=>l.id===c)||this.bodies.delete(c);for(const c of js.waiting){if(!n(c.team)||e-c.fellAt<.3)continue;let l=this.bodies.get(c.id);if(!l){const[m,p]=[j(c.x),j(c.y)];this.bodies.set(c.id,l=this.body(m,p)??{x:m,z:p,heading:c.id*2.4})}const{x:h,z:u}=l,d=this.land.height(h,u),{faction:f}=t.state.players[c.team],g=this.store.get(r({defId:c.defId,faction:f}));g&&this.crowd.man(g,"fall1",this.stand(h,d,u,l.heading,go),s(c.team));const v=this.sprite(this.crosses,o++,"cross",f);v.position.set(h,d+2.3+.1*Math.sin(e*3+c.id),u),v.scale.setScalar(ct(v.position.distanceTo(i)*.03,.8,4))}this.hideFrom(this.crosses,o)}drawAnimals(t,e,n,i){const[s,r,o]=[n.x*Kt,n.z*Kt,620];Qc.wildlife.update(t.state,this.land.props,{minX:s-o,maxX:s+o,minY:r-o,maxY:r+o},Zc.level,i);for(const c of Qc.wildlife.herds)for(const l of c.animals){if(!i(l.x,l.y))continue;const h=this.store.get(l.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(l);u||this.legs.set(l,u={x:l.x,y:l.y,phase:l.phase});const d=l.mode==="run"||l.mode==="walk"&&l.time>=0,f=l.mode==="run"||l.kind!=="camel",g=ef[l.kind],v=j(Math.hypot(l.x-u.x,l.y-u.y))/((f?g.trotCycle:g.walkCycle)*eu);u.phase=(u.phase+Math.min(v,a1*e))%1,u.x=l.x,u.y=l.y;const m=d?f?nf+Math.floor(u.phase*5)*2:Math.floor(u.phase*sf):c1(rf(l)),[p,_]=[j(l.x),j(l.y)],M=eu*Math.min(1,.4+l.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(p,this.land.height(p,_),_,-l.angle,M),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:i,tileSize:s}=e.map,r=t.getVisionTeam(),o=af(e,r),c=t.isFullVisionActive(),l=e.mines.filter(d=>c||((o==null?void 0:o[d.ty*n+d.tx])??0)>tl).slice(0,nu);l.length&&!this.mines.length&&this.buildMines();for(const[d,f]of l.entries()){const[g,v]=[j((f.tx+.5)*s),j((f.ty+.5)*s)];this.stand(g,this.land.height(g,v),v,.6,1,this.land.slope(g,v,this.v,1));const m=f.team===r||t.areAllies(r,f.team)||c&&e.isObserver,p=e.players[f.team];for(const _ of this.mines)_.setMatrixAt(d,this.m);this.mines[2].setColorAt(d,new Dt(m?p.color??of[p.faction].color:"#dc2626"))}for(const d of this.mines)d.count=l.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0,u=0;if(o){const d=f=>o[f]===tl;for(let f=0;f<n*i&&h<iu;f++){if(!d(f))continue;const[g,v]=[f%n,Math.floor(f/n)],[m,p]=[j((g+.5)*s),j((v+.5)*s)];if(this.danger??(this.danger=this.buildDanger(j(s))),this.stand(m,this.land.height(m,p)+.12,p,0,1,this.land.slope(m,p,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%Ks!==Ks/2||v%Ks!==Ks/2)continue;const _=this.sprite(this.signs,u++,"sign");_.position.set(j(g*s),this.land.height(j(g*s),j(v*s))+1.7,j(v*s)),_.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const i=new Le(e,new be({color:n,side:ze}),nu);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.scene.add(i),this.mines.push(i)};t(new rs(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new De(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new qe(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new rn(cf(0));e.colorSpace=Me;const n=new Le(new qe(t,t).rotateX(-Math.PI/2),new Be({map:e,transparent:!0,depthWrite:!1,opacity:.8}),iu);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,i="pakistan"){const s=`${n}_${i}`;let r=this.art.get(s);if(!r){const c=new rn(n==="sign"?lf():n==="glow"?el.glow():el.cross(i));c.colorSpace=Me,r=new Yu({map:c,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(r.blending=Ji),this.art.set(s,r)}let o=t[e];return o||(o=t[e]=new Wp(r),this.scene.add(o)),o.material=r,o.visible=!0,o}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,i;for(const s of this.art.values())(e=s.map)==null||e.dispose(),s.dispose();const t=this.danger;(i=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||i.dispose()}}const vo=new R(0,1,0);function c1(a){return a<=uf+1?22:a<27?25:28}const Kn=1.1,Nr=1.04,kr=8,su=2.28,l1=.24*6,ru=[[-1.08,-.58],[1.08,.5]],au=[[0,0]],xo=14,ou=4,_o=16,Mo=48,yo=18,Or=4,cu=new R(0,1,0),Us=new R(.1,.3,1.02);function h1(){const a=new Mi,t=new be({color:"#23241f"}),e=new be({color:"#4a4d33"}),n=(i,s,r,o,c=0)=>{const l=new Qt(i.translate(Us.x+r,Us.y+o,Us.z+c),s);l.castShadow=!0,a.add(l)};return n(new De(.42,.13,.09),t,-.12,0),n(new rs(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new De(.16,.05,.05),t,-.4,-.02),n(new De(.2,.16,.12),e,-.1,-.03,.11),n(new De(.05,.3,.05),t,-.1,-.2),n(new De(.06,.05,.4),t,-.1,-.33,-.18),a.matrixAutoUpdate=!1,a.visible=!1,a}const lu=3.2,$n=(a,t)=>a.shapes.some(e=>e.part===t),u1=["cobra_atgm_jeep","bofors_flak_truck","technical","zpu_truck","type63_mlrs"],hu=a=>u1.includes(a.defId),d1={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]},a_kj1:{size:4.5,at:[[10.1,.05,4.9],[9.4,.42,10.3]]},a_y5:{size:3.6,at:[[4.8,-.07,0]]},a_il38:{size:4.5,at:[[13.8,-.25,4.9],[12.8,.02,10.2]]},a_il14:{size:3.9,at:[[7.12,-.55,4]]},a_sunderland:{size:3.9,at:[[7.94,2,3.9],[7.24,2.25,8.2]]},a_otter:{size:3.3,at:[[5.1,-.13,0]]},a_dakota:{size:3.5,at:[[6.62,-.55,2.85]]}},uu=48,wo=48,zr=a=>a.tier===3&&!!a.defId&&mf(a.defId),f1=2.75;function p1(){const a=document.createElement("canvas");a.width=a.height=128;const t=a.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[i,s]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${s})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-i,n*Math.PI/2+i),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new rn(a);return e.colorSpace=Me,e}class m1{constructor(t,e,n,i,s,r,o){S(this,"seen",new Map);S(this,"houses",new Map);S(this,"hearths",new WeakMap);S(this,"flights",new Map);S(this,"rattle",0);S(this,"hulks",new Map);S(this,"fallen",[]);S(this,"visitors",[]);S(this,"rubble",[]);S(this,"frameNo",0);S(this,"tints",new Map);S(this,"crates",[]);S(this,"chutes");S(this,"loads");S(this,"loadCount",0);S(this,"trenches");S(this,"jeepGun",h1());S(this,"propellers");S(this,"heights",new Map);S(this,"falling",new Map);S(this,"planeNear",null);S(this,"bystanders");S(this,"m",new Ct);S(this,"m2",new Ct);S(this,"q",new nn);S(this,"q2",new nn);S(this,"stand",new Yt);S(this,"v",new R);S(this,"w",new R);S(this,"one",new R(1,1,1));S(this,"riding",null);S(this,"hideRidden",!1);S(this,"onShot",null);S(this,"onImpact",null);S(this,"eye",new R);this.scene=e,this.land=n,this.store=i,this.crowd=s,this.fx=r,this.ears=o,this.chutes=new Le(new Xs(3.2,14,6,0,Math.PI*2,0,1.25),new be({color:"#c9c7a8",side:2}),40),this.loads=new Le(Yr().setAttribute("lode",new sn(new Float32Array(wo*2),2)),fc(!1),wo),this.trenches=new P_(e,n,t),this.propellers=new Le(new qe(1,1).rotateY(Math.PI/2),new Be({map:p1(),transparent:!0,depthWrite:!1,side:2}),uu);for(const c of[this.chutes,this.propellers,this.loads])c.count=0,c.frustumCulled=!1,c.receiveShadow=!0,e.add(c);e.add(this.jeepGun),this.bystanders=new o1(e,n,i,s,(c,l)=>this.takeFallen(c,l),r,c=>this.fireAt(c))}tint(t,e){var s;const n=((s=t.state.players[e])==null?void 0:s.color)??"#8a8a7a";let i=this.tints.get(n);return i||this.tints.set(n,i=pd(n)),i}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!df(e,n)}frame(t,e){this.frameNo++,Fn.van=_e,Fn.update(t.state),this.takeEvents(t),this.trenches.update(t),this.loadCount=0;for(const n of t.state.units)this.shows(t,n)&&this.drawUnit(t,n,e);this.loads.count=this.loadCount,this.loadCount&&(this.loads.instanceMatrix.needsUpdate=this.loads.geometry.attributes.lode.needsUpdate=!0),this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,n=>this.tint(t,n),Is);for(const n of t.state.smokeClouds??[]){if(Math.random()>e*9)continue;const[i,s]=[j(n.x)+F(-.7,.7)*j(n.radius),j(n.y)+F(-.7,.7)*j(n.radius)];this.fx.puff("puffw",this.v.set(i,this.land.height(i,s)+1.4,s),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear(),this.falling.clear()}drawUnit(t,e,n){const i=Is(e),[s,r]=[j(e.x),j(e.y)];let o=this.seen.get(e.id);(!o||Math.hypot(o.at.x-s,o.at.z-r)>12)&&(o={id:e.id,unit:e,x:s,y:this.land.height(s,r),z:r,heading:-e.angle,up:this.land.slope(s,r,new R),speed:0,run:new R(F(0,5),F(0,5),0),turret:Oe(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,wet:!1,wake:0,noise:0,at:{x:s,z:r},out:{x:0,z:0,speed:0},model:i,man:i.startsWith("s_"),matrix:new Ct,frame:0,alt:0,dug:0},this.seen.set(e.id,o)),o.unit=e,o.frame=this.frameNo;const c=this.store.get(i);o.man?this.drawMen(t,e,o,c,s,r,n):this.drawVehicle(t,e,o,c,s,r,n)}drawMen(t,e,n,i,s,r,o){n.speed=Math.hypot(s-n.x,r-n.z),(n.wake-=n.speed)<0&&(n.wake=.95,n.wet=this.land.wet(s,r)>.02,n.wet&&this.fx.water.step(s+F(-.3,.3),r+F(-.3,.3))),n.x=s,n.z=r,n.heading=-e.angle;const c=Math.hypot(e.vx,e.vy)>4,l=this.trenches.place(s,r,n.heading,c,0,this.stand),h=o>0?1-Math.exp(-o*5):0;if(n.alt+=(((l==null?void 0:l.z)??0)-n.alt)*h,n.y=this.land.height(s,r)-n.alt,!i)return;const u=e.defId==="rifleman",d=this.tint(t,e.team),f=this.land.closed(s,r)?0:1;for(const[g,[v,m]]of(u?ru:au).entries()){let p=this.pose(e,c,g,u,i),[_,M]=[s+v*f,r+m*f];const x=l&&this.trenches.place(s,r,n.heading,c,u?g*2-1:0,this.stand);x?(n.dug=Math.min(1,n.dug+o*1.8),[_,M]=[_+(x.x-_)*n.dug,M+(x.y-M)*n.dug],c||(p=/fire$/.test(p)&&$n(i,"fire")?"fire":$n(i,"aim")?"aim":"idle")):n.dug=0;const T=n.heading-(p==="idle"?g*.7:0);this.m.makeRotationY(T).scale(this.w.setScalar(Nr)).setPosition(_,this.land.height(_,M)-n.alt-(c?0:.02),M),this.crowd.man(i,p,this.m,d)}}pose(t,e,n,i,s){var u;if(e&&t.recoil<.25){const d=t.walkPhase/(l1*su*Nr)+n*.5;return`run${Math.floor((d-Math.floor(d))*kr)%kr}`}const r=((u=ke[t.defId])==null?void 0:u.reloadTime)||1,o=ct(t.cooldown/r,0,1),c=t.cooldown<=0;if((t.stillFor??0)>=1&&$n(s,"prone"))return!c&&1-o<.3&&$n(s,"pronefire")?"pronefire":"prone";if(c)return"idle";const h=1-(i&&n===0?o>.5?o-.5:o+.5:o)<.25;return i&&n===1&&$n(s,"kneel")?h&&$n(s,"kneelfire")?"kneelfire":"kneel":h&&$n(s,"fire")?"fire":$n(s,"aim")?"aim":"idle"}drawVehicle(t,e,n,i,s,r,o){var f;const c=o>0?1-Math.exp(-o*16):0,l={x:n.x,z:n.z,heading:n.heading},h=e.driven,u=!!((f=ke[e.defId])!=null&&f.amphibious);if(OM(n.out,this.land,s,r,s-n.at.x,r-n.at.z,n.heading,h&&!u?h.gas:0,n.speed,o),n.at.x=s,n.at.z=r,n.x+=(s+n.out.x-n.x)*c,n.z+=(r+n.out.z-n.z)*c,n.heading+=Oe(-e.angle-n.heading)*c,n.y=this.land.under(n.x,n.z)-(u?ct(this.land.wet(n.x,n.z)-.45,0,.45):0),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,o>0?1-Math.exp(-o*7):0).normalize(),o>0){const g=(n.x-l.x)*Math.cos(n.heading)-(n.z-l.z)*Math.sin(n.heading),v=Oe(n.heading-l.heading);n.speed+=(g/o-n.speed)*(1-Math.exp(-o*9));const m=hu(e),p=m?0:v*1.4;n.run.x=(n.run.x+(g-p)/Kn)%9e3,n.run.y=(n.run.y+(g+p)/Kn)%9e3;const _=m&&Math.abs(n.speed)>.5?ct(v/o*2.6/n.speed,-.55,.55):0;n.run.z+=(_-n.run.z)*(1-Math.exp(-o*8));let M=Oe(-e.turretAngle+e.angle);if(h&&(n.out.x||n.out.z)){const[A,L]=[j(h.x),j(h.y)];Math.hypot(A-s,L-r)>8&&(M=Oe(M+Math.atan2(L-r,A-s)-Math.atan2(L-r-n.out.z,A-s-n.out.x)))}n.turret=sd(n.turret,M,Math.max(1.2,Math.abs(Oe(M-n.turret))*10)*o);const x=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(x-n.barrel)*(1-Math.exp(-o*6)),n.kick=Math.max(0,e.recoil||0),this.land.press(n.x,n.z);const T=this.fx.water.wade(n,o);T>0&&this.ears.splash(this.v.set(n.x,n.y,n.z),T),Math.abs(n.speed)>1.5&&!n.wet&&(n.dust-=o)<0&&(n.dust=.26,this.v.set(n.x-Math.cos(n.heading)*3.2,n.y+.6,n.z+Math.sin(n.heading)*3.2),t.state.weather==="monsoon"?this.fx.water.puddle(this.v,n.speed,n.heading):this.fx.puff("puffw",this.v,2.3,2.6,1.8,.5,.34))}if(this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,Kn),e.defId==="harvester"&&this.showLoad(t,e,n,o),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!i||e.id===this.riding&&this.hideRidden)return;const d=1-e.hp/e.maxHp;if(this.crowd.put(i,n.matrix,Kn,{tint:this.tint(t,e.team),burnt:Math.max(0,d-.4)*.5,turret:n.turret,barrel:n.barrel,kick:n.kick*.36,run:n.run}),d>.5&&d<=.65&&Math.random()<o*2&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*d),d>.65){const g=-.9*Kn,v=Fn.fires.get(e.id),m=(v&&(v.wet||v.out)?v.heat:1)*(e.id===this.riding?.35:1),p=d>.78?.5+(d-.78)*2.5:0;m>.1&&this.fx.tend(`u${e.id}`,this.v.set(n.x+Math.cos(n.heading)*g,n.y+1.7,n.z-Math.sin(n.heading)*g),p*m,(4+(d-.65)*12)*m)}}showLoad(t,e,n,i){var u;const{map:s}=t.state,r=Math.floor(e.y/s.tileSize)*s.width+Math.floor(e.x/s.tileSize),o=ct(e.oreCarried/(((u=ke[e.defId])==null?void 0:u.harvestCapacity)??700),0,1);if(o>0&&this.loadCount<wo){const d=this.loads.geometry.attributes.lode;this.loads.setMatrixAt(this.loadCount,this.m.makeScale(4.5,1.1+2.1*o,2.45).setPosition(-1.35,1.72+.4*o,0).premultiply(n.matrix)),d.setXY(this.loadCount++,.9,e.id%13)}if(e.order!=="harvest"||e.path.length>0||s.tiles[r]!=="ore"||s.oreAmount[r]<=0)return;const c=this.v.set(n.x,n.y,n.z).distanceTo(this.eye);if(c>170)return;const l=(d,f,g,v)=>v.set(d,f,g).applyMatrix4(n.matrix),h=c<70?1:.4;if(Math.random()<i*15*h){const d=F(-1.1,1.1),f=l(F(3.5,4),.5,d,this.v);this.fx.toss(f,l(F(-2.8,0),2.5,d*.6,this.w),F(1.15,1.35),Math.random()<.6)}Math.random()<i*5*h&&this.fx.toss(l(F(-3,0),2.7,1.2*(Math.random()<.5?1:-1),this.v),l(F(-3,0),.2,F(2,2.9)*Math.sign(Math.random()-.5),this.w),.75,Math.random()<.5),Math.random()<i*9*h&&this.fx.puff("puffe",l(F(2.6,4.6),.8,F(-1.7,1.7),this.v),F(2,3),F(2,3.2),1.9,.8,.6),Math.random()<i*3*h&&this.fx.puff("puffe",l(F(-2.6,-.5),2.9,F(-.8,.8),this.v),1.6,2.2,1.8,.7,.5)}throwAbout(t,e){const n=this.rattle,i=new He(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new Ct().makeRotationFromEuler(i).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,i,s,r,o){return this.q.setFromUnitVectors(cu,r),this.q2.setFromAxisAngle(cu,s),t.compose(this.w.set(e,n,i),this.q.multiply(this.q2),this.one.setScalar(o))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(i=>i.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n){const i=this.store.get(t.model);if(t.man||!i)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+((t.unit.stillFor??0)>=1&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const s=i.shapes.find(h=>h.part==="turret"),r=i.shapes.find(h=>h.part==="barrel"),o=r??s;if(!s||!o)return e.set(t.x,t.y+1.6,t.z);const c=g1(o);this.m.makeRotationY(t.turret).setPosition(s.at).premultiply(t.matrix);const l=r?this.m.multiply(new Ct().makeRotationZ(t.barrel).setPosition(r.at)):this.m;return e.copy(c).applyMatrix4(l),n==null||n.set(c.x-1,c.y,c.z).applyMatrix4(l).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,i;nl.update(t.state);for(const s of[...nl.list,...t.state.wrecks]){const r=this.hulks.get(s.id);if(r){r.last=this.frameNo,r.life=Math.max(ou,s.life);continue}const o=s.maxLife-s.life<1;let c=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-s.x,g.unit.y-s.y)<2&&(c=g);const l=!!((e=s.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),s.kept.team);if(!c&&!l&&!t.isPointInSight(s.x,s.y))continue;const[h,u]=[j(s.x)+((c==null?void 0:c.out.x)??0),j(s.y)+((c==null?void 0:c.out.z)??0)],d={seen:{x:h,z:u,heading:(c==null?void 0:c.heading)??-s.angle,model:(c==null?void 0:c.model)??this.guess(s),tint:c||s.kept?this.tint(t,(c==null?void 0:c.unit.team)??s.kept.team):new Yt(.3,.3,.25,0),turret:(c==null?void 0:c.turret)??.4},loose:null,last:this.frameNo,life:Math.max(ou,s.life),general:!!((n=s.kept)!=null&&n.general),known:l,kept:!!s.kept,burnt:o?0:Mo};if(this.hulks.set(s.id,d),c&&this.seen.delete(c.id),!o)continue;const f=new R(h,this.land.height(h,u),u);this.fx.destroy(f,(g,v)=>this.ears.explosion(g,v)),(i=this.store.get(d.seen.model))!=null&&i.shapes.some(g=>g.part==="barrel")&&(d.loose={y:0,v:F(12,16),turn:0,spin:F(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&Zs[t.kept.defId])return Zs[t.kept.defId];const e=Object.values(ke).find(n=>n.visualType===t.visualType&&Zs[n.id]);return Zs[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,i,s;for(const[r,o]of this.hulks){if(o.last!==this.frameNo){this.hulks.delete(r);continue}const{x:c,z:l,heading:h,model:u,tint:d,turret:f}=o.seen;if(!o.known&&!t.isPointInSight(c*Kt,l*Kt))continue;o.known=!0;const g=this.land.height(c,l);let v=null;const m=o.loose;if(m){if(!m.rests){m.v-=9.8*e,m.y+=m.v*e,m.turn+=m.spin*e,m.out+=e;const x=((i=(n=this.store.get(u))==null?void 0:n.shapes.find(A=>A.part==="turret"))==null?void 0:i.at.y)??1.4,T=m.out>1.35?.45-x:-.25;m.y<T?(m.rests=!0,m.y=T,this.fx.shake(this.v.set(c,g,l),1.1)):(m.trail-=e)<0&&m.out<2.4&&(m.trail=.05,this.fx.film("fire",this.v.set(c,g+1.6+m.y,l),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const _=m.rests?new He(.35,1,.22):new He(m.turn,0,m.turn*.5);v=new Ct().makeTranslation(m.side*m.out*.9,m.y,m.out*1.5);const M=(s=this.store.get(u))==null?void 0:s.shapes.find(x=>x.part==="turret");if(M){const x=M.at;v.multiply(new Ct().makeTranslation(x.x,x.y,x.z)).multiply(new Ct().makeRotationFromEuler(_)).multiply(new Ct().makeTranslation(-x.x,-x.y,-x.z))}}const p=this.store.get(u);p&&this.crowd.put(p,this.place(this.m.clone(),c,g,l,h,this.land.slope(c,l,this.v,2),Kn),Kn,{tint:d,burnt:1,turret:f,barrel:-.06,loose:v}),o.burnt+=e,o.burnt<Mo?this.fx.tend(`w${r}`,this.v.set(c,g+1.6,l),1.8*(1-.75*Lt(o.burnt,yo*.5,yo*1.6)),19-9*Lt(o.burnt,yo,Mo)):o.life>5&&this.fx.tend(`w${r}`,this.v.set(c,g+1.4,l),0,o.kept&&o.life<11?4:7)}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo||(this.seen.delete(n.id),!n.man||n.unit.hp>0))continue;const i=ff(n.unit,t.state);if(i){const r={x:j(i.x),z:j(i.y)},o=Math.max(.5,Math.hypot(r.x-n.x,r.z-n.z)-j(i.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(r.z-n.z),r.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:r,far:o});continue}const s=n.unit.defId==="rifleman"?ru:au;for(const[r,o]of s)this.fallen.push({x:n.x+r,z:n.z+o,heading:n.heading+F(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:e});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(i=>Math.hypot(i.x-t,i.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){const e=t.state.elapsedTime;this.visitors=this.visitors.filter(n=>e>=n.since&&(e-n.since)*lu<n.far);for(const n of this.visitors){const i=this.store.get(n.model),s=(e-n.since)*lu,[r,o]=[n.x+Math.cos(n.heading)*s,n.z-Math.sin(n.heading)*s];this.m.makeRotationY(n.heading).scale(this.w.setScalar(Nr)).setPosition(r,this.land.height(r,o),o),i&&this.crowd.man(i,`run${Math.floor(s/(su*Nr)*kr)%kr}`,this.m,n.tint)}this.fallen=this.fallen.filter(n=>e-n.since<xo&&e>=n.since);for(const n of this.fallen){const i=this.store.get(n.model);if(!i)continue;const s=e-n.since,r=this.land.height(n.x,n.z)-Lt(s,xo-3,xo)*.6-this.trenches.depth(n.x,n.z);this.m.makeRotationY(n.heading).setPosition(n.x,r,n.z),this.crowd.man(i,s<.22?"fall0":"fall1",this.m,n.tint)}}drawBuildings(t,e){for(const i of t.state.buildings)this.showsBuilding(t,i)&&this.drawBuilding(t,i,e);for(const i of t.getRememberedBuildings()){this.land.level(i.tileX,i.tileY,i.tileW,i.tileH);const s=this.store.get(il(i));if(!s)continue;const r=this.buildingScale(i);this.crowd.put(s,this.standBuilding(this.m,i,r),r,{tint:this.tint(t,i.team),turret:-i.turretAngle},58,58)}for(const[i,s]of this.houses){if(s.frame===this.frameNo||(this.houses.delete(i),s.b.hp>0))continue;const r=new R().setFromMatrixPosition(s.at);this.rubble.push({model:s.model,at:s.at.clone(),scale:s.scale,tint:s.tint,p:r,wide:5*s.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(r,(o,c)=>this.ears.explosion(o,c));for(let o=0;o<4;o++){const[c,l]=[r.x+F(-.75,.75)*4*s.scale,r.z+F(-.75,.75)*4*s.scale];this.fx.burn(new R(c,this.land.height(c,l),l),F(.9,1.6)*s.scale**.5,F(18,42),o<2?F(13,19):6)}}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(i=>n-i.since<_o&&n>=i.since);for(const i of this.rubble){const s=n-i.since,r=this.store.get(i.model),o=Lt(s,0,4.5)*.72+Lt(s,_o-4,_o)*.4;if(r&&(this.m.copy(i.at).multiply(new Ct().makeRotationZ(Lt(s,0,4)*.05)),this.m.elements[13]-=o*r.height*i.scale,this.crowd.put(r,this.m,i.scale,{tint:i.tint,burnt:.9},58,58)),s<3.6&&(i.next-=e)<0){i.next=.42;const c=this.v.set(i.p.x+F(-.8,.8)*i.wide,i.p.y+F(1,4),i.p.z+F(-.8,.8)*i.wide).clone();this.fx.film("blast",c,F(9,17)),this.fx.light(c,800),this.fx.scatter(c,12,9,!0),this.ears.explosion(c,1.8),this.fx.shake(c,1),Math.random()<.4&&this.fx.burn(c.setY(i.p.y+.6),F(1,1.8),F(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:zr(t)?2/3:1)}standBuilding(t,e,n,i=0){const[s,r]=[j(e.x),j(e.y)],o=(zr(e)?6:4)*n;let c=-1/0;for(let h=0;h<9;h++)c=Math.max(c,this.land.height(s+(h%3-1)*o,r+(Math.floor(h/3)-1)*o));const l=zr(e)?f1*n:0;return t.makeScale(n,n,n).setPosition(s+l,c+.02-i,r+l)}hearthsOf(t){let e=this.hearths.get(t);if(e)return e;e=[],this.hearths.set(t,e);const i=(t.shapes.find(h=>h.detail===0&&h.part==="hull")??t.shapes[0]).geometry.attributes.position,s=[];for(let h=0,u=Math.max(1,Math.floor(i.count/900));h<i.count;h+=u){const d=new R().fromBufferAttribute(i,h);d.y>.9&&s.push(d)}if(!s.length)return e;const r=s.map(h=>h.y).sort((h,u)=>h-u),o=r[Math.floor(r.length*.65)],c=s.filter(h=>h.y<=o&&h.y>o*.3);let l=c.reduce((h,u)=>u.y>h.y?u:h,c[0]);for(;l&&e.length<Or;){e.push(l);const h=u=>Math.min(...e.map(d=>d.distanceToSquared(u)));l=c.reduce((u,d)=>h(d)>h(u)?d:u,c[0])}return e}fireAt(t){var c;const e=this.seen.get(t);if(e)return new R(e.x,e.y+1.5,e.z);const n=this.houses.get(t),i=n&&this.store.get(n.model);if(!n||!i)return null;const s=this.hearthsOf(i),r=Math.ceil((((c=Fn.fires.get(t))==null?void 0:c.heat)??0)*Or),o=s[ct(r-1,0,s.length-1)];return o?o.clone().applyMatrix4(n.at):null}drawBuilding(t,e,n){const i=il(e),s=this.store.get(i);let r=this.houses.get(e.id);r||this.land.level(e.tileX,e.tileY,e.tileW,e.tileH),r||this.houses.set(e.id,r={b:e,model:i,at:new Ct,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),r.frame=this.frameNo,r.b=e,r.model=i,r.tint=this.tint(t,e.team),r.scale=this.buildingScale(e);const o=e.underConstruction?ct(e.constructionProgress??0,0,1):1;if(this.standBuilding(r.at,e,r.scale,s?(1-o)*s.height*r.scale*.94:0),!s)return;const c=1-e.hp/e.maxHp;this.crowd.put(s,r.at,r.scale,{tint:r.tint,burnt:e.underConstruction?0:Math.max(0,c-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const l=Fn.fires.get(e.id),h=(l==null?void 0:l.heat)??0,u=l?this.hearthsOf(s):[];for(let g=0;g<Math.min(u.length,Math.ceil(h*Or));g++){const v=ct(h*Or-g,0,1);this.fx.tend(`b${e.id}_${g}`,this.w.copy(u[g]).applyMatrix4(r.at),(.3+.5*v+.7*h)*r.scale**.5,g%2?0:(6+9*h)*r.scale**.5)}const d=this.v.set(j(e.x),r.at.elements[13],j(e.y));if((r.smoke-=n)>0)return;r.smoke=.35;const f=(zr(e)?6:4)*r.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",d.set(d.x+F(-1,1)*f,this.land.height(d.x,d.z)+.8,d.z+F(-1,1)*f),2.4,2.4,1.6,.7,.4);else if(l&&u.length){const g=this.w.copy(u[Math.floor(F(0,u.length))]).applyMatrix4(r.at);l.steam>.05?this.fx.puff("puffw",g,2,3.4,2,1.9,.2+.4*l.steam):h<.05&&c>.35&&this.fx.puff("puffk",g,1.4,5,3,2,.22)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(sl(e.owner===-1?null:e.faction))??this.store.get(sl(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(j(e.x),j(e.y),j(e.radius)*2)}drawShots(t,e){const{state:n}=t;for(const i of n.projectiles){let s=this.flights.get(i.id);if(!s){const c=t.isPointInSight(i.startX,i.startY)||t.isPointInSight(i.targetX,i.targetY);s=this.launch(t,i,c),this.flights.set(i.id,s)}s.frame=this.frameNo,s.p=i;const r=s.streak,o=Math.hypot(i.targetX-i.x,i.targetY-i.y);r.way=Math.max(r.way,ct(1-o/Math.max(1,o+Math.hypot(i.x-i.startX,i.y-i.startY)),0,.995)),i.targetEntityId!==null&&i.damageType!=="artillery"&&this.target(t,i,r.to),s.heard&&i.damageType!=="bullet"&&i.damageType!=="shell"&&(s.smoke-=e)<0&&(s.smoke=.03,i.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(r,r.way,this.v),.7,1.4,2.4,.3,.5))}for(const[i,s]of this.flights)s.frame!==this.frameNo&&(this.flights.delete(i),s.streak.way=1,s.heard&&this.land_(t,s))}target(t,e,n){let[i,s]=[j(e.targetX),j(e.targetY)],r=.1;if(e.targetPlaneId)r=38;else if(e.targetEntityId!==null){const o=this.seen.get(e.targetEntityId);o&&([i,s]=[i+o.out.x,s+o.out.z]),r=o?o.man?o.alt>.3?1.5:1:1.5:t.state.buildings.some(c=>c.id===e.targetEntityId)?2.6:.1}return n.set(i,this.land.height(i,s)+r,s)}launch(t,e,n){var u;const i=e._shooterId,s=i!==void 0?this.seen.get(i)??null:null,r=new R;if(s){const d=this.w;if(this.muzzle(s,r,d),e.damageType==="bullet"&&!s.man){const f=hu(s.unit)&&this.turretOf(s);f?r.copy(Us).setX(Us.x+.62).applyMatrix4(f):r.addScaledVector(d,-2.1).add(this.v.set(-d.z,0,d.x).multiplyScalar(.42))}}else{const[d,f]=[j(e.startX),j(e.startY)];r.set(d,this.land.height(d,f)+2.4,f)}const o=this.target(t,e,new R);e.damageType==="bullet"&&o.add(this.v.set(F(-.4,.4),F(-.4,.4),F(-.4,.4)));const c={from:r,to:o,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?r.distanceTo(o)*.24:r.distanceTo(o)*.012,after:0},l={p:e,streak:c,smoke:0,frame:this.frameNo,heard:n};if(!n)return l;this.fx.streaks.push(c);const h=s!==null&&s.id===this.riding;if(e.damageType==="bullet")this.fx.film("muzzle",r,h?.42:.9,.3),this.ears.rifle(r,h);else{const d=!(s!=null&&s.man);this.fx.film("muzzle",r,e.damageType==="atgm"&&d?2.6:d?5.4:2),this.fx.puff("puffw",r,d?2.4:1.4,2.2,2,.5,.5),this.fx.light(r,d?260:90),d&&e.damageType==="atgm"?this.ears.rocket(r,h):d?this.ears.cannon(r,h):this.ears.explosion(r,.7),this.fx.shake(r,d?.9:.3),d&&!h&&this.fx.puff("puffw",this.v.set(r.x,this.land.height(r.x,r.z)+.4,r.z),3,2,1.6,.4,.35)}return(u=this.onShot)==null||u.call(this,e,s,r),l}land_(t,e){var o,c;const{p:n,streak:i}=e,s=i.to;(o=this.onImpact)==null||o.call(this,n,s);const r=n.targetEntityId!==null&&!((c=this.seen.get(n.targetEntityId))!=null&&c.man)&&s.y-this.land.height(s.x,s.z)>.8;if(n.damageType==="bullet"){const l=ct(s.distanceTo(this.eye)/55,.8,2.6);if(r){this.fx.film("hit",s,1.3*l,.35);for(let h=0;h<3;h++)this.fx.spark(s)}else this.land.wet(s.x,s.z)>.05&&s.y<Ce+.4?this.fx.water.drop(s,.5*l):this.fx.film("dust",this.v.set(s.x,s.y+.3*l,s.z),1.5*l,.55);return}n.targetPlaneId?(this.fx.film("blast",s,7),this.ears.explosion(s,.9)):r&&n.damageType!=="artillery"?(this.fx.strike(s,7),this.ears.explosion(s,1.3)):(this.land.wet(s.x,s.z)>.05&&this.ears.splash(s,n.damageType==="artillery"?1.6:1),this.fx.burst(s.setY(this.land.height(s.x,s.z)),n.damageType==="artillery"),this.ears.explosion(s,n.damageType==="artillery"?2:1.5)),this.fx.shake(s,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*Lt(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;this.planeNear=null;for(const i of this.heights.keys())t.state.airstrikes.some(s=>s.id===i)||this.heights.delete(i);for(const[i,s]of this.falling)t.state.airstrikes.some(r=>r.id===i)||(this.falling.delete(i),!(this.land.wet(s.x,s.z)<=.05)&&(this.fx.water.hit(s,2.2),this.ears.splash(s,2)));for(const i of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),i.team)&&!t.isPointInSight(i.x,i.y))continue;const s=i.kind==="recon"||i.shotDownAs==="recon"?"recon":i.kind==="transport"||i.shotDownAs==="paradrop"?"transport":"strike",r=pf[i.faction][s],o=this.store.get(r),[c,l]=[j(i.x),j(i.y)],h=i.kind==="falling";h&&this.falling.set(i.id,new R(c,this.land.height(c,l),l));const u=t.state.elapsedTime+i.id*1.7,d=d1[r],f=this.land.height(c,l),g=this.heights.get(i.id)??f,v=h?f:g+(f-g)*(1-Math.exp(-e*.5));this.heights.set(i.id,v);const m=v+this.planeHeight(i)+(d&&!h?Math.sin(u*.7)*.9:0),p=d?Math.sin(u*.5)*.09:0;if(o){const _=h?-.45:0;this.m.makeRotationY(-i.angle).multiply(new Ct().makeRotationZ(_)).multiply(new Ct().makeRotationX(h?(i.fallTime??0)*2.2:p)).setPosition(c,m,l),this.crowd.put(o,this.m,1,{tint:this.tint(t,i.team),burnt:h?.5:0},150,40);for(const[M,x,T]of(d==null?void 0:d.at)??[])for(const A of T?[T,-T]:[0]){if(n>=uu)break;this.m2.makeRotationX(u*(h?5:17)+T).scale(this.w.setScalar(d.size)).setPosition(M,x,A).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}d&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(c,m,l))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(c,m,l),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[i,s]=[j(n.x),j(n.y)],r=this.land.height(i,s)+j(n.altitude)*1.6,o=Math.sin(n.swayPhase)*.16;this.m.makeRotationZ(o).setPosition(i,r+3.4,s),this.chutes.setMatrixAt(e++,this.m);const c=this.store.get(Is(n));this.m.makeRotationZ(o).setPosition(i,r,s),c&&this.crowd.man(c,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new Qt(new De(1.5,1.1,1.1),new be({color:new Dt("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,i]of this.crates.entries()){const s=e[n];if(i.visible=!!s&&t.isPointInSight(s.x,s.y),!s)continue;const[r,o]=[j(s.x),j(s.y)];i.position.set(r,this.land.height(r,o)+.55,o),i.rotation.y=s.id}}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.id===this.riding)continue;const i=Math.hypot(n.x-t.x,n.z-t.z);i<90&&(!e||i<e.far)&&(e={far:i,speed:Math.abs(n.speed)})}return e}}const du=new WeakMap;function g1(a){let t=du.get(a);if(!t){a.geometry.computeBoundingBox();const{min:e,max:n}=a.geometry.boundingBox;t=new R(n.x,a.part==="barrel"?0:(e.y+n.y)*.6,0),du.set(a,t)}return t}const v1=new R(-.35,1.98,.42),fu=5,x1=.015,So=90,_1=60,M1=17,pu=25,y1=16,Br=600,w1=1.5,S1=6,mu=new R(-.32,2.62,-.36),b1=()=>window.innerWidth<window.innerHeight?-.02:window.innerHeight<=520?-.26:-.09,E1=new Yt(1,1,1,0),gu=new R(0,1,0),vu=330,T1=1.5,A1=2.2,xu=30,_u=3,R1=.05,C1=.125,P1=1.5,L1=.25,D1=6e4,I1=12,U1=15,Mu=1.7,Pe=a=>`<kbd>${a}</kbd>`,_c="cobra_atgm_jeep",Mc={[_c]:{it:"Jeep",gun:"Launcher",fire:"Fire a missile"},technical:{it:"Truck",gun:"Gun",fire:"Fire the gun"},zpu_truck:{it:"Truck",gun:"Gun",fire:"Fire the gun"},type63_mlrs:{it:"Truck",gun:"Launcher",fire:"Fire the rockets"},delta_mortar_carrier:{it:"Carrier",gun:"Mortar",fire:"Fire the mortar"}},Hr=(a,t="")=>{const e=Mc[t];return e?a.replace(/Fire the cannon/,e.fire).replace(/cannon/g,e.gun.toLowerCase()).replace(/Cannon/g,e.gun).replace(/^Tank$/,e.it):a},F1=[["","Press car","car"],["","Tank","tank"],[`${Pe("↑")} ${Pe("↓")}`,"Drive forward and back","both"],[`${Pe("←")} ${Pe("→")}`,"Turn left and right","both"],["","(W A S D do the same)","both"],["Move the mouse","Move the cannon","tank"],[`Left click, ${Pe("Space")}`,"Fire the cannon","tank"],["Right click","Lock the cannon on an enemy, or let go","tank"],["Hold right click","Look around, the cannon stays","tank"],[Pe("F"),"Fire the machine gun (hold)","tank"],[Pe("X"),"Turn the cannon to the front","tank"],[Pe("Shift"),"Gun sight, closer view","tank"],["Drag the mouse","Look around","car"],["Click the small map","The car drives there by itself","car"],[Pe("C"),"Camera: zoom in, follow a unit","car"],["","Command","both"],["Click your troops","Select them (Shift: add more)","car"],[`${Pe("1")} ${Pe("2")}`,"Select all tanks, all soldiers","both"],["Click the ground","Send them there","car"],["Click an enemy","Attack it","car"],[Pe("E"),"Send them where you aim","tank"],["","View","both"],[Pe("V"),"Inside or from behind","both"],["Mouse wheel","Zoom","both"],[Pe("H"),"Hide or show all buttons","both"],[Pe("F9"),"Pictures per second","both"],[`${Pe("Esc")} ${Pe("Esc")}`,"Back to the map","both"]];class z1{constructor(t){S(this,"root",null);S(this,"renderer");S(this,"scene");S(this,"cam");S(this,"sun");S(this,"land");S(this,"store");S(this,"crowd");S(this,"fx");S(this,"ears");S(this,"war");S(this,"car");S(this,"map");S(this,"cabin",null);S(this,"marks");S(this,"sim",null);S(this,"ready",!1);S(this,"ride",{kind:"car"});S(this,"seat","in");S(this,"yaw",0);S(this,"yawTo",0);S(this,"pitch",-.08);S(this,"pitchTo",-.08);S(this,"fov",66);S(this,"fovTo",66);S(this,"closeUp",!1);S(this,"keys",new Set);S(this,"touch",null);S(this,"packUp",0);S(this,"trigger",!1);S(this,"pointer",{x:0,y:0,id:-1,moved:0,down:!1});S(this,"held",!1);S(this,"gun",{fire:!1,mg:!1});S(this,"driving",!1);S(this,"lastDrive","");S(this,"lastWheel","");S(this,"driveAt",0);S(this,"sight",{p:new R,target:null});S(this,"locked",null);S(this,"glance",null);S(this,"bumps",0);S(this,"filming",!1);S(this,"follows",null);S(this,"hull",0);S(this,"loose",!1);S(this,"cursor",null);S(this,"kick",0);S(this,"health",{id:-1,hp:0});S(this,"plates",[]);S(this,"baseNames",[]);S(this,"backPlates",[]);S(this,"weather");S(this,"clouds",null);S(this,"dip",0);S(this,"wasSpeed",0);S(this,"bars");S(this,"points");S(this,"shade",new Dt);S(this,"clear",new Map);S(this,"lostSince",0);S(this,"backs",new Map);S(this,"lastTime",0);S(this,"clock",0);S(this,"ratio",1);S(this,"pacer");S(this,"pacedAt",0);S(this,"pacedFor",vn.mode);S(this,"gpu");S(this,"noteUntil",0);S(this,"endedAt",0);S(this,"resting",!1);S(this,"glide",1);S(this,"leaving",!1);S(this,"visit",0);S(this,"byMap",!1);S(this,"from",{at:new R,turn:new nn,fov:66,x:0,z:0});S(this,"fell",null);S(this,"escAt",-99);S(this,"lockTries",0);S(this,"showKeys",!0);S(this,"ray",new Ju);S(this,"v",new R);S(this,"m",new Ct);S(this,"stop",new AbortController);S(this,"fps",60);S(this,"finishes",!1);S(this,"finish",null);S(this,"grass",null);S(this,"onTrial",!1);S(this,"warm",!1);S(this,"crawls",0);S(this,"tooSlow",!1);S(this,"flags",[]);S(this,"plateArt",[!1,!0].map(t=>{const e=new rn(Rf(6,t));return e.colorSpace=Me,e}));S(this,"bigMap",null);this.host=t}get isOpen(){return this.root!==null}get isReady(){return this.ready}get isAwake(){return this.ready&&!this.resting}get showsMap(){return this.byMap&&this.glide<.6}shows(t){return!this.root||this.sim===t}moveTo(t){var e;this.root&&(this.sim=t,this.lastTime=t.state.elapsedTime,(e=this.land)==null||e.moveTo(t.state),this.locked&&(this.locked=t.findEntityById(this.locked.id)??null),this.lastDrive="")}async open(t,e=null){this.sim=t;const n=document.createElement("div");n.id="view3d",n.innerHTML=`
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
      <div class="v-news" role="status" hidden></div>
      <div class="v-load"><h2>${this.onTrial?"Speed test":"Going to the front"}</h2><p>${this.onTrial?"Loading a battlefield, then drawing it at every level":"Loading the battlefield in 3D"}</p><div class="v-meter"><i style="transform:scaleX(0)"></i></div></div>`,document.body.appendChild(n),this.root=n;const i=this.$(".v-picture");IM(),this.renderer=new qx({canvas:i,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Au,this.gpu=new gf(this.renderer.getContext()),this.marks=this.$(".v-marks").getContext("2d"),this.scene=new Vp,this.cam=new en(66,1,.12,1700),this.sun=new om,this.weather=new c_(t.state.weather,this.scene,this.sun,t.state.map.theme),this.scene.fog=new Lc(si,this.weather.density),this.clouds=zc.for(t.state,this.scene),Object.assign(this.sun.shadow.camera,{near:10,far:330}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.store=new CM,this.crowd=new r_(this.scene),this.land=new V_(this.scene,this.store,t.state),this.fx=new Q_(this.scene,this.land),this.ears=new DM,this.war=new m1(t,this.scene,this.land,this.store,this.crowd,this.fx,this.ears),this.car=new XM(this.land),Vr.use(t.state,this.land.scenery);const s=new ae;s.setAttribute("position",new Xt([-10,12,0,0,-3,0,10,12,0,-7,10,.3,0,0,.3,7,10,.3],3)),s.setAttribute("color",new Xt([...Array(3).fill([.01,.015,.005]),...Array(3).fill([.33,.76,.045])].flat(),3)),this.bars=new Le(new qe(1,1),new Be({fog:!1,toneMapped:!1}),Br),this.points=new Le(s,new Be({vertexColors:!0,fog:!1,toneMapped:!1,side:ze}),Br);for(const l of[this.bars,this.points])l.frustumCulled=!1,l.count=0,this.scene.add(l);this.map=new ld(this.$(".v-map")),this.listen(n,i),Fs()&&this.listenToFingers(n,i),this.startPacing();const r=[this.fx.build(this.store),this.land.build(),...vf(t,l=>t.isBuildingInSight(l)).map(l=>this.store.load(l))];let o=0;const c=n.querySelector(".v-load .v-meter i");await Promise.all(r.map(l=>l.then(()=>void(c.style.transform=`scaleX(${++o/r.length})`)))),this.root&&(this.fitCabin(),this.useStep(),!this.onTrial&&(!this.touch&&vn.mode==="auto"&&ga()===null&&await this.findStep(t,e),this.root&&(this.ready=!0,n.querySelector(".v-load").remove(),this.enter(e),this.loadRest(t))))}resume(t){!this.ready||!this.resting||(clearTimeout(this.packUp),this.resting=!1,this.root.hidden=!1,this.ears.wake(),this.war.forget(),this.resize(),this.enter(t))}enter(t){const e=this.sim;this.visit++,this.lastTime=e.state.elapsedTime,this.keys.clear(),this.glide=0,this.byMap=!0,this.leaving=!1,this.fell=null,this.escAt=-99,this.root.classList.remove("clean","drags","leaves"),this.ride={kind:"car"},this.sitInCar(),this.readVan(),this.car.settle();const n=t===null?null:e.state.units.find(i=>i.id===t);if(n){if(this.war.frame(e,0),this.canBoard(n))return this.board(n);va(n)&&this.boardOnceLoaded(n)}this.note(n?va(n)?`The ${ke[n.defId].shortName} is still loading. You get in as soon as it is there.`:`Nobody can get into the ${ke[n.defId].shortName}. You sit in the press car.`:this.touch?"You sit in the press car. Nobody shoots at you here. The left thumb drives. Move a finger over the picture to look around.":"You sit in the press car. Nobody shoots at you here. Press C or the Camera button to film.",8e3),this.refresh()}async boardOnceLoaded(t){const e=this.visit;await this.store.load(Is(t)),!(!this.root||this.visit!==e||this.leaving||this.resting||this.ride.kind!=="car")&&(this.canBoard(t)?this.board(t):this.note(`The ${ke[t.defId].shortName} could not be loaded. You sit in the press car.`,8e3))}leave(){var n,i,s;if(this.leaving)return;const{x:t,z:e}=((n=this.fell)==null?void 0:n.at)??this.ridden??this.car;this.leaving=!0,(i=this.bigMap)==null||i.close(),(s=this.touch)==null||s.release(),this.fell=null,this.leaveDriving(),this.freeMouse(),this.note(""),this.glide=1,this.byMap=!0,this.from.at.copy(this.cam.position),this.from.turn.copy(this.cam.quaternion),this.from.fov=this.cam.fov,this.from.x=t,this.from.z=e,this.host.left({x:t*Kt,y:e*Kt})}rest(){this.leaveUnit(),this.film(!1),this.note(""),this.ears.rest(),_e.byHand=!1,this.resting=!0,this.root.hidden=!0,this.root.classList.remove("leaves"),this.tooSlow?(xa.switchOff("slow"),this.close()):this.touch&&(this.packUp=window.setTimeout(()=>this.close(),D1))}readVan(){const{car:t}=this;t.x=j(_e.x),t.z=j(_e.y),t.heading=-_e.angle,t.speed=j(_e.speed)}driveCar(t,e){const n=this.wheel();(n.gas||n.turn)&&_e.halt();const i=this.ride.kind==="car"&&!_e.underWay;if(_e.byHand=i,!i){this.readVan(),this.car.roll(t);return}this.car.drive(n,t,e,this.war),_e.x=this.car.x*Kt,_e.y=this.car.z*Kt,_e.angle=-this.car.heading,_e.speed=this.car.speed*Kt}async loadRest(t){if(!this.touch)for(const e of xf(t)){if(!this.root)return;await this.store.load(e)}}step(t){this.frame(t)}fitCabin(){var r,o;const{players:t,localPlayerId:e}=this.sim.state,n=e_((r=t[e])==null?void 0:r.faction),i=this.store.get("cabin");i&&(this.cabin=new i_(this.scene,i,n));const s=n&&((o=this.store.get("press"))==null?void 0:o.shapes.find(c=>c.part==="crew"));s&&(s.geometry=n_(s.geometry))}close(){var e,n,i,s,r,o,c,l,h;if(!this.root)return;clearTimeout(this.packUp);const t=this.ready&&!this.resting?{x:this.cam.position.x*Kt,y:this.cam.position.z*Kt}:null;this.leaveUnit(),this.freeMouse(),_e.byHand=!1,this.stop.abort(),(e=this.ears)==null||e.dispose(),(n=this.crowd)==null||n.dispose(),(i=this.store)==null||i.dispose(),(s=this.clouds)==null||s.dispose(),this.clouds=null,(r=this.scene)==null||r.traverse(u=>{const d=u;if(d.isMesh){d.geometry.dispose();for(const f of[d.material].flat())f.dispose()}});for(const u of this.plateArt)u.dispose();for(const u of this.baseNames)(o=u.material.map)==null||o.dispose();(c=this.finish)==null||c.dispose(),this.finish=this.grass=null,(l=this.renderer)==null||l.dispose(),(h=this.renderer)==null||h.forceContextLoss(),this.root.remove(),this.root=null,this.touch=this.bigMap=null,this.ready=!1,this.sim=null,this.resting=!1,t&&this.host.left(t)}$(t){return this.root.querySelector(t)}resize(){if(!this.root)return;const[t,e]=[window.innerWidth,window.innerHeight];this.ratio=_f(Js[this.pacer.step],window.devicePixelRatio||1,t,e),this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1);const n=Math.min(2,window.devicePixelRatio||1);this.marks.canvas.width=t*n,this.marks.canvas.height=e*n,this.marks.setTransform(n,0,0,n,0,0),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}frame(t){var o,c;const{sim:e}=this;if(!this.root||!this.isAwake||!e)return;const n=ct(e.state.elapsedTime-this.lastTime,0,.25);this.lastTime=e.state.elapsedTime,this.clock+=t;const i=n>0?1:0;this.pace(),this.driveCar(t*i,e),this.land.press(this.car.x,this.car.z);const s=this.fx.water.wade(this.car,t*i);s>0&&this.ears.splash(this.v.set(this.car.x,this.land.height(this.car.x,this.car.z),this.car.z),s),!this.leaving&&this.ride.kind==="unit"&&!e.state.units.some(l=>l.id===this.ride.id&&l.hp>0)&&this.lostTank(),this.war.riding=this.ride.kind==="unit"?this.ride.id:null,this.feelHits(t),this.cam.updateMatrixWorld(),this.crowd.begin(this.cam,window.innerHeight*this.ratio),this.war.eye.setFromMatrixPosition(this.cam.matrixWorld),this.war.frame(e,n),this.land.frame(this.crowd,this.weather.density,this.cam.position,t),this.growGrass(),this.drawCar(t*i),this.crowd.end(),this.fx.frame(t,i,this.cam,this.clock,this.weather.density),this.moveCamera(t),this.aim(),this.steerUnit(),this.listenIn(t,i),this.lightUp();const r=this.ride.kind==="car"&&this.seat==="in"&&!this.fell&&this.glide>=1?2.4:0;this.weather.frame(t*i,this.cam,r)&&this.ears.thunder(),(o=this.clouds)==null||o.frame(e.state,this.cam,this.land.height(this.cam.position.x,this.cam.position.z)),this.placePlates(e),this.placeNames(e),this.drawBars(e),this.gpu.time(()=>this.draw()),this.drawMarks(e),((c=this.bigMap)!=null&&c.isOpen?this.bigMap:this.map).frame(e,this.war,this.cam,t),this.tellFacts(e),this.tellEdge(),this.noteUntil&&this.clock>this.noteUntil&&this.note(""),e.state.status!=="playing"&&(this.endedAt||(this.endedAt=this.clock),this.clock-this.endedAt>5&&this.leave()),this.leaving&&this.glide<=0&&this.rest()}feelHits(t){const{war:e,health:n}=this;e.rattle*=Math.exp(-t*1.9);const i=this.ridden;if(!i)return;const{id:s,hp:r,maxHp:o}=i.unit,c=n.id===s?n.hp-r:0;if(this.health={id:s,hp:r},c<o*x1)return;const l=r/c,h=l<=1?1:l<=2||r<o*.15?.75:.2;if(e.rattle=Math.max(e.rattle,h),h<.5)return;const u=new R(i.x,i.y+1.8,i.z);this.fx.scatter(u,14,7,!0);for(let d=0;d<8;d++)this.fx.spark(u);this.ears.explosion(u,1+h)}growGrass(t){var n;const e=Js[this.pacer.step].rich??0;e&&(this.grass??(this.grass=new dM(this.scene,this.land.meadow))),(n=this.grass)==null||n.frame(this.cam,e,t)}draw(){const{renderer:t,scene:e,cam:n}=this,{width:i,height:s}=t.domElement;if(this.finish&&!(this.finishes&&this.finish.fits(i,s))&&(this.finish.dispose(),this.finish=null),!this.finishes)return t.render(e,n);this.finish??(this.finish=new Hh(t,i,s)),this.finish.render(e,n,this.weather.density)}get drawn(){const{ms:t}=this.gpu;return`${Mf(vn.mode,Js[this.pacer.step].name)}${t===null?"":` | GPU ${t.toFixed(1)}ms`}`}async findStep(t,e){const n=t.state.units.find(s=>s.id===e)??t.state.buildings.find(s=>s.team===t.state.localPlayerId)??t.state.units[0],i=await yf(s=>this.timed(t,s,j((n==null?void 0:n.x)??0),j((n==null?void 0:n.y)??0)));this.root&&(wf(i),rl(i.step),this.pacer=new _a(vn.mode,i.step),this.useStep())}async trial(t){if(this.onTrial=!0,await this.open(t),!this.root)throw new Error("closed");const{x:e,y:n}=t.state.units.at(-1),i=new R;for(const[o,c]of[[14,-20],[22,6],[34,-8]])this.fx.burn(i.set(j(e)+o,this.land.height(j(e)+o,j(n)+c),j(n)+c),2,60,9);this.survey(t,j(e)-45,j(n));for(let o=0;o<120;o++)this.fx.frame(1/30,1,this.cam,o/30,this.weather.density);const s=o=>this.timed(t,o,j(e)-45,j(n)),r=await(Fs()?Sf(s,Pf()):bf(s));if(!this.root||this.renderer.getContext().isContextLost())throw new Error("stopped");return r}survey(t,e,n){const{cam:i,crowd:s,land:r,war:o}=this;i.fov=66,i.updateProjectionMatrix(),i.position.set(e,r.height(e,n)+5,n),i.lookAt(r.width/2,r.height(e,n)+2,r.depth/2),i.updateMatrixWorld(),s.begin(i,window.innerHeight*this.ratio),o.eye.copy(i.position),o.frame(t,0),r.frame(s,this.weather.density,i.position,0),s.end(),this.lightUp()}async timed(t,e,n,i){if(!this.root)return 0;this.pacer.step=e,this.useStep(),this.survey(t,n,i),this.growGrass(400);const s=this.renderer.getContext(),r=new Uint8Array(4),o=()=>s.readPixels(0,0,1,1,s.RGBA,s.UNSIGNED_BYTE,r),c=()=>new Promise(g=>{const v=setTimeout(g,250);requestAnimationFrame(()=>(clearTimeout(v),g()))}),l=async(g,v)=>{o();const m=performance.now();let p=0;for(;this.root&&(p<v||performance.now()-m<g*1e3);p++)this.draw(),await c();return this.root&&o(),(performance.now()-m)/Math.max(1,p)},h=!this.warm;this.warm=!0,await l(this.onTrial?h?2:.6:h?.8:.2,2);const u=await l(this.onTrial?1:.4,3);if(!this.root||u>20)return u;const d=[],f=performance.now();for(;d.length<8||d.length<60&&performance.now()-f<250;){const g=performance.now();this.draw(),o(),d.push(performance.now()-g)}return d.sort((g,v)=>g-v),Math.min(u,d[d.length>>1])}startPacing(){this.pacedFor=vn.mode,this.pacer=this.touch?new _a(vn.mode,ga()??0,Ef(vn.mode),0):new _a(vn.mode,ga()),this.useStep()}pace(){const t=performance.now(),e=(t-this.pacedAt)/1e3;if(this.pacedAt=t,!(e>2)){if(this.fps+=(1/Math.max(e,.001)-this.fps)*.05,this.pacedFor!==vn.mode)return this.startPacing();this.glide<1||this.leaving||(this.touch&&this.pacer.step===0&&!this.tooSlow&&xa.mode!=="on"&&(this.crawls=this.fps<I1?this.crawls+e:0,this.crawls>U1&&(this.tooSlow=!0,this.note("3D runs too slowly on this device. It is switched off when you go back to the map.",12e3))),this.pacer.tell(e,this.fps,this.gpu.ms)&&(vn.mode==="auto"&&rl(this.pacer.step),this.useStep()))}}useStep(){var u;const{shadow:t,shadowTo:e,thrift:n,smoke:i,plain:s,hard:r,rich:o,finish:c}=Js[this.pacer.step];dc.value=s?1:0,na.value=r?1:0,as.value=o?1:0,this.land.flora.shadows(!!o),this.finishes=!!c&&Hh.works(this.renderer),this.fx.veil(this.finishes),this.gpu.forget(),this.fx.smokeLimit=i,this.crowd.thrift=n,this.crowd.shadowsTo=e+35,this.resize();const l=this.sun.shadow;l.camera.right!==e&&(Object.assign(l.camera,{left:-e,right:e,top:e,bottom:-e}),l.camera.updateProjectionMatrix());const h=Math.min(t,this.renderer.capabilities.maxTextureSize);l.mapSize.x!==h&&(l.mapSize.setScalar(h),(u=l.map)==null||u.dispose(),l.map=null)}wheel(){var n,i;if(this.fell||(n=this.bigMap)!=null&&n.isOpen)return{gas:0,turn:0};const t=(i=this.touch)==null?void 0:i.wheel(this.ride.kind==="unit"&&Ps(this.riddenKind).tracks);if(t&&(t.gas||t.turn))return t;const e=(...s)=>s.some(r=>this.keys.has(r))?1:0;return{gas:e("w","arrowup")-e("s","arrowdown"),turn:e("a","arrowleft")-e("d","arrowright")}}carMatrix(){const{car:t}=this;return this.war.place(this.m,t.x,this.land.under(t.x,t.z),t.z,t.heading,t.up,1)}drawCar(t){var s;const e=this.ride.kind==="car"&&this.seat==="in"&&!this.fell,n=this.carMatrix();(s=this.cabin)==null||s.frame(n,e,this.car,t);const i=this.store.get("press");i&&!e&&!(this.filming&&this.ride.kind==="car")&&this.crowd.put(i,n,1,{tint:E1,run:this.car.run},120,1)}get ridden(){return this.ride.kind==="unit"?this.war.seen.get(this.ride.id)??null:null}look(t,e){return new nn().setFromEuler(new He(e,t-Math.PI/2,0,"YXZ"))}followCursor(t){if(!this.loose||!this.cursor||this.glance)return;const e=(i,s)=>Math.sign(i)*Math.max(0,Math.abs(i)-s)/(1-s),n=ct(this.fov/62,.2,1);this.yawTo-=e(this.cursor.x/window.innerWidth*2-1,.3)*1.9*n*t,this.pitchTo=ct(this.pitchTo-e(this.cursor.y/window.innerHeight*2-1,.6)*.6*n*t,-.6,.3)}filmIt(t){if(this.follows===null)return;const e=this.war.seen.get(this.follows);if(!e||e.unit.hp<=0){this.follows=null;return}const n=new R(e.x,e.y+(e.man?1:1.6),e.z).applyMatrix4(new Ct().copy(t).invert()).sub(mu);this.yawTo=this.yaw+Oe(Math.atan2(-n.z,n.x)-this.yaw),this.pitchTo=Math.atan2(n.y,Math.hypot(n.x,n.z))}film(t){t!==this.filming&&(this.filming=t,this.follows=null,t&&(this.seat="hatch"),this.fovTo=t?34:66,this.note(t?this.touch?"Camera: two fingers zoom. Tap a tank or soldier to follow it.":"Camera: turn the mouse wheel to zoom. Click a tank or soldier to follow it.":"",7e3),this.refresh())}moveCamera(t){var r,o;const{cam:e}=this,n=1-Math.exp(-t*16);this.yaw+=(this.yawTo-this.yaw)*n,this.pitch+=(this.pitchTo-this.pitch)*n,this.fov+=((this.closeUp?Math.min(20,this.fovTo):this.fovTo)-this.fov)*n,e.fov=this.fov;const i=this.ridden;let s=0;if(i){const c=Oe(i.heading-this.hull);this.hull=i.heading,this.closeUp||(this.yaw+=c,this.yawTo+=c),this.followCursor(t);const l=this.v.set(i.x,i.y,i.z),h=this.look(this.yaw,this.pitch);if(s=Math.abs(i.speed),this.seat==="chase"&&!this.closeUp){const{back:u,high:d}=Ps(i.unit.defId);e.position.set(l.x-Math.cos(this.yaw)*u*Math.cos(this.pitch),l.y+d-Math.sin(this.pitch)*u,l.z+Math.sin(this.yaw)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7)}else if(i.unit.defId===_c)e.position.copy(v1).applyMatrix4(i.matrix);else{const u=(o=(r=this.store.get(i.model))==null?void 0:r.shapes.find(f=>f.part==="turret"))==null?void 0:o.at,d=((u?u.y+1.62:3.1)+(Ps(i.unit.defId).above??0))*Kn;e.position.set(u?u.x:0,0,0).applyAxisAngle(gu,i.heading).add(l).addScaledVector(i.up,d)}e.quaternion.copy(h)}else{const{car:c}=this,l=this.carMatrix();if(s=Math.abs(c.speed),this.filming&&this.filmIt(l),this.fell)this.watchItBurn(t);else if(this.seat==="chase"){const h=c.heading+this.yaw,u=8.5;e.position.set(c.x-Math.cos(h)*u*Math.cos(this.pitch),this.land.under(c.x,c.z)+3.4-Math.sin(this.pitch)*u,c.z+Math.sin(h)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7),e.quaternion.copy(this.look(h,this.pitch))}else e.position.copy(this.seat==="in"&&this.cabin?this.cabin.eyes:mu).applyMatrix4(l),e.quaternion.setFromRotationMatrix(l).multiply(this.look(this.yaw,this.pitch))}if(this.kick*=Math.exp(-t*6),!matchMedia("(prefers-reduced-motion: reduce)").matches){const c=this.clock,l=i?Ps(i.unit.defId):Xh,h=ct(this.fov/62,.15,1),u=ct(s/8,0,1.4),{hum:d}=l,f=u*l.bump,g=this.fx.jolt**2*.055;this.bumps+=t*(3+s*2.4)*l.beat;const v=t>0?ct((s-this.wasSpeed)/t,-14,14):0;this.wasSpeed=s,this.dip+=(v*.0016*l.dip-this.dip)*(1-Math.exp(-t*5)),e.rotateX(this.dip*h),e.position.y+=Math.sin(c*61)*d*.6+(Math.sin(this.bumps)+.6*Math.sin(this.bumps*2.7+1))*f*1.6+Math.sin(c*37)*this.fx.jolt*.07,e.rotateZ((Math.sin(c*43)*(d*.5+g)+Math.sin(this.bumps*.8+2)*f*.5)*h),e.rotateX((Math.sin(c*53+1)*(d*.4+g)+Math.sin(this.bumps*1.3)*f*.45+this.kick*.045)*h),e.rotateY(Math.sin(c*47+3)*g*.8*h);const m=this.war.rattle;m>.02&&(e.position.x+=Math.sin(c*41)*.3*m,e.position.y+=Math.sin(c*34+1)*.36*m,e.position.z+=Math.sin(c*38+2)*.3*m,e.rotateZ(Math.sin(c*29)*.075*m*h),e.rotateX(Math.sin(c*36+1)*.045*m*h),e.rotateY(Math.sin(c*32+2)*.045*m*h))}this.glideCamera(t),e.near=this.seat==="in"&&!i?.05:.12,e.updateProjectionMatrix(),e.updateMatrixWorld()}glideCamera(t){this.leaving?this.glide=Math.max(0,this.glide-t/A1):this.glide<1&&(this.glide=Math.min(1,this.glide+t/T1));const{cam:e}=this;if(this.byMap)return this.glideToMap();if(this.glide>=1)return;const n=this.glide*this.glide*(3-2*this.glide),{x:i,z:s}=this.ridden??this.car,r=this.v.set(i,this.land.height(i,s)+62,s+50),o=new nn().setFromEuler(new He(-Math.atan2(62,50),0,0));e.quaternion.copy(o.slerp(e.quaternion,n)),e.position.lerpVectors(r,e.position,n)}glideToMap(){const{cam:t,from:e}=this,n=this.root.style,i=this.scene.fog;if(this.glide>=1&&!this.leaving){this.byMap=!1,t.clearViewOffset(),n.opacity="",i.density=this.weather.density;return}const s=1-this.glide,r=s*s*(3-2*s);this.leaving||(e.at.copy(t.position),e.turn.copy(t.quaternion),e.fov=t.fov,{x:e.x,z:e.z}=this.ridden??this.car);const o=ct((s-.6)/.4,0,1);if(this.root.classList.toggle("leaves",this.leaving||s>.4),n.opacity=String(1-o*o*(3-2*o)),i.density=this.weather.density*(1-r),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const{x:c,z:l}=e,h=this.host.onScreen({x:c*Kt,y:l*Kt}),[u,d]=[window.innerWidth,window.innerHeight],f=d/(2*Math.tan(xu*Math.PI/360)*h.perUnit*Kt),g=Math.asin(Cf),v=this.v.set(c,this.land.height(c,l),l),m=Math.max(1.5,f/Math.max(4,e.at.distanceTo(v)));v.y+=Math.sin(g)*f,v.z+=Math.cos(g)*f,t.position.lerpVectors(e.at,v,(m**r-1)/(m-1)),t.quaternion.slerpQuaternions(e.turn,new nn().setFromEuler(new He(-g,0,0)),Math.min(1,r*1.25)),t.fov=e.fov+(xu-e.fov)*r,t.setViewOffset(u,d,(u/2-h.x)*r,(d/2-h.y)*r,u,d)}lightUp(){const{cam:t,sun:e}=this;t.getWorldDirection(this.v);const n=Math.hypot(this.v.x,this.v.z)||1,i=Math.round((t.position.x+this.v.x/n*40)/6)*6,s=Math.round((t.position.z+this.v.z/n*40)/6)*6;e.target.position.set(i,this.land.height(i,s),s),e.position.copy(e.target.position).addScaledVector(hs,160)}listenIn(t,e){const n=this.ridden,{gas:i}=this.wheel();let s=0,r=0;this.v.set(1,0,0).applyQuaternion(this.cam.quaternion);for(const o of this.fx.fires){const c=o.size*2/(1+(o.far/8)**2.6);s+=c,r+=c*((o.p.x-this.cam.position.x)*this.v.x+(o.p.z-this.cam.position.z)*this.v.z)/Math.max(3,o.far)}this.ears.frame({at:this.cam.position,turn:this.cam.quaternion,speed:n?n.speed:this.car.speed,gas:i!==0||!!n&&!this.driving&&Math.abs(n.speed)>1,feel:n?Ps(n.unit.defId):Xh,plane:this.war.planeNear,rain:this.weather.rains,sirens:this.war.bystanders.sirens,cabin:!n&&this.seat==="in"&&!this.fell,turning:!!n&&Math.abs(Oe(-n.unit.turretAngle-(n.turret+n.heading)))>.05,other:this.war.nearestVehicle(this.cam.position),fire:s,fireSide:s>.01?ct(r/s,-1,1):0,water:this.fx.jets.reduce((o,c)=>Math.max(o,1/(1+(c.from.distanceTo(this.cam.position)/9)**2)),0),quiet:e===0||this.leaving&&this.glide<.45},t)}rayAt(t,e){return this.ray.setFromCamera(new Rt(t/window.innerWidth*2-1,1-e/window.innerHeight*2),this.cam),this.ray.ray}groundOn(t,e,n){const i=new R;let s=e;for(let r=e;r<n;r+=Math.max(.6,r*.02)){if(t.at(r,i),i.y<this.land.height(i.x,i.z)){let[o,c]=[s,r];for(let l=0;l<12;l++){const h=(o+c)/2;t.at(h,i),i.y<this.land.height(i.x,i.z)?c=h:o=h}return t.at(c,i)}s=r}return null}boxOf(t){const[e,n]=[j(t.x),j(t.y)];return{x:e,z:n,y:this.land.height(e,n),w:j(t.tileW*14),d:j(t.tileH*14),h:t.tileW>1?5.5:2.6}}hitBy(t,e,n,i=5){const s=this.sim,o={p:this.groundOn(t,i,e)??t.at(e,new R),target:null};let c=t.origin.distanceTo(o.p)+5;const l=new R;for(const h of this.war.seen.values()){if(h.id===this.war.riding||h.unit.hp<=0)continue;l.set(h.x,h.y+(h.man?.9:1.3),h.z);const u=this.v.subVectors(l,t.origin).dot(t.direction);u<i||u>c||Math.sqrt(t.distanceSqToPoint(l))>(h.man?.9:2.4)+u*n||(c=u,o.p.copy(l),o.target=h.unit)}for(const h of s.state.buildings){if(!s.isBuildingInSight(h))continue;const u=this.boxOf(h),d=Math.hypot(u.x-t.origin.x,u.z-t.origin.z);if(!(d>c+12)){for(let f=Math.max(i,d-9);f<d+9&&f<c;f+=.5)if(t.at(f,l),!(Math.abs(l.x-u.x)>u.w||Math.abs(l.z-u.z)>u.d||l.y>u.y+u.h||l.y<u.y-1)){c=f,o.p.copy(l),o.target=h;break}}}return o}aim(){var s;const t=this.ridden;if(!t)return;if(((s=this.locked)==null?void 0:s.kind)==="unit"&&!this.isInView(this.war.seen.get(this.locked.id)??t)||(this.lostSince=this.clock),this.locked&&(!this.canLock(this.locked)||this.clock-this.lostSince>w1)){const r=this.locked.hp<=0;this.locked=null,this.say(`${r?"Target destroyed":"You lost sight of the target"}. ${this.touch?"Your finger moves":"The mouse moves"} the cannon again.`,3e3)}if(this.locked){this.sight={p:this.middleOf(this.locked),target:this.locked};return}const n=this.glance;if(n){const r=t.heading+n.yaw;this.sight={p:new R(t.x+Math.cos(r)*n.far,t.y+n.up,t.z-Math.sin(r)*n.far),target:n.sight.target};return}const i=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2};this.sight=this.hitBy(this.rayAt(i.x,i.y),vu,.004,this.seat==="chase"?15:5)}middleOf(t){const e=t.kind==="unit"?this.war.seen.get(t.id):null;if(e)return new R(e.x,e.y+(e.man?.9:1.3),e.z);const n=t.kind==="building"?this.boxOf(t):null;return n?new R(n.x,n.y+n.h/2,n.z):this.sight.p}canLock(t){const e=this.sim;return t.hp<=0||!e.canAttack(e.state.localPlayerId,t.team)?!1:t.kind==="building"?e.state.buildings.includes(t)&&e.isBuildingInSight(t):this.war.seen.has(t.id)}startGlance(){const t=this.ridden;if(!t)return;const{p:e}=this.sight;this.glance={since:this.clock,turned:0,yaw:Oe(Math.atan2(-(e.z-t.z),e.x-t.x)-t.heading),pitch:this.pitchTo,far:Math.hypot(e.x-t.x,e.z-t.z),up:e.y-t.y,sight:this.sight}}endGlance(){const[t,e]=[this.glance,this.ridden];if(this.glance=null,!(!t||!e)){if(this.clock-t.since>L1||t.turned>40){if(this.locked)return;this.yawTo=this.yaw+Oe(e.heading+t.yaw-this.yaw),this.pitchTo=t.pitch;return}this.lockAt(this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2})}}lockAt(t){const e=this.hitBy(this.rayAt(t.x,t.y),vu,this.touch?.04:.02,this.seat==="chase"?15:5).target,n=e&&this.canLock(e)?e:null;this.touch?this.say(n?"Locked. The cannon follows this enemy, and you can look around. Tap beside it to let go.":this.locked?"Your finger moves the cannon again.":"Tap an enemy to lock the cannon on it.",4e3):!n&&!this.locked?this.say("Right click on an enemy to lock the cannon on it. Hold the right button to look around.",4e3):n?this.say("Locked. The cannon follows this enemy, and you can look around. Right click beside it to let go.",4500):this.say("The mouse moves the cannon again.",2500),this.locked=n}mine(t){return!this.host.watching()&&this.sim.canCommandUnit(this.sim.state.localPlayerId,t)&&t.hp>0}select(t,e){const{state:n}=this.sim,i=e&&t.every(r=>r.selected);if(!e){for(const r of n.units)r.selected=!1;for(const r of n.buildings)r.selected=!1}for(const r of t)r.selected=!i;t.length&&!i&&(_e.selected=!1),this.refresh();const s=n.units.filter(r=>r.selected).length;s&&this.note(`${s} selected. ${this.ride.kind==="car"?"Click the ground to send them.":this.touch?"Aim, and press Send here.":"Press E to send them where you aim."}`,3e3)}selected(){var t;return((t=this.sim)==null?void 0:t.state.units.filter(e=>e.selected&&this.mine(e)))??[]}selectAll(t){const e=this.war.riding;this.select(this.sim.state.units.filter(n=>{var i,s;return this.mine(n)&&n.id!==e&&!((i=ke[n.defId])!=null&&i.isHarvester)&&((s=ke[n.defId])==null?void 0:s.category)==="infantry"===t}),!1)}send(t){const e=this.selected();if(e.length===0)return;const n=this.sim,i=t.target&&n.canAttack(n.state.localPlayerId,t.target.team)?t.target:null;this.host.orderTo(t.p.x*Kt,t.p.z*Kt,(i==null?void 0:i.id)??null),this.flags.push({p:t.p.clone(),t:0,foe:!!i}),this.note(i?"Attacking":e.length===1?"On the way":`All ${e.length} are on the way`,1800)}click(t){const e=this.hitBy(this.rayAt(t.clientX,t.clientY),420,this.filming||this.touch?.03:.012,this.ride.kind==="car"&&this.seat==="chase"?10:3),n=e.target;if(this.filming){this.follows=(n==null?void 0:n.kind)==="unit"?n.id:null,(n==null?void 0:n.kind)==="unit"&&this.note(`The camera follows the ${ke[n.defId].shortName}. ${this.touch?"Move a finger":"Drag the mouse"} to let go.`,4e3);return}(n==null?void 0:n.kind)==="unit"&&this.mine(n)?this.select([n],t.shiftKey):this.selected().length&&this.send(e)}canBoard(t){return this.host.mayDrive()&&va(t)&&this.mine(t)&&t.team===this.sim.state.localPlayerId&&!!this.store.get(Is(t))}boardable(){const t=this.selected().find(i=>this.canBoard(i));if(t)return t;let e=null,n=1/0;for(const i of this.sim.state.units){if(!this.canBoard(i)||ke[i.defId].visualType==="artillery")continue;const s=Math.hypot(j(i.x)-this.cam.position.x,j(i.y)-this.cam.position.z);s<n&&([e,n]=[i,s])}return e}board(t){var e;this.leaveUnit(),this.fell=null,this.film(!1),this.ride={kind:"unit",id:t.id},t.selected=!1,this.seat="chase",this.fovTo=66,this.cursor=null,this.hull=((e=this.war.seen.get(t.id))==null?void 0:e.heading)??-t.angle,this.yaw=this.yawTo=-t.turretAngle,this.pitch=this.pitchTo=-.05,this.driving=!0,this.lastDrive="",this.glide===1&&this.changeSeat(),this.lockTries=0,this.loose=!0,this.holdMouse(),this.touch?this.say(`The left thumb drives the ${ke[t.defId].shortName}. Move a finger over the picture to move the cannon. Tap an enemy to lock the cannon on it.`,9e3):this.say(`Arrow keys drive the ${ke[t.defId].shortName}. The mouse moves the cannon. Click or Space fires it, F fires the machine gun. Right click locks the cannon on an enemy.`,9e3),this.refresh()}changeSeat(){this.leaving||(this.glide=.35,this.byMap=!1)}leaveDriving(){this.driving&&this.ride.kind==="unit"&&this.sim&&this.host.command({type:"drive",team:this.sim.state.localPlayerId,unitId:this.ride.id,off:!0}),this.driving=!1}leaveUnit(){this.ride.kind!=="unit"||!this.sim||(this.leaveDriving(),this.gun={fire:!1,mg:!1},this.locked=this.glance=null,this.closeUp=!1)}toCar(){this.leaveUnit(),this.ride={kind:"car"},this.sitInCar(),this.freeMouse(),this.changeSeat(),this.refresh()}sitInCar(){this.filming=this.closeUp=!1,this.follows=null,this.seat="in",this.fov=this.fovTo=66,this.yaw=this.yawTo=0,this.pitch=this.pitchTo=b1()}lostTank(){var n,i,s;const t=this.ridden,{yaw:e}=this;if(this.driving=!1,this.toCar(),t&&!this.leaving){this.fell={at:new R(t.x,t.y,t.z),yaw:e,t:0},this.glide=1,this.war.rattle=1.3;const r=(i=(n=this.sim.state.wrecks.filter(c=>{var l;return((l=c.kept)==null?void 0:l.general)&&c.kept.team===this.sim.state.localPlayerId}).pop())==null?void 0:n.kept)==null?void 0:i.paid,o=r?` Losing the General cost you $${r.toLocaleString("en-US")}.`:"";this.note(`Your ${(((s=Mc[t.unit.defId])==null?void 0:s.it)??"Tank").toLowerCase()} was destroyed.${o} Its wreck stays here until the battle ends.`,fu*1e3)}else this.backInCar()}backInCar(){this.fell=null,this.changeSeat(),this.note("You are back in the press car, where you left it.",5e3)}watchItBurn(t){const e=this.fell;e.t+=t;const n=e.yaw+e.t*.16,i=13+e.t*1.3,{cam:s}=this;s.position.set(e.at.x-Math.cos(n)*i,e.at.y+4.6+e.t*.35,e.at.z+Math.sin(n)*i),s.position.y=Math.max(s.position.y,this.land.height(s.position.x,s.position.z)+.9),s.up.copy(gu),s.lookAt(e.at.x,e.at.y+2.6,e.at.z),e.t>fu&&this.backInCar()}steerUnit(){const{ride:t,sim:e}=this;if(t.kind!=="unit"||!this.driving||!e||this.glide<1)return;const{gas:n,turn:i}=this.wheel(),{p:s,target:r}=this.sight;this.touch&&this.trigger&&(this.gun.fire=!0);const o={type:"drive",team:e.state.localPlayerId,unitId:t.id,gas:n,turn:-i,x:Math.round(s.x*Kt),y:Math.round(s.z*Kt),targetId:r&&e.canAttack(e.state.localPlayerId,r.team)?r.id:null,fire:this.gun.fire,mg:this.gun.mg},{isOnline:c,paused:l}=e.state;if(c&&l)return;const h=JSON.stringify(o),u=this.clock-this.driveAt,d=`${n} ${i} ${this.gun.mg}`,f=this.gun.fire||d!==this.lastWheel;(h===this.lastDrive?u<P1||l:!f&&u<(c?C1:R1))||(this.lastWheel=d,this.lastDrive=h,this.driveAt=this.clock,this.host.command(o),this.gun.fire=!1)}onScreen(t){return this.v.copy(t).project(this.cam),this.v.z<1?{x:(this.v.x+1)*window.innerWidth/2,y:(1-this.v.y)*window.innerHeight/2}:null}placePlates(t){let e=0;const n=(i,s,r,o)=>{var d;const c=this.cam.position.distanceTo(this.v.set(i,s,r));if(c>So||this.root.classList.contains("clean"))return;const l=(d=this.plates)[e]??(d[e]=this.makePlate());e++;const h=l.material,u=this.plateArt[o?1:0];h.map!==u&&(h.map=u),h.opacity=ct((So-c)/(So-_1),0,1),l.position.copy(this.v),l.quaternion.copy(this.cam.quaternion),l.visible=!0};for(const{general:i,known:s,seen:r}of this.war.hulks.values())i&&(s||t.isPointInSight(r.x*Kt,r.z*Kt))&&n(r.x,this.land.height(r.x,r.z)+4.6,r.z,!0);for(const i of this.war.seen.values())al(i.unit)&&i.id!==this.war.riding&&n(i.x,i.y+4.8,i.z,!1);for(;e<this.plates.length;e++)this.plates[e].visible=!1;this.screwOnPlates()}placeNames(t){var n,i,s;let e=0;for(const r of this.root.classList.contains("clean")?[]:Tf(t)){const[o,c]=[j(r.x),j(r.y)],l=Af(r.name,r.color),h=(n=this.baseNames)[e]??(n[e]=this.makeName());e++;const u=h.material;if(((i=u.map)==null?void 0:i.image)!==l){const g=new rn(l);g.colorSpace=Me,(s=u.map)==null||s.dispose(),u.map=g,u.needsUpdate=!0}const d=Math.hypot(this.cam.position.x-o,this.cam.position.z-c),f=ct(d*.055,3.5,22);h.position.set(o,this.land.height(o,c)+M1+f/2,c),h.quaternion.copy(this.cam.quaternion),h.scale.set(f*l.width/l.height,f,1),u.opacity=(r.remembered?.45:.75)*Lt(d,pu,pu+20),h.visible=u.opacity>0}for(;e<this.baseNames.length;e++)this.baseNames[e].visible=!1}makeName(){const t=new Qt(new qe(1,1),new Be({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}screwOnPlates(){let t=0;for(const e of this.war.seen.values()){const n=!e.man&&al(e.unit)&&!(e.id===this.war.riding&&this.war.hideRidden)&&this.store.get(e.model);if(!n||e.matrix.elements[15]===0)continue;let i=this.backs.get(e.model);i||this.backs.set(e.model,i=N1(n));let s=this.backPlates[t];s||(s=this.backPlates[t]=new Qt(new qe(1.05,.38).rotateY(-Math.PI/2),new be({map:this.plateArt[0],emissive:"#ffffff",emissiveMap:this.plateArt[0],emissiveIntensity:.25,alphaTest:.5})),s.matrixAutoUpdate=!1,s.frustumCulled=!1,this.scene.add(s)),t++,s.matrix.copy(e.matrix).multiply(this.m.makeTranslation(i.x,i.y,i.z)),s.visible=!0}for(;t<this.backPlates.length;t++)this.backPlates[t].visible=!1}makePlate(){const t=new Qt(new qe(3.2,1.15),new Be({map:this.plateArt[0],transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}drawBars(t){let e=0,n=0;const i=t.getVisionTeam(),s=new R,{bars:r,points:o,cam:c}=this,l=2*Math.tan(c.fov*Math.PI/360)/window.innerHeight,[h,u]=[new R(1,0,0).applyQuaternion(c.quaternion),new R(0,1,0).applyQuaternion(c.quaternion)],d=c.getWorldDirection(new R);if(!this.root.classList.contains("clean"))for(const f of this.war.seen.values()){if(e>Br-2)break;const g=c.position.distanceTo(s.set(f.x,f.y+(f.man?2.3:3.6),f.z));if(f.id===this.war.riding||g>260)continue;const{unit:v}=f,m=t.canAttack(i,v.team);if(!v.selected&&g>=130||!v.selected&&!m&&v.hp>=v.maxHp)continue;const p=this.v.subVectors(s,c.position).dot(d);if(p<1||!this.isInView(f))continue;const _=l*p,M=ct(900/g,14,f.man?34:64),x=ct(v.hp/v.maxHp,0,1),T=(A,L,C,y,w,D)=>{this.m.compose(this.v.copy(s).addScaledVector(h,A*_).addScaledVector(u,L*_).addScaledVector(d,-D),c.quaternion,new R(C*_,y*_,1)),r.setMatrixAt(e,this.m),r.setColorAt(e++,this.shade.set(w))};T(0,0,M+2,5,"#0b0f16",0),T(-M*(1-x)/2,0,Math.max(.5,M*x),3,m?"#ff6a4d":x>.5?"#7fd66b":"#f2b33d",.02+p*.002),!(!v.selected||n>=Br)&&(this.m.compose(this.v.copy(s).addScaledVector(u,4*_),c.quaternion,new R(_,_,1)),o.setMatrixAt(n++,this.m))}r.count=e,o.count=n,r.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}isInView(t){let e=this.clear.get(t.id);return(!e||this.clock>e.until)&&(e={until:this.clock+.15+Math.random()*.1,clear:this.isClear(new R(t.x,t.y+(t.man?1.4:1.9),t.z))},this.clear.set(t.id,e)),e.clear}isClear(t){const e=this.cam.position,n=e.distanceTo(t),i=new la(e.clone(),t.clone().sub(e).normalize());if(this.groundOn(i,1,n-1.5))return!1;const s=new ii,r=new R;for(const o of this.sim.state.buildings){if(!this.sim.isBuildingInSight(o))continue;const c=this.boxOf(o);if(s.min.set(c.x-c.w*.8,c.y-1,c.z-c.d*.8),s.max.set(c.x+c.w*.8,c.y+c.h*.7,c.z+c.d*.8),!(s.containsPoint(e)||s.containsPoint(t))&&i.intersectBox(s,r)&&e.distanceTo(r)<n-1)return!1}return!0}drawMarks(t){const{marks:e}=this;if(e.clearRect(0,0,window.innerWidth,window.innerHeight),this.root.classList.contains("clean"))return;const n=new R;this.flags=this.flags.filter(i=>(i.t+=1/60)<1.6);for(const i of this.flags){e.strokeStyle=i.foe?"#ff5a3c":"#9be23c",e.lineWidth=3,e.globalAlpha=ct(1.6-i.t,0,1),e.beginPath();const s=2.2+2*Math.exp(-i.t*4);for(let r=0;r<=24;r++){const[o,c]=[i.p.x+Math.cos(r/24*6.2832)*s,i.p.z+Math.sin(r/24*6.2832)*s],l=this.onScreen(n.set(o,this.land.height(o,c)+.15,c));l&&e.lineTo(l.x,l.y)}e.stroke(),e.globalAlpha=1}this.drawSight(t),this.filming&&(this.$(".v-finder span").textContent=`Camera  ${(Math.tan(.576)/Math.tan(this.fov*Math.PI/360)).toFixed(1)}x`)}drawSight(t){var u;const e=this.ridden,[n,i]=[this.$(".v-aim"),this.$(".v-bore")],s=!!e&&!this.held&&!this.loose;if(n.hidden=i.hidden=!e||s,this.$(".v-free").hidden=!s||!!this.leaving,this.root.classList.toggle("free",s),this.$(".v-arms").hidden=this.$(".v-lie").hidden=!e,!e)return;const r=(d,f)=>{const g=this.onScreen(f);d.style.visibility=g?"":"hidden",g&&(d.style.left=`${g.x}px`,d.style.top=`${g.y}px`)};r(n,this.sight.p);const{unit:o}=e,c=new R,l=this.war.muzzle(e,new R,c);r(i,l.addScaledVector(c,l.distanceTo(this.sight.p))),n.classList.toggle("locked",!!this.locked),n.classList.toggle("wait",o.cooldown>0),n.classList.toggle("foe",!!this.sight.target&&t.canAttack(t.state.localPlayerId,this.sight.target.team));const h=ke[o.defId];this.$(".v-name").textContent=h.name,this.$(".v-gun").textContent=this.inJeep?"Missile":((u=Mc[this.riddenKind])==null?void 0:u.gun)??"Cannon",this.$(".v-health").textContent=`Armour ${Math.max(0,Math.round(o.hp/o.maxHp*100))}%`,this.$(".v-meter.armour i").style.transform=`scaleX(${ct(o.hp/o.maxHp,0,1)})`,this.showLie(e),this.$(".v-meter.load i").style.transform=`scaleX(${ct(1-o.cooldown/h.reloadTime,0,1)})`}showLie(t){const e=c=>Oe(c)*180/Math.PI,n=Math.round(e(t.turret)),i=Math.abs(n)<=S1;this.$(".v-hull").setAttribute("transform",`rotate(${e(this.yaw-t.heading).toFixed(1)})`),this.$(".v-cannon").setAttribute("transform",`rotate(${e(this.yaw-t.heading-t.turret).toFixed(1)})`);const s=this.$(".v-lie");s.classList.toggle("straight",i);const r=Hr(i?"Cannon points to the front":Math.abs(n)>150?"Cannon points to the back":`Cannon ${Math.abs(n)}° to the ${n>0?"left":"right"}`,this.riddenKind),o=s.lastElementChild;o.textContent!==r&&(o.textContent=r)}aimAhead(){const t=this.ridden;t&&(this.locked=null,this.cursor=null,this.yawTo=this.yaw+Oe(t.heading-this.yaw),this.pitchTo=-.05)}tellEdge(){const t=this.$(".v-edge"),e=this.ride.kind==="unit"?this.war.seen.get(this.ride.id):this.driving&&!_e.underWay?this.car:null;let n="";if(e&&!this.leaving&&this.glide>=1){const{width:i,depth:s}=this.land,r=u=>u<y1?1:0,[o,c]=[r(e.x)-r(i-e.x),r(e.z)-r(s-e.z)],l=(Math.cos(e.heading)*o-Math.sin(e.heading)*c)/(Math.hypot(o,c)||1),h=Oe(Math.atan2(c,o)+e.heading);(o||c)&&l<(t.hidden?-.2:.1)&&(n=!t.hidden&&Math.abs(h)>2.6?t.dataset.side:h>0?"right":"left")}t.hidden!==!n&&(t.hidden=!n),!(!n||t.dataset.side===n)&&(t.dataset.side=n,t.querySelector("span").textContent=this.touch?`Turn ${n}`:n==="right"?"Turn right: D or →":"Turn left: A or ←")}tellFacts(t){const e=t.state.players[t.state.localPlayerId],n=Math.floor(t.state.elapsedTime),i=`$${Math.floor((e==null?void 0:e.credits)??0).toLocaleString("en-US")}   ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,s=this.host.news(),r=this.$(".v-facts");r.textContent!==i&&(r.textContent=i);const o=this.$(".v-news");o.textContent!==s&&(o.textContent=s),o.hidden=!s;const c=t.state.paused?"Go on":"Pause",l=this.$("[data-do=pause]");l.textContent!==c&&(l.textContent=c),Math.floor(this.clock*4)!==Math.floor((this.clock-.02)*4)&&this.refresh()}refresh(){var d;if(!this.root||!this.sim)return;const t=this.ride.kind==="unit",e=this.inJeep,n=`${t}${this.riddenKind}`,s=F1.filter(([,,f])=>f==="both"||f===(t?"tank":"car")).map(([f,g])=>f||g.startsWith("(")?`<tr><th>${f}</th><td>${Hr(g,this.riddenKind)}</td></tr>`:`<tr class="h"><th>${Hr(g,this.riddenKind)}</th><td></td></tr>`).join(""),r=this.$(".v-keys tbody");r.dataset.for!==n&&(r.innerHTML=s,r.dataset.for=n),this.$(".v-keys").hidden=!this.showKeys||this.filming,this.$("[data-do=keys]").setAttribute("aria-pressed",String(this.showKeys));const o={in:"Stand up through the roof",hatch:"See it from behind",chase:e?"Take the seat":t?"Back to the hatch":"Sit inside again"}[this.seat];this.$("[data-do=seat]").textContent=o,this.$("[data-do=car]").hidden=!t;const c=this.$("[data-do=film]");c.hidden=t,c.textContent=this.filming?"Put the camera down":"Camera",c.setAttribute("aria-pressed",String(this.filming)),this.$(".v-finder").hidden=!this.filming;const l=this.$("[data-do=board]"),h=t?null:this.boardable();l.hidden=!h;const u=this.$("[data-do=sight]");u.hidden=!this.touch||!t,u.setAttribute("aria-pressed",String(this.closeUp)),this.$("[data-do=send]").hidden=!this.touch||!t||this.selected().length===0,(d=this.touch)==null||d.show({guns:t,gun:e?"Missile":"Fire",mg:!e}),h&&(l.textContent=`Drive ${ke[h.defId].shortName}`)}say(t,e){this.note(Hr(t,this.riddenKind),e)}get riddenKind(){var t;return((t=this.ridden)==null?void 0:t.unit.defId)??""}get inJeep(){return this.riddenKind===_c}note(t,e=0){const n=this.$(".v-note");n.textContent=t,n.hidden=!t,this.noteUntil=t?this.clock+e/1e3:0}holdMouse(){var t;if(!(this.held||!this.root||this.touch))try{const e=this.$(".v-picture").requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}freeMouse(){this.held&&document.exitPointerLock()}turnView(t,e){const n=.0032*ct(this.fov/62,.12,1.2);this.yawTo-=t*n;const[i,s]=this.ride.kind==="unit"?[-.6,.3]:this.seat==="in"?[-.6,1]:[-1.25,1.2];this.pitchTo=ct(this.pitchTo-e*n,i,s)}escape(){const t=performance.now()/1e3-this.escAt;if(!(t<.12)){if(t<_u||this.ride.kind==="unit"&&!this.held&&!this.loose)return this.leave();this.escAt=performance.now()/1e3,this.selected().length&&this.select([],!1),this.film(!1),this.ride.kind==="unit"?this.loose=!1:this.note("Press Esc again to go back to the map",_u*1e3)}}nextSeat(){this.film(!1),this.ride.kind==="unit"?this.seat=this.seat==="chase"?"hatch":"chase":this.seat=this.seat==="in"?"hatch":this.seat==="hatch"?"chase":"in",this.refresh()}toggleClean(){const t=this.root.classList.toggle("clean");this.note(t?"Press H to bring the buttons back":"",2500)}act(t){if(t==="close")this.leave();else if(t==="keys")this.showKeys=!this.showKeys;else if(t==="pause")this.host.togglePause();else if(t==="tanks"||t==="men")this.selectAll(t==="men");else if(t==="hide")this.toggleClean();else if(t==="film")this.film(!this.filming);else if(t==="seat")this.nextSeat();else if(t==="sight")this.closeUp=!this.closeUp;else if(t==="send")this.send(this.sight);else if(t==="car")this.toCar();else if(t==="board"){const e=this.boardable();e&&this.board(e)}this.refresh()}listenToFingers(t,e){t.classList.add("touch"),this.showKeys=!1,this.touch=new t1(t,e,{turn:(n,i)=>{this.follows=null,this.turnView(n*Mu,i*Mu)},zoom:n=>this.fovTo=ct(this.fovTo/n,8,80),tap:(n,i)=>{!this.ready||this.leaving||(this.ride.kind==="unit"?this.lockAt({x:n,y:i}):this.click({clientX:n,clientY:i,shiftKey:!1}))},fire:n=>{n&&(this.gun.fire=!0),this.trigger=n},machineGun:n=>this.gun.mg=n},this.stop.signal),this.bigMap=new vM(t,{says:()=>{var i;const n=this.selected().length;return n?`Tap a place to send your ${n} selected there.`:this.ride.kind==="car"?"Tap a place, and the press car drives there.":`You are in the ${((i=ke[this.riddenKind])==null?void 0:i.shortName)??"tank"}. Go to the press car to be driven to a place.`},goTo:n=>this.goByMap(n)},this.stop.signal),e.addEventListener("webglcontextlost",()=>{this.root&&(!document.hidden&&this.isAwake&&xa.switchOff("restart"),this.close())},{signal:this.stop.signal})}openBigMap(t){var e;(e=this.touch)==null||e.release(),this.bigMap.open(t,{x:this.cam.position.x*Kt,y:this.cam.position.z*Kt})}goByMap(t){const e=new R(j(t.x),0,j(t.y));if(e.y=this.land.height(e.x,e.z),this.selected().length)this.send({p:e,target:null});else{if(this.ride.kind!=="car")return!1;{if(_e.send(t.x,t.y),!_e.underWay)return this.note("The press car finds no way there.",3500),!0;const{through:n}=_e,i=n?n==="trench"?", but a trench closes the way and it must cross it":", but it must squeeze through somewhere":" around everything in the way";this.note(`The press car drives there${i}. ${this.touch?"The left thumb gives":"An arrow key gives"} you the wheel.`,3500)}}return!0}listen(t,e){const{signal:n}=this.stop,i=(s,r)=>window.addEventListener(s,o=>void(this.resting||r(o)),{signal:n,capture:!0});t.addEventListener("click",s=>{const r=s.target.closest("[data-do]");r&&(r.blur(),this.act(r.dataset.do))}),t.addEventListener("contextmenu",s=>s.preventDefault()),this.$(".v-map").addEventListener("pointerdown",s=>{if(!this.sim||!this.ready||this.leaving)return;if(this.bigMap)return this.openBigMap(this.sim);const r=this.map.placeAt(s,this.sim);r&&this.goByMap(r)}),e.addEventListener("pointerdown",s=>{if(this.touch||!this.ready||this.leaving)return;const r=this.held||this.loose;if(this.ride.kind==="unit"&&!this.held&&(this.loose=!0,this.escAt=-9,this.lockTries++<3&&this.holdMouse()),this.ride.kind==="unit"){if(!r)return;s.button===0&&(this.gun.fire=!0),s.button===2&&this.startGlance();return}this.pointer={x:s.clientX,y:s.clientY,id:s.pointerId,moved:0,down:!0},e.setPointerCapture(s.pointerId)}),e.addEventListener("pointermove",s=>{var c,l;if(this.touch)return;if(this.glance&&(this.glance.turned+=Math.hypot(s.movementX,s.movementY)),this.held){this.turnView(s.movementX,s.movementY);return}if(this.glance){this.turnView(s.clientX-(((c=this.cursor)==null?void 0:c.x)??s.clientX),s.clientY-(((l=this.cursor)==null?void 0:l.y)??s.clientY)),this.cursor={x:s.clientX,y:s.clientY};return}if(this.cursor={x:s.clientX,y:s.clientY},!this.pointer.down)return;const[r,o]=[s.clientX-this.pointer.x,s.clientY-this.pointer.y];this.pointer.moved+=Math.hypot(r,o),this.pointer.x=s.clientX,this.pointer.y=s.clientY,!(this.pointer.moved<5)&&(t.classList.add("drags"),this.follows=null,this.turnView(-r,-o))}),e.addEventListener("pointerleave",()=>this.cursor=null),i("pointerup",s=>{s.button===2&&this.endGlance(),this.pointer.down&&(this.pointer.down=!1,t.classList.remove("drags"),this.pointer.moved<5&&this.ready&&this.ride.kind==="car"&&this.click(s))}),e.addEventListener("wheel",s=>{s.preventDefault(),this.fovTo=ct(this.fovTo*Math.exp(s.deltaY*.0012),8,80)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.held=document.pointerLockElement===e,this.held&&(this.loose=!1,this.lockTries=0),this.held||(this.gun.mg=!1,this.glance=null,this.ride.kind==="unit"&&this.isAwake&&!this.leaving&&(this.escAt=performance.now()/1e3,this.note("")))},{signal:n}),i("blur",()=>{var s;this.keys.clear(),this.glance=null,this.trigger=!1,(s=this.touch)==null||s.release()}),i("resize",()=>this.resize()),i("keydown",s=>{if(s.stopImmediatePropagation(),s.ctrlKey||s.metaKey||s.altKey)return;const r=s.key.toLowerCase();/^(arrow|[ wasd]$)/.test(r)&&s.preventDefault(),this.keys.add(r),!(s.repeat||!this.ready)&&(r==="v"?this.nextSeat():r==="h"?this.toggleClean():r==="f9"?this.host.toggleSpeed():r==="x"?this.aimAhead():r==="c"&&this.ride.kind==="car"?this.film(!this.filming):r==="m"?this.leave():r==="p"?this.host.togglePause():r==="1"||r==="2"?this.selectAll(r==="2"):r==="e"?this.send(this.ride.kind==="unit"?this.sight:this.hitBy(this.rayAt(window.innerWidth/2,window.innerHeight/2),420,.01)):r==="shift"&&this.ride.kind==="unit"?this.closeUp=!0:this.ride.kind==="unit"&&r===" "?this.gun.fire=!0:this.ride.kind==="unit"&&r==="f"?this.gun.mg=!0:r==="escape"&&this.escape())}),i("keyup",s=>{s.stopImmediatePropagation();const r=s.key.toLowerCase();this.keys.delete(r),r==="shift"&&(this.closeUp=!1),r==="f"&&(this.gun.mg=!1)})}}function N1(a){const t=a.shapes.filter(s=>s.part==="hull"&&s.detail===0).map(s=>new Qt(s.geometry,new Be({side:ze}))),e=new Ju,n=new R(-a.radius*.8,1.15,0);let i=1/0;for(let s=.95;s<=1.5;s+=.05){const r=[];for(const l of[-.18,0,.18])for(const h of[-.5,-.25,0,.25,.5]){e.set(new R(-a.radius*2,s+l,h),new R(1,0,0));const u=e.intersectObjects(t,!1)[0];r.push(u?u.point.x:0)}const o=Math.min(...r),c=Math.max(...r)-o;c>=i-.02||(i=c,n.set(o-.03,s,0))}return n}export{z1 as View3D};
