var mu=Object.defineProperty;var gu=(r,t,e)=>t in r?mu(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var R=(r,t,e)=>gu(r,typeof t!="symbol"?t+"":t,e);import{t as _h,u as gn,v as _u,w as vu,c as xu,x as Mu,p as yu,C as ll,P as Es,y as Un,z as Su,H as wu,A as bu,D as Eu,E as Tu,I as Au,J as Ru,K as vh,L as Cu,N as xh,O as Pu,Q as Mh,s as _i,T as Lu,V as Du,a as Ts,X as cl,q as mr,Y as Iu,Z as Uu,_ as hl,$ as ul,a0 as Fu,a1 as Nu,a2 as Ou,a3 as ku,a4 as zu,a5 as dl,F as Bu,a6 as As,a7 as Hu,a8 as Vu,a9 as fl,aa as Gu,ab as Wu,ac as Vr,U as on,ad as pl,ae as Rs,af as Xu,ag as ml,ah as gl,ai as qu,aj as Yu,ak as $u,al as ze,am as ju,an as _l,ao as Ku,W as Zu}from"./index-nistKZ__.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="180",Ju=0,vl=1,Qu=2,yh=1,Sh=2,Rn=3,Yn=0,Ge=1,Xe=2,Wn=0,Bi=1,br=2,xl=3,Ml=4,td=5,li=100,ed=101,nd=102,id=103,sd=104,rd=200,ad=201,od=202,ld=203,za=204,Ba=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,_d=214,Ha=0,Va=1,Ga=2,Vi=3,Wa=4,Xa=5,qa=6,Ya=7,zo=0,vd=1,xd=2,Xn=0,Md=1,yd=2,Sd=3,wd=4,bd=5,Ed=6,Td=7,wh=300,Gi=301,Wi=302,$a=303,ja=304,Ir=306,Xi=1e3,hi=1001,Ka=1002,qe=1003,Ad=1004,Cs=1005,dn=1006,Gr=1007,ui=1008,yn=1009,bh=1010,Eh=1011,ps=1012,Bo=1013,fi=1014,xn=1015,Ms=1016,Ho=1017,Vo=1018,ms=1020,Th=35902,Ah=35899,Rh=1021,Ch=1022,fn=1023,gs=1026,_s=1027,Ur=1028,Go=1029,Ph=1030,Wo=1031,Xo=1033,gr=33776,_r=33777,vr=33778,xr=33779,Za=35840,Ja=35841,Qa=35842,to=35843,eo=36196,no=37492,io=37496,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,_o=37820,vo=37821,xo=36492,Mo=36494,yo=36495,So=36283,wo=36284,bo=36285,Eo=36286,Rd=3200,Cd=3201,Lh=0,Pd=1,Gn="",Se="srgb",qi="srgb-linear",Er="linear",ee="srgb",vi=7680,yl=519,Ld=512,Dd=513,Id=514,Dh=515,Ud=516,Fd=517,Nd=518,Od=519,To=35044,Sl=35048,wl="300 es",Mn=2e3,Tr=2001;class $i{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wr=Math.PI/180,Ao=180/Math.PI;function qn(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[r&255]+Ie[r>>8&255]+Ie[r>>16&255]+Ie[r>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Xt(r,t,e){return Math.max(t,Math.min(e,r))}function kd(r,t){return(r%t+t)%t}function Xr(r,t,e){return(1-e)*r+e*t}function vn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*_,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),E=Math.atan2(T,p*v);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const x=o*v;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qr.copy(this).projectOnVector(t),this.sub(qr)}reflect(t){return this.sub(qr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qr=new A,bl=new Je;class Bt{constructor(t,e,n,i,s,a,o,l,c){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],M=i[4],x=i[7],T=i[2],E=i[5],C=i[8];return s[0]=a*_+o*v+l*T,s[3]=a*m+o*M+l*E,s[6]=a*p+o*x+l*C,s[1]=c*_+h*v+u*T,s[4]=c*m+h*M+u*E,s[7]=c*p+h*x+u*C,s[2]=d*_+f*v+g*T,s[5]=d*m+f*M+g*E,s[8]=d*p+f*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new Bt;function Ih(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function vs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function zd(){const r=vs("canvas");return r.style.display="block",r}const El={};function xs(r){r in El||(El[r]=!0,console.warn(r))}function Bd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Tl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){const r={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ee&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gn?Er:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return xs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return xs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[qi]:{primaries:t,whitePoint:n,transfer:Er,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),r}const Kt=Hd();function Ln(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Hi(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let xi;class Vd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xi===void 0&&(xi=vs("canvas")),xi.width=t.width,xi.height=t.height;const i=xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Ln(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gd=0;class qo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push($r(i[a].image)):s.push($r(i[a]))}else s=$r(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function $r(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Vd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wd=0;const jr=new A;class Le extends $i{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=hi,i=hi,s=dn,a=ui,o=fn,l=yn,c=Le.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=qn(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jr).x}get height(){return this.source.getSize(jr).y}get depth(){return this.source.getSize(jr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=wh;Le.DEFAULT_ANISOTROPY=1;class $t{constructor(t=0,e=0,n=0,i=1){$t.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(f+1)/2,T=(p+1)/2,E=(h+d)/4,C=(u+_)/4,L=(g+m)/4;return M>x&&M>T?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=E/n,s=C/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=E/i,s=L/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=C/s,i=L/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xd extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Le(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new qo(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uh extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=qe,this.minFilter=qe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $n{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,cn):cn.fromBufferAttribute(s,a),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Ls.subVectors(this.max,Ji),Mi.subVectors(t.a,Ji),yi.subVectors(t.b,Ji),Si.subVectors(t.c,Ji),Fn.subVectors(yi,Mi),Nn.subVectors(Si,yi),Jn.subVectors(Mi,Si);let e=[0,-Fn.z,Fn.y,0,-Nn.z,Nn.y,0,-Jn.z,Jn.y,Fn.z,0,-Fn.x,Nn.z,0,-Nn.x,Jn.z,0,-Jn.x,-Fn.y,Fn.x,0,-Nn.y,Nn.x,0,-Jn.y,Jn.x,0];return!Kr(e,Mi,yi,Si,Ls)||(e=[1,0,0,0,1,0,0,0,1],!Kr(e,Mi,yi,Si,Ls))?!1:(Ds.crossVectors(Fn,Nn),e=[Ds.x,Ds.y,Ds.z],Kr(e,Mi,yi,Si,Ls))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const wn=[new A,new A,new A,new A,new A,new A,new A,new A],cn=new A,Ps=new $n,Mi=new A,yi=new A,Si=new A,Fn=new A,Nn=new A,Jn=new A,Ji=new A,Ls=new A,Ds=new A,Qn=new A;function Kr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Qn.fromArray(r,s);const o=i.x*Math.abs(Qn.x)+i.y*Math.abs(Qn.y)+i.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yd=new $n,Qi=new A,Zr=new A;class jn{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(Zr)),this.expandByPoint(Qi.copy(t.center).sub(Zr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bn=new A,Jr=new A,Is=new A,On=new A,Qr=new A,Us=new A,ta=new A;class Fr{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jr.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Jr);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Is),o=On.dot(this.direction),l=-On.dot(Is),c=On.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Jr).addScaledVector(Is,d),f}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const n=bn.dot(this.direction),i=bn.dot(bn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,i,s){Qr.subVectors(e,t),Us.subVectors(n,t),ta.crossVectors(Qr,Us);let a=this.direction.dot(ta),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,t);const l=o*this.direction.dot(Us.crossVectors(On,Us));if(l<0)return null;const c=o*this.direction.dot(Qr.cross(On));if(c<0||l+c>a)return null;const h=-o*On.dot(ta);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/wi.setFromMatrixColumn(t,0).length(),s=1/wi.setFromMatrixColumn(t,1).length(),a=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,jd)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),kn.crossVectors(n,je),kn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),kn.crossVectors(n,je)),kn.normalize(),Fs.crossVectors(je,kn),i[0]=kn.x,i[4]=Fs.x,i[8]=je.x,i[1]=kn.y,i[5]=Fs.y,i[9]=je.y,i[2]=kn.z,i[6]=Fs.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],M=n[7],x=n[11],T=n[15],E=i[0],C=i[4],L=i[8],S=i[12],w=i[1],D=i[5],N=i[9],B=i[13],W=i[2],q=i[6],H=i[10],nt=i[14],X=i[3],lt=i[7],dt=i[11],Tt=i[15];return s[0]=a*E+o*w+l*W+c*X,s[4]=a*C+o*D+l*q+c*lt,s[8]=a*L+o*N+l*H+c*dt,s[12]=a*S+o*B+l*nt+c*Tt,s[1]=h*E+u*w+d*W+f*X,s[5]=h*C+u*D+d*q+f*lt,s[9]=h*L+u*N+d*H+f*dt,s[13]=h*S+u*B+d*nt+f*Tt,s[2]=g*E+_*w+m*W+p*X,s[6]=g*C+_*D+m*q+p*lt,s[10]=g*L+_*N+m*H+p*dt,s[14]=g*S+_*B+m*nt+p*Tt,s[3]=v*E+M*w+x*W+T*X,s[7]=v*C+M*D+x*q+T*lt,s[11]=v*L+M*N+x*H+T*dt,s[15]=v*S+M*B+x*nt+T*Tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,M=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,T=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,E=e*v+n*M+i*x+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=v*C,t[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*C,t[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*p+n*l*p)*C,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*C,t[4]=M*C,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*C,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*C,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*C,t[8]=x*C,t[9]=(g*u*s-h*_*s-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*p+e*o*p)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*C,t[12]=T*C,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,_=a*h,m=a*u,p=o*u,v=l*c,M=l*h,x=l*u,T=n.x,E=n.y,C=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+x)*T,i[2]=(g-M)*T,i[3]=0,i[4]=(f-x)*E,i[5]=(1-(d+p))*E,i[6]=(m+v)*E,i[7]=0,i[8]=(g+M)*C,i[9]=(m-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=wi.set(i[0],i[1],i[2]).length();const a=wi.set(i[4],i[5],i[6]).length(),o=wi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],hn.copy(this);const c=1/s,h=1/a,u=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Mn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Mn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Tr)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Mn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Mn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Tr)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const wi=new A,hn=new Dt,$d=new A(0,0,0),jd=new A(1,1,1),kn=new A,Fs=new A,je=new A,Rl=new Dt,Cl=new Je;class Oe{constructor(t=0,e=0,n=0,i=Oe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oe.DEFAULT_ORDER="XYZ";class Yo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kd=0;const Pl=new A,bi=new Je,En=new Dt,Ns=new A,ts=new A,Zd=new A,Jd=new Je,Ll=new A(1,0,0),Dl=new A(0,1,0),Il=new A(0,0,1),Ul={type:"added"},Qd={type:"removed"},Ei={type:"childadded",child:null},ea={type:"childremoved",child:null};class _e extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new A,e=new Oe,n=new Je,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Bt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(ts,Ns,this.up):En.lookAt(Ns,ts,this.up),this.quaternion.setFromRotationMatrix(En),i&&(En.extractRotation(i.matrixWorld),bi.setFromRotationMatrix(En),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}_e.DEFAULT_UP=new A(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new A,Tn=new A,na=new A,An=new A,Ti=new A,Ai=new A,Fl=new A,ia=new A,sa=new A,ra=new A,aa=new $t,oa=new $t,la=new $t;class ln{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),Tn.subVectors(n,e),na.subVectors(t,e);const a=un.dot(un),o=un.dot(Tn),l=un.dot(na),c=Tn.dot(Tn),h=Tn.dot(na),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return aa.setScalar(0),oa.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(aa,s.x),a.addScaledVector(oa,s.y),a.addScaledVector(la,s.z),a}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Tn.subVectors(t,e),un.cross(Tn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),un.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;Ti.subVectors(i,n),Ai.subVectors(s,n),ia.subVectors(t,n);const l=Ti.dot(ia),c=Ai.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,i);const h=Ti.dot(sa),u=Ai.dot(sa);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ti,a);ra.subVectors(t,s);const f=Ti.dot(ra),g=Ai.dot(ra);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ai,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Fl.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Fl,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Ti,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ca(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Pt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=kd(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=ca(a,s,t+1/3),this.g=ca(a,s,t),this.b=ca(a,s,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=Se){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Kt.workingToColorSpace(Ue.copy(this),t),Math.round(Xt(Ue.r*255,0,255))*65536+Math.round(Xt(Ue.g*255,0,255))*256+Math.round(Xt(Ue.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ue.copy(this),e);const n=Ue.r,i=Ue.g,s=Ue.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=Se){Kt.workingToColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,i=Ue.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Os);const n=Xr(zn.h,Os.h,e),i=Xr(zn.s,Os.s,e),s=Xr(zn.l,Os.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Pt;Pt.NAMES=Fh;let tf=0;class mi extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Bi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ba,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qe extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new A,ks=new It;let ef=0;class ae{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==To&&(t.usage=this.usage),t}}class Nh extends ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oh extends ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class qt extends ae{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nf=0;const rn=new Dt,ha=new _e,Ri=new A,Ke=new $n,es=new $n,Te=new A;class le extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?Oh:Nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Bt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];Ke.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ke.min,es.min),Ke.expandByPoint(Te),Te.addVectors(Ke.max,es.max),Ke.expandByPoint(Te)):(Ke.expandByPoint(es.min),Ke.expandByPoint(es.max))}Ke.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Te.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Te.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(t,c),Te.add(Ri)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ae(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new A,l[L]=new A;const c=new A,h=new A,u=new A,d=new It,f=new It,g=new It,_=new A,m=new A;function p(L,S,w){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(_),o[S].add(_),o[w].add(_),l[L].add(m),l[S].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,S=v.length;L<S;++L){const w=v[L],D=w.start,N=w.count;for(let B=D,W=D+N;B<W;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new A,x=new A,T=new A,E=new A;function C(L){T.fromBufferAttribute(i,L),E.copy(T);const S=o[L];M.copy(S),M.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(E,S);const D=x.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,D)}for(let L=0,S=v.length;L<S;++L){const w=v[L],D=w.start,N=w.count;for(let B=D,W=D+N;B<W;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new Dt,ti=new Fr,zs=new jn,Ol=new A,Bs=new A,Hs=new A,Vs=new A,ua=new A,Gs=new A,kl=new A,Ws=new A;class oe extends _e{constructor(t=new le,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Gs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(ua.fromBufferAttribute(u,t),a?Gs.addScaledVector(ua,h):Gs.addScaledVector(ua.sub(e),h))}e.add(Gs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),ti.copy(t.ray).recast(t.near),!(zs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(zs,Ol)===null||ti.origin.distanceToSquared(Ol)>(t.far-t.near)**2))&&(Nl.copy(s).invert(),ti.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=M;x<T;x+=3){const E=o.getX(x),C=o.getX(x+1),L=o.getX(x+2);i=Xs(this,p,t,n,c,h,u,E,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);i=Xs(this,a,t,n,c,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,T=M;x<T;x+=3){const E=x,C=x+1,L=x+2;i=Xs(this,p,t,n,c,h,u,E,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,M=m+1,x=m+2;i=Xs(this,a,t,n,c,h,u,v,M,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function sf(r,t,e,n,i,s,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===Yn,o),l===null)return null;Ws.copy(o),Ws.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Ws);return c<e.near||c>e.far?null:{distance:c,point:Ws.clone(),object:r}}function Xs(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Bs),r.getVertexPosition(l,Hs),r.getVertexPosition(c,Vs);const h=sf(r,t,e,n,Bs,Hs,Vs,kl);if(h){const u=new A;ln.getBarycoord(kl,Bs,Hs,Vs,u),i&&(h.uv=ln.getInterpolatedAttribute(i,o,l,c,u,new It)),s&&(h.uv1=ln.getInterpolatedAttribute(s,o,l,c,u,new It)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};ln.getNormal(Bs,Hs,Vs,d.normal),h.face=d,h.barycoord=u}return h}class Fe extends le{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function g(_,m,p,v,M,x,T,E,C,L,S){const w=x/C,D=T/L,N=x/2,B=T/2,W=E/2,q=C+1,H=L+1;let nt=0,X=0;const lt=new A;for(let dt=0;dt<H;dt++){const Tt=dt*D-B;for(let Gt=0;Gt<q;Gt++){const se=Gt*w-N;lt[_]=se*v,lt[m]=Tt*M,lt[p]=W,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Gt/C),u.push(1-dt/L),nt+=1}}for(let dt=0;dt<L;dt++)for(let Tt=0;Tt<C;Tt++){const Gt=d+Tt+q*dt,se=d+Tt+q*(dt+1),de=d+(Tt+1)+q*(dt+1),Jt=d+(Tt+1)+q*dt;l.push(Gt,se,Jt),l.push(se,de,Jt),X+=6}o.addGroup(f,X,S),f+=X,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(r){const t={};for(let e=0;e<r.length;e++){const n=Yi(r[e]);for(const i in n)t[i]=n[i]}return t}function rf(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function kh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const af={clone:Yi,merge:He};var of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zh extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bn=new A,zl=new It,Bl=new It;class Ze extends zh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Bl),e.subVectors(Bl,zl)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class cf extends _e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Ci,Pi,t,e);i.layers=this.layers,this.add(i);const s=new Ze(Ci,Pi,t,e);s.layers=this.layers,this.add(s);const a=new Ze(Ci,Pi,t,e);a.layers=this.layers,this.add(a);const o=new Ze(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const l=new Ze(Ci,Pi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Ci,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bh extends Le{constructor(t=[],e=Gi,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class hf extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Bh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),s=new en({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Wn});s.uniforms.tEquirect.value=e;const a=new oe(i,s),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=dn),new cf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class di extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uf={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $o{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pt(t),this.density=e}clone(){return new $o(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class df extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ff{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=To,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new A;class Ar{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hh extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Li;const ns=new A,Di=new A,Ii=new A,Ui=new It,is=new It,Vh=new Dt,qs=new A,ss=new A,Ys=new A,Hl=new It,fa=new It,Vl=new It;class pf extends _e{constructor(t=new Hh){if(super(),this.isSprite=!0,this.type="Sprite",Li===void 0){Li=new le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ff(e,5);Li.setIndex([0,1,2,0,2,3]),Li.setAttribute("position",new Ar(n,3,0,!1)),Li.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Li,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Di.setFromMatrixScale(this.matrixWorld),Vh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ii.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Di.multiplyScalar(-Ii.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;$s(qs.set(-.5,-.5,0),Ii,a,Di,i,s),$s(ss.set(.5,-.5,0),Ii,a,Di,i,s),$s(Ys.set(.5,.5,0),Ii,a,Di,i,s),Hl.set(0,0),fa.set(1,0),Vl.set(1,1);let o=t.ray.intersectTriangle(qs,ss,Ys,!1,ns);if(o===null&&($s(ss.set(-.5,.5,0),Ii,a,Di,i,s),fa.set(0,1),o=t.ray.intersectTriangle(qs,Ys,ss,!1,ns),o===null))return;const l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:ln.getInterpolation(ns,qs,ss,Ys,Hl,fa,Vl,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $s(r,t,e,n,i,s){Ui.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(is.x=s*Ui.x-i*Ui.y,is.y=i*Ui.x+s*Ui.y):is.copy(Ui),r.copy(t),r.x+=is.x,r.y+=is.y,r.applyMatrix4(Vh)}class jo extends Le{constructor(t=null,e=1,n=1,i,s,a,o,l,c=qe,h=qe,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn extends ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Fi=new Dt,Gl=new Dt,js=[],Wl=new $n,mf=new Dt,rs=new oe,as=new jn;class Ne extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),Wl.copy(t.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fi),as.copy(t.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Fi),Gl.multiplyMatrices(n,Fi),rs.matrixWorld=Gl,rs.raycast(t,js);for(let a=0,o=js.length;a<o;a++){const l=js[a];l.instanceId=s,l.object=this,e.push(l)}js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(i*this.count),i,this.count,Ur,xn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pa=new A,gf=new A,_f=new Bt;class ri{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=pa.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_f.getNormalMatrix(t),i=this.coplanarPoint(pa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new jn,vf=new It(.5,.5),Ks=new A;class Nr{constructor(t=new ri,e=new ri,n=new ri,i=new ri,s=new ri,a=new ri){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],v=s[12],M=s[13],x=s[14],T=s[15];if(i[0].setComponents(c-a,f-h,p-g,T-v).normalize(),i[1].setComponents(c+a,f+h,p+g,T+v).normalize(),i[2].setComponents(c+o,f+u,p+_,T+M).normalize(),i[3].setComponents(c-o,f-u,p-_,T-M).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,f-d,p-m,T-x).normalize();else if(i[4].setComponents(c-l,f-d,p-m,T-x).normalize(),e===Mn)i[5].setComponents(c+l,f+d,p+m,T+x).normalize();else if(e===Tr)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);const e=vf.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ks.x=i.normal.x>0?t.max.x:t.min.x,Ks.y=i.normal.y>0?t.max.y:t.min.y,Ks.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xf extends mi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Rr=new A,Cr=new A,Xl=new Dt,os=new Fr,Zs=new jn,ma=new A,ql=new A;class Mf extends _e{constructor(t=new le,e=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Rr.fromBufferAttribute(e,i-1),Cr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Rr.distanceTo(Cr);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(i),Zs.radius+=s,t.ray.intersectsSphere(Zs)===!1)return;Xl.copy(i).invert(),os.copy(t.ray).applyMatrix4(Xl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),M=Js(this,t,os,l,p,v,_);M&&e.push(M)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Js(this,t,os,l,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=c){const p=Js(this,t,os,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Js(this,t,os,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Js(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(Rr.fromBufferAttribute(o,i),Cr.fromBufferAttribute(o,s),e.distanceSqToSegment(Rr,Cr,ma,ql)>n)return;ma.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(ma);if(!(c<t.near||c>t.far))return{distance:c,point:ql.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Yl=new A,$l=new A;class yf extends Mf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Yl.fromBufferAttribute(e,i),$l.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yl.distanceTo($l);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class In extends Le{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gh extends Le{constructor(t,e,n=fi,i,s,a,o=qe,l=qe,c,h=gs,u=1){if(h!==gs&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wh extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ko extends le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new A,h=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ko(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ys extends le{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function v(){const x=new A,T=new A;let E=0;const C=(e-t)/n;for(let L=0;L<=s;L++){const S=[],w=L/s,D=w*(e-t)+t;for(let N=0;N<=i;N++){const B=N/i,W=B*l+o,q=Math.sin(W),H=Math.cos(W);T.x=D*q,T.y=-w*n+m,T.z=D*H,u.push(T.x,T.y,T.z),x.set(q,C,H).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-w),S.push(g++)}_.push(S)}for(let L=0;L<i;L++)for(let S=0;S<s;S++){const w=_[S][L],D=_[S+1][L],N=_[S+1][L+1],B=_[S][L+1];(t>0||S!==0)&&(h.push(w,D,B),E+=3),(e>0||S!==s-1)&&(h.push(D,N,B),E+=3)}c.addGroup(p,E,0),p+=E}function M(x){const T=g,E=new It,C=new A;let L=0;const S=x===!0?t:e,w=x===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const D=g;for(let N=0;N<=i;N++){const W=N/i*l+o,q=Math.cos(W),H=Math.sin(W);C.x=S*H,C.y=m*w,C.z=S*q,u.push(C.x,C.y,C.z),d.push(0,w,0),E.x=q*.5+.5,E.y=H*.5*w+.5,f.push(E.x,E.y),g++}for(let N=0;N<i;N++){const B=T+N,W=D+N;x===!0?h.push(W,W+1,B):h.push(W+1,W,B),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ys(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zo extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(s.slice(),3)),this.setAttribute("uv",new qt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new A,x=new A,T=new A;for(let E=0;E<e.length;E+=3)f(e[E+0],M),f(e[E+1],x),f(e[E+2],T),l(M,x,T,v)}function l(v,M,x,T){const E=T+1,C=[];for(let L=0;L<=E;L++){C[L]=[];const S=v.clone().lerp(x,L/E),w=M.clone().lerp(x,L/E),D=E-L;for(let N=0;N<=D;N++)N===0&&L===E?C[L][N]=S:C[L][N]=S.clone().lerp(w,N/D)}for(let L=0;L<E;L++)for(let S=0;S<2*(E-L)-1;S++){const w=Math.floor(S/2);S%2===0?(d(C[L][w+1]),d(C[L+1][w]),d(C[L][w])):(d(C[L][w+1]),d(C[L+1][w+1]),d(C[L+1][w]))}}function c(v){const M=new A;for(let x=0;x<s.length;x+=3)M.x=s[x+0],M.y=s[x+1],M.z=s[x+2],M.normalize().multiplyScalar(v),s[x+0]=M.x,s[x+1]=M.y,s[x+2]=M.z}function h(){const v=new A;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const x=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const M=a[v+0],x=a[v+2],T=a[v+4],E=Math.max(M,x,T),C=Math.min(M,x,T);E>.9&&C<.1&&(M<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,M){const x=v*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const v=new A,M=new A,x=new A,T=new A,E=new It,C=new It,L=new It;for(let S=0,w=0;S<s.length;S+=9,w+=6){v.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),E.set(a[w+0],a[w+1]),C.set(a[w+2],a[w+3]),L.set(a[w+4],a[w+5]),T.copy(v).add(M).add(x).divideScalar(3);const D=m(T);_(E,w+0,v,D),_(C,w+2,M,D),_(L,w+4,x,D)}}function _(v,M,x,T){T<0&&v.x===1&&(a[M]=v.x-1),x.x===0&&x.z===0&&(a[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zo(t.vertices,t.indices,t.radius,t.details)}}class Jo extends Zo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class tn extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let M=0;M<c;M++){const x=M*u-s;g.push(x,-v,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const M=v+c*p,x=v+c*(p+1),T=v+1+c*(p+1),E=v+1+c*p;f.push(M,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ss extends le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new A,d=new A,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],M=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(E+x,1-M),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const M=h[p][v+1],x=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||a>0)&&f.push(M,x,E),(p!==n-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Re extends mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sf extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wf extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ga={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class bf{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Ef=new bf;class Qo{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ni=new WeakMap;class Tf extends Qo{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=ga.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Ni.get(a);u===void 0&&(u=[],Ni.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=vs("img");function l(){h(),e&&e(this);const u=Ni.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}Ni.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),ga.remove(`image:${t}`);const d=Ni.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}Ni.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ga.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Af extends Qo{constructor(t){super(t)}load(t,e,n,i){const s=new Le,a=new Tf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class Or extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rf extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new Dt,jl=new A,Kl=new A;class Xh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(jl),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zl=new Dt,ls=new A,va=new A;class Cf extends Xh{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ls.setFromMatrixPosition(t.matrixWorld),n.position.copy(ls),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-ls.x,-ls.y,-ls.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl,n.coordinateSystem,n.reversedDepth)}}class Jl extends Or{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qh extends zh{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pf extends Xh{constructor(){super(new qh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lf extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new Pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Df extends Or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Yh extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class If extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ql=new Dt;class $h{constructor(t,e,n=0,i=1/0){this.ray=new Fr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ql.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ql),this}intersectObject(t,e=!0,n=[]){return Ro(t,this,n,e),n.sort(tc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Ro(t[i],this,n,e);return n.sort(tc),n}}function tc(r,t){return r.distance-t.distance}function Ro(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)Ro(s[a],t,e,!0)}}function ec(r,t,e,n){const i=Uf(n);switch(e){case Rh:return r*t;case Ur:return r*t/i.components*i.byteLength;case Go:return r*t/i.components*i.byteLength;case Ph:return r*t*2/i.components*i.byteLength;case Wo:return r*t*2/i.components*i.byteLength;case Ch:return r*t*3/i.components*i.byteLength;case fn:return r*t*4/i.components*i.byteLength;case Xo:return r*t*4/i.components*i.byteLength;case gr:case _r:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case vr:case xr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ja:case to:return Math.max(r,16)*Math.max(t,8)/4;case Za:case Qa:return Math.max(r,8)*Math.max(t,8)/2;case eo:case no:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ao:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case oo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case lo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case co:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ho:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case uo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case fo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case po:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case mo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case go:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case vo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case xo:case Mo:case yo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case So:case wo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case bo:case Eo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uf(r){switch(r){case yn:case bh:return{byteLength:1,components:1};case ps:case Eh:case Ms:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case fi:case Bo:case xn:return{byteLength:4,components:1};case Th:case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jh(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Ff(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Fp=`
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Nf,alphahash_pars_fragment:Of,alphamap_fragment:kf,alphamap_pars_fragment:zf,alphatest_fragment:Bf,alphatest_pars_fragment:Hf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:$f,iridescence_fragment:jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:vp,fog_vertex:xp,fog_pars_vertex:Mp,fog_fragment:yp,fog_pars_fragment:Sp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:bp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Up,lights_fragment_begin:Fp,lights_fragment_maps:Np,lights_fragment_end:Op,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Hp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:$p,morphcolor_vertex:jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Jp,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:vm,shadowmap_vertex:xm,shadowmask_pars_fragment:Mm,skinbase_vertex:ym,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:bm,specularmap_fragment:Em,specularmap_pars_fragment:Tm,tonemapping_fragment:Am,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:Im,worldpos_vertex:Um,background_vert:Fm,background_frag:Nm,backgroundCube_vert:Om,backgroundCube_frag:km,cube_vert:zm,cube_frag:Bm,depth_vert:Hm,depth_frag:Vm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:$m,meshbasic_vert:jm,meshbasic_frag:Km,meshlambert_vert:Zm,meshlambert_frag:Jm,meshmatcap_vert:Qm,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:a0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:d0,sprite_vert:f0,sprite_frag:p0},ot={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},_n={basic:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:He([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:He([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:He([ot.points,ot.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:He([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:He([ot.common,ot.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:He([ot.sprite,ot.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:He([ot.common,ot.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:He([ot.lights,ot.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};_n.physical={uniforms:He([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Qs={r:0,b:0,g:0},ni=new Oe,m0=new Dt;function g0(r,t,e,n,i,s,a){const o=new Pt(0);let l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const T=g(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ir)?(h===void 0&&(h=new oe(new Fe(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Yi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ni.copy(x.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(ni)),h.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ee,(u!==T||d!==T.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new oe(new tn(2,2),new en({name:"BackgroundMaterial",uniforms:Yi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(T.colorSpace)!==ee,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Qs,kh(r)),n.buffers.color.setClear(Qs.r,Qs.g,Qs.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:m,dispose:v}}function _0(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(w,D,N,B,W){let q=!1;const H=u(B,N,D);s!==H&&(s=H,c(s.object)),q=f(w,B,N,W),q&&g(w,B,N,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(w,D,N,B),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,D,N){const B=N.wireframe===!0;let W=n[w.id];W===void 0&&(W={},n[w.id]=W);let q=W[D.id];q===void 0&&(q={},W[D.id]=q);let H=q[B];return H===void 0&&(H=d(l()),q[B]=H),H}function d(w){const D=[],N=[],B=[];for(let W=0;W<e;W++)D[W]=0,N[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,D,N,B){const W=s.attributes,q=D.attributes;let H=0;const nt=N.getAttributes();for(const X in nt)if(nt[X].location>=0){const dt=W[X];let Tt=q[X];if(Tt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Tt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Tt=w.instanceColor)),dt===void 0||dt.attribute!==Tt||Tt&&dt.data!==Tt.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function g(w,D,N,B){const W={},q=D.attributes;let H=0;const nt=N.getAttributes();for(const X in nt)if(nt[X].location>=0){let dt=q[X];dt===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(dt=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(dt=w.instanceColor));const Tt={};Tt.attribute=dt,dt&&dt.data&&(Tt.data=dt.data),W[X]=Tt,H++}s.attributes=W,s.attributesNum=H,s.index=B}function _(){const w=s.newAttributes;for(let D=0,N=w.length;D<N;D++)w[D]=0}function m(w){p(w,0)}function p(w,D){const N=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;N[w]=1,B[w]===0&&(r.enableVertexAttribArray(w),B[w]=1),W[w]!==D&&(r.vertexAttribDivisor(w,D),W[w]=D)}function v(){const w=s.newAttributes,D=s.enabledAttributes;for(let N=0,B=D.length;N<B;N++)D[N]!==w[N]&&(r.disableVertexAttribArray(N),D[N]=0)}function M(w,D,N,B,W,q,H){H===!0?r.vertexAttribIPointer(w,D,N,W,q):r.vertexAttribPointer(w,D,N,B,W,q)}function x(w,D,N,B){_();const W=B.attributes,q=N.getAttributes(),H=D.defaultAttributeValues;for(const nt in q){const X=q[nt];if(X.location>=0){let lt=W[nt];if(lt===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),lt!==void 0){const dt=lt.normalized,Tt=lt.itemSize,Gt=t.get(lt);if(Gt===void 0)continue;const se=Gt.buffer,de=Gt.type,Jt=Gt.bytesPerElement,j=de===r.INT||de===r.UNSIGNED_INT||lt.gpuType===Bo;if(lt.isInterleavedBufferAttribute){const J=lt.data,mt=J.stride,Nt=lt.offset;if(J.isInstancedInterleavedBuffer){for(let Et=0;Et<X.locationSize;Et++)p(X.location+Et,J.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Et=0;Et<X.locationSize;Et++)m(X.location+Et);r.bindBuffer(r.ARRAY_BUFFER,se);for(let Et=0;Et<X.locationSize;Et++)M(X.location+Et,Tt/X.locationSize,de,dt,mt*Jt,(Nt+Tt/X.locationSize*Et)*Jt,j)}else{if(lt.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)p(X.location+J,lt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let J=0;J<X.locationSize;J++)m(X.location+J);r.bindBuffer(r.ARRAY_BUFFER,se);for(let J=0;J<X.locationSize;J++)M(X.location+J,Tt/X.locationSize,de,dt,Tt*Jt,Tt/X.locationSize*J*Jt,j)}}else if(H!==void 0){const dt=H[nt];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(X.location,dt);break;case 3:r.vertexAttrib3fv(X.location,dt);break;case 4:r.vertexAttrib4fv(X.location,dt);break;default:r.vertexAttrib1fv(X.location,dt)}}}}v()}function T(){L();for(const w in n){const D=n[w];for(const N in D){const B=D[N];for(const W in B)h(B[W].object),delete B[W];delete D[N]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const N in D){const B=D[N];for(const W in B)h(B[W].object),delete B[W];delete D[N]}delete n[w.id]}function C(w){for(const D in n){const N=n[D];if(N[w.id]===void 0)continue;const B=N[w.id];for(const W in B)h(B[W].object),delete B[W];delete N[w.id]}}function L(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function v0(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x0(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==fn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==yn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==xn&&!L)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function M0(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new ri,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:n,M=v*4;let x=p.clippingState||null;l.value=x,x=h(g,d,M,f);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==_;++M,x+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function y0(r){let t=new WeakMap;function e(a,o){return o===$a?a.mapping=Gi:o===ja&&(a.mapping=Wi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===$a||o===ja)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new hf(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const zi=4,nc=[.125,.215,.35,.446,.526,.582],ci=20,xa=new qh,ic=new Pt;let Ma=null,ya=0,Sa=0,wa=!1;const ai=(1+Math.sqrt(5))/2,Oi=1/ai,sc=[new A(-ai,Oi,0),new A(ai,Oi,0),new A(-Oi,0,ai),new A(Oi,0,ai),new A(0,ai,-Oi),new A(0,ai,Oi),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],S0=new A;class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=S0}=s;Ma=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ma,ya,Sa),this._renderer.xr.enabled=wa,t.scissorTest=!1,tr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Wi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ma=this._renderer.getRenderTarget(),ya=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ms,format:fn,colorSpace:qi,depthBuffer:!1},i=ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(s)),this._blurMaterial=b0(s,t,e)}return i}_compileMaterial(t){const e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,xa)}_sceneToCubeUV(t,e,n,i,s){const l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ic),u.toneMapping=Xn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Qe({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),m=new oe(new Fe,_);let p=!1;const v=t.background;v?v.isColor&&(_.color.copy(v),t.background=null,p=!0):(_.color.copy(ic),p=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[M],s.y,s.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[M]));const T=this._cubeSize;tr(i,x*T,M>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Wi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new oe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;tr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,xa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sc[(i-s-1)%sc.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new oe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ci-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):ci;m>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let v=0;for(let C=0;C<ci;++C){const L=C/_,S=Math.exp(-L*L/2);p.push(S),C===0?v+=S:C<m&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const x=this._sizeLods[i],T=3*x*(i>M-zi?i-M+zi:0),E=4*(this._cubeSize-x);tr(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,xa)}}function w0(r){const t=[],e=[],n=[];let i=r;const s=r-zi+1+nc.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-zi?l=nc[a-r+zi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const C=E%3*2/3-1,L=E>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];v.set(S,_*g*E),M.set(d,m*g*E);const w=[E,E,E,E,E,E];x.set(w,p*g*E)}const T=new le;T.setAttribute("position",new ae(v,_)),T.setAttribute("uv",new ae(M,m)),T.setAttribute("faceIndex",new ae(x,p)),t.push(T),i>zi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ac(r,t,e){const n=new pi(r,t,e);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function tr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function b0(r,t,e){const n=new Float32Array(ci),i=new A(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function oc(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function lc(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}function E0(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===$a||l===ja,h=l===Gi||l===Wi;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new rc(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new rc(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function T0(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function A0(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let M=0,x=v.length;M<x;M+=3){const T=v[M+0],E=v[M+1],C=v[M+2];d.push(T,E,E,C,C,T)}}else if(g!==void 0){const v=g.array;_=g.version;for(let M=0,x=v.length/3-1;M<x;M+=3){const T=M+0,E=M+1,C=M+2;d.push(T,E,E,C,C,T)}}else return;const m=new(Ih(d)?Oh:Nh)(d,1);m.version=_;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function R0(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function C0(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function P0(r,t,e){const n=new WeakMap,i=new $t;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let x=o.attributes.position.count*M,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const E=new Float32Array(x*T*4*u),C=new Uh(E,x,T,u);C.type=xn,C.needsUpdate=!0;const L=M*4;for(let w=0;w<u;w++){const D=m[w],N=p[w],B=v[w],W=x*T*4*w;for(let q=0;q<D.count;q++){const H=q*L;f===!0&&(i.fromBufferAttribute(D,q),E[W+H+0]=i.x,E[W+H+1]=i.y,E[W+H+2]=i.z,E[W+H+3]=0),g===!0&&(i.fromBufferAttribute(N,q),E[W+H+4]=i.x,E[W+H+5]=i.y,E[W+H+6]=i.z,E[W+H+7]=0),_===!0&&(i.fromBufferAttribute(B,q),E[W+H+8]=i.x,E[W+H+9]=i.y,E[W+H+10]=i.z,E[W+H+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new It(x,T)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function L0(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const Kh=new Le,cc=new Gh(1,1),Zh=new Uh,Jh=new qd,Qh=new Bh,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function ji(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=hc[i];if(s===void 0&&(s=new Float32Array(i),hc[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function be(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function kr(r,t){let e=uc[t];e===void 0&&(e=new Int32Array(t),uc[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function D0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function I0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),be(e,t)}}function U0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),be(e,t)}}function F0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),be(e,t)}}function N0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;pc.set(n),r.uniformMatrix2fv(this.addr,!1,pc),be(e,n)}}function O0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;fc.set(n),r.uniformMatrix3fv(this.addr,!1,fc),be(e,n)}}function k0(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;dc.set(n),r.uniformMatrix4fv(this.addr,!1,dc),be(e,n)}}function z0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function B0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),be(e,t)}}function H0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),be(e,t)}}function V0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),be(e,t)}}function G0(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function W0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),be(e,t)}}function X0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),be(e,t)}}function q0(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),be(e,t)}}function Y0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(cc.compareFunction=Dh,s=cc):s=Kh,e.setTexture2D(t||s,i)}function $0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Jh,i)}function j0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qh,i)}function K0(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Zh,i)}function Z0(r){switch(r){case 5126:return D0;case 35664:return I0;case 35665:return U0;case 35666:return F0;case 35674:return N0;case 35675:return O0;case 35676:return k0;case 5124:case 35670:return z0;case 35667:case 35671:return B0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return K0}}function J0(r,t){r.uniform1fv(this.addr,t)}function Q0(r,t){const e=ji(t,this.size,2);r.uniform2fv(this.addr,e)}function tg(r,t){const e=ji(t,this.size,3);r.uniform3fv(this.addr,e)}function eg(r,t){const e=ji(t,this.size,4);r.uniform4fv(this.addr,e)}function ng(r,t){const e=ji(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ig(r,t){const e=ji(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function sg(r,t){const e=ji(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function rg(r,t){r.uniform1iv(this.addr,t)}function ag(r,t){r.uniform2iv(this.addr,t)}function og(r,t){r.uniform3iv(this.addr,t)}function lg(r,t){r.uniform4iv(this.addr,t)}function cg(r,t){r.uniform1uiv(this.addr,t)}function hg(r,t){r.uniform2uiv(this.addr,t)}function ug(r,t){r.uniform3uiv(this.addr,t)}function dg(r,t){r.uniform4uiv(this.addr,t)}function fg(r,t,e){const n=this.cache,i=t.length,s=kr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Kh,s[a])}function pg(r,t,e){const n=this.cache,i=t.length,s=kr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Jh,s[a])}function mg(r,t,e){const n=this.cache,i=t.length,s=kr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Qh,s[a])}function gg(r,t,e){const n=this.cache,i=t.length,s=kr(e,i);we(n,s)||(r.uniform1iv(this.addr,s),be(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Zh,s[a])}function _g(r){switch(r){case 5126:return J0;case 35664:return Q0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}class vg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z0(e.type)}}class xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}}class Mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function mc(r,t){r.seq.push(t),r.map[t.id]=t}function yg(r,t,e){const n=r.name,i=n.length;for(ba.lastIndex=0;;){const s=ba.exec(n),a=ba.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){mc(e,c===void 0?new vg(o,r,t):new xg(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Mg(o),mc(e,u)),e=u}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);yg(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function gc(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Sg=37297;let wg=0;function bg(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _c=new Bt;function Eg(r){Kt._getMatrix(_c,Kt.workingColorSpace,r);const t=`mat3( ${_c.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case Er:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function vc(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+bg(r.getShaderSource(t),o)}else return s}function Tg(r,t){const e=Eg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ag(r,t){let e;switch(t){case Md:e="Linear";break;case yd:e="Reinhard";break;case Sd:e="Cineon";break;case wd:e="ACESFilmic";break;case Ed:e="AgX";break;case Td:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const er=new A;function Rg(){Kt.getLuminanceCoefficients(er);const r=er.x.toFixed(4),t=er.y.toFixed(4),e=er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function Pg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ds(r){return r!==""}function xc(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(r){return r.replace(Dg,Ug)}const Ig=new Map;function Ug(r,t){let e=Vt[t];if(e===void 0){const n=Ig.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Co(e)}const Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(r){return r.replace(Fg,Ng)}function Ng(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Sc(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Og(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===yh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function kg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Gi:case Wi:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function Bg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case zo:t="ENVMAP_BLENDING_MULTIPLY";break;case vd:t="ENVMAP_BLENDING_MIX";break;case xd:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vg(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Og(e),c=kg(e),h=zg(e),u=Bg(e),d=Hg(e),f=Cg(e),g=Pg(s),_=i.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(m=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[Sc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Rg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=Co(a),a=xc(a,e),a=Mc(a,e),o=Co(o),o=xc(o,e),o=Mc(o,e),a=yc(a),o=yc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=v+m+a,x=v+p+o,T=gc(i,i.VERTEX_SHADER,M),E=gc(i,i.FRAGMENT_SHADER,x);i.attachShader(_,T),i.attachShader(_,E),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(D){if(r.debug.checkShaderErrors){const N=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(T)||"",W=i.getShaderInfoLog(E)||"",q=N.trim(),H=B.trim(),nt=W.trim();let X=!0,lt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,T,E);else{const dt=vc(i,T,"vertex"),Tt=vc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+dt+`
`+Tt)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(H===""||nt==="")&&(lt=!1);lt&&(D.diagnostics={runnable:X,programLog:q,vertexShader:{log:H,prefix:m},fragmentShader:{log:nt,prefix:p}})}i.deleteShader(T),i.deleteShader(E),L=new Mr(i,_),S=Lg(i,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(_,Sg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}let Gg=0;class Wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xg(t),e.set(t,n)),n}}class Xg{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}}function qg(r,t,e,n,i,s,a){const o=new Yo,l=new Wg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,D,N,B){const W=N.fog,q=B.geometry,H=S.isMeshStandardMaterial?N.environment:null,nt=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),X=nt&&nt.mapping===Ir?nt.image.height:null,lt=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const dt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=dt!==void 0?dt.length:0;let Gt=0;q.morphAttributes.position!==void 0&&(Gt=1),q.morphAttributes.normal!==void 0&&(Gt=2),q.morphAttributes.color!==void 0&&(Gt=3);let se,de,Jt,j;if(lt){const Qt=_n[lt];se=Qt.vertexShader,de=Qt.fragmentShader}else se=S.vertexShader,de=S.fragmentShader,l.update(S),Jt=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);const J=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,Yt=!!S.map,De=!!S.matcap,I=!!nt,fe=!!S.aoMap,kt=!!S.lightMap,Ut=!!S.bumpMap,xt=!!S.normalMap,pe=!!S.displacementMap,Mt=!!S.emissiveMap,Ht=!!S.metalnessMap,Ee=!!S.roughnessMap,xe=S.anisotropy>0,P=S.clearcoat>0,y=S.dispersion>0,k=S.iridescence>0,$=S.sheen>0,Z=S.transmission>0,Y=xe&&!!S.anisotropyMap,bt=P&&!!S.clearcoatMap,rt=P&&!!S.clearcoatNormalMap,yt=P&&!!S.clearcoatRoughnessMap,St=k&&!!S.iridescenceMap,it=k&&!!S.iridescenceThicknessMap,ut=$&&!!S.sheenColorMap,Lt=$&&!!S.sheenRoughnessMap,wt=!!S.specularMap,ct=!!S.specularColorMap,zt=!!S.specularIntensityMap,U=Z&&!!S.transmissionMap,st=Z&&!!S.thicknessMap,at=!!S.gradientMap,pt=!!S.alphaMap,Q=S.alphaTest>0,K=!!S.alphaHash,vt=!!S.extensions;let Ot=Xn;S.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=r.toneMapping);const re={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:de,defines:S.defines,customVertexShaderID:Jt,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:qi,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:De,envMap:I,envMapMode:I&&nt.mapping,envMapCubeUVHeight:X,aoMap:fe,lightMap:kt,bumpMap:Ut,normalMap:xt,displacementMap:d&&pe,emissiveMap:Mt,normalMapObjectSpace:xt&&S.normalMapType===Pd,normalMapTangentSpace:xt&&S.normalMapType===Lh,metalnessMap:Ht,roughnessMap:Ee,anisotropy:xe,anisotropyMap:Y,clearcoat:P,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:yt,dispersion:y,iridescence:k,iridescenceMap:St,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ut,sheenRoughnessMap:Lt,specularMap:wt,specularColorMap:ct,specularIntensityMap:zt,transmission:Z,transmissionMap:U,thicknessMap:st,gradientMap:at,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:pt,alphaTest:Q,alphaHash:K,combine:S.combine,mapUv:Yt&&_(S.map.channel),aoMapUv:fe&&_(S.aoMap.channel),lightMapUv:kt&&_(S.lightMap.channel),bumpMapUv:Ut&&_(S.bumpMap.channel),normalMapUv:xt&&_(S.normalMap.channel),displacementMapUv:pe&&_(S.displacementMap.channel),emissiveMapUv:Mt&&_(S.emissiveMap.channel),metalnessMapUv:Ht&&_(S.metalnessMap.channel),roughnessMapUv:Ee&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:bt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(S.sheenRoughnessMap.channel),specularMapUv:wt&&_(S.specularMap.channel),specularColorMapUv:ct&&_(S.specularColorMap.channel),specularIntensityMapUv:zt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:st&&_(S.thicknessMap.channel),alphaMapUv:pt&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(xt||xe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Yt||pt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Gt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ee,decodeVideoTextureEmissive:Mt&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===Ge,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:vt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&S.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(v(w,S),M(w,S),w.push(r.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function M(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const w=g[S.type];let D;if(w){const N=_n[w];D=af.clone(N.uniforms)}else D=S.uniforms;return D}function T(S,w){let D;for(let N=0,B=h.length;N<B;N++){const W=h[N];if(W.cacheKey===w){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Vg(r,w,S,s),h.push(D)),D}function E(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:L}}function Yg(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function $g(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function wc(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function bc(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||$g),n.length>1&&n.sort(d||wc),i.length>1&&i.sort(d||wc)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function jg(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new bc,r.set(n,[a])):i>=s.length?(a=new bc,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Kg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Pt};break;case"SpotLight":e={position:new A,direction:new A,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new A,halfWidth:new A,halfHeight:new A};break}return r[t.id]=e,e}}}function Zg(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let Jg=0;function Qg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function t_(r){const t=new Kg,e=Zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const i=new A,s=new Dt,a=new Dt;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,M=0,x=0,T=0,E=0,C=0;c.sort(Qg);for(let S=0,w=c.length;S<w;S++){const D=c[S],N=D.color,B=D.intensity,W=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*B,u+=N.g*B,d+=N.b*B;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],B);C++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const nt=D.shadow,X=e.get(D);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,v++}n.directional[f]=H,f++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(B),H.distance=W,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const nt=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,nt.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[_]=nt.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=q,x++}_++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(N).multiplyScalar(B),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const nt=D.shadow,X=e.get(D);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,M++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(B),H.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=H,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==T||L.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=T,L.numLightProbes=C,n.version=Jg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const M=c[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Ec(r){const t=new t_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function e_(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Ec(r),t.set(i,[o])):s>=a.length?(o=new Ec(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`;function s_(r,t,e){let n=new Nr;const i=new It,s=new It,a=new $t,o=new Sf({depthPacking:Cd}),l=new wf,c={},h=e.maxTextureSize,u={[Yn]:Ge,[Ge]:Yn,[Xe]:Xe},d=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new le;g.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new oe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yh;let p=this.type;this.render=function(E,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=r.getRenderTarget(),w=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Wn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const B=p!==Rn&&this.type===Rn,W=p===Rn&&this.type!==Rn;for(let q=0,H=E.length;q<H;q++){const nt=E[q],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const lt=X.getFrameExtents();if(i.multiply(lt),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/lt.x),i.x=s.x*lt.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/lt.y),i.y=s.y*lt.y,X.mapSize.y=s.y)),X.map===null||B===!0||W===!0){const Tt=this.type!==Rn?{minFilter:qe,magFilter:qe}:{};X.map!==null&&X.map.dispose(),X.map=new pi(i.x,i.y,Tt),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();const dt=X.getViewportCount();for(let Tt=0;Tt<dt;Tt++){const Gt=X.getViewport(Tt);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),N.viewport(a),X.updateMatrices(nt,Tt),n=X.getFrustum(),x(C,L,X.camera,nt,this.type)}X.isPointLightShadow!==!0&&this.type===Rn&&v(X,L),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,w,D)};function v(E,C){const L=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(C,null,L,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(C,null,L,f,_,null)}function M(E,C,L,S){let w=null;const D=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)w=D;else if(w=L.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const N=w.uuid,B=C.uuid;let W=c[N];W===void 0&&(W={},c[N]=W);let q=W[B];q===void 0&&(q=w.clone(),W[B]=q,C.addEventListener("dispose",T)),w=q}if(w.visible=C.visible,w.wireframe=C.wireframe,S===Rn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=r.properties.get(w);N.light=L}return w}function x(E,C,L,S,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Rn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const B=t.update(E),W=E.material;if(Array.isArray(W)){const q=B.groups;for(let H=0,nt=q.length;H<nt;H++){const X=q[H],lt=W[X.materialIndex];if(lt&&lt.visible){const dt=M(E,lt,S,w);E.onBeforeShadow(r,E,C,L,B,dt,X),r.renderBufferDirect(L,null,B,dt,E,X),E.onAfterShadow(r,E,C,L,B,dt,X)}}}else if(W.visible){const q=M(E,W,S,w);E.onBeforeShadow(r,E,C,L,B,q,null),r.renderBufferDirect(L,null,B,q,E,null),E.onAfterShadow(r,E,C,L,B,q,null)}}const N=E.children;for(let B=0,W=N.length;B<W;B++)x(N[B],C,L,S,w)}function T(E){E.target.removeEventListener("dispose",T);for(const L in c){const S=c[L],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const r_={[Ha]:Va,[Ga]:qa,[Wa]:Ya,[Vi]:Xa,[Va]:Ha,[qa]:Ga,[Ya]:Wa,[Xa]:Vi};function a_(r,t){function e(){let U=!1;const st=new $t;let at=null;const pt=new $t(0,0,0,0);return{setMask:function(Q){at!==Q&&!U&&(r.colorMask(Q,Q,Q,Q),at=Q)},setLocked:function(Q){U=Q},setClear:function(Q,K,vt,Ot,re){re===!0&&(Q*=Ot,K*=Ot,vt*=Ot),st.set(Q,K,vt,Ot),pt.equals(st)===!1&&(r.clearColor(Q,K,vt,Ot),pt.copy(st))},reset:function(){U=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,at=null,pt=null,Q=null;return{setReversed:function(K){if(st!==K){const vt=t.get("EXT_clip_control");K?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),st=K;const Ot=Q;Q=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(K){K?J(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(K){at!==K&&!U&&(r.depthMask(K),at=K)},setFunc:function(K){if(st&&(K=r_[K]),pt!==K){switch(K){case Ha:r.depthFunc(r.NEVER);break;case Va:r.depthFunc(r.ALWAYS);break;case Ga:r.depthFunc(r.LESS);break;case Vi:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case Xa:r.depthFunc(r.GEQUAL);break;case qa:r.depthFunc(r.GREATER);break;case Ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pt=K}},setLocked:function(K){U=K},setClear:function(K){Q!==K&&(st&&(K=1-K),r.clearDepth(K),Q=K)},reset:function(){U=!1,at=null,pt=null,Q=null,st=!1}}}function i(){let U=!1,st=null,at=null,pt=null,Q=null,K=null,vt=null,Ot=null,re=null;return{setTest:function(Qt){U||(Qt?J(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(Qt){st!==Qt&&!U&&(r.stencilMask(Qt),st=Qt)},setFunc:function(Qt,Sn,pn){(at!==Qt||pt!==Sn||Q!==pn)&&(r.stencilFunc(Qt,Sn,pn),at=Qt,pt=Sn,Q=pn)},setOp:function(Qt,Sn,pn){(K!==Qt||vt!==Sn||Ot!==pn)&&(r.stencilOp(Qt,Sn,pn),K=Qt,vt=Sn,Ot=pn)},setLocked:function(Qt){U=Qt},setClear:function(Qt){re!==Qt&&(r.clearStencil(Qt),re=Qt)},reset:function(){U=!1,st=null,at=null,pt=null,Q=null,K=null,vt=null,Ot=null,re=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,T=null,E=null,C=new Pt(0,0,0),L=0,S=!1,w=null,D=null,N=null,B=null,W=null;const q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,nt=0;const X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=nt>=2);let lt=null,dt={};const Tt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),se=new $t().fromArray(Tt),de=new $t().fromArray(Gt);function Jt(U,st,at,pt){const Q=new Uint8Array(4),K=r.createTexture();r.bindTexture(U,K),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let vt=0;vt<at;vt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(st,0,r.RGBA,1,1,pt,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(st+vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return K}const j={};j[r.TEXTURE_2D]=Jt(r.TEXTURE_2D,r.TEXTURE_2D,1),j[r.TEXTURE_CUBE_MAP]=Jt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[r.TEXTURE_2D_ARRAY]=Jt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),j[r.TEXTURE_3D]=Jt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(r.DEPTH_TEST),a.setFunc(Vi),Ut(!1),xt(vl),J(r.CULL_FACE),fe(Wn);function J(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Nt(U,st){return u[U]!==st?(r.bindFramebuffer(U,st),u[U]=st,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=st),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=st),!0):!1}function Et(U,st){let at=f,pt=!1;if(U){at=d.get(st),at===void 0&&(at=[],d.set(st,at));const Q=U.textures;if(at.length!==Q.length||at[0]!==r.COLOR_ATTACHMENT0){for(let K=0,vt=Q.length;K<vt;K++)at[K]=r.COLOR_ATTACHMENT0+K;at.length=Q.length,pt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,pt=!0);pt&&r.drawBuffers(at)}function Yt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const De={[li]:r.FUNC_ADD,[ed]:r.FUNC_SUBTRACT,[nd]:r.FUNC_REVERSE_SUBTRACT};De[id]=r.MIN,De[sd]=r.MAX;const I={[rd]:r.ZERO,[ad]:r.ONE,[od]:r.SRC_COLOR,[za]:r.SRC_ALPHA,[fd]:r.SRC_ALPHA_SATURATE,[ud]:r.DST_COLOR,[cd]:r.DST_ALPHA,[ld]:r.ONE_MINUS_SRC_COLOR,[Ba]:r.ONE_MINUS_SRC_ALPHA,[dd]:r.ONE_MINUS_DST_COLOR,[hd]:r.ONE_MINUS_DST_ALPHA,[pd]:r.CONSTANT_COLOR,[md]:r.ONE_MINUS_CONSTANT_COLOR,[gd]:r.CONSTANT_ALPHA,[_d]:r.ONE_MINUS_CONSTANT_ALPHA};function fe(U,st,at,pt,Q,K,vt,Ot,re,Qt){if(U===Wn){_===!0&&(mt(r.BLEND),_=!1);return}if(_===!1&&(J(r.BLEND),_=!0),U!==td){if(U!==m||Qt!==S){if((p!==li||x!==li)&&(r.blendEquation(r.FUNC_ADD),p=li,x=li),Qt)switch(U){case Bi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case br:r.blendFunc(r.ONE,r.ONE);break;case xl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ml:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Bi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,M=null,T=null,E=null,C.set(0,0,0),L=0,m=U,S=Qt}return}Q=Q||st,K=K||at,vt=vt||pt,(st!==p||Q!==x)&&(r.blendEquationSeparate(De[st],De[Q]),p=st,x=Q),(at!==v||pt!==M||K!==T||vt!==E)&&(r.blendFuncSeparate(I[at],I[pt],I[K],I[vt]),v=at,M=pt,T=K,E=vt),(Ot.equals(C)===!1||re!==L)&&(r.blendColor(Ot.r,Ot.g,Ot.b,re),C.copy(Ot),L=re),m=U,S=!1}function kt(U,st){U.side===Xe?mt(r.CULL_FACE):J(r.CULL_FACE);let at=U.side===Ge;st&&(at=!at),Ut(at),U.blending===Bi&&U.transparent===!1?fe(Wn):fe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){w!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),w=U)}function xt(U){U!==Ju?(J(r.CULL_FACE),U!==D&&(U===vl?r.cullFace(r.BACK):U===Qu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),D=U}function pe(U){U!==N&&(H&&r.lineWidth(U),N=U)}function Mt(U,st,at){U?(J(r.POLYGON_OFFSET_FILL),(B!==st||W!==at)&&(r.polygonOffset(st,at),B=st,W=at)):mt(r.POLYGON_OFFSET_FILL)}function Ht(U){U?J(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function Ee(U){U===void 0&&(U=r.TEXTURE0+q-1),lt!==U&&(r.activeTexture(U),lt=U)}function xe(U,st,at){at===void 0&&(lt===null?at=r.TEXTURE0+q-1:at=lt);let pt=dt[at];pt===void 0&&(pt={type:void 0,texture:void 0},dt[at]=pt),(pt.type!==U||pt.texture!==st)&&(lt!==at&&(r.activeTexture(at),lt=at),r.bindTexture(U,st||j[U]),pt.type=U,pt.texture=st)}function P(){const U=dt[lt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){se.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),se.copy(U))}function Lt(U){de.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),de.copy(U))}function wt(U,st){let at=c.get(st);at===void 0&&(at=new WeakMap,c.set(st,at));let pt=at.get(U);pt===void 0&&(pt=r.getUniformBlockIndex(st,U.name),at.set(U,pt))}function ct(U,st){const pt=c.get(st).get(U);l.get(st)!==pt&&(r.uniformBlockBinding(st,pt,U.__bindingPointIndex),l.set(st,pt))}function zt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},lt=null,dt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,M=null,x=null,T=null,E=null,C=new Pt(0,0,0),L=0,S=!1,w=null,D=null,N=null,B=null,W=null,se.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:J,disable:mt,bindFramebuffer:Nt,drawBuffers:Et,useProgram:Yt,setBlending:fe,setMaterial:kt,setFlipSided:Ut,setCullFace:xt,setLineWidth:pe,setPolygonOffset:Mt,setScissorTest:Ht,activeTexture:Ee,bindTexture:xe,unbindTexture:P,compressedTexImage2D:y,compressedTexImage3D:k,texImage2D:St,texImage3D:it,updateUBOMapping:wt,uniformBlockBinding:ct,texStorage2D:rt,texStorage3D:yt,texSubImage2D:$,texSubImage3D:Z,compressedTexSubImage2D:Y,compressedTexSubImage3D:bt,scissor:ut,viewport:Lt,reset:zt}}function o_(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,y){return f?new OffscreenCanvas(P,y):vs("canvas")}function _(P,y,k){let $=1;const Z=xe(P);if((Z.width>k||Z.height>k)&&($=k/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Y=Math.floor($*Z.width),bt=Math.floor($*Z.height);u===void 0&&(u=g(Y,bt));const rt=y?g(Y,bt):u;return rt.width=Y,rt.height=bt,rt.getContext("2d").drawImage(P,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Y+"x"+bt+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(P,y,k,$,Z=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=y;if(y===r.RED&&(k===r.FLOAT&&(Y=r.R32F),k===r.HALF_FLOAT&&(Y=r.R16F),k===r.UNSIGNED_BYTE&&(Y=r.R8)),y===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.R8UI),k===r.UNSIGNED_SHORT&&(Y=r.R16UI),k===r.UNSIGNED_INT&&(Y=r.R32UI),k===r.BYTE&&(Y=r.R8I),k===r.SHORT&&(Y=r.R16I),k===r.INT&&(Y=r.R32I)),y===r.RG&&(k===r.FLOAT&&(Y=r.RG32F),k===r.HALF_FLOAT&&(Y=r.RG16F),k===r.UNSIGNED_BYTE&&(Y=r.RG8)),y===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RG8UI),k===r.UNSIGNED_SHORT&&(Y=r.RG16UI),k===r.UNSIGNED_INT&&(Y=r.RG32UI),k===r.BYTE&&(Y=r.RG8I),k===r.SHORT&&(Y=r.RG16I),k===r.INT&&(Y=r.RG32I)),y===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),k===r.UNSIGNED_INT&&(Y=r.RGB32UI),k===r.BYTE&&(Y=r.RGB8I),k===r.SHORT&&(Y=r.RGB16I),k===r.INT&&(Y=r.RGB32I)),y===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),k===r.UNSIGNED_INT&&(Y=r.RGBA32UI),k===r.BYTE&&(Y=r.RGBA8I),k===r.SHORT&&(Y=r.RGBA16I),k===r.INT&&(Y=r.RGBA32I)),y===r.RGB&&(k===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),y===r.RGBA){const bt=Z?Er:Kt.getTransfer($);k===r.FLOAT&&(Y=r.RGBA32F),k===r.HALF_FLOAT&&(Y=r.RGBA16F),k===r.UNSIGNED_BYTE&&(Y=bt===ee?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function x(P,y){let k;return P?y===null||y===fi||y===ms?k=r.DEPTH24_STENCIL8:y===xn?k=r.DEPTH32F_STENCIL8:y===ps&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===fi||y===ms?k=r.DEPTH_COMPONENT24:y===xn?k=r.DEPTH_COMPONENT32F:y===ps&&(k=r.DEPTH_COMPONENT16),k}function T(P,y){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==qe&&P.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function E(P){const y=P.target;y.removeEventListener("dispose",E),L(y),y.isVideoTexture&&h.delete(y)}function C(P){const y=P.target;y.removeEventListener("dispose",C),w(y)}function L(P){const y=n.get(P);if(y.__webglInit===void 0)return;const k=P.source,$=d.get(k);if($){const Z=$[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(P),Object.keys($).length===0&&d.delete(k)}n.remove(P)}function S(P){const y=n.get(P);r.deleteTexture(y.__webglTexture);const k=P.source,$=d.get(k);delete $[y.__cacheKey],a.memory.textures--}function w(P){const y=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(y.__webglFramebuffer[$]))for(let Z=0;Z<y.__webglFramebuffer[$].length;Z++)r.deleteFramebuffer(y.__webglFramebuffer[$][Z]);else r.deleteFramebuffer(y.__webglFramebuffer[$]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[$])}else{if(Array.isArray(y.__webglFramebuffer))for(let $=0;$<y.__webglFramebuffer.length;$++)r.deleteFramebuffer(y.__webglFramebuffer[$]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let $=0;$<y.__webglColorRenderbuffer.length;$++)y.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[$]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const k=P.textures;for(let $=0,Z=k.length;$<Z;$++){const Y=n.get(k[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(k[$])}n.remove(P)}let D=0;function N(){D=0}function B(){const P=D;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),D+=1,P}function W(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function q(P,y){const k=n.get(P);if(P.isVideoTexture&&Ht(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(k,P,y);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+y)}function H(P,y){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){j(k,P,y);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+y)}function nt(P,y){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){j(k,P,y);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+y)}function X(P,y){const k=n.get(P);if(P.version>0&&k.__version!==P.version){J(k,P,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+y)}const lt={[Xi]:r.REPEAT,[hi]:r.CLAMP_TO_EDGE,[Ka]:r.MIRRORED_REPEAT},dt={[qe]:r.NEAREST,[Ad]:r.NEAREST_MIPMAP_NEAREST,[Cs]:r.NEAREST_MIPMAP_LINEAR,[dn]:r.LINEAR,[Gr]:r.LINEAR_MIPMAP_NEAREST,[ui]:r.LINEAR_MIPMAP_LINEAR},Tt={[Ld]:r.NEVER,[Od]:r.ALWAYS,[Dd]:r.LESS,[Dh]:r.LEQUAL,[Id]:r.EQUAL,[Nd]:r.GEQUAL,[Ud]:r.GREATER,[Fd]:r.NOTEQUAL};function Gt(P,y){if(y.type===xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===Gr||y.magFilter===Cs||y.magFilter===ui||y.minFilter===dn||y.minFilter===Gr||y.minFilter===Cs||y.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,lt[y.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,lt[y.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,lt[y.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,dt[y.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Tt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qe||y.minFilter!==Cs&&y.minFilter!==ui||y.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function se(P,y){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",E));const $=y.source;let Z=d.get($);Z===void 0&&(Z={},d.set($,Z));const Y=W(y);if(Y!==P.__cacheKey){Z[Y]===void 0&&(Z[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Z[Y].usedTimes++;const bt=Z[P.__cacheKey];bt!==void 0&&(Z[P.__cacheKey].usedTimes--,bt.usedTimes===0&&S(y)),P.__cacheKey=Y,P.__webglTexture=Z[Y].texture}return k}function de(P,y,k){return Math.floor(Math.floor(P/k)/y)}function Jt(P,y,k,$){const Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,k,$,y.data);else{Y.sort((it,ut)=>it.start-ut.start);let bt=0;for(let it=1;it<Y.length;it++){const ut=Y[bt],Lt=Y[it],wt=ut.start+ut.count,ct=de(Lt.start,y.width,4),zt=de(ut.start,y.width,4);Lt.start<=wt+1&&ct===zt&&de(Lt.start+Lt.count-1,y.width,4)===ct?ut.count=Math.max(ut.count,Lt.start+Lt.count-ut.start):(++bt,Y[bt]=Lt)}Y.length=bt+1;const rt=r.getParameter(r.UNPACK_ROW_LENGTH),yt=r.getParameter(r.UNPACK_SKIP_PIXELS),St=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let it=0,ut=Y.length;it<ut;it++){const Lt=Y[it],wt=Math.floor(Lt.start/4),ct=Math.ceil(Lt.count/4),zt=wt%y.width,U=Math.floor(wt/y.width),st=ct,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,zt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,zt,U,st,at,k,$,y.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),r.pixelStorei(r.UNPACK_SKIP_ROWS,St)}}function j(P,y,k){let $=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&($=r.TEXTURE_3D);const Z=se(P,y),Y=y.source;e.bindTexture($,P.__webglTexture,r.TEXTURE0+k);const bt=n.get(Y);if(Y.version!==bt.__version||Z===!0){e.activeTexture(r.TEXTURE0+k);const rt=Kt.getPrimaries(Kt.workingColorSpace),yt=y.colorSpace===Gn?null:Kt.getPrimaries(y.colorSpace),St=y.colorSpace===Gn||rt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let it=_(y.image,!1,i.maxTextureSize);it=Ee(y,it);const ut=s.convert(y.format,y.colorSpace),Lt=s.convert(y.type);let wt=M(y.internalFormat,ut,Lt,y.colorSpace,y.isVideoTexture);Gt($,y);let ct;const zt=y.mipmaps,U=y.isVideoTexture!==!0,st=bt.__version===void 0||Z===!0,at=Y.dataReady,pt=T(y,it);if(y.isDepthTexture)wt=x(y.format===_s,y.type),st&&(U?e.texStorage2D(r.TEXTURE_2D,1,wt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,wt,it.width,it.height,0,ut,Lt,null));else if(y.isDataTexture)if(zt.length>0){U&&st&&e.texStorage2D(r.TEXTURE_2D,pt,wt,zt[0].width,zt[0].height);for(let Q=0,K=zt.length;Q<K;Q++)ct=zt[Q],U?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Lt,ct.data):e.texImage2D(r.TEXTURE_2D,Q,wt,ct.width,ct.height,0,ut,Lt,ct.data);y.generateMipmaps=!1}else U?(st&&e.texStorage2D(r.TEXTURE_2D,pt,wt,it.width,it.height),at&&Jt(y,it,ut,Lt)):e.texImage2D(r.TEXTURE_2D,0,wt,it.width,it.height,0,ut,Lt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,wt,zt[0].width,zt[0].height,it.depth);for(let Q=0,K=zt.length;Q<K;Q++)if(ct=zt[Q],y.format!==fn)if(ut!==null)if(U){if(at)if(y.layerUpdates.size>0){const vt=ec(ct.width,ct.height,y.format,y.type);for(const Ot of y.layerUpdates){const re=ct.data.subarray(Ot*vt/ct.data.BYTES_PER_ELEMENT,(Ot+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,Ot,ct.width,ct.height,1,ut,re)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,it.depth,ut,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,wt,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,it.depth,ut,Lt,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,wt,ct.width,ct.height,it.depth,0,ut,Lt,ct.data)}else{U&&st&&e.texStorage2D(r.TEXTURE_2D,pt,wt,zt[0].width,zt[0].height);for(let Q=0,K=zt.length;Q<K;Q++)ct=zt[Q],y.format!==fn?ut!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,wt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ct.width,ct.height,ut,Lt,ct.data):e.texImage2D(r.TEXTURE_2D,Q,wt,ct.width,ct.height,0,ut,Lt,ct.data)}else if(y.isDataArrayTexture)if(U){if(st&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,wt,it.width,it.height,it.depth),at)if(y.layerUpdates.size>0){const Q=ec(it.width,it.height,y.format,y.type);for(const K of y.layerUpdates){const vt=it.data.subarray(K*Q/it.data.BYTES_PER_ELEMENT,(K+1)*Q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,ut,Lt,vt)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Lt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,wt,it.width,it.height,it.depth,0,ut,Lt,it.data);else if(y.isData3DTexture)U?(st&&e.texStorage3D(r.TEXTURE_3D,pt,wt,it.width,it.height,it.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Lt,it.data)):e.texImage3D(r.TEXTURE_3D,0,wt,it.width,it.height,it.depth,0,ut,Lt,it.data);else if(y.isFramebufferTexture){if(st)if(U)e.texStorage2D(r.TEXTURE_2D,pt,wt,it.width,it.height);else{let Q=it.width,K=it.height;for(let vt=0;vt<pt;vt++)e.texImage2D(r.TEXTURE_2D,vt,wt,Q,K,0,ut,Lt,null),Q>>=1,K>>=1}}else if(zt.length>0){if(U&&st){const Q=xe(zt[0]);e.texStorage2D(r.TEXTURE_2D,pt,wt,Q.width,Q.height)}for(let Q=0,K=zt.length;Q<K;Q++)ct=zt[Q],U?at&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ut,Lt,ct):e.texImage2D(r.TEXTURE_2D,Q,wt,ut,Lt,ct);y.generateMipmaps=!1}else if(U){if(st){const Q=xe(it);e.texStorage2D(r.TEXTURE_2D,pt,wt,Q.width,Q.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Lt,it)}else e.texImage2D(r.TEXTURE_2D,0,wt,ut,Lt,it);m(y)&&p($),bt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function J(P,y,k){if(y.image.length!==6)return;const $=se(P,y),Z=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+k);const Y=n.get(Z);if(Z.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+k);const bt=Kt.getPrimaries(Kt.workingColorSpace),rt=y.colorSpace===Gn?null:Kt.getPrimaries(y.colorSpace),yt=y.colorSpace===Gn||bt===rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const St=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,ut=[];for(let K=0;K<6;K++)!St&&!it?ut[K]=_(y.image[K],!0,i.maxCubemapSize):ut[K]=it?y.image[K].image:y.image[K],ut[K]=Ee(y,ut[K]);const Lt=ut[0],wt=s.convert(y.format,y.colorSpace),ct=s.convert(y.type),zt=M(y.internalFormat,wt,ct,y.colorSpace),U=y.isVideoTexture!==!0,st=Y.__version===void 0||$===!0,at=Z.dataReady;let pt=T(y,Lt);Gt(r.TEXTURE_CUBE_MAP,y);let Q;if(St){U&&st&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,zt,Lt.width,Lt.height);for(let K=0;K<6;K++){Q=ut[K].mipmaps;for(let vt=0;vt<Q.length;vt++){const Ot=Q[vt];y.format!==fn?wt!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,zt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Ot.width,Ot.height,wt,ct,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,zt,Ot.width,Ot.height,0,wt,ct,Ot.data)}}}else{if(Q=y.mipmaps,U&&st){Q.length>0&&pt++;const K=xe(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,zt,K.width,K.height)}for(let K=0;K<6;K++)if(it){U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ut[K].width,ut[K].height,wt,ct,ut[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,zt,ut[K].width,ut[K].height,0,wt,ct,ut[K].data);for(let vt=0;vt<Q.length;vt++){const re=Q[vt].image[K].image;U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,re.width,re.height,wt,ct,re.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,zt,re.width,re.height,0,wt,ct,re.data)}}else{U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ct,ut[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,zt,wt,ct,ut[K]);for(let vt=0;vt<Q.length;vt++){const Ot=Q[vt];U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,wt,ct,Ot.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,zt,wt,ct,Ot.image[K])}}}m(y)&&p(r.TEXTURE_CUBE_MAP),Y.__version=Z.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function mt(P,y,k,$,Z,Y){const bt=s.convert(k.format,k.colorSpace),rt=s.convert(k.type),yt=M(k.internalFormat,bt,rt,k.colorSpace),St=n.get(y),it=n.get(k);if(it.__renderTarget=y,!St.__hasExternalTextures){const ut=Math.max(1,y.width>>Y),Lt=Math.max(1,y.height>>Y);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?e.texImage3D(Z,Y,yt,ut,Lt,y.depth,0,bt,rt,null):e.texImage2D(Z,Y,yt,ut,Lt,0,bt,rt,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),Mt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,Z,it.__webglTexture,0,pe(y)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,Z,it.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(P,y,k){if(r.bindRenderbuffer(r.RENDERBUFFER,P),y.depthBuffer){const $=y.depthTexture,Z=$&&$.isDepthTexture?$.type:null,Y=x(y.stencilBuffer,Z),bt=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=pe(y);Mt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt,Y,y.width,y.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt,Y,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Y,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,bt,r.RENDERBUFFER,P)}else{const $=y.textures;for(let Z=0;Z<$.length;Z++){const Y=$[Z],bt=s.convert(Y.format,Y.colorSpace),rt=s.convert(Y.type),yt=M(Y.internalFormat,bt,rt,Y.colorSpace),St=pe(y);k&&Mt(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,yt,y.width,y.height):Mt(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,yt,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,yt,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(P,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(y.depthTexture);$.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const Z=$.__webglTexture,Y=pe(y);if(y.depthTexture.format===gs)Mt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Z,0);else if(y.depthTexture.format===_s)Mt(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Yt(P){const y=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const $=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),$){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=$}if(P.depthTexture&&!y.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const $=P.texture.mipmaps;$&&$.length>0?Et(y.__webglFramebuffer[0],P):Et(y.__webglFramebuffer,P)}else if(k){y.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[$]),y.__webglDepthbuffer[$]===void 0)y.__webglDepthbuffer[$]=r.createRenderbuffer(),Nt(y.__webglDepthbuffer[$],P,!1);else{const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Y)}}else{const $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Nt(y.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function De(P,y,k){const $=n.get(P);y!==void 0&&mt($.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&Yt(P)}function I(P){const y=P.texture,k=n.get(P),$=n.get(y);P.addEventListener("dispose",C);const Z=P.textures,Y=P.isWebGLCubeRenderTarget===!0,bt=Z.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=y.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let yt=0;yt<y.mipmaps.length;yt++)k.__webglFramebuffer[rt][yt]=r.createFramebuffer()}else k.__webglFramebuffer[rt]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<y.mipmaps.length;rt++)k.__webglFramebuffer[rt]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(bt)for(let rt=0,yt=Z.length;rt<yt;rt++){const St=n.get(Z[rt]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const yt=Z[rt];k.__webglColorRenderbuffer[rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);const St=s.convert(yt.format,yt.colorSpace),it=s.convert(yt.type),ut=M(yt.internalFormat,St,it,yt.colorSpace,P.isXRRenderTarget===!0),Lt=pe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt,ut,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+rt,r.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Nt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,y);for(let rt=0;rt<6;rt++)if(y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)mt(k.__webglFramebuffer[rt][yt],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt);else mt(k.__webglFramebuffer[rt],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(y)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let rt=0,yt=Z.length;rt<yt;rt++){const St=Z[rt],it=n.get(St);let ut=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,it.__webglTexture),Gt(ut,St),mt(k.__webglFramebuffer,P,St,r.COLOR_ATTACHMENT0+rt,ut,0),m(St)&&p(ut)}e.unbindTexture()}else{let rt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),Gt(rt,y),y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)mt(k.__webglFramebuffer[yt],P,y,r.COLOR_ATTACHMENT0,rt,yt);else mt(k.__webglFramebuffer,P,y,r.COLOR_ATTACHMENT0,rt,0);m(y)&&p(rt),e.unbindTexture()}P.depthBuffer&&Yt(P)}function fe(P){const y=P.textures;for(let k=0,$=y.length;k<$;k++){const Z=y[k];if(m(Z)){const Y=v(P),bt=n.get(Z).__webglTexture;e.bindTexture(Y,bt),p(Y),e.unbindTexture()}}}const kt=[],Ut=[];function xt(P){if(P.samples>0){if(Mt(P)===!1){const y=P.textures,k=P.width,$=P.height;let Z=r.COLOR_BUFFER_BIT;const Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,bt=n.get(P),rt=y.length>1;if(rt)for(let St=0;St<y.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const yt=P.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<y.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const it=n.get(y[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,it,0)}r.blitFramebuffer(0,0,k,$,0,0,k,$,Z,r.NEAREST),l===!0&&(kt.length=0,Ut.length=0,kt.push(r.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Y),Ut.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ut)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),rt)for(let St=0;St<y.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);const it=n.get(y[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,bt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,it,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function pe(P){return Math.min(i.maxSamples,P.samples)}function Mt(P){const y=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ht(P){const y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Ee(P,y){const k=P.colorSpace,$=P.format,Z=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==qi&&k!==Gn&&(Kt.getTransfer(k)===ee?($!==fn||Z!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),y}function xe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=De,this.setupRenderTarget=I,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Mt}function l_(r,t){function e(n,i=Gn){let s;const a=Kt.getTransfer(i);if(n===yn)return r.UNSIGNED_BYTE;if(n===Ho)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return r.BYTE;if(n===Eh)return r.SHORT;if(n===ps)return r.UNSIGNED_SHORT;if(n===Bo)return r.INT;if(n===fi)return r.UNSIGNED_INT;if(n===xn)return r.FLOAT;if(n===Ms)return r.HALF_FLOAT;if(n===Rh)return r.ALPHA;if(n===Ch)return r.RGB;if(n===fn)return r.RGBA;if(n===gs)return r.DEPTH_COMPONENT;if(n===_s)return r.DEPTH_STENCIL;if(n===Ur)return r.RED;if(n===Go)return r.RED_INTEGER;if(n===Ph)return r.RG;if(n===Wo)return r.RG_INTEGER;if(n===Xo)return r.RGBA_INTEGER;if(n===gr||n===_r||n===vr||n===xr)if(a===ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Qa||n===to)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===eo||n===no)return a===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===io)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===vo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===so)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_o)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===Mo||n===yo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===xo)return a===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===wo||n===bo||n===Eo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===So)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h_=`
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

}`;class u_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Wh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new en({vertexShader:c_,fragmentShader:h_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d_ extends $i{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new u_,p={},v=e.getContextAttributes();let M=null,x=null;const T=[],E=[],C=new It;let L=null;const S=new Ze;S.viewport=new $t;const w=new Ze;w.viewport=new $t;const D=[S,w],N=new If;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let J=T[j];return J===void 0&&(J=new da,T[j]=J),J.getTargetRaySpace()},this.getControllerGrip=function(j){let J=T[j];return J===void 0&&(J=new da,T[j]=J),J.getGripSpace()},this.getHand=function(j){let J=T[j];return J===void 0&&(J=new da,T[j]=J),J.getHandSpace()};function q(j){const J=E.indexOf(j.inputSource);if(J===-1)return;const mt=T[J];mt!==void 0&&(mt.update(j.inputSource,j.frame,c||a),mt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",nt);for(let j=0;j<T.length;j++){const J=E[j];J!==null&&(E[j]=null,T[j].disconnect(J))}B=null,W=null,m.reset();for(const j in p)delete p[j];t.setRenderTarget(M),f=null,d=null,u=null,i=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",H),i.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Nt=null,Et=null;v.depth&&(Et=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?_s:gs,Nt=v.stencil?ms:fi);const Yt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new pi(d.textureWidth,d.textureHeight,{format:fn,type:yn,depthTexture:new Gh(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pi(f.framebufferWidth,f.framebufferHeight,{format:fn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(j){for(let J=0;J<j.removed.length;J++){const mt=j.removed[J],Nt=E.indexOf(mt);Nt>=0&&(E[Nt]=null,T[Nt].disconnect(mt))}for(let J=0;J<j.added.length;J++){const mt=j.added[J];let Nt=E.indexOf(mt);if(Nt===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=E.length){E.push(mt),Nt=Yt;break}else if(E[Yt]===null){E[Yt]=mt,Nt=Yt;break}if(Nt===-1)break}const Et=T[Nt];Et&&Et.connect(mt)}}const X=new A,lt=new A;function dt(j,J,mt){X.setFromMatrixPosition(J.matrixWorld),lt.setFromMatrixPosition(mt.matrixWorld);const Nt=X.distanceTo(lt),Et=J.projectionMatrix.elements,Yt=mt.projectionMatrix.elements,De=Et[14]/(Et[10]-1),I=Et[14]/(Et[10]+1),fe=(Et[9]+1)/Et[5],kt=(Et[9]-1)/Et[5],Ut=(Et[8]-1)/Et[0],xt=(Yt[8]+1)/Yt[0],pe=De*Ut,Mt=De*xt,Ht=Nt/(-Ut+xt),Ee=Ht*-Ut;if(J.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ee),j.translateZ(Ht),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Et[10]===-1)j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const xe=De+Ht,P=I+Ht,y=pe-Ee,k=Mt+(Nt-Ee),$=fe*I/P*xe,Z=kt*I/P*xe;j.projectionMatrix.makePerspective(y,k,$,Z,xe,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Tt(j,J){J===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(J.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let J=j.near,mt=j.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),N.near=w.near=S.near=J,N.far=w.far=S.far=mt,(B!==N.near||W!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,W=N.far),N.layers.mask=j.layers.mask|6,S.layers.mask=N.layers.mask&3,w.layers.mask=N.layers.mask&5;const Nt=j.parent,Et=N.cameras;Tt(N,Nt);for(let Yt=0;Yt<Et.length;Yt++)Tt(Et[Yt],Nt);Et.length===2?dt(N,S,w):N.projectionMatrix.copy(S.projectionMatrix),Gt(j,N,Nt)};function Gt(j,J,mt){mt===null?j.matrix.copy(J.matrixWorld):(j.matrix.copy(mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(J.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(J.projectionMatrix),j.projectionMatrixInverse.copy(J.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ao*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(j){return p[j]};let se=null;function de(j,J){if(h=J.getViewerPose(c||a),g=J,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Nt=!1;mt.length!==N.cameras.length&&(N.cameras.length=0,Nt=!0);for(let I=0;I<mt.length;I++){const fe=mt[I];let kt=null;if(f!==null)kt=f.getViewport(fe);else{const xt=u.getViewSubImage(d,fe);kt=xt.viewport,I===0&&(t.setRenderTargetTextures(x,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(x))}let Ut=D[I];Ut===void 0&&(Ut=new Ze,Ut.layers.enable(I),Ut.viewport=new $t,D[I]=Ut),Ut.matrix.fromArray(fe.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(fe.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(N.matrix.copy(Ut.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Nt===!0&&N.cameras.push(Ut)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const I=u.getDepthInformation(mt[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<mt.length;I++){const fe=mt[I].camera;if(fe){let kt=p[fe];kt||(kt=new Wh,p[fe]=kt);const Ut=u.getCameraImage(fe);kt.sourceTexture=Ut}}}}for(let mt=0;mt<T.length;mt++){const Nt=E[mt],Et=T[mt];Nt!==null&&Et!==void 0&&Et.update(Nt,J,c||a)}se&&se(j,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const Jt=new jh;Jt.setAnimationLoop(de),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}}const ii=new Oe,f_=new Dt;function p_(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,kh(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),M=v.envMap,x=v.envMapRotation;M&&(m.envMap.value=M,ii.copy(x),ii.x*=-1,ii.y*=-1,ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){const x=M.program;n.uniformBlockBinding(v,x)}function c(v,M){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(v,T);const E=t.render.frame;s[v.id]!==E&&(d(v),s[v.id]=E)}function h(v){const M=u();v.__bindingPointIndex=M;const x=r.createBuffer(),T=v.__size,E=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,T,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,M,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const M=i[v.id],x=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,C=x.length;E<C;E++){const L=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,w=L.length;S<w;S++){const D=L[S];if(f(D,E,S,T)===!0){const N=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let q=0;q<B.length;q++){const H=B[q],nt=_(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,N+W,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,M,x,T){const E=v.value,C=M+"_"+x;if(T[C]===void 0)return typeof E=="number"||typeof E=="boolean"?T[C]=E:T[C]=E.clone(),!0;{const L=T[C];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[C]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(v){const M=v.uniforms;let x=0;const T=16;for(let C=0,L=M.length;C<L;C++){const S=Array.isArray(M[C])?M[C]:[M[C]];for(let w=0,D=S.length;w<D;w++){const N=S[w],B=Array.isArray(N.value)?N.value:[N.value];for(let W=0,q=B.length;W<q;W++){const H=B[W],nt=_(H),X=x%T,lt=X%nt.boundary,dt=X+lt;x+=lt,dt!==0&&T-dt<nt.storage&&(x+=T-dt),N.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=nt.storage}}}const E=x%T;return E>0&&(x+=T-E),v.__size=x,v.__cache={},this}function _(v){const M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){const M=v.target;M.removeEventListener("dispose",m);const x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[M.id]),delete i[M.id],delete s[M.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}class g_{constructor(t={}){const{canvas:e=zd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Se;let E=0,C=0,L=null,S=-1,w=null;const D=new $t,N=new $t;let B=null;const W=new Pt(0);let q=0,H=e.width,nt=e.height,X=1,lt=null,dt=null;const Tt=new $t(0,0,H,nt),Gt=new $t(0,0,H,nt);let se=!1;const de=new Nr;let Jt=!1,j=!1;const J=new Dt,mt=new A,Nt=new $t,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function De(){return L===null?X:1}let I=n;function fe(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),I===null){const F="webgl2";if(I=fe(F,b),I===null)throw fe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let kt,Ut,xt,pe,Mt,Ht,Ee,xe,P,y,k,$,Z,Y,bt,rt,yt,St,it,ut,Lt,wt,ct,zt;function U(){kt=new T0(I),kt.init(),wt=new l_(I,kt),Ut=new x0(I,kt,t,wt),xt=new a_(I,kt),Ut.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),pe=new C0(I),Mt=new Yg,Ht=new o_(I,kt,xt,Mt,Ut,wt,pe),Ee=new y0(x),xe=new E0(x),P=new Ff(I),ct=new _0(I,P),y=new A0(I,P,pe,ct),k=new L0(I,y,P,pe),it=new P0(I,Ut,Ht),rt=new M0(Mt),$=new qg(x,Ee,xe,kt,Ut,ct,rt),Z=new p_(x,Mt),Y=new jg,bt=new e_(kt),St=new g0(x,Ee,xe,xt,k,f,l),yt=new s_(x,k,Ut),zt=new m_(I,pe,Ut,xt),ut=new v0(I,kt,pe),Lt=new R0(I,kt,pe),pe.programs=$.programs,x.capabilities=Ut,x.extensions=kt,x.properties=Mt,x.renderLists=Y,x.shadowMap=yt,x.state=xt,x.info=pe}U();const st=new d_(x,I);this.xr=st,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=kt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=kt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(H,nt,!1))},this.getSize=function(b){return b.set(H,nt)},this.setSize=function(b,F,V=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,nt=F,e.width=Math.floor(b*X),e.height=Math.floor(F*X),V===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(H*X,nt*X).floor()},this.setDrawingBufferSize=function(b,F,V){H=b,nt=F,X=V,e.width=Math.floor(b*V),e.height=Math.floor(F*V),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(Tt)},this.setViewport=function(b,F,V,G){b.isVector4?Tt.set(b.x,b.y,b.z,b.w):Tt.set(b,F,V,G),xt.viewport(D.copy(Tt).multiplyScalar(X).round())},this.getScissor=function(b){return b.copy(Gt)},this.setScissor=function(b,F,V,G){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,F,V,G),xt.scissor(N.copy(Gt).multiplyScalar(X).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(b){xt.setScissorTest(se=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){dt=b},this.getClearColor=function(b){return b.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,V=!0){let G=0;if(b){let O=!1;if(L!==null){const tt=L.texture.format;O=tt===Xo||tt===Wo||tt===Go}if(O){const tt=L.texture.type,ht=tt===yn||tt===fi||tt===ps||tt===ms||tt===Ho||tt===Vo,gt=St.getClearColor(),ft=St.getClearAlpha(),Ct=gt.r,Ft=gt.g,At=gt.b;ht?(g[0]=Ct,g[1]=Ft,g[2]=At,g[3]=ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Ct,_[1]=Ft,_[2]=At,_[3]=ft,I.clearBufferiv(I.COLOR,0,_))}else G|=I.COLOR_BUFFER_BIT}F&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),St.dispose(),Y.dispose(),bt.dispose(),Mt.dispose(),Ee.dispose(),xe.dispose(),k.dispose(),ct.dispose(),zt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",pn),st.removeEventListener("sessionend",nl),Kn.stop()};function at(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=pe.autoReset,F=yt.enabled,V=yt.autoUpdate,G=yt.needsUpdate,O=yt.type;U(),pe.autoReset=b,yt.enabled=F,yt.autoUpdate=V,yt.needsUpdate=G,yt.type=O}function Q(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function K(b){const F=b.target;F.removeEventListener("dispose",K),vt(F)}function vt(b){Ot(b),Mt.remove(b)}function Ot(b){const F=Mt.get(b).programs;F!==void 0&&(F.forEach(function(V){$.releaseProgram(V)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,V,G,O,tt){F===null&&(F=Et);const ht=O.isMesh&&O.matrixWorld.determinant()<0,gt=cu(b,F,V,G,O);xt.setMaterial(G,ht);let ft=V.index,Ct=1;if(G.wireframe===!0){if(ft=y.getWireframeAttribute(V),ft===void 0)return;Ct=2}const Ft=V.drawRange,At=V.attributes.position;let Wt=Ft.start*Ct,te=(Ft.start+Ft.count)*Ct;tt!==null&&(Wt=Math.max(Wt,tt.start*Ct),te=Math.min(te,(tt.start+tt.count)*Ct)),ft!==null?(Wt=Math.max(Wt,0),te=Math.min(te,ft.count)):At!=null&&(Wt=Math.max(Wt,0),te=Math.min(te,At.count));const ve=te-Wt;if(ve<0||ve===1/0)return;ct.setup(O,G,gt,V,ft);let ce,ie=ut;if(ft!==null&&(ce=P.get(ft),ie=Lt,ie.setIndex(ce)),O.isMesh)G.wireframe===!0?(xt.setLineWidth(G.wireframeLinewidth*De()),ie.setMode(I.LINES)):ie.setMode(I.TRIANGLES);else if(O.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),xt.setLineWidth(Rt*De()),O.isLineSegments?ie.setMode(I.LINES):O.isLineLoop?ie.setMode(I.LINE_LOOP):ie.setMode(I.LINE_STRIP)}else O.isPoints?ie.setMode(I.POINTS):O.isSprite&&ie.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)xs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ie.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ie.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Rt=O._multiDrawStarts,me=O._multiDrawCounts,jt=O._multiDrawCount,Ye=ft?P.get(ft).bytesPerElement:1,gi=Mt.get(G).currentProgram.getUniforms();for(let $e=0;$e<jt;$e++)gi.setValue(I,"_gl_DrawID",$e),ie.render(Rt[$e]/Ye,me[$e])}else if(O.isInstancedMesh)ie.renderInstances(Wt,ve,O.count);else if(V.isInstancedBufferGeometry){const Rt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,me=Math.min(V.instanceCount,Rt);ie.renderInstances(Wt,ve,me)}else ie.render(Wt,ve)};function re(b,F,V){b.transparent===!0&&b.side===Xe&&b.forceSinglePass===!1?(b.side=Ge,b.needsUpdate=!0,bs(b,F,V),b.side=Yn,b.needsUpdate=!0,bs(b,F,V),b.side=Xe):bs(b,F,V)}this.compile=function(b,F,V=null){V===null&&(V=b),p=bt.get(V),p.init(F),M.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const tt=O.material;if(tt)if(Array.isArray(tt))for(let ht=0;ht<tt.length;ht++){const gt=tt[ht];re(gt,V,O),G.add(gt)}else re(tt,V,O),G.add(tt)}),p=M.pop(),G},this.compileAsync=function(b,F,V=null){const G=this.compile(b,F,V);return new Promise(O=>{function tt(){if(G.forEach(function(ht){Mt.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){O(b);return}setTimeout(tt,10)}kt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Qt=null;function Sn(b){Qt&&Qt(b)}function pn(){Kn.stop()}function nl(){Kn.start()}const Kn=new jh;Kn.setAnimationLoop(Sn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(b){Qt=b,st.setAnimationLoop(b),b===null?Kn.stop():Kn.start()},st.addEventListener("sessionstart",pn),st.addEventListener("sessionend",nl),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,F,L),p=bt.get(b,M.length),p.init(F),M.push(p),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),de.setFromProjectionMatrix(J,Mn,F.reversedDepth),j=this.localClippingEnabled,Jt=rt.init(this.clippingPlanes,j),m=Y.get(b,v.length),m.init(),v.push(m),st.enabled===!0&&st.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Br(tt,F,-1/0,x.sortObjects)}Br(b,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(lt,dt),Yt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Yt&&St.addToRenderList(m,b),this.info.render.frame++,Jt===!0&&rt.beginShadows();const V=p.state.shadowsArray;yt.render(V,b,F),Jt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const tt=F.cameras;if(O.length>0)for(let ht=0,gt=tt.length;ht<gt;ht++){const ft=tt[ht];sl(G,O,b,ft)}Yt&&St.render(b);for(let ht=0,gt=tt.length;ht<gt;ht++){const ft=tt[ht];il(m,b,ft,ft.viewport)}}else O.length>0&&sl(G,O,b,F),Yt&&St.render(b),il(m,b,F);L!==null&&C===0&&(Ht.updateMultisampleRenderTarget(L),Ht.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(x,b,F),ct.resetDefaultState(),S=-1,w=null,M.pop(),M.length>0?(p=M[M.length-1],Jt===!0&&rt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Br(b,F,V,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||de.intersectsSprite(b)){G&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(J);const ht=k.update(b),gt=b.material;gt.visible&&m.push(b,ht,gt,V,Nt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||de.intersectsObject(b))){const ht=k.update(b),gt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Nt.copy(ht.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(J)),Array.isArray(gt)){const ft=ht.groups;for(let Ct=0,Ft=ft.length;Ct<Ft;Ct++){const At=ft[Ct],Wt=gt[At.materialIndex];Wt&&Wt.visible&&m.push(b,ht,Wt,V,Nt.z,At)}}else gt.visible&&m.push(b,ht,gt,V,Nt.z,null)}}const tt=b.children;for(let ht=0,gt=tt.length;ht<gt;ht++)Br(tt[ht],F,V,G)}function il(b,F,V,G){const O=b.opaque,tt=b.transmissive,ht=b.transparent;p.setupLightsView(V),Jt===!0&&rt.setGlobalState(x.clippingPlanes,V),G&&xt.viewport(D.copy(G)),O.length>0&&ws(O,F,V),tt.length>0&&ws(tt,F,V),ht.length>0&&ws(ht,F,V),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function sl(b,F,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new pi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Ms:yn,minFilter:ui,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[G.id],ht=G.viewport||D;tt.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);const gt=x.getRenderTarget(),ft=x.getActiveCubeFace(),Ct=x.getActiveMipmapLevel();x.setRenderTarget(tt),x.getClearColor(W),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&St.render(V);const Ft=x.toneMapping;x.toneMapping=Xn;const At=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Jt===!0&&rt.setGlobalState(x.clippingPlanes,G),ws(b,V,G),Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let te=0,ve=F.length;te<ve;te++){const ce=F[te],ie=ce.object,Rt=ce.geometry,me=ce.material,jt=ce.group;if(me.side===Xe&&ie.layers.test(G.layers)){const Ye=me.side;me.side=Ge,me.needsUpdate=!0,rl(ie,V,G,Rt,me,jt),me.side=Ye,me.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ht.updateMultisampleRenderTarget(tt),Ht.updateRenderTargetMipmap(tt))}x.setRenderTarget(gt,ft,Ct),x.setClearColor(W,q),At!==void 0&&(G.viewport=At),x.toneMapping=Ft}function ws(b,F,V){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,tt=b.length;O<tt;O++){const ht=b[O],gt=ht.object,ft=ht.geometry,Ct=ht.group;let Ft=ht.material;Ft.allowOverride===!0&&G!==null&&(Ft=G),gt.layers.test(V.layers)&&rl(gt,F,V,ft,Ft,Ct)}}function rl(b,F,V,G,O,tt){b.onBeforeRender(x,F,V,G,O,tt),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(x,F,V,G,b,tt),O.transparent===!0&&O.side===Xe&&O.forceSinglePass===!1?(O.side=Ge,O.needsUpdate=!0,x.renderBufferDirect(V,F,G,O,b,tt),O.side=Yn,O.needsUpdate=!0,x.renderBufferDirect(V,F,G,O,b,tt),O.side=Xe):x.renderBufferDirect(V,F,G,O,b,tt),b.onAfterRender(x,F,V,G,O,tt)}function bs(b,F,V){F.isScene!==!0&&(F=Et);const G=Mt.get(b),O=p.state.lights,tt=p.state.shadowsArray,ht=O.state.version,gt=$.getParameters(b,O.state,tt,F,V),ft=$.getProgramCacheKey(gt);let Ct=G.programs;G.environment=b.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(b.isMeshStandardMaterial?xe:Ee).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",K),Ct=new Map,G.programs=Ct);let Ft=Ct.get(ft);if(Ft!==void 0){if(G.currentProgram===Ft&&G.lightsStateVersion===ht)return ol(b,gt),Ft}else gt.uniforms=$.getUniforms(b),b.onBeforeCompile(gt,x),Ft=$.acquireProgram(gt,ft),Ct.set(ft,Ft),G.uniforms=gt.uniforms;const At=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=rt.uniform),ol(b,gt),G.needsLights=uu(b),G.lightsStateVersion=ht,G.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.directionalShadowMap.value=O.state.directionalShadowMap,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotShadowMap.value=O.state.spotShadowMap,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMap.value=O.state.pointShadowMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ft,G.uniformsList=null,Ft}function al(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Mr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ol(b,F){const V=Mt.get(b);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function cu(b,F,V,G,O){F.isScene!==!0&&(F=Et),Ht.resetTextureUnits();const tt=F.fog,ht=G.isMeshStandardMaterial?F.environment:null,gt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:qi,ft=(G.isMeshStandardMaterial?xe:Ee).get(G.envMap||ht),Ct=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!V.morphAttributes.position,Wt=!!V.morphAttributes.normal,te=!!V.morphAttributes.color;let ve=Xn;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ve=x.toneMapping);const ce=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ie=ce!==void 0?ce.length:0,Rt=Mt.get(G),me=p.state.lights;if(Jt===!0&&(j===!0||b!==w)){const ke=b===w&&G.id===S;rt.setState(G,b,ke)}let jt=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==me.state.version||Rt.outputColorSpace!==gt||O.isBatchedMesh&&Rt.batching===!1||!O.isBatchedMesh&&Rt.batching===!0||O.isBatchedMesh&&Rt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Rt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Rt.instancing===!1||!O.isInstancedMesh&&Rt.instancing===!0||O.isSkinnedMesh&&Rt.skinning===!1||!O.isSkinnedMesh&&Rt.skinning===!0||O.isInstancedMesh&&Rt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Rt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Rt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Rt.instancingMorph===!1&&O.morphTexture!==null||Rt.envMap!==ft||G.fog===!0&&Rt.fog!==tt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==rt.numPlanes||Rt.numIntersection!==rt.numIntersection)||Rt.vertexAlphas!==Ct||Rt.vertexTangents!==Ft||Rt.morphTargets!==At||Rt.morphNormals!==Wt||Rt.morphColors!==te||Rt.toneMapping!==ve||Rt.morphTargetsCount!==ie)&&(jt=!0):(jt=!0,Rt.__version=G.version);let Ye=Rt.currentProgram;jt===!0&&(Ye=bs(G,F,O));let gi=!1,$e=!1,Zi=!1;const ge=Ye.getUniforms(),nn=Rt.uniforms;if(xt.useProgram(Ye.program)&&(gi=!0,$e=!0,Zi=!0),G.id!==S&&(S=G.id,$e=!0),gi||w!==b){xt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ge.setValue(I,"projectionMatrix",b.projectionMatrix),ge.setValue(I,"viewMatrix",b.matrixWorldInverse);const We=ge.map.cameraPosition;We!==void 0&&We.setValue(I,mt.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&ge.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),w!==b&&(w=b,$e=!0,Zi=!0)}if(O.isSkinnedMesh){ge.setOptional(I,O,"bindMatrix"),ge.setOptional(I,O,"bindMatrixInverse");const ke=O.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ge.setValue(I,"boneTexture",ke.boneTexture,Ht))}O.isBatchedMesh&&(ge.setOptional(I,O,"batchingTexture"),ge.setValue(I,"batchingTexture",O._matricesTexture,Ht),ge.setOptional(I,O,"batchingIdTexture"),ge.setValue(I,"batchingIdTexture",O._indirectTexture,Ht),ge.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(I,"batchingColorTexture",O._colorsTexture,Ht));const sn=V.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&it.update(O,V,Ye),($e||Rt.receiveShadow!==O.receiveShadow)&&(Rt.receiveShadow=O.receiveShadow,ge.setValue(I,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(nn.envMap.value=ft,nn.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),$e&&(ge.setValue(I,"toneMappingExposure",x.toneMappingExposure),Rt.needsLights&&hu(nn,Zi),tt&&G.fog===!0&&Z.refreshFogUniforms(nn,tt),Z.refreshMaterialUniforms(nn,G,X,nt,p.state.transmissionRenderTarget[b.id]),Mr.upload(I,al(Rt),nn,Ht)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Mr.upload(I,al(Rt),nn,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(I,"center",O.center),ge.setValue(I,"modelViewMatrix",O.modelViewMatrix),ge.setValue(I,"normalMatrix",O.normalMatrix),ge.setValue(I,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ke=G.uniformsGroups;for(let We=0,Hr=ke.length;We<Hr;We++){const Zn=ke[We];zt.update(Zn,Ye),zt.bind(Zn,Ye)}}return Ye}function hu(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function uu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,F,V){const G=Mt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(b.texture).__webglTexture=F,Mt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const V=Mt.get(b);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};const du=I.createFramebuffer();this.setRenderTarget=function(b,F=0,V=0){L=b,E=F,C=V;let G=!0,O=null,tt=!1,ht=!1;if(b){const ft=Mt.get(b);if(ft.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(b);else if(ft.__hasExternalTextures)Ht.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const At=b.depthTexture;if(ft.__boundDepthTexture!==At){if(At!==null&&Mt.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(b)}}const Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);const Ft=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?O=Ft[F][V]:O=Ft[F],tt=!0):b.samples>0&&Ht.useMultisampledRTT(b)===!1?O=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ft)?O=Ft[V]:O=Ft,D.copy(b.viewport),N.copy(b.scissor),B=b.scissorTest}else D.copy(Tt).multiplyScalar(X).floor(),N.copy(Gt).multiplyScalar(X).floor(),B=se;if(V!==0&&(O=du),xt.bindFramebuffer(I.FRAMEBUFFER,O)&&G&&xt.drawBuffers(b,O),xt.viewport(D),xt.scissor(N),xt.setScissorTest(B),tt){const ft=Mt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,V)}else if(ht){const ft=F;for(let Ct=0;Ct<b.textures.length;Ct++){const Ft=Mt.get(b.textures[Ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ct,Ft.__webglTexture,V,ft)}}else if(b!==null&&V!==0){const ft=Mt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ft.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(b,F,V,G,O,tt,ht,gt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){xt.bindFramebuffer(I.FRAMEBUFFER,ft);try{const Ct=b.textures[gt],Ft=Ct.format,At=Ct.type;if(!Ut.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&V>=0&&V<=b.height-O&&(b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,V,G,O,wt.convert(Ft),wt.convert(At),tt))}finally{const Ct=L!==null?Mt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,F,V,G,O,tt,ht,gt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(F>=0&&F<=b.width-G&&V>=0&&V<=b.height-O){xt.bindFramebuffer(I.FRAMEBUFFER,ft);const Ct=b.textures[gt],Ft=Ct.format,At=Ct.type;if(!Ut.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+gt),I.readPixels(F,V,G,O,wt.convert(Ft),wt.convert(At),0);const te=L!==null?Mt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(I.FRAMEBUFFER,te);const ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bd(I,ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Wt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(Wt),I.deleteSync(ve),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,V=0){const G=Math.pow(2,-V),O=Math.floor(b.image.width*G),tt=Math.floor(b.image.height*G),ht=F!==null?F.x:0,gt=F!==null?F.y:0;Ht.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ht,gt,O,tt),xt.unbindTexture()};const fu=I.createFramebuffer(),pu=I.createFramebuffer();this.copyTextureToTexture=function(b,F,V=null,G=null,O=0,tt=null){tt===null&&(O!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=O,O=0):tt=0);let ht,gt,ft,Ct,Ft,At,Wt,te,ve;const ce=b.isCompressedTexture?b.mipmaps[tt]:b.image;if(V!==null)ht=V.max.x-V.min.x,gt=V.max.y-V.min.y,ft=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Ft=V.min.y,At=V.isBox3?V.min.z:0;else{const sn=Math.pow(2,-O);ht=Math.floor(ce.width*sn),gt=Math.floor(ce.height*sn),b.isDataArrayTexture?ft=ce.depth:b.isData3DTexture?ft=Math.floor(ce.depth*sn):ft=1,Ct=0,Ft=0,At=0}G!==null?(Wt=G.x,te=G.y,ve=G.z):(Wt=0,te=0,ve=0);const ie=wt.convert(F.format),Rt=wt.convert(F.type);let me;F.isData3DTexture?(Ht.setTexture3D(F,0),me=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ht.setTexture2DArray(F,0),me=I.TEXTURE_2D_ARRAY):(Ht.setTexture2D(F,0),me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const jt=I.getParameter(I.UNPACK_ROW_LENGTH),Ye=I.getParameter(I.UNPACK_IMAGE_HEIGHT),gi=I.getParameter(I.UNPACK_SKIP_PIXELS),$e=I.getParameter(I.UNPACK_SKIP_ROWS),Zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,At);const ge=b.isDataArrayTexture||b.isData3DTexture,nn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const sn=Mt.get(b),ke=Mt.get(F),We=Mt.get(sn.__renderTarget),Hr=Mt.get(ke.__renderTarget);xt.bindFramebuffer(I.READ_FRAMEBUFFER,We.__webglFramebuffer),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hr.__webglFramebuffer);for(let Zn=0;Zn<ft;Zn++)ge&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,O,At+Zn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,tt,ve+Zn)),I.blitFramebuffer(Ct,Ft,ht,gt,Wt,te,ht,gt,I.DEPTH_BUFFER_BIT,I.NEAREST);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||Mt.has(b)){const sn=Mt.get(b),ke=Mt.get(F);xt.bindFramebuffer(I.READ_FRAMEBUFFER,fu),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,pu);for(let We=0;We<ft;We++)ge?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,sn.__webglTexture,O,At+We):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,sn.__webglTexture,O),nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,tt,ve+We):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,tt),O!==0?I.blitFramebuffer(Ct,Ft,ht,gt,Wt,te,ht,gt,I.COLOR_BUFFER_BIT,I.NEAREST):nn?I.copyTexSubImage3D(me,tt,Wt,te,ve+We,Ct,Ft,ht,gt):I.copyTexSubImage2D(me,tt,Wt,te,Ct,Ft,ht,gt);xt.bindFramebuffer(I.READ_FRAMEBUFFER,null),xt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(me,tt,Wt,te,ve,ht,gt,ft,ie,Rt,ce.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(me,tt,Wt,te,ve,ht,gt,ft,ie,ce.data):I.texSubImage3D(me,tt,Wt,te,ve,ht,gt,ft,ie,Rt,ce):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Wt,te,ht,gt,ie,Rt,ce.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Wt,te,ce.width,ce.height,ie,ce.data):I.texSubImage2D(I.TEXTURE_2D,tt,Wt,te,ht,gt,ie,Rt,ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ye),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gi),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zi),tt===0&&F.generateMipmaps&&I.generateMipmap(me),xt.unbindTexture()},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&Ht.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ht.setTextureCube(b,0):b.isData3DTexture?Ht.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ht.setTexture2DArray(b,0):Ht.setTexture2D(b,0),xt.unbindTexture()},this.resetState=function(){E=0,C=0,L=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const __=115;class v_{constructor(t,e,n){R(this,"mesh");R(this,"tint");R(this,"run",null);R(this,"room",0);R(this,"count",0);this.scene=t,this.shape=e,this.shadow=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,i=new le;for(const[c,h]of Object.entries(n.attributes))i.setAttribute(c,h);i.setIndex(n.index);const s=()=>new Dn(new Float32Array(t*4),4).setUsage(Sl),[a,o]=[s(),n.attributes.gear?s():null];this.tint&&a.array.set(this.tint.array),this.run&&o&&o.array.set(this.run.array),i.setAttribute("tint",a),o&&i.setAttribute("run",o);const l=new Ne(i,this.shape.material,t);l.instanceMatrix.setUsage(Sl),e&&l.instanceMatrix.array.set(e.instanceMatrix.array),l.frustumCulled=!1,l.castShadow=this.shadow&&this.shape.detail<2&&this.shape.part!=="gear",l.receiveShadow=!0,e&&this.drop(e),this.scene.add(l),this.mesh=l,this.tint=a,this.run=o,this.room=t}add(t,e,n,i){this.count===this.room&&this.grow(this.room*2);const s=this.count++;this.mesh.setMatrixAt(s,t),this.tint.setXYZW(s,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(s,(i==null?void 0:i.x)??0,(i==null?void 0:i.y)??0,(i==null?void 0:i.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}class x_{constructor(t){R(this,"near",new Map);R(this,"far",new Map);R(this,"frustum",new Nr);R(this,"eye",new A);R(this,"perMetre",1);R(this,"m",new Dt);R(this,"t",new Dt);R(this,"b",new Dt);R(this,"sphere",new jn);R(this,"thrift",1);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<__**2,i=n?this.near:this.far;let s=i.get(t.geometry);return s||i.set(t.geometry,s=new v_(this.scene,t,n)),s}detail(t,e,n,i){const s=e/this.thrift,a=t.shapes.some(o=>o.detail===1);return s>=(a?n:Math.min(n,58))?0:a&&s>=i?1:t.shapes.some(o=>o.detail===2)?2:a?1:0}put(t,e,n,i,s=210,a=20){var h;const o=this.sphere.center.setFromMatrixPosition(e),l=Math.max(t.radius,t.height)*n;if(this.sphere.radius=l*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const c=this.detail(t,this.size(o,l),s,a);for(const u of t.shapes){if(u.detail!==c)continue;let d=e;if(u.part==="turret"||u.part==="barrel"){const f=((h=t.shapes.find(g=>g.detail===c&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(i.turret??0).setPosition(f),i.loose&&this.t.premultiply(i.loose),d=this.m.multiplyMatrices(e,this.t),u.part==="barrel"&&(this.b.makeRotationZ(i.barrel??0).setPosition(u.at.x-(i.kick??0),u.at.y,u.at.z),d=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),d=this.m.multiplyMatrices(e,this.b));this.batch(u,o).add(d,i.tint,i.burnt??0,i.run??null)}return!0}man(t,e,n,i,s=1,a="idle"){const o=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*s,!this.frustum.intersectsSphere(this.sphere))return;const l=this.size(o,s)/this.thrift>110?0:1,c=t.shapes.find(h=>h.part===e&&h.detail===l)??t.shapes.find(h=>h.part===a&&h.detail===l);c&&this.batch(c,o).add(n,i,0,null)}end(){for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear()}}const Tc={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},Ki=new Pt,zr=new A,ye={middle:new Pt,top:new Pt,cloud:new Pt,clouds:{value:0},pictures:new Pt,ground:new Pt(1,1,1)},Ea=2600,M_=new A(34,18,34);class y_{constructor(t,e,n,i){R(this,"density",.0021);R(this,"rains",!1);R(this,"rain",null);R(this,"flash",new Df("#cfe0ff",0));R(this,"nextFlash",9);const s=_h[i],o=t!=="dusk"&&t!=="monsoon"?{...Tc.clear,haze:s.haze,below:s.below,density:s.density}:Tc[t];Ki.set(o.haze),zr.set(...o.sunAt).normalize(),ye.middle.setRGB(...o.middle),ye.top.setRGB(...o.top),ye.cloud.setRGB(...o.cloud),ye.clouds.value=o.clouds,ye.pictures.set(o.pictures),ye.ground.setRGB(...o.ground),this.density=o.density,this.rains=o.rain,n.color.set(o.sun),n.intensity=o.sunlight,n.castShadow=!o.rain,e.add(new Rf(o.above,o.below,o.daylight)),o.rain&&e.add(this.flash,this.rain=S_())}frame(t,e,n){const{rain:i,flash:s}=this;if(!i)return!1;const a=i.material.uniforms;return a.t.value=(a.t.value+t)%3600,a.eye.value.setFromMatrixPosition(e.matrixWorld),a.roof.value=n,s.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(s.intensity=1.4),!0)}}function S_(){const r=new le,t=new Float32Array(Ea*6),e=new Float32Array(Ea*2);for(let s=0;s<Ea;s++){const a=[Math.random(),Math.random(),Math.random()];t.set([...a,...a],s*6),e[s*2+1]=1}r.setAttribute("position",new qt(t,3)),r.setAttribute("end",new qt(e,1));const n=new en({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new A},box:{value:M_},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),i=new yf(r,n);return i.frustumCulled=!1,i.renderOrder=4,i}class Pr{constructor(t,e,n,i,s,a,o=new Pt(1,1,1)){R(this,"mesh");R(this,"at");R(this,"look");R(this,"count",0);this.max=s;const l=new Yh,c=new tn(1,1);a&&c.translate(0,.5,0),l.index=c.index,l.setAttribute("position",c.attributes.position),l.setAttribute("uv",c.attributes.uv),this.at=new Dn(new Float32Array(s*3),3),this.look=new Dn(new Float32Array(s*4),4),l.setAttribute("at",this.at),l.setAttribute("look",this.look),l.instanceCount=0,this.mesh=new oe(l,new en({transparent:!a,depthWrite:a,side:Xe,uniforms:{map:{value:e},grid:{value:new It(n,i)},haze:{value:Ki},den:{value:.002},tone:{value:o},day:{value:a||o.r!==1?ye.pictures:new Pt(1,1,1)}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;varying vec2 u;varying float a,f;
          void main(){
            vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
            ${a?"up=normalize(mix(vec3(0.,1.,0.),up,.4));":""}
            float c=cos(look.w),s=sin(look.w);vec2 p=position.xy;
            ${a?"p.x*=sign(look.w);":"p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);"}
            vec4 m=viewMatrix*vec4(at+(r*p.x+up*p.y)*look.x,1.);gl_Position=projectionMatrix*m;f=-m.z;
            float k=floor(look.y+.5);u=(vec2(mod(k,grid.x),grid.y-1.-floor(k/grid.x))+uv)/grid;a=look.z;}`,fragmentShader:`uniform sampler2D map;uniform vec3 haze,tone,day;uniform float den;varying vec2 u;varying float a,f;
          void main(){vec4 c=texture2D(map,u);
            ${a?"if(c.a<.42)discard;c.rgb*=a;c.a=1.;":"c.a*=a;if(c.a<.01)discard;"}
            c.rgb*=tone*day;float z=1.-exp(-den*den*f*f);gl_FragColor=vec4(mix(c.rgb,haze,z),c.a);
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,a||(this.mesh.renderOrder=2),t.add(this.mesh)}put(t,e,n,i,s,a,o){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,i,s,a,o))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const w_=6;class b_{constructor(t,e){R(this,"boards",new Map);R(this,"groups",new Map);R(this,"at",new A(1e9,0,0));R(this,"state","");this.scene=t,this.store=e}add(t){const e=this.groups.get(t.picture);e?e.push(t):this.groups.set(t.picture,[t])}async build(t){await Promise.all([...this.groups].map(async([e,n])=>{const i=await this.store.texture(`tex/${e.split(":")[0]}.webp`);i.anisotropy=8;const s=new Pr(this.scene,i,1,1,n.length,!0),a=t[e];a&&s.mesh.material.uniforms.tone.value.set(...a),this.boards.set(e,s)}))}frame(t,e,n,i,s){for(const l of this.boards.values())l.mesh.material.uniforms.den.value=i;const a=`${n}:${s.toFixed(1)}`;if(a===this.state&&Math.hypot(t.x-this.at.x,t.z-this.at.z)<w_&&Math.abs(t.y-this.at.y)<12)return;this.state=a,this.at.copy(t);const o=(1+Math.max(0,t.y-25)/40)/Math.sqrt(s);for(const[l,c]of this.groups){const h=this.boards.get(l);if(!h)continue;const u=[];for(const d of c){const f=(d.x-t.x)**2+(d.z-t.z)**2;if(f>(d.far*o)**2)continue;const g=d.prop?e.visibility(d.prop):1;g>0&&u.push({p:d,d:f,v:g})}u.sort((d,f)=>d.d-f.d),h.count=0;for(const{p:d,d:f,v:g}of u){const _=Math.min(1,(d.far*o-Math.sqrt(f))/(d.far*o*.12));h.put(d.x,d.y,d.z,d.size*g*(d.far<200?_:1),0,d.tone,d.turn)}h.flush()}}}const ue=6,et=r=>r/ue,_t=(r,t,e)=>Math.max(t,Math.min(e,r)),Pe=(r,t,e)=>r+(t-r)*e,Zt=(r,t,e)=>{const n=_t((r-t)/(e-t),0,1);return n*n*(3-2*n)},Ve=r=>Math.atan2(Math.sin(r),Math.cos(r)),E_=(r,t,e)=>r+_t(Ve(t-r),-e,e),z=(r,t)=>r+(t-r)*Math.random(),Pn=(r,t,e=0)=>{const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),l=a*a*(3-2*a),c=(h,u)=>gn(h,u,e)/4294967296;return Pe(Pe(c(n,i),c(n+1,i),o),Pe(c(n,i+1),c(n+1,i+1),o),l)},nr=(r,t,e=4)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*Pn(r,t,s),r=r*2.03+17,t=t*2.03+5,i*=.5;return n},an=10,cs=an/2,Ac=[1,5.2,9.4],Rc=1.35,T_=1.15,Cc=3,A_=11.5,R_=2200,C_=.2,P_=38,L_=105,D_=[1,2,5],Pc=`{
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
}`,tu="float glint(vec3 at,vec3 eye){vec3 q=floor(at*26.);float r=fract(sin(dot(q,vec3(12.99,78.23,37.72)))*43758.55);return step(.82,r)*pow(max(0.,sin(r*400.+dot(eye,vec3(17.,11.,23.))*(1.+r))),18.)*2.5;}";class I_{constructor(t,e,n){R(this,"pits",[]);R(this,"of");R(this,"was");R(this,"left");R(this,"filled",new Set);R(this,"look",null);R(this,"wait",0);R(this,"wheels",[]);this.map=t,this.ts=e,this.firm=n,this.of=new Uint8Array(t.width*t.height),this.was=new Uint8Array(t.width*t.height),this.left=new jo(new Uint8Array(t.width*t.height),t.width,t.height,Ur),this.left.magFilter=this.left.minFilter=dn,this.left.unpackAlignment=1;const i=_u(t).map(({tiles:s})=>{const a=s.map(l=>l%t.width),o=s.map(l=>Math.floor(l/t.width));for(const l of s)this.was[l]=1;return{x0:Math.max(0,Math.min(...a)-1),x1:Math.min(t.width,Math.max(...a)+2),y0:Math.max(0,Math.min(...o)-1),y1:Math.min(t.height,Math.max(...o)+2),tiles:[...s]}});for(let s=0;s<i.length;s++)for(let a=s+1;a<i.length;a++){const[o,l]=[i[s],i[a]];o.x0>=l.x1||l.x0>=o.x1||o.y0>=l.y1||l.y0>=o.y1||(i[s]={x0:Math.min(o.x0,l.x0),x1:Math.max(o.x1,l.x1),y0:Math.min(o.y0,l.y0),y1:Math.max(o.y1,l.y1),tiles:[...o.tiles,...l.tiles]},i.splice(a,1),a=s)}for(const s of i)this.dig(s.x0,s.y0,s.x1-s.x0,s.y1-s.y0,s.tiles)}had(t){return this.was[t]===1}covers(t,e){return this.of[e*this.map.width+t]>0}at(t,e){const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)];if(n<0||i<0||n>=this.map.width||i>=this.map.height)return null;const s=this.of[i*this.map.width+n];return s?this.pits[s-1]:null}lower(t,e){const n=this.at(t,e);if(!n)return 0;const i=_t((t/this.ts-n.x)*an,0,n.cols-1.001),s=_t((e/this.ts-n.y)*an,0,n.rows-1.001),a=Math.floor(i),o=Math.floor(s)*n.cols+a,{low:l}=n;return Pe(Pe(l[o],l[o+1],i-a),Pe(l[o+n.cols],l[o+n.cols+1],i-a),s-Math.floor(s))}dig(t,e,n,i,s){const{map:a,ts:o}=this,[l,c]=[n*an+1,i*an+1],h=o/an,d=U_(l,c,(L,S)=>{const[w,D]=[t+Math.floor((L-.5)/an),e+Math.floor((S-.5)/an)];return w>=0&&D>=0&&w<a.width&&D<a.height&&this.was[D*a.width+w]===1}).map(L=>L*h);for(let L=0;L<3;L++)F_(d,l,c,4);const f=s.reduce((L,S)=>L+S%a.width+.5,0)/s.length*o,g=s.reduce((L,S)=>L+Math.floor(S/a.width)+.5,0)/s.length*o,m=a.spawnPoints.map(L=>({dx:L.x*o-f,dz:L.y*o-g})).sort((L,S)=>Math.hypot(L.dx,L.dz)-Math.hypot(S.dx,S.dz))[0]??{dx:1,dz:0},p=Math.hypot(m.dx,m.dz)||1,[v,M]=[m.dx/p,m.dz/p],x=(L,S)=>{const[w,D]=[L-f,S-g];return w*v+D*M>-1?1-Zt(Math.abs(w*M-D*v),Cc,Cc+1.8):0},T=new Float32Array(l*c),E=new Float32Array(l*c);for(let L=0;L<c;L++)for(let S=0;S<l;S++){const[w,D]=[t*o+S*h,e*o+L*h],N=Math.min(S,L,l-1-S,c-1-L)*h,B=Zt(N,0,2.2);if(B===0)continue;const W=d[L*l+S],q=W+(Pn(w/5.5+40,D/5.5+11,21)-.5)*2.6+(Pn(w/1.6,D/1.6,22)-.5)*.7;let H=0;for(const nt of Ac)H+=Rc*Zt(q,nt,nt+T_);H-=.55*Zt(q,-2.6,-.4)*(1-Zt(q,.2,1.1))*Pn(w/3,D/3,23)*1.5,H+=(Pn(w/2.2,D/2.2,24)-.5)*.26*Zt(q,.5,2.5),H=Pe(H,Rc*Ac.length*_t((W-.3)/A_,0,1),x(w,D)),T[L*l+S]=H*B*this.firm(w,D),E[L*l+S]=Zt(q,-1.6,1.2)*B*Zt(this.firm(w,D),.35,1)}const C={x:t,y:e,w:n,h:i,cols:l,rows:c,low:T,inside:E,pieces:[],cx:f,cz:g,ground:null,meshes:null,indexes:[],shapes:null,detail:-1,key:""};C.pieces=this.strew(C,s,d,x),this.pits.push(C);for(let L=e;L<e+i;L++)for(let S=t;S<t+n;S++)this.of[L*a.width+S]=this.pits.length}strew(t,e,n,i){const{map:s,ts:a}=this,o=[],l=(u,d)=>gn(u,d,61)/4294967296,c=(u,d)=>n[_t(Math.round((d/a-t.y)*an),0,t.rows-1)*t.cols+_t(Math.round((u/a-t.x)*an),0,t.cols-1)],h=(u,d,f,g,_,m,p,v,M)=>{this.firm(d,f)>.97&&o.push({kind:u,x:d,z:f,size:g,tile:_,from:m,to:p,flat:!1,luck:v,gold:M})};for(const u of e){const[d,f]=[u%s.width,Math.floor(u/s.width)],g=_=>[(d+.08+l(u,_)*.84)*a,(f+.08+l(u,_+1)*.84)*a];for(let _=0;_<2;_++){const[m,p]=g(_*2);_===1&&l(u,50)<.45||i(m,p)>.5&&c(m,p)<8||h("heap",m,p,2.1+l(u,6+_)*1.5,u,0,9,l(u,8+_),.6+.4*l(u,52))}for(let _=0;_<7;_++){const[m,p]=g(10+_*2);h("chunk",m,p,.24+l(u,30+_)**3*.62,u,_/8,9,l(u,40+_),l(u,60+_)<.6?.9:.25)}for(let _=0;_<3;_++){const[m,p]=g(70+_*2);if(c(m,p)>1.4||i(m,p)>.05)continue;const M=1.1+l(u,80+_)**2*1.5,x=l(u,84+_);h("boulder",m,p,M,u,.5,9,x,1);for(let T=0;T<3;T++){const E=x*6+T*2.1;h("boulder",m+Math.cos(E)*M*.42,p+Math.sin(E)*M*.42,M*(.42+.1*T),u,0,.5,(x*7+T*.3)%1,1),h("chunk",m+Math.cos(E)*M*.5,p+Math.sin(E)*M*.5,M*.27,u,-1,0,(x*5+T*.3)%1,0)}}}return o.sort((u,d)=>d.size-u.size)}fill(t,e,n,i){const s=`${t},${e},${n},${i}`;if(this.filled.has(s))return;this.filled.add(s);const{ts:a}=this;for(const o of this.pits){if(t+n<=o.x||e+i<=o.y||t>=o.x+o.w||e>=o.y+o.h)continue;const l=a/an;for(let c=0;c<o.rows;c++)for(let h=0;h<o.cols;h++){const[u,d]=[o.x*a+h*l,o.y*a+c*l],f=Math.hypot(Math.max(t*a-u,0,u-(t+n)*a),Math.max(e*a-d,0,d-(e+i)*a));f<5&&(o.low[c*o.cols+h]*=Zt(f,1.2,5))}o.pieces=o.pieces.filter(c=>c.x<t*a-1||c.z<e*a-1||c.x>(t+n)*a+1||c.z>(e+i)*a+1),o.key="",this.look&&this.lay(o)}}paint(t){t.uniforms.oreMap={value:this.left},t.uniforms.oreSize={value:new It(this.map.width*this.ts,this.map.height*this.ts)},t.vertexShader=`attribute float mine;varying float vMine;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMine=mine;`),t.fragmentShader=`uniform sampler2D oreMap;uniform vec2 oreSize;varying float vMine;float mineGold=0.;
${tu}
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(1.,.66,.16)*mineGold*glint(vAt,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)}build(t,e,n){this.look={group:t,material:e,ground:n};const i={heap:[yr(),yr(4,9),yr(2,6)],chunk:[ki(1,3),ki(0,3),ki(0,3)],boulder:[ki(2,8),ki(1,8),ki(0,8)]},s=Po(!1),a=Po(!0);for(const o of this.pits){this.lay(o),o.shapes={heap:[],chunk:[],boulder:[]};const l=c=>{const h=Math.max(1,o.pieces.filter(g=>g.kind===c).length),u=new Dn(new Float32Array(h*2),2),d=i[c].map(g=>{const _=new le;for(const m of["position","normal"])_.setAttribute(m,g.attributes[m]);return _.setIndex(g.index),_.setAttribute("lode",u)});o.shapes[c]=d;const f=new Ne(d[0],c==="heap"?s:a,h);return f.count=0,f.receiveShadow=!0,f.boundingSphere=new jn(new A(o.cx,n.height(o.cx,o.cz)+2,o.cz),Math.hypot(o.w,o.h)*this.ts*.5+3),t.add(f),f};o.meshes={heap:l("heap"),chunk:l("chunk"),boulder:l("boulder")}}this.measure()}lay(t){const{group:e,material:n,ground:i}=this.look,{cols:s,rows:a}=t,o=this.ts/an,[l,c]=[t.x*this.ts,t.y*this.ts],h=new Float32Array(s*a*3),u=new Float32Array(s*a*3),d=new Float32Array(s*a*4),f=new Float32Array(s*a*3),g=(v,M)=>h[(M*s+v)*3+1];for(let v=0;v<a;v++)for(let M=0;M<s;M++){const[x,T,E]=[l+M*o,c+v*o,v*s+M];h.set([x,i.height(x,T),T],E*3),d.set(i.soil(x,T),E*4),f.set(i.cover(x,T),E*3)}const _=(v,M,x,T,E)=>{if(E===0)return;const[C,L]=[g(v-x*E,M-T*E),g(v+x*(cs-E),M+T*(cs-E))];h[(M*s+v)*3+1]=Pe(C,L,E/cs)};for(const v of[0,a-1])for(let M=0;M<s;M++)_(M,v,1,0,M%cs);for(const v of[0,s-1])for(let M=0;M<a;M++)_(v,M,0,1,M%cs);const m=new A;for(let v=0;v<a;v++)for(let M=0;M<s;M++)M===0||v===0||M===s-1||v===a-1?i.lean(l+M*o,c+v*o,m):m.set(g(M-1,v)-g(M+1,v),2*o,g(M,v-1)-g(M,v+1)).normalize(),m.toArray(u,(v*s+M)*3);t.indexes=D_.map(v=>{const M=[];for(let x=0;x<a-1;x+=v)for(let T=0;T<s-1;T+=v){const[E,C,L,S]=[x*s+T,x*s+T+v,(x+v)*s+T,(x+v)*s+T+v];Math.abs(h[E*3+1]-h[S*3+1])<Math.abs(h[C*3+1]-h[L*3+1])?M.push(E,L,S,E,S,C):M.push(E,L,C,C,L,S)}return new ae(new Uint32Array(M),1)});const p=new le;if(p.setAttribute("position",new ae(h,3)),p.setAttribute("normal",new ae(u,3)),p.setAttribute("soil",new ae(d,4)),p.setAttribute("cover",new ae(f,3)),p.setAttribute("mine",new ae(t.inside,1)),p.setIndex(t.indexes[Math.max(0,t.detail)]),t.ground){t.ground.geometry.dispose(),t.ground.geometry=p;return}t.ground=new oe(p,n),t.ground.receiveShadow=!0,e.add(t.ground)}share(t){return this.map.tiles[t]==="ore"?_t(this.map.oreAmount[t]/R_,0,1):0}measure(){const t=this.left.image.data;let e=!1;for(let n=0;n<t.length;n++){if(!this.was[n])continue;const i=Math.round(this.share(n)*255);i!==t[n]&&(e=!0),t[n]=i}e&&(this.left.needsUpdate=!0)}press(t,e){this.at(t,e)&&this.wheels.push({x:t,z:e})}frame(t,e,n){if(!(!this.look||(this.wait-=e)>0)){this.wait=C_,this.measure();for(const i of this.pits){for(const h of this.wheels)if(this.at(h.x,h.z)===i)for(const u of i.pieces)u.flat||Math.abs(u.x-h.x)>2.7||Math.abs(u.z-h.z)>2.7||(u.flat=!0,i.key="");const s=(Math.hypot(t.x-i.cx,t.z-i.cz)-Math.hypot(i.w,i.h)*this.ts*.35)*n,a=h=>i.detail>=0&&i.detail<=h?6:0,o=s<P_+a(0)?0:s<L_+a(1)?1:2;let l=0;for(const h of i.pieces)l+=Math.round(this.share(h.tile)*40);const c=`${o}:${l}`;c!==i.key&&(i.key=c,this.simplify(i,o),this.place(i,o))}this.wheels.length=0}}simplify(t,e){if(t.detail!==e){t.detail=e,t.ground.geometry.setIndex(t.indexes[e]);for(const[n,i]of Object.entries(t.meshes))i.geometry=t.shapes[n][e],i.castShadow=e===0&&n!=="chunk"}}place(t,e){const n=new _e,i=new A,{height:s,lean:a}=this.look.ground,o={heap:0,chunk:0,boulder:0};for(const l of t.pieces){const c=this.share(l.tile);if(!(c>l.from||l.from===0&&c>0||l.to===0&&c===0)||c>l.to||l.size<[0,.6,1.1][e])continue;const h=t.meshes[l.kind],u=o[l.kind];if(u>=h.instanceMatrix.count)continue;o[l.kind]++;const d=l.kind==="heap"?l.size*(.42+.58*Math.sqrt(c)):l.size,f=l.luck;l.kind==="heap"?(a(l.x,l.z,i),n.quaternion.setFromUnitVectors(n.up,i),n.rotateY(f*6.28),n.scale.set(d,d*(.8+.4*f)*(l.flat?.3:1),d*(.8+f*7%1*.35))):(n.rotation.set(f*13%6.28,f*6.28,f*29%6.28),n.scale.set(d,d*(.72+f*5%1*.3),d*(.8+f*11%1*.3)));const g=l.kind==="heap"?-.06:d*(l.flat?-.22:l.kind==="boulder"?.2:.16);n.position.set(l.x,s(l.x,l.z)+g,l.z),n.updateMatrix(),h.setMatrixAt(u,n.matrix),h.geometry.attributes.lode.setXY(u,l.gold,f*17)}for(const[l,c]of Object.entries(t.meshes))c.count=o[l],c.visible=c.count>0,c.instanceMatrix.needsUpdate=!0,c.geometry.attributes.lode.needsUpdate=!0}}function U_(r,t,e){const n=a=>{const o=new Float32Array(r*t);for(let c=0;c<t;c++)for(let h=0;h<r;h++)o[c*r+h]=e(h,c)===a?0:1e6;const l=(c,h,u)=>{const d=h*r+c,f=(g,_,m)=>{const[p,v]=[c+g,h+_];p>=0&&v>=0&&p<r&&v<t&&(o[d]=Math.min(o[d],o[v*r+p]+m))};f(-u,0,1),f(0,-u,1),f(-u,-u,1.41),f(u,-u,1.41)};for(let c=0;c<t;c++)for(let h=0;h<r;h++)l(h,c,1);for(let c=t-1;c>=0;c--)for(let h=r-1;h>=0;h--)l(h,c,-1);return o},[i,s]=[n(!0),n(!1)];return i.map((a,o)=>s[o]-a)}function F_(r,t,e,n){const i=new Float32Array(Math.max(t,e)),s=(a,o)=>{for(let l=0;l<a;l++){let c=0;for(let h=-n;h<=n;h++)c+=r[o(_t(l+h,0,a-1))];i[l]=c/(2*n+1)}for(let l=0;l<a;l++)r[o(l)]=i[l]};for(let a=0;a<e;a++)s(t,o=>a*t+o);for(let a=0;a<t;a++)s(e,o=>o*t+a)}function ki(r,t){const e=new Jo(.5,r),n=e.attributes.position,i=o=>gn(t,o,71)/4294967296,s=Array.from({length:9},(o,l)=>({n:new A(i(l)-.5,i(l+20)-.5,i(l+40)-.5).normalize(),d:.3+i(l+60)*.12})),a=new A;for(let o=0;o<n.count;o++){a.fromBufferAttribute(n,o),a.multiplyScalar(.9+.25*Pn(a.x*5+9,a.y*5+a.z*7+9,t));for(const l of s){const c=a.dot(l.n)-l.d;c>0&&a.addScaledVector(l.n,-c)}n.setXYZ(o,a.x,a.y,a.z)}return e.computeVertexNormals(),e}function yr(r=6,t=16){const e=[],n=[];for(let s=0;s<=r;s++)for(let a=0;a<t;a++){const o=a/t*Math.PI*2,l=s/r,c=l*.5*(.84+.32*Pn(Math.cos(o)*1.7+5,Math.sin(o)*1.7+5,31)),h=.34*(1-l)**1.15*(s===0?.93:1)+(s&&s<r?(Pn(a*(14.4/t)+3,s*(10.2/r),32)-.5)*.085:0);if(e.push(Math.cos(o)*c,Math.max(0,h),Math.sin(o)*c),s===r)continue;const[u,d]=[s*t+a,s*t+(a+1)%t];n.push(u,d,u+t,d,d+t,u+t)}const i=new le;return i.setAttribute("position",new qt(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function Po(r){const t=new Re({flatShading:r});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 lode;varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLode=lode;vSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vIn=position*vSize;`),e.fragmentShader=`varying vec2 vLode;varying vec3 vIn;varying vec3 vSize;float gold_=0.;
${tu}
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
totalEmissiveRadiance+=vec3(1.,.68,.18)*gold_*glint(vIn+vLode.y,normalize(vViewPosition))*exp(-vFogDepth*.02)*.9;`)},t.customProgramCacheKey=()=>`ra-ore-${r}`,t}const he=1.15,hs=1.55,Ta=.43,si=.55,N_=1.95,Lo=.6,O_=.18,Lc=5e3,Dc=8,Ic=[[0,-1],[1,0],[0,1],[-1,0]],Cn={map:{value:null},size:{value:new It(1,1)},tile:{value:1},any:{value:0}},eu=4,Do=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeTile,holeAny;
  float cross_(vec2 l,vec4 a){vec2 u=vec2(abs(l.x)-${he.toFixed(2)},max(-a.x-l.y,l.y-a.z)),v=vec2(max(-a.w-l.x,l.x-a.y),abs(l.y)-${he.toFixed(2)});
    return min(length(max(u,0.))+min(max(u.x,u.y),0.),length(max(v,0.))+min(max(v.x,v.y),0.));}
  float trenchAt(vec2 p){float far=9.;if(holeAny<.5)return far;vec2 t=floor(p/holeTile);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=t+vec2(i,j);if(q.x<0.||q.y<0.||q.x>=holeSize.x||q.y>=holeSize.y)continue;
      vec4 a=texture2D(holeMap,(q+.5)/holeSize)*${eu.toFixed(1)};if(a.x+a.y>0.)far=min(far,cross_(p-(q+.5)*holeTile,a));}
    return far;}`,Io="float dug=trenchAt(vAt.xz);if(dug<0.)discard;",Uc="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(.55,1.5+e1.g*2.4,dug))*.8);";function Uo(r){r.holeMap=Cn.map,r.holeSize=Cn.size,r.holeTile=Cn.tile,r.holeAny=Cn.any}class k_{constructor(t,e,n){R(this,"at",new Map);R(this,"ts");R(this,"wide");R(this,"picture");R(this,"wood");R(this,"floor");R(this,"bags");R(this,"key","");this.land=e;const{map:i}=n.state;this.ts=et(i.tileSize),this.wide=i.width,this.picture=new jo(new Uint8Array(i.width*i.height*4),i.width,i.height),this.picture.magFilter=this.picture.minFilter=qe,this.picture.needsUpdate=!0,Cn.map.value=this.picture,Cn.size.value.set(i.width,i.height),Cn.tile.value=this.ts,Cn.any.value=0,this.wood=new oe(new le,new Re({map:Nc(!1)})),this.floor=new oe(new le,new Re({map:Nc(!0)})),this.bags=new Ne(z_(),new Re({color:"#b39b6b"}),Lc),this.bags.count=0;for(const s of[this.wood,this.floor,this.bags])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.visible=!1,t.add(s)}update(t){const{state:e}=t,n=t.getVisionTeam(),i=e.trenches.filter(o=>o.progress>0&&(t.isFullVisionActive()||t.canShareVision(n,o.team)||o.known>>n&1)),s=o=>o.progress>=1?1:Math.ceil(o.progress*Dc)/(Dc+1),a=i.map(o=>`${o.id}:${s(o)}`).join();if(a!==this.key){this.key=a,this.at.clear();for(const o of i)this.land.level(o.tx,o.ty,1,1);for(const o of i)this.at.set(o.ty*this.wide+o.tx,{t:o,reach:[he,he,he,he],joined:[!1,!1,!1,!1],dug:s(o)});for(const o of this.at.values()){for(const[c,[h,u]]of Ic.entries())o.joined[c]=!!this.at.get((o.t.ty+u)*this.wide+o.t.tx+h);const l=o.joined.filter(Boolean).length;for(let c=0;c<4;c++)o.joined[c]?o.reach[c]=this.ts/2:(l===0?c%2===1:l===1&&o.joined[(c+2)%4])&&(o.reach[c]=N_)}this.cutOut(),this.build()}}cutOut(){const t=this.picture.image.data;t.fill(0);for(const[e,n]of this.at)for(let i=0;i<4;i++)t[e*4+i]=Math.round(n.reach[i]/eu*255);this.picture.needsUpdate=!0,Cn.any.value=this.at.size?1:0}build(){const t=new Fc,e=new Fc,n=new _e;let i=0;for(const{t:s,reach:a,joined:o,dug:l}of this.at.values()){const[c,h]=[(s.tx+.5)*this.ts,(s.ty+.5)*this.ts],u=hs*l,d=l===1?Ta:0,f=(m,p,v)=>this.land.height(c+m,h+p)-v,g=(m,p,v,M,x)=>{const T=[[m,p],[m,M],[v,M],[v,p]].map(([C,L])=>[c+C,f(C,L,u),h+L]),E=[[m,p],[m,M],[v,M],[v,p]].map(([C,L])=>x?[C,L]:[L,C]);e.add(T,[0,1,0],E)};g(-he,-he,he,he,!(o[0]||o[2]));const _=(m,p,v,M,x,T)=>{const E=Math.hypot(v-m,M-p);if(E<.05)return;const C=(D,N,B)=>{const[W,q]=[x*D,T*D],H=[m+W,p+q,v+W,M+q],nt=[[c+H[0],f(H[0],H[1],N),h+H[1]],[c+H[2],f(H[2],H[3],N),h+H[3]],[c+H[2],f(H[2],H[3],B),h+H[3]],[c+H[0],f(H[0],H[1],B),h+H[1]]];t.add(nt,[x,0,T],[[0,0],[E,0],[E,N-B],[0,N-B]])};if(C(0,u,-.06),d){C(si,u,u-d);const D=[[m,p],[v,M],[v+x*si,M+T*si],[m+x*si,p+T*si]];e.add(D.map(([N,B])=>[c+N,f(N,B,u-d),h+B]),[0,1,0],[[0,0],[E,0],[E,si],[0,si]])}const[L,S]=[(v-m)/E,(M-p)/E],w=Math.max(1,Math.round(E/Lo));for(let D=0;D<(l===1?2:1);D++)for(let N=0;N<w+D&&i<Lc;N++){const B=Sr(s.id*31+N*7+D*3+m*5+p*11+x*2),W=_t((N+.5-D*.5)*(E/w),.12,E-.12),[q,H]=[m+L*W-x*(.2+B*.05),p+S*W-T*(.2+B*.05)];n.position.set(c+q,f(q,H,-.08-D*O_),h+H),n.rotation.set(0,Math.atan2(-S,L)+(B-.5)*.22,(B-.5)*.12),n.scale.set(E/w/Lo*(.97+B*.08),1,.95+B*.15),n.updateMatrix(),this.bags.setMatrixAt(i++,n.matrix)}};for(const[m,[p,v]]of Ic.entries()){const M=a[m],[x,T]=[Math.abs(v),Math.abs(p)];if(M>he){const[E,C]=[he,M];g(Math.min(p*E,p*C)-x*he,Math.min(v*E,v*C)-T*he,Math.max(p*E,p*C)+x*he,Math.max(v*E,v*C)+T*he,p!==0);for(const L of[1,-1]){const[S,w]=[x*he*L,T*he*L];_(p*E+S,v*E+w,p*C+S,v*C+w,-x*L,-T*L)}}o[m]||_(p*M-x*he,v*M-T*he,p*M+x*he,v*M+T*he,-p,-v)}}for(const[s,a]of[[this.wood,t],[this.floor,e]])s.geometry.dispose(),s.geometry=a.make(),s.visible=i>0;this.bags.count=i,this.bags.visible=i>0,this.bags.instanceMatrix.needsUpdate=!0}section(t,e){if(this.at.size===0)return null;const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)],s=this.at.get(i*this.wide+n);return s?{s,lx:t-(n+.5)*this.ts,lz:e-(i+.5)*this.ts}:null}depth(t,e){const n=this.section(t,e);if(!n)return 0;const{lx:i,lz:s,s:{reach:[a,o,l,c],dug:h}}=n;return Math.abs(i)<he&&s>-a&&s<l||Math.abs(s)<he&&i>-c&&i<o?hs*h:0}place(t,e,n,i,s,a){const o=this.section(t,e);if(!o||o.s.dug<1||this.depth(t,e)===0)return null;const{joined:l}=o.s,c=(l[0]||l[2])&&!(l[1]||l[3]),[h,u]=[t-o.lx,e-o.lz],[d,f]=[Math.cos(n),-Math.sin(n)];if(i)return a.set(t+(c?0:s*.45),e+(c?s*.45:0),hs,0);const g=he-.42,_=m=>(Math.abs(m)<.12?1:Math.sign(m))*g;return c?a.set(h+_(d),u+_t(o.lz,-.9,.9)+s*.72,hs-Ta,1):a.set(h+_t(o.lx,-.9,.9)+s*.72,u+_(f),hs-Ta,1)}}class Fc{constructor(){R(this,"places",[]);R(this,"normals",[]);R(this,"uvs",[]);R(this,"index",[])}add(t,e,n){const i=this.places.length/3;for(let l=0;l<4;l++)this.places.push(...t[l]),this.normals.push(...e),this.uvs.push(n[l][0]/2,n[l][1]/2);const[s,a]=[t[1],t[2]].map(l=>l.map((c,h)=>c-t[0][h])),o=(s[1]*a[2]-s[2]*a[1])*e[0]+(s[2]*a[0]-s[0]*a[2])*e[1]+(s[0]*a[1]-s[1]*a[0])*e[2];this.index.push(...o>0?[i,i+1,i+2,i,i+2,i+3]:[i,i+2,i+1,i,i+3,i+2])}make(){const t=new le;return t.setAttribute("position",new qt(this.places,3)),t.setAttribute("normal",new qt(this.normals,3)),t.setAttribute("uv",new qt(this.uvs,2)),t.setIndex(this.index),t}}function Sr(r){const t=Math.sin(r*12.9898)*43758.5453;return t-Math.floor(t)}function z_(){const r=new Fe(1,1,1,3,2,2),t=r.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e)*2,t.getY(e)*2,t.getZ(e)*2],a=(Math.abs(n)**4+Math.abs(i)**4+Math.abs(s)**4)**.25||1;t.setXYZ(e,n/a*(Lo+.03)/2,i/a*.23/2,s/a*.38/2)}return r.computeVertexNormals(),r}function Nc(r){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle=r?"#4a3522":"#2c1e12",e.fillRect(0,0,256,256);const n=r?11:12,i=256/n;for(let a=0;a<n;a++){const o=.25+.5*Sr(a*3+(r?50:1)),l=r?7:1.5;e.fillStyle=`hsl(${27+o*8} ${28+o*12}% ${(r?27:25)+o*13}%)`,e.fillRect(a*i+l/2,0,i-l,256);for(let c=0;c<9;c++)e.fillStyle=`rgba(20,12,6,${.05+.12*Sr(a*17+c)})`,e.fillRect(a*i+l/2+Sr(a*5+c*13)*(i-l-2),0,1.2,256)}if(!r)for(const a of[18,146])e.fillStyle="#1d130b",e.fillRect(a-2,0,22,256),e.fillStyle="#5d4329",e.fillRect(a,0,16,256);const s=new In(t);return s.colorSpace=Se,s.wrapS=s.wrapT=Xi,s.anisotropy=4,s}const Ae=.25,Aa=2.4,B_=1.7,Oc=9;class H_{constructor(t,e,n){R(this,"shore");R(this,"any");R(this,"bridges",[]);this.map=t,this.ts=e,this.bed=n;const{width:i,height:s,tiles:a}=t,o=a.map(u=>u==="water"||u==="bridge");if(this.any=o.includes(!0),this.shore=new Float32Array(i*s),!this.any)return;const l=Lr(i,s,u=>o[u]),c=Lr(i,s,u=>!o[u]);for(let u=0;u<o.length;u++)this.shore[u]=o[u]?.5-c[u]:l[u]-.5;const h=new Set;for(let u=0;u<a.length;u++){if(a[u]!=="bridge"||h.has(u))continue;const d=[u];h.add(u);let[f,g,_,m]=[i,0,s,0];for(;d.length;){const p=d.pop(),[v,M]=[p%i,Math.floor(p/i)];[f,g,_,m]=[Math.min(f,v),Math.max(g,v),Math.min(_,M),Math.max(m,M)];for(const x of[v>0?p-1:-1,v<i-1?p+1:-1,p-i,p+i])x<0||x>=a.length||a[x]!=="bridge"||h.has(x)||(h.add(x),d.push(x))}this.bridges.push({x0:(f-1)*e,x1:(g+2)*e,z0:_*e,z1:(m+1)*e})}}shoreAt(t,e){if(!this.any)return 99;const{width:n,height:i}=this.map,s=_t(t/this.ts-.5,0,n-1.001),a=_t(e/this.ts-.5,0,i-1.001),[o,l]=[Math.floor(s),Math.floor(a)],c=(h,u)=>this.shore[u*n+h];return Pe(Pe(c(o,l),c(o+1,l),s-o),Pe(c(o,l+1),c(o+1,l+1),s-o),a-l)}carve(t,e){return e>5?t:Pe(Ae+.5,t,Zt(e,.2,5))-Zt(-e,-.35,1.3)*Aa}deck(t,e){for(const n of this.bridges){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)continue;const i=(n.z0+n.z1)/2,s=(t-n.x0)/(n.x1-n.x0),a=Math.min(Zt(t-n.x0,0,Oc),Zt(n.x1-t,0,Oc));return Pe(Pe(this.bed(n.x0,i),this.bed(n.x1,i),s),Ae+B_,a)+.04}return null}sheet(t){if(!this.any)return null;const{ts:e}=this,{width:n,height:i}=this.map,s=Math.ceil(t/e),a=[],o=[],l=[],c=new Map,h=n+s*2+1,u=(g,_)=>{const m=(_+s)*h+g+s;let p=c.get(m);return p===void 0&&(c.set(m,p=o.length),a.push(g*e,Ae,_*e),o.push(Ae-this.bed(g*e,_*e))),p};for(let g=-s;g<i+s;g++)for(let _=-s;_<n+s;_++){if(this.shoreAt((_+.5)*e,(g+.5)*e)>.95)continue;const[m,p,v,M]=[u(_,g),u(_+1,g),u(_,g+1),u(_+1,g+1)];l.push(m,v,p,p,v,M)}const d=new le;d.setAttribute("position",new qt(a,3)),d.setAttribute("deep",new qt(o,1)),d.setIndex(l);const f=new oe(d,G_());return f.frustumCulled=!1,f.renderOrder=1,f}build(){const t=new di;if(!this.bridges.length)return t;const e=new _e,n=new Fe(1,1,1),i=[],s=[],a=[];for(const o of this.bridges){const[l,c]=[o.z1-o.z0,(o.z0+o.z1)/2],h=Math.round((o.x1-o.x0)/1.33),u=(o.x1-o.x0)/h,d=f=>this.deck(_t(f,o.x0,o.x1),c);for(let f=0;f<h;f++){const g=o.x0+(f+.5)*u,_=Math.atan2(d(g+u/2)-d(g-u/2),u),m=d(g);for(let p=0;p<4;p++)i.push([g+(p-1.5)*u/4,m-.12+(p-1.5)*u/4*Math.tan(_),c,u/4-.035,.2,l,_]);for(const p of[-1,1]){const v=c+p*(l/2+.02);s.push([g,m-.35,v,u+.04,.5,.16,_]),s.push([g,m+1,v,u+.04,.09,.09,_],[g,m+.55,v,u+.04,.06,.06,_]),f%2===0&&s.push([g,m+.45,v,.1,1.15,.1,0])}if(f%6===3&&m>Ae+1)for(const p of[-.36,0,.36])a.push([g,(m+Ae-Aa-.6)/2,c+p*l,1,m-Ae+Aa+.6-.4,1.3,0])}}for(const[o,l]of[[i,"#6d5a43"],[s,"#575c54"],[a,"#8b8474"]]){const c=new Ne(n,new Re({color:l}),o.length);o.forEach(([h,u,d,f,g,_,m],p)=>{e.position.set(h,u,d),e.scale.set(f,g,_),e.rotation.set(0,0,m),e.updateMatrix(),c.setMatrixAt(p,e.matrix)}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,t.add(c)}return t}}function Lr(r,t,e){const n=new Float32Array(r*t).fill(1e6);for(let s=0;s<n.length;s++)e(s)&&(n[s]=0);const i=(s,a,o)=>{const l=a*r+s;for(const[c,h,u]of o){const[d,f]=[s+c,a+h];d>=0&&f>=0&&d<r&&f<t&&(n[l]=Math.min(n[l],n[f*r+d]+u))}};for(let s=0;s<t;s++)for(let a=0;a<r;a++)i(a,s,[[-1,0,1],[0,-1,1],[-1,-1,1.41],[1,-1,1.41]]);for(let s=t-1;s>=0;s--)for(let a=r-1;a>=0;a--)i(a,s,[[1,0,1],[0,1,1],[1,1,1.41],[-1,1,1.41]]);return n}function V_(){const t=new Float32Array(16384),e=Array.from({length:26},(o,l)=>{const c=l*2.399,h=2+l*7%11;return[Math.round(Math.cos(c)*h),Math.round(Math.sin(c)*h),l*1.7,1/(h+2)]});for(let o=0;o<128;o++)for(let l=0;l<128;l++)for(const[c,h,u,d]of e)t[o*128+l]+=d*Math.sin((l*c+o*h)/128*Math.PI*2+u);const n=document.createElement("canvas");n.width=n.height=128;const i=n.getContext("2d"),s=i.createImageData(128,128);for(let o=0;o<128;o++)for(let l=0;l<128;l++){const c=(h,u)=>t[(u+128)%128*128+(h+128)%128];s.data.set([128+(c(l+1,o)-c(l-1,o))*150,128+(c(l,o+1)-c(l,o-1))*150,128+c(l,o)*60,255],(o*128+l)*4)}i.putImageData(s,0,0);const a=new In(n);return a.wrapS=a.wrapT=Xi,a}const Fo={value:0};function G_(){return new en({transparent:!0,depthWrite:!1,uniforms:{waves:{value:V_()},t:Fo,haze:{value:Ki},middle:{value:ye.middle},sun:{value:zr},day:{value:ye.pictures},clouds:ye.clouds,den:{value:.002}},vertexShader:`attribute float deep;varying float d,f;varying vec3 p;
      void main(){p=position;d=deep;vec4 m=viewMatrix*vec4(position,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform sampler2D waves;uniform vec3 haze,middle,sun,day;uniform float t,den,clouds;varying float d,f;varying vec3 p;
      void main(){
        vec3 a=texture2D(waves,p.xz/9.+vec2(.012,.045)*t).rgb,b=texture2D(waves,p.zx/23.+vec2(-.021,.009)*t).rgb;
        vec2 s=(a.xy+b.xy-1.)*.36*exp(-f*.012);vec3 n=normalize(vec3(s.x,1.,s.y)),v=normalize(cameraPosition-p);
        float k=max(dot(n,v),0.),fres=.04+.9*pow(1.-k,4.);vec3 r=reflect(-v,n);
        vec3 sky=mix(haze,middle,smoothstep(0.,.45,max(r.y,0.)));
        float dd=d+(a.z-.5)*.18;
        vec3 body=mix(vec3(.105,.105,.058),vec3(.018,.052,.050),smoothstep(.1,1.7,dd))*day;
        vec3 c=mix(body,sky,fres);c+=vec3(1.,.9,.7)*pow(max(dot(r,sun),0.),260.)*1.6*step(clouds,.9);
        float foam=smoothstep(.20,.04,dd)*smoothstep(-.06,.03,dd)*(.35+.65*b.z);c=mix(c,vec3(.62,.63,.58)*day,foam*.55);
        float z=1.-exp(-den*den*f*f);
        gl_FragColor=vec4(mix(c,haze,z),max(smoothstep(-.03,.55,dd)*.93,foam*.5));
        #include <colorspace_fragment>
      }`})}const W_=new $t(1,1,1,0),Ra=7.4/ue,ir=420,Hn=32,kc=[[0,0],[1.9,0],[-1.9,0],[0,1.9],[0,-1.9]];class X_{constructor(t,e,n){R(this,"width");R(this,"depth");R(this,"inRock");R(this,"scenery");R(this,"group",new di);R(this,"homes",[]);R(this,"flora");R(this,"trunks",[]);R(this,"biome");R(this,"waters");R(this,"wood",null);R(this,"shade",null);R(this,"mines");R(this,"planted","");R(this,"water",null);R(this,"sky");R(this,"groundOf");R(this,"ts");R(this,"clearable");R(this,"roads");this.scene=t,this.store=e,this.state=n;const{map:i}=n;if(this.ts=et(i.tileSize),this.width=i.width*this.ts,this.depth=i.height*this.ts,this.biome=_h[i.theme],this.flora=new b_(t,e),this.inRock=vu(i),this.waters=new H_(i,this.ts,(o,l)=>this.bed(o,l)),this.mines=new I_(i,this.ts,(o,l)=>(1-Zt(this.rockAt(o,l),0,.7))*Zt(this.waters.shoreAt(o,l),1.3,2.6)),i.tiles.includes("forest")){const o=Lr(i.width,i.height,c=>i.tiles[c]==="forest"),l=Lr(i.width,i.height,c=>i.tiles[c]!=="forest");this.wood=o.map((c,h)=>c>0?c-.5:.5-l[h])}const s={...i,tiles:i.tiles.map((o,l)=>this.mines.had(l)?"ore":o)},a=xu(s);this.scenery=new Mu(yu(s,a,n.oilDerricks)),this.sky=this.paintSky(),t.add(this.group),this.clearable=[...this.scenery.props.filter(o=>o.stands),...this.scenery.fields],this.roads=a.map(o=>o.map(l=>({x:et(l.x),z:et(l.y)})))}rockAt(t,e){const{width:n,height:i}=this.state.map,s=_t(t/this.ts-.5,0,n-1.001),a=_t(e/this.ts-.5,0,i-1.001),o=Math.floor(s),l=Math.floor(a),c=(h,u)=>this.inRock[u*n+h];return Pe(Pe(c(o,l),c(o+1,l),s-o),Pe(c(o,l+1),c(o+1,l+1),s-o),a-l)}get props(){return this.scenery.props}height(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95?this.bed(t,e):this.waters.deck(t,e)??Math.max(this.bed(t,e),Ae-.45)}bed(t,e){var l,c;const{biome:n}=this;let i=n.hills*nr(t/61+20,e/61+20,3)+.16*Pn(t/6,e/6,7);const s=this.rockAt(t,e);if(s>.02){const h=s<1?s*(1.6-.6*s):1+(s-1)*.62,u=Math.abs(nr(t/13+3,e/13+9,3)-.44)*2.6;i+=n.rock*h*(.52+.95*_t(u,0,1))}const a=((l=this.waters)==null?void 0:l.shoreAt(t,e))??99,o=Math.max(-t,t-this.width,-e,e-this.depth,0);if(o>0){const h=1-Math.abs(nr(t/95+31,e/95+7)-.47)*3.4,[u,d]=n.around;i+=Zt(o,8,130)*(u+d*Math.max(0,h))*(.5+.9*Zt(o,60,380))*Zt(a,1,12)}return this.mines&&(i-=this.mines.lower(t,e)),(c=this.waters)!=null&&c.any?this.waters.carve(i,a):i}under(t,e){if(!this.mines.at(t,e))return this.height(t,e);let n=0;for(const[i,s]of kc)n+=this.height(t+i,e+s);return n/kc.length}wet(t,e){return!this.waters.any||this.waters.shoreAt(t,e)>.95||this.waters.deck(t,e)!==null?0:Math.max(0,Ae-this.bed(t,e))}shallow(t,e){return this.waters.any&&this.waters.shoreAt(t,e)>-1.2}isWater(t,e){if(!this.waters.any||this.waters.deck(t,e)!==null)return!1;const{map:n}=this.state;return n.tiles[Math.floor(e/this.ts)*n.width+Math.floor(t/this.ts)]==="water"}shore(t,e){return this.waters.shoreAt(t,e)}press(t,e){this.mines.press(t,e)}level(t,e,n,i){this.mines.fill(t,e,n,i)}slope(t,e,n,i=1.6){return this.waters.any&&this.waters.deck(t,e)!==null?n.set(this.height(t-i,e)-this.height(t+i,e),2*i,0).normalize():n.set(this.height(t-i,e)-this.height(t+i,e),2*i,this.height(t,e-i)-this.height(t,e+i)).normalize()}closed(t,e){const{map:n}=this.state,i=Math.floor(t/this.ts),s=Math.floor(e/this.ts);if(i<1||s<1||i>=n.width-1||s>=n.height-1)return!0;const a=n.tiles[s*n.width+i];return a==="rock"||a==="water"||a==="forest"}async build(){const t=this.biome.main==="snow",[e,n,i]=await Promise.all(["earth","grass",...t?["snow"]:[]].map(c=>this.store.texture(`tex/${c}.webp`)));for(const c of t?[e,n,i]:[e,n])c.wrapS=c.wrapT=Xi,c.anisotropy=8;const s=this.state.map.theme==="mountains";this.groundOf=c=>s?this.groundMaterial(e,n,c):this.landMaterial(e,n,i??null,c);const a=this.groundOf(!1);this.sow(),this.layGround(a),this.layCountry(a);const o=this.waters.sheet(ir);o&&(this.water=o,this.group.add(o,this.waters.build()));const l={tuft0:s?[1.05,.9,.62]:t?[.95,.92,.8]:[.72,.86,.48]};for(const[c,{kind:h,tone:u}]of Object.entries(ll))l[`${Es[h][0][0]}:${c}`]=u;await Promise.all([this.flora.build(l),this.layFields(),...this.build3D()])}soil(t,e,n,i,s){const{map:a}=this.state;_t(Math.floor(t/this.ts),0,a.width-1),_t(Math.floor(e/this.ts),0,a.height-1);const o=t>=0&&e>=0&&t<=this.width&&e<=this.depth,l=h=>{let u=0;const d=t/this.ts-.5,f=e/this.ts-.5,g=Math.floor(d),_=Math.floor(f);for(const[m,p,v]of[[g,_,(1-d+g)*(1-f+_)],[g+1,_,(d-g)*(1-f+_)],[g,_+1,(1-d+g)*(f-_)],[g+1,_+1,(d-g)*(f-_)]]){const M=_t(p,0,a.height-1)*a.width+_t(m,0,a.width-1);(h==="ore"?this.mines.had(M):a.tiles[M]===h)&&(u+=v)}return u};return[o?n[Math.round(e/s)*i+Math.round(t/s)]:0,o?l("ore"):0,o?l("grass"):0,nr(t/24+50,e/24+50)]}lean(t,e,n,i){n.set(this.bed(t-i,e)-this.bed(t+i,e),2*i,this.bed(t,e-i)-this.bed(t,e+i)).normalize()}cover(t,e,n,i){const s=this.waters.shoreAt(t,e),a=this.shade&&n&&t>=0&&e>=0?this.shade[Math.round(e/n)*i+Math.round(t/n)]??0:0;return[t<0||e<0||t>this.width||e>this.depth?0:Zt(-this.woodAt(t,e),-.9,.6),1-Zt(s,0,1.5),Math.min(1,a)]}woodAt(t,e){if(!this.wood)return 99;const{width:n,height:i}=this.state.map;return this.wood[_t(Math.floor(e/this.ts),0,i-1)*n+_t(Math.floor(t/this.ts),0,n-1)]}layGround(t){const e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=new Float32Array(n*i);for(const a of this.roads)for(const o of a)for(let l=Math.floor((o.z-5)/e);l<=(o.z+5)/e+1;l++)for(let c=Math.floor((o.x-5)/e);c<=(o.x+5)/e+1;c++){if(c<0||l<0||c>=n||l>=i)continue;const h=1-Zt(Math.hypot(c*e-o.x,l*e-o.z),1.6,4.6);h>s[l*n+c]&&(s[l*n+c]=h)}for(let a=0;a<i-1;a+=Hn)for(let o=0;o<n-1;o+=Hn){const l=Math.min(Hn,n-1-o),c=Math.min(Hn,i-1-a);this.patch(o,a,l,c,e,t,(h,u)=>this.soil(h,u,s,n,e),0,(h,u)=>this.mines.covers(h>>1,u>>1),(h,u)=>this.cover(h,u,e,n))}this.mines.build(this.group,this.groundOf(!0),{height:(a,o)=>this.bed(a,o),lean:(a,o,l)=>this.lean(a,o,l,1.4),soil:(a,o)=>this.soil(a,o,s,n,e),cover:(a,o)=>this.cover(a,o,e,n)})}layCountry(t){const n=-Math.ceil(ir/11),[i,s]=[Math.ceil((this.width+ir)/11),Math.ceil((this.depth+ir)/11)],a=(l,c)=>l*11>=0&&c*11>=0&&(l+1)*11<=this.width&&(c+1)*11<=this.depth,o=new Float32Array(1);for(let l=n;l<s;l+=Hn)for(let c=n;c<i;c+=Hn)this.patch(c,l,Math.min(Hn,i-c),Math.min(Hn,s-l),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,o,1,11),1,a,(h,u)=>this.cover(h,u,0,0))}patch(t,e,n,i,s,a,o,l,c,h){const u=[],d=[],f=[],g=[],_=[],m=new A;for(let M=0;M<=i;M++)for(let x=0;x<=n;x++){const T=(t+x)*s,E=(e+M)*s,C=T>.1&&E>.1&&T<this.width-.1&&E<this.depth-.1;u.push(T,this.bed(T,E)-(l?C?1.2:.05:0),E),this.lean(T,E,m,l?5:1.4),d.push(m.x,m.y,m.z),f.push(...o(T,E)),h&&g.push(...h(T,E))}for(let M=0;M<i;M++)for(let x=0;x<n;x++){if(c!=null&&c(t+x,e+M))continue;const T=M*(n+1)+x;_.push(T,T+n+1,T+1,T+1,T+n+1,T+n+2)}if(_.length===0)return;const p=new le;p.setAttribute("position",new qt(u,3)),p.setAttribute("normal",new qt(d,3)),p.setAttribute("soil",new qt(f,4)),h&&p.setAttribute("cover",new qt(g,3)),p.setIndex(_);const v=new oe(p,a);v.receiveShadow=!0,this.group.add(v)}groundMaterial(t,e,n){const i=new Re;return i.onBeforeCompile=s=>{Uo(s.uniforms),n&&this.mines.paint(s),s.uniforms.earthMap={value:t},s.uniforms.grassMap={value:e},s.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),s.fragmentShader=`uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${Do}
`+s.fragmentShader.replace("#include <color_fragment>",`${Io}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 sand=mix(vec3(.47,.345,.177),vec3(.62,.47,.265),smoothstep(.36,.60,vSoil.w+(big-1.)*.12));
           vec3 c=sand*mix(vec3(1.),grain,.62);
           vec3 g=mix(texture2D(grassMap,p/6.).rgb,texture2D(grassMap,r*p/21.).rgb,.4)/vec3(.056,.0646,.0153);
           c=mix(c,vec3(.17,.17,.062)*g,smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.75);
           float way=smoothstep(.3,.75,vSoil.x+(e2.g-1.)*.35);
           c=mix(c,vec3(.33,.225,.118)*mix(vec3(1.),grain,.5),way*.85);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(.93,.72,vUp.y+(e2.g-1.)*.05);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.);
           vec3 rock=mix(vec3(.20,.095,.045),vec3(.60,.385,.195),layers*.5+.25*e2.g)*mix(vec3(1.),grain,.75);
           c=mix(c,rock,steep);
           ${n?Pc:""}
           ${Uc}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ye.ground.toArray().map(a=>a.toFixed(3)).join(",")});`)},i.customProgramCacheKey=()=>`ra-ground${n}${ye.ground.getHexString()}`,i}landMaterial(t,e,n,i){const s=this.biome,a=n??e,o=n?"vec3(.690,.717,.730)":"vec3(.056,.0646,.0153)",l=new Re;return l.onBeforeCompile=c=>{Uo(c.uniforms),i&&this.mines.paint(c),c.uniforms.earthMap={value:t},c.uniforms.mainMap={value:a},c.vertexShader=`attribute vec4 soil;attribute vec3 cover;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vCover=cover;vAt=position;vUp=normal;`),c.fragmentShader=`uniform sampler2D earthMap,mainMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;varying vec3 vCover;
${Do}
`+c.fragmentShader.replace("#include <color_fragment>",`${Io}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
           vec3 e1=texture2D(earthMap,p/5.).rgb/vec3(.353,.240,.117),e2=texture2D(earthMap,r*p/27.).rgb/vec3(.353,.240,.117);
           vec3 grain=mix(e1,e2,.45);float big=texture2D(earthMap,p/150.).g/.24;
           vec3 g=mix(texture2D(mainMap,p/6.).rgb,texture2D(mainMap,r*p/21.).rgb,.4)/${o};g=mix(vec3(1.),g,${n?"1.":".85"});
           float dry=smoothstep(.34,.62,vSoil.w+(big-1.)*.12);
           vec3 c=mix(${Un(s.lush)},${Un(s.dry)},dry)*g;
           float bare=smoothstep(1.36-${s.wear.toFixed(2)},1.75-${s.wear.toFixed(2)},big*.55+e2.g*.45+vSoil.w*.35);c=mix(c,${Un(s.bare)}*${n?"g":"mix(vec3(1.),grain,.7)"},bare*.8);
           c=mix(c,${Un(s.patchColour)}*${s.patch==="grass"&&!n?"g":"mix(vec3(1.),grain,.7)"},smoothstep(.25,.75,vSoil.z+(e1.g-1.)*.35)*.85);
           ${n?"":"c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.82);"}
           c=mix(c,${Un(s.floor)}*mix(vec3(1.),grain,.8),smoothstep(.2,.8,vCover.x+(e1.g-1.)*.3)*.9);
           float mud=smoothstep(.25,.95,vCover.y+(e2.g-1.)*.3);c=mix(c,vec3(.152,.104,.056)*grain,mud*.85);
           float way=smoothstep(.3,.75,vSoil.x+(e2.g-1.)*.35);c=mix(c,${Un(s.road)}*mix(vec3(1.),grain,.6),way*.88);
           float ore=smoothstep(.25,.7,vSoil.y+(e1.g-1.)*.4);c=mix(c,vec3(.19,.10,.045)*grain,ore*.85);
           float steep=smoothstep(${s.steep[0]},${s.steep[1]},vUp.y+(e2.g-1.)*.09);
           float layers=.5+.5*sin(vAt.y*2.1+e2.g*2.2+vSoil.w*7.)*exp(-vFogDepth*.012);
           c=mix(c,mix(${Un(s.rockDark)},${Un(s.rockLight)},layers*.4+.35*e2.g)*mix(vec3(1.),grain,.75),steep);
           c*=1.-.5*vCover.z;
           ${i?Pc:""}
           ${Uc}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${ye.ground.toArray().map(h=>h.toFixed(3)).join(",")});`)},l.customProgramCacheKey=()=>`ra-land-${i}${this.state.map.theme}${ye.ground.getHexString()}`,l}paintSky(){const t=new en({side:Ge,depthWrite:!1,fog:!1,uniforms:{h:{value:Ki},s:{value:zr},t:{value:0},middle:{value:ye.middle},top:{value:ye.top},cloud:{value:ye.cloud},clouds:ye.clouds,day:{value:ye.pictures},peaks:{value:this.biome.peaks}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud,day;uniform float t,clouds,peaks;
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 q=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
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
        }`}),e=new oe(new Ss(1400,32,20),t);return e.renderOrder=-2,e.frustumCulled=!1,e.onBeforeRender=(n,i,s)=>{e.position.setFromMatrixPosition(s.matrixWorld),e.updateMatrixWorld()},this.scene.add(e),t}sow(){const{map:t}=this.state,e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=t.theme!=="mountains",a=new A,o=s?this.shade=new Float32Array(n*i):null,l=(h,u,d)=>{if(o){[h,u]=[h+d*.55,u+d*.45];for(let f=Math.max(0,Math.ceil((u-d)/e));f<=Math.min(i-1,(u+d)/e);f++)for(let g=Math.max(0,Math.ceil((h-d)/e));g<=Math.min(n-1,(h+d)/e);g++)o[f*n+g]+=1-Zt(Math.hypot(g*e-h,f*e-u),d*.35,d)}},c=(h,u,d,f,g,_,m,p,v="")=>{const M=Es[h],[x,T]=M[g%M.length];this.flora.add({picture:x+v,x:u,y:this.bed(u,d)-.08,z:d,size:T*f*Ra,tone:.84+_*.3,turn:_>.5?1:-1,far:m,prop:p})};for(const h of this.scenery.props){const u=h.stands;if(!u||!Es[u.kind])continue;const[d,f]=[et(u.x),et(u.y)],g=gn(u.x|0,u.y|0,77)/4294967296;s&&h.small&&(this.lean(d,f,a,1.4),a.y<.9)||(c(u.kind,d,f,u.size,u.variant,g,s?h.small?130:420:1e4,h),h.small||(this.trunks.push({prop:h,x:d,z:f}),l(d,f,3.6)))}this.sowWoods(c,l),this.sowFields(c)}species(t,e){let n=e*t.reduce((i,[,s])=>i+s,0);return(t.find(([,i])=>(n-=i)<0)??t[0])[0]}sowWoods(t,e){const{map:n,theme:i}={map:this.state.map,theme:this.state.map.theme},{woods:s,beyond:a,beyondDensity:o}=this.biome,l=(u,d,f)=>gn(u,d,f)/4294967296;for(let u=0;u<n.height;u++)for(let d=0;d<n.width;d++){if(n.tiles[u*n.width+d]!=="forest")continue;const f=-this.wood[u*n.width+d],g=f<1?2:1;for(let _=0;_<g;_++){const[m,p]=[(d+(_+l(d,u,80+_))/g)*this.ts,(u+.1+l(d,u,84+_)*.8)*this.ts],v=this.species(s,l(d,u,88+_));t(v,m,p,(f>1.5?1.18:.94)+l(d,u,92+_)*.3,gn(d,u,96+_),l(d,u,100+_)*.85,420,null),f<1&&e(m,p,4.4)}if(f<1&&i!=="himalaya"){const _=(i==="forest"||i==="delta")&&l(d,u,104)<.4?"banana":"bush";t(_,(d+l(d,u,105))*this.ts,(u+l(d,u,106))*this.ts,.8+l(d,u,107)*.35,gn(d,u,108),l(d,u,109)*.7,150,null)}}if(!o)return;const[c,h]=[230,10];for(let u=Math.floor(-c/h);u<(this.depth+c)/h;u++)for(let d=Math.floor(-c/h);d<(this.width+c)/h;d++){const[f,g]=[(d+l(d,u,110))*h,(u+l(d,u,111))*h],_=Math.max(-f,f-this.width,-g,g-this.depth);if(_<3)continue;const m=i==="forest"?1:gn(d>>2,u>>2,112)%100<45?1.6:.35;l(d,u,113)>o*m*(1.15-_/c)||this.waters.shoreAt(f,g)<.8||t(this.species(a,l(d,u,114)),f,g,.95+l(d,u,115)*.4,gn(d,u,116),l(d,u,117)*.8,420,null)}}sowFields(t){if(this.state.map.theme==="mountains")return;const e=Su[this.state.map.theme],[n,i]=[Math.cos(e),Math.sin(e)],[s,a]=[et(bu)*.93,et(Eu)*.88];for(const o of this.scenery.fields){const l=o.crop&&ll[o.crop.name];if(!l)continue;const[c,h]=[et(o.crop.x),et(o.crop.y)],u=Es[l.kind][0][1]*Ra;let d=0;for(let f=-a/2;f<=a/2;f+=l.step)for(let g=-s/2;g<=s/2;g+=l.step){const _=gn(d++,o.x+o.y|0,120)/4294967296,[m,p]=[g+(_-.5)*l.step*.7,f+(_*7%1-.5)*l.step*.35];t(l.kind,c+m*n-p*i,h+m*i+p*n,l.high/u*(.85+_*.3),0,_*3%1,l.high>4?130:75,o,`:${o.crop.name}`)}}}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,i=n&&wu[n.kind];if(!n||!i)continue;const s=`p_${n.kind}${n.variant%i}`;t.add(s);const[a,o]=[et(n.x),et(n.y)],l=n.size*Ra;this.homes.push({prop:e,model:s,scale:l,at:new Dt().makeScale(l,l,l).setPosition(a,this.height(a,o)+.02,o)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const i=new Re({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(const s of this.scenery.fields){const[a,o]=[et(s.w),et(s.h)],l=new tn(a,o,14,9);l.rotateX(-Math.PI/2),l.translate(et(s.x),0,et(s.y));const c=l.attributes.position,h=l.attributes.uv;for(let d=0;d<c.count;d++)c.setY(d,this.height(c.getX(d),c.getZ(d))+.1),h.setXY(d,(s.frame.x+h.getX(d)*s.frame.w)/e,1-(s.frame.y+(1-h.getY(d))*s.frame.h)/n);l.computeVertexNormals();const u=new oe(l,i);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=s,this.group.add(u)}}frame(t,e,n,i){this.sky.uniforms.t.value+=2e-5,Fo.value=(Fo.value+i)%3600,this.water&&(this.water.material.uniforms.den.value=e),this.scenery.update(this.state,2);let s=0;for(const o of this.clearable){const l=this.scenery.visibility(o);l<1&&(s+=1+Math.round(l*10))}const a=String(s);if(a!==this.planted){this.planted=a;for(const o of this.group.children){const l=o.userData.prop;l&&(o.visible=this.scenery.visibility(l)>.5)}}this.flora.frame(n,this.scenery,a,e,t.thrift);for(const o of this.homes){const l=this.scenery.visibility(o.prop)>.5&&this.store.get(o.model);l&&t.put(l,o.at,o.scale,{tint:W_},170,60)}this.mines.frame(n,i,t.thrift)}*obstacles(t,e,n){for(const i of this.homes){const s=i.at.elements;Math.abs(s[12]-t)>n||Math.abs(s[14]-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:s[12],z:s[14],r:i.prop.covers.length>1?5.2:1.8})}for(const i of this.trunks)Math.abs(i.x-t)>n||Math.abs(i.z-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:i.x,z:i.z,r:.6})}}function q_(r,t=128){const e=document.createElement("canvas");return e.width=e.height=t,r(e.getContext("2d"),t),e}const Y_=(r,t)=>new Qe({map:r,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),zc=420,No=260,Ca=160,sr=1.35,Bc=2.7;class $_{constructor(t,e){R(this,"board");R(this,"rings");R(this,"drops",[]);R(this,"marks",[]);R(this,"eye",new A);R(this,"a",new A);this.land=e,this.board=new Pr(t,K_(),4,2,zc,!1,new Pt(1.05,1.14,1.2)),this.rings=new j_(t)}throwUp(t,e,n,i,s,a,o,l=.35){this.drops.length>=zc||this.drops.push({p:t.clone(),v:e,size:n,grow:s,t:0,life:i,picture:Math.floor(z(0,3.99))+(o?4:0),strength:a,turn:z(-3,3),drag:l,far:0})}mark(t,e,n,i,s,a,o,l=0,c=0){this.marks.length>=No&&this.marks.shift(),this.marks.push({x:t,z:e,vx:l,vz:c,from:n,to:i,t:0,life:s,strength:a,foam:o,luck:z(0,9)})}hit(t,e){const n=this.a.set(t.x,Ae,t.z),i=n.distanceTo(this.eye)<220?1:.5,s=Math.sqrt(e);for(let a=0;a<34*i*s;a++){const o=a/(34*i*s),l=z(.2,2.1)*s*(1.15-o*.75),c=z(0,6.28);this.throwUp(n,new A(Math.cos(c)*l,(4+9.5*o**1.3)*s*z(.8,1.1),Math.sin(c)*l),z(2.3,3.3)*s*(1.15-o*.45),z(1.3,2.1)*s,.9,.95,a%4===0,.15)}for(let a=0;a<22*i;a++){const o=a/(22*i)*6.28+z(-.1,.1),l=z(3.4,5.6)*s;this.throwUp(n,new A(Math.cos(o)*l,z(4,7.5)*s,Math.sin(o)*l),z(.9,1.6)*s,z(1,1.5)*s,1,.85,!1)}for(let a=0;a<9*i;a++)this.throwUp(n.setY(Ae+z(.5,5)*s),new A(z(-1,1),z(1.5,3.5),z(-1,1)),z(3,4.5)*s,z(2.4,3.6),1.2,.34,!0,3);for(let a=0;a<3;a++)this.mark(t.x,t.z,1+a*.4,(13+a*5)*s,3+a*.9,.75-a*.16,!1);this.mark(t.x,t.z,2.5*s,7*s,5.5,.85,!0)}drop(t,e){const n=this.a.set(t.x,Ae,t.z);for(let i=0;i<3;i++)this.throwUp(n,new A(z(-.4,.4),z(3,5.4)*Math.sqrt(e),z(-.4,.4)),.75*Math.sqrt(e)+.1,.75,1,.85,!1);this.mark(t.x,t.z,.2,2.6*Math.sqrt(e)+.4,1.4,.7,!1)}step(t,e){if(Math.hypot(t-this.eye.x,e-this.eye.z)>Ca*.6)return;const n=this.a.set(t,Ae+.05,e);for(let i=0;i<3;i++)this.throwUp(n,new A(z(-1.1,1.1),z(1.2,2.4),z(-1.1,1.1)),z(.3,.5),.55,.9,.75,!1);this.mark(t,e,.25,1.9,1.5,.55,!1)}puddle(t,e,n){if(!(t.distanceTo(this.eye)>Ca))for(const i of[sr,-sr]){const s=this.a.set(t.x+Math.sin(n)*i,t.y-.3,t.z+Math.cos(n)*i);this.throwUp(s,new A(-Math.cos(n)*e*.2+z(-.6,.6),z(1.2,2.2),Math.sin(n)*e*.2+z(-.6,.6)),z(.6,.95),z(.4,.6),1.4,.42,Math.random()<.5)}}wade(t,e){t.wet=!1;const n=Math.abs(t.speed);if(e<=0||n<.5||Math.hypot(t.x-this.eye.x,t.z-this.eye.z)>Ca)return 0;const[i,s]=[Math.cos(t.heading),Math.sin(t.heading)],a=Math.sign(t.speed),o=(t.wake-=n*e)<0;o&&(t.wake=.75);let l=0;for(const c of[Bc*a,-Bc*a])for(const h of[sr,-sr]){const[u,d]=[t.x+i*c+s*h,t.z-s*c+i*h];if(this.land.wet(u,d)<.03)continue;l++;const f=c*a>0,[g,_]=[s*Math.sign(h),i*Math.sign(h)],m=e*(f?9+n*3.4:5+n*1.8);for(let p=Math.floor(m+Math.random());p>0;p--){const v=z(.5,2.2)*(.5+n*.13),M=f?t.speed*z(.25,.7):-t.speed*z(0,.35);this.throwUp(this.a.set(u+z(-.3,.3),Ae+.1,d+z(-.3,.3)),new A(g*v+i*M,z(1.4,2.6)+n*z(.12,.34),_*v-s*M),z(.5,1)*(.75+n*.045),z(.6,1),1.3,.62,Math.random()<.3)}o&&(f?this.mark(u,d,.8,2.9,z(2.2,3.2),.42+Math.min(.3,n*.03),!0,g*(.7+n*.09),_*(.7+n*.09)):this.mark(u,d,.8,1.9,z(1.8,2.6),.6,!0),f&&Math.random()<.3&&this.mark(u,d,.6,4.6,2.6,.4,!1))}return t.wet=l>0,!l||(t.noise-=e)>0?0:(t.noise=z(.22,.42),_t(n/10,.1,.8)*.12*l)}frame(t,e,n){this.eye.copy(e);const{drops:i,marks:s,board:a,rings:o}=this;for(let c=i.length-1;c>=0;c--){const h=i[c];h.t+=t,h.v.y-=(h.drag>1?1.6:9.8)*t,h.v.multiplyScalar(Math.exp(-t*h.drag)),h.p.addScaledVector(h.v,t),h.far=h.p.distanceToSquared(e),!(h.t<h.life&&(h.p.y>Ae-.3||h.v.y>0))&&(i[c]=i[i.length-1],i.pop())}i.sort((c,h)=>h.far-c.far),a.count=0,a.mesh.material.uniforms.den.value=n;for(const c of i){const h=c.t/c.life;a.put(c.p.x,c.p.y,c.p.z,c.size*(1+c.grow*h),c.picture,c.strength*Zt(h,0,.06)*(1-h)**.9,c.turn)}a.flush();let l=0;for(let c=s.length-1;c>=0;c--){const h=s[c];if((h.t+=t)>=h.life){s.splice(c,1);continue}const u=Math.exp(-t*.5);h.x+=h.vx*t,h.z+=h.vz*t,h.vx*=u,h.vz*=u;const d=h.t/h.life,f=h.from+(h.to-h.from)*(1-(1-d)**(h.foam?1.5:1.8));o.put(l++,h.x,h.z,f,h.strength*(1-d)**1.3*Zt(d,0,.05),h.foam,h.luck)}o.flush(l,n)}}class j_{constructor(t){R(this,"at");R(this,"look");R(this,"mesh");const e=new Yh,n=new tn(2,2).rotateX(-Math.PI/2);e.index=n.index,e.setAttribute("position",n.attributes.position),this.at=new Dn(new Float32Array(No*3),3),this.look=new Dn(new Float32Array(No*3),3),e.setAttribute("at",this.at),e.setAttribute("look",this.look),e.instanceCount=0,this.mesh=new oe(e,new en({transparent:!0,depthWrite:!1,uniforms:{haze:{value:Ki},day:{value:ye.pictures},den:{value:.002}},vertexShader:`attribute vec3 at;attribute vec3 look;varying vec2 q;varying vec3 l;varying float f,s;
          void main(){q=position.xz;l=look;s=at.z;vec4 m=viewMatrix*vec4(at.x+q.x*s,${(Ae+.03).toFixed(3)},at.y+q.y*s,1.);f=-m.z;gl_Position=projectionMatrix*m;}`,fragmentShader:`uniform vec3 haze,day;uniform float den;varying vec2 q;varying vec3 l;varying float f,s;
          float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
          float n(vec2 p){vec2 i=floor(p),k=fract(p);k=k*k*(3.-2.*k);return mix(mix(h(i),h(i+vec2(1,0)),k.x),mix(h(i+vec2(0,1)),h(i+1.),k.x),k.y);}
          void main(){float r=length(q);if(r>1.)discard;vec2 p=q*s+l.z*7.;float a,w=n(p*1.1);
            if(l.y>.5){float web=abs(n(p*2.3)-.5)*2.;float fine=n(p*6.);a=smoothstep(1.,.2,r+.45*(w-.5))*(.18+.5*smoothstep(.5,.1,web)*smoothstep(.3,.65,fine)+.5*smoothstep(.55,.85,w*.6+fine*.4));}
            else{float wide=min(.22,.34/s+.03);a=smoothstep(wide,0.,abs(r-.84+.05*(w-.5)))*(.45+.75*w)+.4*smoothstep(wide*.8,0.,abs(r-.56))*w;}
            a*=l.x;if(a<.01)discard;float z=1.-exp(-den*den*f*f);
            gl_FragColor=vec4(mix(vec3(.72,.77,.76)*day,haze,z),min(a,.95));
            #include <colorspace_fragment>
          }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.5,this.mesh.visible=!1,t.add(this.mesh)}put(t,e,n,i,s,a,o){this.at.setXYZ(t,e,n,i),this.look.setXYZ(t,s,a?1:0,o)}flush(t,e){this.mesh.geometry.instanceCount=t,this.mesh.visible=t>0,this.mesh.material.uniforms.den.value=e,this.at.needsUpdate=this.look.needsUpdate=!0}}function K_(){const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=(s,a,o,l)=>{const c=e.createRadialGradient(s,a,0,s,a,o);c.addColorStop(0,`rgba(255,255,255,${l})`),c.addColorStop(.55,`rgba(246,250,252,${l*.6})`),c.addColorStop(1,"rgba(240,246,250,0)"),e.fillStyle=c,e.fillRect(s-o,a-o,o*2,o*2)};for(let s=0;s<8;s++){const[a,o]=[s%4*128+64,s<4?64:192],l=s>=4;for(let c=0;c<(l?46:26);c++){const[h,u]=[z(0,6.28),Math.random()**.8*128*.25];n(a+Math.cos(h)*u,o+Math.sin(h)*u,z(10,21),l?.1:.2)}for(let c=0;c<(l?26:90);c++){const[h,u]=[z(0,6.28),z(.1,.46)*128],d=z(1.2,4.2)*(1-u/128*1.3);for(let f=0;f<3;f++)n(a+Math.cos(h)*(u-f*d*.9),o+Math.sin(h)*(u-f*d*.9),d,.75)}}const i=new In(t);return i.colorSpace=Se,i}const Pa={blast:[1.5,60],hit:[.9,60],muzzle:[.55,60],dust:[1.6,60],fire:[1.1,190]},Hc=16,Vc=700,rr=260,us=90,La=110,Z_=40;class J_{constructor(t,e){R(this,"boards");R(this,"live",[]);R(this,"bits",[]);R(this,"bitMesh");R(this,"spots");R(this,"spotCount",0);R(this,"beams");R(this,"heads");R(this,"shells");R(this,"streaks",[]);R(this,"fires",[]);R(this,"glow");R(this,"flash");R(this,"o",new _e);R(this,"c",new Pt);R(this,"a",new A);R(this,"b",new A);R(this,"later",[]);R(this,"water");R(this,"jolt",0);R(this,"eye",new A);this.scene=t,this.land=e,this.water=new $_(t,e);const n=a=>(a.count=0,a.frustumCulled=!1,t.add(a),a);this.bitMesh=n(new Ne(new Fe(1,1,1),new Re,rr)),this.bitMesh.castShadow=!0;const i=q_((a,o)=>{for(let l=0;l<90;l++){const c=z(0,6.28),h=Math.random()**.7*o*.31,u=z(5,20)*(1-h/60),[d,f]=[o/2+Math.cos(c)*h,o/2+Math.sin(c)*h],g=a.createRadialGradient(d,f,0,d,f,u);g.addColorStop(0,"rgba(24,18,12,.42)"),g.addColorStop(1,"rgba(24,18,12,0)"),a.fillStyle=g,a.fillRect(0,0,o,o)}});this.spots=n(new Ne(new Ko(.5,18).rotateX(-Math.PI/2),Y_(new In(i),.9),La)),this.spots.renderOrder=1,this.spots.material.onBeforeCompile=a=>{Uo(a.uniforms),a.vertexShader=`varying vec3 vAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(instanceMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`varying vec3 vAt;
${Do}
${a.fragmentShader.replace("#include <map_fragment>",`${Io}
#include <map_fragment>`)}`};const s=new Qe({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1,blending:br,fog:!1});this.beams=n(new Ne(new ys(1,.25,1,6,1,!0).rotateX(Math.PI/2),s,us)),this.heads=n(new Ne(new Ss(1,8,6),new Qe({color:"#ffffff",fog:!1}),us)),this.shells=n(new Ne(new Fe(.1,.1,2.4),new Qe({color:"#ffd98a",fog:!1}),us)),this.glow=[0,1].map(()=>new Jl("#ff8a30",0,26,1.6)),this.flash=new Jl("#ffc27a",0,70,1.5),t.add(...this.glow,this.flash)}async build(t){const e=async(s,a,o,l)=>{const c=await t.texture(`tex/${s}.webp`);return[s,new Pr(this.scene,c,a,o,l,!1)]},n=Object.keys(Pa).map(s=>e(s,8,2,Pa[s][1]));this.boards=Object.fromEntries(await Promise.all([...n,e("puffk",8,1,420),e("puffw",8,1,260)]));const i=this.boards.puffw.mesh.material.uniforms.map.value;this.boards.puffe=new Pr(this.scene,i,8,1,160,!1,new Pt(.86,.6,.37))}film(t,e,n,i=1,s=0){this.live.length>=Vc||this.live.push({kind:t,p:e.clone(),size:n,t:0,life:Pa[t][0]*i,turn:s,film:!0,picture:0,grow:0,rise:0,strength:1,drift:null,far:0})}puff(t,e,n,i,s,a,o,l){if(this.live.length>=Vc)return;const c=l??new A(z(-.3,.3)-.5,0,z(-.3,.3));this.live.push({kind:t,p:e.clone(),size:n,t:0,life:i,turn:z(-3,3),film:!1,picture:Math.floor(z(0,7.99)),grow:s,rise:a,strength:o,drift:c,far:0})}burn(t,e,n){this.fires.length<Z_&&this.fires.push({p:t.clone(),size:e,life:n,next:z(0,.3),smoke:z(0,.4),far:0})}light(t,e){e<this.flash.intensity||(this.flash.position.copy(t).y+=2,this.flash.intensity=e)}shake(t,e){this.jolt=Math.min(1,this.jolt+e*6/(12+t.distanceTo(this.eye)))}scatter(t,e,n,i){for(let s=0;s<e;s++){this.bits.length>=rr&&this.bits.shift();const a=z(0,6.28),o=z(.2,1);this.bits.push({p:t.clone(),v:new A(Math.cos(a)*o*n,z(.7,1.9)*n,Math.sin(a)*o*n),turn:z(0,6),spin:z(-9,9),size:i?new A(z(.08,.42),z(.03,.07),z(.07,.28)):new A(1,1,1).multiplyScalar(z(.08,.34)),t:z(4,9),kind:i?Math.random()<.4?"hot":"metal":"earth",smoke:0,rests:!1})}}spark(t){this.bits.length>=rr||this.bits.push({p:t.clone(),v:new A(z(-1,1),z(2.5,5.5),z(-1,1)),turn:0,spin:3,size:new A(.035,.035,.035),t:z(.5,1.1),kind:"spark",smoke:1,rests:!1})}toss(t,e,n,i){if(this.bits.length>=rr)return;const s=new A((e.x-t.x)/n,(e.y-t.y)/n+4.9*n,(e.z-t.z)/n),a=z(.1,.27);this.bits.push({p:t.clone(),v:s,turn:z(0,6),spin:z(-8,8),size:new A(a,a*.8,a*.9),t:n+z(0,.5),kind:i?"ore":"soil",smoke:0,rests:!1})}scorch(t,e,n){if(this.land.wet(t,e)>0)return;const{o:i}=this;this.lay(i,t,e,.1),i.rotateY(z(0,6)),i.scale.set(n,1,n),i.updateMatrix(),this.spots.setMatrixAt(this.spotCount++%La,i.matrix),this.spots.count=Math.min(this.spotCount,La),this.spots.instanceMatrix.needsUpdate=!0}lay(t,e,n,i){t.position.set(e,this.land.height(e,n)+i,n),t.quaternion.setFromUnitVectors(this.a.set(0,1,0),this.land.slope(e,n,this.b))}burst(t,e){if(this.land.wet(t.x,t.z)>.05)return this.light(t,e?420:200),this.water.hit(t,e?1.5:1);this.a.copy(t).y+=e?3.6:2.4,this.film("blast",this.a,e?15:10),this.a.copy(t).y+=.4,this.scatter(this.a,e?20:11,e?8:6.5,!1),this.scorch(t.x,t.z,e?9:z(4,6)),this.light(t,e?900:380),Math.random()<.3&&this.burn(t,z(1.4,2.4),z(5,12))}strike(t,e){this.film("hit",t,e),this.scatter(t,Math.round(e*1.3),6,!0),this.light(t,300)}destroy(t,e){const n=t.clone(),i=(l,c=0)=>new A(n.x+z(-c,c),n.y+l,n.z+z(-c,c)),s=n.distanceTo(this.eye)<160;this.film("hit",i(1.6),13),this.film("blast",i(4.4),23),this.scatter(i(1.6),s?52:20,11,!0),this.scatter(i(.4),s?16:8,8,!1);for(let l=0;l<(s?16:0);l++)this.spark(i(2,.8));this.scorch(n.x,n.z,14),this.land.wet(n.x,n.z)>.05&&this.water.hit(n,1.2),this.light(n,1500),this.shake(n,3),e(n,2.4);for(let l=0;l<(s?12:6);l++){const c=l/(s?12:6)*6.28+z(-.2,.2);this.puff("puffw",i(.8),3.4,z(1.6,2.6),2.6,.5,.5,new A(Math.cos(c)*8,0,Math.sin(c)*8))}const a=(l,c)=>this.later.push({in:l,run:c});let o=z(.45,.7);for(let l=0;l<(s?3:1);l++,o+=z(.4,.9))a(o,()=>{this.film("blast",i(3.2,1.3),z(9,14)),this.scatter(i(1.8),14,9,!0);for(let c=0;c<7;c++)this.spark(i(2,.6));this.light(n,520),this.shake(n,1.5),e(n,1.1)});for(let l=0;s&&l<26;l++)a(.25+l*.1,()=>{const c=1-l/34;this.film("fire",i(2.2+c*1.2,.2),4.6*c,.55),this.film("fire",i(3.6+c*2.6,.3),3.6*c,.5),l%3===0&&this.spark(i(3))});for(let l=0;l<(s?14:6);l++)a(.5+l*.35,()=>this.puff("puffk",i(4.5,.8),z(4,6),z(6,9),2.4,z(3.4,5),.7))}frame(t,e,n,i,s){this.eye.setFromMatrixPosition(n.matrixWorld),this.jolt*=Math.exp(-t*3.2),this.flash.intensity*=Math.exp(-t*11),this.goOn(t*e),this.moveFires(t*e,i),this.moveBits(t*e),this.drawStreaks(t*e,n),this.drawSmoke(t*e,s),this.water.frame(t*e,this.eye,s)}goOn(t){if(!this.later.length)return;const e=this.later.filter(n=>(n.in-=t)<=0);if(e.length){this.later=this.later.filter(n=>n.in>0);for(const n of e)n.run()}}drawSmoke(t,e){const{live:n,boards:i}=this;for(const s of Object.values(i))s.count=0,s.mesh.material.uniforms.den.value=e;for(let s=n.length-1;s>=0;s--){const a=n[s];if(a.t+=t,a.t<a.life){a.far=a.p.distanceToSquared(this.eye);continue}n[s]=n[n.length-1],n.pop()}n.sort((s,a)=>a.far-s.far);for(const s of n){const a=s.t/s.life;if(s.film){i[s.kind].put(s.p.x,s.p.y,s.p.z,s.size,Math.min(Hc-1,Math.floor(a**.75*Hc)),1-Zt(a,.75,1),s.turn);continue}s.drift&&s.p.addScaledVector(s.drift,t),s.p.y+=s.rise*t,i[s.kind].put(s.p.x,s.p.y,s.p.z,s.size*(1+s.grow*a),s.picture,s.strength*Zt(a,0,.12)*(1-a)**1.2,s.turn+a*.6)}for(const s of Object.values(i))s.flush()}moveFires(t,e){const{fires:n}=this;for(let i=n.length-1;i>=0;i--)n[i].life-=t,n[i].far=n[i].p.distanceTo(this.eye),n[i].life<=0&&n.splice(i,1);n.sort((i,s)=>i.far-s.far);for(const[i,s]of n.entries()){const a=s.size*_t(s.life/5,.35,1);i<16&&(s.next-=t)<0&&(s.next=i<5?.17:.34,this.a.set(s.p.x+z(-.3,.3)*a,s.p.y+a*.42,s.p.z+z(-.3,.3)*a),this.film("fire",this.a,a*z(.8,1.35),z(.7,1.1),z(-.15,.15)),i<4&&Math.random()<.3&&this.spark(this.a)),(s.smoke-=t)<0&&(s.smoke=i<10?.42:.8,this.a.set(s.p.x,s.p.y+a*1.1,s.p.z),this.puff("puffk",this.a,a*.75,z(5,8),3.4,2.4,.5))}for(const[i,s]of this.glow.entries()){const a=n[i];s.intensity=a?a.size*34*(.75+.25*Math.sin(e*17+i*2)*Math.sin(e*11.3)):0,a&&s.position.set(a.p.x,a.p.y+a.size*.6+.4,a.p.z)}}moveBits(t){const{bits:e,bitMesh:n,o:i,c:s}=this;let a=0;for(let o=e.length-1;o>=0;o--){const l=e[o];if((l.t-=t)<=0){e.splice(o,1);continue}if(!l.rests){l.v.y-=9.8*t,l.p.addScaledVector(l.v,t),l.turn+=l.spin*t;const c=this.land.height(l.p.x,l.p.z)+.06;if(l.v.y<0&&l.p.y<Ae&&l.kind!=="spark"&&this.land.wet(l.p.x,l.p.z)>0){this.water.drop(l.p,.25),e.splice(o,1);continue}l.p.y<c&&l.v.y<0&&(l.p.y=c,l.v.set(l.v.x*.5,l.v.y*-.3,l.v.z*.5),l.spin*=.5,l.rests=Math.abs(l.v.y)<.8),l.kind==="hot"&&(l.smoke-=t)<0&&(l.smoke=.09,this.puff("puffk",l.p,.55,1.4,2,.6,.5))}i.position.copy(l.p),i.rotation.set(l.turn,l.turn*.7,l.turn*.4),i.scale.copy(l.size).multiplyScalar(Math.min(1,l.t)),i.updateMatrix(),n.setMatrixAt(a,i.matrix),l.kind==="spark"?s.setRGB(6,2.6,.6):l.kind==="earth"?s.setRGB(.36,.25,.14):l.kind==="ore"?s.setRGB(.8,.45,.06):l.kind==="soil"?s.setRGB(.2,.115,.06):s.setRGB(.12,.11,.09),n.setColorAt(a++,s)}this.show(n,a)}show(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}pointOn(t,e,n){return n.lerpVectors(t.from,t.to,e),n.y+=Math.sin(e*Math.PI)*t.arc,n}drawStreaks(t,e){const{o:n,a:i,b:s,c:a}=this,o=u=>_t(u*.0021*e.fov/60,.012,.3);let l=0,c=0,h=0;for(let u=this.streaks.length-1;u>=0;u--){const d=this.streaks[u];if(d.way>=1&&(d.after+=t)>(d.kind==="bullet"?.16:0)){this.streaks.splice(u,1);continue}const f=Math.max(1,d.from.distanceTo(d.to)),g=Math.min(1,d.way);if(this.pointOn(d,g,s),d.kind==="shell"){if(h>=us)continue;this.pointOn(d,Math.min(1.02,g+.02),i),n.position.copy(s),n.lookAt(i),n.scale.setScalar(1),n.updateMatrix(),this.shells.setMatrixAt(h++,n.matrix);continue}if(l>=us)continue;const _=1-d.after/.16;this.pointOn(d,Math.max(0,g-Math.min(.6,20/f)*(.5+.5*_)),i);const m=o(s.distanceTo(this.eye))*(.45+.55*_);n.position.addVectors(i,s).multiplyScalar(.5),n.lookAt(s),n.scale.set(m,m,Math.max(.05,i.distanceTo(s))),n.updateMatrix(),this.beams.setMatrixAt(l,n.matrix),this.beams.setColorAt(l++,a.set(d.own?"#ff7a1f":"#7dff5a").multiplyScalar(1.5*_)),!(g>=1)&&(n.position.copy(s),n.scale.setScalar(m*1.7),n.updateMatrix(),this.heads.setMatrixAt(c,n.matrix),this.heads.setColorAt(c++,a.set(d.own?"#fff0b0":"#d8ffc8")))}this.show(this.beams,l),this.show(this.heads,c),this.show(this.shells,h)}}const Gc={sand:[176,150,108],grass:[128,128,78],rock:[104,76,54],ore:[214,158,46],water:[40,78,96],bridge:[120,110,96],snow:[206,217,228],forest:[58,82,40]},Q_=.12;class tv{constructor(t){R(this,"ctx");R(this,"ground",document.createElement("canvas"));R(this,"wait",0);this.canvas=t,this.ctx=t.getContext("2d")}frameOf(t){const{width:e,height:n}=t.state.map,i=this.canvas.width/Math.max(e,n);return{k:i,left:(this.canvas.width-e*i)/2,top:(this.canvas.height-n*i)/2}}placeAt(t,e){const n=this.canvas.getBoundingClientRect(),{map:i}=e.state,{k:s,left:a,top:o}=this.frameOf(e),l=((t.clientX-n.left)/n.width*this.canvas.width-a)/s,c=((t.clientY-n.top)/n.height*this.canvas.height-o)/s;return l>0&&c>0&&l<i.width&&c<i.height?{x:l*i.tileSize,y:c*i.tileSize}:null}frame(t,e,n,i){if(Tu(t).update(t),(this.wait-=i)>0)return;this.wait=Q_;const{ctx:s,ground:a,canvas:o}=this,{map:l,players:c}=t.state;(a.width!==l.width||a.height!==l.height)&&(a.width=l.width,a.height=l.height);const h=a.getContext("2d"),u=h.createImageData(l.width,l.height),d=t.isFullVisionActive();for(let C=0;C<l.tiles.length;C++){const L=Gc[l.tiles[C]]??Gc.sand,S=d?1:[.08,.6,1][Au(l,C)];for(let w=0;w<3;w++)u.data[C*4+w]=L[w]*S;u.data[C*4+3]=255}h.putImageData(u,0,0);const{k:f,left:g,top:_}=this.frameOf(t);s.clearRect(0,0,o.width,o.height),s.imageSmoothingEnabled=!1,s.drawImage(a,g,_,l.width*f,l.height*f);const m=f/l.tileSize,p=C=>{var L;return((L=c[C])==null?void 0:L.color)??"#cccccc"};for(const C of[...t.state.buildings.filter(L=>t.isBuildingInSight(L)),...t.getRememberedBuildings()])s.fillStyle=p(C.team),s.fillRect(g+C.tileX*f,_+C.tileY*f,C.tileW*f,C.tileH*f);for(const C of e.seen.values()){const L=C.man?5:8;s.fillStyle=C.unit.selected?"#ffffff":p(C.unit.team),s.fillRect(g+C.unit.x*m-L/2,_+C.unit.y*m-L/2,L,L)}s.save(),s.translate(g,_),Ru(s,t,f,f,13),s.restore();const[v,M]=[g+n.position.x*ue*m,_+n.position.z*ue*m],x=n.getWorldDirection(new A),T=Math.atan2(x.z,x.x),E=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);s.fillStyle="rgba(255,255,255,.22)",s.beginPath(),s.moveTo(v,M),s.arc(v,M,90,T-E,T+E),s.closePath(),s.fill(),s.fillStyle="#ffffff",s.strokeStyle="#10151d",s.lineWidth=3,s.beginPath(),s.arc(v,M,7,0,7),s.stroke(),s.fill()}}const ev={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},ar={x:165,y:359,height:32,length:35};function nv(r,t,e){const n=r.image,i=document.createElement("canvas");i.width=n.width,i.height=n.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const a=xh[e],o=s.getImageData(0,0,i.width,i.height);vh(o.data,i.width,i.height,a,{crossWithin:0}),s.putImageData(o,0,0),s.fillStyle=Cu(a.cross),s.globalCompositeOperation="multiply";for(const h of ev[t]??[])s.fillRect(...h);s.globalCompositeOperation="source-over";const l=t==="ambulance_mil"?Pu.getFlagBitmap(e):null;l&&(s.translate(ar.x,ar.y),s.rotate(Math.PI/2),s.drawImage(l,0,0,ar.length,ar.height));const c=new In(i);return c.colorSpace=Se,c.anisotropy=r.anisotropy,r.dispose(),c}function iv(r,t){const e=new Uint8ClampedArray(r);for(let n=3;n<e.length;n+=4)e[n]=255;vh(e,e.length/4,1,xh[t],{crossWithin:0});for(let n=3;n<e.length;n+=4)e[n]=r[n];return new Uint8Array(e.buffer)}const nu="./view3d/";async function iu(r){const t=Mh.take(r);return t?new Response(t):fetch(nu+r)}async function sv(r){const t=await r.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const rv=`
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
`;function el(r,t,e){const n=(e?`#define ROLLS
`:"")+(t==="men"?`#define PAINTED
`:"");return r.onBeforeCompile=i=>{i.vertexShader=n+rv+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`)},r.customProgramCacheKey=()=>`ra-${t}-${e}`,r}const su=el(new Re({vertexColors:!0}),"gear",!0),ru=el(new Re,"men",!1);function av(r,t,e){const n=new DataView(r).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,n))),s=4+n;let a=0,o=0;return{shapes:i.map(c=>{const h=new le,u=new Uint16Array(r,s+c.p[0],c.p[1]),d=new Float32Array(u.length);for(let m=0;m<u.length;m++)d[m]=u[m]*c.s+c.lo[m%3];for(let m=0;m<d.length;m+=3)a=Math.max(a,Math.hypot(d[m]+c.at[0],d[m+2]+c.at[2])),o=Math.max(o,d[m+1]+c.at[1]);h.setAttribute("position",new ae(d,3));const f=new Int8Array(r,s+c.n[0],c.n[1]),g=new Int8Array(f.length/3*4);for(let m=0,p=0;m<f.length;m+=3,p+=4)g.set(f.subarray(m,m+3),p);if(h.setAttribute("normal",new ae(g,4,!0)),c.u&&h.setAttribute("uv",new ae(new Uint16Array(r,s+c.u[0],c.u[1]),2,!0)),c.k){const m=new Uint8Array(r,s+c.k[0],c.k[1]);h.setAttribute("paint",new ae(e?iv(m,e):m,4,!0))}if(c.c){const m=new Uint8Array(r,s+c.c[0],c.c[1]);h.setAttribute("color",new ae(Float32Array.from(m,p=>(p/255)**2.2),3))}if(c.g&&c.d){const m=new Int16Array(r,s+c.g[0],c.g[1]),p=new Int16Array(r,s+c.d[0],c.d[1]);h.setAttribute("gear",new ae(Float32Array.from(m,(v,M)=>M%4?v/1e3:v),4)),h.setAttribute("hop",new ae(Float32Array.from(p,v=>v/1e4),3))}const _=c.wide?new Uint32Array(r,s+c.i[0],c.i[1]):new Uint16Array(r,s+c.i[0],c.i[1]);return h.setIndex(new ae(_,1)),{detail:c.lod,part:c.part,at:new A(...c.at),geometry:h,material:c.k?ru:c.c?su:t(!!c.g),link:c.step??.14}}),radius:a,height:o}}class ov{constructor(){R(this,"models",new Map);R(this,"waiting",new Map);R(this,"textures",new Af)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=Mh.take(t),i=n?URL.createObjectURL(n):nu+t,s=await this.textures.loadAsync(i).finally(()=>n&&URL.revokeObjectURL(i));return e&&(s.colorSpace=Se),s.anisotropy=4,s}async fetch(t){const[e,n]=t.split("@"),i=e.startsWith("s_"),[s,a]=await Promise.all([iu(`models/${e}.bin`).then(c=>{if(!c.ok)throw new Error(`No 3D model ${e}`);return sv(c)}),i?null:this.texture(`models/${e}.webp`)]),o=a&&n?nv(a,e,n):a;o&&(o.flipY=!1,o.needsUpdate=!0);const l=new Map;return av(s,c=>{let h=l.get(c);return h||l.set(c,h=el(new Re({map:o,side:2}),"skin",c)),h},n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();su.dispose(),ru.dispose(),this.models.clear(),this.waiting.clear()}}function au(r){const t=parseInt(r.slice(1),16),e=n=>((n&255)/255)**2.2;return new $t(e(t>>16),e(t>>8),e(t),0)}const lv=4.5,cv=2;class hv{constructor(){R(this,"ctx",null);R(this,"master");R(this,"muff");R(this,"noise");R(this,"clips",new Map);R(this,"sources",[]);R(this,"playing",0);R(this,"sirens",new Map);R(this,"sirenOut");R(this,"own");R(this,"other");R(this,"props");R(this,"chug");R(this,"bonnet");R(this,"motor");R(this,"rumble");R(this,"track");R(this,"wind");R(this,"crackle");R(this,"roar");R(this,"rain");R(this,"roof");R(this,"clank");R(this,"at",new A);R(this,"right",new A(1,0,0));R(this,"distant",2);const t=_i.openGround();if(!t)return;const{ctx:e}=t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7;const i=e.createWaveShaper();i.curve=Float32Array.from({length:2049},(d,f)=>Math.tanh((f/1024-1)*1.6)*.96);const s=e.createGain();s.gain.value=.5,n.connect(s).connect(i).connect(t.out),this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(n),this.muff=e.createBiquadFilter(),this.muff.type="lowpass",this.muff.frequency.value=9e3,this.muff.connect(this.master),this.sirenOut=e.createGain(),this.sirenOut.gain.value=lv,this.sirenOut.connect(this.muff);const a=e.sampleRate*3;this.noise=e.createBuffer(1,a,e.sampleRate);const o=this.noise.getChannelData(0);for(let d=0;d<a;d++)o[d]=Math.random()*2-1;const l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let d=0;d<60;d++){const f=Math.floor(Math.random()*(a-900)),g=Math.random()**2;for(let _=0;_<700;_++)c[f+_]+=(Math.random()*2-1)*g*Math.exp(-_/90)}this.chug=this.beaten("lowpass",330,2.2),this.bonnet=this.beaten("bandpass",2300,1.6),this.motor=this.hum(this.noise,"bandpass",640,7,this.master),this.own=this.engine(),this.other=this.engine(),this.props=this.engine(),this.rumble=this.hum(this.noise,"lowpass",90,5,this.master),this.track=this.hum(this.noise,"bandpass",1500,1.2,this.master),this.wind=this.hum(this.noise,"bandpass",420,.5,this.master),this.crackle=this.hum(l,"highpass",500,.3,this.muff),this.roar=this.hum(this.noise,"lowpass",240,.5,this.muff),this.rain=this.hum(this.noise,"highpass",1700,.3,this.master),this.roof=this.hum(l,"bandpass",900,.8,this.master);const h=e.createOscillator();h.type="square",h.frequency.value=8;const u=e.createGain();u.gain.value=0,h.connect(u).connect(this.track.volume),h.start(),this.sources.push(h),this.clank={osc:h,volume:u.gain},this.loadClips()}beaten(t,e,n){const i=this.ctx,s=i.createGain();s.gain.value=.55,s.connect(this.master);const a=i.createOscillator(),o=i.createGain();return a.type="square",o.gain.value=.45,a.connect(o).connect(s.gain),a.start(),this.sources.push(a),{...this.hum(this.noise,t,e,n,s),beat:a.frequency}}hum(t,e,n,i,s){const a=this.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();return o.buffer=t,o.loop=!0,l.type=e,l.frequency.value=n,l.Q.value=i,c.gain.value=0,o.connect(l).connect(c).connect(s),o.start(),this.sources.push(o),{filter:l,volume:c.gain}}engine(){const t=this.ctx,e=t.createGain(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,e.gain.value=0;const i=[[1,.5,"sawtooth"],[1.51,.22,"sawtooth"],[.5,.35,"square"]].map(([s,a,o])=>{const l=t.createOscillator(),c=t.createGain();return l.type=o,c.gain.value=a,l.connect(c).connect(n),l.start(),this.sources.push(l),{osc:l,part:s}});return n.connect(e).connect(this.master),{voices:i,filter:n,volume:e.gain}}async loadClips(){try{const t=await(await iu("sounds.json")).json();await Promise.all(Object.entries(t).map(async([e,n])=>{const i=await this.ctx.decodeAudioData(Uint8Array.from(atob(n),a=>a.charCodeAt(0)).buffer),s=e.slice(0,-1);this.clips.set(s,[...this.clips.get(s)??[],i])}))}catch{}}get on(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!_i.effectsOff}set(t,e,n=.12){t.setTargetAtTime(e,this.ctx.currentTime,n)}frame(t,e){if(this.at.copy(t.at),this.right.set(1,0,0).applyQuaternion(t.turn),!this.ctx||(this.set(this.master.gain,_i.effectsOff||t.quiet?0:.7,.05),!this.on))return;const n=Math.abs(t.speed),i=t.gas?1:0;this.set(this.muff.frequency,t.cabin?1300:14e3);const{feel:s}=t,a=s.tracks,o=(a?27+n*2.6+i*7:34+n%5*5+n*1.5+i*6)*s.pitch,l=1+z(-1,1)*((a?.07:.1)-_t(n/14,0,1)*.05)*s.rough;for(const u of this.own.voices)this.set(u.osc.frequency,o*u.part*l,a?.07:.04);this.set(this.chug.beat,o*.5*l,.04),this.set(this.bonnet.beat,o*.25*l,.04),this.set(this.chug.volume,(a?.75+i*.55+n*.02:.5+i*.35+n*.012)*s.loud),this.set(this.chug.filter.frequency,((a?170:300)+n*22+i*(a?90:140))*(.4+s.pitch*.6)),this.set(this.bonnet.filter.frequency,s.knock),this.set(this.bonnet.volume,(a?.06+i*.06+n*.004:(.035+i*.03+n*.003)*(t.cabin?1.3:.8))*s.rattle),this.set(this.own.filter.frequency,(a?210:260)+n*34+i*160),this.set(this.own.volume,(a?.34:.17)*(1+i*.5)*s.loud),this.set(this.rumble.volume,(a?.8:.4)+n*.07);const c=a?_t(n/8,0,1):0;if(this.set(this.track.volume,c*.13+(a?0:_t(n/14,0,1)*.035)),this.set(this.clank.volume,c*.125),this.clank.osc.frequency.value=3+n*2.2,this.set(this.motor.volume,t.turning?.22:0,.05),this.set(this.wind.volume,(t.cabin?.012:.04)+n*(t.cabin?.002:.006),.4),t.other)for(const u of this.other.voices)this.set(u.osc.frequency,(25+t.other.speed*3)*u.part,.2);this.set(this.other.volume,t.other?.3/(1+(t.other.far/9)**1.6)*(t.cabin?.5:1):0,.2);const h=t.plane===null?0:1/(1+(t.plane/75)**2);for(const[u,d]of this.props.voices.entries())this.set(d.osc.frequency,74*d.part*(1+u*.006),.3);this.set(this.props.filter.frequency,240+h*700,.3),this.set(this.props.volume,h*(t.cabin?.13:.22),.4),this.set(this.crackle.volume,Math.min(.7,t.fire*.3),.3),this.set(this.roar.volume,Math.min(.35,t.fire*.08),.3),this.set(this.rain.volume,t.rain?t.cabin?.018:.05:0,.5),this.set(this.roof.volume,t.rain&&t.cabin?.5:0,.5),t.quiet||this.wail(t.sirens),!t.quiet&&(this.distant-=e)<0&&(this.distant=z(5,14),this.play("far",z(.12,.3),null,z(.75,1.05),z(300,900)))}wail(t){const e=[...t].map(n=>({...n,far:n.at.distanceTo(this.at)})).sort((n,i)=>n.far-i.far).slice(0,cv);for(const[n,i]of this.sirens)e.some(s=>s.id===n)||(i.set(0),!t.some(s=>s.id===n)&&(this.sirens.delete(n),setTimeout(()=>i.stop(),800)));for(const{id:n,kind:i,at:s,far:a}of e){let o=this.sirens.get(n);o||this.sirens.set(n,o=Lu(this.ctx,this.sirenOut,i));const l=a>3?((s.x-this.at.x)*this.right.x+(s.z-this.at.z)*this.right.z)/a:0;o.set(Du(a*ue),l*.8)}}play(t,e,n,i=1,s=0){const a=this.clips.get(t);if(!a||!this.on||e<.004||this.playing>30)return;const o=this.ctx,l=n?n.distanceTo(this.at):0,c=o.createBufferSource(),h=o.createGain(),u=o.createStereoPanner();c.buffer=a[Math.floor(Math.random()*a.length)],c.playbackRate.value=i,h.gain.value=e;let d=c;if(s){const f=o.createBiquadFilter();f.type="lowpass",f.frequency.value=s,d=c.connect(f)}n&&l>3&&(u.pan.value=_t(((n.x-this.at.x)*this.right.x+(n.z-this.at.z)*this.right.z)/l,-1,1)*.8),d.connect(h).connect(u).connect(this.muff),this.playing++,c.onended=()=>this.playing--,c.start(o.currentTime+Math.min(1.6,l/340))}cannon(t,e){if(e){this.play("own",3.2,null,z(.96,1.04)),this.clack(.55,.05),this.clack(1.4,.09);return}const n=t.distanceTo(this.at),i=_t((n-35)/110,0,1);this.play("near",2.3*(1-i)/(1+n/60),t,z(.92,1.06),14e3/(1+n/40)),this.play("far",1.8*i**.6/(1+n/190),t,z(.88,1.1))}thunder(){const t=this.at.clone().add(new A(z(-1,1),0,z(-1,1)).setLength(z(350,520)));this.play("boomf",1.1,t,z(.32,.42),420),this.play("far",.8,t,z(.25,.34),260)}rifle(t,e=!1){const n=t.distanceTo(this.at);this.play("mg",e?.8:.6/(1+n/24),e?null:t,z(1,1.2),e?0:9e3/(1+n/50))}explosion(t,e){const n=t.distanceTo(this.at),i=_t((n-25)/100,0,1),s=Math.min(2.5,.9+e*.65);this.play("boomn",s*(1-i)/(1+n/45),t,z(.85,1.1),14e3/(1+n/35)),this.play("boomf",s*i**.6/(1+n/170),t,z(.8,1.1))}rocket(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?1.5:1.2/(1+n/45),e?null:t,z(1.25,1.4),e?0:14e3/(1+n/35)),this.play("far",e?1.2:.9/(1+n/90),e?null:t,z(1.7,1.95))}splash(t,e){const n=t.distanceTo(this.at),i=.5*Math.sqrt(e)/(1+n/(12+30*e));if(!this.on||i<.01)return;const s=this.ctx,a=s.createBufferSource(),o=s.createBiquadFilter(),l=s.createGain(),c=s.currentTime+Math.min(1.6,n/340),h=.35+e*1.1;a.buffer=this.noise,o.type="bandpass",o.Q.value=.5,o.frequency.setValueAtTime(z(1500,2300)/(1+e*.5),c),o.frequency.exponentialRampToValueAtTime(420,c+h),l.gain.setValueAtTime(5e-4,c),l.gain.exponentialRampToValueAtTime(i,c+.04+e*.09),l.gain.exponentialRampToValueAtTime(5e-4,c+h),a.connect(o).connect(l).connect(this.muff),a.start(c,Math.random()*1.5),a.stop(c+h+.05)}clack(t,e){if(!this.on)return;const n=this.ctx;for(const[i,s]of[[0,2600],[.05,1500]]){const a=n.createBufferSource(),o=n.createBiquadFilter(),l=n.createGain(),c=n.currentTime+t+i;a.buffer=this.noise,o.type="bandpass",o.frequency.value=s,o.Q.value=.7,l.gain.setValueAtTime(e,c),l.gain.exponentialRampToValueAtTime(5e-4,c+.12),a.connect(o).connect(l).connect(this.muff),a.start(c,Math.random()*2),a.stop(c+.15)}}rest(){this.ctx&&this.master.gain.setValueAtTime(0,this.ctx.currentTime),_i.closeGround()}wake(){this.ctx&&_i.openGround()}dispose(){if(_i.closeGround(),!!this.ctx){for(const t of this.sources)t.stop();for(const t of this.sirens.values())t.stop();this.sirens.clear(),this.master.disconnect()}}}const mn={tracks:!0,pitch:1,loud:1,rough:1,knock:1150,rattle:1,hum:.0034,bump:.017,beat:1,dip:1,back:12,high:4.8},Dr={tracks:!1,pitch:1,loud:1,rough:1,knock:2300,rattle:1,hum:.0018,bump:.013,beat:1,dip:1,back:8.5,high:3.4},or={...mn,pitch:.88,loud:1.12,rough:1.7,knock:860,rattle:1.7,hum:.005,bump:.02,beat:1.08,dip:1.2},Wc={...Dr,pitch:.78,loud:1.2,rough:1.3,knock:1500,rattle:1.5,hum:.003,bump:.018,beat:.9,dip:1.5,back:11.5,high:4.6},uv={patton_m48:mn,type59_pk:or,vijayanta:{...mn,pitch:1.34,loud:.92,rough:.7,knock:1500,rattle:.75,hum:.0026,bump:.013,beat:1.15,dip:1.35},centurion:{...mn,pitch:.76,loud:1.18,rough:.85,knock:780,rattle:.8,hum:.003,bump:.012,beat:.72,dip:.65},m109_howitzer:{...mn,pitch:1.55,loud:.95,rough:.8,knock:1800,rattle:1.1,hum:.0038,bump:.02,beat:.9,dip:1.3},field_artillery_in:{...mn,pitch:1.2,loud:.85,rough:1.25,knock:1350,rattle:1.3,hum:.0036,bump:.019,beat:1.05,dip:1.25},cobra_atgm_jeep:{...Dr,pitch:1.18,loud:1.15,rough:1.2,knock:2600,rattle:1.35,hum:.0024,bump:.022,beat:1.3,dip:1.8,back:8.6,high:3.5},type59_cn:{...or,pitch:.9},type62_light:{...or,pitch:1.12,loud:.95,rough:1.35,beat:1.25,dip:1.5,back:11,high:4.4},type63_mlrs:{...Wc,above:.9},captured_t55:{...or,loud:1.2,rough:1.9,rattle:1.9},technical:{...Dr,pitch:1.1,loud:1.2,rough:1.3,knock:2400,rattle:1.5,hum:.0022,bump:.021,beat:1.25,dip:1.7,back:9,high:3.7,above:.6},zpu_truck:{...Wc,above:.3},pt76_amphib:{...mn,pitch:1.18,loud:.95,rough:1.3,knock:1e3,rattle:1.4,hum:.0042,bump:.019,beat:1.1,dip:1.5,back:11.5,high:4.5},m24_chaffee:{...mn,pitch:1.45,loud:.88,rough:.75,knock:1600,rattle:.9,hum:.0028,bump:.016,beat:1.3,dip:1.5,back:10.5,high:4.2},delta_mortar_carrier:{...mn,pitch:1.3,loud:.85,rough:1.1,knock:1500,rattle:1.2,hum:.0032,bump:.018,beat:1.2,dip:1.4,back:10.5,high:4.4,above:.6}},Xc=Dr,lr=r=>uv[r]??mn,qc=2.7,Yc=3.2,dv=-.75,$c=.8,fv=4,pv=3;function ou(r,t,e,n,i,s){const a=l=>r(t+n*l,e+i*l);let o=0;for(;o<s&&a(o+.4);)o+=.4;if(o>=s)return s;for(let l=.2;l>.002;l/=2)a(o+l)&&(o+=l);return o}function lu(r,t,e){if(t<.004)return 0;const n=r*r/(2*t);return n>1?Math.max(0,r-n*e):r}function mv(r,t,e,n,i,s,a,o,l,c){if(c<=0)return;const h=Math.sign(o),[u,d]=[Math.cos(a)*h,-Math.sin(a)*h],f=Math.hypot(i,s);if(h&&t.isWater(e+u*$c,n+d*$c)){const v=ou((E,C)=>t.isWater(E+u*qc,C+d*qc)&&t.shore(E,C)>dv&&Math.hypot(E-e,C-n)<Yc,e+r.x,n+r.z,u,d,Yc);r.speed<=0&&(r.speed=Math.max(0,l*h)),r.speed<fv&&r.speed**2<2*v&&(r.speed+=pv*c),r.speed=lu(r.speed,v,c);const M=Math.min(r.speed*c,v);let[x,T]=[u*M,d*M];if(f>1e-4){const E=(x*i+T*s)/(f*f);x-=i*E,T-=s*E}r.x+=x,r.z+=T;return}r.speed=0;const g=Math.hypot(r.x,r.z);if(!g)return;const _=f*(.25+.35*Math.abs(i*r.x+s*r.z)/(f*g||1)),m=_t(1-_/g,0,1);r.x*=m,r.z*=m}const jc=12,gv=6.5,Da=2.1,cr=2.2;class _v{constructor(t){R(this,"x",0);R(this,"z",0);R(this,"heading",0);R(this,"speed",0);R(this,"steer",0);R(this,"wet",!1);R(this,"wake",0);R(this,"noise",0);R(this,"up",new A(0,1,0));R(this,"run",new A);this.land=t}settle(){this.land.slope(this.x,this.z,this.up,2),this.steer=0}roll(t){this.run.x=(this.run.x+this.speed*t)%9e3,this.run.y=this.run.x,this.up.lerp(this.land.slope(this.x,this.z,new A,2),1-Math.exp(-t*7)).normalize()}drive(t,e,n,i){if(e<=0)return;const{gas:s}=t,a=this.land.wet(this.x,this.z)>.2?gv:jc,o=s>0?a:s<0?-jc*.4:0;this.speed+=_t(o-this.speed,-(s?7:5)*e,(this.speed<0?7:4)*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-e*7)),this.heading+=this.steer*e*_t(this.speed/6,-1,1)*.75;const l=Math.sign(this.speed);if(l&&this.land.shore(this.x,this.z)<2.5){const[d,f]=[Math.cos(this.heading)*l,-Math.sin(this.heading)*l],g=ou((_,m)=>!this.tooDeep(_,m)&&!this.tooDeep(_+d*cr,m+f*cr),this.x,this.z,d,f,8);g<8&&(this.speed=l*Math.min(lu(Math.abs(this.speed),g,e),Math.sqrt(8*g)))}const[c,h]=[Math.cos(this.heading)*this.speed*e,-Math.sin(this.heading)*this.speed*e];this.blocked(this.x+c,this.z+h)?this.blocked(this.x+c,this.z)?this.blocked(this.x,this.z+h)?this.speed*=Math.exp(-e*12):this.z+=h:this.x+=c:(this.x+=c,this.z+=h),this.pushOut(n,i)&&(this.speed*=Math.exp(-e*6)),this.run.x=(this.run.x+this.speed*e)%9e3,this.run.y=this.run.x,this.run.z=this.steer*.5;const u=this.land.slope(this.x,this.z,new A,2);this.up.lerp(u,1-Math.exp(-e*7)).normalize()}tooDeep(t,e){return this.land.isWater(t,e)&&!this.land.shallow(t,e)}blocked(t,e){const[n,i]=[Math.cos(this.heading)*cr*Math.sign(this.speed||1),-Math.sin(this.heading)*cr*Math.sign(this.speed||1)],s=(a,o)=>this.land.closed(a,o)&&!this.land.shallow(a,o);return s(t,e)||s(t+n,e+i)}pushOut(t,e){let n=!1;const i=(s,a,o)=>{const[l,c]=[this.x-s,this.z-a],h=Math.hypot(l,c)||.01;h>=o||(this.x+=l/h*(o-h),this.z+=c/h*(o-h),n=!0)};for(const s of this.land.obstacles(this.x,this.z,9))i(s.x,s.z,s.r+Da*.8);for(const s of e.seen.values())!s.man&&Math.abs(s.x-this.x)<8&&Math.abs(s.z-this.z)<8&&i(s.x,s.z,5.2);for(const s of t.state.buildings){const[a,o]=[et(s.tileW*16)+Da,et(s.tileH*16)+Da],[l,c]=[this.x-et(s.x),this.z-et(s.y)];Math.abs(l)>=a||Math.abs(c)>=o||(a-Math.abs(l)<o-Math.abs(c)?this.x+=Math.sign(l||1)*(a-Math.abs(l)):this.z+=Math.sign(c||1)*(o-Math.abs(c)),n=!0)}return n}}const Ia=1.1,Ua=1.04,Kc=1.22,vv=.62,xv=2.5,Zc=1.25,Mv=3.2,Jc=240,Qc=1600;class yv{constructor(t,e,n,i,s){R(this,"m",new Dt);R(this,"q",new Je);R(this,"v",new A);R(this,"one",new A(1,1,1));R(this,"rolling",new Map);R(this,"bodies",new Map);R(this,"legs",new WeakMap);R(this,"crosses",[]);R(this,"lamps",[]);R(this,"signs",[]);R(this,"art",new Map);R(this,"mines",[]);R(this,"sirens",[]);R(this,"danger",null);R(this,"groundIn",0);R(this,"plain",au("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=i,this.body=s}frame(t,e,n,i,s,a){const o=t.getVisionTeam(),l=h=>t.isFullVisionActive()||t.canShareVision(o,h),c=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,l,c,s),this.drawWounded(t,n,l,i,s,a),this.drawAnimals(t,e,i,c),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,i,s,a){Ts.update(t.state,cl.level>0&&!mr.light);let o=0;this.sirens.length=0;for(const l of Ts.list){let c=this.rolling.get(l.id);if((!c||Math.hypot(c.x-l.x,c.y-l.y)>60)&&(c={x:l.x,y:l.y,angle:l.angle,up:this.land.slope(et(l.x),et(l.y),new A,2).clone(),run:new A},this.rolling.set(l.id,c)),e>0){const p=et((l.x-c.x)*Math.cos(l.angle)+(l.y-c.y)*Math.sin(l.angle))/Ia,v=Math.atan2(Math.sin(c.angle-l.angle),Math.cos(c.angle-l.angle));c.run.x=(c.run.x+p)%9e3,c.run.y=(c.run.y+p)%9e3,c.run.z+=(_t(p>.005?v*3.8/p:0,-.5,.5)-c.run.z)*(1-Math.exp(-e*7)),c.up.lerp(this.land.slope(et(l.x),et(l.y),this.v,2),1-Math.exp(-e*7)).normalize(),c.x=l.x,c.y=l.y,c.angle=l.angle}if(!(i(l.team)||s(l.x,l.y)))continue;Iu(l)&&this.sirens.push({id:l.id,kind:l.kind,at:new A(et(l.x),this.land.height(et(l.x),et(l.y))+2.4,et(l.y))});const{faction:h}=t.state.players[l.team],u=Uu(l);u&&this.drawCrew(u,a(l.team),h);const d=this.store.get(hl(`ambulance_${l.kind}`,h));if(!d)continue;const[f,g]=[et(l.x),et(l.y)];if(this.stand(f,this.land.height(f,g),g,-l.angle,Ia,c.up),this.crowd.put(d,this.m,Ia,{tint:a(l.team),run:c.run}),l.errand||l.mode==="parked"||l.mode==="parking")continue;const _=Math.max(0,Math.sin(n*11+l.id));if(_<.05)continue;const m=this.sprite(this.lamps,o++,"glow");this.v.set(l.kind==="mil"?1.1:.45,l.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*_)}this.hideFrom(this.lamps,o)}stand(t,e,n,i,s,a){return this.q.setFromAxisAngle(th,i),a&&this.q.premultiply(new Je().setFromUnitVectors(th,a)),this.m.compose(new A(t,e,n),this.q,this.one.setScalar(s))}drawCrew(t,e,n){const[i,s]=[et(t.x),et(t.y)],[a,o]=[Math.cos(t.angle)*Kc,Math.sin(t.angle)*Kc],l=this.store.get(hl("s_medic",n));if(l&&t.medics>.5)for(const[u,d,f]of[[-1,t.back,0],[1,t.front,.5]]){const[g,_]=[i+a*u,s+o*u],m=et(t.walked)/xv+f,p=t.walking?`run${Math.floor((m-Math.floor(m))*8)%8}`:t.height<.5?"kneel":"idle";this.crowd.man(l,p,this.stand(g,this.land.height(g,_),_,-d,Ua),e)}const c=this.store.get("s_stretcher");if(!c||t.stretcher<.3)return;const h=(this.land.height(i-a,s-o)+this.land.height(i+a,s+o))/2;this.crowd.man(c,t.loaded?"full":"idle",this.stand(i,h-(1-t.height)*vv,s,-t.angle,Ua),e)}drawWounded(t,e,n,i,s,a){let o=0;for(const l of this.bodies.keys())Ts.waiting.some(c=>c.id===l)||this.bodies.delete(l);for(const l of Ts.waiting){if(!n(l.team)||e-l.fellAt<.3)continue;let c=this.bodies.get(l.id);if(!c){const[m,p]=[et(l.x),et(l.y)];this.bodies.set(l.id,c=this.body(m,p)??{x:m,z:p,heading:l.id*2.4})}const{x:h,z:u}=c,d=this.land.height(h,u),{faction:f}=t.state.players[l.team],g=this.store.get(a({defId:l.defId,faction:f}));g&&this.crowd.man(g,"fall1",this.stand(h,d,u,c.heading,Ua),s(l.team));const _=this.sprite(this.crosses,o++,"cross",f);_.position.set(h,d+2.3+.1*Math.sin(e*3+l.id),u),_.scale.setScalar(_t(_.position.distanceTo(i)*.03,.8,4))}this.hideFrom(this.crosses,o)}drawAnimals(t,e,n,i){const[s,a,o]=[n.x*ue,n.z*ue,620];ul.wildlife.update(t.state,this.land.props,{minX:s-o,maxX:s+o,minY:a-o,maxY:a+o},cl.level,i);for(const l of ul.wildlife.herds)for(const c of l.animals){if(!i(c.x,c.y))continue;const h=this.store.get(c.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(c);u||this.legs.set(c,u={x:c.x,y:c.y,phase:c.phase});const d=c.mode==="run"||c.mode==="walk"&&c.time>=0,f=c.mode==="run"||c.kind!=="camel",g=Fu[c.kind],_=et(Math.hypot(c.x-u.x,c.y-u.y))/((f?g.trotCycle:g.walkCycle)*Zc);u.phase=(u.phase+Math.min(_,Mv*e))%1,u.x=c.x,u.y=c.y;const m=d?f?Nu+Math.floor(u.phase*5)*2:Math.floor(u.phase*Ou):Sv(ku(c)),[p,v]=[et(c.x),et(c.y)],M=Zc*Math.min(1,.4+c.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(p,this.land.height(p,v),v,-c.angle,M),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:i,tileSize:s}=e.map,a=t.getVisionTeam(),o=zu(e,a),l=t.isFullVisionActive(),c=e.mines.filter(d=>l||((o==null?void 0:o[d.ty*n+d.tx])??0)>dl).slice(0,Jc);c.length&&!this.mines.length&&this.buildMines();for(const[d,f]of c.entries()){const[g,_]=[et((f.tx+.5)*s),et((f.ty+.5)*s)];this.stand(g,this.land.height(g,_),_,.6,1,this.land.slope(g,_,this.v,1));const m=f.team===a||t.areAllies(a,f.team)||l&&e.isObserver,p=e.players[f.team];for(const v of this.mines)v.setMatrixAt(d,this.m);this.mines[2].setColorAt(d,new Pt(m?p.color??Bu[p.faction].color:"#dc2626"))}for(const d of this.mines)d.count=c.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0,u=0;if(o){const d=f=>o[f]===dl;for(let f=0;f<n*i&&h<Qc;f++){if(!d(f))continue;const[g,_]=[f%n,Math.floor(f/n)],[m,p]=[et((g+.5)*s),et((_+.5)*s)];if(this.danger??(this.danger=this.buildDanger(et(s))),this.stand(m,this.land.height(m,p)+.12,p,0,1,this.land.slope(m,p,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%As!==As/2||_%As!==As/2)continue;const v=this.sprite(this.signs,u++,"sign");v.position.set(et(g*s),this.land.height(et(g*s),et(_*s))+1.7,et(_*s)),v.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const i=new Ne(e,new Re({color:n,side:Xe}),Jc);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.scene.add(i),this.mines.push(i)};t(new ys(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new Fe(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new tn(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new In(Hu(0));e.colorSpace=Se;const n=new Ne(new tn(t,t).rotateX(-Math.PI/2),new Qe({map:e,transparent:!0,depthWrite:!1,opacity:.8}),Qc);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,i="pakistan"){const s=`${n}_${i}`;let a=this.art.get(s);if(!a){const l=new In(n==="sign"?Vu():n==="glow"?fl.glow():fl.cross(i));l.colorSpace=Se,a=new Hh({map:l,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(a.blending=br),this.art.set(s,a)}let o=t[e];return o||(o=t[e]=new pf(a),this.scene.add(o)),o.material=a,o.visible=!0,o}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,i;for(const s of this.art.values())(e=s.map)==null||e.dispose(),s.dispose();const t=this.danger;(i=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||i.dispose()}}const th=new A(0,1,0);function Sv(r){return r<=Gu+1?22:r<27?25:28}const oi=1.1,hr=1.04,ur=8,eh=2.28,wv=.24*6,nh=[[-1.08,-.58],[1.08,.5]],ih=[[0,0]],Fa=14,sh=4,Na=16,rh=new A(0,1,0),fs=new A(.1,.3,1.02);function bv(){const r=new di,t=new Re({color:"#23241f"}),e=new Re({color:"#4a4d33"}),n=(i,s,a,o,l=0)=>{const c=new oe(i.translate(fs.x+a,fs.y+o,fs.z+l),s);c.castShadow=!0,r.add(c)};return n(new Fe(.42,.13,.09),t,-.12,0),n(new ys(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new Fe(.16,.05,.05),t,-.4,-.02),n(new Fe(.2,.16,.12),e,-.1,-.03,.11),n(new Fe(.05,.3,.05),t,-.1,-.2),n(new Fe(.06,.05,.4),t,-.1,-.33,-.18),r.matrixAutoUpdate=!1,r.visible=!1,r}const ah=3.2,Vn=(r,t)=>r.shapes.some(e=>e.part===t),Ev=["cobra_atgm_jeep","bofors_flak_truck","technical","zpu_truck","type63_mlrs"],oh=r=>Ev.includes(r.defId),Tv={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]},a_kj1:{size:4.5,at:[[10.1,.05,4.9],[9.4,.42,10.3]]},a_y5:{size:3.6,at:[[4.8,-.07,0]]},a_il38:{size:4.5,at:[[13.8,-.25,4.9],[12.8,.02,10.2]]},a_il14:{size:3.9,at:[[7.12,-.55,4]]},a_sunderland:{size:3.9,at:[[7.94,2,3.9],[7.24,2.25,8.2]]},a_otter:{size:3.3,at:[[5.1,-.13,0]]},a_dakota:{size:3.5,at:[[6.62,-.55,2.85]]}},lh=48,Oa=48,dr=r=>r.tier===3&&!!r.defId&&Yu(r.defId),Av=2.75;function Rv(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[i,s]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${s})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-i,n*Math.PI/2+i),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new In(r);return e.colorSpace=Se,e}class Cv{constructor(t,e,n,i,s,a,o){R(this,"seen",new Map);R(this,"houses",new Map);R(this,"flights",new Map);R(this,"rattle",0);R(this,"hulks",new Map);R(this,"fallen",[]);R(this,"visitors",[]);R(this,"rubble",[]);R(this,"frameNo",0);R(this,"tints",new Map);R(this,"crates",[]);R(this,"chutes");R(this,"loads");R(this,"loadCount",0);R(this,"trenches");R(this,"jeepGun",bv());R(this,"propellers");R(this,"heights",new Map);R(this,"falling",new Map);R(this,"planeNear",null);R(this,"bystanders");R(this,"m",new Dt);R(this,"m2",new Dt);R(this,"q",new Je);R(this,"q2",new Je);R(this,"stand",new $t);R(this,"v",new A);R(this,"w",new A);R(this,"one",new A(1,1,1));R(this,"riding",null);R(this,"hideRidden",!1);R(this,"onShot",null);R(this,"onImpact",null);R(this,"eye",new A);this.scene=e,this.land=n,this.store=i,this.crowd=s,this.fx=a,this.ears=o,this.chutes=new Ne(new Ss(3.2,14,6,0,Math.PI*2,0,1.25),new Re({color:"#c9c7a8",side:2}),40),this.loads=new Ne(yr().setAttribute("lode",new Dn(new Float32Array(Oa*2),2)),Po(!1),Oa),this.trenches=new k_(e,n,t),this.propellers=new Ne(new tn(1,1).rotateY(Math.PI/2),new Qe({map:Rv(),transparent:!0,depthWrite:!1,side:2}),lh);for(const l of[this.chutes,this.propellers,this.loads])l.count=0,l.frustumCulled=!1,l.receiveShadow=!0,e.add(l);e.add(this.jeepGun),this.bystanders=new yv(e,n,i,s,(l,c)=>this.takeFallen(l,c))}tint(t,e){var s;const n=((s=t.state.players[e])==null?void 0:s.color)??"#8a8a7a";let i=this.tints.get(n);return i||this.tints.set(n,i=au(n)),i}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!Wu(e,n)}frame(t,e){this.frameNo++,this.takeEvents(t),this.trenches.update(t),this.loadCount=0;for(const n of t.state.units)this.shows(t,n)&&this.drawUnit(t,n,e);this.loads.count=this.loadCount,this.loadCount&&(this.loads.instanceMatrix.needsUpdate=this.loads.geometry.attributes.lode.needsUpdate=!0),this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,n=>this.tint(t,n),Vr);for(const n of t.state.smokeClouds??[]){if(Math.random()>e*9)continue;const[i,s]=[et(n.x)+z(-.7,.7)*et(n.radius),et(n.y)+z(-.7,.7)*et(n.radius)];this.fx.puff("puffw",this.v.set(i,this.land.height(i,s)+1.4,s),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear(),this.falling.clear()}drawUnit(t,e,n){const i=Vr(e),[s,a]=[et(e.x),et(e.y)];let o=this.seen.get(e.id);(!o||Math.hypot(o.at.x-s,o.at.z-a)>12)&&(o={id:e.id,unit:e,x:s,y:this.land.height(s,a),z:a,heading:-e.angle,up:this.land.slope(s,a,new A),speed:0,run:new A(z(0,5),z(0,5),0),turret:Ve(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,wet:!1,wake:0,noise:0,at:{x:s,z:a},out:{x:0,z:0,speed:0},model:i,man:i.startsWith("s_"),matrix:new Dt,frame:0,alt:0,dug:0},this.seen.set(e.id,o)),o.unit=e,o.frame=this.frameNo;const l=this.store.get(i);o.man?this.drawMen(t,e,o,l,s,a,n):this.drawVehicle(t,e,o,l,s,a,n)}drawMen(t,e,n,i,s,a,o){n.speed=Math.hypot(s-n.x,a-n.z),(n.wake-=n.speed)<0&&(n.wake=.95,n.wet=this.land.wet(s,a)>.02,n.wet&&this.fx.water.step(s+z(-.3,.3),a+z(-.3,.3))),n.x=s,n.z=a,n.heading=-e.angle;const l=Math.hypot(e.vx,e.vy)>4,c=this.trenches.place(s,a,n.heading,l,0,this.stand),h=o>0?1-Math.exp(-o*5):0;if(n.alt+=(((c==null?void 0:c.z)??0)-n.alt)*h,n.y=this.land.height(s,a)-n.alt,!i)return;const u=e.defId==="rifleman",d=this.tint(t,e.team),f=this.land.closed(s,a)?0:1;for(const[g,[_,m]]of(u?nh:ih).entries()){let p=this.pose(e,l,g,u,i),[v,M]=[s+_*f,a+m*f];const x=c&&this.trenches.place(s,a,n.heading,l,u?g*2-1:0,this.stand);x?(n.dug=Math.min(1,n.dug+o*1.8),[v,M]=[v+(x.x-v)*n.dug,M+(x.y-M)*n.dug],l||(p=/fire$/.test(p)&&Vn(i,"fire")?"fire":Vn(i,"aim")?"aim":"idle")):n.dug=0;const T=n.heading-(p==="idle"?g*.7:0);this.m.makeRotationY(T).scale(this.w.setScalar(hr)).setPosition(v,this.land.height(v,M)-n.alt-(l?0:.02),M),this.crowd.man(i,p,this.m,d)}}pose(t,e,n,i,s){var u;if(e&&t.recoil<.25){const d=t.walkPhase/(wv*eh*hr)+n*.5;return`run${Math.floor((d-Math.floor(d))*ur)%ur}`}const a=((u=on[t.defId])==null?void 0:u.reloadTime)||1,o=_t(t.cooldown/a,0,1),l=t.cooldown<=0;if((t.stillFor??0)>=1&&Vn(s,"prone"))return!l&&1-o<.3&&Vn(s,"pronefire")?"pronefire":"prone";if(l)return"idle";const h=1-(i&&n===0?o>.5?o-.5:o+.5:o)<.25;return i&&n===1&&Vn(s,"kneel")?h&&Vn(s,"kneelfire")?"kneelfire":"kneel":h&&Vn(s,"fire")?"fire":Vn(s,"aim")?"aim":"idle"}drawVehicle(t,e,n,i,s,a,o){var f;const l=o>0?1-Math.exp(-o*16):0,c={x:n.x,z:n.z,heading:n.heading},h=e.driven,u=!!((f=on[e.defId])!=null&&f.amphibious);if(mv(n.out,this.land,s,a,s-n.at.x,a-n.at.z,n.heading,h&&!u?h.gas:0,n.speed,o),n.at.x=s,n.at.z=a,n.x+=(s+n.out.x-n.x)*l,n.z+=(a+n.out.z-n.z)*l,n.heading+=Ve(-e.angle-n.heading)*l,n.y=this.land.under(n.x,n.z)-(u?_t(this.land.wet(n.x,n.z)-.45,0,.45):0),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,o>0?1-Math.exp(-o*7):0).normalize(),o>0){const g=(n.x-c.x)*Math.cos(n.heading)-(n.z-c.z)*Math.sin(n.heading),_=Ve(n.heading-c.heading);n.speed+=(g/o-n.speed)*(1-Math.exp(-o*9));const m=oh(e),p=m?0:_*1.4;n.run.x=(n.run.x+(g-p)/oi)%9e3,n.run.y=(n.run.y+(g+p)/oi)%9e3;const v=m&&Math.abs(n.speed)>.5?_t(_/o*2.6/n.speed,-.55,.55):0;n.run.z+=(v-n.run.z)*(1-Math.exp(-o*8));let M=Ve(-e.turretAngle+e.angle);if(h&&(n.out.x||n.out.z)){const[E,C]=[et(h.x),et(h.y)];Math.hypot(E-s,C-a)>8&&(M=Ve(M+Math.atan2(C-a,E-s)-Math.atan2(C-a-n.out.z,E-s-n.out.x)))}n.turret=E_(n.turret,M,Math.max(1.2,Math.abs(Ve(M-n.turret))*10)*o);const x=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(x-n.barrel)*(1-Math.exp(-o*6)),n.kick=Math.max(0,e.recoil||0),this.land.press(n.x,n.z);const T=this.fx.water.wade(n,o);T>0&&this.ears.splash(this.v.set(n.x,n.y,n.z),T),Math.abs(n.speed)>1.5&&!n.wet&&(n.dust-=o)<0&&(n.dust=.26,this.v.set(n.x-Math.cos(n.heading)*3.2,n.y+.6,n.z+Math.sin(n.heading)*3.2),t.state.weather==="monsoon"?this.fx.water.puddle(this.v,n.speed,n.heading):this.fx.puff("puffw",this.v,2.3,2.6,1.8,.5,.34))}if(this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,oi),e.defId==="harvester"&&this.showLoad(t,e,n,o),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!i||e.id===this.riding&&this.hideRidden)return;const d=1-e.hp/e.maxHp;this.crowd.put(i,n.matrix,oi,{tint:this.tint(t,e.team),burnt:Math.max(0,d-.4)*.5,turret:n.turret,barrel:n.barrel,kick:n.kick*.36,run:n.run}),d>.5&&Math.random()<o*(d>.75?5:2)&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*d),d>.78&&Math.random()<o*4&&this.fx.film("fire",this.v.set(n.x+z(-.6,.6),n.y+2.3,n.z+z(-.6,.6)),z(1,1.8))}showLoad(t,e,n,i){var u;const{map:s}=t.state,a=Math.floor(e.y/s.tileSize)*s.width+Math.floor(e.x/s.tileSize),o=_t(e.oreCarried/(((u=on[e.defId])==null?void 0:u.harvestCapacity)??700),0,1);if(o>0&&this.loadCount<Oa){const d=this.loads.geometry.attributes.lode;this.loads.setMatrixAt(this.loadCount,this.m.makeScale(4.5,1.1+2.1*o,2.45).setPosition(-1.35,1.72+.4*o,0).premultiply(n.matrix)),d.setXY(this.loadCount++,.9,e.id%13)}if(e.order!=="harvest"||e.path.length>0||s.tiles[a]!=="ore"||s.oreAmount[a]<=0)return;const l=this.v.set(n.x,n.y,n.z).distanceTo(this.eye);if(l>170)return;const c=(d,f,g,_)=>_.set(d,f,g).applyMatrix4(n.matrix),h=l<70?1:.4;if(Math.random()<i*15*h){const d=z(-1.1,1.1),f=c(z(3.5,4),.5,d,this.v);this.fx.toss(f,c(z(-2.8,0),2.5,d*.6,this.w),z(1.15,1.35),Math.random()<.6)}Math.random()<i*5*h&&this.fx.toss(c(z(-3,0),2.7,1.2*(Math.random()<.5?1:-1),this.v),c(z(-3,0),.2,z(2,2.9)*Math.sign(Math.random()-.5),this.w),.75,Math.random()<.5),Math.random()<i*9*h&&this.fx.puff("puffe",c(z(2.6,4.6),.8,z(-1.7,1.7),this.v),z(2,3),z(2,3.2),1.9,.8,.6),Math.random()<i*3*h&&this.fx.puff("puffe",c(z(-2.6,-.5),2.9,z(-.8,.8),this.v),1.6,2.2,1.8,.7,.5)}throwAbout(t,e){const n=this.rattle,i=new Oe(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new Dt().makeRotationFromEuler(i).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,i,s,a,o){return this.q.setFromUnitVectors(rh,a),this.q2.setFromAxisAngle(rh,s),t.compose(this.w.set(e,n,i),this.q.multiply(this.q2),this.one.setScalar(o))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(i=>i.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n){const i=this.store.get(t.model);if(t.man||!i)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+((t.unit.stillFor??0)>=1&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const s=i.shapes.find(h=>h.part==="turret"),a=i.shapes.find(h=>h.part==="barrel"),o=a??s;if(!s||!o)return e.set(t.x,t.y+1.6,t.z);const l=Pv(o);this.m.makeRotationY(t.turret).setPosition(s.at).premultiply(t.matrix);const c=a?this.m.multiply(new Dt().makeRotationZ(t.barrel).setPosition(a.at)):this.m;return e.copy(l).applyMatrix4(c),n==null||n.set(l.x-1,l.y,l.z).applyMatrix4(c).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,i;pl.update(t.state);for(const s of[...pl.list,...t.state.wrecks]){const a=this.hulks.get(s.id);if(a){a.last=this.frameNo,a.life=Math.max(sh,s.life);continue}const o=s.maxLife-s.life<1;let l=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-s.x,g.unit.y-s.y)<2&&(l=g);const c=!!((e=s.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),s.kept.team);if(!l&&!c&&!t.isPointInSight(s.x,s.y))continue;const[h,u]=[et(s.x)+((l==null?void 0:l.out.x)??0),et(s.y)+((l==null?void 0:l.out.z)??0)],d={seen:{x:h,z:u,heading:(l==null?void 0:l.heading)??-s.angle,model:(l==null?void 0:l.model)??this.guess(s),tint:l||s.kept?this.tint(t,(l==null?void 0:l.unit.team)??s.kept.team):new $t(.3,.3,.25,0),turret:(l==null?void 0:l.turret)??.4},loose:null,last:this.frameNo,smoke:0,life:Math.max(sh,s.life),general:!!((n=s.kept)!=null&&n.general),known:c,kept:!!s.kept};if(this.hulks.set(s.id,d),l&&this.seen.delete(l.id),!o)continue;const f=new A(h,this.land.height(h,u),u);this.fx.destroy(f,(g,_)=>this.ears.explosion(g,_)),this.fx.burn(f.setY(f.y+1.2),4.4,27),(i=this.store.get(d.seen.model))!=null&&i.shapes.some(g=>g.part==="barrel")&&(d.loose={y:0,v:z(12,16),turn:0,spin:z(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&Rs[t.kept.defId])return Rs[t.kept.defId];const e=Object.values(on).find(n=>n.visualType===t.visualType&&Rs[n.id]);return Rs[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,i,s;for(const[a,o]of this.hulks){if(o.last!==this.frameNo){this.hulks.delete(a);continue}const{x:l,z:c,heading:h,model:u,tint:d,turret:f}=o.seen;if(!o.known&&!t.isPointInSight(l*ue,c*ue))continue;o.known=!0;const g=this.land.height(l,c);let _=null;const m=o.loose;if(m){if(!m.rests){m.v-=9.8*e,m.y+=m.v*e,m.turn+=m.spin*e,m.out+=e;const x=((i=(n=this.store.get(u))==null?void 0:n.shapes.find(E=>E.part==="turret"))==null?void 0:i.at.y)??1.4,T=m.out>1.35?.45-x:-.25;m.y<T?(m.rests=!0,m.y=T,this.fx.shake(this.v.set(l,g,c),1.1)):(m.trail-=e)<0&&m.out<2.4&&(m.trail=.05,this.fx.film("fire",this.v.set(l,g+1.6+m.y,c),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const v=m.rests?new Oe(.35,1,.22):new Oe(m.turn,0,m.turn*.5);_=new Dt().makeTranslation(m.side*m.out*.9,m.y,m.out*1.5);const M=(s=this.store.get(u))==null?void 0:s.shapes.find(x=>x.part==="turret");if(M){const x=M.at;_.multiply(new Dt().makeTranslation(x.x,x.y,x.z)).multiply(new Dt().makeRotationFromEuler(v)).multiply(new Dt().makeTranslation(-x.x,-x.y,-x.z))}}const p=this.store.get(u);if(p&&this.crowd.put(p,this.place(this.m.clone(),l,g,c,h,this.land.slope(l,c,this.v,2),oi),oi,{tint:d,burnt:1,turret:f,barrel:-.06,loose:_}),(o.smoke-=e)<0&&o.life>5){const v=o.kept&&o.life<11;o.smoke=v?1.1:.5,this.fx.puff("puffk",this.v.set(l+z(-.6,.6),g+2.3,c+z(-.6,.6)),v?1.3:2.6,7,3.2,2.6,v?.3:.45)}}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo||(this.seen.delete(n.id),!n.man||n.unit.hp>0))continue;const i=Xu(n.unit,t.state);if(i){const a={x:et(i.x),z:et(i.y)},o=Math.max(.5,Math.hypot(a.x-n.x,a.z-n.z)-et(i.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(a.z-n.z),a.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:a,far:o});continue}const s=n.unit.defId==="rifleman"?nh:ih;for(const[a,o]of s)this.fallen.push({x:n.x+a,z:n.z+o,heading:n.heading+z(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:e});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(i=>Math.hypot(i.x-t,i.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){const e=t.state.elapsedTime;this.visitors=this.visitors.filter(n=>e>=n.since&&(e-n.since)*ah<n.far);for(const n of this.visitors){const i=this.store.get(n.model),s=(e-n.since)*ah,[a,o]=[n.x+Math.cos(n.heading)*s,n.z-Math.sin(n.heading)*s];this.m.makeRotationY(n.heading).scale(this.w.setScalar(hr)).setPosition(a,this.land.height(a,o),o),i&&this.crowd.man(i,`run${Math.floor(s/(eh*hr)*ur)%ur}`,this.m,n.tint)}this.fallen=this.fallen.filter(n=>e-n.since<Fa&&e>=n.since);for(const n of this.fallen){const i=this.store.get(n.model);if(!i)continue;const s=e-n.since,a=this.land.height(n.x,n.z)-Zt(s,Fa-3,Fa)*.6-this.trenches.depth(n.x,n.z);this.m.makeRotationY(n.heading).setPosition(n.x,a,n.z),this.crowd.man(i,s<.22?"fall0":"fall1",this.m,n.tint)}}drawBuildings(t,e){for(const i of t.state.buildings)this.showsBuilding(t,i)&&this.drawBuilding(t,i,e);for(const i of t.getRememberedBuildings()){this.land.level(i.tileX,i.tileY,i.tileW,i.tileH);const s=this.store.get(ml(i));if(!s)continue;const a=this.buildingScale(i);this.crowd.put(s,this.standBuilding(this.m,i,a),a,{tint:this.tint(t,i.team),turret:-i.turretAngle},58,58)}for(const[i,s]of this.houses){if(s.frame===this.frameNo||(this.houses.delete(i),s.b.hp>0))continue;const a=new A().setFromMatrixPosition(s.at);this.rubble.push({model:s.model,at:s.at.clone(),scale:s.scale,tint:s.tint,p:a,wide:5*s.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(a,(o,l)=>this.ears.explosion(o,l))}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(i=>n-i.since<Na&&n>=i.since);for(const i of this.rubble){const s=n-i.since,a=this.store.get(i.model),o=Zt(s,0,4.5)*.72+Zt(s,Na-4,Na)*.4;if(a&&(this.m.copy(i.at).multiply(new Dt().makeRotationZ(Zt(s,0,4)*.05)),this.m.elements[13]-=o*a.height*i.scale,this.crowd.put(a,this.m,i.scale,{tint:i.tint,burnt:.9},58,58)),s<3.6&&(i.next-=e)<0){i.next=.42;const l=this.v.set(i.p.x+z(-.8,.8)*i.wide,i.p.y+z(1,4),i.p.z+z(-.8,.8)*i.wide).clone();this.fx.film("blast",l,z(9,17)),this.fx.light(l,800),this.fx.scatter(l,12,9,!0),this.ears.explosion(l,1.8),this.fx.shake(l,1),Math.random()<.6&&this.fx.burn(l.setY(i.p.y+.6),z(2.6,4.2),z(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:dr(t)?2/3:1)}standBuilding(t,e,n,i=0){const[s,a]=[et(e.x),et(e.y)],o=(dr(e)?6:4)*n;let l=-1/0;for(let h=0;h<9;h++)l=Math.max(l,this.land.height(s+(h%3-1)*o,a+(Math.floor(h/3)-1)*o));const c=dr(e)?Av*n:0;return t.makeScale(n,n,n).setPosition(s+c,l+.02-i,a+c)}drawBuilding(t,e,n){const i=ml(e),s=this.store.get(i);let a=this.houses.get(e.id);a||this.land.level(e.tileX,e.tileY,e.tileW,e.tileH),a||this.houses.set(e.id,a={b:e,model:i,at:new Dt,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),a.frame=this.frameNo,a.b=e,a.model=i,a.tint=this.tint(t,e.team),a.scale=this.buildingScale(e);const o=e.underConstruction?_t(e.constructionProgress??0,0,1):1;if(this.standBuilding(a.at,e,a.scale,s?(1-o)*s.height*a.scale*.94:0),!s)return;const l=1-e.hp/e.maxHp;this.crowd.put(s,a.at,a.scale,{tint:a.tint,burnt:e.underConstruction?0:Math.max(0,l-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const c=this.v.set(et(e.x),a.at.elements[13],et(e.y));if((a.smoke-=n)>0)return;a.smoke=.35;const h=(dr(e)?6:4)*a.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",c.set(c.x+z(-1,1)*h,this.land.height(c.x,c.z)+.8,c.z+z(-1,1)*h),2.4,2.4,1.6,.7,.4);else if(l>.35){const u=c.y+s.height*a.scale*.6,d=f=>this.w.set(c.x+Math.sin(e.id*7+f*2.4)*h*.6,u,c.z+Math.cos(e.id*5+f*3.1)*h*.6);this.fx.puff("puffk",d(0),2.2,6,3,2.4,.3+l*.3);for(let f=0;f<(l>.7?3:l>.5?1:0);f++)this.fx.film("fire",d(f),z(2,3.4),1.1)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(gl(e.owner===-1?null:e.faction))??this.store.get(gl(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(et(e.x),et(e.y),et(e.radius)*2)}drawShots(t,e){const{state:n}=t;for(const i of n.projectiles){let s=this.flights.get(i.id);if(!s){const l=t.isPointInSight(i.startX,i.startY)||t.isPointInSight(i.targetX,i.targetY);s=this.launch(t,i,l),this.flights.set(i.id,s)}s.frame=this.frameNo,s.p=i;const a=s.streak,o=Math.hypot(i.targetX-i.x,i.targetY-i.y);a.way=Math.max(a.way,_t(1-o/Math.max(1,o+Math.hypot(i.x-i.startX,i.y-i.startY)),0,.995)),i.targetEntityId!==null&&i.damageType!=="artillery"&&this.target(t,i,a.to),s.heard&&i.damageType!=="bullet"&&i.damageType!=="shell"&&(s.smoke-=e)<0&&(s.smoke=.03,i.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(a,a.way,this.v),.7,1.4,2.4,.3,.5))}for(const[i,s]of this.flights)s.frame!==this.frameNo&&(this.flights.delete(i),s.streak.way=1,s.heard&&this.land_(t,s))}target(t,e,n){let[i,s]=[et(e.targetX),et(e.targetY)],a=.1;if(e.targetPlaneId)a=38;else if(e.targetEntityId!==null){const o=this.seen.get(e.targetEntityId);o&&([i,s]=[i+o.out.x,s+o.out.z]),a=o?o.man?o.alt>.3?1.5:1:1.5:t.state.buildings.some(l=>l.id===e.targetEntityId)?2.6:.1}return n.set(i,this.land.height(i,s)+a,s)}launch(t,e,n){var u;const i=e._shooterId,s=i!==void 0?this.seen.get(i)??null:null,a=new A;if(s){const d=this.w;if(this.muzzle(s,a,d),e.damageType==="bullet"&&!s.man){const f=oh(s.unit)&&this.turretOf(s);f?a.copy(fs).setX(fs.x+.62).applyMatrix4(f):a.addScaledVector(d,-2.1).add(this.v.set(-d.z,0,d.x).multiplyScalar(.42))}}else{const[d,f]=[et(e.startX),et(e.startY)];a.set(d,this.land.height(d,f)+2.4,f)}const o=this.target(t,e,new A);e.damageType==="bullet"&&o.add(this.v.set(z(-.4,.4),z(-.4,.4),z(-.4,.4)));const l={from:a,to:o,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?a.distanceTo(o)*.24:a.distanceTo(o)*.012,after:0},c={p:e,streak:l,smoke:0,frame:this.frameNo,heard:n};if(!n)return c;this.fx.streaks.push(l);const h=s!==null&&s.id===this.riding;if(e.damageType==="bullet")this.fx.film("muzzle",a,h?.42:.9,.3),this.ears.rifle(a,h);else{const d=!(s!=null&&s.man);this.fx.film("muzzle",a,e.damageType==="atgm"&&d?2.6:d?5.4:2),this.fx.puff("puffw",a,d?2.4:1.4,2.2,2,.5,.5),this.fx.light(a,d?260:90),d&&e.damageType==="atgm"?this.ears.rocket(a,h):d?this.ears.cannon(a,h):this.ears.explosion(a,.7),this.fx.shake(a,d?.9:.3),d&&!h&&this.fx.puff("puffw",this.v.set(a.x,this.land.height(a.x,a.z)+.4,a.z),3,2,1.6,.4,.35)}return(u=this.onShot)==null||u.call(this,e,s,a),c}land_(t,e){var o,l;const{p:n,streak:i}=e,s=i.to;(o=this.onImpact)==null||o.call(this,n,s);const a=n.targetEntityId!==null&&!((l=this.seen.get(n.targetEntityId))!=null&&l.man)&&s.y-this.land.height(s.x,s.z)>.8;if(n.damageType==="bullet"){const c=_t(s.distanceTo(this.eye)/55,.8,2.6);if(a){this.fx.film("hit",s,1.3*c,.35);for(let h=0;h<3;h++)this.fx.spark(s)}else this.land.wet(s.x,s.z)>.05&&s.y<Ae+.4?this.fx.water.drop(s,.5*c):this.fx.film("dust",this.v.set(s.x,s.y+.3*c,s.z),1.5*c,.55);return}n.targetPlaneId?(this.fx.film("blast",s,7),this.ears.explosion(s,.9)):a&&n.damageType!=="artillery"?(this.fx.strike(s,7),this.ears.explosion(s,1.3)):(this.land.wet(s.x,s.z)>.05&&this.ears.splash(s,n.damageType==="artillery"?1.6:1),this.fx.burst(s.setY(this.land.height(s.x,s.z)),n.damageType==="artillery"),this.ears.explosion(s,n.damageType==="artillery"?2:1.5)),this.fx.shake(s,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*Zt(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;this.planeNear=null;for(const i of this.heights.keys())t.state.airstrikes.some(s=>s.id===i)||this.heights.delete(i);for(const[i,s]of this.falling)t.state.airstrikes.some(a=>a.id===i)||(this.falling.delete(i),!(this.land.wet(s.x,s.z)<=.05)&&(this.fx.water.hit(s,2.2),this.ears.splash(s,2)));for(const i of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),i.team)&&!t.isPointInSight(i.x,i.y))continue;const s=i.kind==="recon"||i.shotDownAs==="recon"?"recon":i.kind==="transport"||i.shotDownAs==="paradrop"?"transport":"strike",a=qu[i.faction][s],o=this.store.get(a),[l,c]=[et(i.x),et(i.y)],h=i.kind==="falling";h&&this.falling.set(i.id,new A(l,this.land.height(l,c),c));const u=t.state.elapsedTime+i.id*1.7,d=Tv[a],f=this.land.height(l,c),g=this.heights.get(i.id)??f,_=h?f:g+(f-g)*(1-Math.exp(-e*.5));this.heights.set(i.id,_);const m=_+this.planeHeight(i)+(d&&!h?Math.sin(u*.7)*.9:0),p=d?Math.sin(u*.5)*.09:0;if(o){const v=h?-.45:0;this.m.makeRotationY(-i.angle).multiply(new Dt().makeRotationZ(v)).multiply(new Dt().makeRotationX(h?(i.fallTime??0)*2.2:p)).setPosition(l,m,c),this.crowd.put(o,this.m,1,{tint:this.tint(t,i.team),burnt:h?.5:0},150,40);for(const[M,x,T]of(d==null?void 0:d.at)??[])for(const E of T?[T,-T]:[0]){if(n>=lh)break;this.m2.makeRotationX(u*(h?5:17)+T).scale(this.w.setScalar(d.size)).setPosition(M,x,E).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}d&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(l,m,c))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(l,m,c),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[i,s]=[et(n.x),et(n.y)],a=this.land.height(i,s)+et(n.altitude)*1.6,o=Math.sin(n.swayPhase)*.16;this.m.makeRotationZ(o).setPosition(i,a+3.4,s),this.chutes.setMatrixAt(e++,this.m);const l=this.store.get(Vr(n));this.m.makeRotationZ(o).setPosition(i,a,s),l&&this.crowd.man(l,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new oe(new Fe(1.5,1.1,1.1),new Re({color:new Pt("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,i]of this.crates.entries()){const s=e[n];if(i.visible=!!s&&t.isPointInSight(s.x,s.y),!s)continue;const[a,o]=[et(s.x),et(s.y)];i.position.set(a,this.land.height(a,o)+.55,o),i.rotation.y=s.id}}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.id===this.riding)continue;const i=Math.hypot(n.x-t.x,n.z-t.z);i<90&&(!e||i<e.far)&&(e={far:i,speed:Math.abs(n.speed)})}return e}}const ch=new WeakMap;function Pv(r){let t=ch.get(r);if(!t){r.geometry.computeBoundingBox();const{min:e,max:n}=r.geometry.boundingBox;t=new A(n.x,r.part==="barrel"?0:(e.y+n.y)*.6,0),ch.set(r,t)}return t}const Lv=new A(-.35,1.98,.42),hh=5,Dv=.015,ka=90,Iv=60,Uv=16,fr=600,Fv=1.5,Nv=6,Ov=new A(-.2,1.555,-.36),uh=new A(-.32,2.62,-.36),kv=new $t(1,1,1,0),dh=new A(0,1,0),zv=45,fh=[{dots:1,shadow:2048,thrift:1},{dots:.85,shadow:1024,thrift:1},{dots:.72,shadow:1024,thrift:1.4},{dots:.6,shadow:1024,thrift:2}],ph=330,Bv=1.5,Hv=2.2,mh=30,gh=3,Vv=.25,Ce=r=>`<kbd>${r}</kbd>`,wr="cobra_atgm_jeep",Oo={[wr]:{it:"Jeep",gun:"Launcher",fire:"Fire a missile"},technical:{it:"Truck",gun:"Gun",fire:"Fire the gun"},zpu_truck:{it:"Truck",gun:"Gun",fire:"Fire the gun"},type63_mlrs:{it:"Truck",gun:"Launcher",fire:"Fire the rockets"},delta_mortar_carrier:{it:"Carrier",gun:"Mortar",fire:"Fire the mortar"}},pr=(r,t="")=>{const e=Oo[t];return e?r.replace(/Fire the cannon/,e.fire).replace(/cannon/g,e.gun.toLowerCase()).replace(/Cannon/g,e.gun).replace(/^Tank$/,e.it):r},Gv=[["","Press car","car"],["","Tank","tank"],[`${Ce("↑")} ${Ce("↓")}`,"Drive forward and back","both"],[`${Ce("←")} ${Ce("→")}`,"Turn left and right","both"],["","(W A S D do the same)","both"],["Move the mouse","Move the cannon","tank"],[`Left click, ${Ce("Space")}`,"Fire the cannon","tank"],["Right click","Lock the cannon on an enemy, or let go","tank"],["Hold right click","Look around, the cannon stays","tank"],[Ce("F"),"Fire the machine gun (hold)","tank"],[Ce("X"),"Turn the cannon to the front","tank"],[Ce("Shift"),"Gun sight, closer view","tank"],["Drag the mouse","Look around","car"],[Ce("C"),"Camera: zoom in, follow a unit","car"],["","Command","both"],["Click your troops","Select them (Shift: add more)","car"],[`${Ce("1")} ${Ce("2")}`,"Select all tanks, all soldiers","both"],["Click the ground","Send them there","car"],["Click an enemy","Attack it","car"],[Ce("E"),"Send them where you aim","tank"],["","View","both"],[Ce("V"),"Inside or from behind","both"],["Mouse wheel","Zoom","both"],[Ce("H"),"Hide or show all buttons","both"],[Ce("F9"),"Pictures per second","both"],[`${Ce("Esc")} ${Ce("Esc")}`,"Back to the map","both"]];class Yv{constructor(t){R(this,"root",null);R(this,"renderer");R(this,"scene");R(this,"cam");R(this,"sun");R(this,"land");R(this,"store");R(this,"crowd");R(this,"fx");R(this,"ears");R(this,"war");R(this,"car");R(this,"map");R(this,"cabin",null);R(this,"marks");R(this,"sim",null);R(this,"ready",!1);R(this,"ride",{kind:"car"});R(this,"seat","in");R(this,"yaw",0);R(this,"yawTo",0);R(this,"pitch",-.08);R(this,"pitchTo",-.08);R(this,"fov",66);R(this,"fovTo",66);R(this,"closeUp",!1);R(this,"keys",new Set);R(this,"pointer",{x:0,y:0,id:-1,moved:0,down:!1});R(this,"held",!1);R(this,"gun",{fire:!1,mg:!1});R(this,"driving",!1);R(this,"lastDrive","");R(this,"driveAt",0);R(this,"sight",{p:new A,target:null});R(this,"locked",null);R(this,"glance",null);R(this,"bumps",0);R(this,"filming",!1);R(this,"follows",null);R(this,"hull",0);R(this,"loose",!1);R(this,"cursor",null);R(this,"kick",0);R(this,"health",{id:-1,hp:0});R(this,"plates",[]);R(this,"backPlates",[]);R(this,"weather");R(this,"dip",0);R(this,"wasSpeed",0);R(this,"bars");R(this,"points");R(this,"shade",new Pt);R(this,"clear",new Map);R(this,"lostSince",0);R(this,"backs",new Map);R(this,"lastTime",0);R(this,"clock",0);R(this,"slowFor",0);R(this,"quickFor",0);R(this,"ratio",1);R(this,"fullRatio",1);R(this,"saving",0);R(this,"leastSaving",0);R(this,"triedFiner",!1);R(this,"noteUntil",0);R(this,"endedAt",0);R(this,"resting",!1);R(this,"glide",1);R(this,"leaving",!1);R(this,"byMap",!1);R(this,"from",{at:new A,turn:new Je,fov:66,x:0,z:0});R(this,"fell",null);R(this,"escAt",-99);R(this,"lockTries",0);R(this,"showKeys",!0);R(this,"ray",new $h);R(this,"v",new A);R(this,"m",new Dt);R(this,"stop",new AbortController);R(this,"fps",60);R(this,"tellsFps",!1);R(this,"flags",[]);R(this,"plateArt",[!1,!0].map(t=>{const e=new In(Ku(6,t));return e.colorSpace=Se,e}));this.host=t}get isOpen(){return this.root!==null}get isReady(){return this.ready}get isAwake(){return this.ready&&!this.resting}get showsMap(){return this.byMap&&this.glide<.6}shows(t){return!this.root||this.sim===t}async open(t,e=null){this.sim=t;const n=document.createElement("div");n.id="view3d",n.innerHTML=`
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
        <button data-do="car">Press car</button>
        <button data-do="board" class="go"></button>
      </div>
      <div class="v-edge" role="status" hidden>
        <svg viewBox="0 0 72 60" aria-hidden="true"><path class="way" d="M20 54V31a17 17 0 0 1 34 0v9"/><path class="tip" d="M41 37h26L54 54z"/></svg>
        <b>End of the map</b><span></span>
      </div>
      <div class="v-finder" hidden><i></i><i></i><i></i><i></i><span></span></div>
      <div class="v-note" role="status" hidden></div>
      <div class="v-load"><h2>Going to the front</h2><p>Loading the battlefield in 3D</p><div class="v-meter"><i style="transform:scaleX(0)"></i></div></div>`,document.body.appendChild(n),this.root=n;const i=this.$(".v-picture");this.renderer=new g_({canvas:i,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sh,this.fullRatio=this.ratio=mr.light?1:Math.min(1.5,window.devicePixelRatio||1),this.marks=this.$(".v-marks").getContext("2d"),this.scene=new df,this.cam=new Ze(66,1,.12,1700),this.sun=new Lf,this.weather=new y_(t.state.weather,this.scene,this.sun,t.state.map.theme),this.scene.fog=new $o(Ki,this.weather.density),this.sun.shadow.mapSize.setScalar(mr.light?1024:2048),Object.assign(this.sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,near:10,far:330}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.store=new ov,this.crowd=new x_(this.scene),this.land=new X_(this.scene,this.store,t.state),this.fx=new J_(this.scene,this.land),this.ears=new hv,this.war=new Cv(t,this.scene,this.land,this.store,this.crowd,this.fx,this.ears),this.car=new _v(this.land);const s=new le;s.setAttribute("position",new qt([-10,12,0,0,-3,0,10,12,0,-7,10,.3,0,0,.3,7,10,.3],3)),s.setAttribute("color",new qt([...Array(3).fill([.01,.015,.005]),...Array(3).fill([.33,.76,.045])].flat(),3)),this.bars=new Ne(new tn(1,1),new Qe({fog:!1,toneMapped:!1}),fr),this.points=new Ne(s,new Qe({vertexColors:!0,fog:!1,toneMapped:!1,side:Xe}),fr);for(const c of[this.bars,this.points])c.frustumCulled=!1,c.count=0,this.scene.add(c);this.map=new tv(this.$(".v-map")),this.listen(n,i),this.resize();const a=[this.fx.build(this.store),this.land.build(),...$u(t,c=>t.isBuildingInSight(c)).map(c=>this.store.load(c))];let o=0;const l=n.querySelector(".v-load .v-meter i");await Promise.all(a.map(c=>c.then(()=>void(l.style.transform=`scaleX(${++o/a.length})`)))),this.root&&(this.fitCabin(),this.ready=!0,n.querySelector(".v-load").remove(),this.enter(e),this.loadRest(t))}resume(t){!this.ready||!this.resting||(this.resting=!1,this.root.hidden=!1,this.ears.wake(),this.war.forget(),this.resize(),this.enter(t))}enter(t){const e=this.sim;this.lastTime=e.state.elapsedTime,this.keys.clear(),this.glide=0,this.byMap=!0,this.leaving=!1,this.fell=null,this.escAt=-99,this.root.classList.remove("clean","drags","leaves"),this.ride={kind:"car"},this.sitInCar(),this.readVan(),this.car.settle();const n=t===null?null:e.state.units.find(i=>i.id===t);if(n&&(this.war.frame(e,0),this.canBoard(n)))return this.board(n);this.note(n?"You can only drive vehicles with a gun that turns. You sit in the press car.":"You sit in the press car. Nobody shoots at you here. Press C or the Camera button to film.",8e3),this.refresh()}leave(){var n;if(this.leaving)return;const{x:t,z:e}=((n=this.fell)==null?void 0:n.at)??this.ridden??this.car;this.leaving=!0,this.fell=null,this.leaveDriving(),this.freeMouse(),this.note(""),this.glide=1,this.byMap=!0,this.from.at.copy(this.cam.position),this.from.turn.copy(this.cam.quaternion),this.from.fov=this.cam.fov,this.from.x=t,this.from.z=e,this.host.left({x:t*ue,y:e*ue})}rest(){this.leaveUnit(),this.film(!1),this.note(""),this.ears.rest(),ze.byHand=!1,this.resting=!0,this.root.hidden=!0,this.root.classList.remove("leaves")}readVan(){const{car:t}=this;t.x=et(ze.x),t.z=et(ze.y),t.heading=-ze.angle,t.speed=et(ze.speed)}driveCar(t,e){const n=this.wheel();(n.gas||n.turn)&&ze.halt();const i=this.ride.kind==="car"&&!ze.underWay;if(ze.byHand=i,!i){this.readVan(),this.car.roll(t);return}this.car.drive(n,t,e,this.war),ze.x=this.car.x*ue,ze.y=this.car.z*ue,ze.angle=-this.car.heading,ze.speed=this.car.speed*ue}async loadRest(t){for(const e of ju(t)){if(!this.root)return;await this.store.load(e)}}step(t){this.frame(t)}fitCabin(){var n;const t=(n=this.store.get("cabin"))==null?void 0:n.shapes[0];if(!t)return;const{map:e}=t.material;this.cabin=new oe(t.geometry,new Qe({map:e,side:Xe,fog:!1})),this.cabin.matrixAutoUpdate=!1,this.cabin.frustumCulled=!1,this.cabin.visible=!1,this.scene.add(this.cabin)}close(){var e,n,i,s,a,o;if(!this.root)return;const t=this.ready&&!this.resting?{x:this.cam.position.x*ue,y:this.cam.position.z*ue}:null;this.leaveUnit(),this.freeMouse(),ze.byHand=!1,this.stop.abort(),(e=this.ears)==null||e.dispose(),(n=this.crowd)==null||n.dispose(),(i=this.store)==null||i.dispose(),(s=this.scene)==null||s.traverse(l=>{const c=l;if(c.isMesh){c.geometry.dispose();for(const h of[c.material].flat())h.dispose()}});for(const l of this.plateArt)l.dispose();(a=this.renderer)==null||a.dispose(),(o=this.renderer)==null||o.forceContextLoss(),this.root.remove(),this.root=null,this.ready=!1,this.sim=null,this.resting=!1,t&&this.host.left(t)}$(t){return this.root.querySelector(t)}resize(){if(!this.root)return;const[t,e]=[window.innerWidth,window.innerHeight];this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1);const n=Math.min(2,window.devicePixelRatio||1);this.marks.canvas.width=t*n,this.marks.canvas.height=e*n,this.marks.setTransform(n,0,0,n,0,0),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}frame(t){const{sim:e}=this;if(!this.root||!this.isAwake||!e)return;const n=_t(e.state.elapsedTime-this.lastTime,0,.25);this.lastTime=e.state.elapsedTime,this.clock+=t;const i=n>0?1:0;this.pace(t),this.driveCar(t*i,e),this.land.press(this.car.x,this.car.z);const s=this.fx.water.wade(this.car,t*i);s>0&&this.ears.splash(this.v.set(this.car.x,this.land.height(this.car.x,this.car.z),this.car.z),s),!this.leaving&&this.ride.kind==="unit"&&!e.state.units.some(o=>o.id===this.ride.id&&o.hp>0)&&this.lostTank(),this.war.riding=this.ride.kind==="unit"?this.ride.id:null,this.feelHits(t),this.cam.updateMatrixWorld(),this.crowd.begin(this.cam,window.innerHeight*this.ratio),this.war.eye.setFromMatrixPosition(this.cam.matrixWorld),this.war.frame(e,n),this.land.frame(this.crowd,this.weather.density,this.cam.position,t),this.drawCar(),this.crowd.end(),this.fx.frame(t,i,this.cam,this.clock,this.weather.density),this.moveCamera(t),this.aim(),this.steerUnit(),this.listenIn(t,i),this.lightUp();const a=this.ride.kind==="car"&&this.seat==="in"&&!this.fell&&this.glide>=1?2.4:0;this.weather.frame(t*i,this.cam,a)&&this.ears.thunder(),this.placePlates(e),this.drawBars(e),this.renderer.render(this.scene,this.cam),this.drawMarks(e),this.map.frame(e,this.war,this.cam,t),this.tellFacts(e),this.tellEdge(),this.noteUntil&&this.clock>this.noteUntil&&this.note(""),e.state.status!=="playing"&&(this.endedAt||(this.endedAt=this.clock),this.clock-this.endedAt>5&&this.leave()),this.leaving&&this.glide<=0&&this.rest()}feelHits(t){const{war:e,health:n}=this;e.rattle*=Math.exp(-t*1.9);const i=this.ridden;if(!i)return;const{id:s,hp:a,maxHp:o}=i.unit,l=n.id===s?n.hp-a:0;if(this.health={id:s,hp:a},l<o*Dv)return;const c=a/l,h=c<=1?1:c<=2||a<o*.15?.75:.2;if(e.rattle=Math.max(e.rattle,h),h<.5)return;const u=new A(i.x,i.y+1.8,i.z);this.fx.scatter(u,14,7,!0);for(let d=0;d<8;d++)this.fx.spark(u);this.ears.explosion(u,1+h)}pace(t){this.fps+=(1/Math.max(t,.001)-this.fps)*.05;const e=this.glide>=1&&!this.leaving;this.slowFor=e&&this.fps<zv?this.slowFor+t:0,this.quickFor=e&&this.fps>57?this.quickFor+t:0,this.slowFor>2.5&&this.saving<fh.length-1?(this.triedFiner&&(this.leastSaving=this.saving+1),this.save(this.saving+1)):this.quickFor>20&&this.saving>this.leastSaving&&(this.triedFiner=!0,this.save(this.saving-1))}save(t){var o;this.slowFor=this.quickFor=0,this.saving=t;const{dots:e,shadow:n,thrift:i}=fh[t];this.ratio=this.fullRatio*e,this.crowd.thrift=i,this.resize();const s=Math.min(n,mr.light?1024:2048),a=this.sun.shadow;a.mapSize.x!==s&&(a.mapSize.setScalar(s),(o=a.map)==null||o.dispose(),a.map=null)}wheel(){if(this.fell)return{gas:0,turn:0};const t=(...e)=>e.some(n=>this.keys.has(n))?1:0;return{gas:t("w","arrowup")-t("s","arrowdown"),turn:t("a","arrowleft")-t("d","arrowright")}}carMatrix(){const{car:t}=this;return this.war.place(this.m,t.x,this.land.under(t.x,t.z),t.z,t.heading,t.up,1)}drawCar(){const t=this.ride.kind==="car"&&this.seat==="in"&&!this.fell,e=this.carMatrix();this.cabin&&(this.cabin.visible=t,this.cabin.matrix.copy(e),this.cabin.matrixWorldNeedsUpdate=!0);const n=this.store.get("press");n&&!t&&!(this.filming&&this.ride.kind==="car")&&this.crowd.put(n,e,1,{tint:kv,run:this.car.run},120,1)}get ridden(){return this.ride.kind==="unit"?this.war.seen.get(this.ride.id)??null:null}look(t,e){return new Je().setFromEuler(new Oe(e,t-Math.PI/2,0,"YXZ"))}followCursor(t){if(!this.loose||!this.cursor||this.glance)return;const e=(i,s)=>Math.sign(i)*Math.max(0,Math.abs(i)-s)/(1-s),n=_t(this.fov/62,.2,1);this.yawTo-=e(this.cursor.x/window.innerWidth*2-1,.3)*1.9*n*t,this.pitchTo=_t(this.pitchTo-e(this.cursor.y/window.innerHeight*2-1,.6)*.6*n*t,-.6,.3)}filmIt(t){if(this.follows===null)return;const e=this.war.seen.get(this.follows);if(!e||e.unit.hp<=0){this.follows=null;return}const n=new A(e.x,e.y+(e.man?1:1.6),e.z).applyMatrix4(new Dt().copy(t).invert()).sub(uh);this.yawTo=this.yaw+Ve(Math.atan2(-n.z,n.x)-this.yaw),this.pitchTo=Math.atan2(n.y,Math.hypot(n.x,n.z))}film(t){t!==this.filming&&(this.filming=t,this.follows=null,t&&(this.seat="hatch"),this.fovTo=t?34:66,this.note(t?"Camera: turn the mouse wheel to zoom. Click a tank or soldier to follow it.":"",7e3),this.refresh())}moveCamera(t){var a,o;const{cam:e}=this,n=1-Math.exp(-t*16);this.yaw+=(this.yawTo-this.yaw)*n,this.pitch+=(this.pitchTo-this.pitch)*n,this.fov+=((this.closeUp?Math.min(20,this.fovTo):this.fovTo)-this.fov)*n,e.fov=this.fov;const i=this.ridden;let s=0;if(i){const l=Ve(i.heading-this.hull);this.hull=i.heading,this.closeUp||(this.yaw+=l,this.yawTo+=l),this.followCursor(t);const c=this.v.set(i.x,i.y,i.z),h=this.look(this.yaw,this.pitch);if(s=Math.abs(i.speed),this.seat==="chase"&&!this.closeUp){const{back:u,high:d}=lr(i.unit.defId);e.position.set(c.x-Math.cos(this.yaw)*u*Math.cos(this.pitch),c.y+d-Math.sin(this.pitch)*u,c.z+Math.sin(this.yaw)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7)}else if(i.unit.defId===wr)e.position.copy(Lv).applyMatrix4(i.matrix);else{const u=(o=(a=this.store.get(i.model))==null?void 0:a.shapes.find(f=>f.part==="turret"))==null?void 0:o.at,d=((u?u.y+1.62:3.1)+(lr(i.unit.defId).above??0))*oi;e.position.set(u?u.x:0,0,0).applyAxisAngle(dh,i.heading).add(c).addScaledVector(i.up,d)}e.quaternion.copy(h)}else{const{car:l}=this,c=this.carMatrix();if(s=Math.abs(l.speed),this.filming&&this.filmIt(c),this.fell)this.watchItBurn(t);else if(this.seat==="chase"){const h=l.heading+this.yaw,u=8.5;e.position.set(l.x-Math.cos(h)*u*Math.cos(this.pitch),this.land.under(l.x,l.z)+3.4-Math.sin(this.pitch)*u,l.z+Math.sin(h)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7),e.quaternion.copy(this.look(h,this.pitch))}else e.position.copy(this.seat==="in"?Ov:uh).applyMatrix4(c),e.quaternion.setFromRotationMatrix(c).multiply(this.look(this.yaw,this.pitch))}if(this.kick*=Math.exp(-t*6),!matchMedia("(prefers-reduced-motion: reduce)").matches){const l=this.clock,c=i?lr(i.unit.defId):Xc,h=_t(this.fov/62,.15,1),u=_t(s/8,0,1.4),{hum:d}=c,f=u*c.bump,g=this.fx.jolt**2*.055;this.bumps+=t*(3+s*2.4)*c.beat;const _=t>0?_t((s-this.wasSpeed)/t,-14,14):0;this.wasSpeed=s,this.dip+=(_*.0016*c.dip-this.dip)*(1-Math.exp(-t*5)),e.rotateX(this.dip*h),e.position.y+=Math.sin(l*61)*d*.6+(Math.sin(this.bumps)+.6*Math.sin(this.bumps*2.7+1))*f*1.6+Math.sin(l*37)*this.fx.jolt*.07,e.rotateZ((Math.sin(l*43)*(d*.5+g)+Math.sin(this.bumps*.8+2)*f*.5)*h),e.rotateX((Math.sin(l*53+1)*(d*.4+g)+Math.sin(this.bumps*1.3)*f*.45+this.kick*.045)*h),e.rotateY(Math.sin(l*47+3)*g*.8*h);const m=this.war.rattle;m>.02&&(e.position.x+=Math.sin(l*41)*.3*m,e.position.y+=Math.sin(l*34+1)*.36*m,e.position.z+=Math.sin(l*38+2)*.3*m,e.rotateZ(Math.sin(l*29)*.075*m*h),e.rotateX(Math.sin(l*36+1)*.045*m*h),e.rotateY(Math.sin(l*32+2)*.045*m*h))}this.glideCamera(t),e.near=this.seat==="in"&&!i?.05:.12,e.updateProjectionMatrix(),e.updateMatrixWorld()}glideCamera(t){this.leaving?this.glide=Math.max(0,this.glide-t/Hv):this.glide<1&&(this.glide=Math.min(1,this.glide+t/Bv));const{cam:e}=this;if(this.byMap)return this.glideToMap();if(this.glide>=1)return;const n=this.glide*this.glide*(3-2*this.glide),{x:i,z:s}=this.ridden??this.car,a=this.v.set(i,this.land.height(i,s)+62,s+50),o=new Je().setFromEuler(new Oe(-Math.atan2(62,50),0,0));e.quaternion.copy(o.slerp(e.quaternion,n)),e.position.lerpVectors(a,e.position,n)}glideToMap(){const{cam:t,from:e}=this,n=this.root.style,i=this.scene.fog;if(this.glide>=1&&!this.leaving){this.byMap=!1,t.clearViewOffset(),n.opacity="",i.density=this.weather.density;return}const s=1-this.glide,a=s*s*(3-2*s);this.leaving||(e.at.copy(t.position),e.turn.copy(t.quaternion),e.fov=t.fov,{x:e.x,z:e.z}=this.ridden??this.car);const o=_t((s-.6)/.4,0,1);if(this.root.classList.toggle("leaves",this.leaving||s>.4),n.opacity=String(1-o*o*(3-2*o)),i.density=this.weather.density*(1-a),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const{x:l,z:c}=e,h=this.host.onScreen({x:l*ue,y:c*ue}),[u,d]=[window.innerWidth,window.innerHeight],f=d/(2*Math.tan(mh*Math.PI/360)*h.perUnit*ue),g=Math.asin(Zu),_=this.v.set(l,this.land.height(l,c),c),m=Math.max(1.5,f/Math.max(4,e.at.distanceTo(_)));_.y+=Math.sin(g)*f,_.z+=Math.cos(g)*f,t.position.lerpVectors(e.at,_,(m**a-1)/(m-1)),t.quaternion.slerpQuaternions(e.turn,new Je().setFromEuler(new Oe(-g,0,0)),Math.min(1,a*1.25)),t.fov=e.fov+(mh-e.fov)*a,t.setViewOffset(u,d,(u/2-h.x)*a,(d/2-h.y)*a,u,d)}lightUp(){const{cam:t,sun:e}=this;t.getWorldDirection(this.v);const n=Math.hypot(this.v.x,this.v.z)||1,i=Math.round((t.position.x+this.v.x/n*40)/6)*6,s=Math.round((t.position.z+this.v.z/n*40)/6)*6;e.target.position.set(i,this.land.height(i,s),s),e.position.copy(e.target.position).addScaledVector(zr,160)}listenIn(t,e){const n=this.ridden,{gas:i}=this.wheel();let s=0;for(const a of this.fx.fires)s+=a.size/(1+(a.far/7)**2);this.ears.frame({at:this.cam.position,turn:this.cam.quaternion,speed:n?n.speed:this.car.speed,gas:i!==0||!!n&&!this.driving&&Math.abs(n.speed)>1,feel:n?lr(n.unit.defId):Xc,plane:this.war.planeNear,rain:this.weather.rains,sirens:this.war.bystanders.sirens,cabin:!n&&this.seat==="in"&&!this.fell,turning:!!n&&Math.abs(Ve(-n.unit.turretAngle-(n.turret+n.heading)))>.05,other:this.war.nearestVehicle(this.cam.position),fire:s,quiet:e===0||this.leaving&&this.glide<.45},t)}rayAt(t,e){return this.ray.setFromCamera(new It(t/window.innerWidth*2-1,1-e/window.innerHeight*2),this.cam),this.ray.ray}groundOn(t,e,n){const i=new A;let s=e;for(let a=e;a<n;a+=Math.max(.6,a*.02)){if(t.at(a,i),i.y<this.land.height(i.x,i.z)){let[o,l]=[s,a];for(let c=0;c<12;c++){const h=(o+l)/2;t.at(h,i),i.y<this.land.height(i.x,i.z)?l=h:o=h}return t.at(l,i)}s=a}return null}boxOf(t){const[e,n]=[et(t.x),et(t.y)];return{x:e,z:n,y:this.land.height(e,n),w:et(t.tileW*14),d:et(t.tileH*14),h:t.tileW>1?5.5:2.6}}hitBy(t,e,n,i=5){const s=this.sim,o={p:this.groundOn(t,i,e)??t.at(e,new A),target:null};let l=t.origin.distanceTo(o.p)+5;const c=new A;for(const h of this.war.seen.values()){if(h.id===this.war.riding||h.unit.hp<=0)continue;c.set(h.x,h.y+(h.man?.9:1.3),h.z);const u=this.v.subVectors(c,t.origin).dot(t.direction);u<i||u>l||Math.sqrt(t.distanceSqToPoint(c))>(h.man?.9:2.4)+u*n||(l=u,o.p.copy(c),o.target=h.unit)}for(const h of s.state.buildings){if(!s.isBuildingInSight(h))continue;const u=this.boxOf(h),d=Math.hypot(u.x-t.origin.x,u.z-t.origin.z);if(!(d>l+12)){for(let f=Math.max(i,d-9);f<d+9&&f<l;f+=.5)if(t.at(f,c),!(Math.abs(c.x-u.x)>u.w||Math.abs(c.z-u.z)>u.d||c.y>u.y+u.h||c.y<u.y-1)){l=f,o.p.copy(c),o.target=h;break}}}return o}aim(){var s;const t=this.ridden;if(!t)return;if(((s=this.locked)==null?void 0:s.kind)==="unit"&&!this.isInView(this.war.seen.get(this.locked.id)??t)||(this.lostSince=this.clock),this.locked&&(!this.canLock(this.locked)||this.clock-this.lostSince>Fv)){const a=this.locked.hp<=0;this.locked=null,this.say(a?"Target destroyed. The mouse moves the cannon again.":"You lost sight of the target. The mouse moves the cannon again.",3e3)}if(this.locked){this.sight={p:this.middleOf(this.locked),target:this.locked};return}const n=this.glance;if(n){const a=t.heading+n.yaw;this.sight={p:new A(t.x+Math.cos(a)*n.far,t.y+n.up,t.z-Math.sin(a)*n.far),target:n.sight.target};return}const i=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2};this.sight=this.hitBy(this.rayAt(i.x,i.y),ph,.004,this.seat==="chase"?15:5)}middleOf(t){const e=t.kind==="unit"?this.war.seen.get(t.id):null;if(e)return new A(e.x,e.y+(e.man?.9:1.3),e.z);const n=t.kind==="building"?this.boxOf(t):null;return n?new A(n.x,n.y+n.h/2,n.z):this.sight.p}canLock(t){const e=this.sim;return t.hp<=0||!e.canAttack(e.state.localPlayerId,t.team)?!1:t.kind==="building"?e.state.buildings.includes(t)&&e.isBuildingInSight(t):this.war.seen.has(t.id)}startGlance(){const t=this.ridden;if(!t)return;const{p:e}=this.sight;this.glance={since:this.clock,turned:0,yaw:Ve(Math.atan2(-(e.z-t.z),e.x-t.x)-t.heading),pitch:this.pitchTo,far:Math.hypot(e.x-t.x,e.z-t.z),up:e.y-t.y,sight:this.sight}}endGlance(){const[t,e]=[this.glance,this.ridden];if(this.glance=null,!t||!e)return;if(this.clock-t.since>Vv||t.turned>40){if(this.locked)return;this.yawTo=this.yaw+Ve(e.heading+t.yaw-this.yaw),this.pitchTo=t.pitch;return}const n=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2},i=this.hitBy(this.rayAt(n.x,n.y),ph,.02,this.seat==="chase"?15:5).target,s=i&&this.canLock(i)?i:null;!s&&!this.locked?this.say("Right click on an enemy to lock the cannon on it. Hold the right button to look around.",4e3):s?this.say("Locked. The cannon follows this enemy, and you can look around. Right click beside it to let go.",4500):this.say("The mouse moves the cannon again.",2500),this.locked=s}mine(t){return!this.host.watching()&&this.sim.canCommandUnit(this.sim.state.localPlayerId,t)&&t.hp>0}select(t,e){const{state:n}=this.sim,i=e&&t.every(a=>a.selected);if(!e){for(const a of n.units)a.selected=!1;for(const a of n.buildings)a.selected=!1}for(const a of t)a.selected=!i;this.refresh();const s=n.units.filter(a=>a.selected).length;s&&this.note(`${s} selected. ${this.ride.kind==="car"?"Click the ground to send them.":"Press E to send them where you aim."}`,3e3)}selected(){var t;return((t=this.sim)==null?void 0:t.state.units.filter(e=>e.selected&&this.mine(e)))??[]}selectAll(t){const e=this.war.riding;this.select(this.sim.state.units.filter(n=>{var i,s;return this.mine(n)&&n.id!==e&&!((i=on[n.defId])!=null&&i.isHarvester)&&((s=on[n.defId])==null?void 0:s.category)==="infantry"===t}),!1)}send(t){const e=this.selected();if(e.length===0)return;const n=this.sim,i=t.target&&n.canAttack(n.state.localPlayerId,t.target.team)?t.target:null;this.host.orderTo(t.p.x*ue,t.p.z*ue,(i==null?void 0:i.id)??null),this.flags.push({p:t.p.clone(),t:0,foe:!!i}),this.note(i?"Attacking":e.length===1?"On the way":`All ${e.length} are on the way`,1800)}click(t){const e=this.hitBy(this.rayAt(t.clientX,t.clientY),420,this.filming?.03:.012,this.ride.kind==="car"&&this.seat==="chase"?10:3),n=e.target;if(this.filming){this.follows=(n==null?void 0:n.kind)==="unit"?n.id:null,(n==null?void 0:n.kind)==="unit"&&this.note(`The camera follows the ${on[n.defId].shortName}. Drag the mouse to let go.`,4e3);return}(n==null?void 0:n.kind)==="unit"&&this.mine(n)?this.select([n],t.shiftKey):this.selected().length&&this.send(e)}canBoard(t){var n,i;const e=on[t.defId];return this.mine(t)&&t.team===this.sim.state.localPlayerId&&(e==null?void 0:e.category)==="vehicles"&&(t.defId===wr?!!this.store.get("jeep"):!!((i=this.store.get(((n=this.war.seen.get(t.id))==null?void 0:n.model)??""))!=null&&i.shapes.some(s=>s.part==="barrel")))}boardable(){const t=this.selected().find(i=>this.canBoard(i));if(t)return t;let e=null,n=1/0;for(const i of this.sim.state.units){if(!this.canBoard(i)||on[i.defId].visualType==="artillery")continue;const s=Math.hypot(et(i.x)-this.cam.position.x,et(i.y)-this.cam.position.z);s<n&&([e,n]=[i,s])}return e}board(t){var e;this.leaveUnit(),this.fell=null,this.film(!1),this.ride={kind:"unit",id:t.id},t.selected=!1,this.seat="chase",this.fovTo=66,this.cursor=null,this.hull=((e=this.war.seen.get(t.id))==null?void 0:e.heading)??-t.angle,this.yaw=this.yawTo=-t.turretAngle,this.pitch=this.pitchTo=-.05,this.driving=!0,this.lastDrive="",this.glide===1&&this.changeSeat(),this.lockTries=0,this.loose=!0,this.holdMouse(),this.say(`Arrow keys drive the ${on[t.defId].shortName}. The mouse moves the cannon. Click or Space fires it, F fires the machine gun. Right click locks the cannon on an enemy.`,9e3),this.refresh()}changeSeat(){this.leaving||(this.glide=.35,this.byMap=!1)}leaveDriving(){this.driving&&this.ride.kind==="unit"&&this.sim&&this.host.command({type:"drive",team:this.sim.state.localPlayerId,unitId:this.ride.id,off:!0}),this.driving=!1}leaveUnit(){this.ride.kind!=="unit"||!this.sim||(this.leaveDriving(),this.gun={fire:!1,mg:!1},this.locked=this.glance=null,this.closeUp=!1)}toCar(){this.leaveUnit(),this.ride={kind:"car"},this.sitInCar(),this.freeMouse(),this.changeSeat(),this.refresh()}sitInCar(){this.filming=this.closeUp=!1,this.follows=null,this.seat="in",this.fov=this.fovTo=66,this.yaw=this.yawTo=0,this.pitch=this.pitchTo=-.08}lostTank(){var n,i,s;const t=this.ridden,{yaw:e}=this;if(this.driving=!1,this.toCar(),t&&!this.leaving){this.fell={at:new A(t.x,t.y,t.z),yaw:e,t:0},this.glide=1,this.war.rattle=1.3;const a=(i=(n=this.sim.state.wrecks.filter(l=>{var c;return(c=l.kept)==null?void 0:c.general}).pop())==null?void 0:n.kept)==null?void 0:i.paid,o=a?` Losing the General cost you $${a.toLocaleString("en-US")}.`:"";this.note(`Your ${(((s=Oo[t.unit.defId])==null?void 0:s.it)??"Tank").toLowerCase()} was destroyed.${o} Its wreck stays here until the battle ends.`,hh*1e3)}else this.backInCar()}backInCar(){this.fell=null,this.changeSeat(),this.note("You are back in the press car, where you left it.",5e3)}watchItBurn(t){const e=this.fell;e.t+=t;const n=e.yaw+e.t*.16,i=13+e.t*1.3,{cam:s}=this;s.position.set(e.at.x-Math.cos(n)*i,e.at.y+4.6+e.t*.35,e.at.z+Math.sin(n)*i),s.position.y=Math.max(s.position.y,this.land.height(s.position.x,s.position.z)+.9),s.up.copy(dh),s.lookAt(e.at.x,e.at.y+2.6,e.at.z),e.t>hh&&this.backInCar()}steerUnit(){const{ride:t,sim:e}=this;if(t.kind!=="unit"||!this.driving||!e||this.glide<1)return;const{gas:n,turn:i}=this.wheel(),{p:s,target:a}=this.sight,o={type:"drive",team:e.state.localPlayerId,unitId:t.id,gas:n,turn:-i,x:Math.round(s.x*ue),y:Math.round(s.z*ue),targetId:a&&e.canAttack(e.state.localPlayerId,a.team)?a.id:null,fire:this.gun.fire,mg:this.gun.mg},l=JSON.stringify(o),c=this.gun.fire;l===this.lastDrive||!c&&this.clock-this.driveAt<.05||(this.lastDrive=l,this.driveAt=this.clock,this.host.command(o),this.gun.fire=!1)}onScreen(t){return this.v.copy(t).project(this.cam),this.v.z<1?{x:(this.v.x+1)*window.innerWidth/2,y:(1-this.v.y)*window.innerHeight/2}:null}placePlates(t){let e=0;const n=(i,s,a,o)=>{var d;const l=this.cam.position.distanceTo(this.v.set(i,s,a));if(l>ka||this.root.classList.contains("clean"))return;const c=(d=this.plates)[e]??(d[e]=this.makePlate());e++;const h=c.material,u=this.plateArt[o?1:0];h.map!==u&&(h.map=u),h.opacity=_t((ka-l)/(ka-Iv),0,1),c.position.copy(this.v),c.quaternion.copy(this.cam.quaternion),c.visible=!0};for(const{general:i,known:s,seen:a}of this.war.hulks.values())i&&(s||t.isPointInSight(a.x*ue,a.z*ue))&&n(a.x,this.land.height(a.x,a.z)+4.6,a.z,!0);for(const i of this.war.seen.values())_l(i.unit)&&i.id!==this.war.riding&&n(i.x,i.y+4.8,i.z,!1);for(;e<this.plates.length;e++)this.plates[e].visible=!1;this.screwOnPlates()}screwOnPlates(){let t=0;for(const e of this.war.seen.values()){const n=!e.man&&_l(e.unit)&&!(e.id===this.war.riding&&this.war.hideRidden)&&this.store.get(e.model);if(!n||e.matrix.elements[15]===0)continue;let i=this.backs.get(e.model);i||this.backs.set(e.model,i=Wv(n));let s=this.backPlates[t];s||(s=this.backPlates[t]=new oe(new tn(1.05,.38).rotateY(-Math.PI/2),new Re({map:this.plateArt[0],emissive:"#ffffff",emissiveMap:this.plateArt[0],emissiveIntensity:.25,alphaTest:.5})),s.matrixAutoUpdate=!1,s.frustumCulled=!1,this.scene.add(s)),t++,s.matrix.copy(e.matrix).multiply(this.m.makeTranslation(i.x,i.y,i.z)),s.visible=!0}for(;t<this.backPlates.length;t++)this.backPlates[t].visible=!1}makePlate(){const t=new oe(new tn(3.2,1.15),new Qe({map:this.plateArt[0],transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}drawBars(t){let e=0,n=0;const i=t.getVisionTeam(),s=new A,{bars:a,points:o,cam:l}=this,c=2*Math.tan(l.fov*Math.PI/360)/window.innerHeight,[h,u]=[new A(1,0,0).applyQuaternion(l.quaternion),new A(0,1,0).applyQuaternion(l.quaternion)],d=l.getWorldDirection(new A);if(!this.root.classList.contains("clean"))for(const f of this.war.seen.values()){if(e>fr-2)break;const g=l.position.distanceTo(s.set(f.x,f.y+(f.man?2.3:3.6),f.z));if(f.id===this.war.riding||g>260)continue;const{unit:_}=f,m=t.canAttack(i,_.team);if(!_.selected&&g>=130||!_.selected&&!m&&_.hp>=_.maxHp)continue;const p=this.v.subVectors(s,l.position).dot(d);if(p<1||!this.isInView(f))continue;const v=c*p,M=_t(900/g,14,f.man?34:64),x=_t(_.hp/_.maxHp,0,1),T=(E,C,L,S,w,D)=>{this.m.compose(this.v.copy(s).addScaledVector(h,E*v).addScaledVector(u,C*v).addScaledVector(d,-D),l.quaternion,new A(L*v,S*v,1)),a.setMatrixAt(e,this.m),a.setColorAt(e++,this.shade.set(w))};T(0,0,M+2,5,"#0b0f16",0),T(-M*(1-x)/2,0,Math.max(.5,M*x),3,m?"#ff6a4d":x>.5?"#7fd66b":"#f2b33d",.02+p*.002),!(!_.selected||n>=fr)&&(this.m.compose(this.v.copy(s).addScaledVector(u,4*v),l.quaternion,new A(v,v,1)),o.setMatrixAt(n++,this.m))}a.count=e,o.count=n,a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}isInView(t){let e=this.clear.get(t.id);return(!e||this.clock>e.until)&&(e={until:this.clock+.15+Math.random()*.1,clear:this.isClear(new A(t.x,t.y+(t.man?1.4:1.9),t.z))},this.clear.set(t.id,e)),e.clear}isClear(t){const e=this.cam.position,n=e.distanceTo(t),i=new Fr(e.clone(),t.clone().sub(e).normalize());if(this.groundOn(i,1,n-1.5))return!1;const s=new $n,a=new A;for(const o of this.sim.state.buildings){if(!this.sim.isBuildingInSight(o))continue;const l=this.boxOf(o);if(s.min.set(l.x-l.w*.8,l.y-1,l.z-l.d*.8),s.max.set(l.x+l.w*.8,l.y+l.h*.7,l.z+l.d*.8),!(s.containsPoint(e)||s.containsPoint(t))&&i.intersectBox(s,a)&&e.distanceTo(a)<n-1)return!1}return!0}drawMarks(t){const{marks:e}=this;if(e.clearRect(0,0,window.innerWidth,window.innerHeight),this.root.classList.contains("clean"))return;const n=new A;this.flags=this.flags.filter(i=>(i.t+=1/60)<1.6);for(const i of this.flags){e.strokeStyle=i.foe?"#ff5a3c":"#9be23c",e.lineWidth=3,e.globalAlpha=_t(1.6-i.t,0,1),e.beginPath();const s=2.2+2*Math.exp(-i.t*4);for(let a=0;a<=24;a++){const[o,l]=[i.p.x+Math.cos(a/24*6.2832)*s,i.p.z+Math.sin(a/24*6.2832)*s],c=this.onScreen(n.set(o,this.land.height(o,l)+.15,l));c&&e.lineTo(c.x,c.y)}e.stroke(),e.globalAlpha=1}this.drawSight(t),this.filming&&(this.$(".v-finder span").textContent=`Camera  ${(Math.tan(.576)/Math.tan(this.fov*Math.PI/360)).toFixed(1)}x`)}drawSight(t){var u;const e=this.ridden,[n,i]=[this.$(".v-aim"),this.$(".v-bore")],s=!!e&&!this.held&&!this.loose;if(n.hidden=i.hidden=!e||s,this.$(".v-free").hidden=!s||!!this.leaving,this.root.classList.toggle("free",s),this.$(".v-arms").hidden=this.$(".v-lie").hidden=!e,!e)return;const a=(d,f)=>{const g=this.onScreen(f);d.style.visibility=g?"":"hidden",g&&(d.style.left=`${g.x}px`,d.style.top=`${g.y}px`)};a(n,this.sight.p);const{unit:o}=e,l=new A,c=this.war.muzzle(e,new A,l);a(i,c.addScaledVector(l,c.distanceTo(this.sight.p))),n.classList.toggle("locked",!!this.locked),n.classList.toggle("wait",o.cooldown>0),n.classList.toggle("foe",!!this.sight.target&&t.canAttack(t.state.localPlayerId,this.sight.target.team));const h=on[o.defId];this.$(".v-name").textContent=h.name,this.$(".v-gun").textContent=this.inJeep?"Missile":((u=Oo[this.riddenKind])==null?void 0:u.gun)??"Cannon",this.$(".v-health").textContent=`Armour ${Math.max(0,Math.round(o.hp/o.maxHp*100))}%`,this.$(".v-meter.armour i").style.transform=`scaleX(${_t(o.hp/o.maxHp,0,1)})`,this.showLie(e),this.$(".v-meter.load i").style.transform=`scaleX(${_t(1-o.cooldown/h.reloadTime,0,1)})`}showLie(t){const e=l=>Ve(l)*180/Math.PI,n=Math.round(e(t.turret)),i=Math.abs(n)<=Nv;this.$(".v-hull").setAttribute("transform",`rotate(${e(this.yaw-t.heading).toFixed(1)})`),this.$(".v-cannon").setAttribute("transform",`rotate(${e(this.yaw-t.heading-t.turret).toFixed(1)})`);const s=this.$(".v-lie");s.classList.toggle("straight",i);const a=pr(i?"Cannon points to the front":Math.abs(n)>150?"Cannon points to the back":`Cannon ${Math.abs(n)}° to the ${n>0?"left":"right"}`,this.riddenKind),o=s.lastElementChild;o.textContent!==a&&(o.textContent=a)}aimAhead(){const t=this.ridden;t&&(this.locked=null,this.cursor=null,this.yawTo=this.yaw+Ve(t.heading-this.yaw),this.pitchTo=-.05)}tellEdge(){const t=this.$(".v-edge"),e=this.ride.kind==="unit"?this.war.seen.get(this.ride.id):this.driving&&!ze.underWay?this.car:null;let n="";if(e&&!this.leaving&&this.glide>=1){const{width:i,depth:s}=this.land,a=u=>u<Uv?1:0,[o,l]=[a(e.x)-a(i-e.x),a(e.z)-a(s-e.z)],c=(Math.cos(e.heading)*o-Math.sin(e.heading)*l)/(Math.hypot(o,l)||1),h=Ve(Math.atan2(l,o)+e.heading);(o||l)&&c<(t.hidden?-.2:.1)&&(n=!t.hidden&&Math.abs(h)>2.6?t.dataset.side:h>0?"right":"left")}t.hidden!==!n&&(t.hidden=!n),!(!n||t.dataset.side===n)&&(t.dataset.side=n,t.querySelector("span").textContent=n==="right"?"Turn right: D or →":"Turn left: A or ←")}tellFacts(t){const e=t.state.players[t.state.localPlayerId],n=Math.floor(t.state.elapsedTime),i=`$${Math.floor((e==null?void 0:e.credits)??0).toLocaleString("en-US")}   ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}${this.tellsFps?`   ${Math.round(this.fps)} pictures per second`:""}`,s=this.$(".v-facts");s.textContent!==i&&(s.textContent=i);const a=t.state.paused?"Go on":"Pause",o=this.$("[data-do=pause]");o.textContent!==a&&(o.textContent=a),Math.floor(this.clock*4)!==Math.floor((this.clock-.02)*4)&&this.refresh()}refresh(){if(!this.root||!this.sim)return;const t=this.ride.kind==="unit",e=this.inJeep,n=`${t}${this.riddenKind}`,s=Gv.filter(([,,u])=>u==="both"||u===(t?"tank":"car")).map(([u,d])=>u||d.startsWith("(")?`<tr><th>${u}</th><td>${pr(d,this.riddenKind)}</td></tr>`:`<tr class="h"><th>${pr(d,this.riddenKind)}</th><td></td></tr>`).join(""),a=this.$(".v-keys tbody");a.dataset.for!==n&&(a.innerHTML=s,a.dataset.for=n),this.$(".v-keys").hidden=!this.showKeys||this.filming,this.$("[data-do=keys]").setAttribute("aria-pressed",String(this.showKeys));const o={in:"Stand up through the roof",hatch:"See it from behind",chase:e?"Take the seat":t?"Back to the hatch":"Sit inside again"}[this.seat];this.$("[data-do=seat]").textContent=o,this.$("[data-do=car]").hidden=!t;const l=this.$("[data-do=film]");l.hidden=t,l.textContent=this.filming?"Put the camera down":"Camera",l.setAttribute("aria-pressed",String(this.filming)),this.$(".v-finder").hidden=!this.filming;const c=this.$("[data-do=board]"),h=t?null:this.boardable();c.hidden=!h,h&&(c.textContent=`Drive ${on[h.defId].shortName}`)}say(t,e){this.note(pr(t,this.riddenKind),e)}get riddenKind(){var t;return((t=this.ridden)==null?void 0:t.unit.defId)??""}get inJeep(){return this.riddenKind===wr}note(t,e=0){const n=this.$(".v-note");n.textContent=t,n.hidden=!t,this.noteUntil=t?this.clock+e/1e3:0}holdMouse(){var t;if(!(this.held||!this.root))try{const e=this.$(".v-picture").requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}freeMouse(){this.held&&document.exitPointerLock()}turnView(t,e){const n=.0032*_t(this.fov/62,.12,1.2);this.yawTo-=t*n;const[i,s]=this.ride.kind==="unit"?[-.6,.3]:[-1.25,1.2];this.pitchTo=_t(this.pitchTo-e*n,i,s)}escape(){const t=performance.now()/1e3-this.escAt;if(!(t<.12)){if(t<gh||this.ride.kind==="unit"&&!this.held&&!this.loose)return this.leave();this.escAt=performance.now()/1e3,this.selected().length&&this.select([],!1),this.film(!1),this.ride.kind==="unit"?this.loose=!1:this.note("Press Esc again to go back to the map",gh*1e3)}}nextSeat(){this.film(!1),this.ride.kind==="unit"?this.seat=this.seat==="chase"?"hatch":"chase":this.seat=this.seat==="in"?"hatch":this.seat==="hatch"?"chase":"in",this.refresh()}toggleClean(){const t=this.root.classList.toggle("clean");this.note(t?"Press H to bring the buttons back":"",2500)}act(t){if(t==="close")this.leave();else if(t==="keys")this.showKeys=!this.showKeys;else if(t==="pause")this.host.togglePause();else if(t==="tanks"||t==="men")this.selectAll(t==="men");else if(t==="hide")this.toggleClean();else if(t==="film")this.film(!this.filming);else if(t==="seat")this.nextSeat();else if(t==="car")this.toCar();else if(t==="board"){const e=this.boardable();e&&this.board(e)}this.refresh()}listen(t,e){const{signal:n}=this.stop,i=(s,a)=>window.addEventListener(s,o=>void(this.resting||a(o)),{signal:n,capture:!0});t.addEventListener("click",s=>{const a=s.target.closest("[data-do]");a&&(a.blur(),this.act(a.dataset.do))}),t.addEventListener("contextmenu",s=>s.preventDefault()),this.$(".v-map").addEventListener("pointerdown",s=>{const a=this.sim&&this.map.placeAt(s,this.sim);if(!a)return;const o=new A(et(a.x),0,et(a.y));o.y=this.land.height(o.x,o.z),this.selected().length?this.send({p:o,target:null}):this.ride.kind==="car"&&(ze.send(a.x,a.y),this.note("The press car drives there. An arrow key gives you the wheel.",3500))}),e.addEventListener("pointerdown",s=>{if(!this.ready||this.leaving)return;const a=this.held||this.loose;if(this.ride.kind==="unit"&&!this.held&&(this.loose=!0,this.escAt=-9,this.lockTries++<3&&this.holdMouse()),this.ride.kind==="unit"){if(!a)return;s.button===0&&(this.gun.fire=!0),s.button===2&&this.startGlance();return}this.pointer={x:s.clientX,y:s.clientY,id:s.pointerId,moved:0,down:!0},e.setPointerCapture(s.pointerId)}),e.addEventListener("pointermove",s=>{var l,c;if(this.glance&&(this.glance.turned+=Math.hypot(s.movementX,s.movementY)),this.held){this.turnView(s.movementX,s.movementY);return}if(this.glance){this.turnView(s.clientX-(((l=this.cursor)==null?void 0:l.x)??s.clientX),s.clientY-(((c=this.cursor)==null?void 0:c.y)??s.clientY)),this.cursor={x:s.clientX,y:s.clientY};return}if(this.cursor={x:s.clientX,y:s.clientY},!this.pointer.down)return;const[a,o]=[s.clientX-this.pointer.x,s.clientY-this.pointer.y];this.pointer.moved+=Math.hypot(a,o),this.pointer.x=s.clientX,this.pointer.y=s.clientY,!(this.pointer.moved<5)&&(t.classList.add("drags"),this.follows=null,this.turnView(-a,-o))}),e.addEventListener("pointerleave",()=>this.cursor=null),i("pointerup",s=>{s.button===2&&this.endGlance(),this.pointer.down&&(this.pointer.down=!1,t.classList.remove("drags"),this.pointer.moved<5&&this.ready&&this.ride.kind==="car"&&this.click(s))}),e.addEventListener("wheel",s=>{s.preventDefault(),this.fovTo=_t(this.fovTo*Math.exp(s.deltaY*.0012),8,80)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.held=document.pointerLockElement===e,this.held&&(this.loose=!1,this.lockTries=0),this.held||(this.gun.mg=!1,this.glance=null,this.ride.kind==="unit"&&this.isAwake&&!this.leaving&&(this.escAt=performance.now()/1e3,this.note("")))},{signal:n}),i("blur",()=>{this.keys.clear(),this.glance=null}),i("resize",()=>this.resize()),i("keydown",s=>{if(s.stopImmediatePropagation(),s.ctrlKey||s.metaKey||s.altKey)return;const a=s.key.toLowerCase();/^(arrow|[ wasd]$)/.test(a)&&s.preventDefault(),this.keys.add(a),!(s.repeat||!this.ready)&&(a==="v"?this.nextSeat():a==="h"?this.toggleClean():a==="f9"?this.tellsFps=!this.tellsFps:a==="x"?this.aimAhead():a==="c"&&this.ride.kind==="car"?this.film(!this.filming):a==="m"?this.leave():a==="p"?this.host.togglePause():a==="1"||a==="2"?this.selectAll(a==="2"):a==="e"?this.send(this.ride.kind==="unit"?this.sight:this.hitBy(this.rayAt(window.innerWidth/2,window.innerHeight/2),420,.01)):a==="shift"&&this.ride.kind==="unit"?this.closeUp=!0:this.ride.kind==="unit"&&a===" "?this.gun.fire=!0:this.ride.kind==="unit"&&a==="f"?this.gun.mg=!0:a==="escape"&&this.escape())}),i("keyup",s=>{s.stopImmediatePropagation();const a=s.key.toLowerCase();this.keys.delete(a),a==="shift"&&(this.closeUp=!1),a==="f"&&(this.gun.mg=!1)})}}function Wv(r){const t=r.shapes.filter(s=>s.part==="hull"&&s.detail===0).map(s=>new oe(s.geometry,new Qe({side:Xe}))),e=new $h,n=new A(-r.radius*.8,1.15,0);let i=1/0;for(let s=.95;s<=1.5;s+=.05){const a=[];for(const c of[-.18,0,.18])for(const h of[-.5,-.25,0,.25,.5]){e.set(new A(-r.radius*2,s+c,h),new A(1,0,0));const u=e.intersectObjects(t,!1)[0];a.push(u?u.point.x:0)}const o=Math.min(...a),l=Math.max(...a)-o;l>=i-.02||(i=l,n.set(o-.03,s,0))}return n}export{Yv as View3D};
