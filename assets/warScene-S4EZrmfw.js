var wd=Object.defineProperty;var bd=(r,t,e)=>t in r?wd(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var I=(r,t,e)=>bd(r,typeof t!="symbol"?t+"":t,e);import{a5 as nf,aP as sf,aQ as Ed,aR as Td,aS as rf,aT as zl,aU as af,Q as Zo,aV as on,aW as Ad,aX as Rd,aY as of,aZ as Cd,a_ as Pd,a$ as Bl,b0 as kl,b1 as Jo,b2 as Dd,b3 as dr,b4 as Ld,b5 as cf,b6 as Id,c as Ud,b7 as Nd,p as Fd,b8 as Hl,b9 as pr,a4 as Od,ba as jn,bb as zd,bc as Bd,bd as Wn,be as kd,bf as Hd,bg as Gd,U as vn,aD as Vd,a as mr,bh as Gl,q as Wd,bi as Xd,bj as qd,bk as Vl,bl as $d,bm as Wl,bn as Yd,bo as jd,bp as Kd,bq as Zd,br as Jd,bs as Xl,F as Qd,bt as gr,bu as tp,bv as ep,bw as ql,bx as np,by as ip,bz as sp,aa as rp,w as za,aI as ap,bA as $l,aN as _r,bB as op,bC as Yl,bD as jl,av as cp,P as lp,bE as hp}from"./index-Da5DvJn2.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rl="180",up=0,Kl=1,fp=2,lf=1,dp=2,Vn=3,ui=0,Ve=1,Ye=2,Xn=0,oi=1,Zs=2,Zl=3,Jl=4,hf=5,Ti=100,pp=101,mp=102,gp=103,_p=104,uf=200,vp=201,xp=202,Mp=203,pa=204,Js=205,yp=206,Sp=207,wp=208,bp=209,Ep=210,Tp=211,Ap=212,Rp=213,Cp=214,Qo=0,tc=1,ec=2,fs=3,nc=4,ic=5,sc=6,rc=7,al=0,Pp=1,Dp=2,ci=0,Lp=1,Ip=2,Up=3,Np=4,Fp=5,Op=6,zp=7,ff=300,ds=301,ps=302,ac=303,oc=304,Ea=306,Ii=1e3,Ri=1001,cc=1002,We=1003,Bp=1004,vr=1005,Ge=1006,Ba=1007,Ci=1008,In=1009,df=1010,pf=1011,Qs=1012,ol=1013,fi=1014,Sn=1015,xs=1016,cl=1017,ll=1018,tr=1020,mf=35902,gf=35899,_f=1021,vf=1022,tn=1023,er=1026,nr=1027,Ms=1028,hl=1029,xf=1030,ul=1031,fl=1033,aa=33776,oa=33777,ca=33778,la=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,_c=37809,vc=37810,xc=37811,Mc=37812,yc=37813,Sc=37814,wc=37815,bc=37816,Ec=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Dc=36494,Lc=36495,Ic=36283,Uc=36284,Nc=36285,Fc=36286,kp=3200,Ta=3201,Mf=0,Hp=1,ai="",Ee="srgb",ms="srgb-linear",ma="linear",re="srgb",Oi=7680,Ql=519,Gp=512,Vp=513,Wp=514,yf=515,Xp=516,qp=517,$p=518,Yp=519,Oc=35044,th=35048,eh="300 es",Dn=2e3,ga=2001;class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ka=Math.PI/180,zc=180/Math.PI;function li(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[r&255]+Oe[r>>8&255]+Oe[r>>16&255]+Oe[r>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Yt(r,t,e){return Math.max(t,Math.min(e,r))}function jp(r,t){return(r%t+t)%t}function Ha(r,t,e){return(1-e)*r+e*t}function Pn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ae(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class bn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=s[a+0],d=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*_,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const E=Math.sqrt(M),w=Math.atan2(E,p*v);m=Math.sin(m*w)/E,o=Math.sin(o*w)/E}const x=o*v;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],g=s[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(s-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new D,nh=new bn;class Wt{constructor(t,e,n,i,s,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],M=i[4],x=i[7],E=i[2],w=i[5],R=i[8];return s[0]=a*_+o*v+c*E,s[3]=a*m+o*M+c*w,s[6]=a*p+o*x+c*R,s[1]=l*_+h*v+u*E,s[4]=l*m+h*M+u*w,s[7]=l*p+h*x+u*R,s[2]=f*_+d*v+g*E,s[5]=f*m+d*M+g*w,s[8]=f*p+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*s,d=l*s-a*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*c)*_,t[5]=(i*s-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new Wt;function Sf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ir(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Kp(){const r=ir("canvas");return r.style.display="block",r}const ih={};function sr(r){r in ih||(ih[r]=!0,console.warn(r))}function Zp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const sh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const r={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===re&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?ma:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ms]:{primaries:t,whitePoint:n,transfer:ma,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:re,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),r}const Jt=Jp();function qn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let zi;class Qp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=ir("canvas")),zi.width=t.width,zi.height=t.height;const i=zi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tm=0;class dl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Wa(i[a].image)):s.push(Wa(i[a]))}else s=Wa(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Wa(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Qp.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let em=0;const Xa=new D;class Ue extends ys{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=Ri,i=Ri,s=Ge,a=Ci,o=tn,c=In,l=Ue.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=li(),this.name="",this.source=new dl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=ff;Ue.DEFAULT_ANISOTROPY=1;class jt{constructor(t=0,e=0,n=0,i=1){jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,x=(d+1)/2,E=(p+1)/2,w=(h+f)/4,R=(u+_)/4,A=(g+m)/4;return M>x&&M>E?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=w/n,s=R/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=A/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=R/s,i=A/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Ue(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new dl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends nm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wf extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),Mr.subVectors(this.max,Ts),Bi.subVectors(t.a,Ts),ki.subVectors(t.b,Ts),Hi.subVectors(t.c,Ts),Kn.subVectors(ki,Bi),Zn.subVectors(Hi,ki),mi.subVectors(Bi,Hi);let e=[0,-Kn.z,Kn.y,0,-Zn.z,Zn.y,0,-mi.z,mi.y,Kn.z,0,-Kn.x,Zn.z,0,-Zn.x,mi.z,0,-mi.x,-Kn.y,Kn.x,0,-Zn.y,Zn.x,0,-mi.y,mi.x,0];return!qa(e,Bi,ki,Hi,Mr)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Bi,ki,Hi,Mr))?!1:(yr.crossVectors(Kn,Zn),e=[yr.x,yr.y,yr.z],qa(e,Bi,ki,Hi,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Fn=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,xr=new Ui,Bi=new D,ki=new D,Hi=new D,Kn=new D,Zn=new D,mi=new D,Ts=new D,Mr=new D,yr=new D,gi=new D;function qa(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){gi.fromArray(r,s);const o=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const sm=new Ui,As=new D,$a=new D;class Yn{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):sm.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);const e=As.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add($a)),this.expandByPoint(As.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const On=new D,Ya=new D,Sr=new D,Jn=new D,ja=new D,wr=new D,Ka=new D;class pl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ya.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Ya);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=Jn.dot(this.direction),c=-Jn.dot(Sr),l=Jn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ya).addScaledVector(Sr,f),d}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,s){ja.subVectors(e,t),wr.subVectors(n,t),Ka.crossVectors(ja,wr);let a=this.direction.dot(Ka),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,t);const c=o*this.direction.dot(wr.crossVectors(Jn,wr));if(c<0)return null;const l=o*this.direction.dot(ja.cross(Jn));if(l<0||c+l>a)return null;const h=-o*Jn.dot(Ka);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xt{constructor(t,e,n,i,s,a,o,c,l,h,u,f,d,g,_,m){xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,u,f,d,g,_,m)}set(t,e,n,i,s,a,o,c,l,h,u,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),s=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,am)}lookAt(t,e,n){const i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Qn.crossVectors(n,Je),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Qn.crossVectors(n,Je)),Qn.normalize(),br.crossVectors(Je,Qn),i[0]=Qn.x,i[4]=br.x,i[8]=Je.x,i[1]=Qn.y,i[5]=br.y,i[9]=Je.y,i[2]=Qn.z,i[6]=br.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],M=n[7],x=n[11],E=n[15],w=i[0],R=i[4],A=i[8],y=i[12],S=i[1],C=i[5],U=i[9],F=i[13],k=i[2],W=i[6],X=i[10],J=i[14],V=i[3],st=i[7],lt=i[11],pt=i[15];return s[0]=a*w+o*S+c*k+l*V,s[4]=a*R+o*C+c*W+l*st,s[8]=a*A+o*U+c*X+l*lt,s[12]=a*y+o*F+c*J+l*pt,s[1]=h*w+u*S+f*k+d*V,s[5]=h*R+u*C+f*W+d*st,s[9]=h*A+u*U+f*X+d*lt,s[13]=h*y+u*F+f*J+d*pt,s[2]=g*w+_*S+m*k+p*V,s[6]=g*R+_*C+m*W+p*st,s[10]=g*A+_*U+m*X+p*lt,s[14]=g*y+_*F+m*J+p*pt,s[3]=v*w+M*S+x*k+E*V,s[7]=v*R+M*C+x*W+E*st,s[11]=v*A+M*U+x*X+E*lt,s[15]=v*y+M*F+x*J+E*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*u-i*l*u-s*o*f+n*l*f+i*o*d-n*c*d)+_*(+e*c*d-e*l*f+s*a*f-i*a*d+i*l*h-s*c*h)+m*(+e*l*u-e*o*d-s*a*u+n*a*d+s*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*l-_*f*l+_*c*d-o*m*d-u*c*p+o*f*p,M=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,x=h*_*l-g*u*l+g*o*d-a*_*d-h*o*p+a*u*p,E=g*u*c-h*_*c-g*o*f+a*_*f+h*o*m-a*u*m,w=e*v+n*M+i*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return t[0]=v*R,t[1]=(_*f*s-u*m*s-_*i*d+n*m*d+u*i*p-n*f*p)*R,t[2]=(o*m*s-_*c*s+_*i*l-n*m*l-o*i*p+n*c*p)*R,t[3]=(u*c*s-o*f*s-u*i*l+n*f*l+o*i*d-n*c*d)*R,t[4]=M*R,t[5]=(h*m*s-g*f*s+g*i*d-e*m*d-h*i*p+e*f*p)*R,t[6]=(g*c*s-a*m*s-g*i*l+e*m*l+a*i*p-e*c*p)*R,t[7]=(a*f*s-h*c*s+h*i*l-e*f*l-a*i*d+e*c*d)*R,t[8]=x*R,t[9]=(g*u*s-h*_*s-g*n*d+e*_*d+h*n*p-e*u*p)*R,t[10]=(a*_*s-g*o*s+g*n*l-e*_*l-a*n*p+e*o*p)*R,t[11]=(h*o*s-a*u*s-h*n*l+e*u*l+a*n*d-e*o*d)*R,t[12]=E*R,t[13]=(h*_*i-g*u*i+g*n*f-e*_*f-h*n*m+e*u*m)*R,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,u=o+o,f=s*l,d=s*h,g=s*u,_=a*h,m=a*u,p=o*u,v=c*l,M=c*h,x=c*u,E=n.x,w=n.y,R=n.z;return i[0]=(1-(_+p))*E,i[1]=(d+x)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(f+p))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+M)*R,i[9]=(m-v)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=Gi.set(i[0],i[1],i[2]).length();const a=Gi.set(i[4],i[5],i[6]).length(),o=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const l=1/s,h=1/a,u=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,e.setFromRotationMatrix(pn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Dn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Dn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ga)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Dn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Dn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===ga)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new D,pn=new xt,rm=new D(0,0,0),am=new D(1,1,1),Qn=new D,br=new D,Je=new D,ah=new xt,oh=new bn;class en{constructor(t=0,e=0,n=0,i=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let om=0;const ch=new D,Vi=new bn,zn=new xt,Er=new D,Rs=new D,cm=new D,lm=new bn,lh=new D(1,0,0),hh=new D(0,1,0),uh=new D(0,0,1),fh={type:"added"},hm={type:"removed"},Wi={type:"childadded",child:null},Za={type:"childremoved",child:null};class Se extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new D,e=new en,n=new bn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new Wt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Rs,Er,this.up):zn.lookAt(Er,Rs,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(zn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Za.child=t,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,Bn=new D,Ja=new D,kn=new D,Xi=new D,qi=new D,dh=new D,Qa=new D,to=new D,eo=new D,no=new jt,io=new jt,so=new jt;class hn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){mn.subVectors(i,e),Bn.subVectors(n,e),Ja.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Bn),c=mn.dot(Ja),l=Bn.dot(Bn),h=Bn.dot(Ja),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,kn.x),c.addScaledVector(a,kn.y),c.addScaledVector(o,kn.z),c)}static getInterpolatedAttribute(t,e,n,i,s,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(no,s.x),a.addScaledVector(io,s.y),a.addScaledVector(so,s.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Bn.subVectors(t,e),mn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),mn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Xi.subVectors(i,n),qi.subVectors(s,n),Qa.subVectors(t,n);const c=Xi.dot(Qa),l=qi.dot(Qa);if(c<=0&&l<=0)return e.copy(n);to.subVectors(t,i);const h=Xi.dot(to),u=qi.dot(to);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Xi,a);eo.subVectors(t,s);const d=Xi.dot(eo),g=qi.dot(eo);if(g>=0&&d<=g)return e.copy(s);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(qi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return dh.subVectors(s,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(dh,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function ro(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=jp(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ro(a,s,t+1/3),this.g=ro(a,s,t),this.b=ro(a,s,t-1/3)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ee){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){const n=bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return Jt.workingToColorSpace(ze.copy(this),t),Math.round(Yt(ze.r*255,0,255))*65536+Math.round(Yt(ze.g*255,0,255))*256+Math.round(Yt(ze.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,s=ze.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ee){Jt.workingToColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(Tr);const n=Ha(ti.h,Tr.h,e),i=Ha(ti.s,Tr.s,e),s=Ha(ti.l,Tr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ft;Ft.NAMES=bf;let um=0;class Ni extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=li(),this.name="",this.type="Material",this.blending=oi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=Js,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Js&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ss extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new D,Ar=new Ct;let fm=0;class ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}}class Ef extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tf extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let dm=0;const rn=new xt,ao=new Se,$i=new D,Qe=new Ui,Cs=new Ui,De=new D;class oe extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sf(t)?Tf:Ef)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ao.lookAt(t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Cs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Qe.min,Cs.min),Qe.expandByPoint(De),De.addVectors(Qe.max,Cs.max),Qe.expandByPoint(De)):(Qe.expandByPoint(Cs.min),Qe.expandByPoint(Cs.max))}Qe.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&($i.fromBufferAttribute(t,l),De.add($i)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new D,c[A]=new D;const l=new D,h=new D,u=new D,f=new Ct,d=new Ct,g=new Ct,_=new D,m=new D;function p(A,y,S){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(_),o[y].add(_),o[S].add(_),c[A].add(m),c[y].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,y=v.length;A<y;++A){const S=v[A],C=S.start,U=S.count;for(let F=C,k=C+U;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new D,x=new D,E=new D,w=new D;function R(A){E.fromBufferAttribute(i,A),w.copy(E);const y=o[A];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),x.crossVectors(w,y);const C=x.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,y=v.length;A<y;++A){const S=v[A],C=S.start,U=S.count;for(let F=C,k=C+U;F<k;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,s=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ph=new xt,_i=new pl,Rr=new Yn,mh=new D,Cr=new D,Pr=new D,Dr=new D,oo=new D,Lr=new D,gh=new D,Ir=new D;class xe extends Se{constructor(t=new oe,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Lr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],u=s[c];h!==0&&(oo.fromBufferAttribute(u,t),a?Lr.addScaledVector(oo,h):Lr.addScaledVector(oo.sub(e),h))}e.add(Lr)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),_i.copy(t.ray).recast(t.near),!(Rr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Rr,mh)===null||_i.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(s).invert(),_i.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,E=M;x<E;x+=3){const w=o.getX(x),R=o.getX(x+1),A=o.getX(x+2);i=Ur(this,p,t,n,l,h,u,w,R,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);i=Ur(this,a,t,n,l,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,E=M;x<E;x+=3){const w=x,R=x+1,A=x+2;i=Ur(this,p,t,n,l,h,u,w,R,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const v=m,M=m+1,x=m+2;i=Ur(this,a,t,n,l,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function pm(r,t,e,n,i,s,a,o){let c;if(t.side===Ve?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===ui,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:r}}function Ur(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Cr),r.getVertexPosition(c,Pr),r.getVertexPosition(l,Dr);const h=pm(r,t,e,n,Cr,Pr,Dr,gh);if(h){const u=new D;hn.getBarycoord(gh,Cr,Pr,Dr,u),i&&(h.uv=hn.getInterpolatedAttribute(i,o,c,l,u,new Ct)),s&&(h.uv1=hn.getInterpolatedAttribute(s,o,c,l,u,new Ct)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new D,materialIndex:0};hn.getNormal(Cr,Pr,Dr,f.normal),h.face=f,h.barycoord=u}return h}class je extends oe{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,m,p,v,M,x,E,w,R,A,y){const S=x/R,C=E/A,U=x/2,F=E/2,k=w/2,W=R+1,X=A+1;let J=0,V=0;const st=new D;for(let lt=0;lt<X;lt++){const pt=lt*C-F;for(let Gt=0;Gt<W;Gt++){const le=Gt*S-U;st[_]=le*v,st[m]=pt*M,st[p]=k,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=w>0?1:-1,h.push(st.x,st.y,st.z),u.push(Gt/R),u.push(1-lt/A),J+=1}}for(let lt=0;lt<A;lt++)for(let pt=0;pt<R;pt++){const Gt=f+pt+W*lt,le=f+pt+W*(lt+1),pe=f+(pt+1)+W*(lt+1),te=f+(pt+1)+W*lt;c.push(Gt,le,te),c.push(le,pe,te),V+=6}o.addGroup(d,V,y),d+=V,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function gs(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const n=gs(r[e]);for(const i in n)t[i]=n[i]}return t}function mm(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Af(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const gm={clone:gs,merge:He};var _m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xe extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Rf extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new D,_h=new Ct,vh=new Ct;class ln extends Rf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zc*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,_h,vh),e.subVectors(vh,_h)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ka*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,ji=1;class xm extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(Yi,ji,t,e);i.layers=this.layers,this.add(i);const s=new ln(Yi,ji,t,e);s.layers=this.layers,this.add(s);const a=new ln(Yi,ji,t,e);a.layers=this.layers,this.add(a);const o=new ln(Yi,ji,t,e);o.layers=this.layers,this.add(o);const c=new ln(Yi,ji,t,e);c.layers=this.layers,this.add(c);const l=new ln(Yi,ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Cf extends Ue{constructor(t=[],e=ds,n,i,s,a,o,c,l,h){super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mm extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new je(5,5,5),s=new Xe({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Xn});s.uniforms.tEquirect.value=e;const a=new xe(i,s),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Ge),new xm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Pi extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ym={type:"move"};class co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Pf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Pf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class my extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Sm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new D;class _a{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new _a(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Df extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Ps=new D,Zi=new D,Ji=new D,Qi=new Ct,Ds=new Ct,Lf=new xt,Nr=new D,Ls=new D,Fr=new D,xh=new Ct,lo=new Ct,Mh=new Ct;class wm extends Se{constructor(t=new Df){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sm(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new _a(n,3,0,!1)),Ki.setAttribute("uv",new _a(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new Ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-Ji.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Or(Nr.set(-.5,-.5,0),Ji,a,Zi,i,s),Or(Ls.set(.5,-.5,0),Ji,a,Zi,i,s),Or(Fr.set(.5,.5,0),Ji,a,Zi,i,s),xh.set(0,0),lo.set(1,0),Mh.set(1,1);let o=t.ray.intersectTriangle(Nr,Ls,Fr,!1,Ps);if(o===null&&(Or(Ls.set(-.5,.5,0),Ji,a,Zi,i,s),lo.set(0,1),o=t.ray.intersectTriangle(Nr,Fr,Ls,!1,Ps),o===null))return;const c=t.ray.origin.distanceTo(Ps);c<t.near||c>t.far||e.push({distance:c,point:Ps.clone(),uv:hn.getInterpolation(Ps,Nr,Ls,Fr,xh,lo,Mh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Or(r,t,e,n,i,s){Qi.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ds.x=s*Qi.x-i*Qi.y,Ds.y=i*Qi.x+s*Qi.y):Ds.copy(Qi),r.copy(t),r.x+=Ds.x,r.y+=Ds.y,r.applyMatrix4(Lf)}class or extends Ue{constructor(t=null,e=1,n=1,i,s,a,o,c,l=We,h=We,u,f){super(null,a,o,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class En extends ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ts=new xt,yh=new xt,zr=[],Sh=new Ui,bm=new xt,Is=new xe,Us=new Yn;class fn extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Sh.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Us.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ts),yh.multiplyMatrices(n,ts),Is.matrixWorld=yh,Is.raycast(t,zr);for(let a=0,o=zr.length;a<o;a++){const c=zr[a];c.instanceId=s,c.object=this,e.push(c)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(i*this.count),i,this.count,Ms,Sn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ho=new D,Em=new D,Tm=new Wt;class wi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ho.subVectors(n,e).cross(Em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ho),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Tm.getNormalMatrix(t),i=this.coplanarPoint(ho).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Yn,Am=new Ct(.5,.5),Br=new D;class Aa{constructor(t=new wi,e=new wi,n=new wi,i=new wi,s=new wi,a=new wi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],v=s[12],M=s[13],x=s[14],E=s[15];if(i[0].setComponents(l-a,d-h,p-g,E-v).normalize(),i[1].setComponents(l+a,d+h,p+g,E+v).normalize(),i[2].setComponents(l+o,d+u,p+_,E+M).normalize(),i[3].setComponents(l-o,d-u,p-_,E-M).normalize(),n)i[4].setComponents(c,f,m,x).normalize(),i[5].setComponents(l-c,d-f,p-m,E-x).normalize();else if(i[4].setComponents(l-c,d-f,p-m,E-x).normalize(),e===Dn)i[5].setComponents(l+c,d+f,p+m,E+x).normalize();else if(e===ga)i[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){vi.center.set(0,0,0);const e=Am.distanceTo(t.center);return vi.radius=.7071067811865476+e,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Br.x=i.normal.x>0?t.max.x:t.min.x,Br.y=i.normal.y>0?t.max.y:t.min.y,Br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rm extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const va=new D,xa=new D,wh=new xt,Ns=new pl,kr=new Yn,uo=new D,bh=new D;class Cm extends Se{constructor(t=new oe,e=new Rm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)va.fromBufferAttribute(e,i-1),xa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=va.distanceTo(xa);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),kr.radius+=s,t.ray.intersectsSphere(kr)===!1)return;wh.copy(i).invert(),Ns.copy(t.ray).applyMatrix4(wh);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=l){const p=h.getX(_),v=h.getX(_+1),M=Hr(this,t,Ns,c,p,v,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(d),p=Hr(this,t,Ns,c,_,m,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=l){const p=Hr(this,t,Ns,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Hr(this,t,Ns,c,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Hr(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(va.fromBufferAttribute(o,i),xa.fromBufferAttribute(o,s),e.distanceSqToSegment(va,xa,uo,bh)>n)return;uo.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(uo);if(!(l<t.near||l>t.far))return{distance:l,point:bh.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Eh=new D,Th=new D;class Pm extends Cm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Eh.fromBufferAttribute(e,i),Th.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Eh.distanceTo(Th);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Un extends Ue{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gl extends Ue{constructor(t,e,n=fi,i,s,a,o=We,c=We,l,h=er,u=1){if(h!==er&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class If extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _l extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new D,h=new Ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _l(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class cr extends oe{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function v(){const x=new D,E=new D;let w=0;const R=(e-t)/n;for(let A=0;A<=s;A++){const y=[],S=A/s,C=S*(e-t)+t;for(let U=0;U<=i;U++){const F=U/i,k=F*c+o,W=Math.sin(k),X=Math.cos(k);E.x=C*W,E.y=-S*n+m,E.z=C*X,u.push(E.x,E.y,E.z),x.set(W,R,X).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-S),y.push(g++)}_.push(y)}for(let A=0;A<i;A++)for(let y=0;y<s;y++){const S=_[y][A],C=_[y+1][A],U=_[y+1][A+1],F=_[y][A+1];(t>0||y!==0)&&(h.push(S,C,F),w+=3),(e>0||y!==s-1)&&(h.push(C,U,F),w+=3)}l.addGroup(p,w,0),p+=w}function M(x){const E=g,w=new Ct,R=new D;let A=0;const y=x===!0?t:e,S=x===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const C=g;for(let U=0;U<=i;U++){const k=U/i*c+o,W=Math.cos(k),X=Math.sin(k);R.x=y*X,R.y=m*S,R.z=y*W,u.push(R.x,R.y,R.z),f.push(0,S,0),w.x=W*.5+.5,w.y=X*.5*S+.5,d.push(w.x,w.y),g++}for(let U=0;U<i;U++){const F=E+U,k=C+U;x===!0?h.push(k,k+1,F):h.push(k+1,k,F),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vl extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new D,x=new D,E=new D;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],x),d(e[w+2],E),c(M,x,E,v)}function c(v,M,x,E){const w=E+1,R=[];for(let A=0;A<=w;A++){R[A]=[];const y=v.clone().lerp(x,A/w),S=M.clone().lerp(x,A/w),C=w-A;for(let U=0;U<=C;U++)U===0&&A===w?R[A][U]=y:R[A][U]=y.clone().lerp(S,U/C)}for(let A=0;A<w;A++)for(let y=0;y<2*(w-A)-1;y++){const S=Math.floor(y/2);y%2===0?(f(R[A][S+1]),f(R[A+1][S]),f(R[A][S])):(f(R[A][S+1]),f(R[A+1][S+1]),f(R[A+1][S]))}}function l(v){const M=new D;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(v),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const v=new D;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const x=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(x,1-E)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],x=a[v+2],E=a[v+4],w=Math.max(M,x,E),R=Math.min(M,x,E);w>.9&&R<.1&&(M<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,M){const x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const v=new D,M=new D,x=new D,E=new D,w=new Ct,R=new Ct,A=new Ct;for(let y=0,S=0;y<s.length;y+=9,S+=6){v.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),x.set(s[y+6],s[y+7],s[y+8]),w.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),E.copy(v).add(M).add(x).divideScalar(3);const C=m(E);_(w,S+0,v,C),_(R,S+2,M,C),_(A,S+4,x,C)}}function _(v,M,x,E){E<0&&v.x===1&&(a[M]=v.x-1),x.x===0&&x.z===0&&(a[M]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vl(t.vertices,t.indices,t.radius,t.details)}}class Ra extends vl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ra(t.radius,t.detail)}}class Tn extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*f-a;for(let M=0;M<l;M++){const x=M*u-s;g.push(x,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const M=v+l*p,x=v+l*(p+1),E=v+1+l*(p+1),w=v+1+l*p;d.push(M,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ca extends oe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const w=E/e;u.x=-t*Math.cos(i+w*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+w*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-M),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],x=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(M,x,w),(p!==n-1||c<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Te extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pa extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dm extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const fo={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Lm{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Im=new Lm;class xl{constructor(t){this.manager=t!==void 0?t:Im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}xl.DEFAULT_MATERIAL_NAME="__DEFAULT";const es=new WeakMap;class Um extends xl{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=fo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=es.get(a);u===void 0&&(u=[],es.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=ir("img");function c(){h(),e&&e(this);const u=es.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}es.delete(this),s.manager.itemEnd(t)}function l(u){h(),i&&i(u),fo.remove(`image:${t}`);const f=es.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}es.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fo.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Nm extends xl{constructor(t){super(t)}load(t,e,n,i){const s=new Ue,a=new Um(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Da extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fm extends Da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const po=new xt,Ah=new D,Rh=new D;class Uf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ch=new xt,Fs=new D,mo=new D;class Om extends Uf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ct(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch,n.coordinateSystem,n.reversedDepth)}}class gy extends Da{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Om}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ml extends Rf{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zm extends Uf{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _y extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new zm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bm extends Da{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class yl extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class km extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ph=new xt;class vy{constructor(t,e,n=0,i=1/0){this.ray=new pl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(t,e=!0,n=[]){return Bc(t,this,n,e),n.sort(Dh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Bc(t[i],this,n,e);return n.sort(Dh),n}}function Dh(r,t){return r.distance-t.distance}function Bc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Bc(s[a],t,e,!0)}}function Lh(r,t,e,n){const i=Hm(n);switch(e){case _f:return r*t;case Ms:return r*t/i.components*i.byteLength;case hl:return r*t/i.components*i.byteLength;case xf:return r*t*2/i.components*i.byteLength;case ul:return r*t*2/i.components*i.byteLength;case vf:return r*t*3/i.components*i.byteLength;case tn:return r*t*4/i.components*i.byteLength;case fl:return r*t*4/i.components*i.byteLength;case aa:case oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(r,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(r,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case wc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Dc:case Lc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ic:case Uc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Nc:case Fc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(r){switch(r){case In:case df:return{byteLength:1,components:1};case Qs:case pf:case xs:return{byteLength:2,components:1};case cl:case ll:return{byteLength:2,components:4};case fi:case ol:case Sn:return{byteLength:4,components:1};case mf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nf(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Gm(r){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];r.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(r.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:s,update:a}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jm=`#ifdef USE_AOMAP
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
#endif`,Km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f0=`#define PI 3.141592653589793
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
} // validated`,d0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p0=`vec3 transformedNormal = objectNormal;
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
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",M0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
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
#endif`,P0=`#ifdef USE_GRADIENTMAP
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
}`,D0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,F0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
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
#endif`,H0=`struct PhysicalMaterial {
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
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
#endif`,rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ug=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`float getShadowMask() {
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
}`,Rg=`#ifdef USE_SKINNING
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
#endif`,Pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vg=`uniform sampler2D t2D;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Kg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,e1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,c1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
}`,g1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,y1=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Vm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:$m,alphatest_pars_fragment:Ym,aomap_fragment:jm,aomap_pars_fragment:Km,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Qm,beginnormal_vertex:t0,bsdfs:e0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:c0,color_pars_fragment:l0,color_pars_vertex:h0,color_vertex:u0,common:f0,cube_uv_reflection_fragment:d0,defaultnormal_vertex:p0,displacementmap_pars_vertex:m0,displacementmap_vertex:g0,emissivemap_fragment:_0,emissivemap_pars_fragment:v0,colorspace_fragment:x0,colorspace_pars_fragment:M0,envmap_fragment:y0,envmap_common_pars_fragment:S0,envmap_pars_fragment:w0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:N0,envmap_vertex:E0,fog_vertex:T0,fog_pars_vertex:A0,fog_fragment:R0,fog_pars_fragment:C0,gradientmap_pars_fragment:P0,lightmap_pars_fragment:D0,lights_lambert_fragment:L0,lights_lambert_pars_fragment:I0,lights_pars_begin:U0,lights_toon_fragment:F0,lights_toon_pars_fragment:O0,lights_phong_fragment:z0,lights_phong_pars_fragment:B0,lights_physical_fragment:k0,lights_physical_pars_fragment:H0,lights_fragment_begin:G0,lights_fragment_maps:V0,lights_fragment_end:W0,logdepthbuf_fragment:X0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:Y0,map_fragment:j0,map_pars_fragment:K0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:tg,morphinstance_vertex:eg,morphcolor_vertex:ng,morphnormal_vertex:ig,morphtarget_pars_vertex:sg,morphtarget_vertex:rg,normal_fragment_begin:ag,normal_fragment_maps:og,normal_pars_fragment:cg,normal_pars_vertex:lg,normal_vertex:hg,normalmap_pars_fragment:ug,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:pg,iridescence_pars_fragment:mg,opaque_fragment:gg,packing:_g,premultiplied_alpha_fragment:vg,project_vertex:xg,dithering_fragment:Mg,dithering_pars_fragment:yg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Eg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Ag,skinbase_vertex:Rg,skinning_pars_vertex:Cg,skinning_vertex:Pg,skinnormal_vertex:Dg,specularmap_fragment:Lg,specularmap_pars_fragment:Ig,tonemapping_fragment:Ug,tonemapping_pars_fragment:Ng,transmission_fragment:Fg,transmission_pars_fragment:Og,uv_pars_fragment:zg,uv_pars_vertex:Bg,uv_vertex:kg,worldpos_vertex:Hg,background_vert:Gg,background_frag:Vg,backgroundCube_vert:Wg,backgroundCube_frag:Xg,cube_vert:qg,cube_frag:$g,depth_vert:Yg,depth_frag:jg,distanceRGBA_vert:Kg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:Qg,linedashed_vert:t1,linedashed_frag:e1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:a1,meshmatcap_frag:o1,meshnormal_vert:c1,meshnormal_frag:l1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:f1,meshphysical_frag:d1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:_1,shadow_vert:v1,shadow_frag:x1,sprite_vert:M1,sprite_frag:y1},ct={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Cn={basic:{uniforms:He([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:He([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:He([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:He([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:He([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:He([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:He([ct.points,ct.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:He([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:He([ct.common,ct.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:He([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:He([ct.sprite,ct.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:He([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:He([ct.lights,ct.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Cn.physical={uniforms:He([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Gr={r:0,b:0,g:0},xi=new en,S1=new xt;function w1(r,t,e,n,i,s,a){const o=new Ft(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const E=g(M);E===null?p(o,c):E&&E.isColor&&(p(E,1),x=!0);const w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===Ea)?(h===void 0&&(h=new xe(new je(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:gs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(x.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(xi)),h.material.toneMapped=Jt.getTransfer(E.colorSpace)!==re,(u!==E||f!==E.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new xe(new Tn(2,2),new Xe({name:"BackgroundMaterial",uniforms:gs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(E.colorSpace)!==re,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,x){M.getRGB(Gr,Af(r)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:_,addToRenderList:m,dispose:v}}function b1(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null);let s=i,a=!1;function o(S,C,U,F,k){let W=!1;const X=u(F,U,C);s!==X&&(s=X,l(s.object)),W=d(S,F,U,k),W&&g(S,F,U,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(S,C,U,F),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,C,U){const F=U.wireframe===!0;let k=n[S.id];k===void 0&&(k={},n[S.id]=k);let W=k[C.id];W===void 0&&(W={},k[C.id]=W);let X=W[F];return X===void 0&&(X=f(c()),W[F]=X),X}function f(S){const C=[],U=[],F=[];for(let k=0;k<e;k++)C[k]=0,U[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,C,U,F){const k=s.attributes,W=C.attributes;let X=0;const J=U.getAttributes();for(const V in J)if(J[V].location>=0){const lt=k[V];let pt=W[V];if(pt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),lt===void 0||lt.attribute!==pt||pt&&lt.data!==pt.data)return!0;X++}return s.attributesNum!==X||s.index!==F}function g(S,C,U,F){const k={},W=C.attributes;let X=0;const J=U.getAttributes();for(const V in J)if(J[V].location>=0){let lt=W[V];lt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));const pt={};pt.attribute=lt,lt&&lt.data&&(pt.data=lt.data),k[V]=pt,X++}s.attributes=k,s.attributesNum=X,s.index=F}function _(){const S=s.newAttributes;for(let C=0,U=S.length;C<U;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const U=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;U[S]=1,F[S]===0&&(r.enableVertexAttribArray(S),F[S]=1),k[S]!==C&&(r.vertexAttribDivisor(S,C),k[S]=C)}function v(){const S=s.newAttributes,C=s.enabledAttributes;for(let U=0,F=C.length;U<F;U++)C[U]!==S[U]&&(r.disableVertexAttribArray(U),C[U]=0)}function M(S,C,U,F,k,W,X){X===!0?r.vertexAttribIPointer(S,C,U,k,W):r.vertexAttribPointer(S,C,U,F,k,W)}function x(S,C,U,F){_();const k=F.attributes,W=U.getAttributes(),X=C.defaultAttributeValues;for(const J in W){const V=W[J];if(V.location>=0){let st=k[J];if(st===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const lt=st.normalized,pt=st.itemSize,Gt=t.get(st);if(Gt===void 0)continue;const le=Gt.buffer,pe=Gt.type,te=Gt.bytesPerElement,Y=pe===r.INT||pe===r.UNSIGNED_INT||st.gpuType===ol;if(st.isInterleavedBufferAttribute){const Z=st.data,_t=Z.stride,Ot=st.offset;if(Z.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)p(V.location+At,Z.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);r.bindBuffer(r.ARRAY_BUFFER,le);for(let At=0;At<V.locationSize;At++)M(V.location+At,pt/V.locationSize,pe,lt,_t*te,(Ot+pt/V.locationSize*At)*te,Y)}else{if(st.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z,st.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);r.bindBuffer(r.ARRAY_BUFFER,le);for(let Z=0;Z<V.locationSize;Z++)M(V.location+Z,pt/V.locationSize,pe,lt,pt*te,pt/V.locationSize*Z*te,Y)}}else if(X!==void 0){const lt=X[J];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(V.location,lt);break;case 3:r.vertexAttrib3fv(V.location,lt);break;case 4:r.vertexAttrib4fv(V.location,lt);break;default:r.vertexAttrib1fv(V.location,lt)}}}}v()}function E(){A();for(const S in n){const C=n[S];for(const U in C){const F=C[U];for(const k in F)h(F[k].object),delete F[k];delete C[U]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const U in C){const F=C[U];for(const k in F)h(F[k].object),delete F[k];delete C[U]}delete n[S.id]}function R(S){for(const C in n){const U=n[C];if(U[S.id]===void 0)continue;const F=U[S.id];for(const k in F)h(F[k].object),delete F[k];delete U[S.id]}}function A(){y(),a=!0,s!==i&&(s=i,l(s.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function E1(r,t,e){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function T1(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==tn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const A=R===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==In&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Sn&&!A)}function c(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function A1(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new wi,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{const v=s?0:n,M=v*4;let x=p.clippingState||null;c.value=x,x=h(g,f,M,d);for(let E=0;E!==M;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function R1(r){let t=new WeakMap;function e(a,o){return o===ac?a.mapping=ds:o===oc&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ac||o===oc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Mm(c.height);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const cs=4,Ih=[.125,.215,.35,.446,.526,.582],Ai=20,go=new Ml,Uh=new Ft;let _o=null,vo=0,xo=0,Mo=!1;const bi=(1+Math.sqrt(5))/2,ns=1/bi,Nh=[new D(-bi,ns,0),new D(bi,ns,0),new D(-ns,0,bi),new D(ns,0,bi),new D(0,bi,-ns),new D(0,bi,ns),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],C1=new D;class Fh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=C1}=s;_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_o,vo,xo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_o=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:xs,format:tn,colorSpace:ms,depthBuffer:!1},i=Oh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(s)),this._blurMaterial=D1(s,t,e)}return i}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,go)}_sceneToCubeUV(t,e,n,i,s){const c=new ln(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Uh),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Ss({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new xe(new je,_);let p=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(Uh),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[M],s.y,s.z)):x===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[M]));const E=this._cubeSize;Vr(i,x*E,M>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ds||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zh());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,go)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nh[(i-s-1)%Nh.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new xe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):Ai;m>Ai&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ai}`);const p=[];let v=0;for(let R=0;R<Ai;++R){const A=R/_,y=Math.exp(-A*A/2);p.push(y),R===0?v+=y:R<m&&(v+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[i],E=3*x*(i>M-cs?i-M+cs:0),w=4*(this._cubeSize-x);Vr(e,E,w,3*x,2*x),c.setRenderTarget(e),c.render(u,go)}}function P1(r){const t=[],e=[],n=[];let i=r;const s=r-cs+1+Ih.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>r-cs?c=Ih[a-r+cs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){const R=w%3*2/3-1,A=w>2?0:-1,y=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];v.set(y,_*g*w),M.set(f,m*g*w);const S=[w,w,w,w,w,w];x.set(S,p*g*w)}const E=new oe;E.setAttribute("position",new ne(v,_)),E.setAttribute("uv",new ne(M,m)),E.setAttribute("faceIndex",new ne(x,p)),t.push(E),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oh(r,t,e){const n=new Ln(r,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function D1(r,t,e){const n=new Float32Array(Ai),i=new D(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function zh(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Bh(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function L1(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ac||c===oc,h=c===ds||c===ps;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Fh(r)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Fh(r)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function I1(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function U1(r,t,e,n){const i={},s=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],r.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const v=d.array;_=d.version;for(let M=0,x=v.length;M<x;M+=3){const E=v[M+0],w=v[M+1],R=v[M+2];f.push(E,w,w,R,R,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const E=M+0,w=M+1,R=M+2;f.push(E,w,w,R,R,E)}}else return;const m=new(Sf(f)?Tf:Ef)(f,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function N1(r,t,e){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function O1(r,t,e){const n=new WeakMap,i=new jt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const w=new Float32Array(x*E*4*u),R=new wf(w,x,E,u);R.type=Sn,R.needsUpdate=!0;const A=M*4;for(let S=0;S<u;S++){const C=m[S],U=p[S],F=v[S],k=x*E*4*S;for(let W=0;W<C.count;W++){const X=W*A;d===!0&&(i.fromBufferAttribute(C,W),w[k+X+0]=i.x,w[k+X+1]=i.y,w[k+X+2]=i.z,w[k+X+3]=0),g===!0&&(i.fromBufferAttribute(U,W),w[k+X+4]=i.x,w[k+X+5]=i.y,w[k+X+6]=i.z,w[k+X+7]=0),_===!0&&(i.fromBufferAttribute(F,W),w[k+X+8]=i.x,w[k+X+9]=i.y,w[k+X+10]=i.z,w[k+X+11]=F.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new Ct(x,E)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function z1(r,t,e,n){let i=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const Ff=new Ue,kh=new gl(1,1),Of=new wf,zf=new im,Bf=new Cf,Hh=[],Gh=[],Vh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function ws(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Hh[i];if(s===void 0&&(s=new Float32Array(i),Hh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Re(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Ce(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function La(r,t){let e=Gh[t];e===void 0&&(e=new Int32Array(t),Gh[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function B1(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function k1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2fv(this.addr,t),Ce(e,t)}}function H1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;r.uniform3fv(this.addr,t),Ce(e,t)}}function G1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4fv(this.addr,t),Ce(e,t)}}function V1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Xh.set(n),r.uniformMatrix2fv(this.addr,!1,Xh),Ce(e,n)}}function W1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Wh.set(n),r.uniformMatrix3fv(this.addr,!1,Wh),Ce(e,n)}}function X1(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Vh.set(n),r.uniformMatrix4fv(this.addr,!1,Vh),Ce(e,n)}}function q1(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function $1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2iv(this.addr,t),Ce(e,t)}}function Y1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;r.uniform3iv(this.addr,t),Ce(e,t)}}function j1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4iv(this.addr,t),Ce(e,t)}}function K1(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Z1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;r.uniform2uiv(this.addr,t),Ce(e,t)}}function J1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;r.uniform3uiv(this.addr,t),Ce(e,t)}}function Q1(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;r.uniform4uiv(this.addr,t),Ce(e,t)}}function t_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(kh.compareFunction=yf,s=kh):s=Ff,e.setTexture2D(t||s,i)}function e_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zf,i)}function n_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Bf,i)}function i_(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Of,i)}function s_(r){switch(r){case 5126:return B1;case 35664:return k1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return $1;case 35668:case 35672:return Y1;case 35669:case 35673:return j1;case 5125:return K1;case 36294:return Z1;case 36295:return J1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}function r_(r,t){r.uniform1fv(this.addr,t)}function a_(r,t){const e=ws(t,this.size,2);r.uniform2fv(this.addr,e)}function o_(r,t){const e=ws(t,this.size,3);r.uniform3fv(this.addr,e)}function c_(r,t){const e=ws(t,this.size,4);r.uniform4fv(this.addr,e)}function l_(r,t){const e=ws(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function h_(r,t){const e=ws(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function u_(r,t){const e=ws(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function f_(r,t){r.uniform1iv(this.addr,t)}function d_(r,t){r.uniform2iv(this.addr,t)}function p_(r,t){r.uniform3iv(this.addr,t)}function m_(r,t){r.uniform4iv(this.addr,t)}function g_(r,t){r.uniform1uiv(this.addr,t)}function __(r,t){r.uniform2uiv(this.addr,t)}function v_(r,t){r.uniform3uiv(this.addr,t)}function x_(r,t){r.uniform4uiv(this.addr,t)}function M_(r,t,e){const n=this.cache,i=t.length,s=La(e,i);Re(n,s)||(r.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Ff,s[a])}function y_(r,t,e){const n=this.cache,i=t.length,s=La(e,i);Re(n,s)||(r.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zf,s[a])}function S_(r,t,e){const n=this.cache,i=t.length,s=La(e,i);Re(n,s)||(r.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Bf,s[a])}function w_(r,t,e){const n=this.cache,i=t.length,s=La(e,i);Re(n,s)||(r.uniform1iv(this.addr,s),Ce(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Of,s[a])}function b_(r){switch(r){case 5126:return r_;case 35664:return a_;case 35665:return o_;case 35666:return c_;case 35674:return l_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}class E_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s_(e.type)}}class T_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}}class A_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const yo=/(\w+)(\])?(\[|\.)?/g;function qh(r,t){r.seq.push(t),r.map[t.id]=t}function R_(r,t,e){const n=r.name,i=n.length;for(yo.lastIndex=0;;){const s=yo.exec(n),a=yo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){qh(e,l===void 0?new E_(o,r,t):new T_(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new A_(o),qh(e,u)),e=u}}}class ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);R_(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function $h(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const C_=37297;let P_=0;function D_(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Yh=new Wt;function L_(r){Jt._getMatrix(Yh,Jt.workingColorSpace,r);const t=`mat3( ${Yh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(r)){case ma:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function jh(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+D_(r.getShaderSource(t),o)}else return s}function I_(r,t){const e=L_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function U_(r,t){let e;switch(t){case Lp:e="Linear";break;case Ip:e="Reinhard";break;case Up:e="Cineon";break;case Np:e="ACESFilmic";break;case Op:e="AgX";break;case zp:e="Neutral";break;case Fp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new D;function N_(){Jt.getLuminanceCoefficients(Wr);const r=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function O_(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z_(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ws(r){return r!==""}function Kh(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(r){return r.replace(B_,H_)}const k_=new Map;function H_(r,t){let e=Bt[t];if(e===void 0){const n=k_.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(r){return r.replace(G_,V_)}function V_(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function W_(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===lf?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===dp?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function X_(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function q_(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function $_(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case al:t="ENVMAP_BLENDING_MULTIPLY";break;case Pp:t="ENVMAP_BLENDING_MIX";break;case Dp:t="ENVMAP_BLENDING_ADD";break}return t}function Y_(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j_(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=W_(e),l=X_(e),h=q_(e),u=$_(e),f=Y_(e),d=F_(e),g=O_(s),_=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Bt.tonemapping_pars_fragment:"",e.toneMapping!==ci?U_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,I_("linearToOutputTexel",e.outputColorSpace),N_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),a=kc(a),a=Kh(a,e),a=Zh(a,e),o=kc(o),o=Kh(o,e),o=Zh(o,e),a=Jh(a),o=Jh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+a,x=v+p+o,E=$h(i,i.VERTEX_SHADER,M),w=$h(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(C){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(E)||"",k=i.getShaderInfoLog(w)||"",W=U.trim(),X=F.trim(),J=k.trim();let V=!0,st=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,w);else{const lt=jh(i,E,"vertex"),pt=jh(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+lt+`
`+pt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||J==="")&&(st=!1);st&&(C.diagnostics={runnable:V,programLog:W,vertexShader:{log:X,prefix:m},fragmentShader:{log:J,prefix:p}})}i.deleteShader(E),i.deleteShader(w),A=new ha(i,_),y=z_(i,_)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,C_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let K_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new J_(t),e.set(t,n)),n}}class J_{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}}function Q_(r,t,e,n,i,s,a){const o=new ml,c=new Z_,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,U,F){const k=U.fog,W=F.geometry,X=y.isMeshStandardMaterial?U.environment:null,J=(y.isMeshStandardMaterial?e:t).get(y.envMap||X),V=J&&J.mapping===Ea?J.image.height:null,st=g[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const lt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=lt!==void 0?lt.length:0;let Gt=0;W.morphAttributes.position!==void 0&&(Gt=1),W.morphAttributes.normal!==void 0&&(Gt=2),W.morphAttributes.color!==void 0&&(Gt=3);let le,pe,te,Y;if(st){const ee=Cn[st];le=ee.vertexShader,pe=ee.fragmentShader}else le=y.vertexShader,pe=y.fragmentShader,c.update(y),te=c.getVertexShaderID(y),Y=c.getFragmentShaderID(y);const Z=r.getRenderTarget(),_t=r.state.buffers.depth.getReversed(),Ot=F.isInstancedMesh===!0,At=F.isBatchedMesh===!0,Kt=!!y.map,Fe=!!y.matcap,L=!!J,me=!!y.aoMap,Ht=!!y.lightMap,It=!!y.bumpMap,yt=!!y.normalMap,ge=!!y.displacementMap,St=!!y.emissiveMap,Xt=!!y.metalnessMap,Pe=!!y.roughnessMap,we=y.anisotropy>0,P=y.clearcoat>0,b=y.dispersion>0,B=y.iridescence>0,$=y.sheen>0,K=y.transmission>0,q=we&&!!y.anisotropyMap,Tt=P&&!!y.clearcoatMap,rt=P&&!!y.clearcoatNormalMap,wt=P&&!!y.clearcoatRoughnessMap,bt=B&&!!y.iridescenceMap,nt=B&&!!y.iridescenceThicknessMap,ft=$&&!!y.sheenColorMap,Lt=$&&!!y.sheenRoughnessMap,Et=!!y.specularMap,ht=!!y.specularColorMap,Vt=!!y.specularIntensityMap,N=K&&!!y.transmissionMap,it=K&&!!y.thicknessMap,at=!!y.gradientMap,mt=!!y.alphaMap,Q=y.alphaTest>0,j=!!y.alphaHash,Mt=!!y.extensions;let kt=ci;y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(kt=r.toneMapping);const he={shaderID:st,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:pe,defines:y.defines,customVertexShaderID:te,customFragmentShaderID:Y,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:At,batchingColor:At&&F._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&F.instanceColor!==null,instancingMorph:Ot&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ms,alphaToCoverage:!!y.alphaToCoverage,map:Kt,matcap:Fe,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:V,aoMap:me,lightMap:Ht,bumpMap:It,normalMap:yt,displacementMap:f&&ge,emissiveMap:St,normalMapObjectSpace:yt&&y.normalMapType===Hp,normalMapTangentSpace:yt&&y.normalMapType===Mf,metalnessMap:Xt,roughnessMap:Pe,anisotropy:we,anisotropyMap:q,clearcoat:P,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:wt,dispersion:b,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:ft,sheenRoughnessMap:Lt,specularMap:Et,specularColorMap:ht,specularIntensityMap:Vt,transmission:K,transmissionMap:N,thicknessMap:it,gradientMap:at,opaque:y.transparent===!1&&y.blending===oi&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:Q,alphaHash:j,combine:y.combine,mapUv:Kt&&_(y.map.channel),aoMapUv:me&&_(y.aoMap.channel),lightMapUv:Ht&&_(y.lightMap.channel),bumpMapUv:It&&_(y.bumpMap.channel),normalMapUv:yt&&_(y.normalMap.channel),displacementMapUv:ge&&_(y.displacementMap.channel),emissiveMapUv:St&&_(y.emissiveMap.channel),metalnessMapUv:Xt&&_(y.metalnessMap.channel),roughnessMapUv:Pe&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:Tt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(y.sheenRoughnessMap.channel),specularMapUv:Et&&_(y.specularMap.channel),specularColorMapUv:ht&&_(y.specularColorMap.channel),specularIntensityMapUv:Vt&&_(y.specularIntensityMap.channel),transmissionMapUv:N&&_(y.transmissionMap.channel),thicknessMapUv:it&&_(y.thicknessMap.channel),alphaMapUv:mt&&_(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||we),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Kt||mt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:Kt&&y.map.isVideoTexture===!0&&Jt.getTransfer(y.map.colorSpace)===re,decodeVideoTextureEmissive:St&&y.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(y.emissiveMap.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ye,flipSided:y.side===Ve,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(v(S,y),M(S,y),S.push(r.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const S=g[y.type];let C;if(S){const U=Cn[S];C=gm.clone(U.uniforms)}else C=y.uniforms;return C}function E(y,S){let C;for(let U=0,F=h.length;U<F;U++){const k=h[U];if(k.cacheKey===S){C=k,++C.usedTimes;break}}return C===void 0&&(C=new j_(r,S,y,s),h.push(C)),C}function w(y){if(--y.usedTimes===0){const S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:A}}function tv(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function ev(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function tu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function eu(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||ev),n.length>1&&n.sort(f||tu),i.length>1&&i.sort(f||tu)}function h(){for(let u=t,f=r.length;u<f;u++){const d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function nv(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new eu,r.set(n,[a])):i>=s.length?(a=new eu,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function iv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ft};break;case"SpotLight":e={position:new D,direction:new D,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function sv(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let rv=0;function av(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ov(r){const t=new iv,e=sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,s=new xt,a=new xt;function o(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,v=0,M=0,x=0,E=0,w=0,R=0;l.sort(av);for(let y=0,S=l.length;y<S;y++){const C=l[y],U=C.color,F=C.intensity,k=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*F,u+=U.g*F,f+=U.b*F;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],F);R++}else if(C.isDirectionalLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=X,d++}else if(C.isSpotLight){const X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(U).multiplyScalar(F),X.distance=k,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const J=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,J.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=W,x++}_++}else if(C.isRectAreaLight){const X=t.get(C);X.color.copy(U).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=X,g++}else if(C.isHemisphereLight){const X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,A.directionalLength=d,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=R,n.version=rv++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const M=l[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function nu(r){const t=new ov(r),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function cv(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new nu(r),t.set(i,[o])):s>=a.length?(o=new nu(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`;function uv(r,t,e){let n=new Aa;const i=new Ct,s=new Ct,a=new jt,o=new Pa({depthPacking:Ta}),c=new Dm,l={},h=e.maxTextureSize,u={[ui]:Ve,[Ve]:ui,[Ye]:Ye},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new oe;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lf;let p=this.type;this.render=function(w,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const y=r.getRenderTarget(),S=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Xn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=p!==Vn&&this.type===Vn,k=p===Vn&&this.type!==Vn;for(let W=0,X=w.length;W<X;W++){const J=w[W],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const st=V.getFrameExtents();if(i.multiply(st),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,V.mapSize.y=s.y)),V.map===null||F===!0||k===!0){const pt=this.type!==Vn?{minFilter:We,magFilter:We}:{};V.map!==null&&V.map.dispose(),V.map=new Ln(i.x,i.y,pt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();const lt=V.getViewportCount();for(let pt=0;pt<lt;pt++){const Gt=V.getViewport(pt);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),U.viewport(a),V.updateMatrices(J,pt),n=V.getFrustum(),x(R,A,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Vn&&v(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(y,S,C)};function v(w,R){const A=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ln(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(R,null,A,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(R,null,A,d,_,null)}function M(w,R,A,y){let S=null;const C=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?c:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=S.uuid,F=R.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let W=k[F];W===void 0&&(W=S.clone(),k[F]=W,R.addEventListener("dispose",E)),S=W}if(S.visible=R.visible,S.wireframe=R.wireframe,y===Vn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=r.properties.get(S);U.light=A}return S}function x(w,R,A,y,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Vn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);const F=t.update(w),k=w.material;if(Array.isArray(k)){const W=F.groups;for(let X=0,J=W.length;X<J;X++){const V=W[X],st=k[V.materialIndex];if(st&&st.visible){const lt=M(w,st,y,S);w.onBeforeShadow(r,w,R,A,F,lt,V),r.renderBufferDirect(A,null,F,lt,w,V),w.onAfterShadow(r,w,R,A,F,lt,V)}}}else if(k.visible){const W=M(w,k,y,S);w.onBeforeShadow(r,w,R,A,F,W,null),r.renderBufferDirect(A,null,F,W,w,null),w.onAfterShadow(r,w,R,A,F,W,null)}}const U=w.children;for(let F=0,k=U.length;F<k;F++)x(U[F],R,A,y,S)}function E(w){w.target.removeEventListener("dispose",E);for(const A in l){const y=l[A],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const fv={[Qo]:tc,[ec]:sc,[nc]:rc,[fs]:ic,[tc]:Qo,[sc]:ec,[rc]:nc,[ic]:fs};function dv(r,t){function e(){let N=!1;const it=new jt;let at=null;const mt=new jt(0,0,0,0);return{setMask:function(Q){at!==Q&&!N&&(r.colorMask(Q,Q,Q,Q),at=Q)},setLocked:function(Q){N=Q},setClear:function(Q,j,Mt,kt,he){he===!0&&(Q*=kt,j*=kt,Mt*=kt),it.set(Q,j,Mt,kt),mt.equals(it)===!1&&(r.clearColor(Q,j,Mt,kt),mt.copy(it))},reset:function(){N=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,at=null,mt=null,Q=null;return{setReversed:function(j){if(it!==j){const Mt=t.get("EXT_clip_control");j?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),it=j;const kt=Q;Q=null,this.setClear(kt)}},getReversed:function(){return it},setTest:function(j){j?Z(r.DEPTH_TEST):_t(r.DEPTH_TEST)},setMask:function(j){at!==j&&!N&&(r.depthMask(j),at=j)},setFunc:function(j){if(it&&(j=fv[j]),mt!==j){switch(j){case Qo:r.depthFunc(r.NEVER);break;case tc:r.depthFunc(r.ALWAYS);break;case ec:r.depthFunc(r.LESS);break;case fs:r.depthFunc(r.LEQUAL);break;case nc:r.depthFunc(r.EQUAL);break;case ic:r.depthFunc(r.GEQUAL);break;case sc:r.depthFunc(r.GREATER);break;case rc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}mt=j}},setLocked:function(j){N=j},setClear:function(j){Q!==j&&(it&&(j=1-j),r.clearDepth(j),Q=j)},reset:function(){N=!1,at=null,mt=null,Q=null,it=!1}}}function i(){let N=!1,it=null,at=null,mt=null,Q=null,j=null,Mt=null,kt=null,he=null;return{setTest:function(ee){N||(ee?Z(r.STENCIL_TEST):_t(r.STENCIL_TEST))},setMask:function(ee){it!==ee&&!N&&(r.stencilMask(ee),it=ee)},setFunc:function(ee,Nn,An){(at!==ee||mt!==Nn||Q!==An)&&(r.stencilFunc(ee,Nn,An),at=ee,mt=Nn,Q=An)},setOp:function(ee,Nn,An){(j!==ee||Mt!==Nn||kt!==An)&&(r.stencilOp(ee,Nn,An),j=ee,Mt=Nn,kt=An)},setLocked:function(ee){N=ee},setClear:function(ee){he!==ee&&(r.clearStencil(ee),he=ee)},reset:function(){N=!1,it=null,at=null,mt=null,Q=null,j=null,Mt=null,kt=null,he=null}}}const s=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,E=null,w=null,R=new Ft(0,0,0),A=0,y=!1,S=null,C=null,U=null,F=null,k=null;const W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const V=r.getParameter(r.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=J>=2);let st=null,lt={};const pt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),le=new jt().fromArray(pt),pe=new jt().fromArray(Gt);function te(N,it,at,mt){const Q=new Uint8Array(4),j=r.createTexture();r.bindTexture(N,j),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Mt=0;Mt<at;Mt++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,mt,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(it+Mt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return j}const Y={};Y[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(r.DEPTH_TEST),a.setFunc(fs),It(!1),yt(Kl),Z(r.CULL_FACE),me(Xn);function Z(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function _t(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function Ot(N,it){return u[N]!==it?(r.bindFramebuffer(N,it),u[N]=it,N===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=it),N===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=it),!0):!1}function At(N,it){let at=d,mt=!1;if(N){at=f.get(it),at===void 0&&(at=[],f.set(it,at));const Q=N.textures;if(at.length!==Q.length||at[0]!==r.COLOR_ATTACHMENT0){for(let j=0,Mt=Q.length;j<Mt;j++)at[j]=r.COLOR_ATTACHMENT0+j;at.length=Q.length,mt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,mt=!0);mt&&r.drawBuffers(at)}function Kt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}const Fe={[Ti]:r.FUNC_ADD,[pp]:r.FUNC_SUBTRACT,[mp]:r.FUNC_REVERSE_SUBTRACT};Fe[gp]=r.MIN,Fe[_p]=r.MAX;const L={[uf]:r.ZERO,[vp]:r.ONE,[xp]:r.SRC_COLOR,[pa]:r.SRC_ALPHA,[Ep]:r.SRC_ALPHA_SATURATE,[wp]:r.DST_COLOR,[yp]:r.DST_ALPHA,[Mp]:r.ONE_MINUS_SRC_COLOR,[Js]:r.ONE_MINUS_SRC_ALPHA,[bp]:r.ONE_MINUS_DST_COLOR,[Sp]:r.ONE_MINUS_DST_ALPHA,[Tp]:r.CONSTANT_COLOR,[Ap]:r.ONE_MINUS_CONSTANT_COLOR,[Rp]:r.CONSTANT_ALPHA,[Cp]:r.ONE_MINUS_CONSTANT_ALPHA};function me(N,it,at,mt,Q,j,Mt,kt,he,ee){if(N===Xn){_===!0&&(_t(r.BLEND),_=!1);return}if(_===!1&&(Z(r.BLEND),_=!0),N!==hf){if(N!==m||ee!==y){if((p!==Ti||x!==Ti)&&(r.blendEquation(r.FUNC_ADD),p=Ti,x=Ti),ee)switch(N){case oi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zs:r.blendFunc(r.ONE,r.ONE);break;case Zl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case oi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,M=null,E=null,w=null,R.set(0,0,0),A=0,m=N,y=ee}return}Q=Q||it,j=j||at,Mt=Mt||mt,(it!==p||Q!==x)&&(r.blendEquationSeparate(Fe[it],Fe[Q]),p=it,x=Q),(at!==v||mt!==M||j!==E||Mt!==w)&&(r.blendFuncSeparate(L[at],L[mt],L[j],L[Mt]),v=at,M=mt,E=j,w=Mt),(kt.equals(R)===!1||he!==A)&&(r.blendColor(kt.r,kt.g,kt.b,he),R.copy(kt),A=he),m=N,y=!1}function Ht(N,it){N.side===Ye?_t(r.CULL_FACE):Z(r.CULL_FACE);let at=N.side===Ve;it&&(at=!at),It(at),N.blending===oi&&N.transparent===!1?me(Xn):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const mt=N.stencilWrite;o.setTest(mt),mt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),St(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):_t(r.SAMPLE_ALPHA_TO_COVERAGE)}function It(N){S!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),S=N)}function yt(N){N!==up?(Z(r.CULL_FACE),N!==C&&(N===Kl?r.cullFace(r.BACK):N===fp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_t(r.CULL_FACE),C=N}function ge(N){N!==U&&(X&&r.lineWidth(N),U=N)}function St(N,it,at){N?(Z(r.POLYGON_OFFSET_FILL),(F!==it||k!==at)&&(r.polygonOffset(it,at),F=it,k=at)):_t(r.POLYGON_OFFSET_FILL)}function Xt(N){N?Z(r.SCISSOR_TEST):_t(r.SCISSOR_TEST)}function Pe(N){N===void 0&&(N=r.TEXTURE0+W-1),st!==N&&(r.activeTexture(N),st=N)}function we(N,it,at){at===void 0&&(st===null?at=r.TEXTURE0+W-1:at=st);let mt=lt[at];mt===void 0&&(mt={type:void 0,texture:void 0},lt[at]=mt),(mt.type!==N||mt.texture!==it)&&(st!==at&&(r.activeTexture(at),st=at),r.bindTexture(N,it||Y[N]),mt.type=N,mt.texture=it)}function P(){const N=lt[st];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{r.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{r.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{r.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{r.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{r.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{r.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(N){le.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function Lt(N){pe.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),pe.copy(N))}function Et(N,it){let at=l.get(it);at===void 0&&(at=new WeakMap,l.set(it,at));let mt=at.get(N);mt===void 0&&(mt=r.getUniformBlockIndex(it,N.name),at.set(N,mt))}function ht(N,it){const mt=l.get(it).get(N);c.get(it)!==mt&&(r.uniformBlockBinding(it,mt,N.__bindingPointIndex),c.set(it,mt))}function Vt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},st=null,lt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,E=null,w=null,R=new Ft(0,0,0),A=0,y=!1,S=null,C=null,U=null,F=null,k=null,le.set(0,0,r.canvas.width,r.canvas.height),pe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:_t,bindFramebuffer:Ot,drawBuffers:At,useProgram:Kt,setBlending:me,setMaterial:Ht,setFlipSided:It,setCullFace:yt,setLineWidth:ge,setPolygonOffset:St,setScissorTest:Xt,activeTexture:Pe,bindTexture:we,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:bt,texImage3D:nt,updateUBOMapping:Et,uniformBlockBinding:ht,texStorage2D:rt,texStorage3D:wt,texSubImage2D:$,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:ft,viewport:Lt,reset:Vt}}function pv(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return d?new OffscreenCanvas(P,b):ir("canvas")}function _(P,b,B){let $=1;const K=we(P);if((K.width>B||K.height>B)&&($=B/Math.max(K.width,K.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor($*K.width),Tt=Math.floor($*K.height);u===void 0&&(u=g(q,Tt));const rt=b?g(q,Tt):u;return rt.width=q,rt.height=Tt,rt.getContext("2d").drawImage(P,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+Tt+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,b,B,$,K=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=b;if(b===r.RED&&(B===r.FLOAT&&(q=r.R32F),B===r.HALF_FLOAT&&(q=r.R16F),B===r.UNSIGNED_BYTE&&(q=r.R8)),b===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.R8UI),B===r.UNSIGNED_SHORT&&(q=r.R16UI),B===r.UNSIGNED_INT&&(q=r.R32UI),B===r.BYTE&&(q=r.R8I),B===r.SHORT&&(q=r.R16I),B===r.INT&&(q=r.R32I)),b===r.RG&&(B===r.FLOAT&&(q=r.RG32F),B===r.HALF_FLOAT&&(q=r.RG16F),B===r.UNSIGNED_BYTE&&(q=r.RG8)),b===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RG8UI),B===r.UNSIGNED_SHORT&&(q=r.RG16UI),B===r.UNSIGNED_INT&&(q=r.RG32UI),B===r.BYTE&&(q=r.RG8I),B===r.SHORT&&(q=r.RG16I),B===r.INT&&(q=r.RG32I)),b===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGB8UI),B===r.UNSIGNED_SHORT&&(q=r.RGB16UI),B===r.UNSIGNED_INT&&(q=r.RGB32UI),B===r.BYTE&&(q=r.RGB8I),B===r.SHORT&&(q=r.RGB16I),B===r.INT&&(q=r.RGB32I)),b===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(q=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(q=r.RGBA16UI),B===r.UNSIGNED_INT&&(q=r.RGBA32UI),B===r.BYTE&&(q=r.RGBA8I),B===r.SHORT&&(q=r.RGBA16I),B===r.INT&&(q=r.RGBA32I)),b===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(q=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(q=r.R11F_G11F_B10F)),b===r.RGBA){const Tt=K?ma:Jt.getTransfer($);B===r.FLOAT&&(q=r.RGBA32F),B===r.HALF_FLOAT&&(q=r.RGBA16F),B===r.UNSIGNED_BYTE&&(q=Tt===re?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(q=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(q=r.RGB5_A1)}return(q===r.R16F||q===r.R32F||q===r.RG16F||q===r.RG32F||q===r.RGBA16F||q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(P,b){let B;return P?b===null||b===fi||b===tr?B=r.DEPTH24_STENCIL8:b===Sn?B=r.DEPTH32F_STENCIL8:b===Qs&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===tr?B=r.DEPTH_COMPONENT24:b===Sn?B=r.DEPTH_COMPONENT32F:b===Qs&&(B=r.DEPTH_COMPONENT16),B}function E(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==We&&P.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function w(P){const b=P.target;b.removeEventListener("dispose",w),A(b),b.isVideoTexture&&h.delete(b)}function R(P){const b=P.target;b.removeEventListener("dispose",R),S(b)}function A(P){const b=n.get(P);if(b.__webglInit===void 0)return;const B=P.source,$=f.get(B);if($){const K=$[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&y(P),Object.keys($).length===0&&f.delete(B)}n.remove(P)}function y(P){const b=n.get(P);r.deleteTexture(b.__webglTexture);const B=P.source,$=f.get(B);delete $[b.__cacheKey],a.memory.textures--}function S(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let K=0;K<b.__webglFramebuffer[$].length;K++)r.deleteFramebuffer(b.__webglFramebuffer[$][K]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const B=P.textures;for(let $=0,K=B.length;$<K;$++){const q=n.get(B[$]);q.__webglTexture&&(r.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(B[$])}n.remove(P)}let C=0;function U(){C=0}function F(){const P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function k(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function W(P,b){const B=n.get(P);if(P.isVideoTexture&&Xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,P,b);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+b)}function X(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Y(B,P,b);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+b)}function J(P,b){const B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Y(B,P,b);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+b)}function V(P,b){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Z(B,P,b);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+b)}const st={[Ii]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[cc]:r.MIRRORED_REPEAT},lt={[We]:r.NEAREST,[Bp]:r.NEAREST_MIPMAP_NEAREST,[vr]:r.NEAREST_MIPMAP_LINEAR,[Ge]:r.LINEAR,[Ba]:r.LINEAR_MIPMAP_NEAREST,[Ci]:r.LINEAR_MIPMAP_LINEAR},pt={[Gp]:r.NEVER,[Yp]:r.ALWAYS,[Vp]:r.LESS,[yf]:r.LEQUAL,[Wp]:r.EQUAL,[$p]:r.GEQUAL,[Xp]:r.GREATER,[qp]:r.NOTEQUAL};function Gt(P,b){if(b.type===Sn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ge||b.magFilter===Ba||b.magFilter===vr||b.magFilter===Ci||b.minFilter===Ge||b.minFilter===Ba||b.minFilter===vr||b.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,st[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,st[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,st[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,lt[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,lt[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===We||b.minFilter!==vr&&b.minFilter!==Ci||b.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function le(P,b){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",w));const $=b.source;let K=f.get($);K===void 0&&(K={},f.set($,K));const q=k(b);if(q!==P.__cacheKey){K[q]===void 0&&(K[q]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[q].usedTimes++;const Tt=K[P.__cacheKey];Tt!==void 0&&(K[P.__cacheKey].usedTimes--,Tt.usedTimes===0&&y(b)),P.__cacheKey=q,P.__webglTexture=K[q].texture}return B}function pe(P,b,B){return Math.floor(Math.floor(P/B)/b)}function te(P,b,B,$){const q=P.updateRanges;if(q.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,B,$,b.data);else{q.sort((nt,ft)=>nt.start-ft.start);let Tt=0;for(let nt=1;nt<q.length;nt++){const ft=q[Tt],Lt=q[nt],Et=ft.start+ft.count,ht=pe(Lt.start,b.width,4),Vt=pe(ft.start,b.width,4);Lt.start<=Et+1&&ht===Vt&&pe(Lt.start+Lt.count-1,b.width,4)===ht?ft.count=Math.max(ft.count,Lt.start+Lt.count-ft.start):(++Tt,q[Tt]=Lt)}q.length=Tt+1;const rt=r.getParameter(r.UNPACK_ROW_LENGTH),wt=r.getParameter(r.UNPACK_SKIP_PIXELS),bt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let nt=0,ft=q.length;nt<ft;nt++){const Lt=q[nt],Et=Math.floor(Lt.start/4),ht=Math.ceil(Lt.count/4),Vt=Et%b.width,N=Math.floor(Et/b.width),it=ht,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Vt),r.pixelStorei(r.UNPACK_SKIP_ROWS,N),e.texSubImage2D(r.TEXTURE_2D,0,Vt,N,it,at,B,$,b.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,wt),r.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function Y(P,b,B){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);const K=le(P,b),q=b.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+B);const Tt=n.get(q);if(q.version!==Tt.__version||K===!0){e.activeTexture(r.TEXTURE0+B);const rt=Jt.getPrimaries(Jt.workingColorSpace),wt=b.colorSpace===ai?null:Jt.getPrimaries(b.colorSpace),bt=b.colorSpace===ai||rt===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let nt=_(b.image,!1,i.maxTextureSize);nt=Pe(b,nt);const ft=s.convert(b.format,b.colorSpace),Lt=s.convert(b.type);let Et=M(b.internalFormat,ft,Lt,b.colorSpace,b.isVideoTexture);Gt($,b);let ht;const Vt=b.mipmaps,N=b.isVideoTexture!==!0,it=Tt.__version===void 0||K===!0,at=q.dataReady,mt=E(b,nt);if(b.isDepthTexture)Et=x(b.format===nr,b.type),it&&(N?e.texStorage2D(r.TEXTURE_2D,1,Et,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Lt,null));else if(b.isDataTexture)if(Vt.length>0){N&&it&&e.texStorage2D(r.TEXTURE_2D,mt,Et,Vt[0].width,Vt[0].height);for(let Q=0,j=Vt.length;Q<j;Q++)ht=Vt[Q],N?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(r.TEXTURE_2D,Q,Et,ht.width,ht.height,0,ft,Lt,ht.data);b.generateMipmaps=!1}else N?(it&&e.texStorage2D(r.TEXTURE_2D,mt,Et,nt.width,nt.height),at&&te(b,nt,ft,Lt)):e.texImage2D(r.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Lt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){N&&it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Et,Vt[0].width,Vt[0].height,nt.depth);for(let Q=0,j=Vt.length;Q<j;Q++)if(ht=Vt[Q],b.format!==tn)if(ft!==null)if(N){if(at)if(b.layerUpdates.size>0){const Mt=Lh(ht.width,ht.height,b.format,b.type);for(const kt of b.layerUpdates){const he=ht.data.subarray(kt*Mt/ht.data.BYTES_PER_ELEMENT,(kt+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,kt,ht.width,ht.height,1,ft,he)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,nt.depth,ft,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Et,ht.width,ht.height,nt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,nt.depth,ft,Lt,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,Et,ht.width,ht.height,nt.depth,0,ft,Lt,ht.data)}else{N&&it&&e.texStorage2D(r.TEXTURE_2D,mt,Et,Vt[0].width,Vt[0].height);for(let Q=0,j=Vt.length;Q<j;Q++)ht=Vt[Q],b.format!==tn?ft!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,Et,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ft,Lt,ht.data):e.texImage2D(r.TEXTURE_2D,Q,Et,ht.width,ht.height,0,ft,Lt,ht.data)}else if(b.isDataArrayTexture)if(N){if(it&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,Et,nt.width,nt.height,nt.depth),at)if(b.layerUpdates.size>0){const Q=Lh(nt.width,nt.height,b.format,b.type);for(const j of b.layerUpdates){const Mt=nt.data.subarray(j*Q/nt.data.BYTES_PER_ELEMENT,(j+1)*Q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,ft,Lt,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Et,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(b.isData3DTexture)N?(it&&e.texStorage3D(r.TEXTURE_3D,mt,Et,nt.width,nt.height,nt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Lt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Et,nt.width,nt.height,nt.depth,0,ft,Lt,nt.data);else if(b.isFramebufferTexture){if(it)if(N)e.texStorage2D(r.TEXTURE_2D,mt,Et,nt.width,nt.height);else{let Q=nt.width,j=nt.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(r.TEXTURE_2D,Mt,Et,Q,j,0,ft,Lt,null),Q>>=1,j>>=1}}else if(Vt.length>0){if(N&&it){const Q=we(Vt[0]);e.texStorage2D(r.TEXTURE_2D,mt,Et,Q.width,Q.height)}for(let Q=0,j=Vt.length;Q<j;Q++)ht=Vt[Q],N?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ft,Lt,ht):e.texImage2D(r.TEXTURE_2D,Q,Et,ft,Lt,ht);b.generateMipmaps=!1}else if(N){if(it){const Q=we(nt);e.texStorage2D(r.TEXTURE_2D,mt,Et,Q.width,Q.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Lt,nt)}else e.texImage2D(r.TEXTURE_2D,0,Et,ft,Lt,nt);m(b)&&p($),Tt.__version=q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Z(P,b,B){if(b.image.length!==6)return;const $=le(P,b),K=b.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+B);const q=n.get(K);if(K.version!==q.__version||$===!0){e.activeTexture(r.TEXTURE0+B);const Tt=Jt.getPrimaries(Jt.workingColorSpace),rt=b.colorSpace===ai?null:Jt.getPrimaries(b.colorSpace),wt=b.colorSpace===ai||Tt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!bt&&!nt?ft[j]=_(b.image[j],!0,i.maxCubemapSize):ft[j]=nt?b.image[j].image:b.image[j],ft[j]=Pe(b,ft[j]);const Lt=ft[0],Et=s.convert(b.format,b.colorSpace),ht=s.convert(b.type),Vt=M(b.internalFormat,Et,ht,b.colorSpace),N=b.isVideoTexture!==!0,it=q.__version===void 0||$===!0,at=K.dataReady;let mt=E(b,Lt);Gt(r.TEXTURE_CUBE_MAP,b);let Q;if(bt){N&&it&&e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Vt,Lt.width,Lt.height);for(let j=0;j<6;j++){Q=ft[j].mipmaps;for(let Mt=0;Mt<Q.length;Mt++){const kt=Q[Mt];b.format!==tn?Et!==null?N?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,kt.width,kt.height,Et,kt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Vt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,kt.width,kt.height,Et,ht,kt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,Vt,kt.width,kt.height,0,Et,ht,kt.data)}}}else{if(Q=b.mipmaps,N&&it){Q.length>0&&mt++;const j=we(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,mt,Vt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Et,ht,ft[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,ft[j].width,ft[j].height,0,Et,ht,ft[j].data);for(let Mt=0;Mt<Q.length;Mt++){const he=Q[Mt].image[j].image;N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,he.width,he.height,Et,ht,he.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Vt,he.width,he.height,0,Et,ht,he.data)}}else{N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ht,ft[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Vt,Et,ht,ft[j]);for(let Mt=0;Mt<Q.length;Mt++){const kt=Q[Mt];N?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Et,ht,kt.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,Vt,Et,ht,kt.image[j])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),q.__version=K.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function _t(P,b,B,$,K,q){const Tt=s.convert(B.format,B.colorSpace),rt=s.convert(B.type),wt=M(B.internalFormat,Tt,rt,B.colorSpace),bt=n.get(b),nt=n.get(B);if(nt.__renderTarget=b,!bt.__hasExternalTextures){const ft=Math.max(1,b.width>>q),Lt=Math.max(1,b.height>>q);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,q,wt,ft,Lt,b.depth,0,Tt,rt,null):e.texImage2D(K,q,wt,ft,Lt,0,Tt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),St(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,K,nt.__webglTexture,0,ge(b)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,K,nt.__webglTexture,q),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(P,b,B){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const $=b.depthTexture,K=$&&$.isDepthTexture?$.type:null,q=x(b.stencilBuffer,K),Tt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=ge(b);St(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,q,b.width,b.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,q,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Tt,r.RENDERBUFFER,P)}else{const $=b.textures;for(let K=0;K<$.length;K++){const q=$[K],Tt=s.convert(q.format,q.colorSpace),rt=s.convert(q.type),wt=M(q.internalFormat,Tt,rt,q.colorSpace),bt=ge(b);B&&St(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,bt,wt,b.width,b.height):St(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,bt,wt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,wt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const K=$.__webglTexture,q=ge(b);if(b.depthTexture.format===er)St(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(b.depthTexture.format===nr)St(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Kt(P){const b=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",K)};$.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=$}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?At(b.__webglFramebuffer[0],P):At(b.__webglFramebuffer,P)}else if(B){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),Ot(b.__webglDepthbuffer[$],P,!1);else{const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,q)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Ot(b.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,q)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(P,b,B){const $=n.get(P);b!==void 0&&_t($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&Kt(P)}function L(P){const b=P.texture,B=n.get(P),$=n.get(b);P.addEventListener("dispose",R);const K=P.textures,q=P.isWebGLCubeRenderTarget===!0,Tt=K.length>1;if(Tt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,a.memory.textures++),q){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)B.__webglFramebuffer[rt][wt]=r.createFramebuffer()}else B.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)B.__webglFramebuffer[rt]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(Tt)for(let rt=0,wt=K.length;rt<wt;rt++){const bt=n.get(K[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&St(P)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){const wt=K[rt];B.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);const bt=s.convert(wt.format,wt.colorSpace),nt=s.convert(wt.type),ft=M(wt.internalFormat,bt,nt,wt.colorSpace,P.isXRRenderTarget===!0),Lt=ge(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,ft,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(q){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)_t(B.__webglFramebuffer[rt][wt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt);else _t(B.__webglFramebuffer[rt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,wt=K.length;rt<wt;rt++){const bt=K[rt],nt=n.get(bt);let ft=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),Gt(ft,bt),_t(B.__webglFramebuffer,P,bt,r.COLOR_ATTACHMENT0+rt,ft,0),m(bt)&&p(ft)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),Gt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)_t(B.__webglFramebuffer[wt],P,b,r.COLOR_ATTACHMENT0,rt,wt);else _t(B.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,rt,0);m(b)&&p(rt),e.unbindTexture()}P.depthBuffer&&Kt(P)}function me(P){const b=P.textures;for(let B=0,$=b.length;B<$;B++){const K=b[B];if(m(K)){const q=v(P),Tt=n.get(K).__webglTexture;e.bindTexture(q,Tt),p(q),e.unbindTexture()}}}const Ht=[],It=[];function yt(P){if(P.samples>0){if(St(P)===!1){const b=P.textures,B=P.width,$=P.height;let K=r.COLOR_BUFFER_BIT;const q=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Tt=n.get(P),rt=b.length>1;if(rt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);const wt=P.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);const nt=n.get(b[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,B,$,0,0,B,$,K,r.NEAREST),c===!0&&(Ht.length=0,It.length=0,Ht.push(r.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ht.push(q),It.push(q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,It)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ht))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);const nt=n.get(b[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Tt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function ge(P){return Math.min(i.maxSamples,P.samples)}function St(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(P){const b=a.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function Pe(P,b){const B=P.colorSpace,$=P.format,K=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==ms&&B!==ai&&(Jt.getTransfer(B)===re?($!==tn||K!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St}function mv(r,t){function e(n,i=ai){let s;const a=Jt.getTransfer(i);if(n===In)return r.UNSIGNED_BYTE;if(n===cl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return r.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===df)return r.BYTE;if(n===pf)return r.SHORT;if(n===Qs)return r.UNSIGNED_SHORT;if(n===ol)return r.INT;if(n===fi)return r.UNSIGNED_INT;if(n===Sn)return r.FLOAT;if(n===xs)return r.HALF_FLOAT;if(n===_f)return r.ALPHA;if(n===vf)return r.RGB;if(n===tn)return r.RGBA;if(n===er)return r.DEPTH_COMPONENT;if(n===nr)return r.DEPTH_STENCIL;if(n===Ms)return r.RED;if(n===hl)return r.RED_INTEGER;if(n===xf)return r.RG;if(n===ul)return r.RG_INTEGER;if(n===fl)return r.RGBA_INTEGER;if(n===aa||n===oa||n===ca||n===la)if(a===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dc||n===pc)return a===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===_c||n===vc||n===xc||n===Mc||n===yc||n===Sc||n===wc||n===bc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pc||n===Dc||n===Lc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Pc)return a===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Uc||n===Nc||n===Fc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`;class vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new If(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xe({vertexShader:gv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends ys{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new vv,p={},v=e.getContextAttributes();let M=null,x=null;const E=[],w=[],R=new Ct;let A=null;const y=new ln;y.viewport=new jt;const S=new ln;S.viewport=new jt;const C=[y,S],U=new km;let F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=E[Y];return Z===void 0&&(Z=new co,E[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=E[Y];return Z===void 0&&(Z=new co,E[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=E[Y];return Z===void 0&&(Z=new co,E[Y]=Z),Z.getHandSpace()};function W(Y){const Z=w.indexOf(Y.inputSource);if(Z===-1)return;const _t=E[Z];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,l||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<E.length;Y++){const Z=w[Y];Z!==null&&(w[Y]=null,E[Y].disconnect(Z))}F=null,k=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(M),d=null,f=null,u=null,i=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",X),i.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Ot=null,At=null;v.depth&&(At=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?nr:er,Ot=v.stencil?tr:fi);const Kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Kt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ln(f.textureWidth,f.textureHeight,{format:tn,type:In,depthTexture:new gl(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:tn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let Z=0;Z<Y.removed.length;Z++){const _t=Y.removed[Z],Ot=w.indexOf(_t);Ot>=0&&(w[Ot]=null,E[Ot].disconnect(_t))}for(let Z=0;Z<Y.added.length;Z++){const _t=Y.added[Z];let Ot=w.indexOf(_t);if(Ot===-1){for(let Kt=0;Kt<E.length;Kt++)if(Kt>=w.length){w.push(_t),Ot=Kt;break}else if(w[Kt]===null){w[Kt]=_t,Ot=Kt;break}if(Ot===-1)break}const At=E[Ot];At&&At.connect(_t)}}const V=new D,st=new D;function lt(Y,Z,_t){V.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);const Ot=V.distanceTo(st),At=Z.projectionMatrix.elements,Kt=_t.projectionMatrix.elements,Fe=At[14]/(At[10]-1),L=At[14]/(At[10]+1),me=(At[9]+1)/At[5],Ht=(At[9]-1)/At[5],It=(At[8]-1)/At[0],yt=(Kt[8]+1)/Kt[0],ge=Fe*It,St=Fe*yt,Xt=Ot/(-It+yt),Pe=Xt*-It;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Pe),Y.translateZ(Xt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const we=Fe+Xt,P=L+Xt,b=ge-Pe,B=St+(Ot-Pe),$=me*L/P*we,K=Ht*L/P*we;Y.projectionMatrix.makePerspective(b,B,$,K,we,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function pt(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let Z=Y.near,_t=Y.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),U.near=S.near=y.near=Z,U.far=S.far=y.far=_t,(F!==U.near||k!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),F=U.near,k=U.far),U.layers.mask=Y.layers.mask|6,y.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Ot=Y.parent,At=U.cameras;pt(U,Ot);for(let Kt=0;Kt<At.length;Kt++)pt(At[Kt],Ot);At.length===2?lt(U,y,S):U.projectionMatrix.copy(y.projectionMatrix),Gt(Y,U,Ot)};function Gt(Y,Z,_t){_t===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=zc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let le=null;function pe(Y,Z){if(h=Z.getViewerPose(l||a),g=Z,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Ot=!1;_t.length!==U.cameras.length&&(U.cameras.length=0,Ot=!0);for(let L=0;L<_t.length;L++){const me=_t[L];let Ht=null;if(d!==null)Ht=d.getViewport(me);else{const yt=u.getViewSubImage(f,me);Ht=yt.viewport,L===0&&(t.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(x))}let It=C[L];It===void 0&&(It=new ln,It.layers.enable(L),It.viewport=new jt,C[L]=It),It.matrix.fromArray(me.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(me.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),L===0&&(U.matrix.copy(It.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ot===!0&&U.cameras.push(It)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(_t[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<_t.length;L++){const me=_t[L].camera;if(me){let Ht=p[me];Ht||(Ht=new If,p[me]=Ht);const It=u.getCameraImage(me);Ht.sourceTexture=It}}}}for(let _t=0;_t<E.length;_t++){const Ot=w[_t],At=E[_t];Ot!==null&&At!==void 0&&At.update(Ot,Z,l||a)}le&&le(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const te=new Nf;te.setAnimationLoop(pe),this.setAnimationLoop=function(Y){le=Y},this.dispose=function(){}}}const Mi=new en,Mv=new xt;function yv(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Af(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,Mi.copy(x),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Mi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sv(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function l(v,M){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(v,E);const w=t.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function h(v){const M=u();v.__bindingPointIndex=M;const x=r.createBuffer(),E=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const M=i[v.id],x=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let w=0,R=x.length;w<R;w++){const A=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,S=A.length;y<S;y++){const C=A[y];if(d(C,w,y,E)===!0){const U=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let k=0;for(let W=0;W<F.length;W++){const X=F[W],J=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,U+k,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,k),k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,M,x,E){const w=v.value,R=M+"_"+x;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{const A=E[R];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[R]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(v){const M=v.uniforms;let x=0;const E=16;for(let R=0,A=M.length;R<A;R++){const y=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,C=y.length;S<C;S++){const U=y[S],F=Array.isArray(U.value)?U.value:[U.value];for(let k=0,W=F.length;k<W;k++){const X=F[k],J=_(X),V=x%E,st=V%J.boundary,lt=V+st;x+=st,lt!==0&&E-lt<J.storage&&(x+=E-lt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=J.storage}}}const w=x%E;return w>0&&(x+=E-w),v.__size=x,v.__cache={},this}function _(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:c,update:l,dispose:p}}class xy{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let E=!1;this._outputColorSpace=Ee;let w=0,R=0,A=null,y=-1,S=null;const C=new jt,U=new jt;let F=null;const k=new Ft(0);let W=0,X=e.width,J=e.height,V=1,st=null,lt=null;const pt=new jt(0,0,X,J),Gt=new jt(0,0,X,J);let le=!1;const pe=new Aa;let te=!1,Y=!1;const Z=new xt,_t=new D,Ot=new jt,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Fe(){return A===null?V:1}let L=n;function me(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rl}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),L===null){const O="webgl2";if(L=me(O,T),L===null)throw me(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ht,It,yt,ge,St,Xt,Pe,we,P,b,B,$,K,q,Tt,rt,wt,bt,nt,ft,Lt,Et,ht,Vt;function N(){Ht=new I1(L),Ht.init(),Et=new mv(L,Ht),It=new T1(L,Ht,t,Et),yt=new dv(L,Ht),It.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),ge=new F1(L),St=new tv,Xt=new pv(L,Ht,yt,St,It,Et,ge),Pe=new R1(x),we=new L1(x),P=new Gm(L),ht=new b1(L,P),b=new U1(L,P,ge,ht),B=new z1(L,b,P,ge),nt=new O1(L,It,Xt),rt=new A1(St),$=new Q_(x,Pe,we,Ht,It,ht,rt),K=new yv(x,St),q=new nv,Tt=new cv(Ht),bt=new w1(x,Pe,we,yt,B,d,c),wt=new uv(x,B,It),Vt=new Sv(L,ge,It,yt),ft=new E1(L,Ht,ge),Lt=new N1(L,Ht,ge),ge.programs=$.programs,x.capabilities=It,x.extensions=Ht,x.properties=St,x.renderLists=q,x.shadowMap=wt,x.state=yt,x.info=ge}N();const it=new xv(x,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=Ht.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ht.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(X,J,!1))},this.getSize=function(T){return T.set(X,J)},this.setSize=function(T,O,H=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,J=O,e.width=Math.floor(T*V),e.height=Math.floor(O*V),H===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(X*V,J*V).floor()},this.setDrawingBufferSize=function(T,O,H){X=T,J=O,V=H,e.width=Math.floor(T*H),e.height=Math.floor(O*H),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,O,H,G){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,O,H,G),yt.viewport(C.copy(pt).multiplyScalar(V).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,O,H,G){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,O,H,G),yt.scissor(U.copy(Gt).multiplyScalar(V).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){yt.setScissorTest(le=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){lt=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,H=!0){let G=0;if(T){let z=!1;if(A!==null){const tt=A.texture.format;z=tt===fl||tt===ul||tt===hl}if(z){const tt=A.texture.type,ut=tt===In||tt===fi||tt===Qs||tt===tr||tt===cl||tt===ll,vt=bt.getClearColor(),dt=bt.getClearAlpha(),Dt=vt.r,Ut=vt.g,Rt=vt.b;ut?(g[0]=Dt,g[1]=Ut,g[2]=Rt,g[3]=dt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Dt,_[1]=Ut,_[2]=Rt,_[3]=dt,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}O&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),bt.dispose(),q.dispose(),Tt.dispose(),St.dispose(),Pe.dispose(),we.dispose(),B.dispose(),ht.dispose(),Vt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",An),it.removeEventListener("sessionend",Ll),di.stop()};function at(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=ge.autoReset,O=wt.enabled,H=wt.autoUpdate,G=wt.needsUpdate,z=wt.type;N(),ge.autoReset=T,wt.enabled=O,wt.autoUpdate=H,wt.needsUpdate=G,wt.type=z}function Q(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){const O=T.target;O.removeEventListener("dispose",j),Mt(O)}function Mt(T){kt(T),St.remove(T)}function kt(T){const O=St.get(T).programs;O!==void 0&&(O.forEach(function(H){$.releaseProgram(H)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,H,G,z,tt){O===null&&(O=At);const ut=z.isMesh&&z.matrixWorld.determinant()<0,vt=_d(T,O,H,G,z);yt.setMaterial(G,ut);let dt=H.index,Dt=1;if(G.wireframe===!0){if(dt=b.getWireframeAttribute(H),dt===void 0)return;Dt=2}const Ut=H.drawRange,Rt=H.attributes.position;let $t=Ut.start*Dt,se=(Ut.start+Ut.count)*Dt;tt!==null&&($t=Math.max($t,tt.start*Dt),se=Math.min(se,(tt.start+tt.count)*Dt)),dt!==null?($t=Math.max($t,0),se=Math.min(se,dt.count)):Rt!=null&&($t=Math.max($t,0),se=Math.min(se,Rt.count));const Me=se-$t;if(Me<0||Me===1/0)return;ht.setup(z,G,vt,H,dt);let ue,ce=ft;if(dt!==null&&(ue=P.get(dt),ce=Lt,ce.setIndex(ue)),z.isMesh)G.wireframe===!0?(yt.setLineWidth(G.wireframeLinewidth*Fe()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(z.isLine){let Pt=G.linewidth;Pt===void 0&&(Pt=1),yt.setLineWidth(Pt*Fe()),z.isLineSegments?ce.setMode(L.LINES):z.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else z.isPoints?ce.setMode(L.POINTS):z.isSprite&&ce.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))ce.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Pt=z._multiDrawStarts,_e=z._multiDrawCounts,Zt=z._multiDrawCount,Ke=dt?P.get(dt).bytesPerElement:1,Fi=St.get(G).currentProgram.getUniforms();for(let Ze=0;Ze<Zt;Ze++)Fi.setValue(L,"_gl_DrawID",Ze),ce.render(Pt[Ze]/Ke,_e[Ze])}else if(z.isInstancedMesh)ce.renderInstances($t,Me,z.count);else if(H.isInstancedBufferGeometry){const Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,_e=Math.min(H.instanceCount,Pt);ce.renderInstances($t,Me,_e)}else ce.render($t,Me)};function he(T,O,H){T.transparent===!0&&T.side===Ye&&T.forceSinglePass===!1?(T.side=Ve,T.needsUpdate=!0,fr(T,O,H),T.side=ui,T.needsUpdate=!0,fr(T,O,H),T.side=Ye):fr(T,O,H)}this.compile=function(T,O,H=null){H===null&&(H=T),p=Tt.get(H),p.init(O),M.push(p),H.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==H&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const G=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const tt=z.material;if(tt)if(Array.isArray(tt))for(let ut=0;ut<tt.length;ut++){const vt=tt[ut];he(vt,H,z),G.add(vt)}else he(tt,H,z),G.add(tt)}),p=M.pop(),G},this.compileAsync=function(T,O,H=null){const G=this.compile(T,O,H);return new Promise(z=>{function tt(){if(G.forEach(function(ut){St.get(ut).currentProgram.isReady()&&G.delete(ut)}),G.size===0){z(T);return}setTimeout(tt,10)}Ht.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ee=null;function Nn(T){ee&&ee(T)}function An(){di.stop()}function Ll(){di.start()}const di=new Nf;di.setAnimationLoop(Nn),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(T){ee=T,it.setAnimationLoop(T),T===null?di.stop():di.start()},it.addEventListener("sessionstart",An),it.addEventListener("sessionend",Ll),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,A),p=Tt.get(T,M.length),p.init(O),M.push(p),Z.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),pe.setFromProjectionMatrix(Z,Dn,O.reversedDepth),Y=this.localClippingEnabled,te=rt.init(this.clippingPlanes,Y),m=q.get(T,v.length),m.init(),v.push(m),it.enabled===!0&&it.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Fa(tt,O,-1/0,x.sortObjects)}Fa(T,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,lt),Kt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Kt&&bt.addToRenderList(m,T),this.info.render.frame++,te===!0&&rt.beginShadows();const H=p.state.shadowsArray;wt.render(H,T,O),te===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,z=m.transmissive;if(p.setupLights(),O.isArrayCamera){const tt=O.cameras;if(z.length>0)for(let ut=0,vt=tt.length;ut<vt;ut++){const dt=tt[ut];Ul(G,z,T,dt)}Kt&&bt.render(T);for(let ut=0,vt=tt.length;ut<vt;ut++){const dt=tt[ut];Il(m,T,dt,dt.viewport)}}else z.length>0&&Ul(G,z,T,O),Kt&&bt.render(T),Il(m,T,O);A!==null&&R===0&&(Xt.updateMultisampleRenderTarget(A),Xt.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,O),ht.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],te===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Fa(T,O,H,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||pe.intersectsSprite(T)){G&&Ot.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);const ut=B.update(T),vt=T.material;vt.visible&&m.push(T,ut,vt,H,Ot.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||pe.intersectsObject(T))){const ut=B.update(T),vt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ot.copy(T.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ot.copy(ut.boundingSphere.center)),Ot.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(vt)){const dt=ut.groups;for(let Dt=0,Ut=dt.length;Dt<Ut;Dt++){const Rt=dt[Dt],$t=vt[Rt.materialIndex];$t&&$t.visible&&m.push(T,ut,$t,H,Ot.z,Rt)}}else vt.visible&&m.push(T,ut,vt,H,Ot.z,null)}}const tt=T.children;for(let ut=0,vt=tt.length;ut<vt;ut++)Fa(tt[ut],O,H,G)}function Il(T,O,H,G){const z=T.opaque,tt=T.transmissive,ut=T.transparent;p.setupLightsView(H),te===!0&&rt.setGlobalState(x.clippingPlanes,H),G&&yt.viewport(C.copy(G)),z.length>0&&ur(z,O,H),tt.length>0&&ur(tt,O,H),ut.length>0&&ur(ut,O,H),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ul(T,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ln(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?xs:In,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],ut=G.viewport||C;tt.setSize(ut.z*x.transmissionResolutionScale,ut.w*x.transmissionResolutionScale);const vt=x.getRenderTarget(),dt=x.getActiveCubeFace(),Dt=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(k),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Kt&&bt.render(H);const Ut=x.toneMapping;x.toneMapping=ci;const Rt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),te===!0&&rt.setGlobalState(x.clippingPlanes,G),ur(T,H,G),Xt.updateMultisampleRenderTarget(tt),Xt.updateRenderTargetMipmap(tt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let se=0,Me=O.length;se<Me;se++){const ue=O[se],ce=ue.object,Pt=ue.geometry,_e=ue.material,Zt=ue.group;if(_e.side===Ye&&ce.layers.test(G.layers)){const Ke=_e.side;_e.side=Ve,_e.needsUpdate=!0,Nl(ce,H,G,Pt,_e,Zt),_e.side=Ke,_e.needsUpdate=!0,$t=!0}}$t===!0&&(Xt.updateMultisampleRenderTarget(tt),Xt.updateRenderTargetMipmap(tt))}x.setRenderTarget(vt,dt,Dt),x.setClearColor(k,W),Rt!==void 0&&(G.viewport=Rt),x.toneMapping=Ut}function ur(T,O,H){const G=O.isScene===!0?O.overrideMaterial:null;for(let z=0,tt=T.length;z<tt;z++){const ut=T[z],vt=ut.object,dt=ut.geometry,Dt=ut.group;let Ut=ut.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),vt.layers.test(H.layers)&&Nl(vt,O,H,dt,Ut,Dt)}}function Nl(T,O,H,G,z,tt){T.onBeforeRender(x,O,H,G,z,tt),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,O,H,G,T,tt),z.transparent===!0&&z.side===Ye&&z.forceSinglePass===!1?(z.side=Ve,z.needsUpdate=!0,x.renderBufferDirect(H,O,G,z,T,tt),z.side=ui,z.needsUpdate=!0,x.renderBufferDirect(H,O,G,z,T,tt),z.side=Ye):x.renderBufferDirect(H,O,G,z,T,tt),T.onAfterRender(x,O,H,G,z,tt)}function fr(T,O,H){O.isScene!==!0&&(O=At);const G=St.get(T),z=p.state.lights,tt=p.state.shadowsArray,ut=z.state.version,vt=$.getParameters(T,z.state,tt,O,H),dt=$.getProgramCacheKey(vt);let Dt=G.programs;G.environment=T.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(T.isMeshStandardMaterial?we:Pe).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Dt===void 0&&(T.addEventListener("dispose",j),Dt=new Map,G.programs=Dt);let Ut=Dt.get(dt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ut)return Ol(T,vt),Ut}else vt.uniforms=$.getUniforms(T),T.onBeforeCompile(vt,x),Ut=$.acquireProgram(vt,dt),Dt.set(dt,Ut),G.uniforms=vt.uniforms;const Rt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),Ol(T,vt),G.needsLights=xd(T),G.lightsStateVersion=ut,G.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function Fl(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=ha.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ol(T,O){const H=St.get(T);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function _d(T,O,H,G,z){O.isScene!==!0&&(O=At),Xt.resetTextureUnits();const tt=O.fog,ut=G.isMeshStandardMaterial?O.environment:null,vt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ms,dt=(G.isMeshStandardMaterial?we:Pe).get(G.envMap||ut),Dt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Rt=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,se=!!H.morphAttributes.color;let Me=ci;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=x.toneMapping);const ue=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=ue!==void 0?ue.length:0,Pt=St.get(G),_e=p.state.lights;if(te===!0&&(Y===!0||T!==S)){const Be=T===S&&G.id===y;rt.setState(G,T,Be)}let Zt=!1;G.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==_e.state.version||Pt.outputColorSpace!==vt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==dt||G.fog===!0&&Pt.fog!==tt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Dt||Pt.vertexTangents!==Ut||Pt.morphTargets!==Rt||Pt.morphNormals!==$t||Pt.morphColors!==se||Pt.toneMapping!==Me||Pt.morphTargetsCount!==ce)&&(Zt=!0):(Zt=!0,Pt.__version=G.version);let Ke=Pt.currentProgram;Zt===!0&&(Ke=fr(G,O,z));let Fi=!1,Ze=!1,Es=!1;const ve=Ke.getUniforms(),nn=Pt.uniforms;if(yt.useProgram(Ke.program)&&(Fi=!0,Ze=!0,Es=!0),G.id!==y&&(y=G.id,Ze=!0),Fi||S!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(L,"projectionMatrix",T.projectionMatrix),ve.setValue(L,"viewMatrix",T.matrixWorldInverse);const qe=ve.map.cameraPosition;qe!==void 0&&qe.setValue(L,_t.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ve.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,Ze=!0,Es=!0)}if(z.isSkinnedMesh){ve.setOptional(L,z,"bindMatrix"),ve.setOptional(L,z,"bindMatrixInverse");const Be=z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(L,"boneTexture",Be.boneTexture,Xt))}z.isBatchedMesh&&(ve.setOptional(L,z,"batchingTexture"),ve.setValue(L,"batchingTexture",z._matricesTexture,Xt),ve.setOptional(L,z,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",z._indirectTexture,Xt),ve.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",z._colorsTexture,Xt));const sn=H.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&nt.update(z,H,Ke),(Ze||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,ve.setValue(L,"receiveShadow",z.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(nn.envMap.value=dt,nn.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),Ze&&(ve.setValue(L,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&vd(nn,Es),tt&&G.fog===!0&&K.refreshFogUniforms(nn,tt),K.refreshMaterialUniforms(nn,G,V,J,p.state.transmissionRenderTarget[T.id]),ha.upload(L,Fl(Pt),nn,Xt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ha.upload(L,Fl(Pt),nn,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ve.setValue(L,"center",z.center),ve.setValue(L,"modelViewMatrix",z.modelViewMatrix),ve.setValue(L,"normalMatrix",z.normalMatrix),ve.setValue(L,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Be=G.uniformsGroups;for(let qe=0,Oa=Be.length;qe<Oa;qe++){const pi=Be[qe];Vt.update(pi,Ke),Vt.bind(pi,Ke)}}return Ke}function vd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function xd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,H){const G=St.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),St.get(T.texture).__webglTexture=O,St.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const H=St.get(T);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};const Md=L.createFramebuffer();this.setRenderTarget=function(T,O=0,H=0){A=T,w=O,R=H;let G=!0,z=null,tt=!1,ut=!1;if(T){const dt=St.get(T);if(dt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(T);else if(dt.__hasExternalTextures)Xt.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Rt=T.depthTexture;if(dt.__boundDepthTexture!==Rt){if(Rt!==null&&St.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(T)}}const Dt=T.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ut=!0);const Ut=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?z=Ut[O][H]:z=Ut[O],tt=!0):T.samples>0&&Xt.useMultisampledRTT(T)===!1?z=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?z=Ut[H]:z=Ut,C.copy(T.viewport),U.copy(T.scissor),F=T.scissorTest}else C.copy(pt).multiplyScalar(V).floor(),U.copy(Gt).multiplyScalar(V).floor(),F=le;if(H!==0&&(z=Md),yt.bindFramebuffer(L.FRAMEBUFFER,z)&&G&&yt.drawBuffers(T,z),yt.viewport(C),yt.scissor(U),yt.setScissorTest(F),tt){const dt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,H)}else if(ut){const dt=O;for(let Dt=0;Dt<T.textures.length;Dt++){const Ut=St.get(T.textures[Dt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Dt,Ut.__webglTexture,H,dt)}}else if(T!==null&&H!==0){const dt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(T,O,H,G,z,tt,ut,vt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt){yt.bindFramebuffer(L.FRAMEBUFFER,dt);try{const Dt=T.textures[vt],Ut=Dt.format,Rt=Dt.type;if(!It.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&H>=0&&H<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(O,H,G,z,Et.convert(Ut),Et.convert(Rt),tt))}finally{const Dt=A!==null?St.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,H,G,z,tt,ut,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ut!==void 0&&(dt=dt[ut]),dt)if(O>=0&&O<=T.width-G&&H>=0&&H<=T.height-z){yt.bindFramebuffer(L.FRAMEBUFFER,dt);const Dt=T.textures[vt],Ut=Dt.format,Rt=Dt.type;if(!It.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.bufferData(L.PIXEL_PACK_BUFFER,tt.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(O,H,G,z,Et.convert(Ut),Et.convert(Rt),0);const se=A!==null?St.get(A).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,se);const Me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zp(L,Me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,tt),L.deleteBuffer($t),L.deleteSync(Me),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,H=0){const G=Math.pow(2,-H),z=Math.floor(T.image.width*G),tt=Math.floor(T.image.height*G),ut=O!==null?O.x:0,vt=O!==null?O.y:0;Xt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ut,vt,z,tt),yt.unbindTexture()};const yd=L.createFramebuffer(),Sd=L.createFramebuffer();this.copyTextureToTexture=function(T,O,H=null,G=null,z=0,tt=null){tt===null&&(z!==0?(sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=z,z=0):tt=0);let ut,vt,dt,Dt,Ut,Rt,$t,se,Me;const ue=T.isCompressedTexture?T.mipmaps[tt]:T.image;if(H!==null)ut=H.max.x-H.min.x,vt=H.max.y-H.min.y,dt=H.isBox3?H.max.z-H.min.z:1,Dt=H.min.x,Ut=H.min.y,Rt=H.isBox3?H.min.z:0;else{const sn=Math.pow(2,-z);ut=Math.floor(ue.width*sn),vt=Math.floor(ue.height*sn),T.isDataArrayTexture?dt=ue.depth:T.isData3DTexture?dt=Math.floor(ue.depth*sn):dt=1,Dt=0,Ut=0,Rt=0}G!==null?($t=G.x,se=G.y,Me=G.z):($t=0,se=0,Me=0);const ce=Et.convert(O.format),Pt=Et.convert(O.type);let _e;O.isData3DTexture?(Xt.setTexture3D(O,0),_e=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),_e=L.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),_e=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const Zt=L.getParameter(L.UNPACK_ROW_LENGTH),Ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fi=L.getParameter(L.UNPACK_SKIP_PIXELS),Ze=L.getParameter(L.UNPACK_SKIP_ROWS),Es=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ue.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Rt);const ve=T.isDataArrayTexture||T.isData3DTexture,nn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const sn=St.get(T),Be=St.get(O),qe=St.get(sn.__renderTarget),Oa=St.get(Be.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,qe.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let pi=0;pi<dt;pi++)ve&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(T).__webglTexture,z,Rt+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(O).__webglTexture,tt,Me+pi)),L.blitFramebuffer(Dt,Ut,ut,vt,$t,se,ut,vt,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||St.has(T)){const sn=St.get(T),Be=St.get(O);yt.bindFramebuffer(L.READ_FRAMEBUFFER,yd),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Sd);for(let qe=0;qe<dt;qe++)ve?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,z,Rt+qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,z),nn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,tt,Me+qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,tt),z!==0?L.blitFramebuffer(Dt,Ut,ut,vt,$t,se,ut,vt,L.COLOR_BUFFER_BIT,L.NEAREST):nn?L.copyTexSubImage3D(_e,tt,$t,se,Me+qe,Dt,Ut,ut,vt):L.copyTexSubImage2D(_e,tt,$t,se,Dt,Ut,ut,vt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else nn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(_e,tt,$t,se,Me,ut,vt,dt,ce,Pt,ue.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(_e,tt,$t,se,Me,ut,vt,dt,ce,ue.data):L.texSubImage3D(_e,tt,$t,se,Me,ut,vt,dt,ce,Pt,ue):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,tt,$t,se,ut,vt,ce,Pt,ue.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,tt,$t,se,ue.width,ue.height,ce,ue.data):L.texSubImage2D(L.TEXTURE_2D,tt,$t,se,ut,vt,ce,Pt,ue);L.pixelStorei(L.UNPACK_ROW_LENGTH,Zt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Es),tt===0&&O.generateMipmaps&&L.generateMipmap(_e),yt.unbindTexture()},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&Xt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){w=0,R=0,A=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const yn=6,et=r=>r/yn,gt=(r,t,e)=>Math.max(t,Math.min(e,r)),Nt=(r,t,e)=>r+(t-r)*e,ot=(r,t,e)=>{const n=gt((r-t)/(e-t),0,1);return n*n*(3-2*n)},Ae=r=>Math.atan2(Math.sin(r),Math.cos(r)),Hc=(r,t,e)=>r+gt(Ae(t-r),-e,e),zt=(r,t)=>r+(t-r)*Math.random();function wv(r,t=1){const e="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return r.replace("#include <lights_lambert_pars_fragment>",`uniform float plain;varying vec3 vBind;vec2 sheen=vec2(0.,8.);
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
       #include <opaque_fragment>`)}const rr={value:0},Gc={value:0},Vc={value:0},Ma={value:0};function bv(r,t,e,n){const i="reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );";return r.replace("#include <lights_lambert_pars_fragment>",`uniform float fine;uniform vec3 skyTone;float gloss=0.;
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
       #include <opaque_fragment>`)}const is=32,un=[{speed:1.28,round:1.437,rows:[[-2,1,7,16,23,27,28,28,25,22,17,13,8,3,0,-2,-2,1,7,16,23,27,28,28,25,22,17,13,8,3,0,-2],[948,945,946,949,952,956,962,966,969,969,966,963,960,958,956,953,948,945,946,949,952,956,962,966,969,969,966,963,960,958,956,953],[22,17,11,3,-4,-11,-18,-22,-24,-26,-27,-28,-28,-28,-27,-26,-22,-17,-11,-3,4,11,18,22,24,26,27,28,28,28,27,26],[-29,-32,-28,-22,-15,-18,-17,-14,-11,-7,-3,2,6,9,13,21,29,32,28,22,15,18,17,14,11,7,3,-2,-6,-9,-13,-21],[17,15,12,6,1,-4,-7,-10,-13,-13,-12,-9,-6,1,9,14,17,15,12,6,1,-4,-7,-10,-13,-13,-12,-9,-6,1,9,14],[-53,-49,-44,-26,-16,-3,15,22,26,27,31,38,43,46,49,54,53,49,44,26,16,3,-15,-22,-26,-27,-31,-38,-43,-46,-49,-54],[35,35,37,39,41,36,28,20,11,2,-7,-15,-22,-27,-32,-34,-35,-35,-37,-39,-41,-36,-28,-20,-11,-2,7,15,22,27,32,34],[14,13,9,1,-6,-9,-10,-9,-10,-10,-9,-4,-1,7,10,13,14,13,9,1,-6,-9,-10,-9,-10,-10,-9,-4,-1,7,10,13],[-18,-17,-17,-17,-17,-15,-12,-8,-4,1,6,9,12,14,15,17,18,17,17,17,17,15,12,8,4,-1,-6,-9,-12,-14,-15,-17],[23,24,22,22,21,20,17,14,11,6,-1,-7,-11,-15,-20,-23,-23,-24,-22,-22,-21,-20,-17,-14,-11,-6,1,7,11,15,20,23],[-3,-3,-4,-1,1,0,-4,-3,3,7,6,5,1,-1,-3,-1,-3,-3,-4,-1,1,0,-4,-3,3,7,6,5,1,-1,-3,-1],[-12,-11,-9,-6,-5,-2,-2,-1,-1,1,3,4,8,9,9,11,12,11,9,6,5,2,2,1,1,-1,-3,-4,-8,-9,-9,-11],[320,308,281,253,222,182,137,92,47,2,-42,-87,-132,-177,-222,-267,-306,-336,-358,-369,-362,-339,-302,-254,-202,-144,-80,-8,70,153,233,295],[112,107,103,100,96,93,92,91,91,90,90,91,91,93,95,99,112,138,165,191,219,246,269,280,276,258,230,197,164,137,121,115],[-86,-82,-78,-81,-81,-78,-76,-74,-73,-72,-71,-70,-69,-68,-67,-67,-69,-73,-78,-82,-85,-85,-82,-76,-72,-69,-71,-72,-74,-79,-84,-87],[-293,-247,-170,-98,-62,-37,-23,-16,-10,-5,0,4,5,12,21,36,61,107,183,306,473,549,635,619,540,443,328,209,101,1,-99,-223]]},{speed:1.75,round:1.728,rows:[[2,7,16,23,29,31,31,28,25,22,18,13,10,6,3,2,2,7,16,23,29,31,31,28,25,22,18,13,10,6,3,2],[943,936,934,935,938,944,952,958,963,964,962,960,958,956,953,949,943,936,934,935,938,944,952,958,963,964,962,960,958,956,953,949],[16,14,11,6,1,-3,-8,-12,-14,-15,-17,-18,-18,-18,-17,-17,-16,-14,-11,-6,-1,3,8,12,14,15,17,18,18,18,17,17],[-79,-80,-76,-69,-61,-63,-61,-52,-44,-32,-18,-4,11,27,46,65,79,80,76,69,61,63,61,52,44,32,18,4,-11,-27,-46,-65],[16,11,8,6,0,-7,-9,-9,-9,-10,-9,-7,-5,1,9,14,16,11,8,6,0,-7,-9,-9,-9,-10,-9,-7,-5,1,9,14],[-65,-63,-54,-36,-17,-4,13,23,26,32,38,45,52,55,59,62,65,63,54,36,17,4,-13,-23,-26,-32,-38,-45,-52,-55,-59,-62],[8,9,12,17,18,13,1,-7,-12,-16,-20,-20,-19,-16,-13,-10,-8,-9,-12,-17,-18,-13,-1,7,12,16,20,20,19,16,13,10],[10,8,4,-4,-4,-4,-2,-4,-6,-7,-7,-4,0,4,8,10,10,8,4,-4,-4,-4,-2,-4,-6,-7,-7,-4,0,4,8,10],[-7,-11,-16,-23,-29,-29,-27,-24,-21,-17,-13,-8,-5,-2,0,3,7,11,16,23,29,29,27,24,21,17,13,8,5,2,0,-3],[18,19,17,9,7,6,5,0,-3,-7,-10,-13,-14,-17,-18,-19,-18,-19,-17,-9,-7,-6,-5,0,3,7,10,13,14,17,18,19],[-1,-5,-8,-6,-10,-14,-12,-6,4,11,14,13,10,7,4,0,-1,-5,-8,-6,-10,-14,-12,-6,4,11,14,13,10,7,4,0],[-8,-9,-6,-6,-5,-9,-12,-14,-12,-10,-7,-2,2,5,7,8,8,9,6,6,5,9,12,14,12,10,7,2,-2,-5,-7,-8],[371,361,331,296,260,206,152,97,43,-11,-65,-119,-173,-222,-266,-311,-356,-394,-417,-420,-405,-373,-329,-276,-216,-149,-73,12,104,199,285,346],[126,118,111,105,97,92,91,91,90,90,92,95,98,108,123,136,148,165,186,209,235,260,278,284,275,254,223,189,157,136,127,128],[-72,-66,-61,-62,-60,-56,-54,-53,-53,-53,-51,-48,-47,-46,-46,-49,-52,-57,-65,-73,-83,-88,-87,-86,-84,-82,-80,-78,-78,-78,-79,-76],[-344,-292,-181,-92,-44,-20,-13,-9,-2,2,9,19,37,57,85,119,168,243,355,524,689,743,736,658,543,425,294,164,31,-82,-191,-291]]},{speed:3.14,round:2.401,rows:[[-2,0,2,2,0,-9,-18,-26,-31,-33,-30,-25,-17,-11,-7,-4,-2,0,2,2,0,-9,-18,-26,-31,-33,-30,-25,-17,-11,-7,-4],[991,982,966,947,930,914,905,905,911,923,941,959,975,987,994,995,991,982,966,947,930,914,905,905,911,923,941,959,975,987,994,995],[4,4,3,2,-2,-7,-9,-9,-9,-9,-8,-5,-2,-1,-2,-3,-4,-4,-3,-2,2,7,9,9,9,9,8,5,2,1,2,3],[26,30,42,49,51,46,42,36,34,30,17,1,-17,-27,-30,-27,-26,-30,-42,-49,-51,-46,-42,-36,-34,-30,-17,-1,17,27,30,27],[13,5,-7,-17,-23,-22,-15,-7,-1,3,5,9,9,13,16,17,13,5,-7,-17,-23,-22,-15,-7,-1,3,5,9,9,13,16,17],[-39,-36,-29,-24,-9,24,30,29,32,37,37,31,27,25,31,36,39,36,29,24,9,-24,-30,-29,-32,-37,-37,-31,-27,-25,-31,-36],[111,110,106,99,86,72,58,36,8,-21,-46,-65,-82,-97,-106,-111,-111,-110,-106,-99,-86,-72,-58,-36,-8,21,46,65,82,97,106,111],[-14,-11,-9,-6,1,8,15,20,21,17,14,4,-7,-14,-20,-19,-14,-11,-9,-6,1,8,15,20,21,17,14,4,-7,-14,-20,-19],[2,-2,-8,-11,-16,-20,-24,-23,-24,-22,-20,-17,-13,-10,-6,-4,-2,2,8,11,16,20,24,23,24,22,20,17,13,10,6,4],[73,72,69,64,55,43,32,21,8,-5,-20,-34,-48,-57,-65,-70,-73,-72,-69,-64,-55,-43,-32,-21,-8,5,20,34,48,57,65,70],[-3,-5,-5,-2,0,1,0,-2,-2,-1,0,1,3,5,6,3,-3,-5,-5,-2,0,1,0,-2,-2,-1,0,1,3,5,6,3],[7,8,8,9,9,10,7,4,1,-2,-3,-4,-4,-6,-6,-6,-7,-8,-8,-9,-9,-10,-7,-4,-1,2,3,4,4,6,6,6],[213,203,166,110,35,-40,-115,-190,-260,-320,-370,-410,-441,-469,-496,-518,-529,-528,-514,-486,-447,-398,-346,-295,-244,-190,-130,-62,12,86,150,195],[139,128,113,98,91,90,92,98,113,142,172,198,222,248,279,311,343,372,399,420,432,433,423,404,375,339,298,256,217,186,165,150],[-39,-29,-19,-8,-1,6,7,8,6,2,-7,-18,-33,-50,-64,-79,-92,-103,-108,-109,-106,-104,-100,-96,-91,-84,-78,-71,-65,-60,-55,-48],[-109,-82,-49,-40,-18,-5,5,30,73,143,241,359,479,564,594,601,618,636,664,688,715,724,747,735,638,521,398,281,160,59,-18,-77]]},{speed:4.57,round:2.973,rows:[[-29,-33,-36,-41,-47,-56,-66,-74,-80,-79,-74,-65,-54,-43,-36,-32,-29,-33,-36,-41,-47,-56,-66,-74,-80,-79,-74,-65,-54,-43,-36,-32],[840,838,836,831,826,821,816,812,811,814,821,830,837,842,844,844,840,838,836,831,826,821,816,812,811,814,821,830,837,842,844,844],[25,26,25,20,13,5,-1,-5,-8,-11,-13,-15,-16,-18,-20,-23,-25,-26,-25,-20,-13,-5,1,5,8,11,13,15,16,18,20,23],[5,15,26,38,51,60,65,66,63,59,53,43,32,21,11,3,-5,-15,-26,-38,-51,-60,-65,-66,-63,-59,-53,-43,-32,-21,-11,-3],[3,-1,-8,-16,-21,-19,-12,-3,5,12,15,14,11,8,6,5,3,-1,-8,-16,-21,-19,-12,-3,5,12,15,14,11,8,6,5],[-80,-78,-65,-39,-7,22,43,55,61,63,63,64,65,68,74,79,80,78,65,39,7,-22,-43,-55,-61,-63,-63,-64,-65,-68,-74,-79],[90,90,87,82,77,71,66,58,44,24,0,-25,-47,-65,-79,-87,-90,-90,-87,-82,-77,-71,-66,-58,-44,-24,0,25,47,65,79,87],[-11,-3,5,11,16,17,16,13,9,4,-3,-9,-14,-18,-18,-15,-11,-3,5,11,16,17,16,13,9,4,-3,-9,-14,-18,-18,-15],[-1,-4,-9,-13,-16,-18,-19,-19,-17,-16,-15,-14,-13,-12,-9,-4,1,4,9,13,16,18,19,19,17,16,15,14,13,12,9,4],[25,24,23,21,17,12,6,0,-4,-7,-10,-12,-15,-18,-21,-23,-25,-24,-23,-21,-17,-12,-6,0,4,7,10,12,15,18,21,23],[4,0,-3,-6,-7,-7,-3,0,2,1,-1,-2,1,5,8,7,4,0,-3,-6,-7,-7,-3,0,2,1,-1,-2,1,5,8,7],[-1,1,1,1,2,4,6,9,11,12,13,12,10,8,5,2,1,-1,-1,-1,-2,-4,-6,-9,-11,-12,-13,-12,-10,-8,-5,-2],[261,242,192,120,34,-58,-151,-244,-335,-421,-500,-570,-626,-670,-704,-725,-730,-715,-683,-635,-578,-516,-453,-388,-320,-245,-163,-73,22,113,190,242],[144,136,128,115,100,92,92,97,112,139,163,185,209,238,276,321,367,408,440,459,463,453,430,396,354,308,261,219,185,163,152,148],[-73,-63,-50,-37,-27,-24,-25,-27,-30,-35,-45,-61,-82,-103,-118,-126,-130,-131,-130,-129,-127,-125,-121,-118,-113,-108,-102,-96,-91,-87,-83,-79],[-207,-186,-141,-93,-55,-26,0,28,64,115,189,314,505,674,751,789,739,652,598,591,621,683,770,794,671,529,386,247,114,-8,-113,-183]]}],_s=16,[iu,Ev,Tv,Av,wl,Rv,bl,Cv,Pv,Dv,Lv,Iv,Uv,us,Ia,kf]=Array.from({length:_s},(r,t)=>t),Wc=.43,[Nv,Hf]=[.29,.27],qs=1.08,de=Math.PI/180,Qt=(r,t,e)=>[Nt(r[0],t[0],e),Nt(r[1],t[1],e),Nt(r[2],t[2],e)],Xc=(r,t,e)=>({at:Qt(r.at,t.at,e),pitch:Nt(r.pitch,t.pitch,e),yaw:Nt(r.yaw,t.yaw,e),knee:Qt(r.knee,t.knee,e)});function Mn(r,t,e){return e<=0?r:e>=1?t:{hip:Qt(r.hip,t.hip,e),pelvis:Qt(r.pelvis,t.pelvis,e),chest:Qt(r.chest,t.chest,e),head:Qt(r.head,t.head,e),neck:Nt(r.neck,t.neck,e),feet:[Xc(r.feet[0],t.feet[0],e),Xc(r.feet[1],t.feet[1],e)],gun:Qt(r.gun,t.gun,e),aim:Qt(r.aim,t.aim,e),up:Qt(r.up,t.up,e),elbows:[Qt(r.elbows[0],t.elbows[0],e),Qt(r.elbows[1],t.elbows[1],e)],free:Nt(r.free,t.free,e),hand:Qt(r.hand,t.hand,e),right:r.right&&t.right?{free:Nt(r.right.free,t.right.free,e),hand:Qt(r.right.hand,t.right.hand,e)}:t.right??r.right,grip:r.grip&&t.grip?[Qt(r.grip[0],t.grip[0],e),Qt(r.grip[1],t.grip[1],e)]:t.grip??r.grip}}const su=new xt,Ei=new xt;function Di(r,[t,e,n]){return r.makeRotationY(t*de).multiply(su.makeRotationZ(-e*de)).multiply(su.makeRotationX(n*de))}const Ie=new D;function Ne(r,t,e,n=!1){return Ie.set(...e).applyMatrix4(Di(Ei,t)),n?[Ie.x,Ie.y,Ie.z]:[Ie.x+r[0],Ie.y+r[1],Ie.z+r[2]]}const ie=(r,t=0,e=0,n)=>{const i=r[2]<0?-1:1,[s,a]=[Math.cos(e*de),Math.sin(e*de)];return{at:r,pitch:t,yaw:e,knee:n??[s+i*.12*a,0,i*.12*s-a]}},El=r=>[Ne([0,0,0],r,[-.25,-.75,-.75],!0),Ne([0,0,0],r,[-.25,-.75,.75],!0)];function ya(r,t,e,n){const{hip:i,chest:s}=r;return{...r,neck:.015,gun:Ne(i,s,t.hold==="mortar"?[.17,.34,.2]:t.tube?[.22,.36,.19]:e),aim:t.hold==="mortar"?[1,.26,-.1]:t.tube?[1,.5,-.12]:Ne(i,s,n,!0),up:[0,1,0],elbows:El(s),free:0,hand:[0,0,0]}}const Gf={hip:[0,.955,0],pelvis:[0,0,0],chest:[0,0,0],head:[0,0,0],neck:.015,feet:[ie([.06,.1,-.15]),ie([.06,.1,.15])],gun:[.31,1.155,.17],aim:[.8,-.1,-.62],up:[0,1,0],elbows:El([0,0,0]),free:0,hand:[0,0,0]},Fv={...Gf,gun:[.38,1.22,.2],aim:[.25,0,-.97]},ru=r=>ya({hip:[0,.955,0],pelvis:[-6,.5,0],chest:[-10,3,0],head:[0,2,0],feet:[ie([.05,.09,-.15],0,16),ie([-.05,.09,.15],0,-22)]},r,[.2,.17,.15],[.8,-.16,-.62]);function qc(r,t,e){const n=t?[-.05-.012*e,.5,.02]:[-.02-.015*e,.9,0],i=r.tube?4-4*e:t?10-4*e:7-4*e,s=[r.tube?-14:-38,i,0],[a,o]=Ne(n,s,[.1,.44,.16]);return{hip:n,chest:s,pelvis:[r.tube?-14:-20,i*.4,0],head:[-4,4,r.tube?-5:-14],neck:.015,feet:t?[ie([.3,.09,-.12],0,4),ie([-.42,.13,.13],62,-6,[1,-1.2,.02])]:[ie([.27,.09,-.13],0,2),ie([-.24,.1,.16],6,-38)],gun:r.tube?[a+.13-.03*e,o-.02,.17]:[a+.335-.045*e,o+.045,.055],aim:r.tube?[1,(r.fore[0]>0?.55:.035)+.05*e,0]:[1,.05*e,-.017],up:[0,1,0],elbows:r.tube?[[.1,-1,-.6],[.1,-1,.6]]:El(s),free:0,hand:[0,0,0]}}function Vf(r,t,e){const{hip:n,chest:i}=r,s=t*Nt(.42,.6,e),a=Ne(n,i,[.05+s,-.115+.12*e+Math.abs(s)*.25,.27-.04*e]),o=Ne(n,[i[0]*.5,0,0],[.02-t*.16,-.1+Math.abs(t)*.02,-.33]),c=-t*.25;return{...r,gun:a,aim:[-.25+s*1.6+.4*e,-1,0],up:[1,-.25+s*1.6+.4*e,0],elbows:[[-1,0,-.4],[-1,0,.4]],free:1,hand:o,grip:[[c,-1,0],[1,c,0]]}}const Ov=()=>Vf({hip:[0,.955,0],pelvis:[-6,.5,0],chest:[-8,2,0],head:[0,3,0],neck:.015,feet:[ie([.05,.09,-.15],0,16),ie([-.05,.09,.15],0,-22)]},0,0);function zv(r){const t=Math.sin(r*3.1)*ot(Math.sin(r*.6)+.75,0,.3),e=.35+.42*t;return{hip:[-.1,.47,.02],pelvis:[-4,26,0],chest:[-12+5*t,47,4],head:[4,26,0],neck:.015,feet:[ie([.27,.09,-.17],0,10),ie([-.45,.13,.13],62,-6,[1,-1.2,.02])],gun:[.52-.05*t,.19,.1+.1*t],aim:[.35*Math.sin(e)+.3,-1,-.2],up:[Math.cos(e),.12,-Math.sin(e)],elbows:[[-.3,.2,-1],[-.6,.1,1]],free:1,hand:[.2,.27,-.42],grip:[[0,-1,0],[1,0,0]]}}const So={high:.8,down:.596,wide:.285};function Tl(r,t){const e=So.high-(1-t)*So.down,n=.02+.16*(1-t);return r.gun=[n-.03*qs,e,So.wide+.004],r.gun[0]+=.06,r.aim=[0,-1,0],r.up=[1,0,0],r.hand=[n+.035,e,-.285-.004],r.free=1,r.grip=[[0,-1,0],[1,0,0]],r}const $c=(r,t)=>Tl({...r,gun:[0,0,0],aim:[0,-1,0],up:[1,0,0],elbows:[[-1,0,-.5],[-1,0,.5]],free:1,hand:[0,0,0]},t);function Bv(r){const t=$c({hip:[-.01,.95,0],pelvis:[0,2,0],chest:[0,4,0],head:[0,3,0],neck:.015,feet:[ie([.06,.09,-.13],0,8),ie([-.05,.09,.13],0,-10)]},r),e=$c({hip:[-.17,.47,0],pelvis:[0,20,0],chest:[0,37,0],head:[0,-12,0],neck:.015,feet:[ie([.18,.09,-.15],0,6),ie([-.38,.13,.14],58,-6,[1,-.5,.05])]},r);return Tl(Mn(t,e,1-r),r)}function kv(r,t){const e=72*de,n=[Math.cos(e),Math.sin(e),0],i=[-n[1],n[0],0],s=[.46,.53-.012*t,.1],a=[.572,1.17,.1],[o,c]=[[.2,.42,-.34],[.24,.96,-.3]],l=ot(r,.35,.72),h=ot(r,.84,.95),u=[a[0]-.07+n[0]*.12,a[1]+.05,a[2]-.07],f=r<.12?Qt(u,c,ot(r,0,.1)):h>0?Qt(u,[u[0],u[1]-.09,u[2]-.02],h):l>0?Qt(o,u,l):Qt(c,o,ot(r,.12,.33)),d=Math.max(l,1-ot(r,0,.12));return{hip:[-.07,.5+.05*d,0],pelvis:[-10,8,0],chest:[-16-14*d,15+9*d,0],head:[4,6-14*d+12*t,-4],neck:.015,feet:[ie([.24,.09,-.24],0,14,[1,0,-.5]),ie([-.46,.13,.16],62,-6,[1,-1.2,.02])],gun:s,aim:n,up:i,elbows:[[-.3,-.5,-1],[-.6,-.5,.8]],free:1,hand:f,grip:[[.75,.1,.5],[n[0]*.6,1,0]]}}const au=[.33,.93];function ou(r,t){const e=[-.2-.012*t,.155,0],n=[-7,74-2*t,0],[i,s]=Ne(e,n,[-.03,.49,0]);return{hip:e,chest:n,pelvis:[4,n[1]*1.12,0],head:[-4,4,-14],neck:-.03,feet:[ie([-.98,.1,-.25],150,22,[0,-.4,-1]),ie([-.99,.1,.2],152,-20,[0,-.4,1])],gun:[i+(r.tube?.16:.235)-.04*t,s+(r.tube?.03:.075),r.tube?.17:.055],aim:[1,-.017+.07*t,-.017],up:[0,1,0],elbows:[[-.1,-1,-.55],[-.1,-1,.55]],free:0,hand:[0,0,0]}}function Wf(r){let t=0;for(;t<un.length-2&&r>un[t+1].speed;)t++;return[t,gt((r-un[t].speed)/(un[t+1].speed-un[t].speed),0,1)]}function Xf(r,t=0,e=0){const[n,i]=Wf(r),{speed:s,round:a}=un[0],o=un[un.length-1].speed,c=Nt(un[n].round,un[n+1].round,i)+Math.max(0,r-o)*.42;return(r<s?a*Nt(.45,1,r/s):c)*(1-.3*Math.abs(Math.sin(t*de)))*(1-.22*e)}function $s(r,t,e){const[n,i]=Wf(r);t=(t-Math.floor(t))*is;const s=Math.floor(t),a=t-s,[o,c,l,h]=[((2-a)*a-1)*a*.5,((3*a-5)*a*a+2)*.5,((4-3*a)*a+1)*a*.5,(a-1)*a*a*.5],u=g=>g[(s+is-1)%is]*o+g[s%is]*c+g[(s+1)%is]*l+g[(s+2)%is]*h,[f,d]=[un[n],un[n+1]];for(let g=0;g<f.rows.length;g++){const[_,m]=g===12?[u(f.rows[g])/f.round,u(d.rows[g])/d.round]:[u(f.rows[g]),u(d.rows[g])];e[g]=Nt(_,m,i)/(g<3||g>11&&g<15?1e3:10)}return e}const[xn,Sa,cu]=[[],[],[]],Hv=.07;function Gv(r,t,{speed:e,legs:n,back:i},s){const a=ot(e,1.8,3.4)*(1-.4*i),o=ot(e,3.2,6),c=Xf(e,n,i),l=ot(e,0,1.2);$s(e,t,xn),$s(e,t+.5,Sa),$s(e,t-Hv*(i?-1:1),cu);const[h,u]=[Math.cos(n*de),Math.sin(n*de)],f=(y,S)=>[y*h+S*u,S*h-y*u],d=(Nt(3,9,a)+7*o)*(1-1.2*i)*h,g=n*.72,_=y=>{const[S,C]=f(y[0],y[2]);return[[S,Nt(.945,y[1],Nt(.5,1,l))-.012,C],[n*.16*(1-s)+y[6]*Nt(1.1,.75,a),d+y[7],y[8]+Math.sin(n*de)*4*a]]},[m,p]=_(xn),v=[xn,Sa].map((y,S)=>{const C=S?1:-1,[U,F]=f(y[12]*c,(S?-1:1)*y[14]),k=Nt(.55,1,l);return ie([U,.09+(y[13]-.09)*k,F+Math.abs(u)*C*.03],y[15]*k*(1-.35*i),g-C*6)}),M={hip:m,pelvis:[g+xn[3],d*.55+xn[4],xn[5]],chest:p,head:[xn[9]*.35,Nt(1,4,a)+xn[10]*.4,xn[11]*.4],feet:v};if(r.hold==="tools")return Vf({...M,neck:.015},(v[0].at[0]-v[1].at[0])*.5,a);if(r.hold==="litter")return $c({...M,neck:.015,chest:[p[0]*.4,p[1]*.6+3,p[2]*.6]},1);const[x,E]=_(cu),w=Qt([.7,-.02,-.68],[.62,.34,-.7],a),R=ya(M,r,[.2,Nt(.15,.18,a),.135],w);if(r.tube||(R.gun=Ne([x[0],Nt(m[1],x[1],.75),x[2]],E,[.2,Nt(.15,.18,a),.135]),R.aim=Ne(m,[E[0]*1.25,E[1],E[2]*1.6],w,!0)),s<=0)return R;const A=qc(r,!1,0);return{...Mn(R,A,s),feet:v,hip:m,pelvis:R.pelvis,gun:Qt(R.gun,[A.gun[0],A.gun[1]+m[1]-.9,A.gun[2]],s)}}const qf=r=>.8+gt(r-.85,0,3)*.22,wo=.41,Vv=3;function Wv(r,t,{speed:e,legs:n}){const i=n*de,s=Math.sin(2*Math.PI*t),a=Math.sin(4*Math.PI*(t-.06)),o=.03*a,c=[-.2+o*Math.cos(i),.168+.014*Math.cos(4*Math.PI*(t-.2)),.03*s-o*Math.sin(i)],l=[-12*s,70-2.5*a,8*Math.sin(2*Math.PI*(t-.06))],h=wo/qf(e),u=x=>{if(x-=Math.floor(x),x<h)return[.5-x/h,0];const E=(x-h)/(1-h);return[-.5+E*E*(3-2*E),Math.sin(Math.PI*E)]},f=x=>[x*Math.cos(i),-x*Math.sin(i)],d=(x,E)=>{const[w,R]=u(E),[A,y]=f(w*wo);return[.23+A,.05+.06*R,x*(.27+.03*R)+y*.6]},g=(x,E)=>{const[w,R]=u(E),[A,y]=f(w*wo*1.15),S=w+.5;return ie([-.75+A,.09+.03*R,x*(.17+.13*S)+y*.6],116+32*(1-S),-x*Nt(12,52,S),[.15,-.16,x])},[_,m]=[d(-1,t),d(1,t+.5)],p=[.42+(m[0]-.23)*.6,m[1]+.085,.13+.02*s],v=[.53+(_[0]-.23)*.6,_[1]+.1,-.2],M=(x,E)=>{const w=Ne(c,l,[0,.415,E*.185]);return[x[0]-w[0],x[1]-w[1],x[2]-w[2]]};return{hip:c,chest:l,pelvis:[13*s,81,10*Math.sin(2*Math.PI*(t+.05))],head:[6*s,-4+2.5*a,-5*s],neck:-.03,feet:[g(-1,t+.5),g(1,t)],gun:r.tube?[m[0]+.24,m[1]+.07,.2]:p,aim:r.tube?[1,.06,-.2]:[v[0]-p[0],v[1]-p[1],v[2]-p[2]],up:[.1,1,0],elbows:[M(_,-1),M(m,1)],free:0,hand:[0,0,0]}}const hi=1.15,Xv=1.7,qv=.95;function lu(r,t){const e=r.length;t=(t-Math.floor(t))*e;const n=Math.floor(t),i=t-n,[s,a,o,c]=[((2-i)*i-1)*i*.5,((3*i-5)*i*i+2)*.5,((4-3*i)*i+1)*i*.5,(i-1)*i*i*.5];return r[0].map((l,h)=>r[(n+e-1)%e][h]*s+r[n%e][h]*a+r[(n+1)%e][h]*o+r[(n+2)%e][h]*c)}const $v=[[.6,-.02,.08],[.59,-.04,.17],[.47,-.08,.44],[.24,-.2,.5],[.16,-.25,.25],[.26,-.08,.1],[.45,.05,.07],[.58,.04,.07]],Yv=[[-1.2,-.36,.09,158,5],[-1.2,-.37,.09,158,5],[-1.18,-.38,.1,155,5],[-1.08,-.4,.13,146,10],[-.84,-.42,.2,122,25],[-.73,-.42,.28,98,48],[-.92,-.44,.5,112,40],[-1.13,-.4,.28,146,12]];function $f(r,t,e){const{hip:n,chest:i}=r;return{...r,gun:Ne(n,i,Yf),aim:Ne(n,i,[.2,1,.3],!0),up:Ne(n,i,[-1,0,0],!0),elbows:e,free:1,hand:t[0],right:{free:1,hand:t[1]}}}const Yf=[-.25,.16,.13];function jv(r){const t=Math.max(0,Math.sin(2*Math.PI*(r-.28))),e=[0,70-11*t,0],n=[-1,1].map(s=>{const[a,o,c]=lu($v,r);return[a,hi+o,s*c]}),i=[-1,1].map(s=>{const[a,o,c,l,h]=lu(Yv,r);return ie([a,hi+o,s*c],l,-s*h,[.1,-.8,s*.7])});return $f({hip:[-.36,hi-.19-.02*t,0],chest:e,pelvis:[0,78-5*t,0],head:[0,3-7*t,0],neck:-.02,feet:i},n,[[-.2,.25,-1],[-.2,.25,1]])}function Kv(r){const t=2*Math.PI*r,e=.018*Math.sin(2*t),n=[-1,1].map(s=>[.27+.05*Math.cos(t),hi-.2+.03*Math.sin(2*t),s*(.36+.13*Math.sin(t))]),i=[-1,1].map(s=>{const a=s*t+(s>0?Math.PI:0);return ie([-.1+.15*Math.cos(a),hi-1.08+.05*Math.sin(a),s*(.2+.09*Math.sin(a))],35,-s*20,[1,0,s*.45])});return $f({hip:[-.06,hi-.35+e,0],chest:[3*Math.sin(t),11,0],pelvis:[0,14,0],head:[6*Math.sin(t*.5),-3,0],neck:.01,feet:i},n,[[-.3,-.7,-.8],[-.3,-.7,.8]])}function Zv(r,t,e){if(e>=1)return t;const n=Mn(r,t,ot(e,0,1)),i=Math.sin(Math.PI*ot(e,0,.7)),s=ot(e,0,.7),{hip:a,chest:o}=n,c=Ne(a,o,Yf);n.gun=Qt(r.gun,c,s),n.gun=[n.gun[0],n.gun[1]+.22*i,n.gun[2]+.24*i],n.aim=Qt(r.aim,Ne(a,o,[.2,1,.3],!0),s),n.up=Qt(r.up,Ne(a,o,[-1,0,0],!0),s),n.free=Math.max(r.free,ot(e,0,.45)),n.right={free:ot(e,0,.5),hand:t.right.hand};const l=Math.min(1,1.6*Math.sin(Math.PI*e));return n.elbows=[Qt(n.elbows[0],[-.35,-.5,-.9],l),Qt(n.elbows[1],[-.6,-.3,.9],l)],n}const Os=r=>Ae(r*de)/de,[ni,ua,$e,ls,Le,jf,Xs,Ys,js]=Array.from({length:9},()=>new D),Xr=new D,[qr,fa]=[new xt,new xt];function hu(r,t,e,n){Le.subVectors(t,r);const i=Math.min(Le.length(),(e+n)*.995);Le.normalize(),t.copy(r).addScaledVector(Le,i);const s=(e*e-n*n+i*i)/(2*i),a=Math.sqrt(Math.max(0,e*e-s*s));jf.crossVectors(Le,ls).normalize(),ls.addScaledVector(Le,-ls.dot(Le)).normalize(),Xs.copy(r).addScaledVector(Le,s).addScaledVector(ls,a)}function $r(r,t,e){return Le.subVectors(e,t).normalize(),Ys.crossVectors(jf,Le).normalize(),js.crossVectors(Le,Ys),r.makeBasis(Le,Ys,js).setPosition(t)}function Yc(r,t,e){return Le.set(...t).normalize(),js.crossVectors(Le,Ys.set(...e)).normalize(),r.makeBasis(Le,Ys.crossVectors(js,Le),js)}function Al(r,t,e){var n,i;Di(e[iu],r.pelvis).setPosition(...r.hip),Di(qr,r.chest).setPosition(...r.hip),e[Ev].copy(qr),Di(e[Tv],r.head).setPosition(Ie.set(r.neck,.49,0).applyMatrix4(qr)),Yc(e[us],r.aim,r.up).setPosition(...r.gun);for(const[s,a]of[-1,1].entries()){const o=r.feet[s];ua.set(0,-.03,a*.095).applyMatrix4(e[iu]),$e.set(...o.at),ls.set(...o.knee),hu(ua,$e,Wc,Wc),$r(e[s?Lv:Cv],ua,Xs),$r(e[s?Iv:Pv],Xs,$e),Di(e[s?Uv:Dv],[o.yaw,o.pitch,0]).setPosition($e),Xr.set(0,.415,a*.185).applyMatrix4(qr),s?ni.set(-.012,-.03,0):ni.set(t.fore[0],t.fore[2],-t.fore[1]),ni.multiplyScalar(qs).applyMatrix4(e[us]),s?r.right&&ni.lerp(Ie.set(...r.right.hand),r.right.free):(ni.lerp(Ie.set(...r.hand),r.free),Yc(e[Ia],Qt(r.aim,((n=r.grip)==null?void 0:n[0])??[1,0,.1],r.free),Qt(r.up,((i=r.grip)==null?void 0:i[1])??[0,1,0],r.free)).setPosition(ni)),$e.copy(ni).addScaledVector(Le.subVectors(ni,Xr).normalize(),-.05),ls.set(...r.elbows[s]),hu(Xr,$e,Nv,Hf),$r(e[s?Rv:Av],Xr,Xs),$r(e[s?bl:wl],Xs,$e)}e[kf].copy(e[us])}function My(r,t,e,n={},i=!1){var a;const s=Rl(t);Al(r,t,Rn);for(const[o,c,l,h]of[[Ia,wl,r.free,n.left],[kf,bl,((a=r.right)==null?void 0:a.free)??0,n.right]])if(l>.5&&Rn[o].multiplyMatrices(Rn[c],s[c]).multiply(fa.copy(s[o]).invert()),h){const u=ua.set(Hf,0,0).applyMatrix4(Rn[c]);bo.setFromUnitVectors($e.setFromMatrixColumn(Rn[c],1).negate().normalize(),Ie.set(...h).normalize()),fa.makeRotationFromQuaternion(bo).setPosition($e.copy(u).applyQuaternion(bo).negate().add(u)),Rn[o].premultiply(fa)}i&&Rn[us].makeScale(0,0,0).setPosition(...r.hip),Kf(s,e)}function Kf(r,t){for(let e=0;e<_s;e++){const n=fa.multiplyMatrices(Rn[e],r[e]).elements;for(let i=0;i<3;i++)for(let s=0;s<4;s++)t[e*12+i*4+s]=n[s*4+i]}}const Zf=()=>Array.from({length:_s},()=>new xt),Rn=Zf(),bo=new bn;class Eo{constructor(t=0,e=8){I(this,"speed",0);this.at=t,this.quick=e}go(t,e){for(let n=Math.min(e,.25);n>0;n-=1/60){const i=Math.min(n,.016666666666666666);this.speed+=((t-this.at)*this.quick*this.quick-2*this.quick*this.speed)*i,this.at+=this.speed*i}return this.at}}const uu=()=>({x:0,z:0,yaw:0,high:0,pitch:0,from:[0,0,0],step:-1}),zs=5;class jc{constructor(t,e=Math.random()){I(this,"speed",0);I(this,"crawls",0);I(this,"legs",0);I(this,"backwards",!1);I(this,"back",0);I(this,"go",0);I(this,"low",0);I(this,"knee",0);I(this,"water",0);I(this,"stroke");I(this,"treads");I(this,"aims",0);I(this,"load",0);I(this,"lift",1);I(this,"started",!1);I(this,"was",{x:0,z:0});I(this,"push",{x:new Eo(0,9),z:new Eo(0,7)});I(this,"look",new Eo(0,7));I(this,"feet",[uu(),uu()]);I(this,"clock");I(this,"own");I(this,"home");I(this,"shell",new xt);I(this,"rows",new Float32Array(_s*12));this.rig=t,this.phase=e,this.home=Rl(t),this.own=e,this.clock=e*40,this.stroke=this.treads=e}step(t,e,n=!0){const i=gt(t.tempo,.4,1.5),s=e/i,a=t.speed*i,o=f=>this.started?1-Math.exp(-s*f):1,c=(f,d,g)=>this.started?f+gt(d-f,-s/g,s/g):d,l=a>.25;if(this.clock+=s,this.speed+=((l?a:0)-this.speed)*o(9),this.crawls+=(this.speed-this.crawls)*o(2),l){this.backwards=Math.abs(t.way)>(this.backwards?80:105);const f=this.backwards?Os(t.way+180):t.way;this.legs+=(f-this.legs)*(this.go<.05?1:o(8))}if(this.back=c(this.back,this.backwards?1:0,.3),l&&this.go===0&&this.low<.3&&this.setOff(),this.go=c(this.go,l?1:0,.28),this.low=c(this.low,t.low?1:0,t.low?.95:1.05),this.knee=c(this.knee,t.kneels&&!l?1:0,.5),this.load=t.load??0,this.lift=t.lift??1,this.aims=c(this.aims,t.aims&&!t.swims?1:0,.26),this.water=c(this.water,t.swims?1:0,1.05),this.water>0){const f=this.stroke+Math.min(t.gone/Xv,s*qv);this.stroke=f-Math.floor(f),this.treads=(this.treads+s*.62)%2}this.weigh(t,a,s);const h=ot(this.low,.3,.7),u=Math.min(t.gone/Nt(Xf(this.speed,this.legs,this.back),qf(this.crawls),h),s*Nt(3.6,Vv,h));this.phase+=this.backwards?-u:u,this.phase-=Math.floor(this.phase),this.stay(t,l,s),(n||!this.started)&&this.pose(t.kick),this.started=!0}setOff(){const[t,e]=this.feet;let[n,i]=[this.phase,1/0];for(let s=0;s<16;s++){const a=$s(1.28,s/16,xn)[12]-$s(1.28,s/16+.5,Sa)[12],o=Math.abs(a*.7-(t.x-e.x))+(xn[13]>.12&&t.x>e.x?.3:0)+(Sa[13]>.12&&e.x>t.x?.3:0);o<i&&([n,i]=[s/16,o])}this.started&&(this.phase=n+(this.own-.5)*.22+1)}weigh(t,e,n){const i=t.way*de,s={x:Math.cos(i)*e,z:-Math.sin(i)*e},[a,o]=[Math.cos(t.turned*de),Math.sin(t.turned*de)],{was:c,push:l}=this;[c.x,c.z]=[c.x*a-c.z*o,c.z*a+c.x*o],this.started||Object.assign(c,s);const h=1-Math.exp(-n*5),[u,f]=[(s.x-c.x)*5,(s.z-c.z)*5];c.x+=(s.x-c.x)*h,c.z+=(s.z-c.z)*h,l.x.go(gt(u,-zs,zs),n),l.z.go(gt(f,-zs,zs)*.7,n),this.look.go(n>0?gt(t.turned/n*.16,-32,32):0,n)}stay(t,e,n){const i=t.way*de,[s,a]=[Math.cos(i)*t.gone,-Math.sin(i)*t.gone],[o,c]=[Math.cos(t.turned*de),Math.sin(t.turned*de)],l=(f,d)=>[(f-s)*o-(d-a)*c,(d-a)*o+(f-s)*c],h=this.stands(0).feet;if(!this.started)for(const f of[0,1])Object.assign(this.feet[f],{x:h[f].at[0],z:h[f].at[2],yaw:h[f].yaw});const u=[0,1].map(f=>{const d=this.feet[f];return[d.x,d.z]=l(d.x,d.z),d.yaw=Os(d.yaw-t.turned),d.step>=0&&([d.from[0],d.from[1],d.from[2]]=[...l(d.from[0],d.from[1]),Os(d.from[2]-t.turned)]),d.high*=Math.exp(-n*9),d.pitch*=Math.exp(-n*9),Math.hypot(h[f].at[0]-d.x,h[f].at[2]-d.z)+Math.abs(Os(h[f].yaw-d.yaw))/200});if(e)return void this.feet.forEach(f=>f.step=-1);for(const f of[0,1]){const[d,g]=[this.feet[f],h[f]];if(d.step<0&&this.feet[1-f].step<0&&u[f]>.09&&u[f]>=u[1-f]&&(d.step=0,d.from=[d.x,d.z,d.yaw]),d.step<0)continue;d.step=Math.min(1,d.step+n/Nt(.36,.24,ot(u[f],.2,.7)));const _=ot(d.step,0,1);[d.x,d.z]=[Nt(d.from[0],g.at[0],_),Nt(d.from[1],g.at[2],_)],d.yaw=d.from[2]+Os(g.yaw-d.from[2])*_,d.step>=1&&(d.step=-1)}}stands(t){const{rig:e}=this,n=ot(this.knee,0,1);return e.hold==="tools"?Mn(Ov(),zv(this.clock),n):e.hold==="litter"?Bv(this.lift):e.hold==="mortar"?Mn(ru(e),kv(this.load,t),n):Mn(Mn(ru(e),qc(e,!1,t),ot(this.aims,0,1)),qc(e,!0,t),n)}get stood(){return this.rig.hold==="mortar"?ot(this.knee,.55,1)*(1-this.go):0}get bomb(){return this.stood>.95&&this.load>au[0]&&this.load<au[1]?this.shell:null}alive(t,e){if(e<=0)return t;const n=this.clock,i=e*(1-.75*Math.max(this.aims,this.knee)),s=Math.sin(n*1.55),a=Math.sin(n*.43)+.5*Math.sin(n*.27+2),o=ot(Math.sin(n*.37+1)+.6*Math.sin(n*.83),.5,1.2)-ot(-Math.sin(n*.31)-.6*Math.sin(n*.71+2),.6,1.2);return t.hip=[t.hip[0]+.004*a*i,t.hip[1]-.004*Math.abs(a)*i,t.hip[2]+.016*a*i],t.pelvis=[t.pelvis[0],t.pelvis[1],t.pelvis[2]-1.6*a*i],t.chest=[t.chest[0]+1.2*Math.sin(n*.36+3)*i,t.chest[1]-.9*s*e*(1-.6*this.aims),t.chest[2]+1.1*a*i],t.gun=[t.gun[0]+.004*a*i,t.gun[1]+.005*s*e*(1-.6*this.aims),t.gun[2]+.014*a*i],t.head=[t.head[0]+24*o*i,t.head[1]+.8*s*i,t.head[2]],t}pose(t){const{rig:e,phase:n}=this,i={speed:Math.max(this.speed,.4),legs:this.legs,back:this.back},s=ot(this.go,0,1);let a=null;const o=this.water<1;if(o&&this.low<1){const c=s<1?this.alive({...this.stands(t)},1-s):null,l=s>0?Gv(e,n,i,this.aims):null;a=c?l?Mn(c,l,s):c:l,this.setFeet(a,c,l,s),this.lean(a)}if(o&&this.low>0){const c=()=>Wv(e,n,{...i,speed:this.crawls}),l=s>=1?c():s<=0?ou(e,t):Mn(ou(e,t),c(),s);a=a?Jv(a,l,this.low,e):l}if(this.water>0){const c=Mn(Kv(this.treads),jv(this.stroke),s);a=a?Zv(a,c,this.water):c}e.hold==="litter"&&Tl(a,this.lift),Al(a,e,Rn),e.hold==="mortar"&&Yc(this.shell,Qt([.9,.25,.1],[Math.cos(72*de),Math.sin(72*de),0],ot(this.load,.45,.72)),[.3,1,.1]).setPosition(Ie.setFromMatrixPosition(Rn[Ia])),Kf(this.home,this.rows)}setFeet(t,e,n,i){t.feet=this.feet.map((s,a)=>{let o=null;if(e){const l=e.feet[a],h=s.step>=0?Math.sin(Math.PI*s.step):0;o=ie([s.x,l.at[1]+s.high+.075*h,s.z],l.pitch+s.pitch+16*h*(1-s.step),s.yaw),this.knee>0&&(o.knee=Qt(o.knee,l.knee,ot(this.knee,0,1)))}const c=o?n?Xc(o,n.feet[a],i):o:n.feet[a];return n&&this.go>=1&&Object.assign(s,{x:c.at[0],z:c.at[2],yaw:c.yaw,high:Math.max(0,c.at[1]-.09),pitch:c.pitch}),c});for(const[s,a]of[-1,1].entries()){const{at:o}=t.feet[s];if(o[1]>.14)continue;const c=Math.hypot(o[0]-t.hip[0],o[2]-t.hip[2]-a*.095);t.hip[1]=Math.min(t.hip[1],Math.max(.62,o[1]+.03+Math.sqrt(Math.max(0,(2*Wc*.99)**2-c*c))))}}lean(t){const[e,n]=[this.push.x.at,this.push.z.at],i=this.look.at,s=1-this.knee,[a,o]=[Math.atan(e/9.81)/de,Math.atan(n/9.81)/de],[c,l,h]=[.1*Math.sin(a*de),-.05*Math.min(1,Math.hypot(Math.min(0,e),n*.5)/zs),.32*Math.sin(o*de)],[u,f]=[.62*a*s,.6*o*s],d=t.chest,g=t.hip;t.hip=[g[0]+c*s,g[1]+l*s,g[2]+h*s],t.pelvis=[t.pelvis[0]+i*.15,t.pelvis[1]+u*.6,t.pelvis[2]+f*.7],t.chest=[d[0]+i*.35,d[1]+u,d[2]+f],t.head=[t.head[0]+i*.8,t.head[1]-u*.35,t.head[2]-f*.5],Di(Ei,d).invert(),Ie.set(t.gun[0]-g[0],t.gun[1]-g[1],t.gun[2]-g[2]).applyMatrix4(Ei),$e.set(...t.aim).applyMatrix4(Ei),Di(Ei,t.chest),Ie.applyMatrix4(Ei),$e.applyMatrix4(Ei),t.gun=[Ie.x+t.hip[0],Ie.y+t.hip[1],Ie.z+t.hip[2]],t.aim=Qt([$e.x,$e.y,$e.z],t.aim,this.aims)}}function Jv(r,t,e,n){const i={...ya({hip:[-.06,.52,.02],pelvis:[-6,30,0],chest:[-4,44,3],head:[0,-14,0],feet:[ie([.26,.09,-.13],4,6),ie([-.38,.13,.13],64,-6,[1,-1.2,.05])]},n,[.3,.12,.2],[.8,.5,-.2]),free:.85,hand:[.52,.12,-.24]},s={...ya({hip:[-.17,.36,.01],pelvis:[4,66,4],chest:[-8,68,5],head:[0,-8,0],feet:[ie([-.42,.13,-.17],80,10,[1,-1,-.5]),ie([-.9,.11,.2],116,-14,[.3,-1,.5])]},n,[.3,.3,.22],[.8,.5,-.2]),gun:[.42,.14,.24],aim:[1,.12,-.12],free:1,hand:[.5,.06,-.24],elbows:[[-.5,0,-1],[-.5,0,1]]},a=[r,i,s,t],o=ot(e,-.12,1.12)*1.09-.045,c=gt(o,0,1)*3,l=Math.min(2,Math.floor(c)),h=c-l,u=Mn(a[l],a[l+1],l===0?h*h*(2-h)+h*(1-h)*.4:l===2?1-((1-h)*(1-h)*(1+h)+h*(1-h)*.4):h);return u.feet=u.feet.map((f,d)=>{const g=Math.abs(a[l+1].feet[d].at[0]-a[l].feet[d].at[0]);return{...f,at:[f.at[0],f.at[1]+Math.min(.06,g*.12)*Math.sin(Math.PI*h),f.at[2]]}}),u}const fu=new Map;function Rl(r){const t=r.fore.join()+!!r.apart;let e=fu.get(t);if(!e){e=Zf(),Al(r.apart?Fv:Gf,{...r},e);for(const n of e)n.invert();fu.set(t,e)}return e}function yy(r){return new xt().makeScale(1/qs,1/qs,1/qs).multiply(Rl(r)[us])}const Sy={gun:us,hand:Ia,fore:[wl,bl]};function Qv(r,t,e){const n=new Map;for(let i=0,s=0;s<r.length;i++,s+=4)!r[s]&&!r[s+1]&&!r[s+2]&&n.set(i,[0,0,0]);if(!n.size)return 0;for(let i=0;i<e.length;i+=3){const s=[e[i],e[i+1],e[i+2]];if(!s.some(_=>n.has(_)))continue;const[a,o,c]=s.map(_=>_*3),[l,h,u]=[t[o]-t[a],t[o+1]-t[a+1],t[o+2]-t[a+2]],[f,d,g]=[t[c]-t[a],t[c+1]-t[a+1],t[c+2]-t[a+2]];for(const _ of s){const m=n.get(_);m&&(m[0]+=h*g-u*d,m[1]+=u*f-l*g,m[2]+=l*d-h*f)}}for(const[i,[s,a,o]]of n){const c=Math.hypot(s,a,o);r.set(c>1e-12?[s,a,o].map(l=>Math.round(l/c*127)):[0,127,0],i*4)}return n.size}const tx=.1,du=48,Jf={value:null},Qf={value:new Ct(1,1)},Cl={value:0},wy=()=>void(Cl.value=0),vs=`uniform sampler2D seenMap;uniform vec2 seenSize;uniform float seenAny;
  float seenAt(vec2 at){return seenAny<.5?1.:texture2D(seenMap,at/seenSize).r;}
  vec3 asSeen(vec3 c,float s){return mix(vec3(.93,1.,1.12)*(.004+.28*dot(c,vec3(.3,.55,.15))),c*mix(.5,1.,smoothstep(.55,.97,s)),smoothstep(.06,.44,s));}
`;function Ua(r){r.seenMap=Jf,r.seenSize=Qf,r.seenAny=Cl}function ar(r){Ua(r.uniforms),r.vertexShader=`varying vec2 vPlace;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 placed=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      placed=instanceMatrix*placed;
      #endif
      vPlace=(modelMatrix*placed).xz;`),r.fragmentShader=`varying vec2 vPlace;
${vs}${r.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=asSeen(gl_FragColor.rgb,seenAt(vPlace));`)}`}function wa(r){return r.onBeforeCompile=ar,r.customProgramCacheKey=()=>"ra-seen",r}class ex{constructor(t,e){I(this,"picture");I(this,"wait",0);I(this,"first",!0);this.ground=t;const{width:n,height:i}=t;this.picture=new or(new Uint8Array(n*i),n,i,Ms),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=Ge,Jf.value=this.picture,Qf.value.set(n*e,i*e)}moveTo(t){this.ground=t}frame(t,e){if(Cl.value=t?0:1,(this.wait-=e)>0&&!this.first)return!1;if(this.wait=tx,t)return!0;const n=this.picture.image.data;let i=this.first;for(let s=0;s<n.length;s++){const a=[0,128,255][nf(this.ground,s)],o=n[s];o!==a&&(n[s]=this.first?a:o<a?Math.min(a,o+du):Math.max(a,o-du),i=!0)}return this.first=!1,i&&(this.picture.needsUpdate=!0),!0}}const pu={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},bs=new Ft,lr=new D,ye={middle:new Ft,top:new Ft,cloud:new Ft,clouds:{value:0},pictures:new Ft,ground:new Ft(1,1,1)},To=2600,nx=new D(34,18,34);class by{constructor(t,e,n,i){I(this,"density",.0021);I(this,"rains",!1);I(this,"rain",null);I(this,"flash",new Bm("#cfe0ff",0));I(this,"nextFlash",9);const s=sf[i],o=t!=="dusk"&&t!=="monsoon"?{...pu.clear,haze:s.haze,below:s.below,density:s.density}:pu[t];bs.set(o.haze),lr.set(...o.sunAt).normalize(),ye.middle.setRGB(...o.middle),ye.top.setRGB(...o.top),ye.cloud.setRGB(...o.cloud),ye.clouds.value=o.clouds,ye.pictures.set(o.pictures),ye.ground.setRGB(...o.ground),this.density=o.density,this.rains=o.rain,n.color.set(o.sun),n.intensity=o.sunlight,n.castShadow=!o.rain,e.add(new Fm(o.above,o.below,o.daylight)),o.rain&&e.add(this.flash,this.rain=ix())}frame(t,e,n){const{rain:i,flash:s}=this;if(!i)return!1;const a=i.material.uniforms;return a.t.value=(a.t.value+t)%3600,a.eye.value.setFromMatrixPosition(e.matrixWorld),a.roof.value=n,s.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(s.intensity=1.4),!0)}}function ix(){const r=new oe,t=new Float32Array(To*6),e=new Float32Array(To*2);for(let s=0;s<To;s++){const a=[Math.random(),Math.random(),Math.random()];t.set([...a,...a],s*6),e[s*2+1]=1}r.setAttribute("position",new qt(t,3)),r.setAttribute("end",new qt(e,1));const n=new Xe({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new D},box:{value:nx},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),i=new Pm(r,n);return i.frustumCulled=!1,i.renderOrder=4,i}const mu={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},sx={ambulance_mil:{x:165,y:359,height:32,length:35,turn:1},harvester:{x:535,y:445,height:51,length:76,turn:-1}};async function rx(r,t,e){const n=r.image,i=document.createElement("canvas");i.width=n.width,i.height=n.height;const s=i.getContext("2d",{willReadFrequently:!0});if(s.drawImage(n,0,0),t in mu){const l=rf[e],h=s.getImageData(0,0,i.width,i.height);Ed(h.data,i.width,i.height,l,{crossWithin:0}),s.putImageData(h,0,0),s.fillStyle=Td(l.cross),s.globalCompositeOperation="multiply";for(const u of mu[t])s.fillRect(...u);s.globalCompositeOperation="source-over"}const a=sx[t];a&&await zl.flagReady(e);const o=a&&zl.getFlagBitmap(e);o&&(s.translate(a.x,a.y),s.rotate(a.turn*Math.PI/2),s.drawImage(o,0,0,a.length,a.height));const c=new Un(i);return c.colorSpace=Ee,c.anisotropy=r.anisotropy,r.dispose(),c}const[ax,Ao,ox]=[40,121,122],cx={pakistan:[1,1,1],india:[.87,.84,.82],china:[1.19,1.33,1.46],afghanistan:[1.08,1.15,1.19],bangladesh:[.82,.8,.81]},lx=246,hx=147;function ux(r,t){const e=new Uint8Array(r),{ground:n,cross:i}=rf[t];for(let s=0;s<e.length;s+=4){const a=e[s+3];if(a===ax)for(let c=0;c<3;c++)e[s+c]=Math.min(255,e[s+c]*cx[t][c]);if(a!==Ao&&a!==ox)continue;const o=Math.min(1,e[s+1]/(a===Ao?lx:hx));for(let c=0;c<3;c++)e[s+c]=o*(a===Ao?i:n)[c]}return e}const td="./view3d/";async function fx(r){const t=af.take(r);return t?new Response(t):fetch(td+r)}const dx=1024;function px(r){const t=r.image;if(t.width<dx)return r;const e=document.createElement("canvas");e.width=t.width/2,e.height=t.height/2;const n=e.getContext("2d");return n.imageSmoothingQuality="high",n.drawImage(t,0,0,e.width,e.height),r.image=e,r.onUpdate=()=>{e.width=e.height=0,r.onUpdate=null},r}async function mx(r){const t=await r.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const $n={value:ed(16)};function ed(r){const t=new or(new Float32Array(_s*12*r),_s*3,r,tn,Sn);return t.needsUpdate=!0,t}function gx(){const r=$n.value;$n.value=ed(r.image.height*2),$n.value.image.data.set(r.image.data),r.dispose()}const nd=`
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
`,_x=`
attribute vec4 tint;
varying vec4 vTint;
#ifdef ROLLS
attribute vec4 gear;
attribute vec3 hop;
attribute vec4 run;
vec2 spin(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x+s*v.y,c*v.y-s*v.x);}
#endif
#ifdef JOINTED
${nd}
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
`;function hr(r,t,e,n=!1,i=!1){const s=(e?`#define ROLLS
`:"")+(n?`#define JOINTED
`:"")+(i?`#define HELD
`:"")+(t==="men"?`#define PAINTED
`:"");return r.onBeforeCompile=a=>{Ua(a.uniforms),a.uniforms.oneShade=Vc,a.uniforms.fine=rr,n&&(a.uniforms.boneRows=$n),a.uniforms.skyTone={value:ye.middle},t!=="men"&&(a.fragmentShader=bv(a.fragmentShader,Bt.lights_lambert_pars_fragment,`(1.-.85*vTint.a)*${t==="gear"?".6":"1."}`,t==="skin")),a.vertexShader=s+_x+`varying float vSeen;
${vs}`+a.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
           #endif`);const o=t==="skin"?`float team=clamp((1.-diffuseColor.a)*2.,0.,1.);
           diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vTint.rgb*1.7,team);diffuseColor.a=1.;`:t==="men"?`float team=${n||i?"step(.93,vPaint.a)":"vPaint.a"};vec3 cloth=pow(vPaint.rgb,vec3(2.2));
             diffuseColor.rgb=mix(cloth,cloth*vTint.rgb*1.7,team);`:"";(n||i)&&(a.uniforms.plain=Gc,a.fragmentShader=wv(a.fragmentShader,i?.5:1)),a.fragmentShader=s+`varying vec4 vTint;varying float vSeen;
       ${vs}
       #ifdef PAINTED
       varying vec4 vPaint;
       #endif
      `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         ${o}
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=asSeen(gl_FragColor.rgb,vSeen);`)},r.customProgramCacheKey=()=>`ra-${t}-${e}-${n}-${i}`,r}const id=hr(new Te({vertexColors:!0}),"gear",!0),sd=hr(new Te,"men",!1),rd=hr(new Te,"men",!1,!0),Ey=()=>hr(new Te({side:2,fog:!1}),"men",!1,!1,!0),ad=["#include <project_vertex>",`#include <project_vertex>
gl_Position.z-=.0013;`],Pl=new Pa({depthPacking:Ta});Pl.onBeforeCompile=r=>{r.uniforms.boneRows=$n,r.vertexShader=nd+r.vertexShader.replace("#include <begin_vertex>","vec3 transformed=(vec4(position,1.)*joints()).xyz;").replace(...ad)};const Na=new Pa({depthPacking:Ta});Na.onBeforeCompile=r=>void(r.vertexShader=r.vertexShader.replace(...ad));const Dl=new Pa({depthPacking:Ta});Dl.onBeforeCompile=Na.onBeforeCompile;function vx(r,t,e){const n=new DataView(r).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,n))),s=4+n;let a=0,o=0;const c=i.map(h=>{const u=new oe,f=new Uint16Array(r,s+h.p[0],h.p[1]),d=new Float32Array(f.length);for(let p=0;p<f.length;p++)d[p]=f[p]*h.s+h.lo[p%3];for(let p=0;p<d.length;p+=3)a=Math.max(a,Math.hypot(d[p]+h.at[0],d[p+2]+h.at[2])),o=Math.max(o,d[p+1]+h.at[1]);u.setAttribute("position",new ne(d,3));const g=new Int8Array(r,s+h.n[0],h.n[1]),_=new Int8Array(g.length/3*4);for(let p=0,v=0;p<g.length;p+=3,v+=4)_.set(g.subarray(p,p+3),v);if(u.setAttribute("normal",new ne(_,4,!0)),h.u&&u.setAttribute("uv",new ne(new Uint16Array(r,s+h.u[0],h.u[1]),2,!0)),h.k){const p=new Uint8Array(r,s+h.k[0],h.k[1]);u.setAttribute("paint",new ne(e?ux(p,e):p,4,!0))}if(h.c){const p=new Uint8Array(r,s+h.c[0],h.c[1]);u.setAttribute("color",new ne(Float32Array.from(p,v=>(v/255)**2.2),3))}if(h.b&&h.w&&(u.setAttribute("bone",new ne(new Uint8Array(r,s+h.b[0],h.b[1]),4)),u.setAttribute("pull",new ne(new Uint8Array(r,s+h.w[0],h.w[1]),4,!0))),h.g&&h.d){const p=new Int16Array(r,s+h.g[0],h.g[1]),v=new Int16Array(r,s+h.d[0],h.d[1]);u.setAttribute("gear",new ne(Float32Array.from(p,(M,x)=>x%4?M/1e3:M),4)),u.setAttribute("hop",new ne(Float32Array.from(v,M=>M/1e4),3))}const m=h.wide?new Uint32Array(r,s+h.i[0],h.i[1]):new Uint16Array(r,s+h.i[0],h.i[1]);return Qv(_,d,m),u.setIndex(new ne(m,1)),{detail:h.lod,part:h.part,at:new D(...h.at),geometry:u,material:h.b?rd:h.k?sd:h.c?id:t(!!h.g),link:h.step??.14}}),l=i.find(h=>h.fore);return{shapes:c,radius:a,height:o,rig:l?{fore:l.fore,tube:l.tube===!0,apart:l.apart===!0,hold:l.hold}:null}}class Ty{constructor(){I(this,"models",new Map);I(this,"waiting",new Map);I(this,"textures",new Nm)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=af.take(t),i=n?URL.createObjectURL(n):td+t,s=await this.textures.loadAsync(i).finally(()=>n&&URL.revokeObjectURL(i));return e&&(s.colorSpace=Ee),s.anisotropy=Zo()?2:4,s}async fetch(t){const[e,n]=t.split("@"),i=e.startsWith("s_"),[s,a]=await Promise.all([fx(`models/${e}.bin`).then(l=>{if(!l.ok)throw new Error(`No 3D model ${e}`);return mx(l)}),i?null:this.texture(`models/${e}.webp`)]),o=a&&n?await rx(a,e,n):a;o&&(Zo()&&px(o),o.flipY=!1,o.needsUpdate=!0);const c=new Map;return vx(s,l=>{let h=c.get(l);return h||c.set(l,h=hr(new Te({map:o,side:2}),"skin",l)),h},e==="harvester"?void 0:n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();id.dispose(),sd.dispose(),rd.dispose(),Pl.dispose(),Na.dispose(),Dl.dispose(),$n.value.dispose(),this.models.clear(),this.waiting.clear()}}function od(r){const t=parseInt(r.slice(1),16),e=n=>((n&255)/255)**2.2;return new jt(e(t>>16),e(t>>8),e(t),0)}class gu{constructor(t,e,n){I(this,"mesh");I(this,"tint");I(this,"run",null);I(this,"room",0);I(this,"count",0);this.scene=t,this.shape=e,this.use=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,i=new oe;for(const[h,u]of Object.entries(n.attributes))i.setAttribute(h,u);i.setIndex(n.index);const s=()=>new En(new Float32Array(t*4),4).setUsage(th),[a,o]=[s(),n.attributes.gear||n.attributes.bone?s():null];this.tint&&a.array.set(this.tint.array),this.run&&o&&o.array.set(this.run.array),i.setAttribute("tint",a),o&&i.setAttribute("run",o);const c=new fn(i,this.shape.material,t);c.instanceMatrix.setUsage(th),e&&c.instanceMatrix.array.set(e.instanceMatrix.array),c.frustumCulled=!1;const l=this.use==="shade";c.castShadow=this.use!=="far"&&this.shape.detail<2&&(this.shape.part!=="gear"||this.shape.detail===1),c.receiveShadow=!0,n.attributes.paint?c.customDepthMaterial=n.attributes.bone?Pl:Na:l&&(c.customDepthMaterial=Dl),l&&(c.onBeforeRender=()=>void(c.count=0),c.onAfterRender=()=>void(c.count=this.count)),e&&this.drop(e),this.scene.add(c),this.mesh=c,this.tint=a,this.run=o,this.room=t}add(t,e,n,i){this.count===this.room&&this.grow(this.room*2);const s=this.count++;this.mesh.setMatrixAt(s,t),this.tint.setXYZW(s,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(s,(i==null?void 0:i.x)??0,(i==null?void 0:i.y)??0,(i==null?void 0:i.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}const cd={barrel:"kick",barrel2:"kick2",barrel3:"kick3"},Kc=r=>r.part in cd,xx=-1;class Ay{constructor(t){I(this,"near",new Map);I(this,"far",new Map);I(this,"shades",new Map);I(this,"frustum",new Aa);I(this,"eye",new D);I(this,"perMetre",1);I(this,"m",new xt);I(this,"t",new xt);I(this,"b",new xt);I(this,"sphere",new Yn);I(this,"thrift",1);I(this,"shadowsTo",115);I(this,"jointed",0);I(this,"line",new D);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.jointed=0,this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values(),...this.shades.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<this.shadowsTo**2,i=n?this.near:this.far;let s=i.get(t.geometry);return s||i.set(t.geometry,s=new gu(this.scene,t,n?"near":"far")),s}shade(t){let e=this.shades.get(t.geometry);return e||this.shades.set(t.geometry,e=new gu(this.scene,t,"shade")),e}detail(t,e,n,i){const s=e/this.thrift,a=t.shapes.some(o=>o.detail===1);return s>=(a?n:Math.min(n,58))?0:a&&s>=i?1:t.shapes.some(o=>o.detail===2)?2:a?1:0}put(t,e,n,i,s=210,a=20){var h;const o=this.sphere.center.setFromMatrixPosition(e),c=Math.max(t.radius,t.height)*n;if(this.sphere.radius=c*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const l=this.detail(t,this.size(o,c),s,a);for(const u of t.shapes){if(u.detail!==l)continue;let f=e;if(u.part==="turret"||Kc(u)){const d=((h=t.shapes.find(g=>g.detail===l&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(i.turret??0).setPosition(d),i.loose&&this.t.premultiply(i.loose),f=this.m.multiplyMatrices(e,this.t),Kc(u)&&(this.b.makeRotationZ(i.barrel??0).setPosition(u.at.x-(i[cd[u.part]]??0),u.at.y,u.at.z),f=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),f=this.m.multiplyMatrices(e,this.b));if(this.batch(u,o).add(f,i.tint,i.burnt??0,i.run??null),u.part==="gear"&&l===0&&o.distanceToSquared(this.eye)<this.shadowsTo**2){const d=t.shapes.find(g=>g.part==="gear"&&g.detail===1);d&&this.shade(d).add(f,i.tint,0,null)}}return!0}man(t,e,n,i,s=1,a="idle"){const o=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*s,!this.frustum.intersectsSphere(this.sphere))return;const c=this.size(o,s)/this.thrift>110?0:1,l=t.shapes.find(h=>h.part===e&&h.detail===c)??t.shapes.find(h=>h.part===a&&h.detail===c);l&&this.batch(l,o).add(n,i,0,null)}sight(t){return this.sphere.center.copy(t),this.sphere.radius=2,this.frustum.intersectsSphere(this.sphere)?this.size(t,1)/this.thrift>110?2:1:0}walker(t,e,n,i){const s=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2,!this.frustum.intersectsSphere(this.sphere))return;const a=this.size(s,1)/this.thrift>110?0:1,o=t.shapes.find(l=>l.part==="rig"&&l.detail===a);if(!o)return;const c=this.jointed++;c>=$n.value.image.height&&gx(),$n.value.image.data.set(e.rows,c*e.rows.length),this.batch(o,s).add(n,i,0,this.line.set(c,0,0))}end(){this.jointed&&($n.value.needsUpdate=!0);for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear(),this.shades.clear()}}const Mx={acacia:{man:.1,vehicle:.3,crown:.42,sound:"leaf",wood:!0},palm:{man:.05,vehicle:.3,crown:.4,sound:"dry",wood:!1},poplar:{man:.09,vehicle:.12,crown:.16,sound:"leaf",wood:!0},bush:{man:.42,vehicle:.42,crown:.44,sound:"leaf",wood:!0},tuft:{man:.4,vehicle:.4,crown:.4,sound:"dry",wood:!1},banyan:{man:.07,vehicle:.16,crown:.42,sound:"leaf",wood:!0},pine:{man:.3,vehicle:.3,crown:.34,sound:"leaf",wood:!0},coco:{man:.18,vehicle:.36,crown:.42,sound:"dry",wood:!1},bamboo:{man:.3,vehicle:.38,crown:.42,sound:"dry",wood:!0},banana:{man:.3,vehicle:.4,crown:.44,sound:"leaf",wood:!1},reeds:{man:.4,vehicle:.4,crown:.42,sound:"dry",wood:!1}},yx=r=>Mx[r.split(/\d/)[0]],Sx=2.6,wx=1.5,bx=.3,Ex=.6,Ry=7,Tx=4,Ax=.17;function Rx(r,t){const[e,n]=[t.x-r.x,t.z-r.z];if(r.man)return Math.hypot(e,n)-bx;const[i,s]=[Math.cos(r.heading),Math.sin(r.heading)],[a,o]=[Math.abs(e*i-n*s),Math.abs(e*s+n*i)];return Math.hypot(Math.max(0,a-Sx),Math.max(0,o-wx))}class Cy{constructor(){I(this,"tracks",new Map)}keep(t){for(const e of this.tracks.keys())t.has(e)||this.tracks.delete(e)}move(t,e,n,i=Math.random){const s=this.tracks.get(t.id);if(!s)return this.tracks.set(t.id,{x:t.x,z:t.z,heading:t.heading,touching:new Set(e),gone:0,since:1}),[];const a=Math.hypot(t.x-s.x,t.z-s.z),o=a+(t.man?0:Math.abs(Ae(t.heading-s.heading))*2);if(Object.assign(s,{x:t.x,z:t.z,heading:t.heading}),s.since+=n,a>Tx||o<1e-4)return[];s.gone+=o;let c=null,l=!1;const h=new Set;for(const m of e){const p=yx(m.picture);if(!p)continue;const v=Rx(t,m),M=m.size*(t.man?p.man:p.vehicle),x=v<M;if(!x&&v>m.size*p.crown+Ex)continue;const E=x?gt((M-v)/Math.max(.4,M*.6),0,1):0;x&&(h.add(m),l||(l=!s.touching.has(m))),(!c||x&&!c.touch||x===c.touch&&E>c.deep)&&(c={reach:p,deep:E,touch:x})}if(!c)return s.touching=h,[];const u=c.touch?t.man?.8:1.7:2.2;if(s.since<Ax||!(l||s.gone>=u))return l||(s.touching=h),[];s.touching=h;const f=n>0?o/n:0,d=.55+.45*gt(f/(t.man?5:10),0,1),g=(c.touch?.6+.4*c.deep:.22)*d*(t.low?.45:1),_=[{sound:c.reach.sound,power:g}];return c.touch&&c.reach.wood&&!t.low&&i()<(t.man?l?.16:.05:l?.85:.3)&&_.push({sound:"crack",power:g*(t.man?.3:1)}),s.gone=s.since=0,_}}const Zc=4,ld={value:Array.from({length:Zc},()=>new jt)};function Py(r){for(const[t,e]of ld.value.entries()){const n=r[t];n?e.set(n.x,n.z,n.man?.5:2.3,n.man?n.low?.35:.6:1):e.set(0,0,0,0)}}const Cx=`uniform vec4 pushed[${Zc}];
  vec3 aside(vec2 at,vec3 q,float size){for(int i=0;i<${Zc};i++){vec4 t=pushed[i];if(t.w>0.){vec2 d=at-t.xy;float l=length(d);
    float k=t.w*(1.-smoothstep(t.z*.4,t.z+min(size*.35,1.6),l));float low=1.-smoothstep(5.,6.5,size);
    q.y*=1.-.45*k*low;q.xz+=d/max(l,.3)*k*.55*clamp(q.y/1.5,0.,1.);}}return q;}`;class Px{constructor(t,e,n,i,s,a,o={}){I(this,"mesh");I(this,"at");I(this,"look");I(this,"count",0);this.max=s;const{narrow:c,light:l,hot:h,round:u,tone:f=new Ft(1,1,1)}=o,d=new yl,g=new Tn(1,1);(a||c)&&g.translate(0,.5,0),d.index=g.index,d.setAttribute("position",g.attributes.position),d.setAttribute("uv",g.attributes.uv),this.at=new En(new Float32Array(s*3),3),this.look=new En(new Float32Array(s*4),4),d.setAttribute("at",this.at),d.setAttribute("look",this.look),d.instanceCount=0,this.mesh=new xe(d,new Xe({transparent:!a,depthWrite:a,...l?{blending:Zs}:{},side:Ye,uniforms:{map:{value:e},grid:{value:new Ct(n,i)},haze:{value:bs},den:{value:.002},tone:{value:f},day:{value:a||f.r!==1?ye.pictures:new Ft(1,1,1)},fine:rr,breeze:Ma,...a?{pushed:ld}:{},sun:{value:lr}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;uniform float fine,breeze;varying vec2 u,u2,ball;varying float a,f,go;${a?`varying float vSeen;${vs}${Cx}`:""}
          vec2 cell(float k){return (vec2(mod(k,grid.x),grid.y-1.-floor(k/grid.x))+uv)/grid;}
          void main(){${a?"vSeen=seenAt(at.xz);":""}
            vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
            ${a||c?"up=normalize(mix(vec3(0.,1.,0.),up,.4));":""}
            float c=cos(look.w),s=sin(look.w);vec2 p=position.xy;
            ${a?"p.x+=fine*p.y*p.y*.018*(sin(breeze*1.3+at.x*.21+at.z*.13)+.4*sin(breeze*3.1+at.x));":""}
            ${c?`p.x*=${c.toFixed(3)}*sign(look.w);`:a?"p.x*=sign(look.w);":"p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);"}ball=p*2.;
            vec4 m=viewMatrix*vec4(at+${a?"aside(at.xz,(r*p.x+up*p.y)*look.x,look.x)":"(r*p.x+up*p.y)*look.x"},1.);gl_Position=projectionMatrix*m;f=-m.z;
            ${c?"float k=floor(look.y);u=cell(k);u2=cell(mod(k+1.,grid.x*grid.y));go=look.y-k;":"u=cell(floor(look.y+.5));"}a=look.z;}`,fragmentShader:`uniform sampler2D map;uniform vec3 haze,tone,day,sun;uniform float den,fine;varying vec2 u,u2,ball;varying float a,f,go;${a?`varying float vSeen;${vs}`:""}
          void main(){vec4 c=${c?"mix(texture2D(map,u),texture2D(map,u2),go)":"texture2D(map,u)"};
            ${a?"if(c.a<.42)discard;c.rgb*=a;c.a=1.;":"c.a*=a;if(c.a<.01)discard;"}
            c.rgb*=tone*day;
            ${a?"c.rgb=asSeen(c.rgb,vSeen);":""}
            ${u?"if(fine>.5){vec3 n=normalize(vec3(ball,sqrt(max(.05,1.-dot(ball,ball)))));float l=dot(n,normalize((viewMatrix*vec4(sun,0.)).xyz));c.rgb*=.72+.5*smoothstep(-.7,1.,l);c.a=1.-pow(1.-min(c.a,.99),1.5);}":""}
            ${h?"if(fine>.5){float w=dot(c.rgb,vec3(.5,.4,.1));c.rgb*=1.+3.2*smoothstep(.25,.9,w);}":""}
            float z=1.-exp(-den*den*f*f);${a?"z*=mix(.4,1.,smoothstep(.06,.44,vSeen));":""}gl_FragColor=${l?"vec4(c.rgb,c.a*(1.-z))":"vec4(mix(c.rgb,haze,z),c.a)"};
            #include <colorspace_fragment>
          }`})),Ua(this.mesh.material.uniforms),this.mesh.frustumCulled=!1,a?this.mesh.customDepthMaterial=this.shade():this.mesh.renderOrder=2,t.add(this.mesh)}shade(){const{material:t}=this.mesh;return new Xe({side:Ye,uniforms:t.uniforms,vertexShader:t.vertexShader,fragmentShader:`#include <packing>
        uniform sampler2D map;varying vec2 u;void main(){if(texture2D(map,u).a<.42)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}`})}veil(t){const{material:e}=this.mesh;e.blending!==Zs&&Object.assign(e,{blending:t?hf:oi,blendSrc:pa,blendDst:Js,blendSrcAlpha:uf,blendDstAlpha:Js})}put(t,e,n,i,s,a,o){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,i,s,a,o))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const Dx=6,ss=8;class Lx{constructor(t,e){I(this,"boards",new Map);I(this,"groups",new Map);I(this,"at",new D(1e9,0,0));I(this,"state","");I(this,"squares",new Map);this.scene=t,this.store=e}add(t){const e=this.groups.get(t.picture);e?e.push(t):this.groups.set(t.picture,[t]);const n=`${Math.floor(t.x/ss)},${Math.floor(t.z/ss)}`,i=this.squares.get(n);i?i.push(t):this.squares.set(n,[t])}near(t,e,n,i){const s=[];for(let a=Math.floor((t-n)/ss);a<=Math.floor((t+n)/ss);a++)for(let o=Math.floor((e-n)/ss);o<=Math.floor((e+n)/ss);o++)for(const c of this.squares.get(`${a},${o}`)??[])Math.abs(c.x-t)<n&&Math.abs(c.z-e)<n&&(!c.prop||i.visibility(c.prop)>.5)&&s.push(c);return s}async build(t){await Promise.all([...this.groups].map(async([e,n])=>{const i=await this.store.texture(`tex/${e.split(":")[0]}.webp`);i.anisotropy=8;const s=new Px(this.scene,i,1,1,n.length,!0),a=t[e];a&&s.mesh.material.uniforms.tone.value.set(...a),this.boards.set(e,s)}))}shadows(t){for(const e of this.boards.values())e.mesh.castShadow=t}frame(t,e,n,i,s){for(const c of this.boards.values())c.mesh.material.uniforms.den.value=i;const a=`${n}:${s.toFixed(1)}`;if(a===this.state&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<Dx&&Math.abs(t.y-this.at.y)<12)return;this.state=a,this.at.copy(t);const o=(1+Math.max(0,t.y-25)/40)/Math.sqrt(s);for(const[c,l]of this.groups){const h=this.boards.get(c);if(!h)continue;const u=[];for(const f of l){const d=(f.x-t.x)**2+(f.z-t.z)**2;if(d>(f.far*o)**2)continue;const g=f.prop?e.visibility(f.prop):1;g>0&&u.push({p:f,d,v:g})}u.sort((f,d)=>f.d-d.d),h.count=0;for(const{p:f,d,v:g}of u){const _=Math.min(1,(f.far*o-Math.sqrt(d))/(f.far*o*.12));h.put(f.x,f.y,f.z,f.size*g*(f.far<200?_:1),0,f.tone,f.turn)}h.flush()}}}const wn=(r,t,e=0)=>{const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),c=a*a*(3-2*a),l=(h,u)=>on(h,u,e)/4294967296;return Nt(Nt(l(n,i),l(n+1,i),o),Nt(l(n,i+1),l(n+1,i+1),o),c)},Yr=(r,t,e=4)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*wn(r,t,s),r=r*2.03+17,t=t*2.03+5,i*=.5;return n},an=10,Bs=an/2,_u=[1,5.2,9.4],vu=1.35,Ix=1.15,xu=3,Ux=11.5,Nx=2200,Fx=.2,Ox=38,zx=105,Bx=[1,2,5],Mu=`{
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
}`,hd="float glint(vec3 at,vec3 eye){vec3 q=floor(at*26.);float r=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);return step(.82,r)*pow(max(0.,sin(r*400.+dot(eye,vec3(17.,11.,23.))*(1.+r))),18.)*2.5;}";class kx{constructor(t,e,n,i=()=>!0){I(this,"pits",[]);I(this,"of");I(this,"was");I(this,"left");I(this,"filled",new Set);I(this,"look",null);I(this,"wait",0);I(this,"wheels",[]);this.map=t,this.ts=e,this.firm=n,this.explored=i,this.of=new Uint8Array(t.width*t.height),this.was=new Uint8Array(t.width*t.height),this.left=new or(new Uint8Array(t.width*t.height),t.width,t.height,Ms),this.left.magFilter=this.left.minFilter=Ge,this.left.unpackAlignment=1;const s=Ad(t).map(({tiles:a})=>{const o=a.map(l=>l%t.width),c=a.map(l=>Math.floor(l/t.width));for(const l of a)this.was[l]=1;return{x0:Math.max(0,Math.min(...o)-1),x1:Math.min(t.width,Math.max(...o)+2),y0:Math.max(0,Math.min(...c)-1),y1:Math.min(t.height,Math.max(...c)+2),tiles:[...a]}});for(let a=0;a<s.length;a++)for(let o=a+1;o<s.length;o++){const[c,l]=[s[a],s[o]];c.x0>=l.x1||l.x0>=c.x1||c.y0>=l.y1||l.y0>=c.y1||(s[a]={x0:Math.min(c.x0,l.x0),x1:Math.max(c.x1,l.x1),y0:Math.min(c.y0,l.y0),y1:Math.max(c.y1,l.y1),tiles:[...c.tiles,...l.tiles]},s.splice(o,1),o=a)}for(const a of s)this.dig(a.x0,a.y0,a.x1-a.x0,a.y1-a.y0,a.tiles);this.discover()}moveTo(t){this.map=t}discover(){for(const t of this.pits)t.known||!t.tiles.some(this.explored)||(t.known=!0,t.key="",this.look&&this.lay(t))}tells(t){return this.was[t]===1&&this.pits[this.of[t]-1].known}had(t){return this.was[t]===1}covers(t,e){return this.of[e*this.map.width+t]>0}at(t,e){const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)];if(n<0||i<0||n>=this.map.width||i>=this.map.height)return null;const s=this.of[i*this.map.width+n];return s?this.pits[s-1]:null}lower(t,e){const n=this.at(t,e);if(!(n!=null&&n.known))return 0;const i=gt((t/this.ts-n.x)*an,0,n.cols-1.001),s=gt((e/this.ts-n.y)*an,0,n.rows-1.001),a=Math.floor(i),o=Math.floor(s)*n.cols+a,{low:c}=n;return Nt(Nt(c[o],c[o+1],i-a),Nt(c[o+n.cols],c[o+n.cols+1],i-a),s-Math.floor(s))}dig(t,e,n,i,s){const{map:a,ts:o}=this,[c,l]=[n*an+1,i*an+1],h=o/an,f=Hx(c,l,(A,y)=>{const[S,C]=[t+Math.floor((A-.5)/an),e+Math.floor((y-.5)/an)];return S>=0&&C>=0&&S<a.width&&C<a.height&&this.was[C*a.width+S]===1}).map(A=>A*h);for(let A=0;A<3;A++)Gx(f,c,l,4);const d=s.reduce((A,y)=>A+y%a.width+.5,0)/s.length*o,g=s.reduce((A,y)=>A+Math.floor(y/a.width)+.5,0)/s.length*o,m=a.spawnPoints.map(A=>({dx:A.x*o-d,dz:A.y*o-g})).sort((A,y)=>Math.hypot(A.dx,A.dz)-Math.hypot(y.dx,y.dz))[0]??{dx:1,dz:0},p=Math.hypot(m.dx,m.dz)||1,[v,M]=[m.dx/p,m.dz/p],x=(A,y)=>{const[S,C]=[A-d,y-g];return S*v+C*M>-1?1-ot(Math.abs(S*M-C*v),xu,xu+1.8):0},E=new Float32Array(c*l),w=new Float32Array(c*l);for(let A=0;A<l;A++)for(let y=0;y<c;y++){const[S,C]=[t*o+y*h,e*o+A*h],U=Math.min(y,A,c-1-y,l-1-A)*h,F=ot(U,0,2.2);if(F===0)continue;const k=f[A*c+y],W=k+(wn(S/5.5+40,C/5.5+11,21)-.5)*2.6+(wn(S/1.6,C/1.6,22)-.5)*.7;let X=0;for(const J of _u)X+=vu*ot(W,J,J+Ix);X-=.55*ot(W,-2.6,-.4)*(1-ot(W,.2,1.1))*wn(S/3,C/3,23)*1.5,X+=(wn(S/2.2,C/2.2,24)-.5)*.26*ot(W,.5,2.5),X=Nt(X,vu*_u.length*gt((k-.3)/Ux,0,1),x(S,C)),E[A*c+y]=X*F*this.firm(S,C),w[A*c+y]=ot(W,-1.6,1.2)*F*ot(this.firm(S,C),.35,1)}const R={x:t,y:e,w:n,h:i,cols:c,rows:l,low:E,inside:w,pieces:[],cx:d,cz:g,ground:null,meshes:null,indexes:[],shapes:null,detail:-1,key:"",tiles:s,known:!1};R.pieces=this.strew(R,s,f,x),this.pits.push(R);for(let A=e;A<e+i;A++)for(let y=t;y<t+n;y++)this.of[A*a.width+y]=this.pits.length}strew(t,e,n,i){const{map:s,ts:a}=this,o=[],c=(u,f)=>on(u,f,61)/4294967296,l=(u,f)=>n[gt(Math.round((f/a-t.y)*an),0,t.rows-1)*t.cols+gt(Math.round((u/a-t.x)*an),0,t.cols-1)],h=(u,f,d,g,_,m,p,v,M)=>{this.firm(f,d)>.97&&o.push({kind:u,x:f,z:d,size:g,tile:_,from:m,to:p,flat:!1,luck:v,gold:M})};for(const u of e){const[f,d]=[u%s.width,Math.floor(u/s.width)],g=_=>[(f+.08+c(u,_)*.84)*a,(d+.08+c(u,_+1)*.84)*a];for(let _=0;_<2;_++){const[m,p]=g(_*2);_===1&&c(u,50)<.45||i(m,p)>.5&&l(m,p)<8||h("heap",m,p,2.1+c(u,6+_)*1.5,u,0,9,c(u,8+_),.6+.4*c(u,52))}for(let _=0;_<7;_++){const[m,p]=g(10+_*2);h("chunk",m,p,.24+c(u,30+_)**3*.62,u,_/8,9,c(u,40+_),c(u,60+_)<.6?.9:.25)}for(let _=0;_<3;_++){const[m,p]=g(70+_*2);if(l(m,p)>1.4||i(m,p)>.05)continue;const M=1.1+c(u,80+_)**2*1.5,x=c(u,84+_);h("boulder",m,p,M,u,.5,9,x,1);for(let E=0;E<3;E++){const w=x*6+E*2.1;h("boulder",m+Math.cos(w)*M*.42,p+Math.sin(w)*M*.42,M*(.42+.1*E),u,0,.5,(x*7+E*.3)%1,1),h("chunk",m+Math.cos(w)*M*.5,p+Math.sin(w)*M*.5,M*.27,u,-1,0,(x*5+E*.3)%1,0)}}}return o.sort((u,f)=>f.size-u.size)}fill(t,e,n,i){const s=`${t},${e},${n},${i}`;if(this.filled.has(s))return;this.filled.add(s);const{ts:a}=this;for(const o of this.pits){if(t+n<=o.x||e+i<=o.y||t>=o.x+o.w||e>=o.y+o.h)continue;const c=a/an;for(let l=0;l<o.rows;l++)for(let h=0;h<o.cols;h++){const[u,f]=[o.x*a+h*c,o.y*a+l*c],d=Math.hypot(Math.max(t*a-u,0,u-(t+n)*a),Math.max(e*a-f,0,f-(e+i)*a));d<5&&(o.low[l*o.cols+h]*=ot(d,1.2,5))}o.pieces=o.pieces.filter(l=>l.x<t*a-1||l.z<e*a-1||l.x>(t+n)*a+1||l.z>(e+i)*a+1),o.key="",this.look&&this.lay(o)}}paint(t){t.uniforms.oreMap={value:this.left},t.uniforms.oreSize={value:new Ct(this.map.width*this.ts,this.map.height*this.ts)},t.vertexShader=`attribute float mine;varying float vMine;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMine=mine;`),t.fragmentShader=`uniform sampler2D oreMap;uniform vec2 oreSize;varying float vMine;float mineGold=0.;
${hd}
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.16)*mineGold*glint(vAt,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)}build(t,e,n){this.look={group:t,material:e,ground:n};const i={heap:[da(),da(4,9),da(2,6)],chunk:[rs(1,3),rs(0,3),rs(0,3)],boulder:[rs(2,8),rs(1,8),rs(0,8)]},s=Jc(!1),a=Jc(!0);for(const o of this.pits){this.lay(o),o.shapes={heap:[],chunk:[],boulder:[]};const c=l=>{const h=Math.max(1,o.pieces.filter(g=>g.kind===l).length),u=new En(new Float32Array(h*2),2),f=i[l].map(g=>{const _=new oe;for(const m of["position","normal"])_.setAttribute(m,g.attributes[m]);return _.setIndex(g.index),_.setAttribute("lode",u)});o.shapes[l]=f;const d=new fn(f[0],l==="heap"?s:a,h);return d.count=0,d.receiveShadow=!0,d.boundingSphere=new Yn(new D(o.cx,n.height(o.cx,o.cz)+2,o.cz),Math.hypot(o.w,o.h)*this.ts*.5+3),t.add(d),d};o.meshes={heap:c("heap"),chunk:c("chunk"),boulder:c("boulder")}}this.measure()}lay(t){const{group:e,material:n,ground:i}=this.look,{cols:s,rows:a}=t,o=this.ts/an,[c,l]=[t.x*this.ts,t.y*this.ts],h=new Float32Array(s*a*3),u=new Float32Array(s*a*3),f=new Float32Array(s*a*4),d=new Float32Array(s*a*3),g=(v,M)=>h[(M*s+v)*3+1];for(let v=0;v<a;v++)for(let M=0;M<s;M++){const[x,E,w]=[c+M*o,l+v*o,v*s+M];h.set([x,i.height(x,E),E],w*3),f.set(i.soil(x,E),w*4),d.set(i.cover(x,E),w*3)}const _=(v,M,x,E,w)=>{if(w===0)return;const[R,A]=[g(v-x*w,M-E*w),g(v+x*(Bs-w),M+E*(Bs-w))];h[(M*s+v)*3+1]=Nt(R,A,w/Bs)};for(const v of[0,a-1])for(let M=0;M<s;M++)_(M,v,1,0,M%Bs);for(const v of[0,s-1])for(let M=0;M<a;M++)_(v,M,0,1,M%Bs);const m=new D;for(let v=0;v<a;v++)for(let M=0;M<s;M++)M===0||v===0||M===s-1||v===a-1?i.lean(c+M*o,l+v*o,m):m.set(g(M-1,v)-g(M+1,v),2*o,g(M,v-1)-g(M,v+1)).normalize(),m.toArray(u,(v*s+M)*3);t.indexes=Bx.map(v=>{const M=[];for(let x=0;x<a-1;x+=v)for(let E=0;E<s-1;E+=v){const[w,R,A,y]=[x*s+E,x*s+E+v,(x+v)*s+E,(x+v)*s+E+v];Math.abs(h[w*3+1]-h[y*3+1])<Math.abs(h[R*3+1]-h[A*3+1])?M.push(w,A,y,w,y,R):M.push(w,A,R,R,A,y)}return new ne(new Uint32Array(M),1)});const p=new oe;if(p.setAttribute("position",new ne(h,3)),p.setAttribute("normal",new ne(u,3)),p.setAttribute("soil",new ne(f,4)),p.setAttribute("cover",new ne(d,3)),p.setAttribute("mine",new ne(t.known?t.inside:new Float32Array(t.inside.length),1)),p.setIndex(t.indexes[Math.max(0,t.detail)]),t.ground){t.ground.geometry.dispose(),t.ground.geometry=p;return}t.ground=new xe(p,n),t.ground.renderOrder=.3,t.ground.receiveShadow=!0,e.add(t.ground)}share(t){return this.map.tiles[t]==="ore"?gt(this.map.oreAmount[t]/Nx,0,1):0}measure(){const t=this.left.image.data;let e=!1;for(let n=0;n<t.length;n++){if(!this.was[n])continue;const i=Math.round(this.share(n)*255);i!==t[n]&&(e=!0),t[n]=i}e&&(this.left.needsUpdate=!0)}press(t,e){this.at(t,e)&&this.wheels.push({x:t,z:e})}frame(t,e,n){if(!(!this.look||(this.wait-=e)>0)){this.wait=Fx,this.measure();for(const i of this.pits){for(const h of this.wheels)if(this.at(h.x,h.z)===i)for(const u of i.pieces)u.flat||Math.abs(u.x-h.x)>2.7||Math.abs(u.z-h.z)>2.7||(u.flat=!0,i.key="");const s=(Math.hypot(t.x-i.cx,t.z-i.cz)-Math.hypot(i.w,i.h)*this.ts*.35)*n,a=h=>i.detail>=0&&i.detail<=h?6:0,o=s<Ox+a(0)?0:s<zx+a(1)?1:2;let c=0;for(const h of i.pieces)c+=Math.round(this.share(h.tile)*40);const l=`${o}:${c}`;l!==i.key&&(i.key=l,this.simplify(i,o),this.place(i,o))}this.wheels.length=0}}simplify(t,e){if(t.detail!==e){t.detail=e,t.ground.geometry.setIndex(t.indexes[e]);for(const[n,i]of Object.entries(t.meshes))i.geometry=t.shapes[n][e],i.castShadow=e===0&&n!=="chunk"}}place(t,e){const n=new Se,i=new D,{height:s,lean:a}=this.look.ground,o={heap:0,chunk:0,boulder:0};for(const c of t.known?t.pieces:[]){const l=this.share(c.tile);if(!(l>c.from||c.from===0&&l>0||c.to===0&&l===0)||l>c.to||c.size<[0,.6,1.1][e])continue;const h=t.meshes[c.kind],u=o[c.kind];if(u>=h.instanceMatrix.count)continue;o[c.kind]++;const f=c.kind==="heap"?c.size*(.42+.58*Math.sqrt(l)):c.size,d=c.luck;c.kind==="heap"?(a(c.x,c.z,i),n.quaternion.setFromUnitVectors(n.up,i),n.rotateY(d*6.28),n.scale.set(f,f*(.8+.4*d)*(c.flat?.3:1),f*(.8+d*7%1*.35))):(n.rotation.set(d*13%6.28,d*6.28,d*29%6.28),n.scale.set(f,f*(.72+d*5%1*.3),f*(.8+d*11%1*.3)));const g=c.kind==="heap"?-.06:f*(c.flat?-.22:c.kind==="boulder"?.2:.16);n.position.set(c.x,s(c.x,c.z)+g,c.z),n.updateMatrix(),h.setMatrixAt(u,n.matrix),h.geometry.attributes.lode.setXY(u,c.gold,d*17)}for(const[c,l]of Object.entries(t.meshes))l.count=o[c],l.visible=l.count>0,l.instanceMatrix.needsUpdate=!0,l.geometry.attributes.lode.needsUpdate=!0}}function Hx(r,t,e){const n=a=>{const o=new Float32Array(r*t);for(let l=0;l<t;l++)for(let h=0;h<r;h++)o[l*r+h]=e(h,l)===a?0:1e6;const c=(l,h,u)=>{const f=h*r+l,d=(g,_,m)=>{const[p,v]=[l+g,h+_];p>=0&&v>=0&&p<r&&v<t&&(o[f]=Math.min(o[f],o[v*r+p]+m))};d(-u,0,1),d(0,-u,1),d(-u,-u,1.41),d(u,-u,1.41)};for(let l=0;l<t;l++)for(let h=0;h<r;h++)c(h,l,1);for(let l=t-1;l>=0;l--)for(let h=r-1;h>=0;h--)c(h,l,-1);return o},[i,s]=[n(!0),n(!1)];return i.map((a,o)=>s[o]-a)}function Gx(r,t,e,n){const i=new Float32Array(Math.max(t,e)),s=(a,o)=>{for(let c=0;c<a;c++){let l=0;for(let h=-n;h<=n;h++)l+=r[o(gt(c+h,0,a-1))];i[c]=l/(2*n+1)}for(let c=0;c<a;c++)r[o(c)]=i[c]};for(let a=0;a<e;a++)s(t,o=>a*t+o);for(let a=0;a<t;a++)s(e,o=>o*t+a)}function rs(r,t){const e=new Ra(.5,r),n=e.attributes.position,i=o=>on(t,o,71)/4294967296,s=Array.from({length:9},(o,c)=>({n:new D(i(c)-.5,i(c+20)-.5,i(c+40)-.5).normalize(),d:.3+i(c+60)*.12})),a=new D;for(let o=0;o<n.count;o++){a.fromBufferAttribute(n,o),a.multiplyScalar(.9+.25*wn(a.x*5+9,a.y*5+a.z*7+9,t));for(const c of s){const l=a.dot(c.n)-c.d;l>0&&a.addScaledVector(c.n,-l)}n.setXYZ(o,a.x,a.y,a.z)}return e.computeVertexNormals(),e}function da(r=6,t=16){const e=[],n=[];for(let s=0;s<=r;s++)for(let a=0;a<t;a++){const o=a/t*Math.PI*2,c=s/r,l=c*.5*(.84+.32*wn(Math.cos(o)*1.7+5,Math.sin(o)*1.7+5,31)),h=.34*(1-c)**1.15*(s===0?.93:1)+(s&&s<r?(wn(a*(14.4/t)+3,s*(10.2/r),32)-.5)*.085:0);if(e.push(Math.cos(o)*l,Math.max(0,h),Math.sin(o)*l),s===r)continue;const[u,f]=[s*t+a,s*t+(a+1)%t];n.push(u,f,u+t,f,f+t,u+t)}const i=new oe;return i.setAttribute("position",new qt(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function Jc(r){const t=new Te({flatShading:r});return t.onBeforeCompile=e=>{ar(e),e.vertexShader=`attribute vec2 lode;varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLode=lode;vSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vIn=position*vSize;`),e.fragmentShader=`varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;float gold_=0.;
${hd}
       float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
       float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
         return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
       // Loose stones: the nearest one's number, and how close its middle is
       vec2 stones(vec3 p){vec3 i=floor(p-.5);vec2 b=vec2(9.,0.);for(int x=0;x<=1;x++)for(int y=0;y<=1;y++)for(int z=0;z<=1;z++){vec3 q=i+vec3(x,y,z);float r=h3(q);vec3 c=q+.5+.3*sin(vec3(r*31.,r*57.,r*93.));float d=dot(p-c,p-c);if(d<b.x)b=vec2(d,r);}return b;}
      `+e.fragmentShader.replace("#include <color_fragment>",r?`vec3 q=vIn+vLode.y;float a=n3(q*2.1),b=n3(q*7.);
               vec3 c=mix(vec3(.085,.077,.07),vec3(.25,.232,.205),a*.65+b*.35)*(.8+.4*n3(q*19.));
               float v=abs(n3(q*1.3+7.)+.22*b-.61);gold_=smoothstep(.032,.01,v)*smoothstep(.3,.5,n3(q*3.7))*vLode.x;
               gold_=max(gold_,smoothstep(.84,.89,b)*vLode.x*.8);
               diffuseColor.rgb=mix(c,vec3(.70,.38,.055)*(.45+.75*b),gold_);`:`vec3 q=vIn+vLode.y;float far=smoothstep(35.,90.,vFogDepth);vec2 k=far<1.?stones(q*7.5):vec2(.3,.5);
               float shade=mix(smoothstep(.62,.05,k.x),.62,far);
               vec3 earth=mix(vec3(.105,.058,.03),vec3(.27,.165,.09),fract(k.y*7.));
               float rich=smoothstep(.42,.72,n3(q*1.9+3.))*.62+.07;gold_=mix(step(1.-rich*vLode.x,k.y),rich*vLode.x*.9,far);
               diffuseColor.rgb=mix(earth,vec3(.60,.31,.04)*(.62+.6*fract(k.y*13.)),gold_)*(.32+.85*shade);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.68,.18)*gold_*glint(vIn+vLode.y,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)},t.customProgramCacheKey=()=>`ra-ore-${r}`,t}const Ro=-.5,ks=5.15,Vx=.9;function Wx(r,t,e,n){const i=new Float32Array(t*e).fill(Ro);for(const s of r)for(let a=1;a<s.length;a++){const[o,c]=[s[a-1],s[a]],[l,h]=[c.x-o.x,c.z-o.z],u=l*l+h*h||1,[f,d]=[Math.max(0,Math.ceil((Math.min(o.z,c.z)-ks)/n)),Math.min(e-1,(Math.max(o.z,c.z)+ks)/n)],[g,_]=[Math.max(0,Math.ceil((Math.min(o.x,c.x)-ks)/n)),Math.min(t-1,(Math.max(o.x,c.x)+ks)/n)];for(let m=f;m<=d;m++)for(let p=g;p<=_;p++){const v=gt(((p*n-o.x)*l+(m*n-o.z)*h)/u,0,1),M=Ro+(ks-Math.hypot(p*n-o.x-v*l,m*n-o.z-v*h))/2;M>i[m*t+p]&&(i[m*t+p]=M)}}for(let s=0;s<e;s++)for(let a=0;a<t;a++){const o=s*t+a;i[o]>Ro&&(i[o]-=.2+Vx*(wn(a*n/11,s*n/11,71)-.5))}return i}const yu=`float way=smoothstep(.15,.95,vSoil.x+(e2.g-1.)*.8+(e1.g-1.)*.4);
           way*=mix(.62,1.,smoothstep(.55,.05,abs(vSoil.x-1.25)))*mix(.6,1.,smoothstep(.75,1.15,big*.5+e2.g*.5));`;function Su(r,t,e,n){const i=Math.min(Math.floor(t),n-2),s=Math.min(Math.floor(e),r.length/n-2),[a,o,c]=[t-i,e-s,s*n+i];return(r[c]*(1-a)+r[c+1]*a)*(1-o)+(r[c+n]*(1-a)+r[c+n+1]*a)*o}const ud=r=>Cd(r)&&!Zo(),Co=78,Hs=620,Po=48,Qc=6,wu={x:25,z:32},fd={value:Array.from({length:Qc},()=>new jt)};function bu(r){return!ud(r)||of(r).shadow===0?{head:"",body:"",key:"",use:()=>{}}:{head:`uniform vec4 cloudShades[${Qc}];`,body:`float overcast=0.;for(int i=0;i<${Qc};i++){vec4 q=cloudShades[i];vec2 o=(vAt.xz-q.xy)*q.z;o.y*=1.35;overcast=max(overcast,q.w*(1.-smoothstep(.45,1.,length(o)+(big-1.)*.5)));}diffuseColor.rgb*=1.-overcast;`,key:"-clouds",use:t=>void(t.cloudShades=fd)}}const si=256,ri=144;function Xx(){const r=document.createElement("canvas");r.width=si*2,r.height=ri*2;const t=r.getContext("2d");for(let e=0;e<Pd;e++){const n=t.createImageData(si,ri),i=300+e*20,s=(o,c)=>Bl(o*3.7+.5,c*5.3+.5,i),a=Array.from({length:11},(o,c)=>{const l=.16+.68*c/10,h=1-Math.abs(l-.5)*2,u=.045+.1*h*(.45+s(c,1));return{x:l,y:.17+u*.6+.15*h*s(c,2),r:u}});for(let o=0;o<ri;o++)for(let c=0;c<si;c++){const l=(c+.5)/si,h=(ri-o-.5)/ri*(ri/si),u=Bl(l*9,h*9,i+5)-.48;let f=0,d=0;for(const v of a){const M=Math.exp(7*(1-Math.hypot(l-v.x,h-v.y)/v.r));f+=M,d+=M*(.6+(h-v.y)/v.r*.34-(l-v.x)/v.r*.14)}const g=Math.log(f)/7+u*1.5;d=gt(d/f+u*.6,0,1);const _=ot(h+u*.05,.12,.18)*ot(h,.55,.46),m=(o*si+c)*4,p=255*d*(.4+.6*ot(h+u*.12,.13,.33));n.data[m]=n.data[m+1]=n.data[m+2]=p,n.data[m+3]=255*ot(g,0,.45)*_}t.putImageData(n,e%2*si,Math.floor(e/2)*ri)}return r}class dd{constructor(t){I(this,"mesh");I(this,"at",new En(new Float32Array(Po*4),4));I(this,"kind",new En(new Float32Array(Po*2),2));I(this,"art");this.art=new Un(Xx());const e=new yl,n=new Tn(1,1);e.index=n.index,e.setAttribute("position",n.getAttribute("position")),e.setAttribute("uv",n.getAttribute("uv")),e.setAttribute("at",this.at),e.setAttribute("kind",this.kind),e.instanceCount=0;const i=new Xe({transparent:!0,depthWrite:!1,blending:oi,uniforms:{art:{value:this.art},haze:{value:bs},cloud:{value:ye.cloud},show:{value:1}},vertexShader:`attribute vec4 at;attribute vec2 kind;varying vec2 vUv;varying float far;
        void main(){vec3 to=normalize(cameraPosition-at.xyz);vec3 side=normalize(cross(vec3(0.,1.,0.),to)),up=cross(to,side);
          vUv=vec2((kind.y>.5?1.-uv.x:uv.x)*.5+mod(kind.x,2.)*.5,uv.y*.5+(kind.x<1.5?.5:0.));
          far=distance(cameraPosition.xz,at.xz);
          gl_Position=projectionMatrix*viewMatrix*vec4(at.xyz+side*position.x*at.w+up*position.y*at.w*${(ri/si).toFixed(4)},1.);}`,fragmentShader:`uniform sampler2D art;uniform vec3 haze,cloud;uniform float show;varying vec2 vUv;varying float far;
        void main(){vec4 p=texture2D(art,vUv);float a=p.a*show*.92*(1.-smoothstep(${(Hs*.62).toFixed(1)},${Hs.toFixed(1)},far));if(a<.01)discard;
          vec3 c=cloud*mix(.34,1.12,p.r);
          gl_FragColor=vec4(mix(c,haze,smoothstep(60.,${Hs.toFixed(1)},far)*.75),a);
          #include <colorspace_fragment>
        }`});this.mesh=new xe(e,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}static for(t,e){return ud(t)?new dd(e):null}frame(t,e,n){const{x:i,y:s,z:a}=e.position,{material:o,geometry:c}=this.mesh,l=1-ot(s-n,Co*.45,Co*.85);o.uniforms.show.value=l,this.mesh.visible=l>0;const h=Hs*yn,u=_=>Math.hypot(_.x-i,_.z-a),f=Rd(t,i*yn-h,a*yn-h,i*yn+h,a*yn+h).map(_=>({..._,x:et(_.x),z:et(_.y),size:et(_.size)})).sort((_,m)=>u(_)-u(m)),d=of(t).shadow*1.35;if(fd.value.forEach((_,m)=>{const p=f[m];p?_.set(p.x+wu.x,p.z+wu.z,2/p.size,d):_.set(0,0,1,0)}),!this.mesh.visible)return;const g=f.filter(_=>u(_)<Hs).slice(0,Po).reverse();g.forEach((_,m)=>{this.at.setXYZW(m,_.x,n+Co+_.size*.2+_.kind*5,_.z,_.size*1.5),this.kind.setXY(m,_.kind,_.flip?1:0)}),c.instanceCount=g.length,this.at.needsUpdate=this.kind.needsUpdate=!0}dispose(){this.art.dispose()}}const jr=1.15,qx=.13,os=1.55,Eu=.6,$x=.2,tl=2,[Yx,jx,el]=[.74,.43,.24],Do=.63,Kx=.19,Lo=3,Zx=9e3,Jx=40,Tu=[{off:.22,rows:2,gaps:0},{off:.63,rows:2,gaps:.04},{off:1.1,rows:1,gaps:.68}],Qx=1.45,tM=4,Au=6,Hn=22,gn=8,pd=4,Li={map:{value:null},size:{value:new Ct(1,1)},any:{value:0}},nl=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeAny;
  float trenchAt(vec2 p){if(holeAny<.5)return 9.;float d=texture2D(holeMap,p/holeSize).r;return d>.995?9.:(d*2.-1.)*${pd.toFixed(1)};}`,Ru="float dug=trenchAt(vAt.xz);if(dug<-.05)discard;",Cu="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(1.5,2.6+e1.g*1.6,dug))*.85);";function il(r){r.holeMap=Li.map,r.holeSize=Li.size,r.holeAny=Li.any}const as=r=>r.state>0;class eM{constructor(t,e,n){I(this,"line",new kl([],1));I(this,"dug",new Map);I(this,"level",!0);I(this,"ts");I(this,"wide");I(this,"picture");I(this,"walls");I(this,"floor");I(this,"bags");I(this,"key","");I(this,"shape","");I(this,"made",new Map);this.land=e;const{map:i}=n.state;this.ts=et(i.tileSize),this.wide=i.width;const[s,a]=[i.width*gn,i.height*gn];this.picture=new or(new Uint8Array(s*a).fill(255),s,a,Ms),this.picture.unpackAlignment=1,this.picture.magFilter=this.picture.minFilter=Ge,this.picture.needsUpdate=!0,Li.map.value=this.picture,Li.size.value.set(i.width*this.ts,i.height*this.ts),Li.any.value=0;const o=l=>{const h=new Un(Ld(l));return h.colorSpace=Ee,h.wrapS=h.wrapT=Ii,h.anisotropy=4,new xe(new oe,wa(new Te({map:h,vertexColors:!0})))};this.walls=o(!1),this.floor=o(!0);const c=wa(new Te({map:rM()}));this.bags=Array.from({length:Lo},(l,h)=>new fn(sM(h),c,Math.ceil(Zx/Lo)));for(const l of this.bags)l.count=0;for(const l of[this.walls,this.floor,...this.bags])l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.visible=!1,t.add(l)}update(t){const{state:e}=t,n=t.getVisionTeam(),i=e.trenches.filter(c=>t.isFullVisionActive()||t.canShareVision(n,c.team)||c.known>>n&1),s=c=>c.progress>=1?1:Math.ceil(c.progress*Au)/(Au+1),a=i.map(c=>`${c.id}:${s(c)}`).join();if(a===this.key)return;this.key=a,this.line=new kl(i.map(c=>({tx:c.tx,ty:c.ty,state:c.progress>0?2:0})),this.wide),this.dug.clear(),i.forEach((c,l)=>this.dug.set(this.line.nodes[l],s(c))),this.level=i.every(c=>c.progress>=1||c.progress===0);const o=i.map(c=>`${c.id}:${c.progress>0}`).join();o!==this.shape&&this.cutOut(),this.shape=o,this.build()}edge(t,e,n){return t*this.ts-jr-qx*Jo(e,n)}cutOut(){const t=this.picture.image.data;t.fill(255);const e=this.wide*gn,n=new Set;for(const i of this.line.nodes){if(!as(i))continue;const s=this.line.around(i,as);for(let a=Math.max(0,i.ty-1);a<=i.ty+1;a++)for(let o=Math.max(0,i.tx-1);o<=Math.min(this.wide-1,i.tx+1);o++){const c=a*this.wide+o;if(!n.has(c)){n.add(c);for(let l=0;l<gn*gn;l++){const[h,u]=[o*gn+l%gn,a*gn+Math.floor(l/gn)],f=u*e+h;if(f>=t.length)continue;const[d,g]=[(h+.5)/gn,(u+.5)/gn];t[f]=gt(Math.round((this.edge(this.line.near(d,g,s).far,d,g)/pd+1)*127.5),0,255)}}}}this.picture.needsUpdate=!0,Li.any.value=n.size?1:0}share(t,e){if(this.level)return 1;let[n,i]=[0,0];for(let s=-1;s<=1;s++)for(let a=-1;a<=1;a++){const o=this.line.node(Math.floor(t)+a,Math.floor(e)+s);if(!o||!as(o))continue;const c=1/(.02+(t-o.x)**2+(e-o.y)**2)**3;n+=c*(this.dug.get(o)??1),i+=c}return i?n/i:1}build(){const t=new Kr,e=new Kr,n=this.line.nodes.filter(as),i=n.length<=Jx,s=new Map,a=this.bags.map(()=>0);for(const o of n){let c=`${i}${this.line.keyOf(o)}`;for(let f=0;f<25;f++){const d=this.line.node(o.tx-2+f%5,o.ty-2+Math.floor(f/5));c+=d?`,${this.dug.get(d)}`:","}const l=o.ty*this.wide+o.tx,h=this.made.get(l),u=(h==null?void 0:h.key)===c?h:this.make(o,c,i);s.set(l,u),t.add(u.walls),e.add(u.floor);for(const f of u.bags){const d=this.bags[f.shape];a[f.shape]>=d.instanceMatrix.count||(d.setMatrixAt(a[f.shape],f.at),d.setColorAt(a[f.shape]++,nM.setHSL(f.hue,f.full,f.light)))}}this.made=s;for(const[o,c]of[[this.walls,t],[this.floor,e]])o.geometry.dispose(),o.geometry=c.make(),o.visible=n.length>0;this.bags.forEach((o,c)=>{o.count=a[c],o.visible=a[c]>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)})}make(t,e,n){const{ts:i,line:s}=this,[a,o,c]=[new Kr,new Kr,new Se],l=[],h=(w,R)=>this.land.height(w*i,R*i),u=s.around(t,as),f=(w,R=0)=>s.edges(t,u,(A,y,S)=>this.edge(A,y,S)-w,.02,R),d=this.dug.get(t)===1;for(const w of f(0,4)){const A=w.filter((S,C)=>C%3===0||C===w.length-1),y=6;a.grid(A.length,y+1,(S,C)=>{const U=A[S],F=-.06+(os*this.share(U.x,U.y)+.16)*C/y;return{at:[U.x*i,h(U.x,U.y)-F,U.y*i],down:F,uv:null}})}const g=(w,R)=>this.edge(s.near(w,R,u).far,w,R),_=[0,.02,.25,.6,1.1,1.5,tl];for(const w of f(0,4)){const R=w.filter((A,y)=>y%4===0||y===w.length-1).map(A=>{const y=1+.14*Jo(A.x*.7,A.y*.7);let S={x:A.x-A.nx*.04/i,y:A.y-A.ny*.04/i,q:0};return _.map(C=>{if(C===0)return S;const U=C*y,[F,k]=[A.x+A.nx*U/i,A.y+A.ny*U/i],W=g(F,k);return W>S.q&&(S={x:F,y:k,q:W}),S}).reverse()});a.grid(R.length,_.length,(A,y)=>{const{x:S,y:C,q:U}=R[A][y],F=y===_.length-1?-.12:Pu(U,S,C)*(.3+.7*this.share(S,C));return{at:[S*i,h(S,C)+F,C*i],down:0,uv:[S*i/2,C*i/2]}})}const[m,p]=[Math.floor((t.x-.95)*Hn),Math.floor((t.y-.95)*Hn)],v=Math.ceil(1.9*Hn)+1,M=new Map,x=(w,R)=>{const A=R*1e3+w;let y=M.get(A);if(y===void 0){const[S,C]=[(m+w)/Hn,(p+R)/Hn];M.set(A,y=this.edge(s.near(S,C,u).far,S,C))}return y};o.cells(v,(w,R)=>Math.min(x(w,R),x(w+1,R),x(w,R+1),x(w+1,R+1))>.12?!1:s.near((m+w+.5)/Hn,(p+R+.5)/Hn,u).node===t,(w,R)=>{const[A,y]=[(m+w)/Hn,(p+R)/Hn],S=this.share(A,y),C=Eu*ot(x(w,R),-.55-.1,-.55+.1)*ot(S,.8,1),U=os*S-C;return{at:[A*i,h(A,y)-U,y*i],down:U,uv:[A*i/2,y*i/2]}});const E=d?n?Tu:Tu.slice(0,1):[{off:.2,rows:1,gaps:.35}];for(const[w,{off:R,rows:A,gaps:y}]of E.entries())for(const S of f(R)){if(S.length<8)continue;const C=(Math.hypot(S[1].x-S[0].x,S[1].y-S[0].y)||.02)*(S.length-1)*i;for(let U=0;U<(A>1&&n?tM-w:A);U++)for(const F of Dd(S,Do/i,U)){const k=dr(F.x*4,F.y*4,U*3+w*17),W=dr(F.y*4,F.x*4,U+5);if(k<y)continue;const X=Math.sqrt(Math.max(0,((F.x-t.x)**2+(F.y-t.y)**2)*i*i-(jr+R)**2));if(U>=A&&X<Qx+(U-A)*.3)continue;const J=W*.07+U*.04,[V,st]=[F.x*i+F.nx*J,F.y*i+F.ny*J];c.position.set(V,this.land.height(V,st)+Pu(R,V/i,st/i)*(d?1:.5)+el/2-.05-w*.03+U*Kx+(k-.5)*.03,st);const lt=dr(F.x*4,F.y*4,U+31)<(y>.3?.4:.07),pt=(W-.5)*(y>.3?.9:.34)+(lt?Math.PI/2:0)+Math.floor(k*331)%2*Math.PI;c.rotation.set((k-.5)*.22,Math.atan2(F.nx,F.ny)+pt,(W-.5)*.16);const Gt=C/Math.max(1,Math.round(C/Do))/Do*(.97+W*.08);c.scale.set(Math.min(1.25,Gt)*(lt?.85:1),.9+k*.2,.94+W*.18),c.updateMatrix(),l.push({at:c.matrix.clone(),shape:Math.floor(W*997)%Lo,hue:.082+k*.018,full:.3+k*.12,light:.26+dr(F.y,F.x,U+w*7)*.18})}}return{key:e,walls:a,floor:o,bags:l}}depth(t,e){if(this.dug.size===0)return 0;const[n,i]=[t/this.ts,e/this.ts];return this.edge(this.line.near(n,i,as).far,n,i)<0?os*this.share(n,i):0}place(t,e,n,i,s,a){if(this.dug.size===0)return null;const o=this.line.spot(t/this.ts,e/this.ts);if(!o||(this.dug.get(o.node)??0)<1||o.off*this.ts>jr)return null;const[c,l]=[o.x*this.ts,o.y*this.ts],[h,u]=[Math.cos(n),-Math.sin(n)];if(i)return a.set(c+o.ax*s*.45,l+o.ay*s*.45,os,0);const f=h*-o.ay+u*o.ax,d=(Math.abs(f)<.12?1:Math.sign(f))*(jr-.42);return a.set(c+o.ax*s*.72-o.ay*d,l+o.ay*s*.72+o.ax*d,os-Eu,1)}}const nM=new Ft;function iM(r,t,e,n){const i=gt(n/.4,0,1)*.075,s=(a,o,c,l)=>Math.sin(r*a+t*o+e*c+l)+.7*Math.sin(r*c*1.9-t*a*1.3+e*o*2.1+l*3);return[s(2.3,3.1,1.7,.4)*i,s(3.7,1.3,2.9,2.1)*i*.5,s(1.9,2.7,3.3,4.2)*i]}class Kr{constructor(){I(this,"places",[]);I(this,"uvs",[]);I(this,"colours",[]);I(this,"index",[])}corner({at:[t,e,n],down:i,uv:s},a=0){const o=iM(t,e,n,i);this.places.push(t+o[0],e+o[1],n+o[2]),this.uvs.push(...s??[a/2,e/2]);const c=1.05-.45*gt(i/os,0,1);return this.colours.push(c*(i>0?1:.84),c*(i>0?1:.95),c),this.places.length/3-1}grid(t,e,n){const i=this.places.length/3,s=n(0,0).at;let a=s[0]+s[2],o=s;for(let c=0;c<t;c++){const l=n(c,0).at;a+=Math.hypot(l[0]-o[0],l[2]-o[2]),o=l;for(let h=0;h<e;h++)this.corner(n(c,h),a)}for(let c=0;c<t-1;c++)for(let l=0;l<e-1;l++){const h=i+c*e+l;this.index.push(h,h+1,h+e,h+1,h+e+1,h+e)}}cells(t,e,n){const i=new Map,s=(a,o)=>{const c=o*1e3+a;return i.has(c)||i.set(c,this.corner(n(a,o))),i.get(c)};for(let a=0;a<t;a++)for(let o=0;o<t;o++){if(!e(o,a))continue;const[c,l,h,u]=[s(o,a),s(o,a+1),s(o+1,a+1),s(o+1,a)];this.index.push(c,l,h,c,h,u)}}add(t){const e=this.places.length/3;for(const n of t.places)this.places.push(n);for(const n of t.uvs)this.uvs.push(n);for(const n of t.colours)this.colours.push(n);for(const n of t.index)this.index.push(e+n)}make(){const t=new oe;return t.setAttribute("position",new qt(this.places,3)),t.setAttribute("uv",new qt(this.uvs,2)),t.setAttribute("color",new qt(this.colours,3)),t.setIndex(this.index),t.computeVertexNormals(),t}}function Pu(r,t,e){return $x*(.35+.65*ot(r,0,.35))*(1-ot(r,1,tl))+.05*Jo(t*2.3+5,e*2.3)*ot(r,.9,1.3)-.12*ot(r,1.5,tl)}function sM(r){const[t,e]=[9,7],[n,i,s]=[[],[],[]],a=c=>cf(r*53+c)-.5;for(let c=0;c<=t;c++){const l=c/t*2-1,h=Math.abs(l),u=Math.sqrt(Math.max(0,1-Math.min(1,h/.93)**3.2)),f=gt((h-.8)/.2,0,1),d=jx/2*(.5*f+(1-f)*(.45+.55*u))*(1+.14*a(1)*Math.sin(l*5+r)),g=el*(.16*f+(1-f)*(.12+.88*u))*(1+.3*a(2)*l)*(1+.1*Math.sin(l*6+r*2.1));for(let _=0;_<=e;_++){const m=_/e*2*Math.PI,[p,v]=[Math.cos(m),Math.sin(m)],M=d*Math.sign(p)*Math.abs(p)**.72+.1*a(3)*(1-l*l),x=g*(.5+.5*Math.sign(v)*Math.abs(v)**(v>0?.8:.5))+.04*f-.05*l*l-el/2;if(n.push(l*Yx/2,x,M),i.push(c/t,_/e*2),c===t||_===e)continue;const E=c*(e+1)+_;s.push(E,E+e+1,E+1,E+1,E+e+1,E+e+2)}}const o=new oe;return o.setAttribute("position",new qt(n,3)),o.setAttribute("uv",new qt(i,2)),o.setIndex(s),o.computeVertexNormals(),o}function rM(){const r=document.createElement("canvas");r.width=r.height=64;const t=r.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,64,64);for(let n=0;n<64;n+=2)for(let i=0;i<64;i+=2)t.fillStyle=`rgba(60,44,20,${.05+.22*cf(n*7+i*131)})`,t.fillRect(n,i,(n+i)%4?2:1,2);t.fillStyle="rgba(50,36,18,0.45)",t.fillRect(4,0,2,64),t.fillRect(58,0,2,64);const e=new Un(r);return e.colorSpace=Ee,e.wrapT=Ii,e}const cn=.25,Io=2.4,aM=1.7,Du=9;class oM{constructor(t,e,n){I(this,"shore");I(this,"any");I(this,"bridges",[]);this.map=t,this.ts=e,this.bed=n;const{width:i,height:s,tiles:a}=t,o=a.map(u=>u==="water"||u==="bridge");if(this.any=o.includes(!0),this.shore=new Float32Array(i*s),!this.any)return;const c=ba(i,s,u=>o[u]),l=ba(i,s,u=>!o[u]);for(let u=0;u<o.length;u++)this.shore[u]=o[u]?.5-l[u]:c[u]-.5;const h=new Set;for(let u=0;u<a.length;u++){if(a[u]!=="bridge"||h.has(u))continue;const f=[u];h.add(u);let[d,g,_,m]=[i,0,s,0];for(;f.length;){const p=f.pop(),[v,M]=[p%i,Math.floor(p/i)];[d,g,_,m]=[Math.min(d,v),Math.max(g,v),Math.min(_,M),Math.max(m,M)];for(const x of[v>0?p-1:-1,v<i-1?p+1:-1,p-i,p+i])x<0||x>=a.length||a[x]!=="bridge"||h.has(x)||(h.add(x),f.push(x))}this.bridges.push({x0:(d-1)*e,x1:(g+2)*e,z0:_*e,z1:(m+1)*e})}}shoreAt(t,e){if(!this.any)return 99;const{width:n,height:i}=this.map,s=gt(t/this.ts-.5,0,n-1.001),a=gt(e/this.ts-.5,0,i-1.001),[o,c]=[Math.floor(s),Math.floor(a)],l=(h,u)=>this.shore[u*n+h];return Nt(Nt(l(o,c),l(o+1,c),s-o),Nt(l(o,c+1),l(o+1,c+1),s-o),a-c)}carve(t,e){return e>5?t:Nt(cn+.5,t,ot(e,.2,5))-ot(-e,-.35,1.3)*Io}deck(t,e){for(const n of this.bridges){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)continue;const i=(n.z0+n.z1)/2,s=(t-n.x0)/(n.x1-n.x0),a=Math.min(ot(t-n.x0,0,Du),ot(n.x1-t,0,Du));return Nt(Nt(this.bed(n.x0,i),this.bed(n.x1,i),s),cn+aM,a)+.04}return null}sheet(t){if(!this.any)return null;const{ts:e}=this,{width:n,height:i}=this.map,s=Math.ceil(t/e),a=[],o=[],c=[],l=new Map,h=n+s*2+1,u=(g,_)=>{const m=(_+s)*h+g+s;let p=l.get(m);return p===void 0&&(l.set(m,p=o.length),a.push(g*e,cn,_*e),o.push(cn-this.bed(g*e,_*e))),p};for(let g=-s;g<i+s;g++)for(let _=-s;_<n+s;_++){if(this.shoreAt((_+.5)*e,(g+.5)*e)>.95)continue;const[m,p,v,M]=[u(_,g),u(_+1,g),u(_,g+1),u(_+1,g+1)];c.push(m,v,p,p,v,M)}const f=new oe;f.setAttribute("position",new qt(a,3)),f.setAttribute("deep",new qt(o,1)),f.setIndex(c);const d=new xe(f,lM());return d.frustumCulled=!1,d.renderOrder=1,d}build(){const t=new Pi;if(!this.bridges.length)return t;const e=new Se,n=new je(1,1,1),i=[],s=[],a=[];for(const o of this.bridges){const[c,l]=[o.z1-o.z0,(o.z0+o.z1)/2],h=Math.round((o.x1-o.x0)/1.33),u=(o.x1-o.x0)/h,f=d=>this.deck(gt(d,o.x0,o.x1),l);for(let d=0;d<h;d++){const g=o.x0+(d+.5)*u,_=Math.atan2(f(g+u/2)-f(g-u/2),u),m=f(g);for(let p=0;p<4;p++)i.push([g+(p-1.5)*u/4,m-.12+(p-1.5)*u/4*Math.tan(_),l,u/4-.035,.2,c,_]);for(const p of[-1,1]){const v=l+p*(c/2+.02);s.push([g,m-.35,v,u+.04,.5,.16,_]),s.push([g,m+1,v,u+.04,.09,.09,_],[g,m+.55,v,u+.04,.06,.06,_]),d%2===0&&s.push([g,m+.45,v,.1,1.15,.1,0])}if(d%6===3&&m>cn+1)for(const p of[-.36,0,.36])a.push([g,(m+cn-Io-.6)/2,l+p*c,1,m-cn+Io+.6-.4,1.3,0])}}for(const[o,c]of[[i,"#6d5a43"],[s,"#575c54"],[a,"#8b8474"]]){const l=new fn(n,wa(new Te({color:c})),o.length);o.forEach(([h,u,f,d,g,_,m],p)=>{e.position.set(h,u,f),e.scale.set(d,g,_),e.rotation.set(0,0,m),e.updateMatrix(),l.setMatrixAt(p,e.matrix)}),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,t.add(l)}return t}}function ba(r,t,e){const n=new Float32Array(r*t).fill(1e6);for(let s=0;s<n.length;s++)e(s)&&(n[s]=0);const i=(s,a,o)=>{const c=a*r+s;for(const[l,h,u]of o){const[f,d]=[s+l,a+h];f>=0&&d>=0&&f<r&&d<t&&(n[c]=Math.min(n[c],n[d*r+f]+u))}};for(let s=0;s<t;s++)for(let a=0;a<r;a++)i(a,s,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);for(let s=t-1;s>=0;s--)for(let a=r-1;a>=0;a--)i(a,s,[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);return n}function cM(){const t=new Float32Array(16384),e=Array.from({length:26},(o,c)=>{const l=c*2.399,h=2+c*7%11;return[Math.round(Math.cos(l)*h),Math.round(Math.sin(l)*h),c*1.7,1/(h+2)]});for(let o=0;o<128;o++)for(let c=0;c<128;c++)for(const[l,h,u,f]of e)t[o*128+c]+=f*Math.sin((c*l+o*h)/128*Math.PI*2+u);const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let c=0;c<128;c++){const l=(h,u)=>t[(u+128)%128*128+(h+128)%128];s.data.set([128+(l(c+1,o)-l(c-1,o))*150,128+(l(c,o+1)-l(c,o-1))*150,128+l(c,o)*60,255],(o*128+c)*4)}i.putImageData(s,0,0);const a=new Un(n);return a.wrapS=a.wrapT=Ii,a}const sl={value:0};function lM(){const r=new Xe({transparent:!0,depthWrite:!1,uniforms:{waves:{value:cM()},t:sl,haze:{value:bs},middle:{value:ye.middle},sun:{value:lr},day:{value:ye.pictures},clouds:ye.clouds,den:{value:.002},fine:rr},vertexShader:`attribute float deep;varying float d,f;varying vec3 p;
      void main(){p=position;d=deep;vec4 m=viewMatrix*vec4(position,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform sampler2D waves;uniform vec3 haze,middle,sun,day;uniform float t,den,clouds,fine;varying float d,f;varying vec3 p;${vs}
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
      }`});return Ua(r.uniforms),r}const hM=.3,uM=.5,fM=new jt(1,1,1,0),Lu=r=>`if(fine>.5){vec2 q=vAt.xz;float e=.02,k=exp(-vFogDepth*.045);
  #define HIGH(v) (texture2D(earthMap,(v)/5.).g*1.6+texture2D(earthMap,(v)/1.3).g*.45+texture2D(${r},(v)/6.).g*.5)
  float h0=HIGH(q);vec3 up=normalize(vUp+vec3(h0-HIGH(q+vec2(e,0.)),0.,h0-HIGH(q+vec2(0.,e)))*2.2*k);
  normal=normalize((viewMatrix*vec4(up,0.)).xyz);}`,Uo=7.4/yn,Zr=420,ii=32,Iu=[[0,0],[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]];class Dy{constructor(t,e,n,i){I(this,"width");I(this,"depth");I(this,"inRock");I(this,"scenery");I(this,"group",new Pi);I(this,"homes",[]);I(this,"flora");I(this,"biome");I(this,"waters");I(this,"wood",null);I(this,"shade",null);I(this,"mines");I(this,"seen");I(this,"planted","");I(this,"water",null);I(this,"sky");I(this,"groundOf");I(this,"ts");I(this,"clearable");I(this,"roads");I(this,"step",1);I(this,"ways",new Float32Array(0));this.scene=t,this.store=e,this.state=n,this.whole=i;const{map:s}=n;if(this.ts=et(s.tileSize),this.width=s.width*this.ts,this.depth=s.height*this.ts,this.biome=sf[s.theme],this.flora=new Lx(t,e),this.inRock=Id(s),this.waters=new oM(s,this.ts,(c,l)=>this.bed(c,l)),this.mines=new kx(s,this.ts,(c,l)=>(1-ot(this.rockAt(c,l),0,.7))*ot(this.waters.shoreAt(c,l),1.3,2.6),c=>i()||nf(this.state.map,c)>0),this.seen=new ex(s,this.ts),s.tiles.includes("forest")){const c=ba(s.width,s.height,h=>s.tiles[h]==="forest"),l=ba(s.width,s.height,h=>s.tiles[h]!=="forest");this.wood=c.map((h,u)=>h>0?h-.5:.5-l[u])}const a={...s,tiles:s.tiles.map((c,l)=>this.mines.had(l)?"ore":c)},o=Ud(a);this.scenery=new Nd(Fd(a,o,n.oilDerricks)),this.sky=mM(this.scene,this.biome.peaks),t.add(this.group),this.clearable=[...this.scenery.props.filter(c=>c.stands),...this.scenery.fields],this.roads=o.map(c=>c.map(l=>({x:et(l.x),z:et(l.y)})))}moveTo(t){this.state=t,this.mines.moveTo(t.map),this.seen.moveTo(t.map)}rockAt(t,e){const{width:n,height:i}=this.state.map,s=gt(t/this.ts-.5,0,n-1.001),a=gt(e/this.ts-.5,0,i-1.001),o=Math.floor(s),c=Math.floor(a),l=(h,u)=>this.inRock[u*n+h];return Nt(Nt(l(o,c),l(o+1,c),s-o),Nt(l(o,c+1),l(o+1,c+1),s-o),a-c)}plantsNear(t,e,n){return this.flora.near(t,e,n,this.scenery)}get props(){return this.scenery.props}height(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95?this.bed(t,e):this.waters.deck(t,e)??Math.max(this.bed(t,e),cn-.45)}surface(t,e){return this.wet(t,e)>0?cn:this.height(t,e)}bed(t,e){var c,l;const{biome:n}=this;let i=n.hills*Yr(t/61+20,e/61+20,3)+.16*wn(t/6,e/6,7);const s=this.rockAt(t,e);if(s>.02){const h=s<1?s*(1.6-.6*s):1+(s-1)*.62,u=Math.abs(Yr(t/13+3,e/13+9,3)-.44)*2.6;i+=n.rock*h*(.52+.95*gt(u,0,1))}const a=((c=this.waters)==null?void 0:c.shoreAt(t,e))??99,o=Math.max(-t,t-this.width,-e,e-this.depth,0);if(o>0){const h=1-Math.abs(Yr(t/95+31,e/95+7)-.47)*3.4,[u,f]=n.around;i+=ot(o,8,130)*(u+f*Math.max(0,h))*(.5+.9*ot(o,60,380))*ot(a,1,12)}return this.mines&&(i-=this.mines.lower(t,e)),(l=this.waters)!=null&&l.any?this.waters.carve(i,a):i}under(t,e){if(!this.mines.at(t,e))return this.height(t,e);let n=0;for(const[i,s]of Iu)n+=this.height(t+i,e+s);return n/Iu.length}wet(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95||this.waters.deck(t,e)!==null?0:Math.max(0,cn-this.bed(t,e))}shallow(t,e){return this.waters.any&&this.waters.shoreAt(t,e)>-1.2}isWater(t,e){if(!this.waters.any||this.waters.deck(t,e)!==null)return!1;const{map:n}=this.state;return n.tiles[Math.floor(e/this.ts)*n.width+Math.floor(t/this.ts)]==="water"}shore(t,e){return this.waters.shoreAt(t,e)}press(t,e){this.mines.press(t,e)}level(t,e,n,i){this.mines.fill(t,e,n,i)}slope(t,e,n,i=1.6){return this.waters.any&&this.waters.deck(t,e)!==null?n.set(this.height(t-i,e)-this.height(t+i,e),2*i,0).normalize():n.set(this.height(t-i,e)-this.height(t+i,e),2*i,this.height(t,e-i)-this.height(t,e+i)).normalize()}closed(t,e){const{map:n}=this.state,i=Math.floor(t/this.ts),s=Math.floor(e/this.ts);if(i<1||s<1||i>=n.width-1||s>=n.height-1)return!0;const a=n.tiles[s*n.width+i];return a==="rock"||a==="water"||a==="forest"}async build(){const t=this.biome.main==="snow",[e,n,i]=await Promise.all(["earth","grass",...t?["snow"]:[]].map(l=>this.store.texture(`tex/${l}.webp`)));for(const l of t?[e,n,i]:[e,n])l.wrapS=l.wrapT=Ii,l.anisotropy=8;const s=this.state.map.theme==="mountains";this.groundOf=l=>s?this.groundMaterial(e,n,l):this.landMaterial(e,n,i??null,l);const a=this.groundOf(!1);this.sow(),this.layGround(a),this.layCountry(a);const o=this.waters.sheet(Zr);o&&(this.water=o,this.group.add(o,this.waters.build()));const c={tuft0:s?[1.05,.9,.62]:t?[.95,.92,.8]:[.72,.86,.48]};for(const[l,{kind:h,tone:u}]of Object.entries(Hl))c[`${pr[h][0][0]}:${l}`]=u;await Promise.all([this.flora.build(c),this.layFields(),...this.build3D()])}soil(t,e,n,i,s){const{map:a}=this.state;gt(Math.floor(t/this.ts),0,a.width-1),gt(Math.floor(e/this.ts),0,a.height-1);const o=Od(a),c=t>=0&&e>=0&&t<=this.width&&e<=this.depth,l=u=>{let f=0;const d=t/this.ts-.5,g=e/this.ts-.5,_=Math.floor(d),m=Math.floor(g);for(const[p,v,M]of[[_,m,(1-d+_)*(1-g+m)],[_+1,m,(d-_)*(1-g+m)],[_,m+1,(1-d+_)*(g-m)],[_+1,m+1,(d-_)*(g-m)]]){const x=gt(v,0,a.height-1)*a.width+gt(p,0,a.width-1);(u==="ore"?this.mines.tells(x):(this.mines.had(x)&&!this.mines.tells(x)?o:a.tiles)[x]===u)&&(f+=M)}return f};return[c?Su(n,t/s,e/s,i):0,c?l("ore"):0,c?l("grass"):0,Yr(t/24+50,e/24+50)]}lean(t,e,n,i){n.set(this.bed(t-i,e)-this.bed(t+i,e),2*i,this.bed(t,e-i)-this.bed(t,e+i)).normalize()}cover(t,e,n,i){const s=this.waters.shoreAt(t,e),a=this.shade&&n&&t>=0&&e>=0&&t<=this.width&&e<=this.depth?Su(this.shade,t/n,e/n,i):0;return[t<0||e<0||t>this.width||e>this.depth?0:ot(-this.woodAt(t,e),-.9,.6),1-ot(s,0,1.5),Math.min(1,a)]}woodAt(t,e){if(!this.wood)return 99;const{width:n,height:i}=this.state.map;return this.wood[gt(Math.floor(e/this.ts),0,i-1)*n+gt(Math.floor(t/this.ts),0,n-1)]}layGround(t){const e=this.step=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=this.ways=Wx(this.roads,n,i,e);for(let a=0;a<i-1;a+=ii)for(let o=0;o<n-1;o+=ii){const c=Math.min(ii,n-1-o),l=Math.min(ii,i-1-a);this.patch(o,a,c,l,e,t,(h,u)=>this.soil(h,u,s,n,e),0,(h,u)=>this.mines.covers(h>>1,u>>1),(h,u)=>this.cover(h,u,e,n))}this.mines.build(this.group,this.groundOf(!0),{height:(a,o)=>this.bed(a,o),lean:(a,o,c)=>this.lean(a,o,c,1.4),soil:(a,o)=>this.soil(a,o,s,n,e),cover:(a,o)=>this.cover(a,o,e,n)})}layCountry(t){const n=-Math.ceil(Zr/11),[i,s]=[Math.ceil((this.width+Zr)/11),Math.ceil((this.depth+Zr)/11)],a=(c,l)=>c*11>=0&&l*11>=0&&(c+1)*11<=this.width&&(l+1)*11<=this.depth,o=new Float32Array(1);for(let c=n;c<s;c+=ii)for(let l=n;l<i;l+=ii)this.patch(l,c,Math.min(ii,i-l),Math.min(ii,s-c),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,o,1,11),1,a,(h,u)=>this.cover(h,u,0,0))}patch(t,e,n,i,s,a,o,c,l,h){const u=[],f=[],d=[],g=[],_=[],m=new D;for(let M=0;M<=i;M++)for(let x=0;x<=n;x++){const E=(t+x)*s,w=(e+M)*s,R=E>.1&&w>.1&&E<this.width-.1&&w<this.depth-.1;u.push(E,this.bed(E,w)-(c?R?1.2:.05:0),w),this.lean(E,w,m,c?5:1.4),f.push(m.x,m.y,m.z),d.push(...o(E,w)),h&&g.push(...h(E,w))}for(let M=0;M<i;M++)for(let x=0;x<n;x++){if(l!=null&&l(t+x,e+M))continue;const E=M*(n+1)+x;_.push(E,E+n+1,E+1,E+1,E+n+1,E+n+2)}if(_.length===0)return;const p=new oe;p.setAttribute("position",new qt(u,3)),p.setAttribute("normal",new qt(f,3)),p.setAttribute("soil",new qt(d,4)),h&&p.setAttribute("cover",new qt(g,3)),p.setIndex(_);const v=new xe(p,a);v.receiveShadow=!0,v.renderOrder=hM,this.group.add(v)}groundMaterial(t,e,n){const i=bu(this.state),s=new Te;return s.onBeforeCompile=a=>{ar(a),il(a.uniforms),a.uniforms.fine=rr,a.uniforms.plain=Gc,a.uniforms.oneShade=Vc,i.use(a.uniforms),n&&this.mines.paint(a),a.uniforms.earthMap={value:t},a.uniforms.grassMap={value:e},a.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),a.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${nl}${i.head}
`+a.fragmentShader.replace("#include <color_fragment>",`${Ru}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 sand=mix(vec3(.47,.345,.177),vec3(.62,.47,.265),smoothstep(.36,.60,vSoil.w+(big-1.)*.12));
           vec3 c=sand*mix(vec3(1.),grain,.62);
           vec3 g=texture2D(grassMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(grassMap,r*p/21.).rgb,.4);g/=vec3(.056,.0646,.0153);
           c=mix(c,vec3(.17,.17,.062)*g,smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.75);
           ${yu}
           c=mix(c,vec3(.33,.225,.118)*mix(vec3(1.),grain,.5),way*.85);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(.93,.72,vUp.y+(e2.g-1.)*.05);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.);
           vec3 rock=mix(vec3(.20,.095,.045),vec3(.60,.385,.195),layers*.5+.25*e2.g)*mix(vec3(1.),grain,.75);
           c=mix(c,rock,steep);
           ${n?Mu:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Cu}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ye.ground.toArray().map(o=>o.toFixed(3)).join(",")});${i.body}`),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Lu("grassMap")}`)},s.customProgramCacheKey=()=>`ra-ground${n}${ye.ground.getHexString()}${i.key}`,s}landMaterial(t,e,n,i){const s=this.biome,a=n??e,o=n?"vec3(.690,.717,.730)":"vec3(.056,.0646,.0153)",c=bu(this.state),l=new Te;return l.onBeforeCompile=h=>{ar(h),il(h.uniforms),h.uniforms.fine=rr,h.uniforms.plain=Gc,h.uniforms.oneShade=Vc,i&&this.mines.paint(h),c.use(h.uniforms),h.uniforms.earthMap={value:t},h.uniforms.mainMap={value:a},h.vertexShader=`attribute vec4 soil;attribute vec3 cover;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vCover=cover;vAt=position;vUp=normal;`),h.fragmentShader=`uniform float plain,fine;uniform sampler2D earthMap,mainMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
${nl}${c.head}
`+h.fragmentShader.replace("#include <color_fragment>",`${Ru}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=plain>.5?e1:texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 g=texture2D(mainMap,p/6.).rgb;if(plain<.5)g=mix(g,texture2D(mainMap,r*p/21.).rgb,.4);g/=${o};g=mix(vec3(1.),g,${n?"1.":".85"});
           float dry=smoothstep(.34,.62,vSoil.w+(big-1.)*.12);
           vec3 c=mix(${jn(s.lush)},${jn(s.dry)},dry)*g;
           float bare=smoothstep(1.36-${s.wear.toFixed(2)},1.75-${s.wear.toFixed(2)},big*.55+e2.g*.45+vSoil.w*.35);c=mix(c,${jn(s.bare)}*${n?"g":"mix(vec3(1.),grain,.7)"},bare*.8);
           c=mix(c,${jn(s.patchColour)}*${s.patch==="grass"&&!n?"g":"mix(vec3(1.),grain,.7)"},smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.85);
           ${n?"":"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.82);"}
           c=mix(c,${jn(s.floor)}*mix(vec3(1.),grain,.8),smoothstep(.2,.8,vCover.x+(e1.g-1.)*.3)*.9);
           float mud=smoothstep(.25,.95,vCover.y+(e2.g-1.)*.3);c=mix(c,vec3(.152,.104,.056)*grain,mud*.85);
           ${yu}c=mix(c,${jn(s.road)}*mix(vec3(1.),grain,.6),way*.88);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(${s.steep[0]},${s.steep[1]},vUp.y+(e2.g-1.)*.09);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.)*exp(-vFogDepth*.012);
           c=mix(c,mix(${jn(s.rockDark)},${jn(s.rockLight)},layers*.4+.35*e2.g)*mix(vec3(1.),grain,.75),steep);
           c*=1.-.5*vCover.z*(1.-fine*(1.-smoothstep(75.,100.,vFogDepth)));
           ${i?Mu:""}
           if(fine>.5)c*=mix(1.,clamp(texture2D(earthMap,r*p/1.3).g/.24,.45,1.7),.55*exp(-vFogDepth*.05));
           ${Cu}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ye.ground.toArray().map(u=>u.toFixed(3)).join(",")});${c.body}`),h.fragmentShader=h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${Lu("mainMap")}`)},l.customProgramCacheKey=()=>`ra-land-${i}${this.state.map.theme}${ye.ground.getHexString()}${c.key}`,l}get meadow(){const{biome:t,step:e,state:n}=this,{map:i}=n,s=Math.round(this.width/e)+1,a=i.theme==="mountains",o=t.main==="snow",c=new D,l=new Set([...this.scenery.fields,...this.scenery.props.filter(d=>d.covers.length>1)].flatMap(d=>d.covers)),h=(d,g)=>{const[_,m]=[Math.floor(d/this.ts),Math.floor(g/this.ts)];if(this.mines.covers(_,m))return!0;const p=m*i.width+_;return this.scenery.built.has(p)||l.has(p)},u=(d,g)=>{const[_,m]=[Math.min(this.width,d*e),Math.min(this.depth,g*e)],[p,v,M,x]=this.soil(_,m,this.ways,s,e),[E,w,R]=this.cover(_,m,e,s);this.lean(_,m,c,1.4);const A=(1-ot(p,.15,.55))*(1-ot(v,.1,.4)),y=ot(c.y,.86,.96),S=ot(wn(_/5.3,m/5.3,41),.25,.7),C=a?.05*S+.75*ot(M,.3,.8):o?.75*ot(M,.3,.8):(t.patch==="earth"?1-.93*ot(M,.2,.6):1)*(.35+.65*S);return{y:this.bed(_,m),grass:C*A*y*(1-.75*E)*(1-ot(w,.55,.9))*(1-.35*Math.min(1,R)),stones:(a?.3+.7*S:.12+.3*ot(p,.2,.6))*(1-.5*v)*(1-ot(w,.8,1))+.6*(1-y),dry:a?.9:ot(x,.34,.62)}},f=(d,g)=>kd(d).map(_=>_*g);return{step:e,width:this.width,depth:this.depth,corner:u,taken:h,version:()=>this.scenery.built.size,green:f(o?t.patchColour:a?[120,116,66]:t.lush,1.1),straw:f(a?[186,158,98]:o?[150,142,98]:t.dry,1.05),stone:f(t.rockLight,.75),tufts:a||o?10:30,stonesEach:a?1.1:.4,high:a?.24:i.theme==="forest"?.3:.22}}sow(){const{map:t}=this.state,e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=t.theme!=="mountains",a=new D,o=s?this.shade=new Float32Array(n*i):null,c=(h,u,f)=>{if(o){[h,u]=[h+f*.55,u+f*.45];for(let d=Math.max(0,Math.ceil((u-f)/e));d<=Math.min(i-1,(u+f)/e);d++)for(let g=Math.max(0,Math.ceil((h-f)/e));g<=Math.min(n-1,(h+f)/e);g++)o[d*n+g]+=1-ot(Math.hypot(g*e-h,d*e-u),f*.35,f)}},l=(h,u,f,d,g,_,m,p,v="")=>{const M=pr[h],[x,E]=M[g%M.length];this.flora.add({picture:x+v,x:u,y:this.bed(u,f)-.08,z:f,size:E*d*Uo,tone:.84+_*.3,turn:_>.5?1:-1,far:m,prop:p})};for(const h of this.scenery.props){const u=h.stands;if(!u||!pr[u.kind])continue;const[f,d]=[et(u.x),et(u.y)],g=on(u.x|0,u.y|0,77)/4294967296;s&&h.small&&(this.lean(f,d,a,1.4),a.y<.9)||(l(u.kind,f,d,u.size,u.variant,g,s?h.small?130:420:1e4,h),h.small||c(f,d,3.6))}this.sowWoods(l,c),this.sowFields(l)}species(t,e){let n=e*t.reduce((i,[,s])=>i+s,0);return(t.find(([,i])=>(n-=i)<0)??t[0])[0]}sowWoods(t,e){const{map:n,theme:i}={map:this.state.map,theme:this.state.map.theme},{woods:s,beyond:a,beyondDensity:o}=this.biome,c=(u,f,d)=>on(u,f,d)/4294967296;for(let u=0;u<n.height;u++)for(let f=0;f<n.width;f++){if(n.tiles[u*n.width+f]!=="forest")continue;const d=-this.wood[u*n.width+f],g=d<1?2:1;for(let _=0;_<g;_++){const[m,p]=[(f+(_+c(f,u,80+_))/g)*this.ts,(u+.1+c(f,u,84+_)*.8)*this.ts],v=this.species(s,c(f,u,88+_));t(v,m,p,(d>1.5?1.18:.94)+c(f,u,92+_)*.3,on(f,u,96+_),c(f,u,100+_)*.85,420,null),d<1&&e(m,p,4.4)}if(d<1&&i!=="himalaya"){const _=(i==="forest"||i==="delta")&&c(f,u,104)<.4?"banana":"bush";t(_,(f+c(f,u,105))*this.ts,(u+c(f,u,106))*this.ts,.8+c(f,u,107)*.35,on(f,u,108),c(f,u,109)*.7,150,null)}}if(!o)return;const[l,h]=[230,10];for(let u=Math.floor(-l/h);u<(this.depth+l)/h;u++)for(let f=Math.floor(-l/h);f<(this.width+l)/h;f++){const[d,g]=[(f+c(f,u,110))*h,(u+c(f,u,111))*h],_=Math.max(-d,d-this.width,-g,g-this.depth);if(_<3)continue;const m=i==="forest"?1:on(f>>2,u>>2,112)%100<45?1.6:.35;c(f,u,113)>o*m*(1.15-_/l)||this.waters.shoreAt(d,g)<.8||t(this.species(a,c(f,u,114)),d,g,.95+c(f,u,115)*.4,on(f,u,116),c(f,u,117)*.8,420,null)}}sowFields(t){if(this.state.map.theme==="mountains")return;const e=zd[this.state.map.theme],[n,i]=[Math.cos(e),Math.sin(e)],[s,a]=[et(Hd)*.93,et(Gd)*.88];for(const o of this.scenery.fields){const c=o.crop&&Hl[o.crop.name];if(!c)continue;const[l,h]=[et(o.crop.x),et(o.crop.y)],u=pr[c.kind][0][1]*Uo;let f=0;for(let d=-a/2;d<=a/2;d+=c.step)for(let g=-s/2;g<=s/2;g+=c.step){const _=on(f++,o.x+o.y|0,120)/4294967296,[m,p]=[g+(_-.5)*c.step*.7,d+(_*7%1-.5)*c.step*.35];t(c.kind,l+m*n-p*i,h+m*i+p*n,c.high/u*(.85+_*.3),0,_*3%1,c.high>4?130:75,o,`:${o.crop.name}`)}}}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,i=n&&Bd[n.kind];if(!n||!i)continue;const s=`p_${n.kind}${n.variant%i}`;t.add(s);const[a,o]=[et(n.x),et(n.y)],c=n.size*Uo;this.homes.push({prop:e,model:s,scale:c,at:new xt().makeScale(c,c,c).setPosition(a,this.height(a,o)+.02,o)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const i=wa(new Te({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));for(const s of this.scenery.fields){const[a,o]=[et(s.w),et(s.h)],c=new Tn(a,o,14,9);c.rotateX(-Math.PI/2),c.translate(et(s.x),0,et(s.y));const l=c.attributes.position,h=c.attributes.uv;for(let f=0;f<l.count;f++)l.setY(f,this.height(l.getX(f),l.getZ(f))+.1),h.setXY(f,(s.frame.x+h.getX(f)*s.frame.w)/e,1-(s.frame.y+(1-h.getY(f))*s.frame.h)/n);c.computeVertexNormals();const u=new xe(c,i);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=s,this.group.add(u)}}frame(t,e,n,i){Ma.value=(Ma.value+i)%3600,this.sky.uniforms.t.value+=2e-5,sl.value=(sl.value+i)%3600,this.water&&(this.water.material.uniforms.den.value=e),this.scenery.update(this.state,2,Wn.stations);let s=0;for(const o of this.clearable){const c=this.scenery.visibility(o);c<1&&(s+=1+Math.round(c*10))}const a=String(s);if(a!==this.planted){this.planted=a;for(const o of this.group.children){const c=o.userData.prop;c&&(o.visible=this.scenery.visibility(c)>.5)}}this.flora.frame(n,this.scenery,a,e,t.thrift);for(const o of this.homes){const c=this.scenery.visibility(o.prop)>.5&&this.store.get(o.model);c&&t.put(c,o.at,o.scale,{tint:fM},170,60)}this.seen.frame(this.whole(),i)&&this.mines.discover(),this.mines.frame(n,i,t.thrift)}}function dM(r,t=128){const e=document.createElement("canvas");return e.width=e.height=t,r(e.getContext("2d"),t),e}const pM=(r,t)=>new Ss({map:r,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8});function mM(r,t){const e=new Xe({side:Ve,depthWrite:!1,fog:!1,uniforms:{h:{value:bs},s:{value:lr},t:{value:0},middle:{value:ye.middle},top:{value:ye.top},cloud:{value:ye.cloud},clouds:ye.clouds,day:{value:ye.pictures},peaks:{value:t}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud,day;uniform float t,clouds,peaks;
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
      }`}),n=new xe(new Ca(1400,32,20),e);return n.renderOrder=uM,n.frustumCulled=!1,n.onBeforeRender=(i,s,a)=>{n.position.setFromMatrixPosition(a.matrixWorld),n.updateMatrixWorld()},r.add(n),e}const gM=new Ml(-1,1,1,-1,0,1);class _M extends oe{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}}const vM=new _M;class xM{constructor(t){this._mesh=new xe(vM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const MM=45e5,Jr=5,No=1.3,yM="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Gs=(r,t)=>new Xe({vertexShader:yM,fragmentShader:r,depthTest:!1,depthWrite:!1,blending:Xn,uniforms:Object.fromEntries(Object.entries(t).map(([e,n])=>[e,{value:n}]))}),SM=`varying vec2 u;uniform sampler2D depth;uniform mat4 back;uniform vec2 dot1;uniform float lens,wide;
  vec3 at(vec2 q){vec4 p=back*vec4(vec3(q,texture2D(depth,q).x)*2.-1.,1.);return p.xyz/p.w;}
  void main(){vec2 s=(floor(u/dot1)+.5)*dot1;vec3 p=at(s);float z=-p.z;if(z>120.){gl_FragColor=vec4(1.,z,0.,1.);return;}
    vec2 x=vec2(dot1.x,0.),y=vec2(0.,dot1.y);
    vec3 r=at(s+x)-p,l=p-at(s-x),t=at(s+y)-p,b=p-at(s-y);
    vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
    vec2 cell=floor(mod(gl_FragCoord.xy,4.));float turn=mod(cell.x*4.+cell.y*7.+cell.x*cell.y*2.,16.)/16.*6.2832;
    float r0=min(.09,lens*${No.toFixed(1)}/z),sum=0.;
    for(int i=0;i<TAPS;i++){float k=(float(i)+.5)/float(TAPS),a=float(i)*2.39996+turn;
      vec3 v=at(s+vec2(cos(a)/wide,sin(a))*r0*k)-p;float far=dot(v,v),near=max(0.,1.-far/${(No*No).toFixed(2)});
      sum+=near*near*max(0.,dot(v,n)-.012-z*.0012)/(far+.03);}
    float open=max(0.,1.-sum*${1.5.toFixed(2)}/float(TAPS));
    gl_FragColor=vec4(mix(open,1.,smoothstep(60.,120.,z)),z,0.,1.);}`,wM=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(vec2 o){vec3 c=min(texture2D(map,u+o*dot1).rgb,vec3(12.));return max(c-1.,0.);}
  void main(){gl_FragColor=vec4((g(vec2(-1.))+g(vec2(1.,-1.))+g(vec2(-1.,1.))+g(vec2(1.)))*.25,1.);}`,bM=`varying vec2 u;uniform sampler2D map;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){gl_FragColor=vec4(g(0.,0.)*.25+(g(-1.5,-1.5)+g(1.5,-1.5)+g(-1.5,1.5)+g(1.5,1.5))*.1875,1.);}`,EM=`varying vec2 u;uniform sampler2D map,own;uniform vec2 dot1;
  vec3 g(float x,float y){return texture2D(map,u+vec2(x,y)*dot1).rgb;}
  void main(){vec3 c=g(0.,0.)*4.+(g(-1.,0.)+g(1.,0.)+g(0.,-1.)+g(0.,1.))*2.+g(-1.,-1.)+g(1.,-1.)+g(-1.,1.)+g(1.,1.);
    gl_FragColor=vec4(texture2D(own,u).rgb+c/16.*.85,1.);}`,TM=`varying vec2 u;uniform sampler2D map,depth,corners,glow;uniform mat4 back,turned;uniform vec2 dot1;uniform vec3 sun,haze;uniform float clouds,dense;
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
    gl_FragColor=vec4(s+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.,1.);}`;class Ly{constructor(t,e,n){I(this,"picture");I(this,"corners");I(this,"glows");I(this,"quad",new xM);I(this,"paints",{corners:Gs(SM,{depth:null,back:new xt,dot1:new Ct,lens:1,wide:1}),bright:Gs(wM,{map:null,dot1:new Ct}),smaller:Gs(bM,{map:null,dot1:new Ct}),larger:Gs(EM,{map:null,own:null,dot1:new Ct}),together:Gs(TM,{map:null,depth:null,corners:null,glow:null,back:new xt,turned:new xt,dot1:new Ct,sun:new D,haze:bs,clouds:0,dense:.002})});I(this,"wideOnes",null);this.renderer=t;const i={type:xs,format:tn,minFilter:Ge,magFilter:Ge,depthBuffer:!1},s=new gl(e,n,fi);this.picture=new Ln(e,n,{...i,depthBuffer:!0,depthTexture:s,samples:e*n>MM?2:4});const a=(o,c)=>Math.max(1,Math.round(o/2**c));this.corners=new Ln(a(e,1),a(n,1),{...i,minFilter:We,magFilter:We}),this.glows=Array.from({length:Jr},(o,c)=>new Ln(a(e,c+1),a(n,c+1),i)),this.paints.corners.defines={TAPS:14}}static works(t){var n;if(t.capabilities.isWebGL2===!1||!t.extensions.get("EXT_color_buffer_float")&&!t.extensions.get("EXT_color_buffer_half_float"))return!1;const e=t.getContext();return((n=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA16F,e.SAMPLES))==null?void 0:n[0])>=2}fits(t,e){return this.picture.width===t&&this.picture.height===e}render(t,e,n){const{renderer:i,picture:s,corners:a,glows:o,paints:c}=this,{info:l}=i;l.autoReset=!1,l.reset(),i.setRenderTarget(s),i.render(t,e);const h=(d,g)=>g.uniforms.dot1.value.set(1/d.width,1/d.height),u=c.corners.uniforms;u.depth.value=s.depthTexture,u.back.value.copy(e.projectionMatrixInverse),u.lens.value=e.projectionMatrix.elements[5]/2,u.wide.value=s.width/s.height,h(s,c.corners),this.lay(c.corners,a),c.bright.uniforms.map.value=s.texture,h(s,c.bright),this.lay(c.bright,o[0]);for(let d=1;d<Jr;d++)c.smaller.uniforms.map.value=o[d-1].texture,h(o[d-1],c.smaller),this.lay(c.smaller,o[d]);const f=c.together.uniforms;f.glow.value=this.widen(),f.map.value=s.texture,f.depth.value=s.depthTexture,f.corners.value=a.texture,f.back.value.copy(e.projectionMatrixInverse),f.turned.value.copy(e.matrixWorld),f.sun.value.copy(lr),f.clouds.value=ye.clouds.value,f.dense.value=n,h(a,c.together),this.lay(c.together,null),l.autoReset=!0}widen(){const{glows:t,paints:e,wide:n}=this;let i=t[Jr-1];for(let s=Jr-2;s>=0;s--){const a=n[s];e.larger.uniforms.map.value=i.texture,e.larger.uniforms.own.value=t[s].texture,e.larger.uniforms.dot1.value.set(1/i.width,1/i.height),this.lay(e.larger,a),i=a}return i.texture}get wide(){return this.wideOnes??(this.wideOnes=this.glows.slice(0,-1).map(t=>t.clone()))}lay(t,e){this.renderer.setRenderTarget(e),this.quad.material=t,this.quad.render(this.renderer)}dispose(){var t;(t=this.picture.depthTexture)==null||t.dispose();for(const e of[this.picture,this.corners,...this.glows,...this.wideOnes??[]])e.dispose();for(const e of Object.values(this.paints))e.dispose();this.quad.dispose()}}const yi=4,AM=7;class Iy{constructor(t,e){I(this,"patches",new Map);I(this,"tuft",RM());I(this,"pebble",CM());I(this,"blades");I(this,"rocks");I(this,"fade",{value:40});I(this,"version",-1);this.scene=t,this.land=e,this.blades=this.grassPaint(),this.rocks=this.stonePaint()}frame(t,e,n=2){const{patches:i,land:s}=this;if(e===0){i.size&&this.clear();return}const a=s.version();a!==this.version&&(this.version=a,this.clear()),this.fade.value=e;const o=yi*s.step,{x:c,z:l}=t.position,h=[],u=Math.ceil(e/o),[f,d]=[Math.floor(c/o),Math.floor(l/o)],g=new Set;for(let _=d-u;_<=d+u;_++)for(let m=f-u;m<=f+u;m++){if(m<0||_<0||m*o>=s.width||_*o>=s.depth)continue;const p=Math.hypot(Math.max(m*o-c,0,c-(m+1)*o),Math.max(_*o-l,0,l-(_+1)*o));if(p>e)continue;const v=`${m},${_}`;g.add(v);const M=i.get(v);if(!M)h.push({key:v,i:m,j:_,far:p});else if(M.grass){const x=M.grass.userData.all;M.grass.geometry.instanceCount=Math.ceil(x*gt((16/Math.max(1,p))**1.4,.12,1))}}for(const[_,m]of i)g.has(_)||this.drop(_,m);h.sort((_,m)=>_.far-m.far);for(const{key:_,i:m,j:p}of h.slice(0,n))i.set(_,this.grow(m,p))}grow(t,e){const{land:n}=this,{step:i}=n,s=yi+1,a=Array.from({length:s*s},(m,p)=>n.corner(t*yi+p%s,e*yi+Math.floor(p/s))),o=yi*i,[c,l]=[t*o,e*o],h=[],u=[],f=(m,p)=>on(t*131+m,e*173+p,500+p)/4294967296,d=(m,p,v,M,x)=>{const[E,w]=[f(m,p)*yi,f(m,p+1)*yi],[R,A]=[Math.floor(E),Math.floor(w)],[y,S]=[E-R,w-A],C=(pt,Gt)=>a[(A+Gt)*s+R+pt],[U,F,k,W]=[C(0,0),C(1,0),C(0,1),C(1,1)],X=pt=>Nt(Nt(U[pt],F[pt],y),Nt(k[pt],W[pt],y),S),J=X(v);if(J<.04||f(m,p+2)>J)return;const[V,st]=[c+E*i,l+w*i];if(n.taken(V,st))return;const lt=y+S<1?U.y+(F.y-U.y)*y+(k.y-U.y)*S:W.y+(k.y-W.y)*(1-y)+(F.y-W.y)*(1-S);M.push(V,lt,st,x(f(m,p+3)),f(m,p+4)*6.283,gt(X("dry")+(f(m,p+5)-.5)*.5,0,1),.75+f(m,p+6)*.5,0)},g=o*o;for(let m=0;m<g*n.tufts;m++)d(m,0,"grass",h,p=>n.high*(.55+.75*p));for(let m=0;m<g*n.stonesEach;m++)d(m,10,"stones",u,p=>.03+.15*p**5);const _=new D(c+o/2,a[(s*s-1)/2].y,l+o/2);return{grass:this.mesh(this.tuft,this.blades,h,_,o),stones:this.mesh(this.pebble,this.rocks,u,_,o),middle:_}}mesh(t,e,n,i,s){if(n.length===0)return null;const a=n.length/8,o=new Float32Array(a*4),c=new Float32Array(a*4);for(let u=0;u<a;u++)o.set(n.slice(u*8,u*8+4),u*4),c.set(n.slice(u*8+4,u*8+8),u*4);const l=new yl;for(const[u,f]of Object.entries(t.attributes))l.setAttribute(u,f);l.setIndex(t.index),l.setAttribute("at",new En(o,4)),l.setAttribute("look",new En(c,4)),l.instanceCount=a,l.boundingSphere=new Yn(i,s*.72+4);const h=new xe(l,e);return h.receiveShadow=!0,h.userData.all=a,this.scene.add(h),h}place(t,e,n,i,s){return t.onBeforeCompile=a=>{ar(a),il(a.uniforms),a.uniforms.breeze=Ma,a.uniforms.fade=this.fade,a.vertexShader=`attribute vec4 at,look;uniform float breeze,fade;varying vec3 vTone;${nl}${e}
${a.vertexShader.replace("#include <beginnormal_vertex>",`float ca=cos(look.x),sa=sin(look.x);mat2 turned=mat2(ca,sa,-sa,ca);
          float far=distance(cameraPosition,at.xyz),big=at.w*(1.-smoothstep(.72,1.,far/fade));if(trenchAt(at.xz)<.25)big=0.;
          #include <beginnormal_vertex>`).replace("#include <begin_vertex>",`vec3 transformed=position;${n}`)}`,a.fragmentShader=`varying vec3 vTone;
${a.fragmentShader.replace("#include <color_fragment>",`diffuseColor.rgb=vTone;${i}`)}`},t.customProgramCacheKey=()=>`ra-${s}-${this.land.green}${this.land.stone}`,t}grassPaint(){const t=i=>`vec3(${i.map(s=>s.toFixed(4)).join(",")})`,e=new Te({side:Ye});this.place(e,"varying float vHigh;",`objectNormal=vec3(0.,1.,0.);transformedNormal=normalMatrix*objectNormal;
       #ifndef FLAT_SHADED
       vNormal=normalize(transformedNormal);
       #endif
       vHigh=position.y;transformed.xz=turned*transformed.xz*(1.+far*.045);transformed*=big;
       float gust=sin(breeze*1.7+at.x*.35+at.z*.22)+.5*sin(breeze*4.3+at.x*1.9);
       transformed.xz+=vec2(-.10,.04)*(gust+.8)*position.y*position.y*big;transformed+=at.xyz;
       vTone=mix(${t(this.land.green)},${t(this.land.straw)},look.y)*look.z;`,"diffuseColor.rgb*=mix(.6,1.3,vHigh);","grass");const n=e.onBeforeCompile;return e.onBeforeCompile=(i,s)=>{n.call(e,i,s),i.fragmentShader=`varying float vHigh;
${i.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)}`},e}stonePaint(){const t=`vec3(${this.land.stone.map(e=>e.toFixed(4)).join(",")})`;return this.place(new Te({flatShading:!0}),"",`transformed*=vec3(1.,.62+.3*look.y,.8+.35*look.y);transformed.xz=turned*transformed.xz;transformed=transformed*big+at.xyz;vTone=${t}*look.z;`,"","stones")}drop(t,e){for(const n of[e.grass,e.stones])if(n){this.scene.remove(n);for(const i of["position","normal","uv"])n.geometry.deleteAttribute(i);n.geometry.setIndex(null),n.geometry.dispose()}this.patches.delete(t)}clear(){for(const[t,e]of this.patches)this.drop(t,e)}}function RM(){const r=[],t=[];for(let n=0;n<AM;n++){const i=n*2.4+.3,[s,a]=[Math.cos(i),Math.sin(i)],o=.18+.12*(n%3),c=.7+.3*(n*.618%1),l=.1+.16*(n%3),h=r.length/3;for(const[f,d]of[[0,.036],[.5,.028]]){const g=l+o*f*f*2;for(const _ of[-1,1])r.push(s*g-a*d*_,f*c,a*g+s*d*_)}const u=l+o*2;r.push(s*u,c*.95,a*u),t.push(h,h+1,h+2,h+2,h+1,h+3,h+2,h+3,h+4)}const e=new oe;return e.setAttribute("position",new qt(r,3)),e.setAttribute("normal",new qt(r.map((n,i)=>i%3===1?1:0),3)),e.setIndex(t),e}function CM(){const r=new Ra(1,1),t=r.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e),t.getY(e),t.getZ(e)],a=.78+.34*(on(Math.round(n*50),Math.round(i*50),Math.round(s*50)+900)/4294967296);t.setXYZ(e,n*a,i*a+.2,s*a)}return r.deleteAttribute("uv"),r}function Uy(){const r=Bt.shadowmap_pars_fragment;if(r.includes("float five"))return;const t=r.indexOf("shadow = (",r.indexOf("defined( SHADOWMAP_TYPE_PCF_SOFT )"));if(t<0)return;const e=(i,s)=>`texture2DCompare( shadowMap, uv + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`,n=(i,s)=>`texture2DCompare( shadowMap, near + texelSize * vec2( ${i}, ${s} ), shadowCoord.z )`;Bt.shadowmap_pars_fragment=`uniform float oneShade;
${r.slice(0,t)}if ( oneShade > .5 ) {
				vec2 part = fract( shadowCoord.xy * shadowMapSize - .5 ), near = ( floor( shadowCoord.xy * shadowMapSize - .5 ) + .5 ) * texelSize;
				return mix( mix( ${n("0.","0.")}, ${n("1.","0.")}, part.x ), mix( ${n("0.","1.")}, ${n("1.","1.")}, part.x ), part.y );
			}
			float five = ${e("-1.","-1.")} + ${e("2.","-1.")} + ${e("-1.","2.")} + ${e("2.","2.")} + ${e(".5",".5")};
			if ( five < .5 || five > 4.5 ) shadow = five * .2;
			else ${r.slice(t)}`}function md(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,c=new oe;let l=0;for(let h=0;h<r.length;++h){const u=r[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<r.length;++f){const d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Uu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const g=Uu(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Uu(r){let t,e,n,i=-1,s=0;for(let l=0;l<r.length;++l){const h=r[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const a=new t(s),o=new ne(a,e,n);let c=0;for(let l=0;l<r.length;++l){const h=r[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);o.setComponent(f+u,g,_)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const fe=(r,t,e)=>new D(r,t,e),gd={main:{at:fe(0,4.36,0),size:6.6,blades:2},tail:{at:fe(-6.95,3.78,-.4),size:1.15,blades:2},seat:fe(2.78,2.62,0),pod:fe(1,1.04,1.98),guns:fe(1.55,-.12,0)},PM={ah1_gunship:gd,chetak_gunship:{main:{at:fe(0,3.02,0),size:5.51,blades:3},tail:{at:fe(-6.18,2.02,-.3),size:.95,blades:3},seat:fe(.92,1.6,.42),pod:fe(.95,.82,1.86),guns:fe(1.55,-.08,0)},harbin_gunship:{main:{at:fe(0,4.3,0),size:6.6,blades:4},tail:{at:fe(-7,3.72,.4),size:1.15,blades:3},seat:fe(2.02,2.98,0),pod:fe(.96,1.14,2.12),guns:fe(1.95,-.12,0)},mi24_gunship:{main:{at:fe(0,3.98,0),size:6.5,blades:5},tail:{at:fe(-7.02,3.18,-.36),size:1.12,blades:3},seat:fe(3.5,2.24,0),pod:fe(.66,1.28,1.32),guns:fe(1.42,-.1,0)},kamov_gunship:{main:{at:fe(0,3.62,0),size:5.7,blades:3},top:{at:fe(0,4.67,0),size:5.7,blades:3},seat:fe(2.02,2.5,0),pod:fe(.7,1.14,1.46),guns:fe(2.15,-.1,0)}},Fo=r=>PM[r]??gd,Oo=1.9,zo=24;function DM(r){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.translate(128,128),e.fillStyle="rgba(40,42,40,0.10)",e.beginPath(),e.arc(0,0,126,0,7),e.fill(),e.strokeStyle="rgba(214,176,70,0.22)",e.lineWidth=8,e.beginPath(),e.arc(0,0,121,0,7),e.stroke();const n=Math.sqrt(2/r);for(let s=0;s<r;s++)for(const[a,o]of[[.36,.09],[.22,.12],[.09,.2]]){const c=a*n;e.fillStyle=`rgba(22,23,21,${o})`,e.beginPath(),e.moveTo(0,0),e.arc(0,0,125,s*2*Math.PI/r-c,s*2*Math.PI/r+c),e.fill()}const i=new Un(t);return i.colorSpace=Ee,i}function LM(r){const t=[];for(let e=0;e<r;e++)t.push(new je(.88,.007,r>2?.066:.09).translate(.56,0,0).rotateY(e*2*Math.PI/r));return md(t)}class IM{constructor(t){I(this,"sets",new Map);I(this,"m",new xt);I(this,"m2",new xt);this.scene=t}set(t){let e=this.sets.get(t);if(!e){e={discs:new fn(new _l(1,40).rotateX(-Math.PI/2),new Ss({map:DM(t),transparent:!0,depthWrite:!1,side:Ye}),zo),blades:new fn(LM(t),new Te({color:new Ft("#33352f")}),zo)};for(const n of[e.discs,e.blades])n.count=0,n.frustumCulled=!1,this.scene.add(n);e.blades.castShadow=!0,this.sets.set(t,e)}return e}begin(){for(const{discs:t,blades:e}of this.sets.values())t.count=e.count=0}add(t,e,n,i){for(const[s,a,o]of[[t.main,1,!1],[t.top,-1,!1],[t.tail,4.3,!0]]){if(!s)continue;const c=this.set(s.blades),l=n>.45?c.discs:c.blades;if(l.count>=zo)return;this.m.makeScale(s.size,s.size,s.size).premultiply(this.m2.makeRotationY(i*a)),o&&this.m.premultiply(this.m2.makeRotationX(Math.PI/2)),this.m.premultiply(this.m2.makeTranslation(s.at)).premultiply(e),l.setMatrixAt(l.count++,this.m)}}end(){for(const{discs:t,blades:e}of this.sets.values())for(const n of[t,e])n.count&&(n.instanceMatrix.needsUpdate=!0)}}const Nu=2.7,Fu=3.2,UM=-.75,Ou=.8,NM=4,FM=3;function OM(r,t,e,n,i,s){const a=c=>r(t+n*c,e+i*c);let o=0;for(;o<s&&a(o+.4);)o+=.4;if(o>=s)return s;for(let c=.2;c>.002;c/=2)a(o+c)&&(o+=c);return o}function zM(r,t,e){if(t<.004)return 0;const n=r*r/(2*t);return n>1?Math.max(0,r-n*e):r}function BM(r,t,e,n,i,s,a,o,c,l){if(l<=0)return;const h=Math.sign(o),[u,f]=[Math.cos(a)*h,-Math.sin(a)*h],d=Math.hypot(i,s);if(h&&t.isWater(e+u*Ou,n+f*Ou)){const v=OM((w,R)=>t.isWater(w+u*Nu,R+f*Nu)&&t.shore(w,R)>UM&&Math.hypot(w-e,R-n)<Fu,e+r.x,n+r.z,u,f,Fu);r.speed<=0&&(r.speed=Math.max(0,c*h)),r.speed<NM&&r.speed**2<2*v&&(r.speed+=FM*l),r.speed=zM(r.speed,v,l);const M=Math.min(r.speed*l,v);let[x,E]=[u*M,f*M];if(d>1e-4){const w=(x*i+E*s)/(d*d);x-=i*w,E-=s*w}r.x+=x,r.z+=E;return}r.speed=0;const g=Math.hypot(r.x,r.z);if(!g)return;const _=d*(.25+.35*Math.abs(i*r.x+s*r.z)/(d*g||1)),m=gt(1-_/g,0,1);r.x*=m,r.z*=m}class kM{constructor(){I(this,"last",{id:-1,cooldown:0})}next(t,e){const n=!!t&&this.last.id===t.id&&t.cooldown>this.last.cooldown+.01;if(this.last={id:(t==null?void 0:t.id)??-1,cooldown:(t==null?void 0:t.cooldown)??0},!(t!=null&&t.driven))return null;const i=vn[t.defId];if(!n||e||i.damageType!=="bullet")return null;const{x:s,y:a,targetId:o}=t.driven,c=Math.min(Math.hypot(s-t.x,a-t.y),i.range*Vd);return{id:-1,team:t.team,x:s,y:a,startX:t.x,startY:t.y,targetX:s,targetY:a,totalDist:c,targetEntityId:o??-1,speed:0,damage:0,damageType:"bullet",splashRadius:0,color:"",trail:[],_shooterId:t.id}}}const Vs=1.1,HM=new D(1.15,.72,0),GM=[new D(1.12,2.52,.7),new D(1.12,2.52,-.7)],Bo=et(np),VM=new jt(1,1,1,0),Qr=1.04,zu=1.22,WM=.62,Bu=1.25,XM=3.2,ku=240,Hu=1600;class qM{constructor(t,e,n,i,s,a,o){I(this,"m",new xt);I(this,"q",new bn);I(this,"v",new D);I(this,"one",new D(1,1,1));I(this,"rolling",new Map);I(this,"crews",new Map);I(this,"cannons",new Map);I(this,"bodies",new Map);I(this,"legs",new WeakMap);I(this,"crosses",[]);I(this,"lamps",[]);I(this,"truckLamps",[]);I(this,"signs",[]);I(this,"art",new Map);I(this,"mines",[]);I(this,"sirens",[]);I(this,"danger",null);I(this,"groundIn",0);I(this,"plain",od("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=i,this.body=s,this.fx=a,this.fireAt=o}frame(t,e,n,i,s,a){const o=t.getVisionTeam(),c=h=>t.isFullVisionActive()||t.canShareVision(o,h),l=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,c,l,s),this.drawFireTrucks(t,e,n,c,l,s),this.drawWounded(t,n,c,i,s,a),this.drawAnimals(t,e,i,l),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,i,s,a){mr.update(t.state,Gl.level>0&&!Wd.light);let o=0;this.sirens.length=0;for(const c of mr.list){const l=this.roll(`a${c.id}`,c,e);if(!(i(c.team)||s(c.x,c.y)))continue;Xd(c)&&this.sirens.push({id:c.id,kind:c.kind,at:new D(et(c.x),this.land.height(et(c.x),et(c.y))+2.4,et(c.y))});const{faction:h}=t.state.players[c.team],u=qd(c);u?this.drawCrew(u,c.id,e,a(c.team),h):this.crews.delete(c.id);const f=this.store.get(Vl(`ambulance_${c.kind}`,h));if(!f)continue;const[d,g]=[et(c.x),et(c.y)];if(this.stand(d,this.land.height(d,g),g,-c.angle,Vs,l.up),this.crowd.put(f,this.m,Vs,{tint:a(c.team),run:l.run}),c.errand||c.mode==="parked"||c.mode==="parking")continue;const _=Math.max(0,Math.sin(n*11+c.id));if(_<.05)continue;const m=this.sprite(this.lamps,o++,"glow");this.v.set(c.kind==="mil"?1.1:.45,c.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*_)}this.hideFrom(this.lamps,o)}roll(t,e,n){let i=this.rolling.get(t);if((!i||Math.hypot(i.x-e.x,i.y-e.y)>60)&&(i={x:e.x,y:e.y,angle:e.angle,up:this.land.slope(et(e.x),et(e.y),new D,2).clone(),run:new D},this.rolling.set(t,i)),n<=0)return i;const s=et((e.x-i.x)*Math.cos(e.angle)+(e.y-i.y)*Math.sin(e.angle))/Vs,a=Math.atan2(Math.sin(i.angle-e.angle),Math.cos(i.angle-e.angle));return i.run.x=(i.run.x+s)%9e3,i.run.y=(i.run.y+s)%9e3,i.run.z+=(gt(s>.005?a*3.8/s:0,-.5,.5)-i.run.z)*(1-Math.exp(-n*7)),i.up.lerp(this.land.slope(et(e.x),et(e.y),this.v,2),1-Math.exp(-n*7)).normalize(),i.x=e.x,i.y=e.y,i.angle=e.angle,i}drawStations(t,e,n){for(const i of Wn.stations){const s=this.store.get($d(t.state.players[i.team].faction));if(!s||!Wn.knows(t.getVisionTeam(),i,e(i.team)||n(i.x,i.y)))continue;const[a,o]=[et(i.x),et(i.y)];let c=-1/0;for(let l=0;l<9;l++)c=Math.max(c,this.land.height(a+(l%3-1)*5,o+(Math.floor(l/3)-1)*5));this.stand(a,c+.02-(1-i.shown)*s.height*Bo,o,-Math.PI/4,Bo),this.crowd.put(s,this.m,Bo,{tint:VM},58,58)}}drawFireTrucks(t,e,n,i,s,a){var c;this.fx.jets.length=0,this.drawStations(t,i,s);let o=0;for(const l of Wn.trucks){const h=this.roll(`f${l.id}`,l,e);if(!(i(l.team)||s(l.x,l.y)))continue;const u=this.store.get("firetruck");if(!u)break;const[f,d]=[et(l.x),et(l.y)],g=this.stand(f,this.land.height(f,d),d,-l.angle,Vs,h.up),_=l.mode==="spraying"&&l.target!==null?this.fireAt(l.target):null,m=Hc(this.cannons.get(l.id)??0,_?l.angle-Math.atan2(_.z-d,_.x-f):0,e*1.7);this.cannons.set(l.id,m),this.crowd.put(u,g,Vs,{tint:a(l.team),run:h.run,turret:m});const p=(c=u.shapes.find(v=>v.part==="turret"))==null?void 0:c.at;if(_&&p&&Math.abs(Ae(l.angle-Math.atan2(_.z-d,_.x-f)-m))<.1){const v=HM.clone().applyAxisAngle(ko,m).add(p).applyMatrix4(g),M=new D(Math.sin(n*1.3+l.id)*.9,Math.sin(n*.9)*.4,Math.cos(n*1.1+l.id)*.9);this.fx.jets.push({from:v,to:_.clone().add(M)})}if(!(l.mode!=="out"&&l.mode!=="spraying")){l.mode==="out"&&this.sirens.push({id:-l.id,kind:"fire",at:new D(f,this.land.height(f,d)+2.6,d)});for(const[v,M]of GM.entries()){const x=Math.max(0,Math.sin(n*11+l.id+v*Math.PI));if(x<.05)continue;const E=this.sprite(this.truckLamps,o++,"glow");E.position.copy(this.v.copy(M).applyMatrix4(g)),E.scale.setScalar(.5+1.6*x)}}}this.hideFrom(this.truckLamps,o)}stand(t,e,n,i,s,a){return this.q.setFromAxisAngle(ko,i),a&&this.q.premultiply(new bn().setFromUnitVectors(ko,a)),this.m.compose(new D(t,e,n),this.q,this.one.setScalar(s))}drawCrew(t,e,n,i,s){const[a,o]=[et(t.x),et(t.y)],[c,l]=[Math.cos(t.angle)*zu,Math.sin(t.angle)*zu],h=this.store.get(Vl("s_medic",s));if(h!=null&&h.rig&&t.medics>.5){const d=this.crews.get(e)??[];this.crews.set(e,d);for(const[g,_]of[-t.back,-t.front].entries()){const[m,p]=[a+c*(g*2-1),o+l*(g*2-1)],v=d[g]??(d[g]={x:m,z:p,heading:_,gait:new jc(h.rig,g*.5)}),M=Ae(_-v.heading)*(1-Math.exp(-n*7));v.heading+=M;const[x,E]=[m-v.x,p-v.z],w=Math.hypot(x,E)>3?0:Math.hypot(x,E)/Qr;[v.x,v.z]=[m,p],v.gait.step({gone:w,speed:n>0?w/n:0,way:w>0?Ae(-v.heading-Math.atan2(E,x))*180/Math.PI:0,tempo:1,turned:M*180/Math.PI,low:!1,kneels:!1,aims:!1,kick:0,lift:t.height},n),this.crowd.walker(h,v.gait,this.stand(m,this.land.height(m,p),p,v.heading,Qr),i)}}const u=this.store.get("s_stretcher");if(!u||t.stretcher<.3)return;const f=(this.land.height(a-c,o-l)+this.land.height(a+c,o+l))/2;this.crowd.man(u,t.loaded?"full":"idle",this.stand(a,f-(1-t.height)*WM,o,-t.angle,Qr),i)}drawWounded(t,e,n,i,s,a){let o=0;for(const c of this.bodies.keys())mr.waiting.some(l=>l.id===c)||this.bodies.delete(c);for(const c of mr.waiting){if(!n(c.team)||e-c.fellAt<.3)continue;let l=this.bodies.get(c.id);if(!l){const[m,p]=[et(c.x),et(c.y)];this.bodies.set(c.id,l=this.body(m,p)??{x:m,z:p,heading:c.id*2.4})}const{x:h,z:u}=l,f=this.land.height(h,u),{faction:d}=t.state.players[c.team],g=this.store.get(a({defId:c.defId,faction:d}));g&&this.crowd.man(g,"fall1",this.stand(h,f,u,l.heading,Qr),s(c.team));const _=this.sprite(this.crosses,o++,"cross",d);_.position.set(h,f+2.3+.1*Math.sin(e*3+c.id),u),_.scale.setScalar(gt(_.position.distanceTo(i)*.03,.8,4))}this.hideFrom(this.crosses,o)}drawAnimals(t,e,n,i){const[s,a,o]=[n.x*yn,n.z*yn,620];Wl.wildlife.update(t.state,this.land.props,{minX:s-o,maxX:s+o,minY:a-o,maxY:a+o},Gl.level,i);for(const c of Wl.wildlife.herds)for(const l of c.animals){if(!i(l.x,l.y))continue;const h=this.store.get(l.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(l);u||this.legs.set(l,u={x:l.x,y:l.y,phase:l.phase});const f=l.mode==="run"||l.mode==="walk"&&l.time>=0,d=l.mode==="run"||l.kind!=="camel",g=Yd[l.kind],_=et(Math.hypot(l.x-u.x,l.y-u.y))/((d?g.trotCycle:g.walkCycle)*Bu);u.phase=(u.phase+Math.min(_,XM*e))%1,u.x=l.x,u.y=l.y;const m=f?d?jd+Math.floor(u.phase*5)*2:Math.floor(u.phase*Kd):$M(Zd(l)),[p,v]=[et(l.x),et(l.y)],M=Bu*Math.min(1,.4+l.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(p,this.land.height(p,v),v,-l.angle,M),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:i,tileSize:s}=e.map,a=t.getVisionTeam(),o=Jd(e,a),c=t.isFullVisionActive(),l=e.mines.filter(f=>c||((o==null?void 0:o[f.ty*n+f.tx])??0)>Xl).slice(0,ku);l.length&&!this.mines.length&&this.buildMines();for(const[f,d]of l.entries()){const[g,_]=[et((d.tx+.5)*s),et((d.ty+.5)*s)];this.stand(g,this.land.height(g,_),_,.6,1,this.land.slope(g,_,this.v,1));const m=d.team===a||t.areAllies(a,d.team)||c&&e.isObserver,p=e.players[d.team];for(const v of this.mines)v.setMatrixAt(f,this.m);this.mines[2].setColorAt(f,new Ft(m?p.color??Qd[p.faction].color:"#dc2626"))}for(const f of this.mines)f.count=l.length,f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0);let h=0,u=0;if(o){const f=d=>o[d]===Xl;for(let d=0;d<n*i&&h<Hu;d++){if(!f(d))continue;const[g,_]=[d%n,Math.floor(d/n)],[m,p]=[et((g+.5)*s),et((_+.5)*s)];if(this.danger??(this.danger=this.buildDanger(et(s))),this.stand(m,this.land.height(m,p)+.12,p,0,1,this.land.slope(m,p,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%gr!==gr/2||_%gr!==gr/2)continue;const v=this.sprite(this.signs,u++,"sign");v.position.set(et(g*s),this.land.height(et(g*s),et(_*s))+1.7,et(_*s)),v.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const i=new fn(e,new Te({color:n,side:Ye}),ku);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.scene.add(i),this.mines.push(i)};t(new cr(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new je(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new Tn(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new Un(tp(0));e.colorSpace=Ee;const n=new fn(new Tn(t,t).rotateX(-Math.PI/2),new Ss({map:e,transparent:!0,depthWrite:!1,opacity:.8}),Hu);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,i="pakistan"){const s=`${n}_${i}`;let a=this.art.get(s);if(!a){const c=new Un(n==="sign"?ep():n==="glow"?ql.glow():ql.cross(i));c.colorSpace=Ee,a=new Df({map:c,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(a.blending=Zs),this.art.set(s,a)}let o=t[e];return o||(o=t[e]=new wm(a),this.scene.add(o)),o.material=a,o.visible=!0,o}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,i;for(const s of this.art.values())(e=s.map)==null||e.dispose(),s.dispose();const t=this.danger;(i=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||i.dispose()}}const ko=new D(0,1,0);function $M(r){return r<=ip+1?22:r<27?25:28}const Gu=3.4,Ho=3.2,ta=14,Go=1.25,Vo=new D(.02,-1.95,.2),YM=new D(0,1,0),Vu=(r,t)=>{const e=r.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n.fill(t(i),i*3,i*3+3);return r.setAttribute("color",new ne(n,3))};function jM(){const r=new Ca(Ho,ta*4,8,0,Math.PI*2,0,Go),t=r.attributes.position,e=Ho*Math.sin(Go),n=[];for(let o=0;o<t.count;o++){const[c,l,h]=[t.getX(o),t.getY(o),t.getZ(o)],u=Math.hypot(c,h)/e,f=Math.abs(Math.cos(Math.atan2(h,c)*ta/2)),d=1-.07*f**6*u;t.setXYZ(o,c*d,l+(.16*(1-f)*u-.1)*u,h*d),n.push(1-.22*f**6*u)}r.computeVertexNormals();const i=[Vu(r,o=>n[o])],s=Ho*Math.cos(Go)-.1,a=new bn;for(let o=0;o<ta;o++){const c=o/ta*Math.PI*2,l=new D(Math.cos(c)*e*.93,s,Math.sin(c)*e*.93),h=Vo.clone().setZ(Math.sin(c+.01)>0?Vo.z:-Vo.z),u=h.clone().sub(l),f=new cr(.016,.016,u.length(),3,1,!0);f.applyQuaternion(a.setFromUnitVectors(YM,u.normalize())).translate((l.x+h.x)/2,(l.y+h.y)/2,(l.z+h.z)/2),i.push(Vu(f,()=>.62))}return md(i)}function KM(r,t,e,n,i,s,a){r.makeRotationZ(Math.sin(s)*.16*gt(a/5,0,1)).setPosition(e,n+Gu,i),t.makeTranslation(0,-Gu,0).premultiply(r)}const Wu=200,ZM=.62,JM=.34,QM=.1,Xu=new WeakMap;function ty(r){let t=Xu.get(r);if(!t){let[e,n,i]=[0,0,0];for(const s of r.shapes){if(s.part!=="hull"&&s.part!=="gear")continue;s.geometry.computeBoundingBox();const{min:a,max:o}=s.geometry.boundingBox;e=Math.min(e,a.x+s.at.x),n=Math.max(n,o.x+s.at.x),i=Math.max(i,-a.z-s.at.z,o.z+s.at.z)}Xu.set(r,t={x:(e+n)/2,long:n-e,wide:i*2})}return t}class ey{constructor(t,e){I(this,"mesh");I(this,"m",new xt);I(this,"count",0);const n=dM((i,s)=>{const a=i.createImageData(s,s);for(let o=0;o<s*s;o++){const[c,l]=[Math.abs((o%s+.5)/s-.5)*2,Math.abs((Math.floor(o/s)+.5)/s-.5)*2],h=gt((1-c)/.3,0,1)*gt((1-l)/.42,0,1);a.data.set([12,10,8,255*h*h*(3-2*h)],o*4)}i.putImageData(a,0,0)});this.mesh=new fn(new Tn(1,1).rotateX(-Math.PI/2),pM(new Un(n),e?ZM:JM),Wu),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,t.add(this.mesh)}begin(){this.count=0}add(t,e){if(this.count>=Wu)return;const{x:n,long:i,wide:s}=ty(t);this.mesh.setMatrixAt(this.count++,this.m.makeScale(i*1.18,1,s*1.3).setPosition(n,QM,0).premultiply(e))}end(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const Gn=1.1,qu=.04,ny=150,_n=1.04,ea=8,$u=2.28,iy=.24*6,Wo=[[-1.08,-.58],[1.08,.5]],Xo=[[0,0]],qo=14,Yu=.22,ju=4,$o=16,Yo=48,jo=18,na=4,ia=new D(0,1,0),Ks=new D(.1,.3,1.02);function sy(){const r=new Pi,t=new Te({color:"#23241f"}),e=new Te({color:"#4a4d33"}),n=(i,s,a,o,c=0)=>{const l=new xe(i.translate(Ks.x+a,Ks.y+o,Ks.z+c),s);l.castShadow=!0,r.add(l)};return n(new je(.42,.13,.09),t,-.12,0),n(new cr(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new je(.16,.05,.05),t,-.4,-.02),n(new je(.2,.16,.12),e,-.1,-.03,.11),n(new je(.05,.3,.05),t,-.1,-.2),n(new je(.06,.05,.4),t,-.1,-.33,-.18),r.matrixAutoUpdate=!1,r.visible=!1,r}const Ku=new Set(["scout","pla_shock","mukti_saboteur"]),Zu=r=>r.driven?r.driven.low:(r.stillFor??0)>=1,sa=3.2,Si=(r,t)=>r.shapes.some(e=>e.part===t),Ju={generals_tank_pk:new D(.86,1.44,0),generals_tank_in:new D(.9,1.72,0),generals_tank_cn:new D(1,1.38,0),generals_tank_af:new D(1.5,1.62,0),generals_tank_bd:new D(.75,1.7,0)},ry=.8,ay={1:"barrel",0:"barrel3",[-1]:"barrel2"},oy={1:"kick",0:"kick3",[-1]:"kick2"},cy=["generals_tank_af","cobra_atgm_jeep","bofors_flak_truck","technical","zpu_truck","type63_mlrs"],Qu=r=>cy.includes(r.defId),ly={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]},a_kj1:{size:4.5,at:[[10.1,.05,4.9],[9.4,.42,10.3]]},a_y5:{size:3.6,at:[[4.8,-.07,0]]},a_il38:{size:4.5,at:[[13.8,-.25,4.9],[12.8,.02,10.2]]},a_il14:{size:3.9,at:[[7.12,-.55,4]]},a_sunderland:{size:3.9,at:[[7.94,2,3.9],[7.24,2.25,8.2]]},a_otter:{size:3.3,at:[[5.1,-.13,0]]},a_dakota:{size:3.5,at:[[6.62,-.55,2.85]]}},tf=48,Ko=48,ra=r=>r.tier===3&&!!r.defId&&hp(r.defId),hy=2.75;function uy(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[i,s]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${s})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-i,n*Math.PI/2+i),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new Un(r);return e.colorSpace=Ee,e}class Ny{constructor(t,e,n,i,s,a,o){I(this,"seen",new Map);I(this,"houses",new Map);I(this,"hearths",new WeakMap);I(this,"flights",new Map);I(this,"rattle",0);I(this,"hulks",new Map);I(this,"fallen",[]);I(this,"visitors",[]);I(this,"rubble",[]);I(this,"frameNo",0);I(this,"behind",0);I(this,"tempo",.65);I(this,"tints",new Map);I(this,"crates",[]);I(this,"chutes");I(this,"chute",new xt);I(this,"loads");I(this,"loadCount",0);I(this,"under");I(this,"trenches");I(this,"jeepGun",sy());I(this,"rotors");I(this,"propellers");I(this,"heights",new Map);I(this,"falling",new Map);I(this,"closeShots",new kM);I(this,"ownLaunched",!1);I(this,"planeNear",null);I(this,"bystanders");I(this,"m",new xt);I(this,"held",new xt);I(this,"m2",new xt);I(this,"q",new bn);I(this,"q2",new bn);I(this,"stand",new jt);I(this,"v",new D);I(this,"w",new D);I(this,"one",new D(1,1,1));I(this,"riding",null);I(this,"hideRidden",!1);I(this,"ownMuzzle",null);I(this,"gunYaw",0);I(this,"ownAim",null);I(this,"onShot",null);I(this,"onImpact",null);I(this,"eye",new D);this.scene=e,this.land=n,this.store=i,this.crowd=s,this.fx=a,this.ears=o,this.chutes=new fn(jM(),new Te({color:"#c9c7a8",vertexColors:!0,side:2}),40),this.loads=new fn(da().setAttribute("lode",new En(new Float32Array(Ko*2),2)),Jc(!1),Ko),this.trenches=new eM(e,n,t),this.under=new ey(e,t.state.weather==="monsoon"),this.propellers=new fn(new Tn(1,1).rotateY(Math.PI/2),new Ss({map:uy(),transparent:!0,depthWrite:!1,side:2}),tf);for(const c of[this.chutes,this.propellers,this.loads])c.count=0,c.frustumCulled=!1,c.receiveShadow=!0,e.add(c);e.add(this.jeepGun),this.rotors=new IM(e),this.bystanders=new qM(e,n,i,s,(c,l)=>this.takeFallen(c,l),a,c=>this.fireAt(c))}tint(t,e){var s;const n=((s=t.state.players[e])==null?void 0:s.color)??"#8a8a7a";let i=this.tints.get(n);return i||this.tints.set(n,i=od(n)),i}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!sp(e,n)}frame(t,e,n=0){this.frameNo++,Wn.van=rp,Wn.update(t.state),this.behind=1-gt(n*60,0,1),this.takeEvents(t),this.trenches.update(t),this.planeNear=null,this.rotors.begin(),this.loadCount=0,this.under.begin();for(const i of t.state.units)this.shows(t,i)&&this.drawUnit(t,i,e);this.rotors.end(),this.loads.count=this.loadCount,this.under.end(),this.loadCount&&(this.loads.instanceMatrix.needsUpdate=this.loads.geometry.attributes.lode.needsUpdate=!0),this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,i=>this.tint(t,i),za);for(const i of t.state.smokeClouds??[]){if(Math.random()>e*9||!t.isPointInSight(i.x,i.y))continue;const[s,a]=[et(i.x)+zt(-.7,.7)*et(i.radius),et(i.y)+zt(-.7,.7)*et(i.radius)];this.fx.puff("puffw",this.v.set(s,this.land.height(s,a)+1.4,a),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear(),this.fx.streaks.length=0,this.falling.clear()}drawUnit(t,e,n){var l;const i=za(e);let[s,a]=[et(e.x),et(e.y)],o=this.seen.get(e.id);(!o||Math.hypot(o.last.x-s,o.last.z-a)>12)&&(o={id:e.id,unit:e,x:s,y:this.land.height(s,a),z:a,heading:-e.angle,up:this.land.slope(s,a,new D),speed:0,run:new D(zt(0,5),zt(0,5),0),turret:Ae(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,side:0,wet:!1,wake:0,noise:0,at:{x:s,z:a},out:{x:0,z:0,speed:0},model:i,man:i.startsWith("s_"),matrix:new xt,frame:0,alt:0,dug:0,tick:t.state.tickCount,last:{x:s,z:a,up:et(((l=e.air)==null?void 0:l.height)??0),face:-e.angle},step:{x:0,z:0,up:0,face:0}},this.seen.set(e.id,o)),o.unit=e,o.frame=this.frameNo,this.between(t,e,o,s,a),s-=o.step.x*this.behind,a-=o.step.z*this.behind;const c=this.store.get(i);o.man?this.drawMen(t,e,o,c,s,a,n):e.air?this.drawHelicopter(t,e,o,c,s,a,n):this.drawVehicle(t,e,o,c,s,a,n)}between(t,e,n,i,s){var u;const a=t.state.tickCount-n.tick;if(a===0)return;const{last:o,step:c}=n,[l,h]=[et(((u=e.air)==null?void 0:u.height)??0),-e.angle];c.x=(i-o.x)/a,c.z=(s-o.z)/a,c.up=(l-o.up)/a,c.face=Ae(h-o.face)/a,Object.assign(o,{x:i,z:s,up:l,face:h}),n.tick=t.state.tickCount}drawMen(t,e,n,i,s,a,o){var R;const c=e.id===this.riding,l=!c&&!!(i!=null&&i.rig),h=!c&&!l?1:o>0?1-Math.exp(-o*(c?45:7-3.5*(((R=n.gaits)==null?void 0:R[0].low)??0))):0,u=Math.hypot(s-n.x,a-n.z)*h;c?o>0&&(n.speed+=(u/o-n.speed)*(1-Math.exp(-o*12))):n.speed=u;const[f,d]=[n.x,n.z];s=n.x+=(s-n.x)*h,a=n.z+=(a-n.z)*h,(n.wake-=u)<0&&(n.wake=.95,n.wet=this.land.wet(s,a)>.02,n.swims?this.fx.water.swim(s,a,n.heading):n.wet&&this.fx.water.step(s+zt(-.3,.3),a+zt(-.3,.3)));const g=n.heading,_=-e.angle-n.step.face*this.behind;n.heading=l?n.heading+Ae(_-n.heading)*(o>0?1-Math.exp(-o*10):0):_;const m=Math.hypot(e.vx,e.vy)>4,p=this.trenches.place(s,a,n.heading,m,0,this.stand),v=o>0?1-Math.exp(-o*5):0;n.alt+=(((p==null?void 0:p.z)??0)-n.alt)*v;const M=i!=null&&i.rig?this.land.wet(s,a)/_n:0;if(n.swims=!!vn[e.defId].amphibious&&M>hi-(n.swims?.3:.02),n.y=(M>.4&&vn[e.defId].amphibious?cn-Math.min(M,hi)*_n:this.land.height(s,a))-n.alt,n.swims&&!m&&o>0&&Math.random()<o*1.4&&this.fx.water.swim(s,a,n.heading),!i||c&&this.hideRidden)return;if(i.rig)return this.drawJointed(t,e,n,i,s,a,m,!!p,{x:s-f,z:a-d,turned:Ae(n.heading-g)},o);const x=e.defId==="rifleman",E=this.tint(t,e.team),w=this.land.closed(s,a)?0:1;for(const[A,[y,S]]of(x?Wo:Xo).entries()){let C=this.pose(e,m,A,x,i),[U,F]=[s+y*w,a+S*w];const k=p&&this.trenches.place(s,a,n.heading,m,x?A*2-1:0,this.stand);k?(n.dug=Math.min(1,n.dug+o*1.8),[U,F]=[U+(k.x-U)*n.dug,F+(k.y-F)*n.dug],m||(C=/fire$/.test(C)&&Si(i,"fire")?"fire":Si(i,"aim")?"aim":"idle")):n.dug=0;const W=n.heading-(C==="idle"?A*.7:0);this.m.makeRotationY(W).scale(this.w.setScalar(_n)).setPosition(U,this.land.height(U,F)-n.alt-(m?0:.02),F),this.crowd.man(i,C,this.m,E)}}drawJointed(t,e,n,i,s,a,o,c,l,h){var x;const u=e.defId==="rifleman",f=u?Wo:Xo,d=this.land.closed(s,a)?0:1,g=!c&&n.y<this.land.height(s,a)-n.alt-.05,_=!!vn[e.defId].specialist||Ku.has(e.defId),m=!c&&!g&&_&&Zu(e)&&(!o||!!e.driven),p=!e.driven&&Ku.has(e.defId),v=1-gt(e.cooldown/(((x=vn[e.defId])==null?void 0:x.reloadTime)||1),0,1),M=Math.hypot(l.x,l.z);n.dug=c?Math.min(1,n.dug+h*1.8):0,n.gaits??(n.gaits=f.map((E,w)=>new jc(i.rig,u?w*.5+zt(-.12,.12):void 0)));for(const[E,[w,R]]of f.entries()){const A=c&&this.trenches.place(s,a,n.heading,o,u?E*2-1:0,this.stand);let[y,S]=[s+w*d,a+R*d];A&&([y,S]=[y+(A.x-y)*n.dug,S+(A.y-S)*n.dug]);const C=n.gaits[E],U=u&&E===0?(v+.5)%1:v,F=e.cooldown>0,k=this.crowd.sight(this.v.set(y,n.y+1,S)),W=k===2||k===1&&(this.frameNo+e.id+E)%2===0;C.step({gone:M/_n,speed:h>0?M/h/_n:0,way:M>0?Ae(-n.heading-Math.atan2(l.z,l.x))*180/Math.PI:0,tempo:this.tempo,turned:l.turned*180/Math.PI,low:m&&!p,kneels:m&&p||!o&&!g&&(i.rig.hold==="tools"?!!e.mineJob:i.rig.hold==="mortar"&&(F||!!e.driven))||u&&E===1&&F&&!o&&!A&&!g,swims:n.swims,load:v,aims:o?F&&v<.2:e.driven||A?!0:F,kick:u?F?gt(1-U*8,0,1):0:gt(e.recoil,0,1)},h,W);const X=C.low,J=X>0?this.v.copy(ia).lerp(this.land.slope(y,S,this.w,1),X).normalize():ia;this.place(this.m,y,(g?n.y:this.land.height(y,S)-n.alt)-.02,S,n.heading,J,_n);const V=this.tint(t,e.team);this.crowd.walker(i,C,this.m,V);const{stood:st,bomb:lt}=C;lt&&this.crowd.man(i,"bomb",this.held.multiplyMatrices(this.m,lt),V),st>0&&this.crowd.man(i,"stand",this.m.scale(this.w.setScalar(st)),V)}}pose(t,e,n,i,s){var u;if(e&&t.recoil<.25){const f=t.walkPhase/(iy*$u*_n)+n*.5;return`run${Math.floor((f-Math.floor(f))*ea)%ea}`}const a=((u=vn[t.defId])==null?void 0:u.reloadTime)||1,o=gt(t.cooldown/a,0,1);if(t.cooldown<=0)return t.driven&&Si(s,"aim")?"aim":"idle";const h=1-(i&&n===0?o>.5?o-.5:o+.5:o)<.25;return i&&n===1&&Si(s,"kneel")?h&&Si(s,"kneelfire")?"kneelfire":"kneel":h&&Si(s,"fire")?"fire":Si(s,"aim")?"aim":"idle"}drawHelicopter(t,e,n,i,s,a,o){var E;const c=e.air,l=et(c.height)-n.step.up*this.behind,h=c.height>0||c.stage!=="pad",u=n.fly??(n.fly={up:l,ground:this.land.height(s,a),spin:h?1:0,turned:e.id,vx:0,vz:0,lean:new D,side:1}),f=o>0?1-Math.exp(-o*(e.id===this.riding?45:14)):0,d=n.heading;n.x+=(s-n.x)*f,n.z+=(a-n.z)*f,n.heading+=Ae(-e.angle-n.step.face*this.behind-n.heading)*f,u.up+=(l-u.up)*f;const g=this.land.height(n.x,n.z);u.ground+=(g-u.ground)*(u.up<1.5?1:1-Math.exp(-o*.9));const _=u.up<4?t.state.buildings.find(w=>ap(w)&&Math.hypot(w.x-e.x,w.y-e.y)<30):void 0,m=_?Math.max(g,((E=this.houses.get(_.id))==null?void 0:E.at.elements[13])??g)+.19:g;if(n.y=Math.max(u.ground+u.up,m+Math.min(u.up,3.5)),o>0){const[w,R]=[et(e.vx),et(e.vy)],[A,y]=[(w-u.vx)/o,(R-u.vz)/o],S=1-Math.exp(-o*3);[u.vx,u.vz]=[u.vx+(w-u.vx)*S,u.vz+(R-u.vz)*S];const C=gt(Ae(n.heading-d)/o,-2,2)*Math.min(27,Math.hypot(w,R))*.017,U=Math.min(1,u.up/3),F=t.state.elapsedTime;if(this.v.set(gt(u.vx*.007+A*.004,-.3,.3)-Math.sin(n.heading)*C+Math.sin(F*1.1+e.id)*.012,0,gt(u.vz*.007+y*.004,-.3,.3)-Math.cos(n.heading)*C+Math.sin(F*.9)*.012).multiplyScalar(U),u.lean.lerp(this.v,S),u.up<.3&&!_?n.up.lerp(this.land.slope(n.x,n.z,this.w,2),S).normalize():n.up.set(u.lean.x,1,u.lean.z).normalize(),n.speed+=(w*Math.cos(n.heading)-R*Math.sin(n.heading)-n.speed)*S,u.spin=gt(u.spin+(h?1:-1)*o*.35,0,1),u.turned+=o*(u.spin>.45?9:u.spin*26),u.up<5&&u.up>.2&&Math.random()<o*14){const k=zt(0,6.28);this.fx.puff(this.fx.dust,this.v.set(n.x+Math.cos(k)*4.5,g+.4,n.z+Math.sin(k)*4.5),2.4,3.4,1.6,.5,.3*(1-u.up/5))}}this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,Gn);const p=e.id===this.riding;p&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),this.rotors.add(Fo(e.defId),n.matrix,u.spin,u.turned);const v=p||e.targetEntityId==null?null:t.state.units.find(w=>w.id===e.targetEntityId)??t.state.buildings.find(w=>w.id===e.targetEntityId),M=Ae((p?this.gunYaw:v?-Math.atan2(v.y-e.y,v.x-e.x):n.heading)-n.heading);if(n.turret=Hc(n.turret,Math.abs(M)<Oo+.4?gt(M,-Oo,Oo):0,4*o),!p&&h&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(n.x,n.y,n.z))*1.6)),!i||p&&this.hideRidden)return;const x=1-e.hp/e.maxHp;this.crowd.put(i,n.matrix,Gn,{tint:this.tint(t,e.team),turret:n.turret,burnt:Math.max(0,x-.4)*.5}),x>.5&&Math.random()<o*(x>.75?9:4)&&this.fx.puff("puffk",this.v.set(n.x-Math.cos(n.heading)*2,n.y+2.8,n.z+Math.sin(n.heading)*2),1.3,4,3,1,.45*x)}drawVehicle(t,e,n,i,s,a,o){var d;const c=o>0?1-Math.exp(-o*(e.id===this.riding?45:16)):0,l={x:n.x,z:n.z,heading:n.heading},h=e.driven,u=!!((d=vn[e.defId])!=null&&d.amphibious);if(BM(n.out,this.land,s,a,s-n.at.x,a-n.at.z,n.heading,h&&!u?h.gas:0,n.speed,o),n.at.x=s,n.at.z=a,n.x+=(s+n.out.x-n.x)*c,n.z+=(a+n.out.z-n.z)*c,n.heading+=Ae(-e.angle-n.step.face*this.behind-n.heading)*c,n.y=this.land.under(n.x,n.z)-(u?gt(this.land.wet(n.x,n.z)-.45,0,.45):0),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,o>0?1-Math.exp(-o*7):0).normalize(),o>0){const g=(n.x-l.x)*Math.cos(n.heading)-(n.z-l.z)*Math.sin(n.heading),_=Ae(n.heading-l.heading);n.speed+=(g/o-n.speed)*(1-Math.exp(-o*9));const m=Qu(e),p=m?0:_*1.4;n.run.x=(n.run.x+(g-p)/Gn)%9e3,n.run.y=(n.run.y+(g+p)/Gn)%9e3;const v=m&&Math.abs(n.speed)>.5?gt(_/o*2.6/n.speed,-.55,.55):0;n.run.z+=(v-n.run.z)*(1-Math.exp(-o*8));let M=Ae(-e.turretAngle+e.angle);if(h&&(n.out.x||n.out.z)){const[w,R]=[et(h.x),et(h.y)];Math.hypot(w-s,R-a)>8&&(M=Ae(M+Math.atan2(R-a,w-s)-Math.atan2(R-a-n.out.z,w-s-n.out.x)))}n.turret=Hc(n.turret,M,Math.max(1.2,Math.abs(Ae(M-n.turret))*10)*o);const x=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(x-n.barrel)*(1-Math.exp(-o*6)),n.kick=Math.max(0,e.recoil||0),this.land.press(n.x,n.z);const E=this.fx.water.wade(n,o);if(E>0&&this.ears.splash(this.v.set(n.x,n.y,n.z),E),Math.abs(n.speed)>1.5&&!n.wet&&(n.dust-=o)<0){const w=this.fx.dusty(n);n.dust=w?.17:.26,n.side=w?-(n.side||1):0;const[R,A]=[Math.cos(n.heading),Math.sin(n.heading)];this.v.set(n.x-R*3.2+A*n.side*1.3,n.y+.6,n.z+A*3.2+R*n.side*1.3),t.state.weather==="monsoon"?this.fx.water.puddle(this.v,n.speed,n.heading):w?this.fx.puff(this.fx.dust,this.v,2.4,3.2,2.2,.6,.95*this.land.biome.dusty):this.fx.puff(this.fx.dust,this.v,2.3,2.6,1.8,.5,.34)}}if(this.place(n.matrix,n.x,n.y-qu,n.z,n.heading,n.up,Gn),e.defId==="harvester"&&this.showLoad(t,e,n,o),i&&!n.wet&&this.v.set(n.x,n.y,n.z).distanceToSquared(this.eye)<ny**2&&this.under.add(i,n.matrix),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!i||e.id===this.riding&&this.hideRidden)return;const f=1-e.hp/e.maxHp;if(this.crowd.put(i,n.matrix,Gn,{tint:this.tint(t,e.team),burnt:Math.max(0,f-.4)*.5,turret:n.turret,barrel:n.barrel,kick:0,[oy[e.gun??1]]:n.kick*.36,run:n.run}),f>.5&&f<=.65&&Math.random()<o*2&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*f),f>.65){const g=-.9*Gn,_=Wn.fires.get(e.id),m=(_&&(_.wet||_.out)?_.heat:1)*(e.id===this.riding?.35:1),p=f>.78?.5+(f-.78)*2.5:0;m>.1&&this.fx.tend(`u${e.id}`,this.v.set(n.x+Math.cos(n.heading)*g,n.y+1.7,n.z-Math.sin(n.heading)*g),p*m,(4+(f-.65)*12)*m)}}showLoad(t,e,n,i){var u;const{map:s}=t.state,a=Math.floor(e.y/s.tileSize)*s.width+Math.floor(e.x/s.tileSize),o=gt(e.oreCarried/(((u=vn[e.defId])==null?void 0:u.harvestCapacity)??700),0,1);if(o>0&&this.loadCount<Ko){const f=this.loads.geometry.attributes.lode;this.loads.setMatrixAt(this.loadCount,this.m.makeScale(4.5,1.1+2.1*o,2.45).setPosition(-1.35,1.72+.4*o,0).premultiply(n.matrix)),f.setXY(this.loadCount++,.9,e.id%13)}if(e.order!=="harvest"||e.path.length>0||s.tiles[a]!=="ore"||s.oreAmount[a]<=0)return;const c=this.v.set(n.x,n.y,n.z).distanceTo(this.eye);if(c>170)return;const l=(f,d,g,_)=>_.set(f,d,g).applyMatrix4(n.matrix),h=c<70?1:.4;if(Math.random()<i*15*h){const f=zt(-1.1,1.1),d=l(zt(3.5,4),.5,f,this.v);this.fx.toss(d,l(zt(-2.8,0),2.5,f*.6,this.w),zt(1.15,1.35),Math.random()<.6)}Math.random()<i*5*h&&this.fx.toss(l(zt(-3,0),2.7,1.2*(Math.random()<.5?1:-1),this.v),l(zt(-3,0),.2,zt(2,2.9)*Math.sign(Math.random()-.5),this.w),.75,Math.random()<.5),Math.random()<i*9*h&&this.fx.puff("puffe",l(zt(2.6,4.6),.8,zt(-1.7,1.7),this.v),zt(2,3),zt(2,3.2),1.9,.8,.6),Math.random()<i*3*h&&this.fx.puff("puffe",l(zt(-2.6,-.5),2.9,zt(-.8,.8),this.v),1.6,2.2,1.8,.7,.5)}throwAbout(t,e){const n=this.rattle,i=new en(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new xt().makeRotationFromEuler(i).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,i,s,a,o){return this.q.setFromUnitVectors(ia,a),this.q2.setFromAxisAngle(ia,s),t.compose(this.w.set(e,n,i),this.q.multiply(this.q2),this.one.setScalar(o))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(i=>i.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n,i=!1){if(t.fly){const u=i?this.turretOf(t):null;return u?e.copy(Fo(t.unit.defId).guns).applyMatrix4(u):(e.copy(Fo(t.unit.defId).pod),e.z*=t.fly.side,e.applyMatrix4(t.matrix)),n==null||n.set(t.matrix.elements[0],t.matrix.elements[1],t.matrix.elements[2]).normalize(),e}const s=this.store.get(t.model);if(t.id===this.riding&&this.ownMuzzle&&t.man)return n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e.copy(this.ownMuzzle);if(t.man||!s)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+(Zu(t.unit)&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const a=s.shapes.find(u=>u.part==="turret"),o=s.shapes.find(u=>u.part===ay[t.unit.gun??1])??s.shapes.find(u=>u.part==="barrel"),c=o??a;if(!a||!c)return e.set(t.x,t.y+1.6,t.z);const l=fy(c);this.m.makeRotationY(t.turret).setPosition(a.at).premultiply(t.matrix);const h=o?this.m.multiply(new xt().makeRotationZ(t.barrel).setPosition(o.at)):this.m;return e.copy(l).applyMatrix4(h),n==null||n.set(l.x-1,l.y,l.z).applyMatrix4(h).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,i;$l.update(t.state);for(const s of[...$l.list,...t.state.wrecks]){const a=this.hulks.get(s.id);if(a){a.last=this.frameNo,a.life=Math.max(ju,s.life);continue}const o=s.maxLife-s.life<1;let c=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-s.x,g.unit.y-s.y)<2&&(c=g);const l=!!((e=s.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),s.kept.team);if(!c&&!l&&!t.isPointInSight(s.x,s.y))continue;const[h,u]=[et(s.x)+((c==null?void 0:c.out.x)??0),et(s.y)+((c==null?void 0:c.out.z)??0)],f={seen:{x:h,z:u,heading:(c==null?void 0:c.heading)??-s.angle,model:(c==null?void 0:c.model)??this.guess(s),tint:c||s.kept?this.tint(t,(c==null?void 0:c.unit.team)??s.kept.team):new jt(.3,.3,.25,0),turret:(c==null?void 0:c.turret)??.4},loose:null,last:this.frameNo,life:Math.max(ju,s.life),general:!!((n=s.kept)!=null&&n.general),known:l,kept:!!s.kept,burnt:o?0:Yo};if(this.hulks.set(s.id,f),c&&this.seen.delete(c.id),!o)continue;const d=new D(h,this.land.height(h,u),u);if(c!=null&&c.fly&&c.fly.up>1.5){f.fall={y:c.y-d.y,v:0,turn:0},d.y=c.y,this.fx.film("blast",d,15),this.fx.light(d,900),this.fx.scatter(d,24,9,!0),this.ears.explosion(d,1.9);continue}this.fx.destroy(d,(g,_)=>this.ears.explosion(g,_)),(i=this.store.get(f.seen.model))!=null&&i.shapes.some(g=>g.part==="barrel")&&(f.loose={y:0,v:zt(12,16),turn:0,spin:zt(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&_r[t.kept.defId])return _r[t.kept.defId];const e=Object.values(vn).find(n=>n.visualType===t.visualType&&_r[n.id]);return _r[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,i,s,a;for(const[o,c]of this.hulks){if(c.last!==this.frameNo){this.hulks.delete(o);continue}const{x:l,z:h,heading:u,model:f,tint:d,turret:g}=c.seen;if(!c.known&&!t.isPointInSight(l*yn,h*yn))continue;c.known=!0;let _=this.land.height(l,h)-qu;const m=c.fall;if(m){m.v-=9.8*e,m.y=Math.max(0,m.y+m.v*e),m.turn+=e*3.4;const x=new D(l,_+m.y,h);m.y>0?(Math.random()<e*40&&this.fx.puff("puffk",x,2,3.5,2.4,.8,.6),Math.random()<e*30&&this.fx.film("fire",x,2.6)):(c.seen.heading+=m.turn,c.fall=void 0,this.fx.destroy(x,(E,w)=>this.ears.explosion(E,w))),_+=m.y}let p=null;const v=c.loose;if(v){if(!v.rests){v.v-=9.8*e,v.y+=v.v*e,v.turn+=v.spin*e,v.out+=e;const w=((i=(n=this.store.get(f))==null?void 0:n.shapes.find(A=>A.part==="turret"))==null?void 0:i.at.y)??1.4,R=v.out>1.35?.45-w:-.25;v.y<R?(v.rests=!0,v.y=R,this.fx.shake(this.v.set(l,_,h),1.1)):(v.trail-=e)<0&&v.out<2.4&&(v.trail=.05,this.fx.film("fire",this.v.set(l,_+1.6+v.y,h),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const x=v.rests?new en(.35,1,.22):new en(v.turn,0,v.turn*.5);p=new xt().makeTranslation(v.side*v.out*.9,v.y,v.out*1.5);const E=(s=this.store.get(f))==null?void 0:s.shapes.find(w=>w.part==="turret");if(E){const w=E.at;p.multiply(new xt().makeTranslation(w.x,w.y,w.z)).multiply(new xt().makeRotationFromEuler(x)).multiply(new xt().makeTranslation(-w.x,-w.y,-w.z))}}const M=this.store.get(f);M&&this.crowd.put(M,this.place(this.m.clone(),l,_,h,u+(((a=c.fall)==null?void 0:a.turn)??0),c.fall?this.v.set(.25,1,.1).normalize():this.land.slope(l,h,this.v,2),Gn),Gn,{tint:d,burnt:1,turret:g,barrel:-.06,loose:p}),!c.fall&&(c.burnt+=e,c.burnt<Yo?this.fx.tend(`w${o}`,this.v.set(l,_+1.6,h),1.8*(1-.75*ot(c.burnt,jo*.5,jo*1.6)),19-9*ot(c.burnt,jo,Yo)):c.life>5&&this.fx.tend(`w${o}`,this.v.set(l,_+1.4,h),0,c.kept&&c.life<11?4:7))}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo)continue;if(this.seen.delete(n.id),n.fly&&n.unit.hp<=0){const h=new D(n.x,n.y,n.z);this.fx.destroy(h,(u,f)=>this.ears.explosion(u,f))}if(!n.man||n.unit.hp>0)continue;const i=op(n.unit,t.state);if(i){const h={x:et(i.x),z:et(i.y)},u=Math.max(.5,Math.hypot(h.x-n.x,h.z-n.z)-et(i.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(h.z-n.z),h.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:h,far:u});continue}const s=n.unit.defId==="rifleman"?Wo:Xo,a=n.unit.fellUnder,o=a==="heavy"?e-Yu:e,c=zt(0,6.28),l=a==="light"?{x:Math.cos(c)*1.5,z:Math.sin(c)*1.5}:void 0;for(const[h,u]of s)this.fallen.push({x:n.x+h,z:n.z+u,heading:n.heading+zt(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:o,thrown:l});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(i=>Math.hypot(i.x-t,i.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){var n,i;const e=t.state.elapsedTime;this.visitors=this.visitors.filter(s=>e>=s.since&&(e-s.since)*sa<s.far);for(const s of this.visitors){const a=this.store.get(s.model),o=(e-s.since)*sa,[c,l]=[s.x+Math.cos(s.heading)*o,s.z-Math.sin(s.heading)*o];this.m.makeRotationY(s.heading).scale(this.w.setScalar(_n)).setPosition(c,this.land.height(c,l),l),a&&(a.rig?(s.gait??(s.gait=new jc(a.rig)),s.gait.step({gone:(o-(s.gone??0))/_n,speed:sa/_n,way:0,tempo:this.tempo,turned:0,low:!1,kneels:!1,aims:!1,kick:0},(o-(s.gone??0))/sa),s.gone=o,this.crowd.walker(a,s.gait,this.m,s.tint)):this.crowd.man(a,`run${Math.floor(o/($u*_n)*ea)%ea}`,this.m,s.tint))}this.fallen=this.fallen.filter(s=>e-s.since<qo&&e>=s.since);for(const s of this.fallen){const a=this.store.get(s.model);if(!a)continue;const o=e-s.since,c=s.thrown?Math.min(1,o/.5):0,[l,h]=[s.x+c*(((n=s.thrown)==null?void 0:n.x)??0),s.z+c*(((i=s.thrown)==null?void 0:i.z)??0)],u=this.land.height(l,h)-ot(o,qo-3,qo)*.6-this.trenches.depth(l,h)+c*(1-c)*2.6;this.m.makeRotationY(s.heading).setPosition(l,u,h),this.crowd.man(a,o<Yu?"fall0":"fall1",this.m,s.tint)}}drawBuildings(t,e){for(const i of t.state.buildings)this.showsBuilding(t,i)&&this.drawBuilding(t,i,e);for(const i of t.getRememberedBuildings()){this.land.level(i.tileX,i.tileY,i.tileW,i.tileH);const s=this.store.get(Yl(i));if(!s)continue;const a=this.buildingScale(i);this.crowd.put(s,this.standBuilding(this.m,i,a),a,{tint:this.tint(t,i.team),turret:-i.turretAngle},58,58)}for(const[i,s]of this.houses){if(s.frame===this.frameNo||(this.houses.delete(i),s.b.hp>0))continue;const a=new D().setFromMatrixPosition(s.at);this.rubble.push({model:s.model,at:s.at.clone(),scale:s.scale,tint:s.tint,p:a,wide:5*s.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(a,(o,c)=>this.ears.explosion(o,c));for(let o=0;o<4;o++){const[c,l]=[a.x+zt(-.75,.75)*4*s.scale,a.z+zt(-.75,.75)*4*s.scale];this.fx.burn(new D(c,this.land.height(c,l),l),zt(.9,1.6)*s.scale**.5,zt(18,42),o<2?zt(13,19):6)}}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(i=>n-i.since<$o&&n>=i.since);for(const i of this.rubble){const s=n-i.since,a=this.store.get(i.model),o=ot(s,0,4.5)*.72+ot(s,$o-4,$o)*.4;if(a&&(this.m.copy(i.at).multiply(new xt().makeRotationZ(ot(s,0,4)*.05)),this.m.elements[13]-=o*a.height*i.scale,this.crowd.put(a,this.m,i.scale,{tint:i.tint,burnt:.9},58,58)),s<3.6&&(i.next-=e)<0){i.next=.42;const c=this.v.set(i.p.x+zt(-.8,.8)*i.wide,i.p.y+zt(1,4),i.p.z+zt(-.8,.8)*i.wide).clone();this.fx.film("blast",c,zt(9,17)),this.fx.light(c,800),this.fx.scatter(c,12,9,!0),this.ears.explosion(c,1.8),this.fx.shake(c,1),Math.random()<.4&&this.fx.burn(c.setY(i.p.y+.6),zt(1,1.8),zt(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:ra(t)?2/3:1)}standBuilding(t,e,n,i=0){const[s,a]=[et(e.x),et(e.y)],o=(ra(e)?6:4)*n;let c=-1/0;for(let h=0;h<9;h++)c=Math.max(c,this.land.height(s+(h%3-1)*o,a+(Math.floor(h/3)-1)*o));const l=ra(e)?hy*n:0;return t.makeScale(n,n,n).setPosition(s+l,c+.02-i,a+l)}hearthsOf(t){let e=this.hearths.get(t);if(e)return e;e=[],this.hearths.set(t,e);const i=(t.shapes.find(h=>h.detail===0&&h.part==="hull")??t.shapes[0]).geometry.attributes.position,s=[];for(let h=0,u=Math.max(1,Math.floor(i.count/900));h<i.count;h+=u){const f=new D().fromBufferAttribute(i,h);f.y>.9&&s.push(f)}if(!s.length)return e;const a=s.map(h=>h.y).sort((h,u)=>h-u),o=a[Math.floor(a.length*.65)],c=s.filter(h=>h.y<=o&&h.y>o*.3);let l=c.reduce((h,u)=>u.y>h.y?u:h,c[0]);for(;l&&e.length<na;){e.push(l);const h=u=>Math.min(...e.map(f=>f.distanceToSquared(u)));l=c.reduce((u,f)=>h(f)>h(u)?f:u,c[0])}return e}fireAt(t){var c;const e=this.seen.get(t);if(e)return new D(e.x,e.y+1.5,e.z);const n=this.houses.get(t),i=n&&this.store.get(n.model);if(!n||!i)return null;const s=this.hearthsOf(i),a=Math.ceil((((c=Wn.fires.get(t))==null?void 0:c.heat)??0)*na),o=s[gt(a-1,0,s.length-1)];return o?o.clone().applyMatrix4(n.at):null}drawBuilding(t,e,n){const i=Yl(e),s=this.store.get(i);let a=this.houses.get(e.id);a||this.land.level(e.tileX,e.tileY,e.tileW,e.tileH),a||this.houses.set(e.id,a={b:e,model:i,at:new xt,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),a.frame=this.frameNo,a.b=e,a.model=i,a.tint=this.tint(t,e.team),a.scale=this.buildingScale(e);const o=e.underConstruction?gt(e.constructionProgress??0,0,1):1;if(this.standBuilding(a.at,e,a.scale,s?(1-o)*s.height*a.scale*.94:0),!s)return;const c=1-e.hp/e.maxHp;this.crowd.put(s,a.at,a.scale,{tint:a.tint,burnt:e.underConstruction?0:Math.max(0,c-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const l=Wn.fires.get(e.id),h=(l==null?void 0:l.heat)??0,u=l?this.hearthsOf(s):[];for(let g=0;g<Math.min(u.length,Math.ceil(h*na));g++){const _=gt(h*na-g,0,1);this.fx.tend(`b${e.id}_${g}`,this.w.copy(u[g]).applyMatrix4(a.at),(.3+.5*_+.7*h)*a.scale**.5,g%2?0:(6+9*h)*a.scale**.5)}const f=this.v.set(et(e.x),a.at.elements[13],et(e.y));if((a.smoke-=n)>0)return;a.smoke=.35;const d=(ra(e)?6:4)*a.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",f.set(f.x+zt(-1,1)*d,this.land.height(f.x,f.z)+.8,f.z+zt(-1,1)*d),2.4,2.4,1.6,.7,.4);else if(l&&u.length){const g=this.w.copy(u[Math.floor(zt(0,u.length))]).applyMatrix4(a.at);l.steam>.05?this.fx.puff("puffw",g,2,3.4,2,1.9,.2+.4*l.steam):h<.05&&c>.35&&this.fx.puff("puffk",g,1.4,5,3,2,.22)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(jl(e.owner===-1?null:e.faction))??this.store.get(jl(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(et(e.x),et(e.y),et(e.radius)*2),e.type==="run_over"&&t.isPointInSight(e.x,e.y)&&this.showRunOver(e)}showRunOver(t){const[e,n]=[et(t.x),et(t.y)],i=new D(e,this.land.height(e,n)+.3,n);for(let a=0;a<5;a++)this.fx.puff("puffe",i.clone().add(new D(zt(-1,1),0,zt(-1,1))),.9,1.5,2.2,.5,.55);const s=t.vehicleId===this.riding;this.ears.thud(i,s),s&&(this.rattle=Math.max(this.rattle,t.heavy?.16:.3))}drawShots(t,e){const{state:n}=t;this.ownLaunched=!1;for(const a of n.projectiles){let o=this.flights.get(a.id);if(!o){const h=t.isPointInSight(a.startX,a.startY)||t.isPointInSight(a.targetX,a.targetY);o=this.launch(t,a,h),this.flights.set(a.id,o)}o.frame=this.frameNo,o.p=a;const c=o.streak,l=Math.hypot(a.targetX-a.x,a.targetY-a.y);c.way=Math.max(c.way,gt(1-l/Math.max(1,l+Math.hypot(a.x-a.startX,a.y-a.startY)),0,.995)),a.targetEntityId!==null&&a.damageType!=="artillery"&&c.clean!=="whole"&&this.target(t,a,c.to),o.heard&&a.damageType!=="bullet"&&a.damageType!=="shell"&&(o.smoke-=e)<0&&(o.smoke=.03,a.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(c,c.way,this.v),.7,1.4,2.4,.3,.5))}for(const[a,o]of this.flights)o.frame!==this.frameNo&&(this.flights.delete(a),o.streak.way=1,o.heard&&this.land_(t,o));const i=this.riding===null?void 0:this.seen.get(this.riding),s=this.closeShots.next(i!=null&&i.man?i.unit:null,this.ownLaunched);if(s){const a=this.launch(t,s,!0);a.streak.way=1,this.land_(t,a)}}target(t,e,n){let[i,s]=[et(e.targetX),et(e.targetY)],a=.1;if(e.targetPlaneId)a=38;else if(e.targetEntityId!==null){const o=this.seen.get(e.targetEntityId);if(o!=null&&o.fly)return n.set(o.x,o.y+1.5,o.z);o&&([i,s]=[i+o.out.x,s+o.out.z]),a=o?o.man?o.alt>.3?1.5:1:1.5:t.state.buildings.some(c=>c.id===e.targetEntityId)?2.6:.1}return n.set(i,this.land.height(i,s)+a,s)}launch(t,e,n){var d;const i=e._shooterId,s=i!==void 0?this.seen.get(i)??null:null,a=new D;if(s){const g=this.w;if(s.fly&&(s.fly.side=-s.fly.side),this.muzzle(s,a,g,e.damageType==="bullet"),e.damageType==="bullet"&&!s.man&&!s.fly){const _=Qu(s.unit)&&this.turretOf(s),m=Ju[s.unit.defId]&&this.turretOf(s);m?a.copy(Ju[s.unit.defId]).applyMatrix4(m):_?a.copy(Ks).setX(Ks.x+.62).applyMatrix4(_):a.addScaledVector(g,-2.1).add(this.v.set(-g.z,0,g.x).multiplyScalar(.42))}}else{const[g,_]=[et(e.startX),et(e.startY)];a.set(g,this.land.height(g,_)+2.4,_)}const o=this.target(t,e,new D),c=e.damageType==="bullet"&&!!(s!=null&&s.man)&&s.id===this.riding&&!!this.ownAim,l=c?"whole":e.damageType==="bullet"&&s&&vn[s.unit.defId].specialist==="sniper"?"thin":e.damageType==="shell"?"shell":void 0;c?o.copy(this.ownAim):e.damageType==="bullet"&&!l&&o.add(this.v.set(zt(-.4,.4),zt(-.4,.4),zt(-.4,.4)));const h={from:a,to:o,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?a.distanceTo(o)*.24:e.damageType==="bullet"||e.damageType==="shell"?0:a.distanceTo(o)*.012,after:0,clean:l},u={p:e,streak:h,smoke:0,frame:this.frameNo,heard:n};if(!n)return u;this.fx.streaks.push(h);const f=s!==null&&s.id===this.riding;if(f&&(this.ownLaunched=!0),e.damageType==="bullet")this.fx.film("muzzle",a,f?.42:.9,f&&s.man?.09:.3),f&&s.man?this.ears.ownRifle(vn[s.unit.defId].reloadTime<.8?"quick":"sniper"):this.ears.rifle(a,f);else{const g=!(s!=null&&s.man);this.fx.film("muzzle",a,e.damageType==="atgm"&&g?2.6:g?5.4:f?.7:2),this.fx.puff("puffw",a,g?2.4:f?.5:1.4,2.2,2,.5,.5),this.fx.light(a,g?260:90),g&&e.damageType==="atgm"?this.ears.rocket(a,f):g?this.ears.cannon(a,f,s&&cp(s.unit.defId)?ry:1):f?this.ears.ownRifle("rocket"):this.ears.explosion(a,.7),this.fx.shake(a,g?.9:.3),g&&!f&&this.fx.puff(this.fx.dust,this.v.set(a.x,this.land.height(a.x,a.z)+.4,a.z),3,2,1.6,.4,.35)}return(d=this.onShot)==null||d.call(this,e,s,a),u}land_(t,e){var o,c,l,h;const{p:n,streak:i}=e,s=i.to;if((o=this.onImpact)==null||o.call(this,n,s),n.targetEntityId!==null&&((l=(c=this.seen.get(n.targetEntityId))==null?void 0:c.fly)!=null&&l.up)&&n.damageType!=="bullet"){this.fx.film("blast",s,6),this.ears.explosion(s,.9),this.fx.shake(s,.6);return}const a=n.targetEntityId!==null&&!((h=this.seen.get(n.targetEntityId))!=null&&h.man)&&s.y-this.land.height(s.x,s.z)>.8;if(n.damageType==="bullet"){if(i.clean==="whole"&&n.targetEntityId===-1&&s.y-this.land.height(s.x,s.z)>1&&s.distanceTo(i.from)>et(n.totalDist)+3)return;const u=gt(s.distanceTo(this.eye)/55,.8,2.6);if(a){this.fx.film("hit",s,1.3*u,.35);for(let f=0;f<3;f++)this.fx.spark(s)}else this.land.wet(s.x,s.z)>.05&&s.y<cn+.4?this.fx.water.drop(s,.5*u):this.fx.film("dust",this.v.set(s.x,s.y+.3*u,s.z),1.5*u,.55);return}n.targetPlaneId?(this.fx.film("blast",s,7),this.ears.explosion(s,.9)):a&&n.damageType!=="artillery"?(this.fx.strike(s,7),this.ears.explosion(s,1.3)):(this.land.wet(s.x,s.z)>.05&&this.ears.splash(s,n.damageType==="artillery"?1.6:1),this.fx.burst(s.setY(this.land.height(s.x,s.z)),n.damageType==="artillery"),this.ears.explosion(s,n.damageType==="artillery"?2:1.5)),this.fx.shake(s,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*ot(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;for(const i of this.heights.keys())t.state.airstrikes.some(s=>s.id===i)||this.heights.delete(i);for(const[i,s]of this.falling)t.state.airstrikes.some(a=>a.id===i)||(this.falling.delete(i),!(this.land.wet(s.x,s.z)<=.05)&&(this.fx.water.hit(s,2.2),this.ears.splash(s,2)));for(const i of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),i.team)&&!t.isPointInSight(i.x,i.y))continue;const s=i.kind==="recon"||i.shotDownAs==="recon"?"recon":i.kind==="transport"||i.shotDownAs==="paradrop"?"transport":"strike",a=lp[i.faction][s],o=this.store.get(a),[c,l]=[et(i.x),et(i.y)],h=i.kind==="falling";h&&this.falling.set(i.id,new D(c,this.land.height(c,l),l));const u=t.state.elapsedTime+i.id*1.7,f=ly[a],d=this.land.height(c,l),g=this.heights.get(i.id)??d,_=h?d:g+(d-g)*(1-Math.exp(-e*.5));this.heights.set(i.id,_);const m=_+this.planeHeight(i)+(f&&!h?Math.sin(u*.7)*.9:0),p=f?Math.sin(u*.5)*.09:0;if(o){const v=h?-.45:0;this.m.makeRotationY(-i.angle).multiply(new xt().makeRotationZ(v)).multiply(new xt().makeRotationX(h?(i.fallTime??0)*2.2:p)).setPosition(c,m,l),this.crowd.put(o,this.m,1,{tint:this.tint(t,i.team),burnt:h?.5:xx},150,40);for(const[M,x,E]of(f==null?void 0:f.at)??[])for(const w of E?[E,-E]:[0]){if(n>=tf)break;this.m2.makeRotationX(u*(h?5:17)+E).scale(this.w.setScalar(f.size)).setPosition(M,x,w).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}f&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(c,m,l))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(c,m,l),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[i,s]=[et(n.x),et(n.y)],a=et(n.altitude)*1.6;KM(this.chute,this.m,i,this.land.height(i,s)+a,s,n.swayPhase,a),this.chutes.setMatrixAt(e++,this.chute);const o=this.store.get(za(n));o&&this.crowd.man(o,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new xe(new je(1.5,1.1,1.1),new Te({color:new Ft("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,i]of this.crates.entries()){const s=e[n];if(i.visible=!!s&&t.isPointInSight(s.x,s.y),!s)continue;const[a,o]=[et(s.x),et(s.y)];i.position.set(a,this.land.height(a,o)+.55,o),i.rotation.y=s.id}}rotorsTurning(){const t=[];for(const e of this.seen.values())!e.fly||e.fly.spin<.02||e.unit.hp<=0||t.push({id:e.id,kind:e.unit.defId,at:new D(e.x,e.y+2,e.z),spin:e.fly.spin,own:e.id===this.riding});return t}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.fly||n.id===this.riding)continue;const i=Math.hypot(n.x-t.x,n.z-t.z);i<90&&(!e||i<e.far)&&(e={far:i,speed:Math.abs(n.speed)})}return e}}const ef=new WeakMap;function fy(r){let t=ef.get(r);if(!t){r.geometry.computeBoundingBox();const{min:e,max:n}=r.geometry.boundingBox;t=new D(n.x,Kc(r)?0:(e.y+n.y)*.6,0),ef.set(r,t)}return t}export{Xe as $,Gc as A,Ma as B,Un as C,Ye as D,Vc as E,Pf as F,Iy as G,bs as H,fn as I,rr as J,Ly as K,Dy as L,Te as M,Gn as N,Fo as O,Tn as P,ly as Q,IM as R,Ee as S,je as T,Ae as U,jt as V,xy as W,zt as X,cn as Y,yl as Z,En as _,Uy as a,ye as a0,dM as a1,pM as a2,il as a3,nl as a4,Ru as a5,Zs as a6,ne as a7,Ca as a8,gy as a9,Se as aa,Ra as ab,yn as ac,fx as ad,Pi as ae,Ey as af,oe as ag,qt as ah,yy as ai,Wt as aj,Sy as ak,OM as al,zM as am,bn as an,vy as ao,dd as ap,Ny as aq,Cy as ar,Py as as,Ry as at,en as au,xx as av,Ct as aw,pl as ax,Ui as ay,hi as az,dp as b,gt as c,ln as d,_y as e,ie as f,my as g,Ty as h,Ne as i,xt as j,D as k,Nt as l,et as m,wy as n,by as o,My as p,lr as q,Ay as r,ot as s,od as t,Px as u,Ft as v,xe as w,cr as x,_l as y,Ss as z};
