var Uh=Object.defineProperty;var Nh=(r,t,e)=>t in r?Uh(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var P=(r,t,e)=>Nh(r,typeof t!="symbol"?t+"":t,e);import{t as Fh,c as Oh,u as kh,p as Bh,v as Ma,w as zh,x as Hh,y as Vh,s as ci,z as Gh,A as Wh,C as Oc,D as kc,E as Xh,H as qh,a as Ms,I as ko,q as ir,J as Yh,K as $h,L as Bo,N as jh,T as Kh,O as Zh,P as Jh,Q as Qh,V as zo,F as tu,X as ys,Y as eu,Z as nu,_ as Ho,$ as iu,a0 as su,a1 as ru,a2 as au,U as cn,a3 as Vo,a4 as ou,a5 as Ie,a6 as Go,a7 as lu,W as cu}from"./index-zDRvsNUs.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fo="180",hu=0,Wo=1,uu=2,Bc=1,zc=2,wn=3,kn=0,Oe=1,ze=2,Nn=0,Di=1,hr=2,Xo=3,qo=4,du=5,Qn=100,fu=101,pu=102,mu=103,gu=104,_u=200,vu=201,xu=202,Mu=203,ya=204,Sa=205,yu=206,Su=207,wu=208,Eu=209,bu=210,Tu=211,Au=212,Ru=213,Cu=214,wa=0,Ea=1,ba=2,Fi=3,Ta=4,Aa=5,Ra=6,Ca=7,po=0,Pu=1,Lu=2,Fn=0,Du=1,Iu=2,Uu=3,Nu=4,Fu=5,Ou=6,ku=7,Hc=300,Oi=301,ki=302,Pa=303,La=304,gr=306,os=1e3,ei=1001,Da=1002,Ve=1003,Bu=1004,Ss=1005,fn=1006,Er=1007,ni=1008,gn=1009,Vc=1010,Gc=1011,ls=1012,mo=1013,ii=1014,pn=1015,ms=1016,go=1017,_o=1018,cs=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,an=1023,hs=1026,us=1027,vo=1028,xo=1029,$c=1030,Mo=1031,yo=1033,sr=33776,rr=33777,ar=33778,or=33779,Ia=35840,Ua=35841,Na=35842,Fa=35843,Oa=36196,ka=37492,Ba=37496,za=37808,Ha=37809,Va=37810,Ga=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,$a=37816,ja=37817,Ka=37818,Za=37819,Ja=37820,Qa=37821,to=36492,eo=36494,no=36495,io=36283,so=36284,ro=36285,ao=36286,zu=3200,Hu=3201,jc=0,Vu=1,Un="",Me="srgb",Bi="srgb-linear",ur="linear",te="srgb",hi=7680,Yo=519,Gu=512,Wu=513,Xu=514,Kc=515,qu=516,Yu=517,$u=518,ju=519,oo=35044,$o=35048,jo="300 es",mn=2e3,dr=2001;class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],br=Math.PI/180,lo=180/Math.PI;function On(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[r&255]+Re[r>>8&255]+Re[r>>16&255]+Re[r>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Xt(r,t,e){return Math.max(t,Math.min(e,r))}function Ku(r,t){return(r%t+t)%t}function Tr(r,t,e){return(1-e)*r+e*t}function un(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Ut{constructor(t=0,e=0){Ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,M=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){const R=Math.sqrt(w),T=Math.atan2(R,f*M);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}const x=o*M;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,n=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ko.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new b,Ko=new je;class zt{constructor(t,e,n,i,s,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],M=i[1],w=i[4],x=i[7],R=i[2],T=i[5],C=i[8];return s[0]=a*_+o*M+l*R,s[3]=a*m+o*w+l*T,s[6]=a*f+o*x+l*C,s[1]=c*_+h*M+u*R,s[4]=c*m+h*w+u*T,s[7]=c*f+h*x+u*C,s[2]=d*_+p*M+g*R,s[5]=d*m+p*w+g*T,s[8]=d*f+p*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new zt;function Zc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function ds(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Zu(){const r=ds("canvas");return r.style.display="block",r}const Zo={};function fs(r){r in Zo||(Zo[r]=!0,console.warn(r))}function Ju(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Jo=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qo=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){const r={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===te&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return fs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return fs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Bi]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Jo,fromXYZ:Qo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),r}const jt=Qu();function bn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ii(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let ui;class td{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ui===void 0&&(ui=ds("canvas")),ui.width=t.width,ui.height=t.height;const i=ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ds("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=bn(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ed=0;class So{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=On(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Cr(i[a].image)):s.push(Cr(i[a]))}else s=Cr(i);n.url=s}return e||(t.images[this.uuid]=n),n}}function Cr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?td.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nd=0;const Pr=new b;class Te extends Hi{constructor(t=Te.DEFAULT_IMAGE,e=Te.DEFAULT_MAPPING,n=ei,i=ei,s=fn,a=ni,o=an,l=gn,c=Te.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=On(),this.name="",this.source=new So(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pr).x}get height(){return this.source.getSize(Pr).y}get depth(){return this.source.getSize(Pr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Te.DEFAULT_IMAGE=null;Te.DEFAULT_MAPPING=Hc;Te.DEFAULT_ANISOTROPY=1;class Yt{constructor(t=0,e=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,x=(p+1)/2,R=(f+1)/2,T=(h+d)/4,C=(u+_)/4,D=(g+m)/4;return w>x&&w>R?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=T/n,s=C/n):x>R?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=T/i,s=D/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=C/s,i=D/s),this.set(n,i,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class id extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Yt(0,0,t,e),this.scissorTest=!1,this.viewport=new Yt(0,0,t,e);const i={width:t,height:e,depth:n.depth},s=new Te(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new So(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends id{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jc extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sd extends Te{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(s,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ws.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ws.copy(n.boundingBox)),ws.applyMatrix4(t.matrixWorld),this.union(ws)}const i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),Es.subVectors(this.max,Wi),di.subVectors(t.a,Wi),fi.subVectors(t.b,Wi),pi.subVectors(t.c,Wi),Tn.subVectors(fi,di),An.subVectors(pi,fi),Vn.subVectors(di,pi);let e=[0,-Tn.z,Tn.y,0,-An.z,An.y,0,-Vn.z,Vn.y,Tn.z,0,-Tn.x,An.z,0,-An.x,Vn.z,0,-Vn.x,-Tn.y,Tn.x,0,-An.y,An.x,0,-Vn.y,Vn.x,0];return!Lr(e,di,fi,pi,Es)||(e=[1,0,0,0,1,0,0,0,1],!Lr(e,di,fi,pi,Es))?!1:(bs.crossVectors(Tn,An),e=[bs.x,bs.y,bs.z],Lr(e,di,fi,pi,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const vn=[new b,new b,new b,new b,new b,new b,new b,new b],nn=new b,ws=new Bn,di=new b,fi=new b,pi=new b,Tn=new b,An=new b,Vn=new b,Wi=new b,Es=new b,bs=new b,Gn=new b;function Lr(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Gn.fromArray(r,s);const o=i.x*Math.abs(Gn.x)+i.y*Math.abs(Gn.y)+i.z*Math.abs(Gn.z),l=t.dot(Gn),c=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const rd=new Bn,Xi=new b,Dr=new b;class ai{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Dr)),this.expandByPoint(Xi.copy(t.center).sub(Dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xn=new b,Ir=new b,Ts=new b,Rn=new b,Ur=new b,As=new b,Nr=new b;class _r{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ir.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(Ir);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ts),o=Rn.dot(this.direction),l=-Rn.dot(Ts),c=Rn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ir).addScaledVector(Ts,d),p}intersectSphere(t,e){xn.subVectors(t.center,this.origin);const n=xn.dot(this.direction),i=xn.dot(xn)-n*n,s=t.radius*t.radius;if(i>s)return null;const a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,i,s){Ur.subVectors(e,t),As.subVectors(n,t),Nr.crossVectors(Ur,As);let a=this.direction.dot(Nr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);const l=o*this.direction.dot(As.crossVectors(Rn,As));if(l<0)return null;const c=o*this.direction.dot(Ur.cross(Rn));if(c<0||l+c>a)return null;const h=-o*Rn.dot(Nr);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pt{constructor(t,e,n,i,s,a,o,l,c,h,u,d,p,g,_,m){Pt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,p,g,_,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/mi.setFromMatrixColumn(t,0).length(),s=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ad,t,od)}lookAt(t,e,n){const i=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Cn.crossVectors(n,Xe),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Cn.crossVectors(n,Xe)),Cn.normalize(),Rs.crossVectors(Xe,Cn),i[0]=Cn.x,i[4]=Rs.x,i[8]=Xe.x,i[1]=Cn.y,i[5]=Rs.y,i[9]=Xe.y,i[2]=Cn.z,i[6]=Rs.z,i[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],w=n[7],x=n[11],R=n[15],T=i[0],C=i[4],D=i[8],E=i[12],y=i[1],I=i[5],F=i[9],B=i[13],G=i[2],Y=i[6],z=i[10],nt=i[14],W=i[3],lt=i[7],dt=i[11],bt=i[15];return s[0]=a*T+o*y+l*G+c*W,s[4]=a*C+o*I+l*Y+c*lt,s[8]=a*D+o*F+l*z+c*dt,s[12]=a*E+o*B+l*nt+c*bt,s[1]=h*T+u*y+d*G+p*W,s[5]=h*C+u*I+d*Y+p*lt,s[9]=h*D+u*F+d*z+p*dt,s[13]=h*E+u*B+d*nt+p*bt,s[2]=g*T+_*y+m*G+f*W,s[6]=g*C+_*I+m*Y+f*lt,s[10]=g*D+_*F+m*z+f*dt,s[14]=g*E+_*B+m*nt+f*bt,s[3]=M*T+w*y+x*G+R*W,s[7]=M*C+w*I+x*Y+R*lt,s[11]=M*D+w*F+x*z+R*dt,s[15]=M*E+w*B+x*nt+R*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+_*(+e*l*p-e*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+m*(+e*c*u-e*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+f*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],M=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,w=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,R=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=e*M+n*w+i*x+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(_*d*s-u*m*s-_*i*p+n*m*p+u*i*f-n*d*f)*C,t[2]=(o*m*s-_*l*s+_*i*c-n*m*c-o*i*f+n*l*f)*C,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*C,t[4]=w*C,t[5]=(h*m*s-g*d*s+g*i*p-e*m*p-h*i*f+e*d*f)*C,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*f-e*l*f)*C,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*p+e*l*p)*C,t[8]=x*C,t[9]=(g*u*s-h*_*s-g*n*p+e*_*p+h*n*f-e*u*f)*C,t[10]=(a*_*s-g*o*s+g*n*c-e*_*c-a*n*f+e*o*f)*C,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*p-e*o*p)*C,t[12]=R*C,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*o*i-a*_*i-g*n*l+e*_*l+a*n*m-e*o*m)*C,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,g=s*u,_=a*h,m=a*u,f=o*u,M=l*c,w=l*h,x=l*u,R=n.x,T=n.y,C=n.z;return i[0]=(1-(_+f))*R,i[1]=(p+x)*R,i[2]=(g-w)*R,i[3]=0,i[4]=(p-x)*T,i[5]=(1-(d+f))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+w)*C,i[9]=(m-M)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let s=mi.set(i[0],i[1],i[2]).length();const a=mi.set(i[4],i[5],i[6]).length(),o=mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],sn.copy(this);const c=1/s,h=1/a,u=1/o;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=h,sn.elements[5]*=h,sn.elements[6]*=h,sn.elements[8]*=u,sn.elements[9]*=u,sn.elements[10]*=u,e.setFromRotationMatrix(sn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=mn,l=!1){const c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===mn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===dr)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=mn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===mn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===dr)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new b,sn=new Pt,ad=new b(0,0,0),od=new b(1,1,1),Cn=new b,Rs=new b,Xe=new b,tl=new Pt,el=new je;class Pe{constructor(t=0,e=0,n=0,i=Pe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return el.setFromEuler(this),this.setFromQuaternion(el,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pe.DEFAULT_ORDER="XYZ";class wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ld=0;const nl=new b,gi=new je,Mn=new Pt,Cs=new b,qi=new b,cd=new b,hd=new je,il=new b(1,0,0),sl=new b(0,1,0),rl=new b(0,0,1),al={type:"added"},ud={type:"removed"},_i={type:"childadded",child:null},Fr={type:"childremoved",child:null};class me extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new b,e=new Pe,n=new je,i=new b(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new zt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(sl,t)}rotateZ(t){return this.rotateOnAxis(rl,t)}translateOnAxis(t,e){return nl.copy(t).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(sl,t)}translateZ(t){return this.translateOnAxis(rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(qi,Cs,this.up):Mn.lookAt(Cs,qi,this.up),this.quaternion.setFromRotationMatrix(Mn),i&&(Mn.extractRotation(i.matrixWorld),gi.setFromRotationMatrix(Mn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(al),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ud),Fr.child=t,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(al),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qi,hd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}me.DEFAULT_UP=new b(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new b,yn=new b,Or=new b,Sn=new b,vi=new b,xi=new b,ol=new b,kr=new b,Br=new b,zr=new b,Hr=new Yt,Vr=new Yt,Gr=new Yt;class tn{constructor(t=new b,e=new b,n=new b){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),rn.subVectors(t,e),i.cross(rn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){rn.subVectors(i,e),yn.subVectors(n,e),Or.subVectors(t,e);const a=rn.dot(rn),o=rn.dot(yn),l=rn.dot(Or),c=yn.dot(yn),h=yn.dot(Or),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Hr.setScalar(0),Vr.setScalar(0),Gr.setScalar(0),Hr.fromBufferAttribute(t,e),Vr.fromBufferAttribute(t,n),Gr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Hr,s.x),a.addScaledVector(Vr,s.y),a.addScaledVector(Gr,s.z),a}static isFrontFacing(t,e,n,i){return rn.subVectors(n,e),yn.subVectors(t,e),rn.cross(yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),rn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,s=this.c;let a,o;vi.subVectors(i,n),xi.subVectors(s,n),kr.subVectors(t,n);const l=vi.dot(kr),c=xi.dot(kr);if(l<=0&&c<=0)return e.copy(n);Br.subVectors(t,i);const h=vi.dot(Br),u=xi.dot(Br);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vi,a);zr.subVectors(t,s);const p=vi.dot(zr),g=xi.dot(zr);if(g>=0&&p<=g)return e.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(xi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ol.subVectors(s,i),o=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(ol,o);const f=1/(m+_+d);return a=_*f,o=d*f,e.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Wr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Ku(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Wr(a,s,t+1/3),this.g=Wr(a,s,t),this.b=Wr(a,s,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Me){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const n=Qc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return jt.workingToColorSpace(Ce.copy(this),t),Math.round(Xt(Ce.r*255,0,255))*65536+Math.round(Xt(Ce.g*255,0,255))*256+Math.round(Xt(Ce.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,s=Ce.b,a=Math.max(n,i,s),o=Math.min(n,i,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Me){jt.workingToColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Ps);const n=Tr(Pn.h,Ps.h,e),i=Tr(Pn.s,Ps.s,e),s=Tr(Pn.l,Ps.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Lt;Lt.NAMES=Qc;let dd=0;class oi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=On(),this.name="",this.type="Material",this.blending=Di,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=Sa,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(e){const s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ke extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new b,Ls=new Ut;let fd=0;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oo,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oo&&(t.usage=this.usage),t}}class th extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eh extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pd=0;const Qe=new Pt,Xr=new me,Mi=new b,qe=new Bn,Yi=new Bn,Ee=new b;class ge extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?eh:th)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return Xr.lookAt(t),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,s=t.length;i<s;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const s=e[n];qe.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(qe.min,Yi.min),qe.expandByPoint(Ee),Ee.addVectors(qe.max,Yi.max),qe.expandByPoint(Ee)):(qe.expandByPoint(Yi.min),qe.expandByPoint(Yi.max))}qe.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ee.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Mi.fromBufferAttribute(t,c),Ee.add(Mi)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new b,l[D]=new b;const c=new b,h=new b,u=new b,d=new Ut,p=new Ut,g=new Ut,_=new b,m=new b;function f(D,E,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(_),o[E].add(_),o[y].add(_),l[D].add(m),l[E].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,E=M.length;D<E;++D){const y=M[D],I=y.start,F=y.count;for(let B=I,G=I+F;B<G;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const w=new b,x=new b,R=new b,T=new b;function C(D){R.fromBufferAttribute(i,D),T.copy(R);const E=o[D];w.copy(E),w.sub(R.multiplyScalar(R.dot(E))).normalize(),x.crossVectors(T,E);const I=x.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,I)}for(let D=0,E=M.length;D<E;++D){const y=M[D],I=y.start,F=y.count;for(let B=I,G=I+F;B<G;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new b,s=new b,a=new b,o=new b,l=new b,c=new b,h=new b,u=new b;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ge,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new Pt,Wn=new _r,Ds=new ai,cl=new b,Is=new b,Us=new b,Ns=new b,qr=new b,Fs=new b,hl=new b,Os=new b;class fe extends me{constructor(t=new ge,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(s&&o){Fs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(qr.fromBufferAttribute(u,t),a?Fs.addScaledVector(qr,h):Fs.addScaledVector(qr.sub(e),h))}e.add(Fs)}return e}raycast(t,e){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),Wn.copy(t.ray).recast(t.near),!(Ds.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(Ds,cl)===null||Wn.origin.distanceToSquared(cl)>(t.far-t.near)**2))&&(ll.copy(s).invert(),Wn.copy(t.ray).applyMatrix4(ll),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let i;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,R=w;x<R;x+=3){const T=o.getX(x),C=o.getX(x+1),D=o.getX(x+2);i=ks(this,f,t,n,c,h,u,T,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=o.getX(m),w=o.getX(m+1),x=o.getX(m+2);i=ks(this,a,t,n,c,h,u,M,w,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=M,R=w;x<R;x+=3){const T=x,C=x+1,D=x+2;i=ks(this,f,t,n,c,h,u,T,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const M=m,w=m+1,x=m+2;i=ks(this,a,t,n,c,h,u,M,w,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function md(r,t,e,n,i,s,a,o){let l;if(t.side===Oe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===kn,o),l===null)return null;Os.copy(o),Os.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(Os);return c<e.near||c>e.far?null:{distance:c,point:Os.clone(),object:r}}function ks(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,Is),r.getVertexPosition(l,Us),r.getVertexPosition(c,Ns);const h=md(r,t,e,n,Is,Us,Ns,hl);if(h){const u=new b;tn.getBarycoord(hl,Is,Us,Ns,u),i&&(h.uv=tn.getInterpolatedAttribute(i,o,l,c,u,new Ut)),s&&(h.uv1=tn.getInterpolatedAttribute(s,o,l,c,u,new Ut)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,l,c,u,new b),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new b,materialIndex:0};tn.getNormal(Is,Us,Ns,d.normal),h.face=d,h.barycoord=u}return h}class Fe extends ge{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};const o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,m,f,M,w,x,R,T,C,D,E){const y=x/C,I=R/D,F=x/2,B=R/2,G=T/2,Y=C+1,z=D+1;let nt=0,W=0;const lt=new b;for(let dt=0;dt<z;dt++){const bt=dt*I-B;for(let Gt=0;Gt<Y;Gt++){const ie=Gt*y-F;lt[_]=ie*M,lt[m]=bt*w,lt[f]=G,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[f]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Gt/C),u.push(1-dt/D),nt+=1}}for(let dt=0;dt<D;dt++)for(let bt=0;bt<C;bt++){const Gt=d+bt+Y*dt,ie=d+bt+Y*(dt+1),le=d+(bt+1)+Y*(dt+1),Zt=d+(bt+1)+Y*dt;l.push(Gt,ie,Zt),l.push(ie,le,Zt),W+=6}o.addGroup(p,W,E),p+=W,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zi(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(r){const t={};for(let e=0;e<r.length;e++){const n=zi(r[e]);for(const i in n)t[i]=n[i]}return t}function gd(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function nh(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const _d={clone:zi,merge:Ne};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ih extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ln=new b,ul=new Ut,dl=new Ut;class Ye extends ih{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,ul,dl),e.subVectors(dl,ul)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,Si=1;class Md extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(yi,Si,t,e);i.layers=this.layers,this.add(i);const s=new Ye(yi,Si,t,e);s.layers=this.layers,this.add(s);const a=new Ye(yi,Si,t,e);a.layers=this.layers,this.add(a);const o=new Ye(yi,Si,t,e);o.layers=this.layers,this.add(o);const l=new Ye(yi,Si,t,e);l.layers=this.layers,this.add(l);const c=new Ye(yi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(const c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class sh extends Te{constructor(t=[],e=Oi,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yd extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sh(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fe(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Nn});s.uniforms.tEquirect.value=e;const a=new fe(i,s),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=fn),new Md(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}}class Pi extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Eo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new Eo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wd extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pe,this.environmentIntensity=1,this.environmentRotation=new Pe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ed{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oo,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new b;class fr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rh extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wi;const $i=new b,Ei=new b,bi=new b,Ti=new Ut,ji=new Ut,ah=new Pt,Bs=new b,Ki=new b,zs=new b,fl=new Ut,$r=new Ut,pl=new Ut;class bd extends me{constructor(t=new rh){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new ge;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ed(e,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new fr(n,3,0,!1)),wi.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=wi,this.material=t,this.center=new Ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),ah.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-bi.z);const n=this.material.rotation;let i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));const a=this.center;Hs(Bs.set(-.5,-.5,0),bi,a,Ei,i,s),Hs(Ki.set(.5,-.5,0),bi,a,Ei,i,s),Hs(zs.set(.5,.5,0),bi,a,Ei,i,s),fl.set(0,0),$r.set(1,0),pl.set(1,1);let o=t.ray.intersectTriangle(Bs,Ki,zs,!1,$i);if(o===null&&(Hs(Ki.set(-.5,.5,0),bi,a,Ei,i,s),$r.set(0,1),o=t.ray.intersectTriangle(Bs,zs,Ki,!1,$i),o===null))return;const l=t.ray.origin.distanceTo($i);l<t.near||l>t.far||e.push({distance:l,point:$i.clone(),uv:tn.getInterpolation($i,Bs,Ki,zs,fl,$r,pl,new Ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Hs(r,t,e,n,i,s){Ti.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(ji.x=s*Ti.x-i*Ti.y,ji.y=i*Ti.x+s*Ti.y):ji.copy(Ti),r.copy(t),r.x+=ji.x,r.y+=ji.y,r.applyMatrix4(ah)}class oh extends Te{constructor(t=null,e=1,n=1,i,s,a,o,l,c=Ve,h=Ve,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ai=new Pt,ml=new Pt,Vs=[],gl=new Bn,Td=new Pt,Zi=new fe,Ji=new ai;class He extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Td)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),gl.copy(t.boundingBox).applyMatrix4(Ai),this.boundingBox.union(gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),Ji.copy(t.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ai),ml.multiplyMatrices(n,Ai),Zi.matrixWorld=ml,Zi.raycast(t,Vs);for(let a=0,o=Vs.length;a<o;a++){const l=Vs[a];l.instanceId=s,l.object=this,e.push(l)}Vs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new oh(new Float32Array(i*this.count),i,this.count,vo,pn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new b,Ad=new b,Rd=new zt;class jn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=jr.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),i=this.coplanarPoint(jr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new ai,Cd=new Ut(.5,.5),Gs=new b;class vr{constructor(t=new jn,e=new jn,n=new jn,i=new jn,s=new jn,a=new jn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){const i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],g=s[8],_=s[9],m=s[10],f=s[11],M=s[12],w=s[13],x=s[14],R=s[15];if(i[0].setComponents(c-a,p-h,f-g,R-M).normalize(),i[1].setComponents(c+a,p+h,f+g,R+M).normalize(),i[2].setComponents(c+o,p+u,f+_,R+w).normalize(),i[3].setComponents(c-o,p-u,f-_,R-w).normalize(),n)i[4].setComponents(l,d,m,x).normalize(),i[5].setComponents(c-l,p-d,f-m,R-x).normalize();else if(i[4].setComponents(c-l,p-d,f-m,R-x).normalize(),e===mn)i[5].setComponents(c+l,p+d,f+m,R+x).normalize();else if(e===dr)i[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){Xn.center.set(0,0,0);const e=Cd.distanceTo(t.center);return Xn.radius=.7071067811865476+e,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Gs.x=i.normal.x>0?t.max.x:t.min.x,Gs.y=i.normal.y>0?t.max.y:t.min.y,Gs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pd extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const pr=new b,mr=new b,_l=new Pt,Qi=new _r,Ws=new ai,Kr=new b,vl=new b;class Ld extends me{constructor(t=new ge,e=new Pd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)pr.fromBufferAttribute(e,i-1),mr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=pr.distanceTo(mr);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(i),Ws.radius+=s,t.ray.intersectsSphere(Ws)===!1)return;_l.copy(i).invert(),Qi.copy(t.ray).applyMatrix4(_l);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),M=h.getX(_+1),w=Xs(this,t,Qi,l,f,M,_);w&&e.push(w)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Xs(this,t,Qi,l,_,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=Xs(this,t,Qi,l,_,_+1,_);f&&e.push(f)}if(this.isLineLoop){const _=Xs(this,t,Qi,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){const o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Xs(r,t,e,n,i,s,a){const o=r.geometry.attributes.position;if(pr.fromBufferAttribute(o,i),mr.fromBufferAttribute(o,s),e.distanceSqToSegment(pr,mr,Kr,vl)>n)return;Kr.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Kr);if(!(c<t.near||c>t.far))return{distance:c,point:vl.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const xl=new b,Ml=new b;class Dd extends Ld{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)xl.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xl.distanceTo(Ml);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ri extends Te{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lh extends Te{constructor(t,e,n=ii,i,s,a,o=Ve,l=Ve,c,h=hs,u=1){if(h!==hs&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new So(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ch extends Te{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class bo extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const s=[],a=[],o=[],l=[],c=new b,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gs extends ge{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(p,2));function M(){const x=new b,R=new b;let T=0;const C=(e-t)/n;for(let D=0;D<=s;D++){const E=[],y=D/s,I=y*(e-t)+t;for(let F=0;F<=i;F++){const B=F/i,G=B*l+o,Y=Math.sin(G),z=Math.cos(G);R.x=I*Y,R.y=-y*n+m,R.z=I*z,u.push(R.x,R.y,R.z),x.set(Y,C,z).normalize(),d.push(x.x,x.y,x.z),p.push(B,1-y),E.push(g++)}_.push(E)}for(let D=0;D<i;D++)for(let E=0;E<s;E++){const y=_[E][D],I=_[E+1][D],F=_[E+1][D+1],B=_[E][D+1];(t>0||E!==0)&&(h.push(y,I,B),T+=3),(e>0||E!==s-1)&&(h.push(I,F,B),T+=3)}c.addGroup(f,T,0),f+=T}function w(x){const R=g,T=new Ut,C=new b;let D=0;const E=x===!0?t:e,y=x===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const I=g;for(let F=0;F<=i;F++){const G=F/i*l+o,Y=Math.cos(G),z=Math.sin(G);C.x=E*z,C.y=m*y,C.z=E*Y,u.push(C.x,C.y,C.z),d.push(0,y,0),T.x=Y*.5+.5,T.y=z*.5*y+.5,p.push(T.x,T.y),g++}for(let F=0;F<i;F++){const B=R+F,G=I+F;x===!0?h.push(G,G+1,B):h.push(G+1,G,B),D+=3}c.addGroup(f,D,x===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class To extends ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const w=new b,x=new b,R=new b;for(let T=0;T<e.length;T+=3)p(e[T+0],w),p(e[T+1],x),p(e[T+2],R),l(w,x,R,M)}function l(M,w,x,R){const T=R+1,C=[];for(let D=0;D<=T;D++){C[D]=[];const E=M.clone().lerp(x,D/T),y=w.clone().lerp(x,D/T),I=T-D;for(let F=0;F<=I;F++)F===0&&D===T?C[D][F]=E:C[D][F]=E.clone().lerp(y,F/I)}for(let D=0;D<T;D++)for(let E=0;E<2*(T-D)-1;E++){const y=Math.floor(E/2);E%2===0?(d(C[D][y+1]),d(C[D+1][y]),d(C[D][y])):(d(C[D][y+1]),d(C[D+1][y+1]),d(C[D+1][y]))}}function c(M){const w=new b;for(let x=0;x<s.length;x+=3)w.x=s[x+0],w.y=s[x+1],w.z=s[x+2],w.normalize().multiplyScalar(M),s[x+0]=w.x,s[x+1]=w.y,s[x+2]=w.z}function h(){const M=new b;for(let w=0;w<s.length;w+=3){M.x=s[w+0],M.y=s[w+1],M.z=s[w+2];const x=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;a.push(x,1-R)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const w=a[M+0],x=a[M+2],R=a[M+4],T=Math.max(w,x,R),C=Math.min(w,x,R);T>.9&&C<.1&&(w<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function d(M){s.push(M.x,M.y,M.z)}function p(M,w){const x=M*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function g(){const M=new b,w=new b,x=new b,R=new b,T=new Ut,C=new Ut,D=new Ut;for(let E=0,y=0;E<s.length;E+=9,y+=6){M.set(s[E+0],s[E+1],s[E+2]),w.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),T.set(a[y+0],a[y+1]),C.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),R.copy(M).add(w).add(x).divideScalar(3);const I=m(R);_(T,y+0,M,I),_(C,y+2,w,I),_(D,y+4,x,I)}}function _(M,w,x,R){R<0&&M.x===1&&(a[w]=M.x-1),x.x===0&&x.z===0&&(a[w]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.vertices,t.indices,t.radius,t.details)}}class Ao extends To{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ao(t.radius,t.detail)}}class en extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let w=0;w<c;w++){const x=w*u-s;g.push(x,-M,0),_.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const w=M+c*f,x=M+c*(f+1),R=M+1+c*(f+1),T=M+1+c*f;p.push(w,x,T),p.push(x,R,T)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.width,t.height,t.widthSegments,t.heightSegments)}}class _s extends ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new b,d=new b,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const M=[],w=f/n;let x=0;f===0&&a===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let R=0;R<=e;R++){const T=R/e;u.x=-t*Math.cos(i+T*s)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(i+T*s)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-w),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const w=h[f][M+1],x=h[f][M],R=h[f+1][M],T=h[f+1][M+1];(f!==0||a>0)&&p.push(w,x,T),(f!==n-1||l<Math.PI)&&p.push(x,R,T)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Le extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pe,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Id extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ud extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Zr={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Nd{constructor(t,e,n){const i=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Fd=new Nd;class Ro{constructor(t){this.manager=t!==void 0?t:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ri=new WeakMap;class Od extends Ro{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=Zr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let u=Ri.get(a);u===void 0&&(u=[],Ri.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=ds("img");function l(){h(),e&&e(this);const u=Ri.get(this)||[];for(let d=0;d<u.length;d++){const p=u[d];p.onLoad&&p.onLoad(this)}Ri.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),Zr.remove(`image:${t}`);const d=Ri.get(this)||[];for(let p=0;p<d.length;p++){const g=d[p];g.onError&&g.onError(u)}Ri.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zr.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class kd extends Ro{constructor(t){super(t)}load(t,e,n,i){const s=new Te,a=new Od(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}}class xr extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bd extends xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jr=new Pt,yl=new b,Sl=new b;class hh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Sl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sl),e.updateMatrixWorld(),Jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wl=new Pt,ts=new b,Qr=new b;class zd extends hh{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ut(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(ts),Qr.copy(n.position),Qr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qr),n.updateMatrixWorld(),i.makeTranslation(-ts.x,-ts.y,-ts.z),wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,n.coordinateSystem,n.reversedDepth)}}class El extends xr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class uh extends ih{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hd extends hh{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vd extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new Hd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gd extends xr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Wd extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Xd extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const bl=new Pt;class dh{constructor(t,e,n=0,i=1/0){this.ray=new _r(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bl),this}intersectObject(t,e=!0,n=[]){return co(t,this,n,e),n.sort(Tl),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)co(t[i],this,n,e);return n.sort(Tl),n}}function Tl(r,t){return r.distance-t.distance}function co(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let a=0,o=s.length;a<o;a++)co(s[a],t,e,!0)}}function Al(r,t,e,n){const i=qd(n);switch(e){case qc:return r*t;case vo:return r*t/i.components*i.byteLength;case xo:return r*t/i.components*i.byteLength;case $c:return r*t*2/i.components*i.byteLength;case Mo:return r*t*2/i.components*i.byteLength;case Yc:return r*t*3/i.components*i.byteLength;case an:return r*t*4/i.components*i.byteLength;case yo:return r*t*4/i.components*i.byteLength;case sr:case rr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(r,16)*Math.max(t,8)/4;case Ia:case Na:return Math.max(r,8)*Math.max(t,8)/2;case Oa:case ka:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case to:case eo:case no:return Math.ceil(r/4)*Math.ceil(t/4)*16;case io:case so:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ro:case ao:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(r){switch(r){case gn:case Vc:return{byteLength:1,components:1};case ls:case Gc:case ms:return{byteLength:2,components:1};case go:case _o:return{byteLength:2,components:4};case ii:case mo:case pn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fo);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fh(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Yd(r){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(r.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:$d,alphahash_pars_fragment:jd,alphamap_fragment:Kd,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:Qd,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:_f,common:vf,cube_uv_reflection_fragment:xf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:yf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:Ef,colorspace_fragment:bf,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:Lf,fog_vertex:Df,fog_pars_vertex:If,fog_fragment:Uf,fog_pars_fragment:Nf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:jf,lights_fragment_end:Kf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:tp,map_fragment:ep,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:xp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:yp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Ep,project_vertex:bp,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Ip,skinbase_vertex:Up,skinning_pars_vertex:Np,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:kp,specularmap_pars_fragment:Bp,tonemapping_fragment:zp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:Xp,uv_vertex:qp,worldpos_vertex:Yp,background_vert:$p,background_frag:jp,backgroundCube_vert:Kp,backgroundCube_frag:Zp,cube_vert:Jp,cube_frag:Qp,depth_vert:tm,depth_frag:em,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:_m,meshphysical_vert:vm,meshphysical_frag:xm,meshtoon_vert:Mm,meshtoon_frag:ym,points_vert:Sm,points_frag:wm,shadow_vert:Em,shadow_frag:bm,sprite_vert:Tm,sprite_frag:Am},ot={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},hn={basic:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ne([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ne([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ne([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ne([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ne([ot.points,ot.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ne([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ne([ot.common,ot.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ne([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ne([ot.sprite,ot.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Ne([ot.common,ot.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Ne([ot.lights,ot.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};hn.physical={uniforms:Ne([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const qs={r:0,b:0,g:0},qn=new Pe,Rm=new Pt;function Cm(r,t,e,n,i,s,a){const o=new Lt(0);let l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function _(w){let x=!1;const R=g(w);R===null?f(o,l):R&&R.isColor&&(f(R,1),x=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(w,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===gr)?(h===void 0&&(h=new fe(new Fe(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:zi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),qn.copy(x.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(qn)),h.material.toneMapped=jt.getTransfer(R.colorSpace)!==te,(u!==R||d!==R.version||p!==r.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=r.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new fe(new en(2,2),new on({name:"BackgroundMaterial",uniforms:zi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=jt.getTransfer(R.colorSpace)!==te,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==r.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,x){w.getRGB(qs,nh(r)),n.buffers.color.setClear(qs.r,qs.g,qs.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:_,addToRenderList:m,dispose:M}}function Pm(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,a=!1;function o(y,I,F,B,G){let Y=!1;const z=u(B,F,I);s!==z&&(s=z,c(s.object)),Y=p(y,B,F,G),Y&&g(y,B,F,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(y,I,F,B),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,I,F){const B=F.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let Y=G[I.id];Y===void 0&&(Y={},G[I.id]=Y);let z=Y[B];return z===void 0&&(z=d(l()),Y[B]=z),z}function d(y){const I=[],F=[],B=[];for(let G=0;G<e;G++)I[G]=0,F[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,I,F,B){const G=s.attributes,Y=I.attributes;let z=0;const nt=F.getAttributes();for(const W in nt)if(nt[W].location>=0){const dt=G[W];let bt=Y[W];if(bt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function g(y,I,F,B){const G={},Y=I.attributes;let z=0;const nt=F.getAttributes();for(const W in nt)if(nt[W].location>=0){let dt=Y[W];dt===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor));const bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),G[W]=bt,z++}s.attributes=G,s.attributesNum=z,s.index=B}function _(){const y=s.newAttributes;for(let I=0,F=y.length;I<F;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const F=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;F[y]=1,B[y]===0&&(r.enableVertexAttribArray(y),B[y]=1),G[y]!==I&&(r.vertexAttribDivisor(y,I),G[y]=I)}function M(){const y=s.newAttributes,I=s.enabledAttributes;for(let F=0,B=I.length;F<B;F++)I[F]!==y[F]&&(r.disableVertexAttribArray(F),I[F]=0)}function w(y,I,F,B,G,Y,z){z===!0?r.vertexAttribIPointer(y,I,F,G,Y):r.vertexAttribPointer(y,I,F,B,G,Y)}function x(y,I,F,B){_();const G=B.attributes,Y=F.getAttributes(),z=I.defaultAttributeValues;for(const nt in Y){const W=Y[nt];if(W.location>=0){let lt=G[nt];if(lt===void 0&&(nt==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),nt==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){const dt=lt.normalized,bt=lt.itemSize,Gt=t.get(lt);if(Gt===void 0)continue;const ie=Gt.buffer,le=Gt.type,Zt=Gt.bytesPerElement,$=le===r.INT||le===r.UNSIGNED_INT||lt.gpuType===mo;if(lt.isInterleavedBufferAttribute){const Z=lt.data,mt=Z.stride,Ft=lt.offset;if(Z.isInstancedInterleavedBuffer){for(let Et=0;Et<W.locationSize;Et++)f(W.location+Et,Z.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Et=0;Et<W.locationSize;Et++)m(W.location+Et);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let Et=0;Et<W.locationSize;Et++)w(W.location+Et,bt/W.locationSize,le,dt,mt*Zt,(Ft+bt/W.locationSize*Et)*Zt,$)}else{if(lt.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)f(W.location+Z,lt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);r.bindBuffer(r.ARRAY_BUFFER,ie);for(let Z=0;Z<W.locationSize;Z++)w(W.location+Z,bt/W.locationSize,le,dt,bt*Zt,bt/W.locationSize*Z*Zt,$)}}else if(z!==void 0){const dt=z[nt];if(dt!==void 0)switch(dt.length){case 2:r.vertexAttrib2fv(W.location,dt);break;case 3:r.vertexAttrib3fv(W.location,dt);break;case 4:r.vertexAttrib4fv(W.location,dt);break;default:r.vertexAttrib1fv(W.location,dt)}}}}M()}function R(){D();for(const y in n){const I=n[y];for(const F in I){const B=I[F];for(const G in B)h(B[G].object),delete B[G];delete I[F]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const F in I){const B=I[F];for(const G in B)h(B[G].object),delete B[G];delete I[F]}delete n[y.id]}function C(y){for(const I in n){const F=n[I];if(F[y.id]===void 0)continue;const B=F[y.id];for(const G in B)h(B[G].object),delete B[G];delete F[y.id]}}function D(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Lm(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dm(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==an&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pn&&!D)}function l(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:R,maxSamples:T}}function Im(r){const t=this;let e=null,n=0,i=!1,s=!1;const a=new jn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{const M=s?0:n,w=M*4;let x=f.clippingState||null;l.value=x,x=h(g,d,w,p);for(let R=0;R!==w;++R)x[R]=e[R];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,x=p;w!==_;++w,x+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Um(r){let t=new WeakMap;function e(a,o){return o===Pa?a.mapping=Oi:o===La&&(a.mapping=ki),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pa||o===La)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new yd(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Li=4,Rl=[.125,.215,.35,.446,.526,.582],ti=20,ta=new uh,Cl=new Lt;let ea=null,na=0,ia=0,sa=!1;const Kn=(1+Math.sqrt(5))/2,Ci=1/Kn,Pl=[new b(-Kn,Ci,0),new b(Kn,Ci,0),new b(-Ci,0,Kn),new b(Ci,0,Kn),new b(0,Kn,-Ci),new b(0,Kn,Ci),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Nm=new b;class Ll{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){const{size:a=256,position:o=Nm}=s;ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=sa,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:ms,format:an,colorSpace:Bi,depthBuffer:!1},i=Dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(s)),this._blurMaterial=Om(s,t,e)}return i}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,n,i,s){const l=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Cl),u.toneMapping=Fn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const _=new Ke({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new fe(new Fe,_);let f=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(Cl),f=!0);for(let w=0;w<6;w++){const x=w%3;x===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[w],s.y,s.z)):x===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[w]));const R=this._cubeSize;Ys(i,x*R,w>2?R:0,R,R),u.setRenderTarget(i),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Oi||t.mapping===ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ul()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Il());const s=i?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ys(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ta)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Pl[(i-s-1)%Pl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,i,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new fe(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ti-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):ti;m>ti&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ti}`);const f=[];let M=0;for(let C=0;C<ti;++C){const D=C/_,E=Math.exp(-D*D/2);f.push(E),C===0?M+=E:C<m&&(M+=2*E)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const x=this._sizeLods[i],R=3*x*(i>w-Li?i-w+Li:0),T=4*(this._cubeSize-x);Ys(e,R,T,3*x,2*x),l.setRenderTarget(e),l.render(u,ta)}}function Fm(r){const t=[],e=[],n=[];let i=r;const s=r-Li+1+Rl.length;for(let a=0;a<s;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Li?l=Rl[a-r+Li-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),w=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,D=T>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(E,_*g*T),w.set(d,m*g*T);const y=[T,T,T,T,T,T];x.set(y,f*g*T)}const R=new ge;R.setAttribute("position",new xe(M,_)),R.setAttribute("uv",new xe(w,m)),R.setAttribute("faceIndex",new xe(x,f)),t.push(R),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dl(r,t,e){const n=new si(r,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ys(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Om(r,t,e){const n=new Float32Array(ti),i=new b(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Il(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Co(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ul(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Co(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Co(){return`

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
	`}function km(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Pa||l===La,h=l===Oi||l===ki;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ll(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Ll(r)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bm(r){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zm(r,t,e,n){const i={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const p=s.get(d);p&&(t.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],r.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let w=0,x=M.length;w<x;w+=3){const R=M[w+0],T=M[w+1],C=M[w+2];d.push(R,T,T,C,C,R)}}else if(g!==void 0){const M=g.array;_=g.version;for(let w=0,x=M.length/3-1;w<x;w+=3){const R=w+0,T=w+1,C=w+2;d.push(R,T,T,C,C,R)}}else return;const m=new(Zc(d)?eh:th)(d,1);m.version=_;const f=s.get(u);f&&t.remove(f),s.set(u,m)}function h(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Hm(r,t,e){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,p){r.drawElements(n,p,s,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(r.drawElementsInstanced(n,p,s,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vm(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gm(r,t,e){const n=new WeakMap,i=new Yt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let x=o.attributes.position.count*w,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*R*4*u),C=new Jc(T,x,R,u);C.type=pn,C.needsUpdate=!0;const D=w*4;for(let y=0;y<u;y++){const I=m[y],F=f[y],B=M[y],G=x*R*4*y;for(let Y=0;Y<I.count;Y++){const z=Y*D;p===!0&&(i.fromBufferAttribute(I,Y),T[G+z+0]=i.x,T[G+z+1]=i.y,T[G+z+2]=i.z,T[G+z+3]=0),g===!0&&(i.fromBufferAttribute(F,Y),T[G+z+4]=i.x,T[G+z+5]=i.y,T[G+z+6]=i.z,T[G+z+7]=0),_===!0&&(i.fromBufferAttribute(B,Y),T[G+z+8]=i.x,T[G+z+9]=i.y,T[G+z+10]=i.z,T[G+z+11]=B.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Ut(x,R)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Wm(r,t,e,n){let i=new WeakMap;function s(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}const ph=new Te,Nl=new lh(1,1),mh=new Jc,gh=new sd,_h=new sh,Fl=[],Ol=[],kl=new Float32Array(16),Bl=new Float32Array(9),zl=new Float32Array(4);function Vi(r,t,e){const n=r[0];if(n<=0||n>0)return r;const i=t*e;let s=Fl[i];if(s===void 0&&(s=new Float32Array(i),Fl[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ye(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Mr(r,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Xm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function Ym(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function $m(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function jm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;zl.set(n),r.uniformMatrix2fv(this.addr,!1,zl),Se(e,n)}}function Km(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;Bl.set(n),r.uniformMatrix3fv(this.addr,!1,Bl),Se(e,n)}}function Zm(r,t){const e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,n))return;kl.set(n),r.uniformMatrix4fv(this.addr,!1,kl),Se(e,n)}}function Jm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Qm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function tg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function eg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function ng(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function ig(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function sg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function rg(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function ag(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Nl.compareFunction=Kc,s=Nl):s=ph,e.setTexture2D(t||s,i)}function og(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gh,i)}function lg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||_h,i)}function cg(r,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mh,i)}function hg(r){switch(r){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return $m;case 35674:return jm;case 35675:return Km;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(r,t){r.uniform1fv(this.addr,t)}function dg(r,t){const e=Vi(t,this.size,2);r.uniform2fv(this.addr,e)}function fg(r,t){const e=Vi(t,this.size,3);r.uniform3fv(this.addr,e)}function pg(r,t){const e=Vi(t,this.size,4);r.uniform4fv(this.addr,e)}function mg(r,t){const e=Vi(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function gg(r,t){const e=Vi(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function _g(r,t){const e=Vi(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function vg(r,t){r.uniform1iv(this.addr,t)}function xg(r,t){r.uniform2iv(this.addr,t)}function Mg(r,t){r.uniform3iv(this.addr,t)}function yg(r,t){r.uniform4iv(this.addr,t)}function Sg(r,t){r.uniform1uiv(this.addr,t)}function wg(r,t){r.uniform2uiv(this.addr,t)}function Eg(r,t){r.uniform3uiv(this.addr,t)}function bg(r,t){r.uniform4uiv(this.addr,t)}function Tg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ph,s[a])}function Ag(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gh,s[a])}function Rg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||_h,s[a])}function Cg(r,t,e){const n=this.cache,i=t.length,s=Mr(e,i);ye(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mh,s[a])}function Pg(r){switch(r){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return Sg;case 36294:return wg;case 36295:return Eg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}}class Ig{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let s=0,a=i.length;s!==a;++s){const o=i[s];o.setValue(t,e[o.id],n)}}}const ra=/(\w+)(\])?(\[|\.)?/g;function Hl(r,t){r.seq.push(t),r.map[t.id]=t}function Ug(r,t,e){const n=r.name,i=n.length;for(ra.lastIndex=0;;){const s=ra.exec(n),a=ra.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Hl(e,c===void 0?new Lg(o,r,t):new Dg(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Ig(o),Hl(e,u)),e=u}}}class lr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Ug(s,a,this)}}setValue(t,e,n,i){const s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,s=t.length;i!==s;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Vl(r,t,e){const n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}const Ng=37297;let Fg=0;function Og(r,t){const e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Gl=new zt;function kg(r){jt._getMatrix(Gl,jt.workingColorSpace,r);const t=`mat3( ${Gl.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(r)){case ur:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Wl(r,t,e){const n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Og(r.getShaderSource(t),o)}else return s}function Bg(r,t){const e=kg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(r,t){let e;switch(t){case Du:e="Linear";break;case Iu:e="Reinhard";break;case Uu:e="Cineon";break;case Nu:e="ACESFilmic";break;case Ou:e="AgX";break;case ku:e="Neutral";break;case Fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $s=new b;function Hg(){jt.getLuminanceCoefficients($s);const r=$s.x.toFixed(4),t=$s.y.toFixed(4),e=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Gg(r){const t=[];for(const e in r){const n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(r,t){const e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(t,i),a=s.name;let o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ss(r){return r!==""}function Xl(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ql(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(r){return r.replace(Xg,Yg)}const qg=new Map;function Yg(r,t){let e=Vt[t];if(e===void 0){const n=qg.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ho(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yl(r){return r.replace($g,jg)}function jg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $l(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Kg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Oi:case ki:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ki:t="ENVMAP_MODE_REFRACTION";break}return t}function Qg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case po:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Lu:t="ENVMAP_BLENDING_ADD";break}return t}function t0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e0(r,t,e,n){const i=r.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Kg(e),c=Zg(e),h=Jg(e),u=Qg(e),d=t0(e),p=Vg(e),g=Gg(s),_=i.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ss).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ss).join(`
`),f.length>0&&(f+=`
`)):(m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),f=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ss).join(`
`)),a=ho(a),a=Xl(a,e),a=ql(a,e),o=ho(o),o=Xl(o,e),o=ql(o,e),a=Yl(a),o=Yl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=M+m+a,x=M+f+o,R=Vl(i,i.VERTEX_SHADER,w),T=Vl(i,i.FRAGMENT_SHADER,x);i.attachShader(_,R),i.attachShader(_,T),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(I){if(r.debug.checkShaderErrors){const F=i.getProgramInfoLog(_)||"",B=i.getShaderInfoLog(R)||"",G=i.getShaderInfoLog(T)||"",Y=F.trim(),z=B.trim(),nt=G.trim();let W=!0,lt=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,R,T);else{const dt=Wl(i,R,"vertex"),bt=Wl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+dt+`
`+bt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||nt==="")&&(lt=!1);lt&&(I.diagnostics={runnable:W,programLog:Y,vertexShader:{log:z,prefix:m},fragmentShader:{log:nt,prefix:f}})}i.deleteShader(R),i.deleteShader(T),D=new lr(i,_),E=Wg(i,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Ng)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let n0=0;class i0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s0(t),e.set(t,n)),n}}class s0{constructor(t){this.id=n0++,this.code=t,this.usedTimes=0}}function r0(r,t,e,n,i,s,a){const o=new wo,l=new i0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,y,I,F,B){const G=F.fog,Y=B.geometry,z=E.isMeshStandardMaterial?F.environment:null,nt=(E.isMeshStandardMaterial?e:t).get(E.envMap||z),W=nt&&nt.mapping===gr?nt.image.height:null,lt=g[E.type];E.precision!==null&&(p=i.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=dt!==void 0?dt.length:0;let Gt=0;Y.morphAttributes.position!==void 0&&(Gt=1),Y.morphAttributes.normal!==void 0&&(Gt=2),Y.morphAttributes.color!==void 0&&(Gt=3);let ie,le,Zt,$;if(lt){const Jt=hn[lt];ie=Jt.vertexShader,le=Jt.fragmentShader}else ie=E.vertexShader,le=E.fragmentShader,l.update(E),Zt=l.getVertexShaderID(E),$=l.getFragmentShaderID(E);const Z=r.getRenderTarget(),mt=r.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,Et=B.isBatchedMesh===!0,qt=!!E.map,Ae=!!E.matcap,L=!!nt,ce=!!E.aoMap,kt=!!E.lightMap,Dt=!!E.bumpMap,vt=!!E.normalMap,he=!!E.displacementMap,xt=!!E.emissiveMap,Ht=!!E.metalnessMap,we=!!E.roughnessMap,_e=E.anisotropy>0,A=E.clearcoat>0,v=E.dispersion>0,k=E.iridescence>0,q=E.sheen>0,K=E.transmission>0,X=_e&&!!E.anisotropyMap,wt=A&&!!E.clearcoatMap,st=A&&!!E.clearcoatNormalMap,Mt=A&&!!E.clearcoatRoughnessMap,yt=k&&!!E.iridescenceMap,tt=k&&!!E.iridescenceThicknessMap,ut=q&&!!E.sheenColorMap,Ct=q&&!!E.sheenRoughnessMap,St=!!E.specularMap,ct=!!E.specularColorMap,Bt=!!E.specularIntensityMap,U=K&&!!E.transmissionMap,et=K&&!!E.thicknessMap,at=!!E.gradientMap,pt=!!E.alphaMap,J=E.alphaTest>0,j=!!E.alphaHash,_t=!!E.extensions;let Ot=Fn;E.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ot=r.toneMapping);const se={shaderID:lt,shaderType:E.type,shaderName:E.name,vertexShader:ie,fragmentShader:le,defines:E.defines,customVertexShaderID:Zt,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Et,batchingColor:Et&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Bi,alphaToCoverage:!!E.alphaToCoverage,map:qt,matcap:Ae,envMap:L,envMapMode:L&&nt.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:kt,bumpMap:Dt,normalMap:vt,displacementMap:d&&he,emissiveMap:xt,normalMapObjectSpace:vt&&E.normalMapType===Vu,normalMapTangentSpace:vt&&E.normalMapType===jc,metalnessMap:Ht,roughnessMap:we,anisotropy:_e,anisotropyMap:X,clearcoat:A,clearcoatMap:wt,clearcoatNormalMap:st,clearcoatRoughnessMap:Mt,dispersion:v,iridescence:k,iridescenceMap:yt,iridescenceThicknessMap:tt,sheen:q,sheenColorMap:ut,sheenRoughnessMap:Ct,specularMap:St,specularColorMap:ct,specularIntensityMap:Bt,transmission:K,transmissionMap:U,thicknessMap:et,gradientMap:at,opaque:E.transparent===!1&&E.blending===Di&&E.alphaToCoverage===!1,alphaMap:pt,alphaTest:J,alphaHash:j,combine:E.combine,mapUv:qt&&_(E.map.channel),aoMapUv:ce&&_(E.aoMap.channel),lightMapUv:kt&&_(E.lightMap.channel),bumpMapUv:Dt&&_(E.bumpMap.channel),normalMapUv:vt&&_(E.normalMap.channel),displacementMapUv:he&&_(E.displacementMap.channel),emissiveMapUv:xt&&_(E.emissiveMap.channel),metalnessMapUv:Ht&&_(E.metalnessMap.channel),roughnessMapUv:we&&_(E.roughnessMap.channel),anisotropyMapUv:X&&_(E.anisotropyMap.channel),clearcoatMapUv:wt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(E.sheenRoughnessMap.channel),specularMapUv:St&&_(E.specularMap.channel),specularColorMapUv:ct&&_(E.specularColorMap.channel),specularIntensityMapUv:Bt&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:et&&_(E.thicknessMap.channel),alphaMapUv:pt&&_(E.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(vt||_e),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(qt||pt),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ot,decodeVideoTexture:qt&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)===te,decodeVideoTextureEmissive:xt&&E.emissiveMap.isVideoTexture===!0&&jt.getTransfer(E.emissiveMap.colorSpace)===te,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ze,flipSided:E.side===Oe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_t&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&E.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return se.vertexUv1s=c.has(1),se.vertexUv2s=c.has(2),se.vertexUv3s=c.has(3),c.clear(),se}function f(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)y.push(I),y.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(M(y,E),w(y,E),y.push(r.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function M(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function w(E,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),E.push(o.mask)}function x(E){const y=g[E.type];let I;if(y){const F=hn[y];I=_d.clone(F.uniforms)}else I=E.uniforms;return I}function R(E,y){let I;for(let F=0,B=h.length;F<B;F++){const G=h[F];if(G.cacheKey===y){I=G,++I.usedTimes;break}}return I===void 0&&(I=new e0(r,y,E,s),h.push(I)),I}function T(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:D}}function a0(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function o0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function jl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Kl(){const r=[];let t=0;const e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,g,_,m){let f=r[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||o0),n.length>1&&n.sort(d||jl),i.length>1&&i.sort(d||jl)}function h(){for(let u=t,d=r.length;u<d;u++){const p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function l0(){let r=new WeakMap;function t(n,i){const s=r.get(n);let a;return s===void 0?(a=new Kl,r.set(n,[a])):i>=s.length?(a=new Kl,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function c0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new Lt};break;case"SpotLight":e={position:new b,direction:new b,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new b,halfWidth:new b,halfHeight:new b};break}return r[t.id]=e,e}}}function h0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let u0=0;function d0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function f0(r){const t=new c0,e=h0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new b);const i=new b,s=new Pt,a=new Pt;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,w=0,x=0,R=0,T=0,C=0;c.sort(d0);for(let E=0,y=c.length;E<y;E++){const I=c[E],F=I.color,B=I.intensity,G=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],B);C++}else if(I.isDirectionalLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const nt=I.shadow,W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=z,p++}else if(I.isSpotLight){const z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(F).multiplyScalar(B),z.distance=G,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[_]=z;const nt=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,nt.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[_]=nt.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Y,x++}_++}else if(I.isRectAreaLight){const z=t.get(I);z.color.copy(F).multiplyScalar(B),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=z,m++}else if(I.isPointLight){const z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){const nt=I.shadow,W=e.get(I);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,w++}n.point[g]=z,g++}else if(I.isHemisphereLight){const z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(B),z.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[f]=z,f++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==M||D.numPointShadows!==w||D.numSpotShadows!==x||D.numSpotMaps!==R||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=M,D.numPointShadows=w,D.numSpotShadows=x,D.numSpotMaps=R,D.numLightProbes=C,n.version=u0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const w=c[f];if(w.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(w.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(w.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),a.identity(),s.copy(w.matrixWorld),s.premultiply(m),a.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Zl(r){const t=new f0(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function p0(r){let t=new WeakMap;function e(i,s=0){const a=t.get(i);let o;return a===void 0?(o=new Zl(r),t.set(i,[o])):s>=a.length?(o=new Zl(r),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const m0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g0=`uniform sampler2D shadow_pass;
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
}`;function _0(r,t,e){let n=new vr;const i=new Ut,s=new Ut,a=new Yt,o=new Id({depthPacking:Hu}),l=new Ud,c={},h=e.maxTextureSize,u={[kn]:Oe,[Oe]:kn,[ze]:ze},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:m0,fragmentShader:g0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ge;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let f=this.type;this.render=function(T,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=r.getRenderTarget(),y=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Nn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=f!==wn&&this.type===wn,G=f===wn&&this.type!==wn;for(let Y=0,z=T.length;Y<z;Y++){const nt=T[Y],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const lt=W.getFrameExtents();if(i.multiply(lt),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/lt.x),i.x=s.x*lt.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/lt.y),i.y=s.y*lt.y,W.mapSize.y=s.y)),W.map===null||B===!0||G===!0){const bt=this.type!==wn?{minFilter:Ve,magFilter:Ve}:{};W.map!==null&&W.map.dispose(),W.map=new si(i.x,i.y,bt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const dt=W.getViewportCount();for(let bt=0;bt<dt;bt++){const Gt=W.getViewport(bt);a.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),F.viewport(a),W.updateMatrices(nt,bt),n=W.getFrustum(),x(C,D,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===wn&&M(W,D),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,r.setRenderTarget(E,y,I)};function M(T,C){const D=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new si(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,D,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,D,p,_,null)}function w(T,C,D,E){let y=null;const I=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const F=y.uuid,B=C.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let Y=G[B];Y===void 0&&(Y=y.clone(),G[B]=Y,C.addEventListener("dispose",R)),y=Y}if(y.visible=C.visible,y.wireframe=C.wireframe,E===wn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=r.properties.get(y);F.light=D}return y}function x(T,C,D,E,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===wn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);const B=t.update(T),G=T.material;if(Array.isArray(G)){const Y=B.groups;for(let z=0,nt=Y.length;z<nt;z++){const W=Y[z],lt=G[W.materialIndex];if(lt&&lt.visible){const dt=w(T,lt,E,y);T.onBeforeShadow(r,T,C,D,B,dt,W),r.renderBufferDirect(D,null,B,dt,T,W),T.onAfterShadow(r,T,C,D,B,dt,W)}}}else if(G.visible){const Y=w(T,G,E,y);T.onBeforeShadow(r,T,C,D,B,Y,null),r.renderBufferDirect(D,null,B,Y,T,null),T.onAfterShadow(r,T,C,D,B,Y,null)}}const F=T.children;for(let B=0,G=F.length;B<G;B++)x(F[B],C,D,E,y)}function R(T){T.target.removeEventListener("dispose",R);for(const D in c){const E=c[D],y=T.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const v0={[wa]:Ea,[ba]:Ra,[Ta]:Ca,[Fi]:Aa,[Ea]:wa,[Ra]:ba,[Ca]:Ta,[Aa]:Fi};function x0(r,t){function e(){let U=!1;const et=new Yt;let at=null;const pt=new Yt(0,0,0,0);return{setMask:function(J){at!==J&&!U&&(r.colorMask(J,J,J,J),at=J)},setLocked:function(J){U=J},setClear:function(J,j,_t,Ot,se){se===!0&&(J*=Ot,j*=Ot,_t*=Ot),et.set(J,j,_t,Ot),pt.equals(et)===!1&&(r.clearColor(J,j,_t,Ot),pt.copy(et))},reset:function(){U=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let U=!1,et=!1,at=null,pt=null,J=null;return{setReversed:function(j){if(et!==j){const _t=t.get("EXT_clip_control");j?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),et=j;const Ot=J;J=null,this.setClear(Ot)}},getReversed:function(){return et},setTest:function(j){j?Z(r.DEPTH_TEST):mt(r.DEPTH_TEST)},setMask:function(j){at!==j&&!U&&(r.depthMask(j),at=j)},setFunc:function(j){if(et&&(j=v0[j]),pt!==j){switch(j){case wa:r.depthFunc(r.NEVER);break;case Ea:r.depthFunc(r.ALWAYS);break;case ba:r.depthFunc(r.LESS);break;case Fi:r.depthFunc(r.LEQUAL);break;case Ta:r.depthFunc(r.EQUAL);break;case Aa:r.depthFunc(r.GEQUAL);break;case Ra:r.depthFunc(r.GREATER);break;case Ca:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pt=j}},setLocked:function(j){U=j},setClear:function(j){J!==j&&(et&&(j=1-j),r.clearDepth(j),J=j)},reset:function(){U=!1,at=null,pt=null,J=null,et=!1}}}function i(){let U=!1,et=null,at=null,pt=null,J=null,j=null,_t=null,Ot=null,se=null;return{setTest:function(Jt){U||(Jt?Z(r.STENCIL_TEST):mt(r.STENCIL_TEST))},setMask:function(Jt){et!==Jt&&!U&&(r.stencilMask(Jt),et=Jt)},setFunc:function(Jt,_n,ln){(at!==Jt||pt!==_n||J!==ln)&&(r.stencilFunc(Jt,_n,ln),at=Jt,pt=_n,J=ln)},setOp:function(Jt,_n,ln){(j!==Jt||_t!==_n||Ot!==ln)&&(r.stencilOp(Jt,_n,ln),j=Jt,_t=_n,Ot=ln)},setLocked:function(Jt){U=Jt},setClear:function(Jt){se!==Jt&&(r.clearStencil(Jt),se=Jt)},reset:function(){U=!1,et=null,at=null,pt=null,J=null,j=null,_t=null,Ot=null,se=null}}}const s=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,w=null,x=null,R=null,T=null,C=new Lt(0,0,0),D=0,E=!1,y=null,I=null,F=null,B=null,G=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,nt=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=nt>=2);let lt=null,dt={};const bt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),ie=new Yt().fromArray(bt),le=new Yt().fromArray(Gt);function Zt(U,et,at,pt){const J=new Uint8Array(4),j=r.createTexture();r.bindTexture(U,j),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let _t=0;_t<at;_t++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(et,0,r.RGBA,1,1,pt,0,r.RGBA,r.UNSIGNED_BYTE,J):r.texImage2D(et+_t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,J);return j}const $={};$[r.TEXTURE_2D]=Zt(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=Zt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=Zt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=Zt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(r.DEPTH_TEST),a.setFunc(Fi),Dt(!1),vt(Wo),Z(r.CULL_FACE),ce(Nn);function Z(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Ft(U,et){return u[U]!==et?(r.bindFramebuffer(U,et),u[U]=et,U===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=et),U===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=et),!0):!1}function Et(U,et){let at=p,pt=!1;if(U){at=d.get(et),at===void 0&&(at=[],d.set(et,at));const J=U.textures;if(at.length!==J.length||at[0]!==r.COLOR_ATTACHMENT0){for(let j=0,_t=J.length;j<_t;j++)at[j]=r.COLOR_ATTACHMENT0+j;at.length=J.length,pt=!0}}else at[0]!==r.BACK&&(at[0]=r.BACK,pt=!0);pt&&r.drawBuffers(at)}function qt(U){return g!==U?(r.useProgram(U),g=U,!0):!1}const Ae={[Qn]:r.FUNC_ADD,[fu]:r.FUNC_SUBTRACT,[pu]:r.FUNC_REVERSE_SUBTRACT};Ae[mu]=r.MIN,Ae[gu]=r.MAX;const L={[_u]:r.ZERO,[vu]:r.ONE,[xu]:r.SRC_COLOR,[ya]:r.SRC_ALPHA,[bu]:r.SRC_ALPHA_SATURATE,[wu]:r.DST_COLOR,[yu]:r.DST_ALPHA,[Mu]:r.ONE_MINUS_SRC_COLOR,[Sa]:r.ONE_MINUS_SRC_ALPHA,[Eu]:r.ONE_MINUS_DST_COLOR,[Su]:r.ONE_MINUS_DST_ALPHA,[Tu]:r.CONSTANT_COLOR,[Au]:r.ONE_MINUS_CONSTANT_COLOR,[Ru]:r.CONSTANT_ALPHA,[Cu]:r.ONE_MINUS_CONSTANT_ALPHA};function ce(U,et,at,pt,J,j,_t,Ot,se,Jt){if(U===Nn){_===!0&&(mt(r.BLEND),_=!1);return}if(_===!1&&(Z(r.BLEND),_=!0),U!==du){if(U!==m||Jt!==E){if((f!==Qn||x!==Qn)&&(r.blendEquation(r.FUNC_ADD),f=Qn,x=Qn),Jt)switch(U){case Di:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hr:r.blendFunc(r.ONE,r.ONE);break;case Xo:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case qo:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Di:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Xo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,w=null,R=null,T=null,C.set(0,0,0),D=0,m=U,E=Jt}return}J=J||et,j=j||at,_t=_t||pt,(et!==f||J!==x)&&(r.blendEquationSeparate(Ae[et],Ae[J]),f=et,x=J),(at!==M||pt!==w||j!==R||_t!==T)&&(r.blendFuncSeparate(L[at],L[pt],L[j],L[_t]),M=at,w=pt,R=j,T=_t),(Ot.equals(C)===!1||se!==D)&&(r.blendColor(Ot.r,Ot.g,Ot.b,se),C.copy(Ot),D=se),m=U,E=!1}function kt(U,et){U.side===ze?mt(r.CULL_FACE):Z(r.CULL_FACE);let at=U.side===Oe;et&&(at=!at),Dt(at),U.blending===Di&&U.transparent===!1?ce(Nn):ce(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){y!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),y=U)}function vt(U){U!==hu?(Z(r.CULL_FACE),U!==I&&(U===Wo?r.cullFace(r.BACK):U===uu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):mt(r.CULL_FACE),I=U}function he(U){U!==F&&(z&&r.lineWidth(U),F=U)}function xt(U,et,at){U?(Z(r.POLYGON_OFFSET_FILL),(B!==et||G!==at)&&(r.polygonOffset(et,at),B=et,G=at)):mt(r.POLYGON_OFFSET_FILL)}function Ht(U){U?Z(r.SCISSOR_TEST):mt(r.SCISSOR_TEST)}function we(U){U===void 0&&(U=r.TEXTURE0+Y-1),lt!==U&&(r.activeTexture(U),lt=U)}function _e(U,et,at){at===void 0&&(lt===null?at=r.TEXTURE0+Y-1:at=lt);let pt=dt[at];pt===void 0&&(pt={type:void 0,texture:void 0},dt[at]=pt),(pt.type!==U||pt.texture!==et)&&(lt!==at&&(r.activeTexture(at),lt=at),r.bindTexture(U,et||$[U]),pt.type=U,pt.texture=et)}function A(){const U=dt[lt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{r.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{r.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{r.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{r.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{r.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{r.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(U){ie.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function Ct(U){le.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function St(U,et){let at=c.get(et);at===void 0&&(at=new WeakMap,c.set(et,at));let pt=at.get(U);pt===void 0&&(pt=r.getUniformBlockIndex(et,U.name),at.set(U,pt))}function ct(U,et){const pt=c.get(et).get(U);l.get(et)!==pt&&(r.uniformBlockBinding(et,pt,U.__bindingPointIndex),l.set(et,pt))}function Bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},lt=null,dt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,w=null,x=null,R=null,T=null,C=new Lt(0,0,0),D=0,E=!1,y=null,I=null,F=null,B=null,G=null,ie.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Z,disable:mt,bindFramebuffer:Ft,drawBuffers:Et,useProgram:qt,setBlending:ce,setMaterial:kt,setFlipSided:Dt,setCullFace:vt,setLineWidth:he,setPolygonOffset:xt,setScissorTest:Ht,activeTexture:we,bindTexture:_e,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:k,texImage2D:yt,texImage3D:tt,updateUBOMapping:St,uniformBlockBinding:ct,texStorage2D:st,texStorage3D:Mt,texSubImage2D:q,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:ut,viewport:Ct,reset:Bt}}function M0(r,t,e,n,i,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):ds("canvas")}function _(A,v,k){let q=1;const K=_e(A);if((K.width>k||K.height>k)&&(q=k/Math.max(K.width,K.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(q*K.width),wt=Math.floor(q*K.height);u===void 0&&(u=g(X,wt));const st=v?g(X,wt):u;return st.width=X,st.height=wt,st.getContext("2d").drawImage(A,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+wt+")."),st}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){r.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(A,v,k,q,K=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=v;if(v===r.RED&&(k===r.FLOAT&&(X=r.R32F),k===r.HALF_FLOAT&&(X=r.R16F),k===r.UNSIGNED_BYTE&&(X=r.R8)),v===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(X=r.R8UI),k===r.UNSIGNED_SHORT&&(X=r.R16UI),k===r.UNSIGNED_INT&&(X=r.R32UI),k===r.BYTE&&(X=r.R8I),k===r.SHORT&&(X=r.R16I),k===r.INT&&(X=r.R32I)),v===r.RG&&(k===r.FLOAT&&(X=r.RG32F),k===r.HALF_FLOAT&&(X=r.RG16F),k===r.UNSIGNED_BYTE&&(X=r.RG8)),v===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(X=r.RG8UI),k===r.UNSIGNED_SHORT&&(X=r.RG16UI),k===r.UNSIGNED_INT&&(X=r.RG32UI),k===r.BYTE&&(X=r.RG8I),k===r.SHORT&&(X=r.RG16I),k===r.INT&&(X=r.RG32I)),v===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(X=r.RGB8UI),k===r.UNSIGNED_SHORT&&(X=r.RGB16UI),k===r.UNSIGNED_INT&&(X=r.RGB32UI),k===r.BYTE&&(X=r.RGB8I),k===r.SHORT&&(X=r.RGB16I),k===r.INT&&(X=r.RGB32I)),v===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),k===r.UNSIGNED_INT&&(X=r.RGBA32UI),k===r.BYTE&&(X=r.RGBA8I),k===r.SHORT&&(X=r.RGBA16I),k===r.INT&&(X=r.RGBA32I)),v===r.RGB&&(k===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),v===r.RGBA){const wt=K?ur:jt.getTransfer(q);k===r.FLOAT&&(X=r.RGBA32F),k===r.HALF_FLOAT&&(X=r.RGBA16F),k===r.UNSIGNED_BYTE&&(X=wt===te?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(A,v){let k;return A?v===null||v===ii||v===cs?k=r.DEPTH24_STENCIL8:v===pn?k=r.DEPTH32F_STENCIL8:v===ls&&(k=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===cs?k=r.DEPTH_COMPONENT24:v===pn?k=r.DEPTH_COMPONENT32F:v===ls&&(k=r.DEPTH_COMPONENT16),k}function R(A,v){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ve&&A.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function T(A){const v=A.target;v.removeEventListener("dispose",T),D(v),v.isVideoTexture&&h.delete(v)}function C(A){const v=A.target;v.removeEventListener("dispose",C),y(v)}function D(A){const v=n.get(A);if(v.__webglInit===void 0)return;const k=A.source,q=d.get(k);if(q){const K=q[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(A),Object.keys(q).length===0&&d.delete(k)}n.remove(A)}function E(A){const v=n.get(A);r.deleteTexture(v.__webglTexture);const k=A.source,q=d.get(k);delete q[v.__cacheKey],a.memory.textures--}function y(A){const v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let K=0;K<v.__webglFramebuffer[q].length;K++)r.deleteFramebuffer(v.__webglFramebuffer[q][K]);else r.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)r.deleteFramebuffer(v.__webglFramebuffer[q]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const k=A.textures;for(let q=0,K=k.length;q<K;q++){const X=n.get(k[q]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(k[q])}n.remove(A)}let I=0;function F(){I=0}function B(){const A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function G(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Y(A,v){const k=n.get(A);if(A.isVideoTexture&&Ht(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+v)}function z(A,v){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,v);return}e.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+v)}function nt(A,v){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){$(k,A,v);return}e.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+v)}function W(A,v){const k=n.get(A);if(A.version>0&&k.__version!==A.version){Z(k,A,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+v)}const lt={[os]:r.REPEAT,[ei]:r.CLAMP_TO_EDGE,[Da]:r.MIRRORED_REPEAT},dt={[Ve]:r.NEAREST,[Bu]:r.NEAREST_MIPMAP_NEAREST,[Ss]:r.NEAREST_MIPMAP_LINEAR,[fn]:r.LINEAR,[Er]:r.LINEAR_MIPMAP_NEAREST,[ni]:r.LINEAR_MIPMAP_LINEAR},bt={[Gu]:r.NEVER,[ju]:r.ALWAYS,[Wu]:r.LESS,[Kc]:r.LEQUAL,[Xu]:r.EQUAL,[$u]:r.GEQUAL,[qu]:r.GREATER,[Yu]:r.NOTEQUAL};function Gt(A,v){if(v.type===pn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===fn||v.magFilter===Er||v.magFilter===Ss||v.magFilter===ni||v.minFilter===fn||v.minFilter===Er||v.minFilter===Ss||v.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,lt[v.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,lt[v.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,lt[v.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,dt[v.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,dt[v.minFilter]),v.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==Ss&&v.minFilter!==ni||v.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",T));const q=v.source;let K=d.get(q);K===void 0&&(K={},d.set(q,K));const X=G(v);if(X!==A.__cacheKey){K[X]===void 0&&(K[X]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[X].usedTimes++;const wt=K[A.__cacheKey];wt!==void 0&&(K[A.__cacheKey].usedTimes--,wt.usedTimes===0&&E(v)),A.__cacheKey=X,A.__webglTexture=K[X].texture}return k}function le(A,v,k){return Math.floor(Math.floor(A/k)/v)}function Zt(A,v,k,q){const X=A.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,k,q,v.data);else{X.sort((tt,ut)=>tt.start-ut.start);let wt=0;for(let tt=1;tt<X.length;tt++){const ut=X[wt],Ct=X[tt],St=ut.start+ut.count,ct=le(Ct.start,v.width,4),Bt=le(ut.start,v.width,4);Ct.start<=St+1&&ct===Bt&&le(Ct.start+Ct.count-1,v.width,4)===ct?ut.count=Math.max(ut.count,Ct.start+Ct.count-ut.start):(++wt,X[wt]=Ct)}X.length=wt+1;const st=r.getParameter(r.UNPACK_ROW_LENGTH),Mt=r.getParameter(r.UNPACK_SKIP_PIXELS),yt=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let tt=0,ut=X.length;tt<ut;tt++){const Ct=X[tt],St=Math.floor(Ct.start/4),ct=Math.ceil(Ct.count/4),Bt=St%v.width,U=Math.floor(St/v.width),et=ct,at=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Bt),r.pixelStorei(r.UNPACK_SKIP_ROWS,U),e.texSubImage2D(r.TEXTURE_2D,0,Bt,U,et,at,k,q,v.data)}A.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,st),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Mt),r.pixelStorei(r.UNPACK_SKIP_ROWS,yt)}}function $(A,v,k){let q=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=r.TEXTURE_3D);const K=ie(A,v),X=v.source;e.bindTexture(q,A.__webglTexture,r.TEXTURE0+k);const wt=n.get(X);if(X.version!==wt.__version||K===!0){e.activeTexture(r.TEXTURE0+k);const st=jt.getPrimaries(jt.workingColorSpace),Mt=v.colorSpace===Un?null:jt.getPrimaries(v.colorSpace),yt=v.colorSpace===Un||st===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let tt=_(v.image,!1,i.maxTextureSize);tt=we(v,tt);const ut=s.convert(v.format,v.colorSpace),Ct=s.convert(v.type);let St=w(v.internalFormat,ut,Ct,v.colorSpace,v.isVideoTexture);Gt(q,v);let ct;const Bt=v.mipmaps,U=v.isVideoTexture!==!0,et=wt.__version===void 0||K===!0,at=X.dataReady,pt=R(v,tt);if(v.isDepthTexture)St=x(v.format===us,v.type),et&&(U?e.texStorage2D(r.TEXTURE_2D,1,St,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,St,tt.width,tt.height,0,ut,Ct,null));else if(v.isDataTexture)if(Bt.length>0){U&&et&&e.texStorage2D(r.TEXTURE_2D,pt,St,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)ct=Bt[J],U?at&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ct.width,ct.height,ut,Ct,ct.data):e.texImage2D(r.TEXTURE_2D,J,St,ct.width,ct.height,0,ut,Ct,ct.data);v.generateMipmaps=!1}else U?(et&&e.texStorage2D(r.TEXTURE_2D,pt,St,tt.width,tt.height),at&&Zt(v,tt,ut,Ct)):e.texImage2D(r.TEXTURE_2D,0,St,tt.width,tt.height,0,ut,Ct,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,St,Bt[0].width,Bt[0].height,tt.depth);for(let J=0,j=Bt.length;J<j;J++)if(ct=Bt[J],v.format!==an)if(ut!==null)if(U){if(at)if(v.layerUpdates.size>0){const _t=Al(ct.width,ct.height,v.format,v.type);for(const Ot of v.layerUpdates){const se=ct.data.subarray(Ot*_t/ct.data.BYTES_PER_ELEMENT,(Ot+1)*_t/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,Ot,ct.width,ct.height,1,ut,se)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,ct.width,ct.height,tt.depth,ut,ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,St,ct.width,ct.height,tt.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,ct.width,ct.height,tt.depth,ut,Ct,ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,St,ct.width,ct.height,tt.depth,0,ut,Ct,ct.data)}else{U&&et&&e.texStorage2D(r.TEXTURE_2D,pt,St,Bt[0].width,Bt[0].height);for(let J=0,j=Bt.length;J<j;J++)ct=Bt[J],v.format!==an?ut!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,ct.width,ct.height,ut,ct.data):e.compressedTexImage2D(r.TEXTURE_2D,J,St,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?at&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ct.width,ct.height,ut,Ct,ct.data):e.texImage2D(r.TEXTURE_2D,J,St,ct.width,ct.height,0,ut,Ct,ct.data)}else if(v.isDataArrayTexture)if(U){if(et&&e.texStorage3D(r.TEXTURE_2D_ARRAY,pt,St,tt.width,tt.height,tt.depth),at)if(v.layerUpdates.size>0){const J=Al(tt.width,tt.height,v.format,v.type);for(const j of v.layerUpdates){const _t=tt.data.subarray(j*J/tt.data.BYTES_PER_ELEMENT,(j+1)*J/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,j,tt.width,tt.height,1,ut,Ct,_t)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ct,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,St,tt.width,tt.height,tt.depth,0,ut,Ct,tt.data);else if(v.isData3DTexture)U?(et&&e.texStorage3D(r.TEXTURE_3D,pt,St,tt.width,tt.height,tt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ut,Ct,tt.data)):e.texImage3D(r.TEXTURE_3D,0,St,tt.width,tt.height,tt.depth,0,ut,Ct,tt.data);else if(v.isFramebufferTexture){if(et)if(U)e.texStorage2D(r.TEXTURE_2D,pt,St,tt.width,tt.height);else{let J=tt.width,j=tt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(r.TEXTURE_2D,_t,St,J,j,0,ut,Ct,null),J>>=1,j>>=1}}else if(Bt.length>0){if(U&&et){const J=_e(Bt[0]);e.texStorage2D(r.TEXTURE_2D,pt,St,J.width,J.height)}for(let J=0,j=Bt.length;J<j;J++)ct=Bt[J],U?at&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ut,Ct,ct):e.texImage2D(r.TEXTURE_2D,J,St,ut,Ct,ct);v.generateMipmaps=!1}else if(U){if(et){const J=_e(tt);e.texStorage2D(r.TEXTURE_2D,pt,St,J.width,J.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Ct,tt)}else e.texImage2D(r.TEXTURE_2D,0,St,ut,Ct,tt);m(v)&&f(q),wt.__version=X.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Z(A,v,k){if(v.image.length!==6)return;const q=ie(A,v),K=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+k);const X=n.get(K);if(K.version!==X.__version||q===!0){e.activeTexture(r.TEXTURE0+k);const wt=jt.getPrimaries(jt.workingColorSpace),st=v.colorSpace===Un?null:jt.getPrimaries(v.colorSpace),Mt=v.colorSpace===Un||wt===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const yt=v.isCompressedTexture||v.image[0].isCompressedTexture,tt=v.image[0]&&v.image[0].isDataTexture,ut=[];for(let j=0;j<6;j++)!yt&&!tt?ut[j]=_(v.image[j],!0,i.maxCubemapSize):ut[j]=tt?v.image[j].image:v.image[j],ut[j]=we(v,ut[j]);const Ct=ut[0],St=s.convert(v.format,v.colorSpace),ct=s.convert(v.type),Bt=w(v.internalFormat,St,ct,v.colorSpace),U=v.isVideoTexture!==!0,et=X.__version===void 0||q===!0,at=K.dataReady;let pt=R(v,Ct);Gt(r.TEXTURE_CUBE_MAP,v);let J;if(yt){U&&et&&e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Bt,Ct.width,Ct.height);for(let j=0;j<6;j++){J=ut[j].mipmaps;for(let _t=0;_t<J.length;_t++){const Ot=J[_t];v.format!==an?St!==null?U?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Ot.width,Ot.height,St,Ot.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Bt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,0,0,Ot.width,Ot.height,St,ct,Ot.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t,Bt,Ot.width,Ot.height,0,St,ct,Ot.data)}}}else{if(J=v.mipmaps,U&&et){J.length>0&&pt++;const j=_e(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,pt,Bt,j.width,j.height)}for(let j=0;j<6;j++)if(tt){U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ut[j].width,ut[j].height,St,ct,ut[j].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,ut[j].width,ut[j].height,0,St,ct,ut[j].data);for(let _t=0;_t<J.length;_t++){const se=J[_t].image[j].image;U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,se.width,se.height,St,ct,se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Bt,se.width,se.height,0,St,ct,se.data)}}else{U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,St,ct,ut[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Bt,St,ct,ut[j]);for(let _t=0;_t<J.length;_t++){const Ot=J[_t];U?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,0,0,St,ct,Ot.image[j]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+j,_t+1,Bt,St,ct,Ot.image[j])}}}m(v)&&f(r.TEXTURE_CUBE_MAP),X.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function mt(A,v,k,q,K,X){const wt=s.convert(k.format,k.colorSpace),st=s.convert(k.type),Mt=w(k.internalFormat,wt,st,k.colorSpace),yt=n.get(v),tt=n.get(k);if(tt.__renderTarget=v,!yt.__hasExternalTextures){const ut=Math.max(1,v.width>>X),Ct=Math.max(1,v.height>>X);K===r.TEXTURE_3D||K===r.TEXTURE_2D_ARRAY?e.texImage3D(K,X,Mt,ut,Ct,v.depth,0,wt,st,null):e.texImage2D(K,X,Mt,ut,Ct,0,wt,st,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),xt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,K,tt.__webglTexture,0,he(v)):(K===r.TEXTURE_2D||K>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,K,tt.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ft(A,v,k){if(r.bindRenderbuffer(r.RENDERBUFFER,A),v.depthBuffer){const q=v.depthTexture,K=q&&q.isDepthTexture?q.type:null,X=x(v.stencilBuffer,K),wt=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=he(v);xt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,X,v.width,v.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,X,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,X,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,A)}else{const q=v.textures;for(let K=0;K<q.length;K++){const X=q[K],wt=s.convert(X.format,X.colorSpace),st=s.convert(X.type),Mt=w(X.internalFormat,wt,st,X.colorSpace),yt=he(v);k&&xt(v)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,Mt,v.width,v.height):xt(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,Mt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Et(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Y(v.depthTexture,0);const K=q.__webglTexture,X=he(v);if(v.depthTexture.format===hs)xt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,K,0);else if(v.depthTexture.format===us)xt(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function qt(A){const v=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const q=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){const K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",K)};q.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=q}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const q=A.texture.mipmaps;q&&q.length>0?Et(v.__webglFramebuffer[0],A):Et(v.__webglFramebuffer,A)}else if(k){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=r.createRenderbuffer(),Ft(v.__webglDepthbuffer[q],A,!1);else{const K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,X)}}else{const q=A.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),Ft(v.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,K,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ae(A,v,k){const q=n.get(A);v!==void 0&&mt(q.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&qt(A)}function L(A){const v=A.texture,k=n.get(A),q=n.get(v);A.addEventListener("dispose",C);const K=A.textures,X=A.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=v.version,a.memory.textures++),X){k.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[st]=[];for(let Mt=0;Mt<v.mipmaps.length;Mt++)k.__webglFramebuffer[st][Mt]=r.createFramebuffer()}else k.__webglFramebuffer[st]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)k.__webglFramebuffer[st]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(wt)for(let st=0,Mt=K.length;st<Mt;st++){const yt=n.get(K[st]);yt.__webglTexture===void 0&&(yt.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&xt(A)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let st=0;st<K.length;st++){const Mt=K[st];k.__webglColorRenderbuffer[st]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[st]);const yt=s.convert(Mt.format,Mt.colorSpace),tt=s.convert(Mt.type),ut=w(Mt.internalFormat,yt,tt,Mt.colorSpace,A.isXRRenderTarget===!0),Ct=he(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ct,ut,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,k.__webglColorRenderbuffer[st])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Ft(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Gt(r.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)mt(k.__webglFramebuffer[st][Mt],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt);else mt(k.__webglFramebuffer[st],A,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(v)&&f(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let st=0,Mt=K.length;st<Mt;st++){const yt=K[st],tt=n.get(yt);let ut=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),Gt(ut,yt),mt(k.__webglFramebuffer,A,yt,r.COLOR_ATTACHMENT0+st,ut,0),m(yt)&&f(ut)}e.unbindTexture()}else{let st=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,q.__webglTexture),Gt(st,v),v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)mt(k.__webglFramebuffer[Mt],A,v,r.COLOR_ATTACHMENT0,st,Mt);else mt(k.__webglFramebuffer,A,v,r.COLOR_ATTACHMENT0,st,0);m(v)&&f(st),e.unbindTexture()}A.depthBuffer&&qt(A)}function ce(A){const v=A.textures;for(let k=0,q=v.length;k<q;k++){const K=v[k];if(m(K)){const X=M(A),wt=n.get(K).__webglTexture;e.bindTexture(X,wt),f(X),e.unbindTexture()}}}const kt=[],Dt=[];function vt(A){if(A.samples>0){if(xt(A)===!1){const v=A.textures,k=A.width,q=A.height;let K=r.COLOR_BUFFER_BIT;const X=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(A),st=v.length>1;if(st)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const Mt=A.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=r.STENCIL_BUFFER_BIT)),st){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const tt=n.get(v[yt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,tt,0)}r.blitFramebuffer(0,0,k,q,0,0,k,q,K,r.NEAREST),l===!0&&(kt.length=0,Dt.length=0,kt.push(r.COLOR_ATTACHMENT0+yt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(kt.push(X),Dt.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Dt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),st)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.RENDERBUFFER,wt.__webglColorRenderbuffer[yt]);const tt=n.get(v[yt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+yt,r.TEXTURE_2D,tt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function he(A){return Math.min(i.maxSamples,A.samples)}function xt(A){const v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ht(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function we(A,v){const k=A.colorSpace,q=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Bi&&k!==Un&&(jt.getTransfer(k)===te?(q!==an||K!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function _e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=nt,this.setTextureCube=W,this.rebindTextures=Ae,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xt}function y0(r,t){function e(n,i=Un){let s;const a=jt.getTransfer(i);if(n===gn)return r.UNSIGNED_BYTE;if(n===go)return r.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vc)return r.BYTE;if(n===Gc)return r.SHORT;if(n===ls)return r.UNSIGNED_SHORT;if(n===mo)return r.INT;if(n===ii)return r.UNSIGNED_INT;if(n===pn)return r.FLOAT;if(n===ms)return r.HALF_FLOAT;if(n===qc)return r.ALPHA;if(n===Yc)return r.RGB;if(n===an)return r.RGBA;if(n===hs)return r.DEPTH_COMPONENT;if(n===us)return r.DEPTH_STENCIL;if(n===vo)return r.RED;if(n===xo)return r.RED_INTEGER;if(n===$c)return r.RG;if(n===Mo)return r.RG_INTEGER;if(n===yo)return r.RGBA_INTEGER;if(n===sr||n===rr||n===ar||n===or)if(a===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===or)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ia||n===Ua||n===Na||n===Fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ia)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===ka||n===Ba)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oa||n===ka)return a===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===ja||n===Ka||n===Za||n===Ja||n===Qa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===za)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===to||n===eo||n===no)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===to)return a===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===no)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===io)return s.COMPRESSED_RED_RGTC1_EXT;if(n===so)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ao)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}const S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`;class E0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new ch(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:S0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b0 extends Hi{constructor(t,e){super();const n=this;let i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",m=new E0,f={},M=e.getContextAttributes();let w=null,x=null;const R=[],T=[],C=new Ut;let D=null;const E=new Ye;E.viewport=new Yt;const y=new Ye;y.viewport=new Yt;const I=[E,y],F=new Xd;let B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=R[$];return Z===void 0&&(Z=new Yr,R[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=R[$];return Z===void 0&&(Z=new Yr,R[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=R[$];return Z===void 0&&(Z=new Yr,R[$]=Z),Z.getHandSpace()};function Y($){const Z=T.indexOf($.inputSource);if(Z===-1)return;const mt=R[Z];mt!==void 0&&(mt.update($.inputSource,$.frame,c||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",nt);for(let $=0;$<R.length;$++){const Z=T[$];Z!==null&&(T[$]=null,R[$].disconnect(Z))}B=null,G=null,m.reset();for(const $ in f)delete f[$];t.setRenderTarget(w),p=null,d=null,u=null,i=null,x=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",z),i.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Ft=null,Et=null;M.depth&&(Et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?us:hs,Ft=M.stencil?cs:ii);const qt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(qt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new si(d.textureWidth,d.textureHeight,{format:an,type:gn,depthTexture:new lh(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new si(p.framebufferWidth,p.framebufferHeight,{format:an,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let Z=0;Z<$.removed.length;Z++){const mt=$.removed[Z],Ft=T.indexOf(mt);Ft>=0&&(T[Ft]=null,R[Ft].disconnect(mt))}for(let Z=0;Z<$.added.length;Z++){const mt=$.added[Z];let Ft=T.indexOf(mt);if(Ft===-1){for(let qt=0;qt<R.length;qt++)if(qt>=T.length){T.push(mt),Ft=qt;break}else if(T[qt]===null){T[qt]=mt,Ft=qt;break}if(Ft===-1)break}const Et=R[Ft];Et&&Et.connect(mt)}}const W=new b,lt=new b;function dt($,Z,mt){W.setFromMatrixPosition(Z.matrixWorld),lt.setFromMatrixPosition(mt.matrixWorld);const Ft=W.distanceTo(lt),Et=Z.projectionMatrix.elements,qt=mt.projectionMatrix.elements,Ae=Et[14]/(Et[10]-1),L=Et[14]/(Et[10]+1),ce=(Et[9]+1)/Et[5],kt=(Et[9]-1)/Et[5],Dt=(Et[8]-1)/Et[0],vt=(qt[8]+1)/qt[0],he=Ae*Dt,xt=Ae*vt,Ht=Ft/(-Dt+vt),we=Ht*-Dt;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(we),$.translateZ(Ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Et[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const _e=Ae+Ht,A=L+Ht,v=he-we,k=xt+(Ft-we),q=ce*L/A*_e,K=kt*L/A*_e;$.projectionMatrix.makePerspective(v,k,q,K,_e,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function bt($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Z=$.near,mt=$.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),F.near=y.near=E.near=Z,F.far=y.far=E.far=mt,(B!==F.near||G!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,G=F.far),F.layers.mask=$.layers.mask|6,E.layers.mask=F.layers.mask&3,y.layers.mask=F.layers.mask&5;const Ft=$.parent,Et=F.cameras;bt(F,Ft);for(let qt=0;qt<Et.length;qt++)bt(Et[qt],Ft);Et.length===2?dt(F,E,y):F.projectionMatrix.copy(E.projectionMatrix),Gt($,F,Ft)};function Gt($,Z,mt){mt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=lo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function($){return f[$]};let ie=null;function le($,Z){if(h=Z.getViewerPose(c||a),g=Z,h!==null){const mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Ft=!1;mt.length!==F.cameras.length&&(F.cameras.length=0,Ft=!0);for(let L=0;L<mt.length;L++){const ce=mt[L];let kt=null;if(p!==null)kt=p.getViewport(ce);else{const vt=u.getViewSubImage(d,ce);kt=vt.viewport,L===0&&(t.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(x))}let Dt=I[L];Dt===void 0&&(Dt=new Ye,Dt.layers.enable(L),Dt.viewport=new Yt,I[L]=Dt),Dt.matrix.fromArray(ce.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(ce.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(kt.x,kt.y,kt.width,kt.height),L===0&&(F.matrix.copy(Dt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ft===!0&&F.cameras.push(Dt)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const L=u.getDepthInformation(mt[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<mt.length;L++){const ce=mt[L].camera;if(ce){let kt=f[ce];kt||(kt=new ch,f[ce]=kt);const Dt=u.getCameraImage(ce);kt.sourceTexture=Dt}}}}for(let mt=0;mt<R.length;mt++){const Ft=T[mt],Et=R[mt];Ft!==null&&Et!==void 0&&Et.update(Ft,Z,c||a)}ie&&ie($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Zt=new fh;Zt.setAnimationLoop(le),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}}const Yn=new Pe,T0=new Pt;function A0(r,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,nh(r)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,w,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Oe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Oe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),w=M.envMap,x=M.envMapRotation;w&&(m.envMap.value=w,Yn.copy(x),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),m.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(Yn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=w*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Oe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function R0(r,t,e,n){let i={},s={},a=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){const x=w.program;n.uniformBlockBinding(M,x)}function c(M,w){let x=i[M.id];x===void 0&&(g(M),x=h(M),i[M.id]=x,M.addEventListener("dispose",m));const R=w.program;n.updateUBOMapping(M,R);const T=t.render.frame;s[M.id]!==T&&(d(M),s[M.id]=T)}function h(M){const w=u();M.__bindingPointIndex=w;const x=r.createBuffer(),R=M.__size,T=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const w=i[M.id],x=M.uniforms,R=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let T=0,C=x.length;T<C;T++){const D=Array.isArray(x[T])?x[T]:[x[T]];for(let E=0,y=D.length;E<y;E++){const I=D[E];if(p(I,T,E,R)===!0){const F=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let Y=0;Y<B.length;Y++){const z=B[Y],nt=_(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,F+G,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(M,w,x,R){const T=M.value,C=w+"_"+x;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{const D=R[C];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return R[C]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){const w=M.uniforms;let x=0;const R=16;for(let C=0,D=w.length;C<D;C++){const E=Array.isArray(w[C])?w[C]:[w[C]];for(let y=0,I=E.length;y<I;y++){const F=E[y],B=Array.isArray(F.value)?F.value:[F.value];for(let G=0,Y=B.length;G<Y;G++){const z=B[G],nt=_(z),W=x%R,lt=W%nt.boundary,dt=W+lt;x+=lt,dt!==0&&R-dt<nt.storage&&(x+=R-dt),F.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=nt.storage}}}const T=x%R;return T>0&&(x+=R-T),M.__size=x,M.__cache={},this}function _(M){const w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){const w=M.target;w.removeEventListener("dispose",m);const x=a.indexOf(w.__bindingPointIndex);a.splice(x,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function f(){for(const M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:f}}class C0{constructor(t={}){const{canvas:e=Zu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=Me;let T=0,C=0,D=null,E=-1,y=null;const I=new Yt,F=new Yt;let B=null;const G=new Lt(0);let Y=0,z=e.width,nt=e.height,W=1,lt=null,dt=null;const bt=new Yt(0,0,z,nt),Gt=new Yt(0,0,z,nt);let ie=!1;const le=new vr;let Zt=!1,$=!1;const Z=new Pt,mt=new b,Ft=new Yt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qt=!1;function Ae(){return D===null?W:1}let L=n;function ce(S,N){return e.getContext(S,N)}try{const S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fo}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",J,!1),L===null){const N="webgl2";if(L=ce(N,S),L===null)throw ce(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let kt,Dt,vt,he,xt,Ht,we,_e,A,v,k,q,K,X,wt,st,Mt,yt,tt,ut,Ct,St,ct,Bt;function U(){kt=new Bm(L),kt.init(),St=new y0(L,kt),Dt=new Dm(L,kt,t,St),vt=new x0(L,kt),Dt.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),he=new Vm(L),xt=new a0,Ht=new M0(L,kt,vt,xt,Dt,St,he),we=new Um(x),_e=new km(x),A=new Yd(L),ct=new Pm(L,A),v=new zm(L,A,he,ct),k=new Wm(L,v,A,he),tt=new Gm(L,Dt,Ht),st=new Im(xt),q=new r0(x,we,_e,kt,Dt,ct,st),K=new A0(x,xt),X=new l0,wt=new p0(kt),yt=new Cm(x,we,_e,vt,k,p,l),Mt=new _0(x,k,Dt),Bt=new R0(L,he,Dt,vt),ut=new Lm(L,kt,he),Ct=new Hm(L,kt,he),he.programs=q.programs,x.capabilities=Dt,x.extensions=kt,x.properties=xt,x.renderLists=X,x.shadowMap=Mt,x.state=vt,x.info=he}U();const et=new b0(x,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(z,nt,!1))},this.getSize=function(S){return S.set(z,nt)},this.setSize=function(S,N,H=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,nt=N,e.width=Math.floor(S*W),e.height=Math.floor(N*W),H===!0&&(e.style.width=S+"px",e.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(z*W,nt*W).floor()},this.setDrawingBufferSize=function(S,N,H){z=S,nt=N,W=H,e.width=Math.floor(S*H),e.height=Math.floor(N*H),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(bt)},this.setViewport=function(S,N,H,V){S.isVector4?bt.set(S.x,S.y,S.z,S.w):bt.set(S,N,H,V),vt.viewport(I.copy(bt).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,N,H,V){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,N,H,V),vt.scissor(F.copy(Gt).multiplyScalar(W).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(S){vt.setScissorTest(ie=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,H=!0){let V=0;if(S){let O=!1;if(D!==null){const Q=D.texture.format;O=Q===yo||Q===Mo||Q===xo}if(O){const Q=D.texture.type,ht=Q===gn||Q===ii||Q===ls||Q===cs||Q===go||Q===_o,gt=yt.getClearColor(),ft=yt.getClearAlpha(),Rt=gt.r,It=gt.g,Tt=gt.b;ht?(g[0]=Rt,g[1]=It,g[2]=Tt,g[3]=ft,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Rt,_[1]=It,_[2]=Tt,_[3]=ft,L.clearBufferiv(L.COLOR,0,_))}else V|=L.COLOR_BUFFER_BIT}N&&(V|=L.DEPTH_BUFFER_BIT),H&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",J,!1),yt.dispose(),X.dispose(),wt.dispose(),xt.dispose(),we.dispose(),_e.dispose(),k.dispose(),ct.dispose(),Bt.dispose(),q.dispose(),et.dispose(),et.removeEventListener("sessionstart",ln),et.removeEventListener("sessionend",Do),zn.stop()};function at(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const S=he.autoReset,N=Mt.enabled,H=Mt.autoUpdate,V=Mt.needsUpdate,O=Mt.type;U(),he.autoReset=S,Mt.enabled=N,Mt.autoUpdate=H,Mt.needsUpdate=V,Mt.type=O}function J(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function j(S){const N=S.target;N.removeEventListener("dispose",j),_t(N)}function _t(S){Ot(S),xt.remove(S)}function Ot(S){const N=xt.get(S).programs;N!==void 0&&(N.forEach(function(H){q.releaseProgram(H)}),S.isShaderMaterial&&q.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,H,V,O,Q){N===null&&(N=Et);const ht=O.isMesh&&O.matrixWorld.determinant()<0,gt=Rh(S,N,H,V,O);vt.setMaterial(V,ht);let ft=H.index,Rt=1;if(V.wireframe===!0){if(ft=v.getWireframeAttribute(H),ft===void 0)return;Rt=2}const It=H.drawRange,Tt=H.attributes.position;let Wt=It.start*Rt,Qt=(It.start+It.count)*Rt;Q!==null&&(Wt=Math.max(Wt,Q.start*Rt),Qt=Math.min(Qt,(Q.start+Q.count)*Rt)),ft!==null?(Wt=Math.max(Wt,0),Qt=Math.min(Qt,ft.count)):Tt!=null&&(Wt=Math.max(Wt,0),Qt=Math.min(Qt,Tt.count));const pe=Qt-Wt;if(pe<0||pe===1/0)return;ct.setup(O,V,gt,H,ft);let re,ne=ut;if(ft!==null&&(re=A.get(ft),ne=Ct,ne.setIndex(re)),O.isMesh)V.wireframe===!0?(vt.setLineWidth(V.wireframeLinewidth*Ae()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(O.isLine){let At=V.linewidth;At===void 0&&(At=1),vt.setLineWidth(At*Ae()),O.isLineSegments?ne.setMode(L.LINES):O.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else O.isPoints?ne.setMode(L.POINTS):O.isSprite&&ne.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const At=O._multiDrawStarts,ue=O._multiDrawCounts,$t=O._multiDrawCount,Ge=ft?A.get(ft).bytesPerElement:1,li=xt.get(V).currentProgram.getUniforms();for(let We=0;We<$t;We++)li.setValue(L,"_gl_DrawID",We),ne.render(At[We]/Ge,ue[We])}else if(O.isInstancedMesh)ne.renderInstances(Wt,pe,O.count);else if(H.isInstancedBufferGeometry){const At=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ue=Math.min(H.instanceCount,At);ne.renderInstances(Wt,pe,ue)}else ne.render(Wt,pe)};function se(S,N,H){S.transparent===!0&&S.side===ze&&S.forceSinglePass===!1?(S.side=Oe,S.needsUpdate=!0,xs(S,N,H),S.side=kn,S.needsUpdate=!0,xs(S,N,H),S.side=ze):xs(S,N,H)}this.compile=function(S,N,H=null){H===null&&(H=S),f=wt.get(H),f.init(N),w.push(f),H.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==H&&S.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const V=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const Q=O.material;if(Q)if(Array.isArray(Q))for(let ht=0;ht<Q.length;ht++){const gt=Q[ht];se(gt,H,O),V.add(gt)}else se(Q,H,O),V.add(Q)}),f=w.pop(),V},this.compileAsync=function(S,N,H=null){const V=this.compile(S,N,H);return new Promise(O=>{function Q(){if(V.forEach(function(ht){xt.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){O(S);return}setTimeout(Q,10)}kt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Jt=null;function _n(S){Jt&&Jt(S)}function ln(){zn.stop()}function Do(){zn.start()}const zn=new fh;zn.setAnimationLoop(_n),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(S){Jt=S,et.setAnimationLoop(S),S===null?zn.stop():zn.start()},et.addEventListener("sessionstart",ln),et.addEventListener("sessionend",Do),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,N,D),f=wt.get(S,w.length),f.init(N),w.push(f),Z.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),le.setFromProjectionMatrix(Z,mn,N.reversedDepth),$=this.localClippingEnabled,Zt=st.init(this.clippingPlanes,$),m=X.get(S,M.length),m.init(),M.push(m),et.enabled===!0&&et.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Sr(Q,N,-1/0,x.sortObjects)}Sr(S,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(lt,dt),qt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,qt&&yt.addToRenderList(m,S),this.info.render.frame++,Zt===!0&&st.beginShadows();const H=f.state.shadowsArray;Mt.render(H,S,N),Zt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,O=m.transmissive;if(f.setupLights(),N.isArrayCamera){const Q=N.cameras;if(O.length>0)for(let ht=0,gt=Q.length;ht<gt;ht++){const ft=Q[ht];Uo(V,O,S,ft)}qt&&yt.render(S);for(let ht=0,gt=Q.length;ht<gt;ht++){const ft=Q[ht];Io(m,S,ft,ft.viewport)}}else O.length>0&&Uo(V,O,S,N),qt&&yt.render(S),Io(m,S,N);D!==null&&C===0&&(Ht.updateMultisampleRenderTarget(D),Ht.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(x,S,N),ct.resetDefaultState(),E=-1,y=null,w.pop(),w.length>0?(f=w[w.length-1],Zt===!0&&st.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Sr(S,N,H,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||le.intersectsSprite(S)){V&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Z);const ht=k.update(S),gt=S.material;gt.visible&&m.push(S,ht,gt,H,Ft.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||le.intersectsObject(S))){const ht=k.update(S),gt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ft.copy(ht.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(Z)),Array.isArray(gt)){const ft=ht.groups;for(let Rt=0,It=ft.length;Rt<It;Rt++){const Tt=ft[Rt],Wt=gt[Tt.materialIndex];Wt&&Wt.visible&&m.push(S,ht,Wt,H,Ft.z,Tt)}}else gt.visible&&m.push(S,ht,gt,H,Ft.z,null)}}const Q=S.children;for(let ht=0,gt=Q.length;ht<gt;ht++)Sr(Q[ht],N,H,V)}function Io(S,N,H,V){const O=S.opaque,Q=S.transmissive,ht=S.transparent;f.setupLightsView(H),Zt===!0&&st.setGlobalState(x.clippingPlanes,H),V&&vt.viewport(I.copy(V)),O.length>0&&vs(O,N,H),Q.length>0&&vs(Q,N,H),ht.length>0&&vs(ht,N,H),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Uo(S,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new si(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?ms:gn,minFilter:ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const Q=f.state.transmissionRenderTarget[V.id],ht=V.viewport||I;Q.setSize(ht.z*x.transmissionResolutionScale,ht.w*x.transmissionResolutionScale);const gt=x.getRenderTarget(),ft=x.getActiveCubeFace(),Rt=x.getActiveMipmapLevel();x.setRenderTarget(Q),x.getClearColor(G),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),qt&&yt.render(H);const It=x.toneMapping;x.toneMapping=Fn;const Tt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),Zt===!0&&st.setGlobalState(x.clippingPlanes,V),vs(S,H,V),Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Qt=0,pe=N.length;Qt<pe;Qt++){const re=N[Qt],ne=re.object,At=re.geometry,ue=re.material,$t=re.group;if(ue.side===ze&&ne.layers.test(V.layers)){const Ge=ue.side;ue.side=Oe,ue.needsUpdate=!0,No(ne,H,V,At,ue,$t),ue.side=Ge,ue.needsUpdate=!0,Wt=!0}}Wt===!0&&(Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q))}x.setRenderTarget(gt,ft,Rt),x.setClearColor(G,Y),Tt!==void 0&&(V.viewport=Tt),x.toneMapping=It}function vs(S,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,Q=S.length;O<Q;O++){const ht=S[O],gt=ht.object,ft=ht.geometry,Rt=ht.group;let It=ht.material;It.allowOverride===!0&&V!==null&&(It=V),gt.layers.test(H.layers)&&No(gt,N,H,ft,It,Rt)}}function No(S,N,H,V,O,Q){S.onBeforeRender(x,N,H,V,O,Q),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,N,H,V,S,Q),O.transparent===!0&&O.side===ze&&O.forceSinglePass===!1?(O.side=Oe,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,S,Q),O.side=kn,O.needsUpdate=!0,x.renderBufferDirect(H,N,V,O,S,Q),O.side=ze):x.renderBufferDirect(H,N,V,O,S,Q),S.onAfterRender(x,N,H,V,O,Q)}function xs(S,N,H){N.isScene!==!0&&(N=Et);const V=xt.get(S),O=f.state.lights,Q=f.state.shadowsArray,ht=O.state.version,gt=q.getParameters(S,O.state,Q,N,H),ft=q.getProgramCacheKey(gt);let Rt=V.programs;V.environment=S.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(S.isMeshStandardMaterial?_e:we).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Rt===void 0&&(S.addEventListener("dispose",j),Rt=new Map,V.programs=Rt);let It=Rt.get(ft);if(It!==void 0){if(V.currentProgram===It&&V.lightsStateVersion===ht)return Oo(S,gt),It}else gt.uniforms=q.getUniforms(S),S.onBeforeCompile(gt,x),It=q.acquireProgram(gt,ft),Rt.set(ft,It),V.uniforms=gt.uniforms;const Tt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Tt.clippingPlanes=st.uniform),Oo(S,gt),V.needsLights=Ph(S),V.lightsStateVersion=ht,V.needsLights&&(Tt.ambientLightColor.value=O.state.ambient,Tt.lightProbe.value=O.state.probe,Tt.directionalLights.value=O.state.directional,Tt.directionalLightShadows.value=O.state.directionalShadow,Tt.spotLights.value=O.state.spot,Tt.spotLightShadows.value=O.state.spotShadow,Tt.rectAreaLights.value=O.state.rectArea,Tt.ltc_1.value=O.state.rectAreaLTC1,Tt.ltc_2.value=O.state.rectAreaLTC2,Tt.pointLights.value=O.state.point,Tt.pointLightShadows.value=O.state.pointShadow,Tt.hemisphereLights.value=O.state.hemi,Tt.directionalShadowMap.value=O.state.directionalShadowMap,Tt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Tt.spotShadowMap.value=O.state.spotShadowMap,Tt.spotLightMatrix.value=O.state.spotLightMatrix,Tt.spotLightMap.value=O.state.spotLightMap,Tt.pointShadowMap.value=O.state.pointShadowMap,Tt.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=It,V.uniformsList=null,It}function Fo(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=lr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Oo(S,N){const H=xt.get(S);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Rh(S,N,H,V,O){N.isScene!==!0&&(N=Et),Ht.resetTextureUnits();const Q=N.fog,ht=V.isMeshStandardMaterial?N.environment:null,gt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Bi,ft=(V.isMeshStandardMaterial?_e:we).get(V.envMap||ht),Rt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,It=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!H.morphAttributes.position,Wt=!!H.morphAttributes.normal,Qt=!!H.morphAttributes.color;let pe=Fn;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=x.toneMapping);const re=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=re!==void 0?re.length:0,At=xt.get(V),ue=f.state.lights;if(Zt===!0&&($===!0||S!==y)){const De=S===y&&V.id===E;st.setState(V,S,De)}let $t=!1;V.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ue.state.version||At.outputColorSpace!==gt||O.isBatchedMesh&&At.batching===!1||!O.isBatchedMesh&&At.batching===!0||O.isBatchedMesh&&At.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&At.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&At.instancing===!1||!O.isInstancedMesh&&At.instancing===!0||O.isSkinnedMesh&&At.skinning===!1||!O.isSkinnedMesh&&At.skinning===!0||O.isInstancedMesh&&At.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&At.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&At.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&At.instancingMorph===!1&&O.morphTexture!==null||At.envMap!==ft||V.fog===!0&&At.fog!==Q||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==st.numPlanes||At.numIntersection!==st.numIntersection)||At.vertexAlphas!==Rt||At.vertexTangents!==It||At.morphTargets!==Tt||At.morphNormals!==Wt||At.morphColors!==Qt||At.toneMapping!==pe||At.morphTargetsCount!==ne)&&($t=!0):($t=!0,At.__version=V.version);let Ge=At.currentProgram;$t===!0&&(Ge=xs(V,N,O));let li=!1,We=!1,Gi=!1;const de=Ge.getUniforms(),Ze=At.uniforms;if(vt.useProgram(Ge.program)&&(li=!0,We=!0,Gi=!0),V.id!==E&&(E=V.id,We=!0),li||y!==S){vt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),de.setValue(L,"projectionMatrix",S.projectionMatrix),de.setValue(L,"viewMatrix",S.matrixWorldInverse);const ke=de.map.cameraPosition;ke!==void 0&&ke.setValue(L,mt.setFromMatrixPosition(S.matrixWorld)),Dt.logarithmicDepthBuffer&&de.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,We=!0,Gi=!0)}if(O.isSkinnedMesh){de.setOptional(L,O,"bindMatrix"),de.setOptional(L,O,"bindMatrixInverse");const De=O.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(L,"boneTexture",De.boneTexture,Ht))}O.isBatchedMesh&&(de.setOptional(L,O,"batchingTexture"),de.setValue(L,"batchingTexture",O._matricesTexture,Ht),de.setOptional(L,O,"batchingIdTexture"),de.setValue(L,"batchingIdTexture",O._indirectTexture,Ht),de.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&de.setValue(L,"batchingColorTexture",O._colorsTexture,Ht));const Je=H.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&tt.update(O,H,Ge),(We||At.receiveShadow!==O.receiveShadow)&&(At.receiveShadow=O.receiveShadow,de.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ze.envMap.value=ft,Ze.flipEnvMap.value=ft.isCubeTexture&&ft.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),We&&(de.setValue(L,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&Ch(Ze,Gi),Q&&V.fog===!0&&K.refreshFogUniforms(Ze,Q),K.refreshMaterialUniforms(Ze,V,W,nt,f.state.transmissionRenderTarget[S.id]),lr.upload(L,Fo(At),Ze,Ht)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(lr.upload(L,Fo(At),Ze,Ht),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(L,"center",O.center),de.setValue(L,"modelViewMatrix",O.modelViewMatrix),de.setValue(L,"normalMatrix",O.normalMatrix),de.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const De=V.uniformsGroups;for(let ke=0,wr=De.length;ke<wr;ke++){const Hn=De[ke];Bt.update(Hn,Ge),Bt.bind(Hn,Ge)}}return Ge}function Ch(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Ph(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,N,H){const V=xt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),xt.get(S.texture).__webglTexture=N,xt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){const H=xt.get(S);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Lh=L.createFramebuffer();this.setRenderTarget=function(S,N=0,H=0){D=S,T=N,C=H;let V=!0,O=null,Q=!1,ht=!1;if(S){const ft=xt.get(S);if(ft.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ht.rebindTextures(S,xt.get(S.texture).__webglTexture,xt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Tt=S.depthTexture;if(ft.__boundDepthTexture!==Tt){if(Tt!==null&&xt.has(Tt)&&(S.width!==Tt.image.width||S.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}const Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);const It=xt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[N])?O=It[N][H]:O=It[N],Q=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?O=xt.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[H]:O=It,I.copy(S.viewport),F.copy(S.scissor),B=S.scissorTest}else I.copy(bt).multiplyScalar(W).floor(),F.copy(Gt).multiplyScalar(W).floor(),B=ie;if(H!==0&&(O=Lh),vt.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&vt.drawBuffers(S,O),vt.viewport(I),vt.scissor(F),vt.setScissorTest(B),Q){const ft=xt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,H)}else if(ht){const ft=N;for(let Rt=0;Rt<S.textures.length;Rt++){const It=xt.get(S.textures[Rt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Rt,It.__webglTexture,H,ft)}}else if(S!==null&&H!==0){const ft=xt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,H)}E=-1},this.readRenderTargetPixels=function(S,N,H,V,O,Q,ht,gt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft){vt.bindFramebuffer(L.FRAMEBUFFER,ft);try{const Rt=S.textures[gt],It=Rt.format,Tt=Rt.type;if(!Dt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&H>=0&&H<=S.height-O&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(N,H,V,O,St.convert(It),St.convert(Tt),Q))}finally{const Rt=D!==null?xt.get(D).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(S,N,H,V,O,Q,ht,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ht!==void 0&&(ft=ft[ht]),ft)if(N>=0&&N<=S.width-V&&H>=0&&H<=S.height-O){vt.bindFramebuffer(L.FRAMEBUFFER,ft);const Rt=S.textures[gt],It=Rt.format,Tt=Rt.type;if(!Dt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.bufferData(L.PIXEL_PACK_BUFFER,Q.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+gt),L.readPixels(N,H,V,O,St.convert(It),St.convert(Tt),0);const Qt=D!==null?xt.get(D).__webglFramebuffer:null;vt.bindFramebuffer(L.FRAMEBUFFER,Qt);const pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ju(L,pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Q),L.deleteBuffer(Wt),L.deleteSync(pe),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,H=0){const V=Math.pow(2,-H),O=Math.floor(S.image.width*V),Q=Math.floor(S.image.height*V),ht=N!==null?N.x:0,gt=N!==null?N.y:0;Ht.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ht,gt,O,Q),vt.unbindTexture()};const Dh=L.createFramebuffer(),Ih=L.createFramebuffer();this.copyTextureToTexture=function(S,N,H=null,V=null,O=0,Q=null){Q===null&&(O!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=O,O=0):Q=0);let ht,gt,ft,Rt,It,Tt,Wt,Qt,pe;const re=S.isCompressedTexture?S.mipmaps[Q]:S.image;if(H!==null)ht=H.max.x-H.min.x,gt=H.max.y-H.min.y,ft=H.isBox3?H.max.z-H.min.z:1,Rt=H.min.x,It=H.min.y,Tt=H.isBox3?H.min.z:0;else{const Je=Math.pow(2,-O);ht=Math.floor(re.width*Je),gt=Math.floor(re.height*Je),S.isDataArrayTexture?ft=re.depth:S.isData3DTexture?ft=Math.floor(re.depth*Je):ft=1,Rt=0,It=0,Tt=0}V!==null?(Wt=V.x,Qt=V.y,pe=V.z):(Wt=0,Qt=0,pe=0);const ne=St.convert(N.format),At=St.convert(N.type);let ue;N.isData3DTexture?(Ht.setTexture3D(N,0),ue=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ht.setTexture2DArray(N,0),ue=L.TEXTURE_2D_ARRAY):(Ht.setTexture2D(N,0),ue=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const $t=L.getParameter(L.UNPACK_ROW_LENGTH),Ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),li=L.getParameter(L.UNPACK_SKIP_PIXELS),We=L.getParameter(L.UNPACK_SKIP_ROWS),Gi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,re.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,It),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Tt);const de=S.isDataArrayTexture||S.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){const Je=xt.get(S),De=xt.get(N),ke=xt.get(Je.__renderTarget),wr=xt.get(De.__renderTarget);vt.bindFramebuffer(L.READ_FRAMEBUFFER,ke.__webglFramebuffer),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,wr.__webglFramebuffer);for(let Hn=0;Hn<ft;Hn++)de&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(S).__webglTexture,O,Tt+Hn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,Q,pe+Hn)),L.blitFramebuffer(Rt,It,ht,gt,Wt,Qt,ht,gt,L.DEPTH_BUFFER_BIT,L.NEAREST);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||xt.has(S)){const Je=xt.get(S),De=xt.get(N);vt.bindFramebuffer(L.READ_FRAMEBUFFER,Dh),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ih);for(let ke=0;ke<ft;ke++)de?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,O,Tt+ke):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,O),Ze?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,Q,pe+ke):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,Q),O!==0?L.blitFramebuffer(Rt,It,ht,gt,Wt,Qt,ht,gt,L.COLOR_BUFFER_BIT,L.NEAREST):Ze?L.copyTexSubImage3D(ue,Q,Wt,Qt,pe+ke,Rt,It,ht,gt):L.copyTexSubImage2D(ue,Q,Wt,Qt,Rt,It,ht,gt);vt.bindFramebuffer(L.READ_FRAMEBUFFER,null),vt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ze?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(ue,Q,Wt,Qt,pe,ht,gt,ft,ne,At,re.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(ue,Q,Wt,Qt,pe,ht,gt,ft,ne,re.data):L.texSubImage3D(ue,Q,Wt,Qt,pe,ht,gt,ft,ne,At,re):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,Wt,Qt,ht,gt,ne,At,re.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,Wt,Qt,re.width,re.height,ne,re.data):L.texSubImage2D(L.TEXTURE_2D,Q,Wt,Qt,ht,gt,ne,At,re);L.pixelStorei(L.UNPACK_ROW_LENGTH,$t),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,li),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gi),Q===0&&N.generateMipmaps&&L.generateMipmap(ue),vt.unbindTexture()},this.initRenderTarget=function(S){xt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),vt.unbindTexture()},this.resetState=function(){T=0,C=0,D=null,vt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const P0=115;class L0{constructor(t,e,n){P(this,"mesh");P(this,"tint");P(this,"run",null);P(this,"room",0);P(this,"count",0);this.scene=t,this.shape=e,this.shadow=n,this.grow(8)}grow(t){const e=this.mesh,n=this.shape.geometry,i=new ge;for(const[c,h]of Object.entries(n.attributes))i.setAttribute(c,h);i.setIndex(n.index);const s=()=>new ps(new Float32Array(t*4),4).setUsage($o),[a,o]=[s(),n.attributes.gear?s():null];this.tint&&a.array.set(this.tint.array),this.run&&o&&o.array.set(this.run.array),i.setAttribute("tint",a),o&&i.setAttribute("run",o);const l=new He(i,this.shape.material,t);l.instanceMatrix.setUsage($o),e&&l.instanceMatrix.array.set(e.instanceMatrix.array),l.frustumCulled=!1,l.castShadow=this.shadow&&this.shape.detail<2&&this.shape.part!=="gear",l.receiveShadow=!0,e&&this.drop(e),this.scene.add(l),this.mesh=l,this.tint=a,this.run=o,this.room=t}add(t,e,n,i){this.count===this.room&&this.grow(this.room*2);const s=this.count++;this.mesh.setMatrixAt(s,t),this.tint.setXYZW(s,e.x,e.y,e.z,n),this.run&&this.run.setXYZW(s,(i==null?void 0:i.x)??0,(i==null?void 0:i.y)??0,(i==null?void 0:i.z)??0,this.shape.link)}flush(){this.mesh.count=this.count,this.mesh.visible=this.count>0,this.count!==0&&(this.mesh.instanceMatrix.needsUpdate=!0,this.tint.needsUpdate=!0,this.run&&(this.run.needsUpdate=!0))}drop(t){this.scene.remove(t);for(const e of Object.keys(this.shape.geometry.attributes))t.geometry.deleteAttribute(e);t.geometry.setIndex(null),t.geometry.dispose(),t.dispose()}dispose(){this.drop(this.mesh)}}class D0{constructor(t){P(this,"near",new Map);P(this,"far",new Map);P(this,"frustum",new vr);P(this,"eye",new b);P(this,"perMetre",1);P(this,"m",new Pt);P(this,"t",new Pt);P(this,"b",new Pt);P(this,"sphere",new ai);P(this,"thrift",1);this.scene=t}begin(t,e){for(const n of this.all())n.count=0;this.frustum.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),this.eye.setFromMatrixPosition(t.matrixWorld),this.perMetre=e/(2*Math.tan(t.fov*Math.PI/360))}sees(t,e){return this.sphere.set(t,e),this.frustum.intersectsSphere(this.sphere)}size(t,e){return e*2*this.perMetre/Math.max(1,t.distanceTo(this.eye))}all(){return[...this.near.values(),...this.far.values()]}batch(t,e){const n=e.distanceToSquared(this.eye)<P0**2,i=n?this.near:this.far;let s=i.get(t.geometry);return s||i.set(t.geometry,s=new L0(this.scene,t,n)),s}detail(t,e,n,i){const s=e/this.thrift,a=t.shapes.some(o=>o.detail===1);return s>=(a?n:Math.min(n,58))?0:a&&s>=i?1:t.shapes.some(o=>o.detail===2)?2:a?1:0}put(t,e,n,i,s=210,a=20){var h;const o=this.sphere.center.setFromMatrixPosition(e),l=Math.max(t.radius,t.height)*n;if(this.sphere.radius=l*1.3+2,!this.frustum.intersectsSphere(this.sphere))return!1;const c=this.detail(t,this.size(o,l),s,a);for(const u of t.shapes){if(u.detail!==c)continue;let d=e;if(u.part==="turret"||u.part==="barrel"){const p=((h=t.shapes.find(g=>g.detail===c&&g.part==="turret"))==null?void 0:h.at)??u.at;this.t.makeRotationY(i.turret??0).setPosition(p),i.loose&&this.t.premultiply(i.loose),d=this.m.multiplyMatrices(e,this.t),u.part==="barrel"&&(this.b.makeRotationZ(i.barrel??0).setPosition(u.at.x-(i.kick??0),u.at.y,u.at.z),d=this.m.multiply(this.b))}else u.part!=="hull"&&(this.b.makeTranslation(u.at),d=this.m.multiplyMatrices(e,this.b));this.batch(u,o).add(d,i.tint,i.burnt??0,i.run??null)}return!0}man(t,e,n,i,s=1,a="idle"){const o=this.sphere.center.setFromMatrixPosition(n);if(this.sphere.radius=2*s,!this.frustum.intersectsSphere(this.sphere))return;const l=this.size(o,s)/this.thrift>110?0:1,c=t.shapes.find(h=>h.part===e&&h.detail===l)??t.shapes.find(h=>h.part===a&&h.detail===l);c&&this.batch(c,o).add(n,i,0,null)}end(){for(const t of this.all())t.flush()}dispose(){for(const t of this.all())t.dispose();this.near.clear(),this.far.clear()}}const oe=6,rt=r=>r/oe,Nt=(r,t,e)=>Math.max(t,Math.min(e,r)),Ui=(r,t,e)=>r+(t-r)*e,dn=(r,t,e)=>{const n=Nt((r-t)/(e-t),0,1);return n*n*(3-2*n)},Be=r=>Math.atan2(Math.sin(r),Math.cos(r)),I0=(r,t,e)=>r+Nt(Be(t-r),-e,e),it=(r,t)=>r+(t-r)*Math.random(),ae=1.15,es=1.55,aa=.43,$n=.55,U0=1.95,uo=.6,N0=.18,Jl=5e3,Ql=8,tc=[[0,-1],[1,0],[0,1],[-1,0]],En={map:{value:null},size:{value:new Ut(1,1)},tile:{value:1},any:{value:0}},vh=4,xh=`uniform sampler2D holeMap;uniform vec2 holeSize;uniform float holeTile,holeAny;
  float cross_(vec2 l,vec4 a){vec2 u=vec2(abs(l.x)-${ae.toFixed(2)},max(-a.x-l.y,l.y-a.z)),v=vec2(max(-a.w-l.x,l.x-a.y),abs(l.y)-${ae.toFixed(2)});
    return min(length(max(u,0.))+min(max(u.x,u.y),0.),length(max(v,0.))+min(max(v.x,v.y),0.));}
  float trenchAt(vec2 p){float far=9.;if(holeAny<.5)return far;vec2 t=floor(p/holeTile);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=t+vec2(i,j);if(q.x<0.||q.y<0.||q.x>=holeSize.x||q.y>=holeSize.y)continue;
      vec4 a=texture2D(holeMap,(q+.5)/holeSize)*${vh.toFixed(1)};if(a.x+a.y>0.)far=min(far,cross_(p-(q+.5)*holeTile,a));}
    return far;}`,Mh="float dug=trenchAt(vAt.xz);if(dug<0.)discard;",F0="c=mix(c,vec3(.2,.115,.055)*grain,(1.-smoothstep(.55,1.5+e1.g*2.4,dug))*.8);";function yh(r){r.holeMap=En.map,r.holeSize=En.size,r.holeTile=En.tile,r.holeAny=En.any}class O0{constructor(t,e,n){P(this,"at",new Map);P(this,"ts");P(this,"wide");P(this,"picture");P(this,"wood");P(this,"floor");P(this,"bags");P(this,"key","");this.land=e;const{map:i}=n.state;this.ts=rt(i.tileSize),this.wide=i.width,this.picture=new oh(new Uint8Array(i.width*i.height*4),i.width,i.height),this.picture.magFilter=this.picture.minFilter=Ve,this.picture.needsUpdate=!0,En.map.value=this.picture,En.size.value.set(i.width,i.height),En.tile.value=this.ts,En.any.value=0,this.wood=new fe(new ge,new Le({map:nc(!1)})),this.floor=new fe(new ge,new Le({map:nc(!0)})),this.bags=new He(k0(),new Le({color:"#b39b6b"}),Jl),this.bags.count=0;for(const s of[this.wood,this.floor,this.bags])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.visible=!1,t.add(s)}update(t){const{state:e}=t,n=t.getVisionTeam(),i=e.trenches.filter(o=>o.progress>0&&(t.isFullVisionActive()||t.canShareVision(n,o.team)||o.known>>n&1)),s=o=>o.progress>=1?1:Math.ceil(o.progress*Ql)/(Ql+1),a=i.map(o=>`${o.id}:${s(o)}`).join();if(a!==this.key){this.key=a,this.at.clear();for(const o of i)this.at.set(o.ty*this.wide+o.tx,{t:o,reach:[ae,ae,ae,ae],joined:[!1,!1,!1,!1],dug:s(o)});for(const o of this.at.values()){for(const[c,[h,u]]of tc.entries())o.joined[c]=!!this.at.get((o.t.ty+u)*this.wide+o.t.tx+h);const l=o.joined.filter(Boolean).length;for(let c=0;c<4;c++)o.joined[c]?o.reach[c]=this.ts/2:(l===0?c%2===1:l===1&&o.joined[(c+2)%4])&&(o.reach[c]=U0)}this.cutOut(),this.build()}}cutOut(){const t=this.picture.image.data;t.fill(0);for(const[e,n]of this.at)for(let i=0;i<4;i++)t[e*4+i]=Math.round(n.reach[i]/vh*255);this.picture.needsUpdate=!0,En.any.value=this.at.size?1:0}build(){const t=new ec,e=new ec,n=new me;let i=0;for(const{t:s,reach:a,joined:o,dug:l}of this.at.values()){const[c,h]=[(s.tx+.5)*this.ts,(s.ty+.5)*this.ts],u=es*l,d=l===1?aa:0,p=(m,f,M)=>this.land.height(c+m,h+f)-M,g=(m,f,M,w,x)=>{const R=[[m,f],[m,w],[M,w],[M,f]].map(([C,D])=>[c+C,p(C,D,u),h+D]),T=[[m,f],[m,w],[M,w],[M,f]].map(([C,D])=>x?[C,D]:[D,C]);e.add(R,[0,1,0],T)};g(-ae,-ae,ae,ae,!(o[0]||o[2]));const _=(m,f,M,w,x,R)=>{const T=Math.hypot(M-m,w-f);if(T<.05)return;const C=(I,F,B)=>{const[G,Y]=[x*I,R*I],z=[m+G,f+Y,M+G,w+Y],nt=[[c+z[0],p(z[0],z[1],F),h+z[1]],[c+z[2],p(z[2],z[3],F),h+z[3]],[c+z[2],p(z[2],z[3],B),h+z[3]],[c+z[0],p(z[0],z[1],B),h+z[1]]];t.add(nt,[x,0,R],[[0,0],[T,0],[T,F-B],[0,F-B]])};if(C(0,u,-.06),d){C($n,u,u-d);const I=[[m,f],[M,w],[M+x*$n,w+R*$n],[m+x*$n,f+R*$n]];e.add(I.map(([F,B])=>[c+F,p(F,B,u-d),h+B]),[0,1,0],[[0,0],[T,0],[T,$n],[0,$n]])}const[D,E]=[(M-m)/T,(w-f)/T],y=Math.max(1,Math.round(T/uo));for(let I=0;I<(l===1?2:1);I++)for(let F=0;F<y+I&&i<Jl;F++){const B=cr(s.id*31+F*7+I*3+m*5+f*11+x*2),G=Nt((F+.5-I*.5)*(T/y),.12,T-.12),[Y,z]=[m+D*G-x*(.2+B*.05),f+E*G-R*(.2+B*.05)];n.position.set(c+Y,p(Y,z,-.08-I*N0),h+z),n.rotation.set(0,Math.atan2(-E,D)+(B-.5)*.22,(B-.5)*.12),n.scale.set(T/y/uo*(.97+B*.08),1,.95+B*.15),n.updateMatrix(),this.bags.setMatrixAt(i++,n.matrix)}};for(const[m,[f,M]]of tc.entries()){const w=a[m],[x,R]=[Math.abs(M),Math.abs(f)];if(w>ae){const[T,C]=[ae,w];g(Math.min(f*T,f*C)-x*ae,Math.min(M*T,M*C)-R*ae,Math.max(f*T,f*C)+x*ae,Math.max(M*T,M*C)+R*ae,f!==0);for(const D of[1,-1]){const[E,y]=[x*ae*D,R*ae*D];_(f*T+E,M*T+y,f*C+E,M*C+y,-x*D,-R*D)}}o[m]||_(f*w-x*ae,M*w-R*ae,f*w+x*ae,M*w+R*ae,-f,-M)}}for(const[s,a]of[[this.wood,t],[this.floor,e]])s.geometry.dispose(),s.geometry=a.make(),s.visible=i>0;this.bags.count=i,this.bags.visible=i>0,this.bags.instanceMatrix.needsUpdate=!0}section(t,e){if(this.at.size===0)return null;const[n,i]=[Math.floor(t/this.ts),Math.floor(e/this.ts)],s=this.at.get(i*this.wide+n);return s?{s,lx:t-(n+.5)*this.ts,lz:e-(i+.5)*this.ts}:null}depth(t,e){const n=this.section(t,e);if(!n)return 0;const{lx:i,lz:s,s:{reach:[a,o,l,c],dug:h}}=n;return Math.abs(i)<ae&&s>-a&&s<l||Math.abs(s)<ae&&i>-c&&i<o?es*h:0}place(t,e,n,i,s,a){const o=this.section(t,e);if(!o||o.s.dug<1||this.depth(t,e)===0)return null;const{joined:l}=o.s,c=(l[0]||l[2])&&!(l[1]||l[3]),[h,u]=[t-o.lx,e-o.lz],[d,p]=[Math.cos(n),-Math.sin(n)];if(i)return a.set(t+(c?0:s*.45),e+(c?s*.45:0),es,0);const g=ae-.42,_=m=>(Math.abs(m)<.12?1:Math.sign(m))*g;return c?a.set(h+_(d),u+Nt(o.lz,-.9,.9)+s*.72,es-aa,1):a.set(h+Nt(o.lx,-.9,.9)+s*.72,u+_(p),es-aa,1)}}class ec{constructor(){P(this,"places",[]);P(this,"normals",[]);P(this,"uvs",[]);P(this,"index",[])}add(t,e,n){const i=this.places.length/3;for(let l=0;l<4;l++)this.places.push(...t[l]),this.normals.push(...e),this.uvs.push(n[l][0]/2,n[l][1]/2);const[s,a]=[t[1],t[2]].map(l=>l.map((c,h)=>c-t[0][h])),o=(s[1]*a[2]-s[2]*a[1])*e[0]+(s[2]*a[0]-s[0]*a[2])*e[1]+(s[0]*a[1]-s[1]*a[0])*e[2];this.index.push(...o>0?[i,i+1,i+2,i,i+2,i+3]:[i,i+2,i+1,i,i+3,i+2])}make(){const t=new ge;return t.setAttribute("position",new Kt(this.places,3)),t.setAttribute("normal",new Kt(this.normals,3)),t.setAttribute("uv",new Kt(this.uvs,2)),t.setIndex(this.index),t}}function cr(r){const t=Math.sin(r*12.9898)*43758.5453;return t-Math.floor(t)}function k0(){const r=new Fe(1,1,1,3,2,2),t=r.attributes.position;for(let e=0;e<t.count;e++){const[n,i,s]=[t.getX(e)*2,t.getY(e)*2,t.getZ(e)*2],a=(Math.abs(n)**4+Math.abs(i)**4+Math.abs(s)**4)**.25||1;t.setXYZ(e,n/a*(uo+.03)/2,i/a*.23/2,s/a*.38/2)}return r.computeVertexNormals(),r}function nc(r){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle=r?"#4a3522":"#2c1e12",e.fillRect(0,0,256,256);const n=r?11:12,i=256/n;for(let a=0;a<n;a++){const o=.25+.5*cr(a*3+(r?50:1)),l=r?7:1.5;e.fillStyle=`hsl(${27+o*8} ${28+o*12}% ${(r?27:25)+o*13}%)`,e.fillRect(a*i+l/2,0,i-l,256);for(let c=0;c<9;c++)e.fillStyle=`rgba(20,12,6,${.05+.12*cr(a*17+c)})`,e.fillRect(a*i+l/2+cr(a*5+c*13)*(i-l-2),0,1.2,256)}if(!r)for(const a of[18,146])e.fillStyle="#1d130b",e.fillRect(a-2,0,22,256),e.fillStyle="#5d4329",e.fillRect(a,0,16,256);const s=new ri(t);return s.colorSpace=Me,s.wrapS=s.wrapT=os,s.anisotropy=4,s}const ic={clear:{haze:"#d3c3a2",middle:[.36,.52,.7],top:[.11,.26,.52],clouds:.6,cloud:[.95,.92,.86],sunAt:[-.62,.95,-.5],sun:"#fff0d2",sunlight:3.5,above:"#cfdcf0",below:"#a08458",daylight:2,density:.0021,pictures:"#ffffff",ground:[1,1,1],rain:!1},dusk:{haze:"#d8925c",middle:[.42,.27,.32],top:[.07,.08,.2],clouds:.75,cloud:[.95,.42,.2],sunAt:[-.86,.27,-.42],sun:"#ff9d4d",sunlight:3.3,above:"#8f8fc0",below:"#8a5638",daylight:1.15,density:.0025,pictures:"#c98d6a",ground:[1,1,1],rain:!1},monsoon:{haze:"#7f8a90",middle:[.17,.2,.23],top:[.08,.1,.12],clouds:1,cloud:[.2,.225,.25],sunAt:[-.62,.95,-.5],sun:"#dbe4ee",sunlight:.75,above:"#aebbc8",below:"#5f584c",daylight:1.75,density:.0042,pictures:"#87918f",ground:[.6,.59,.6],rain:!0}},yr=new Lt,Po=new b,$e={middle:new Lt,top:new Lt,cloud:new Lt,clouds:{value:0},pictures:new Lt,ground:new Lt(1,1,1)},oa=2600,B0=new b(34,18,34);class z0{constructor(t,e,n){P(this,"density",.0021);P(this,"rains",!1);P(this,"rain",null);P(this,"flash",new Gd("#cfe0ff",0));P(this,"nextFlash",9);const i=ic[t]??ic.clear;yr.set(i.haze),Po.set(...i.sunAt).normalize(),$e.middle.setRGB(...i.middle),$e.top.setRGB(...i.top),$e.cloud.setRGB(...i.cloud),$e.clouds.value=i.clouds,$e.pictures.set(i.pictures),$e.ground.setRGB(...i.ground),this.density=i.density,this.rains=i.rain,n.color.set(i.sun),n.intensity=i.sunlight,n.castShadow=!i.rain,e.add(new Bd(i.above,i.below,i.daylight)),i.rain&&e.add(this.flash,this.rain=H0())}frame(t,e,n){const{rain:i,flash:s}=this;if(!i)return!1;const a=i.material.uniforms;return a.t.value=(a.t.value+t)%3600,a.eye.value.setFromMatrixPosition(e.matrixWorld),a.roof.value=n,s.intensity*=Math.exp(-t*7),(this.nextFlash-=t)>0?!1:(this.nextFlash=14+Math.random()*26,matchMedia("(prefers-reduced-motion: reduce)").matches||(s.intensity=1.4),!0)}}function H0(){const r=new ge,t=new Float32Array(oa*6),e=new Float32Array(oa*2);for(let s=0;s<oa;s++){const a=[Math.random(),Math.random(),Math.random()];t.set([...a,...a],s*6),e[s*2+1]=1}r.setAttribute("position",new Kt(t,3)),r.setAttribute("end",new Kt(e,1));const n=new on({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},eye:{value:new b},box:{value:B0},roof:{value:0}},vertexShader:`attribute float end;uniform float t,roof;uniform vec3 eye,box;varying float a;
      void main(){float quick=15.+5.*fract(position.x*37.);vec3 fall=vec3(-2.6,-quick,1.2);
        vec3 p=mod(position*box+fall*t-eye,box)-box*.5;float far=length(p.xz);
        a=(far<roof?0.:1.)*smoothstep(17.,9.,far)*(end>.5?0.:.55);
        gl_Position=projectionMatrix*viewMatrix*vec4(eye+p-fall*end*.034,1.);}`,fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.78,.85,.92,a);}"}),i=new Dd(r,n);return i.frustumCulled=!1,i.renderOrder=4,i}const V0=new Yt(1,1,1,0),Sh=(r,t,e=0)=>{const n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),l=a*a*(3-2*a),c=(h,u)=>Ma(h,u,e)/4294967296;return Ui(Ui(c(n,i),c(n+1,i),o),Ui(c(n,i+1),c(n+1,i+1),o),l)},js=(r,t,e=4)=>{let n=0,i=.5;for(let s=0;s<e;s++)n+=i*Sh(r,t,s),r=r*2.03+17,t=t*2.03+5,i*=.5;return n};class wh{constructor(t,e,n,i,s,a){P(this,"mesh");P(this,"at");P(this,"look");P(this,"count",0);this.max=s;const o=new Wd,l=new en(1,1);a&&l.translate(0,.5,0),o.index=l.index,o.setAttribute("position",l.attributes.position),o.setAttribute("uv",l.attributes.uv),this.at=new ps(new Float32Array(s*3),3),this.look=new ps(new Float32Array(s*4),4),o.setAttribute("at",this.at),o.setAttribute("look",this.look),o.instanceCount=0,this.mesh=new fe(o,new on({transparent:!a,depthWrite:a,side:ze,uniforms:{map:{value:e},grid:{value:new Ut(n,i)},haze:{value:yr},den:{value:.002},tone:{value:new Lt(1,1,1)},day:{value:a?$e.pictures:new Lt(1,1,1)}},vertexShader:`attribute vec3 at;attribute vec4 look;uniform vec2 grid;varying vec2 u;varying float a,f;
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
          }`})),this.mesh.frustumCulled=!1,a||(this.mesh.renderOrder=2),t.add(this.mesh)}put(t,e,n,i,s,a,o){this.count>=this.max||(this.at.setXYZ(this.count,t,e,n),this.look.setXYZW(this.count++,i,s,a,o))}flush(){this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.at.needsUpdate=!0,this.look.needsUpdate=!0}}const sc={acacia:[["acacia0",5.87],["acacia1",5.36]],datepalm:[["palm0",4.88]],poplar:[["poplar0",7.7]],bush:[["bush0",3.29],["bush1",3.57]],tuft:[["tuft0",2.6]]},G0={qala:1,dome:1,stone:2,mud:2,well:1,wheelwell:1,haystacks:2,cart:1},rc=7.4/oe,la=420,Dn=32;class W0{constructor(t,e,n){P(this,"width");P(this,"depth");P(this,"inRock");P(this,"scenery");P(this,"group",new Pi);P(this,"homes",[]);P(this,"plants",[]);P(this,"boards",new Map);P(this,"ore",null);P(this,"oreLeft",-1);P(this,"planted","");P(this,"sky");P(this,"ts");P(this,"roads");this.scene=t,this.store=e,this.state=n;const{map:i}=n;this.ts=rt(i.tileSize),this.width=i.width*this.ts,this.depth=i.height*this.ts,this.inRock=Fh(i);const s=Oh(i);this.scenery=new kh(Bh(i,s,n.oilDerricks)),this.sky=this.paintSky(),t.add(this.group),this.roads=s.map(a=>a.map(o=>({x:rt(o.x),z:rt(o.y)})))}rockAt(t,e){const{width:n,height:i}=this.state.map,s=Nt(t/this.ts-.5,0,n-1.001),a=Nt(e/this.ts-.5,0,i-1.001),o=Math.floor(s),l=Math.floor(a),c=(h,u)=>this.inRock[u*n+h];return Ui(Ui(c(o,l),c(o+1,l),s-o),Ui(c(o,l+1),c(o+1,l+1),s-o),a-l)}get props(){return this.scenery.props}height(t,e){let n=1.5*js(t/61+20,e/61+20,3)+.16*Sh(t/6,e/6,7);const i=this.rockAt(t,e);if(i>.02){const a=i<1?i*(1.6-.6*i):1+(i-1)*.62,o=Math.abs(js(t/13+3,e/13+9,3)-.44)*2.6;n+=6.6*a*(.52+.95*Nt(o,0,1))}const s=Math.max(-t,t-this.width,-e,e-this.depth,0);if(s>0){const a=1-Math.abs(js(t/95+31,e/95+7)-.47)*3.4;n+=dn(s,8,130)*(7+34*Math.max(0,a))*(.5+.9*dn(s,60,380))}return n}slope(t,e,n,i=1.6){return n.set(this.height(t-i,e)-this.height(t+i,e),2*i,this.height(t,e-i)-this.height(t,e+i)).normalize()}closed(t,e){const{map:n}=this.state,i=Math.floor(t/this.ts),s=Math.floor(e/this.ts);if(i<1||s<1||i>=n.width-1||s>=n.height-1)return!0;const a=n.tiles[s*n.width+i];return a==="rock"||a==="water"}async build(){const[t,e]=await Promise.all([this.store.texture("tex/earth.webp"),this.store.texture("tex/grass.webp")]);for(const i of[t,e])i.wrapS=i.wrapT=os,i.anisotropy=8;const n=this.groundMaterial(t,e);this.layGround(n),this.layCountry(n),await Promise.all([this.plant(),this.layFields(),...this.build3D()]),this.layOre()}soil(t,e,n,i,s){const{map:a}=this.state;Nt(Math.floor(t/this.ts),0,a.width-1),Nt(Math.floor(e/this.ts),0,a.height-1);const o=t>=0&&e>=0&&t<=this.width&&e<=this.depth,l=h=>{let u=0;const d=t/this.ts-.5,p=e/this.ts-.5,g=Math.floor(d),_=Math.floor(p);for(const[m,f,M]of[[g,_,(1-d+g)*(1-p+_)],[g+1,_,(d-g)*(1-p+_)],[g,_+1,(1-d+g)*(p-_)],[g+1,_+1,(d-g)*(p-_)]])a.tiles[Nt(f,0,a.height-1)*a.width+Nt(m,0,a.width-1)]===h&&(u+=M);return u};return[o?n[Math.round(e/s)*i+Math.round(t/s)]:0,o?l("ore"):0,o?l("grass"):0,js(t/24+50,e/24+50)]}layGround(t){const e=this.ts/2,n=Math.round(this.width/e)+1,i=Math.round(this.depth/e)+1,s=new Float32Array(n*i);for(const a of this.roads)for(const o of a)for(let l=Math.floor((o.z-5)/e);l<=(o.z+5)/e+1;l++)for(let c=Math.floor((o.x-5)/e);c<=(o.x+5)/e+1;c++){if(c<0||l<0||c>=n||l>=i)continue;const h=1-dn(Math.hypot(c*e-o.x,l*e-o.z),1.6,4.6);h>s[l*n+c]&&(s[l*n+c]=h)}for(let a=0;a<i-1;a+=Dn)for(let o=0;o<n-1;o+=Dn){const l=Math.min(Dn,n-1-o),c=Math.min(Dn,i-1-a);this.patch(o,a,l,c,e,t,(h,u)=>this.soil(h,u,s,n,e),0)}}layCountry(t){const n=-Math.ceil(la/11),[i,s]=[Math.ceil((this.width+la)/11),Math.ceil((this.depth+la)/11)],a=(l,c)=>l*11>=0&&c*11>=0&&(l+1)*11<=this.width&&(c+1)*11<=this.depth,o=new Float32Array(1);for(let l=n;l<s;l+=Dn)for(let c=n;c<i;c+=Dn)this.patch(c,l,Math.min(Dn,i-c),Math.min(Dn,s-l),11,t,(h,u)=>this.soil(h<0||u<0?h:h+this.width*2,u,o,1,11),1,a)}patch(t,e,n,i,s,a,o,l,c){const h=[],u=[],d=[],p=[],g=new b;for(let f=0;f<=i;f++)for(let M=0;M<=n;M++){const w=(t+M)*s,x=(e+f)*s,R=w>.1&&x>.1&&w<this.width-.1&&x<this.depth-.1;h.push(w,this.height(w,x)-(l?R?1.2:.05:0),x),this.slope(w,x,g,l?5:1.4),u.push(g.x,g.y,g.z),d.push(...o(w,x))}for(let f=0;f<i;f++)for(let M=0;M<n;M++){if(c!=null&&c(t+M,e+f))continue;const w=f*(n+1)+M;p.push(w,w+n+1,w+1,w+1,w+n+1,w+n+2)}if(p.length===0)return;const _=new ge;_.setAttribute("position",new Kt(h,3)),_.setAttribute("normal",new Kt(u,3)),_.setAttribute("soil",new Kt(d,4)),_.setIndex(p);const m=new fe(_,a);m.receiveShadow=!0,this.group.add(m)}groundMaterial(t,e){const n=new Le;return n.onBeforeCompile=i=>{yh(i.uniforms),i.uniforms.earthMap={value:t},i.uniforms.grassMap={value:e},i.vertexShader=`attribute vec4 soil;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSoil=soil;vAt=position;vUp=normal;`),i.fragmentShader=`uniform sampler2D earthMap,grassMap;varying vec4 vSoil;varying vec3 vAt;varying vec3 vUp;
${xh}
`+i.fragmentShader.replace("#include <color_fragment>",`${Mh}vec2 p=vAt.xz;mat2 r=mat2(.8,.6,-.6,.8);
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
           ${F0}
           diffuseColor.rgb=c*clamp(.72+.28*big,.75,1.2)*vec3(${$e.ground.toArray().map(s=>s.toFixed(3)).join(",")});`)},n.customProgramCacheKey=()=>`ra-ground${$e.ground.getHexString()}`,n}paintSky(){const t=new on({side:Oe,depthWrite:!1,fog:!1,uniforms:{h:{value:yr},s:{value:Po},t:{value:0},middle:{value:$e.middle},top:{value:$e.top},cloud:{value:$e.cloud},clouds:$e.clouds},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 h,s,middle,top,cloud;uniform float t,clouds;
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 q=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);}
        float fb(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=w*n(p);p=p*2.07+9.;w*=.5;}return a;}
        void main(){vec3 v=normalize(d);float y=max(v.y,0.);
          vec3 c=mix(h,mix(middle,top,smoothstep(.15,.8,y)),smoothstep(0.,.30,y));
          vec2 p=v.xz/(y+.12);float k=smoothstep(1.15-clouds,1.45-clouds,fb(p*.7+t));c=mix(c,cloud*(.82+.25*fb(p*2.1)),k*clouds*smoothstep(.02,.2,y));
          float g=max(dot(v,s),0.);c+=vec3(1.,.85,.6)*(pow(g,900.)*3.+pow(g,14.)*.16)*step(clouds,.9);gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}),e=new fe(new _s(1400,32,20),t);return e.renderOrder=-2,e.frustumCulled=!1,e.onBeforeRender=(n,i,s)=>{e.position.setFromMatrixPosition(s.matrixWorld),e.updateMatrixWorld()},this.scene.add(e),t}async plant(){const t=new Map;for(const e of this.scenery.props){const n=e.stands,i=n&&sc[n.kind];if(!n||!i)continue;const[s]=i[n.variant%i.length];t.set(s,[...t.get(s)??[],e])}await Promise.all([...t].map(async([e,n])=>{const i=await this.store.texture(`tex/${e}.webp`);i.anisotropy=8;const s=new wh(this.scene,i,1,1,n.length,!0);e==="tuft0"&&s.mesh.material.uniforms.tone.value.set(1.05,.9,.62),this.boards.set(e,s);for(const a of n){const o=a.stands,l=sc[o.kind].find(([d])=>d===e)[1],[c,h]=[rt(o.x),rt(o.y)],u=Ma(o.x|0,o.y|0,77)/4294967296;this.plants.push({prop:a,b:s,x:c,y:this.height(c,h)-.08,z:h,size:l*o.size*rc,tone:.84+u*.3,turn:u>.5?1:-1})}}))}build3D(){const t=new Set;for(const e of this.scenery.props){const n=e.stands,i=n&&G0[n.kind];if(!n||!i)continue;const s=`p_${n.kind}${n.variant%i}`;t.add(s);const[a,o]=[rt(n.x),rt(n.y)],l=n.size*rc;this.homes.push({prop:e,model:s,scale:l,at:new Pt().makeScale(l,l,l).setPosition(a,this.height(a,o)+.02,o)})}return[...t].map(e=>this.store.load(e))}async layFields(){if(this.scenery.fields.length===0)return;const t=await this.store.texture(`../terrain/${this.scenery.fields[0].sheet}.webp`),{width:e,height:n}=t.image;t.anisotropy=8;const i=new Le({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4});for(const s of this.scenery.fields){const[a,o]=[rt(s.w),rt(s.h)],l=new en(a,o,14,9);l.rotateX(-Math.PI/2),l.translate(rt(s.x),0,rt(s.y));const c=l.attributes.position,h=l.attributes.uv;for(let d=0;d<c.count;d++)c.setY(d,this.height(c.getX(d),c.getZ(d))+.1),h.setXY(d,(s.frame.x+h.getX(d)*s.frame.w)/e,1-(s.frame.y+(1-h.getY(d))*s.frame.h)/n);l.computeVertexNormals();const u=new fe(l,i);u.receiveShadow=!0,u.renderOrder=1,u.userData.prop=s,this.group.add(u)}}layOre(){const{map:t}=this.state,e=t.tiles.reduce((s,a)=>s+(a==="ore"?1:0),0);if(e===0)return;const n=new Ao(.5,0),i=new He(n,new Le({flatShading:!0}),e*9);i.receiveShadow=!0,i.castShadow=!0,i.frustumCulled=!1,this.scene.add(i),this.ore=i}refreshOre(){const{ore:t}=this;if(!t)return;const{map:e}=this.state;let n=0;for(let o=0;o<e.oreAmount.length;o++)n+=Math.ceil(e.oreAmount[o]/120);if(n===this.oreLeft)return;this.oreLeft=n;const i=new me,s=new Lt;let a=0;for(let o=0;o<e.height;o++)for(let l=0;l<e.width;l++){const c=o*e.width+l;if(e.tiles[c]!=="ore"||e.oreAmount[c]<=0)continue;const h=Nt(Math.ceil(e.oreAmount[c]/90),2,9);for(let u=0;u<h;u++){const d=m=>Ma(l*9+u,o,m)/4294967296,p=(l+d(1))*this.ts,g=(o+d(2))*this.ts,_=.35+d(3)**2*1.15;i.position.set(p,this.height(p,g)+_*.12,g),i.rotation.set(d(4)*6,d(5)*6,d(6)*6),i.scale.set(_,_*.75,_*.9),i.updateMatrix(),t.setMatrixAt(a,i.matrix),d(7)<.55?s.setRGB(.95,.56,.07):s.setRGB(.24,.15,.08),t.setColorAt(a++,s)}}t.count=a,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}frame(t,e){this.sky.uniforms.t.value+=2e-5,this.scenery.update(this.state,2);let n=0;for(const s of this.plants)this.scenery.visibility(s.prop)<1&&(n+=1+Math.round(this.scenery.visibility(s.prop)*10));const i=`${n}:${this.plants.length}`;if(i!==this.planted){this.planted=i;for(const s of this.boards.values())s.count=0;for(const s of this.plants){const a=this.scenery.visibility(s.prop);a>0&&s.b.put(s.x,s.y,s.z,s.size*a,0,s.tone,s.turn)}for(const s of this.boards.values())s.flush();for(const s of this.group.children){const a=s.userData.prop;a&&(s.visible=this.scenery.visibility(a)>.5)}}for(const s of this.boards.values())s.mesh.material.uniforms.den.value=e;for(const s of this.homes){const a=this.scenery.visibility(s.prop)>.5&&this.store.get(s.model);a&&t.put(a,s.at,s.scale,{tint:V0},170,60)}this.refreshOre()}*obstacles(t,e,n){for(const i of this.homes){const s=i.at.elements;Math.abs(s[12]-t)>n||Math.abs(s[14]-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:s[12],z:s[14],r:i.prop.covers.length>1?5.2:1.8})}for(const i of this.plants)i.prop.small||Math.abs(i.x-t)>n||Math.abs(i.z-e)>n||this.scenery.visibility(i.prop)<.5||(yield{x:i.x,z:i.z,r:.6})}}function X0(r,t=128){const e=document.createElement("canvas");return e.width=e.height=t,r(e.getContext("2d"),t),e}const q0=(r,t)=>new Ke({map:r,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),ca={blast:[1.5,60],hit:[.9,60],muzzle:[.55,60],dust:[1.6,60],fire:[1.1,190]},ac=16,oc=700,ha=260,ns=90,ua=110,Y0=40;class $0{constructor(t,e){P(this,"boards");P(this,"live",[]);P(this,"bits",[]);P(this,"bitMesh");P(this,"spots");P(this,"spotCount",0);P(this,"beams");P(this,"heads");P(this,"shells");P(this,"streaks",[]);P(this,"fires",[]);P(this,"glow");P(this,"flash");P(this,"o",new me);P(this,"c",new Lt);P(this,"a",new b);P(this,"b",new b);P(this,"later",[]);P(this,"jolt",0);P(this,"eye",new b);this.scene=t,this.land=e;const n=a=>(a.count=0,a.frustumCulled=!1,t.add(a),a);this.bitMesh=n(new He(new Fe(1,1,1),new Le,ha)),this.bitMesh.castShadow=!0;const i=X0((a,o)=>{for(let l=0;l<90;l++){const c=it(0,6.28),h=Math.random()**.7*o*.31,u=it(5,20)*(1-h/60),[d,p]=[o/2+Math.cos(c)*h,o/2+Math.sin(c)*h],g=a.createRadialGradient(d,p,0,d,p,u);g.addColorStop(0,"rgba(24,18,12,.42)"),g.addColorStop(1,"rgba(24,18,12,0)"),a.fillStyle=g,a.fillRect(0,0,o,o)}});this.spots=n(new He(new bo(.5,18).rotateX(-Math.PI/2),q0(new ri(i),.9),ua)),this.spots.renderOrder=1,this.spots.material.onBeforeCompile=a=>{yh(a.uniforms),a.vertexShader=`varying vec3 vAt;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=(instanceMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`varying vec3 vAt;
${xh}
${a.fragmentShader.replace("#include <map_fragment>",`${Mh}
#include <map_fragment>`)}`};const s=new Ke({color:"#ffffff",transparent:!0,opacity:.8,depthWrite:!1,blending:hr,fog:!1});this.beams=n(new He(new gs(1,.25,1,6,1,!0).rotateX(Math.PI/2),s,ns)),this.heads=n(new He(new _s(1,8,6),new Ke({color:"#ffffff",fog:!1}),ns)),this.shells=n(new He(new Fe(.1,.1,2.4),new Ke({color:"#ffd98a",fog:!1}),ns)),this.glow=[0,1].map(()=>new El("#ff8a30",0,26,1.6)),this.flash=new El("#ffc27a",0,70,1.5),t.add(...this.glow,this.flash)}async build(t){const e=async(i,s,a,o)=>{const l=await t.texture(`tex/${i}.webp`);return[i,new wh(this.scene,l,s,a,o,!1)]},n=Object.keys(ca).map(i=>e(i,8,2,ca[i][1]));this.boards=Object.fromEntries(await Promise.all([...n,e("puffk",8,1,420),e("puffw",8,1,260)]))}film(t,e,n,i=1,s=0){this.live.length>=oc||this.live.push({kind:t,p:e.clone(),size:n,t:0,life:ca[t][0]*i,turn:s,film:!0,picture:0,grow:0,rise:0,strength:1,drift:null,far:0})}puff(t,e,n,i,s,a,o,l){if(this.live.length>=oc)return;const c=l??new b(it(-.3,.3)-.5,0,it(-.3,.3));this.live.push({kind:t,p:e.clone(),size:n,t:0,life:i,turn:it(-3,3),film:!1,picture:Math.floor(it(0,7.99)),grow:s,rise:a,strength:o,drift:c,far:0})}burn(t,e,n){this.fires.length<Y0&&this.fires.push({p:t.clone(),size:e,life:n,next:it(0,.3),smoke:it(0,.4),far:0})}light(t,e){e<this.flash.intensity||(this.flash.position.copy(t).y+=2,this.flash.intensity=e)}shake(t,e){this.jolt=Math.min(1,this.jolt+e*6/(12+t.distanceTo(this.eye)))}scatter(t,e,n,i){for(let s=0;s<e;s++){this.bits.length>=ha&&this.bits.shift();const a=it(0,6.28),o=it(.2,1);this.bits.push({p:t.clone(),v:new b(Math.cos(a)*o*n,it(.7,1.9)*n,Math.sin(a)*o*n),turn:it(0,6),spin:it(-9,9),size:i?new b(it(.08,.42),it(.03,.07),it(.07,.28)):new b(1,1,1).multiplyScalar(it(.08,.34)),t:it(4,9),kind:i?Math.random()<.4?"hot":"metal":"earth",smoke:0,rests:!1})}}spark(t){this.bits.length>=ha||this.bits.push({p:t.clone(),v:new b(it(-1,1),it(2.5,5.5),it(-1,1)),turn:0,spin:3,size:new b(.035,.035,.035),t:it(.5,1.1),kind:"spark",smoke:1,rests:!1})}scorch(t,e,n){const{o:i}=this;this.lay(i,t,e,.1),i.rotateY(it(0,6)),i.scale.set(n,1,n),i.updateMatrix(),this.spots.setMatrixAt(this.spotCount++%ua,i.matrix),this.spots.count=Math.min(this.spotCount,ua),this.spots.instanceMatrix.needsUpdate=!0}lay(t,e,n,i){t.position.set(e,this.land.height(e,n)+i,n),t.quaternion.setFromUnitVectors(this.a.set(0,1,0),this.land.slope(e,n,this.b))}burst(t,e){this.a.copy(t).y+=e?3.6:2.4,this.film("blast",this.a,e?15:10),this.a.copy(t).y+=.4,this.scatter(this.a,e?20:11,e?8:6.5,!1),this.scorch(t.x,t.z,e?9:it(4,6)),this.light(t,e?900:380),Math.random()<.3&&this.burn(t,it(1.4,2.4),it(5,12))}strike(t,e){this.film("hit",t,e),this.scatter(t,Math.round(e*1.3),6,!0),this.light(t,300)}destroy(t,e){const n=t.clone(),i=(l,c=0)=>new b(n.x+it(-c,c),n.y+l,n.z+it(-c,c)),s=n.distanceTo(this.eye)<160;this.film("hit",i(1.6),13),this.film("blast",i(4.4),23),this.scatter(i(1.6),s?52:20,11,!0),this.scatter(i(.4),s?16:8,8,!1);for(let l=0;l<(s?16:0);l++)this.spark(i(2,.8));this.scorch(n.x,n.z,14),this.light(n,1500),this.shake(n,3),e(n,2.4);for(let l=0;l<(s?12:6);l++){const c=l/(s?12:6)*6.28+it(-.2,.2);this.puff("puffw",i(.8),3.4,it(1.6,2.6),2.6,.5,.5,new b(Math.cos(c)*8,0,Math.sin(c)*8))}const a=(l,c)=>this.later.push({in:l,run:c});let o=it(.45,.7);for(let l=0;l<(s?3:1);l++,o+=it(.4,.9))a(o,()=>{this.film("blast",i(3.2,1.3),it(9,14)),this.scatter(i(1.8),14,9,!0);for(let c=0;c<7;c++)this.spark(i(2,.6));this.light(n,520),this.shake(n,1.5),e(n,1.1)});for(let l=0;s&&l<26;l++)a(.25+l*.1,()=>{const c=1-l/34;this.film("fire",i(2.2+c*1.2,.2),4.6*c,.55),this.film("fire",i(3.6+c*2.6,.3),3.6*c,.5),l%3===0&&this.spark(i(3))});for(let l=0;l<(s?14:6);l++)a(.5+l*.35,()=>this.puff("puffk",i(4.5,.8),it(4,6),it(6,9),2.4,it(3.4,5),.7))}frame(t,e,n,i,s){this.eye.setFromMatrixPosition(n.matrixWorld),this.jolt*=Math.exp(-t*3.2),this.flash.intensity*=Math.exp(-t*11),this.goOn(t*e),this.moveFires(t*e,i),this.moveBits(t*e),this.drawStreaks(t*e,n),this.drawSmoke(t*e,s)}goOn(t){if(!this.later.length)return;const e=this.later.filter(n=>(n.in-=t)<=0);if(e.length){this.later=this.later.filter(n=>n.in>0);for(const n of e)n.run()}}drawSmoke(t,e){const{live:n,boards:i}=this;for(const s of Object.values(i))s.count=0,s.mesh.material.uniforms.den.value=e;for(let s=n.length-1;s>=0;s--){const a=n[s];if(a.t+=t,a.t<a.life){a.far=a.p.distanceToSquared(this.eye);continue}n[s]=n[n.length-1],n.pop()}n.sort((s,a)=>a.far-s.far);for(const s of n){const a=s.t/s.life;if(s.film){i[s.kind].put(s.p.x,s.p.y,s.p.z,s.size,Math.min(ac-1,Math.floor(a**.75*ac)),1-dn(a,.75,1),s.turn);continue}s.drift&&s.p.addScaledVector(s.drift,t),s.p.y+=s.rise*t,i[s.kind].put(s.p.x,s.p.y,s.p.z,s.size*(1+s.grow*a),s.picture,s.strength*dn(a,0,.12)*(1-a)**1.2,s.turn+a*.6)}for(const s of Object.values(i))s.flush()}moveFires(t,e){const{fires:n}=this;for(let i=n.length-1;i>=0;i--)n[i].life-=t,n[i].far=n[i].p.distanceTo(this.eye),n[i].life<=0&&n.splice(i,1);n.sort((i,s)=>i.far-s.far);for(const[i,s]of n.entries()){const a=s.size*Nt(s.life/5,.35,1);i<16&&(s.next-=t)<0&&(s.next=i<5?.17:.34,this.a.set(s.p.x+it(-.3,.3)*a,s.p.y+a*.42,s.p.z+it(-.3,.3)*a),this.film("fire",this.a,a*it(.8,1.35),it(.7,1.1),it(-.15,.15)),i<4&&Math.random()<.3&&this.spark(this.a)),(s.smoke-=t)<0&&(s.smoke=i<10?.42:.8,this.a.set(s.p.x,s.p.y+a*1.1,s.p.z),this.puff("puffk",this.a,a*.75,it(5,8),3.4,2.4,.5))}for(const[i,s]of this.glow.entries()){const a=n[i];s.intensity=a?a.size*34*(.75+.25*Math.sin(e*17+i*2)*Math.sin(e*11.3)):0,a&&s.position.set(a.p.x,a.p.y+a.size*.6+.4,a.p.z)}}moveBits(t){const{bits:e,bitMesh:n,o:i,c:s}=this;let a=0;for(let o=e.length-1;o>=0;o--){const l=e[o];if((l.t-=t)<=0){e.splice(o,1);continue}if(!l.rests){l.v.y-=9.8*t,l.p.addScaledVector(l.v,t),l.turn+=l.spin*t;const c=this.land.height(l.p.x,l.p.z)+.06;l.p.y<c&&l.v.y<0&&(l.p.y=c,l.v.set(l.v.x*.5,l.v.y*-.3,l.v.z*.5),l.spin*=.5,l.rests=Math.abs(l.v.y)<.8),l.kind==="hot"&&(l.smoke-=t)<0&&(l.smoke=.09,this.puff("puffk",l.p,.55,1.4,2,.6,.5))}i.position.copy(l.p),i.rotation.set(l.turn,l.turn*.7,l.turn*.4),i.scale.copy(l.size).multiplyScalar(Math.min(1,l.t)),i.updateMatrix(),n.setMatrixAt(a,i.matrix),l.kind==="spark"?s.setRGB(6,2.6,.6):l.kind==="earth"?s.setRGB(.36,.25,.14):s.setRGB(.12,.11,.09),n.setColorAt(a++,s)}this.show(n,a)}show(t,e){t.count=e,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}pointOn(t,e,n){return n.lerpVectors(t.from,t.to,e),n.y+=Math.sin(e*Math.PI)*t.arc,n}drawStreaks(t,e){const{o:n,a:i,b:s,c:a}=this,o=u=>Nt(u*.0021*e.fov/60,.012,.3);let l=0,c=0,h=0;for(let u=this.streaks.length-1;u>=0;u--){const d=this.streaks[u];if(d.way>=1&&(d.after+=t)>(d.kind==="bullet"?.16:0)){this.streaks.splice(u,1);continue}const p=Math.max(1,d.from.distanceTo(d.to)),g=Math.min(1,d.way);if(this.pointOn(d,g,s),d.kind==="shell"){if(h>=ns)continue;this.pointOn(d,Math.min(1.02,g+.02),i),n.position.copy(s),n.lookAt(i),n.scale.setScalar(1),n.updateMatrix(),this.shells.setMatrixAt(h++,n.matrix);continue}if(l>=ns)continue;const _=1-d.after/.16;this.pointOn(d,Math.max(0,g-Math.min(.6,20/p)*(.5+.5*_)),i);const m=o(s.distanceTo(this.eye))*(.45+.55*_);n.position.addVectors(i,s).multiplyScalar(.5),n.lookAt(s),n.scale.set(m,m,Math.max(.05,i.distanceTo(s))),n.updateMatrix(),this.beams.setMatrixAt(l,n.matrix),this.beams.setColorAt(l++,a.set(d.own?"#ff7a1f":"#7dff5a").multiplyScalar(1.5*_)),!(g>=1)&&(n.position.copy(s),n.scale.setScalar(m*1.7),n.updateMatrix(),this.heads.setMatrixAt(c,n.matrix),this.heads.setColorAt(c++,a.set(d.own?"#fff0b0":"#d8ffc8")))}this.show(this.beams,l),this.show(this.heads,c),this.show(this.shells,h)}}const lc={sand:[176,150,108],grass:[128,128,78],rock:[104,76,54],ore:[214,158,46],water:[40,78,96],bridge:[120,110,96]},j0=.12;class K0{constructor(t){P(this,"ctx");P(this,"ground",document.createElement("canvas"));P(this,"wait",0);this.canvas=t,this.ctx=t.getContext("2d")}frameOf(t){const{width:e,height:n}=t.state.map,i=this.canvas.width/Math.max(e,n);return{k:i,left:(this.canvas.width-e*i)/2,top:(this.canvas.height-n*i)/2}}placeAt(t,e){const n=this.canvas.getBoundingClientRect(),{map:i}=e.state,{k:s,left:a,top:o}=this.frameOf(e),l=((t.clientX-n.left)/n.width*this.canvas.width-a)/s,c=((t.clientY-n.top)/n.height*this.canvas.height-o)/s;return l>0&&c>0&&l<i.width&&c<i.height?{x:l*i.tileSize,y:c*i.tileSize}:null}frame(t,e,n,i){if(zh(t).update(t),(this.wait-=i)>0)return;this.wait=j0;const{ctx:s,ground:a,canvas:o}=this,{map:l,players:c}=t.state;(a.width!==l.width||a.height!==l.height)&&(a.width=l.width,a.height=l.height);const h=a.getContext("2d"),u=h.createImageData(l.width,l.height),d=t.isFullVisionActive();for(let C=0;C<l.tiles.length;C++){const D=lc[l.tiles[C]]??lc.sand,E=d?1:[.08,.6,1][Hh(l,C)];for(let y=0;y<3;y++)u.data[C*4+y]=D[y]*E;u.data[C*4+3]=255}h.putImageData(u,0,0);const{k:p,left:g,top:_}=this.frameOf(t);s.clearRect(0,0,o.width,o.height),s.imageSmoothingEnabled=!1,s.drawImage(a,g,_,l.width*p,l.height*p);const m=p/l.tileSize,f=C=>{var D;return((D=c[C])==null?void 0:D.color)??"#cccccc"};for(const C of[...t.state.buildings.filter(D=>t.isBuildingInSight(D)),...t.getRememberedBuildings()])s.fillStyle=f(C.team),s.fillRect(g+C.tileX*p,_+C.tileY*p,C.tileW*p,C.tileH*p);for(const C of e.seen.values()){const D=C.man?5:8;s.fillStyle=C.unit.selected?"#ffffff":f(C.unit.team),s.fillRect(g+C.unit.x*m-D/2,_+C.unit.y*m-D/2,D,D)}s.save(),s.translate(g,_),Vh(s,t,p,p,13),s.restore();const[M,w]=[g+n.position.x*oe*m,_+n.position.z*oe*m],x=n.getWorldDirection(new b),R=Math.atan2(x.z,x.x),T=Math.atan(Math.tan(n.fov*Math.PI/360)*n.aspect);s.fillStyle="rgba(255,255,255,.22)",s.beginPath(),s.moveTo(M,w),s.arc(M,w,90,R-T,R+T),s.closePath(),s.fill(),s.fillStyle="#ffffff",s.strokeStyle="#10151d",s.lineWidth=3,s.beginPath(),s.arc(M,w,7,0,7),s.stroke(),s.fill()}}const Z0=4.5,J0=2;class Q0{constructor(){P(this,"ctx",null);P(this,"master");P(this,"muff");P(this,"noise");P(this,"clips",new Map);P(this,"sources",[]);P(this,"playing",0);P(this,"sirens",new Map);P(this,"sirenOut");P(this,"own");P(this,"other");P(this,"props");P(this,"chug");P(this,"bonnet");P(this,"motor");P(this,"rumble");P(this,"track");P(this,"wind");P(this,"crackle");P(this,"roar");P(this,"rain");P(this,"roof");P(this,"clank");P(this,"at",new b);P(this,"right",new b(1,0,0));P(this,"distant",2);const t=ci.openGround();if(!t)return;const{ctx:e}=t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=7;const i=e.createWaveShaper();i.curve=Float32Array.from({length:2049},(d,p)=>Math.tanh((p/1024-1)*1.6)*.96);const s=e.createGain();s.gain.value=.5,n.connect(s).connect(i).connect(t.out),this.master=e.createGain(),this.master.gain.value=.7,this.master.connect(n),this.muff=e.createBiquadFilter(),this.muff.type="lowpass",this.muff.frequency.value=9e3,this.muff.connect(this.master),this.sirenOut=e.createGain(),this.sirenOut.gain.value=Z0,this.sirenOut.connect(this.muff);const a=e.sampleRate*3;this.noise=e.createBuffer(1,a,e.sampleRate);const o=this.noise.getChannelData(0);for(let d=0;d<a;d++)o[d]=Math.random()*2-1;const l=e.createBuffer(1,a,e.sampleRate),c=l.getChannelData(0);for(let d=0;d<60;d++){const p=Math.floor(Math.random()*(a-900)),g=Math.random()**2;for(let _=0;_<700;_++)c[p+_]+=(Math.random()*2-1)*g*Math.exp(-_/90)}this.chug=this.beaten("lowpass",330,2.2),this.bonnet=this.beaten("bandpass",2300,1.6),this.motor=this.hum(this.noise,"bandpass",640,7,this.master),this.own=this.engine(),this.other=this.engine(),this.props=this.engine(),this.rumble=this.hum(this.noise,"lowpass",90,5,this.master),this.track=this.hum(this.noise,"bandpass",1500,1.2,this.master),this.wind=this.hum(this.noise,"bandpass",420,.5,this.master),this.crackle=this.hum(l,"highpass",500,.3,this.muff),this.roar=this.hum(this.noise,"lowpass",240,.5,this.muff),this.rain=this.hum(this.noise,"highpass",1700,.3,this.master),this.roof=this.hum(l,"bandpass",900,.8,this.master);const h=e.createOscillator();h.type="square",h.frequency.value=8;const u=e.createGain();u.gain.value=0,h.connect(u).connect(this.track.volume),h.start(),this.sources.push(h),this.clank={osc:h,volume:u.gain},this.loadClips()}beaten(t,e,n){const i=this.ctx,s=i.createGain();s.gain.value=.55,s.connect(this.master);const a=i.createOscillator(),o=i.createGain();return a.type="square",o.gain.value=.45,a.connect(o).connect(s.gain),a.start(),this.sources.push(a),{...this.hum(this.noise,t,e,n,s),beat:a.frequency}}hum(t,e,n,i,s){const a=this.ctx,o=a.createBufferSource(),l=a.createBiquadFilter(),c=a.createGain();return o.buffer=t,o.loop=!0,l.type=e,l.frequency.value=n,l.Q.value=i,c.gain.value=0,o.connect(l).connect(c).connect(s),o.start(),this.sources.push(o),{filter:l,volume:c.gain}}engine(){const t=this.ctx,e=t.createGain(),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=260,e.gain.value=0;const i=[[1,.5,"sawtooth"],[1.51,.22,"sawtooth"],[.5,.35,"square"]].map(([s,a,o])=>{const l=t.createOscillator(),c=t.createGain();return l.type=o,c.gain.value=a,l.connect(c).connect(n),l.start(),this.sources.push(l),{osc:l,part:s}});return n.connect(e).connect(this.master),{voices:i,filter:n,volume:e.gain}}async loadClips(){try{const t=await(await fetch("./view3d/sounds.json")).json();await Promise.all(Object.entries(t).map(async([e,n])=>{const i=await this.ctx.decodeAudioData(Uint8Array.from(atob(n),a=>a.charCodeAt(0)).buffer),s=e.slice(0,-1);this.clips.set(s,[...this.clips.get(s)??[],i])}))}catch{}}get on(){var t;return((t=this.ctx)==null?void 0:t.state)==="running"&&!ci.effectsOff}set(t,e,n=.12){t.setTargetAtTime(e,this.ctx.currentTime,n)}frame(t,e){if(this.at.copy(t.at),this.right.set(1,0,0).applyQuaternion(t.turn),!this.ctx||(this.set(this.master.gain,ci.effectsOff||t.quiet?0:.7,.05),!this.on))return;const n=Math.abs(t.speed),i=t.gas?1:0;this.set(this.muff.frequency,t.cabin?1300:14e3);const{feel:s}=t,a=s.tracks,o=(a?27+n*2.6+i*7:34+n%5*5+n*1.5+i*6)*s.pitch,l=1+it(-1,1)*((a?.07:.1)-Nt(n/14,0,1)*.05)*s.rough;for(const u of this.own.voices)this.set(u.osc.frequency,o*u.part*l,a?.07:.04);this.set(this.chug.beat,o*.5*l,.04),this.set(this.bonnet.beat,o*.25*l,.04),this.set(this.chug.volume,(a?.75+i*.55+n*.02:.5+i*.35+n*.012)*s.loud),this.set(this.chug.filter.frequency,((a?170:300)+n*22+i*(a?90:140))*(.4+s.pitch*.6)),this.set(this.bonnet.filter.frequency,s.knock),this.set(this.bonnet.volume,(a?.06+i*.06+n*.004:(.035+i*.03+n*.003)*(t.cabin?1.3:.8))*s.rattle),this.set(this.own.filter.frequency,(a?210:260)+n*34+i*160),this.set(this.own.volume,(a?.34:.17)*(1+i*.5)*s.loud),this.set(this.rumble.volume,(a?.8:.4)+n*.07);const c=a?Nt(n/8,0,1):0;if(this.set(this.track.volume,c*.13+(a?0:Nt(n/14,0,1)*.035)),this.set(this.clank.volume,c*.125),this.clank.osc.frequency.value=3+n*2.2,this.set(this.motor.volume,t.turning?.22:0,.05),this.set(this.wind.volume,(t.cabin?.012:.04)+n*(t.cabin?.002:.006),.4),t.other)for(const u of this.other.voices)this.set(u.osc.frequency,(25+t.other.speed*3)*u.part,.2);this.set(this.other.volume,t.other?.3/(1+(t.other.far/9)**1.6)*(t.cabin?.5:1):0,.2);const h=t.plane===null?0:1/(1+(t.plane/75)**2);for(const[u,d]of this.props.voices.entries())this.set(d.osc.frequency,74*d.part*(1+u*.006),.3);this.set(this.props.filter.frequency,240+h*700,.3),this.set(this.props.volume,h*(t.cabin?.13:.22),.4),this.set(this.crackle.volume,Math.min(.7,t.fire*.3),.3),this.set(this.roar.volume,Math.min(.35,t.fire*.08),.3),this.set(this.rain.volume,t.rain?t.cabin?.018:.05:0,.5),this.set(this.roof.volume,t.rain&&t.cabin?.5:0,.5),t.quiet||this.wail(t.sirens),!t.quiet&&(this.distant-=e)<0&&(this.distant=it(5,14),this.play("far",it(.12,.3),null,it(.75,1.05),it(300,900)))}wail(t){const e=[...t].map(n=>({...n,far:n.at.distanceTo(this.at)})).sort((n,i)=>n.far-i.far).slice(0,J0);for(const[n,i]of this.sirens)e.some(s=>s.id===n)||(i.set(0),!t.some(s=>s.id===n)&&(this.sirens.delete(n),setTimeout(()=>i.stop(),800)));for(const{id:n,kind:i,at:s,far:a}of e){let o=this.sirens.get(n);o||this.sirens.set(n,o=Gh(this.ctx,this.sirenOut,i));const l=a>3?((s.x-this.at.x)*this.right.x+(s.z-this.at.z)*this.right.z)/a:0;o.set(Wh(a*oe),l*.8)}}play(t,e,n,i=1,s=0){const a=this.clips.get(t);if(!a||!this.on||e<.004||this.playing>30)return;const o=this.ctx,l=n?n.distanceTo(this.at):0,c=o.createBufferSource(),h=o.createGain(),u=o.createStereoPanner();c.buffer=a[Math.floor(Math.random()*a.length)],c.playbackRate.value=i,h.gain.value=e;let d=c;if(s){const p=o.createBiquadFilter();p.type="lowpass",p.frequency.value=s,d=c.connect(p)}n&&l>3&&(u.pan.value=Nt(((n.x-this.at.x)*this.right.x+(n.z-this.at.z)*this.right.z)/l,-1,1)*.8),d.connect(h).connect(u).connect(this.muff),this.playing++,c.onended=()=>this.playing--,c.start(o.currentTime+Math.min(1.6,l/340))}cannon(t,e){if(e){this.play("own",3.2,null,it(.96,1.04)),this.clack(.55,.05),this.clack(1.4,.09);return}const n=t.distanceTo(this.at),i=Nt((n-35)/110,0,1);this.play("near",2.3*(1-i)/(1+n/60),t,it(.92,1.06),14e3/(1+n/40)),this.play("far",1.8*i**.6/(1+n/190),t,it(.88,1.1))}thunder(){const t=this.at.clone().add(new b(it(-1,1),0,it(-1,1)).setLength(it(350,520)));this.play("boomf",1.1,t,it(.32,.42),420),this.play("far",.8,t,it(.25,.34),260)}rifle(t,e=!1){const n=t.distanceTo(this.at);this.play("mg",e?.8:.6/(1+n/24),e?null:t,it(1,1.2),e?0:9e3/(1+n/50))}explosion(t,e){const n=t.distanceTo(this.at),i=Nt((n-25)/100,0,1),s=Math.min(2.5,.9+e*.65);this.play("boomn",s*(1-i)/(1+n/45),t,it(.85,1.1),14e3/(1+n/35)),this.play("boomf",s*i**.6/(1+n/170),t,it(.8,1.1))}rocket(t,e){const n=t.distanceTo(this.at);this.play("boomn",e?1.5:1.2/(1+n/45),e?null:t,it(1.25,1.4),e?0:14e3/(1+n/35)),this.play("far",e?1.2:.9/(1+n/90),e?null:t,it(1.7,1.95))}clack(t,e){if(!this.on)return;const n=this.ctx;for(const[i,s]of[[0,2600],[.05,1500]]){const a=n.createBufferSource(),o=n.createBiquadFilter(),l=n.createGain(),c=n.currentTime+t+i;a.buffer=this.noise,o.type="bandpass",o.frequency.value=s,o.Q.value=.7,l.gain.setValueAtTime(e,c),l.gain.exponentialRampToValueAtTime(5e-4,c+.12),a.connect(o).connect(l).connect(this.muff),a.start(c,Math.random()*2),a.stop(c+.15)}}rest(){this.ctx&&this.master.gain.setValueAtTime(0,this.ctx.currentTime),ci.closeGround()}wake(){this.ctx&&ci.openGround()}dispose(){if(ci.closeGround(),!!this.ctx){for(const t of this.sources)t.stop();for(const t of this.sirens.values())t.stop();this.sirens.clear(),this.master.disconnect()}}}const Zn={tracks:!0,pitch:1,loud:1,rough:1,knock:1150,rattle:1,hum:.0034,bump:.017,beat:1,dip:1,back:12,high:4.8},Eh={tracks:!1,pitch:1,loud:1,rough:1,knock:2300,rattle:1,hum:.0018,bump:.013,beat:1,dip:1,back:8.5,high:3.4},t_={patton_m48:Zn,type59_pk:{...Zn,pitch:.88,loud:1.12,rough:1.7,knock:860,rattle:1.7,hum:.005,bump:.02,beat:1.08,dip:1.2},vijayanta:{...Zn,pitch:1.34,loud:.92,rough:.7,knock:1500,rattle:.75,hum:.0026,bump:.013,beat:1.15,dip:1.35},centurion:{...Zn,pitch:.76,loud:1.18,rough:.85,knock:780,rattle:.8,hum:.003,bump:.012,beat:.72,dip:.65},m109_howitzer:{...Zn,pitch:1.55,loud:.95,rough:.8,knock:1800,rattle:1.1,hum:.0038,bump:.02,beat:.9,dip:1.3},field_artillery_in:{...Zn,pitch:1.2,loud:.85,rough:1.25,knock:1350,rattle:1.3,hum:.0036,bump:.019,beat:1.05,dip:1.25},cobra_atgm_jeep:{...Eh,pitch:1.18,loud:1.15,rough:1.2,knock:2600,rattle:1.35,hum:.0024,bump:.022,beat:1.3,dip:1.8,back:8.6,high:3.5}},cc=Eh,da=r=>t_[r]??Zn,e_=["ambulance_mil","ambulance_civ","s_medic"],fa=(r,t)=>t==="pakistan"?r:`${r}@${t}`,n_={ambulance_mil:[[511,460,9,26],[609,666,9,26],[528,734,12,34],[563,161,12,12],[656,434,12,12],[690,72,9,9],[690,83,9,9],[700,703,9,10],[700,736,9,10]],ambulance_civ:[[441,56,9,9],[462,56,9,9],[484,56,9,9],[505,56,9,9],[604,222,15,46],[642,115,16,16],[642,133,16,16],[661,112,9,25],[661,166,9,25]]},Ks={x:165,y:359,height:32,length:35};function i_(r,t,e){const n=r.image,i=document.createElement("canvas");i.width=n.width,i.height=n.height;const s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);const a=kc[e],o=s.getImageData(0,0,i.width,i.height);Oc(o.data,i.width,i.height,a,{crossWithin:0}),s.putImageData(o,0,0),s.fillStyle=Xh(a.cross),s.globalCompositeOperation="multiply";for(const h of n_[t]??[])s.fillRect(...h);s.globalCompositeOperation="source-over";const l=t==="ambulance_mil"?qh.getFlagBitmap(e):null;l&&(s.translate(Ks.x,Ks.y),s.rotate(Math.PI/2),s.drawImage(l,0,0,Ks.length,Ks.height));const c=new ri(i);return c.colorSpace=Me,c.anisotropy=r.anisotropy,r.dispose(),c}function s_(r,t){const e=new Uint8ClampedArray(r);for(let n=3;n<e.length;n+=4)e[n]=255;Oc(e,e.length/4,1,kc[t],{crossWithin:0});for(let n=3;n<e.length;n+=4)e[n]=r[n];return new Uint8Array(e.buffer)}const hc="./view3d/";async function r_(r){const t=await r.arrayBuffer(),e=new Uint8Array(t,0,2);return e[0]!==31||e[1]!==139?t:new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}const a_=`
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
`;function Lo(r,t,e){const n=(e?`#define ROLLS
`:"")+(t==="men"?`#define PAINTED
`:"");return r.onBeforeCompile=i=>{i.vertexShader=n+a_+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
         diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.115,.1),vTint.a);`)},r.customProgramCacheKey=()=>`ra-${t}-${e}`,r}const bh=Lo(new Le({vertexColors:!0}),"gear",!0),Th=Lo(new Le,"men",!1);function o_(r,t,e){const n=new DataView(r).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,n))),s=4+n;let a=0,o=0;return{shapes:i.map(c=>{const h=new ge,u=new Uint16Array(r,s+c.p[0],c.p[1]),d=new Float32Array(u.length);for(let m=0;m<u.length;m++)d[m]=u[m]*c.s+c.lo[m%3];for(let m=0;m<d.length;m+=3)a=Math.max(a,Math.hypot(d[m]+c.at[0],d[m+2]+c.at[2])),o=Math.max(o,d[m+1]+c.at[1]);h.setAttribute("position",new xe(d,3));const p=new Int8Array(r,s+c.n[0],c.n[1]),g=new Int8Array(p.length/3*4);for(let m=0,f=0;m<p.length;m+=3,f+=4)g.set(p.subarray(m,m+3),f);if(h.setAttribute("normal",new xe(g,4,!0)),c.u&&h.setAttribute("uv",new xe(new Uint16Array(r,s+c.u[0],c.u[1]),2,!0)),c.k){const m=new Uint8Array(r,s+c.k[0],c.k[1]);h.setAttribute("paint",new xe(e?s_(m,e):m,4,!0))}if(c.c){const m=new Uint8Array(r,s+c.c[0],c.c[1]);h.setAttribute("color",new xe(Float32Array.from(m,f=>(f/255)**2.2),3))}if(c.g&&c.d){const m=new Int16Array(r,s+c.g[0],c.g[1]),f=new Int16Array(r,s+c.d[0],c.d[1]);h.setAttribute("gear",new xe(Float32Array.from(m,(M,w)=>w%4?M/1e3:M),4)),h.setAttribute("hop",new xe(Float32Array.from(f,M=>M/1e4),3))}const _=c.wide?new Uint32Array(r,s+c.i[0],c.i[1]):new Uint16Array(r,s+c.i[0],c.i[1]);return h.setIndex(new xe(_,1)),{detail:c.lod,part:c.part,at:new b(...c.at),geometry:h,material:c.k?Th:c.c?bh:t(!!c.g),link:c.step??.14}}),radius:a,height:o}}class l_{constructor(){P(this,"models",new Map);P(this,"waiting",new Map);P(this,"textures",new kd)}get(t){const e=this.models.get(t);return e===void 0&&this.load(t),e??null}load(t){let e=this.waiting.get(t);return e||(this.models.set(t,null),e=this.fetch(t).then(n=>void this.models.set(t,n),()=>void this.waiting.delete(t)),this.waiting.set(t,e)),e}async texture(t,e=!0){const n=await this.textures.loadAsync(hc+t);return e&&(n.colorSpace=Me),n.anisotropy=4,n}async fetch(t){const[e,n]=t.split("@"),i=e.startsWith("s_"),[s,a]=await Promise.all([fetch(`${hc}models/${e}.bin`).then(c=>{if(!c.ok)throw new Error(`No 3D model ${e}`);return r_(c)}),i?null:this.texture(`models/${e}.webp`)]),o=a&&n?i_(a,e,n):a;o&&(o.flipY=!1,o.needsUpdate=!0);const l=new Map;return o_(s,c=>{let h=l.get(c);return h||l.set(c,h=Lo(new Le({map:o,side:2}),"skin",c)),h},n)}dispose(){var t;for(const e of this.models.values())for(const n of(e==null?void 0:e.shapes)??[])n.geometry.dispose(),(t=n.material.map)==null||t.dispose(),n.material.dispose();bh.dispose(),Th.dispose(),this.models.clear(),this.waiting.clear()}}function Ah(r){const t=parseInt(r.slice(1),16),e=n=>((n&255)/255)**2.2;return new Yt(e(t>>16),e(t>>8),e(t),0)}const uc=12,pa=2.1;class c_{constructor(t){P(this,"x",0);P(this,"z",0);P(this,"heading",0);P(this,"speed",0);P(this,"steer",0);P(this,"up",new b(0,1,0));P(this,"run",new b);this.land=t}settle(){this.land.slope(this.x,this.z,this.up,2),this.steer=0}roll(t){this.run.x=(this.run.x+this.speed*t)%9e3,this.run.y=this.run.x,this.up.lerp(this.land.slope(this.x,this.z,new b,2),1-Math.exp(-t*7)).normalize()}drive(t,e,n,i){if(e<=0)return;const{gas:s}=t,a=s>0?uc:s<0?-uc*.4:0;this.speed+=Nt(a-this.speed,-(s?7:5)*e,(this.speed<0?7:4)*e),this.steer+=(t.turn-this.steer)*(1-Math.exp(-e*7)),this.heading+=this.steer*e*Nt(this.speed/6,-1,1)*.75;const[o,l]=[Math.cos(this.heading)*this.speed*e,-Math.sin(this.heading)*this.speed*e];this.blocked(this.x+o,this.z+l)?this.blocked(this.x+o,this.z)?this.blocked(this.x,this.z+l)?this.speed*=Math.exp(-e*12):this.z+=l:this.x+=o:(this.x+=o,this.z+=l),this.pushOut(n,i)&&(this.speed*=Math.exp(-e*6)),this.run.x=(this.run.x+this.speed*e)%9e3,this.run.y=this.run.x,this.run.z=this.steer*.5;const c=this.land.slope(this.x,this.z,new b,2);this.up.lerp(c,1-Math.exp(-e*7)).normalize()}blocked(t,e){const[n,i]=[Math.cos(this.heading)*2.2*Math.sign(this.speed||1),-Math.sin(this.heading)*2.2*Math.sign(this.speed||1)];return this.land.closed(t,e)||this.land.closed(t+n,e+i)}pushOut(t,e){let n=!1;const i=(s,a,o)=>{const[l,c]=[this.x-s,this.z-a],h=Math.hypot(l,c)||.01;h>=o||(this.x+=l/h*(o-h),this.z+=c/h*(o-h),n=!0)};for(const s of this.land.obstacles(this.x,this.z,9))i(s.x,s.z,s.r+pa*.8);for(const s of e.seen.values())!s.man&&Math.abs(s.x-this.x)<8&&Math.abs(s.z-this.z)<8&&i(s.x,s.z,5.2);for(const s of t.state.buildings){const[a,o]=[rt(s.tileW*16)+pa,rt(s.tileH*16)+pa],[l,c]=[this.x-rt(s.x),this.z-rt(s.y)];Math.abs(l)>=a||Math.abs(c)>=o||(a-Math.abs(l)<o-Math.abs(c)?this.x+=Math.sign(l||1)*(a-Math.abs(l)):this.z+=Math.sign(c||1)*(o-Math.abs(c)),n=!0)}return n}}const ma=1.1,ga=1.04,dc=1.22,h_=.62,u_=2.5,fc=1.25,d_=3.2,pc=240,mc=1600;class gc{constructor(t,e,n,i,s){P(this,"m",new Pt);P(this,"q",new je);P(this,"v",new b);P(this,"one",new b(1,1,1));P(this,"rolling",new Map);P(this,"bodies",new Map);P(this,"legs",new WeakMap);P(this,"crosses",[]);P(this,"lamps",[]);P(this,"signs",[]);P(this,"art",new Map);P(this,"mines",[]);P(this,"sirens",[]);P(this,"danger",null);P(this,"groundIn",0);P(this,"plain",Ah("#8a8a7a"));this.scene=t,this.land=e,this.store=n,this.crowd=i,this.body=s}static models(t){return["s_stretcher","s_goat","s_camel",...t.flatMap(e=>e_.map(n=>fa(n,e)))]}frame(t,e,n,i,s,a){const o=t.getVisionTeam(),l=h=>t.isFullVisionActive()||t.canShareVision(o,h),c=(h,u)=>t.isFullVisionActive()||t.isPointInSight(h,u);this.drawAmbulances(t,e,n,l,c,s),this.drawWounded(t,n,l,i,s,a),this.drawAnimals(t,e,i,c),(this.groundIn-=e)<=0&&(this.groundIn=.4,this.markGround(t))}drawAmbulances(t,e,n,i,s,a){Ms.update(t.state,ko.level>0&&!ir.light);let o=0;this.sirens.length=0;for(const l of Ms.list){let c=this.rolling.get(l.id);if((!c||Math.hypot(c.x-l.x,c.y-l.y)>60)&&(c={x:l.x,y:l.y,angle:l.angle,up:this.land.slope(rt(l.x),rt(l.y),new b,2).clone(),run:new b},this.rolling.set(l.id,c)),e>0){const f=rt((l.x-c.x)*Math.cos(l.angle)+(l.y-c.y)*Math.sin(l.angle))/ma,M=Math.atan2(Math.sin(c.angle-l.angle),Math.cos(c.angle-l.angle));c.run.x=(c.run.x+f)%9e3,c.run.y=(c.run.y+f)%9e3,c.run.z+=(Nt(f>.005?M*3.8/f:0,-.5,.5)-c.run.z)*(1-Math.exp(-e*7)),c.up.lerp(this.land.slope(rt(l.x),rt(l.y),this.v,2),1-Math.exp(-e*7)).normalize(),c.x=l.x,c.y=l.y,c.angle=l.angle}if(!(i(l.team)||s(l.x,l.y)))continue;Yh(l)&&this.sirens.push({id:l.id,kind:l.kind,at:new b(rt(l.x),this.land.height(rt(l.x),rt(l.y))+2.4,rt(l.y))});const{faction:h}=t.state.players[l.team],u=$h(l);u&&this.drawCrew(u,a(l.team),h);const d=this.store.get(fa(`ambulance_${l.kind}`,h));if(!d)continue;const[p,g]=[rt(l.x),rt(l.y)];if(this.stand(p,this.land.height(p,g),g,-l.angle,ma,c.up),this.crowd.put(d,this.m,ma,{tint:a(l.team),run:c.run}),l.errand||l.mode==="parked"||l.mode==="parking")continue;const _=Math.max(0,Math.sin(n*11+l.id));if(_<.05)continue;const m=this.sprite(this.lamps,o++,"glow");this.v.set(l.kind==="mil"?1.1:.45,l.kind==="mil"?2.5:2.55,0).applyMatrix4(this.m),m.position.copy(this.v),m.scale.setScalar(.5+1.6*_)}this.hideFrom(this.lamps,o)}stand(t,e,n,i,s,a){return this.q.setFromAxisAngle(_c,i),a&&this.q.premultiply(new je().setFromUnitVectors(_c,a)),this.m.compose(new b(t,e,n),this.q,this.one.setScalar(s))}drawCrew(t,e,n){const[i,s]=[rt(t.x),rt(t.y)],[a,o]=[Math.cos(t.angle)*dc,Math.sin(t.angle)*dc],l=this.store.get(fa("s_medic",n));if(l&&t.medics>.5)for(const[u,d,p]of[[-1,t.back,0],[1,t.front,.5]]){const[g,_]=[i+a*u,s+o*u],m=rt(t.walked)/u_+p,f=t.walking?`run${Math.floor((m-Math.floor(m))*8)%8}`:t.height<.5?"kneel":"idle";this.crowd.man(l,f,this.stand(g,this.land.height(g,_),_,-d,ga),e)}const c=this.store.get("s_stretcher");if(!c||t.stretcher<.3)return;const h=(this.land.height(i-a,s-o)+this.land.height(i+a,s+o))/2;this.crowd.man(c,t.loaded?"full":"idle",this.stand(i,h-(1-t.height)*h_,s,-t.angle,ga),e)}drawWounded(t,e,n,i,s,a){let o=0;for(const l of this.bodies.keys())Ms.waiting.some(c=>c.id===l)||this.bodies.delete(l);for(const l of Ms.waiting){if(!n(l.team)||e-l.fellAt<.3)continue;let c=this.bodies.get(l.id);if(!c){const[m,f]=[rt(l.x),rt(l.y)];this.bodies.set(l.id,c=this.body(m,f)??{x:m,z:f,heading:l.id*2.4})}const{x:h,z:u}=c,d=this.land.height(h,u),{faction:p}=t.state.players[l.team],g=this.store.get(a({defId:l.defId,faction:p}));g&&this.crowd.man(g,"fall1",this.stand(h,d,u,c.heading,ga),s(l.team));const _=this.sprite(this.crosses,o++,"cross",p);_.position.set(h,d+2.3+.1*Math.sin(e*3+l.id),u),_.scale.setScalar(Nt(_.position.distanceTo(i)*.03,.8,4))}this.hideFrom(this.crosses,o)}drawAnimals(t,e,n,i){const[s,a,o]=[n.x*oe,n.z*oe,620];Bo.wildlife.update(t.state,this.land.props,{minX:s-o,maxX:s+o,minY:a-o,maxY:a+o},ko.level,i);for(const l of Bo.wildlife.herds)for(const c of l.animals){if(!i(c.x,c.y))continue;const h=this.store.get(c.kind==="camel"?"s_camel":"s_goat");if(!h)continue;let u=this.legs.get(c);u||this.legs.set(c,u={x:c.x,y:c.y,phase:c.phase});const d=c.mode==="run"||c.mode==="walk"&&c.time>=0,p=c.mode==="run"||c.kind!=="camel",g=jh[c.kind],_=rt(Math.hypot(c.x-u.x,c.y-u.y))/((p?g.trotCycle:g.walkCycle)*fc);u.phase=(u.phase+Math.min(_,d_*e))%1,u.x=c.x,u.y=c.y;const m=d?p?Kh+Math.floor(u.phase*5)*2:Math.floor(u.phase*Zh):f_(Jh(c)),[f,M]=[rt(c.x),rt(c.y)],w=fc*Math.min(1,.4+c.age);this.crowd.man(h,`r${String(m).padStart(2,"0")}`,this.stand(f,this.land.height(f,M),M,-c.angle,w),this.plain,1.6,"r22")}}markGround(t){const{state:e}=t,{width:n,height:i,tileSize:s}=e.map,a=t.getVisionTeam(),o=Qh(e,a),l=t.isFullVisionActive(),c=e.mines.filter(d=>l||((o==null?void 0:o[d.ty*n+d.tx])??0)>zo).slice(0,pc);c.length&&!this.mines.length&&this.buildMines();for(const[d,p]of c.entries()){const[g,_]=[rt((p.tx+.5)*s),rt((p.ty+.5)*s)];this.stand(g,this.land.height(g,_),_,.6,1,this.land.slope(g,_,this.v,1));const m=p.team===a||t.areAllies(a,p.team)||l&&e.isObserver,f=e.players[p.team];for(const M of this.mines)M.setMatrixAt(d,this.m);this.mines[2].setColorAt(d,new Lt(m?f.color??tu[f.faction].color:"#dc2626"))}for(const d of this.mines)d.count=c.length,d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0);let h=0,u=0;if(o){const d=p=>o[p]===zo;for(let p=0;p<n*i&&h<mc;p++){if(!d(p))continue;const[g,_]=[p%n,Math.floor(p/n)],[m,f]=[rt((g+.5)*s),rt((_+.5)*s)];if(this.danger??(this.danger=this.buildDanger(rt(s))),this.stand(m,this.land.height(m,f)+.12,f,0,1,this.land.slope(m,f,this.v,1.5)),this.danger.setMatrixAt(h++,this.m),g%ys!==ys/2||_%ys!==ys/2)continue;const M=this.sprite(this.signs,u++,"sign");M.position.set(rt(g*s),this.land.height(rt(g*s),rt(_*s))+1.7,rt(_*s)),M.scale.setScalar(2.6)}}this.danger&&(this.danger.count=h,this.danger.instanceMatrix.needsUpdate=!0),this.hideFrom(this.signs,u)}buildMines(){const t=(e,n)=>{const i=new He(e,new Le({color:n,side:ze}),pc);i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,this.scene.add(i),this.mines.push(i)};t(new gs(.3,.36,.22,16).translate(0,.08,0),"#4b5038"),t(new Fe(.03,1.1,.03).translate(.42,.55,0),"#d8d8d0"),t(new en(.5,.3).translate(.68,.94,0),"#ffffff")}buildDanger(t){const e=new ri(eu(0));e.colorSpace=Me;const n=new He(new en(t,t).rotateX(-Math.PI/2),new Ke({map:e,transparent:!0,depthWrite:!1,opacity:.8}),mc);return n.frustumCulled=!1,this.scene.add(n),n}sprite(t,e,n,i="pakistan"){const s=`${n}_${i}`;let a=this.art.get(s);if(!a){const l=new ri(n==="sign"?nu():n==="glow"?Ho.glow():Ho.cross(i));l.colorSpace=Me,a=new rh({map:l,transparent:!0,depthWrite:!1,fog:n!=="cross"}),n==="glow"&&(a.blending=hr),this.art.set(s,a)}let o=t[e];return o||(o=t[e]=new bd(a),this.scene.add(o)),o.material=a,o.visible=!0,o}hideFrom(t,e){for(let n=e;n<t.length;n++)t[n].visible=!1}dispose(){var e,n,i;for(const s of this.art.values())(e=s.map)==null||e.dispose(),s.dispose();const t=this.danger;(i=(n=t==null?void 0:t.material)==null?void 0:n.map)==null||i.dispose()}}const _c=new b(0,1,0);function f_(r){return r<=iu+1?22:r<27?25:28}const Jn=1.1,Zs=1.04,rs={harvester:"harvester",sweeper_pk:"sweeper_pk",sweeper_in:"sweeper_in",patton_m48:"m48",type59_pk:"type59",m109_howitzer:"m109",cobra_atgm_jeep:"jeep",vijayanta:"vijayanta",centurion:"centurion",field_artillery_in:"abbot",bofors_flak_truck:"bofors"},vc={pakistan:{rifleman:"s_rifle",rpg_trooper:"s_rpg",engineer:"s_engineer",sniper:"s_pk_sniper",scout:"s_pk_scout",ssg_commando:"s_commando",stinger_pk:"s_pk_stinger"},india:{rifleman:"s_in_rifle",rpg_trooper:"s_in_rpg",engineer:"s_in_engineer",sniper:"s_in_sniper",scout:"s_in_scout",gorkha_commando:"s_in_gorkha"}},xc={hq:"hq",power:"power",refinery:"refinery",barracks:"barracks",factory:"factory",depot:"depot",hospital:"hospital",radar:"radar",pillbox:"pillbox",turret:"turret",sam:"sam",armored_hq_pk:"armoredhq",at_bunker_pk:"atbunker",ordnance_foundry_in:"foundry",flak_tower_in:"flaktower"},Mc={pakistan:{strike:"a_mirage",recon:"a_recon_pk",transport:"a_c130"},india:{strike:"a_mig21",recon:"a_recon_in",transport:"a_c119"}},Js=8,yc=2.28,p_=.24*6,Sc=[[-1.08,-.58],[1.08,.5]],wc=[[0,0]],_a=14,Ec=4,va=16,bc=new b(0,1,0),as=new b(.1,.3,1.02);function m_(){const r=new Pi,t=new Le({color:"#23241f"}),e=new Le({color:"#4a4d33"}),n=(i,s,a,o,l=0)=>{const c=new fe(i.translate(as.x+a,as.y+o,as.z+l),s);c.castShadow=!0,r.add(c)};return n(new Fe(.42,.13,.09),t,-.12,0),n(new gs(.018,.022,.52,8).rotateZ(Math.PI/2),t,.34,.015),n(new Fe(.16,.05,.05),t,-.4,-.02),n(new Fe(.2,.16,.12),e,-.1,-.03,.11),n(new Fe(.05,.3,.05),t,-.1,-.2),n(new Fe(.06,.05,.4),t,-.1,-.33,-.18),r.matrixAutoUpdate=!1,r.visible=!1,r}const Tc=3.2,In=(r,t)=>r.shapes.some(e=>e.part===t),Ac=r=>r.defId==="cobra_atgm_jeep"||r.defId==="bofors_flak_truck",g_={a_recon_pk:{size:4.1,at:[[10.4,-.3,4.5],[9.95,.28,9]]},a_recon_in:{size:5.2,at:[[10.85,-.1,6],[6.65,-.3,12.25]]},a_c130:{size:4.1,at:[[7.85,1.75,5],[7.15,1.97,10]]},a_c119:{size:4.6,at:[[7.4,.8,4.4]]}},Rc=48;function __(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d");t.translate(64,64),t.fillStyle="rgba(28,28,26,0.24)",t.beginPath(),t.arc(0,0,62,0,7),t.fill(),t.strokeStyle="rgba(214,170,40,0.4)",t.lineWidth=4,t.beginPath(),t.arc(0,0,60,0,7),t.stroke();for(let n=0;n<4;n++)for(const[i,s]of[[.34,.2],[.2,.3],[.09,.55]])t.fillStyle=`rgba(20,20,20,${s})`,t.beginPath(),t.moveTo(0,0),t.arc(0,0,62,n*Math.PI/2-i,n*Math.PI/2+i),t.fill();t.fillStyle="#2a2a28",t.beginPath(),t.arc(0,0,9,0,7),t.fill();const e=new ri(r);return e.colorSpace=Me,e}const Ni=r=>r==="india"?"india":"pakistan";function is(r){return rs[r.defId]??vc[Ni(r.faction)][r.defId]??vc[Ni(r.faction)].rifleman}function Qs(r){var i;const t=xc[r.defId]??"power",e=t==="armoredhq"||t==="atbunker"?"pakistan":t==="foundry"||t==="flaktower"?"india":Ni(r.faction),n=t==="hospital"||((i=xc[r.defId])==null?void 0:i.length)>7||t==="foundry"?2:3;return`${t}_${e}_${Math.min(r.tier,n)}`}class v_{constructor(t,e,n,i,s,a,o){P(this,"seen",new Map);P(this,"houses",new Map);P(this,"flights",new Map);P(this,"rattle",0);P(this,"hulks",new Map);P(this,"fallen",[]);P(this,"visitors",[]);P(this,"rubble",[]);P(this,"frameNo",0);P(this,"tints",new Map);P(this,"crates",[]);P(this,"chutes");P(this,"trenches");P(this,"jeepGun",m_());P(this,"propellers");P(this,"heights",new Map);P(this,"planeNear",null);P(this,"bystanders");P(this,"m",new Pt);P(this,"m2",new Pt);P(this,"q",new je);P(this,"q2",new je);P(this,"stand",new Yt);P(this,"v",new b);P(this,"w",new b);P(this,"one",new b(1,1,1));P(this,"riding",null);P(this,"hideRidden",!1);P(this,"onShot",null);P(this,"onImpact",null);P(this,"eye",new b);this.scene=e,this.land=n,this.store=i,this.crowd=s,this.fx=a,this.ears=o,this.chutes=new He(new _s(3.2,14,6,0,Math.PI*2,0,1.25),new Le({color:"#c9c7a8",side:2}),40),this.trenches=new O0(e,n,t),this.propellers=new He(new en(1,1).rotateY(Math.PI/2),new Ke({map:__(),transparent:!0,depthWrite:!1,side:2}),Rc);for(const l of[this.chutes,this.propellers])l.count=0,l.frustumCulled=!1,l.receiveShadow=!0,e.add(l);e.add(this.jeepGun),this.bystanders=new gc(e,n,i,s,(l,c)=>this.takeFallen(l,c))}tint(t,e){var s;const n=((s=t.state.players[e])==null?void 0:s.color)??"#8a8a7a";let i=this.tints.get(n);return i||this.tints.set(n,i=Ah(n)),i}wanted(t){const e=new Set;for(const n of t.state.units)e.add(is(n));for(const n of t.state.buildings)this.showsBuilding(t,n)&&e.add(Qs(n));for(const n of t.state.oilDerricks)e.add(this.derrickModel(n.faction));return[...e]}later(t){const e=new Set(gc.models(t.state.players.map(n=>n.faction)));for(const n of t.state.players){const{faction:i}=n;for(const s of su(i).map(a=>a.id))e.add(is({defId:s,faction:i}));for(const s of[1,2,3])for(const{id:a}of ru(i))e.add(Qs({defId:a,faction:i,tier:s}));e.add(this.derrickModel(i));for(const s of Object.values(Mc[Ni(i)]))e.add(s)}return[...e]}derrickModel(t){return`derrick_${t?Ni(t):"neutral"}_1`}showsBuilding(t,e){return t.isBuildingInSight(e)}shows(t,e){if(t.isFullVisionActive())return!0;const n=t.getVisionTeam();return t.canShareVision(n,e.team)||t.isPointInSight(e.x,e.y)&&!au(e,n)}frame(t,e){this.frameNo++,this.takeEvents(t),this.trenches.update(t);for(const n of t.state.units)this.shows(t,n)&&this.drawUnit(t,n,e);this.showJeepGun(),this.noticeWrecks(t),this.noticeFallen(t),this.drawBuildings(t,e),this.drawDerricks(t),this.drawHulks(t,e),this.drawFallen(t),this.drawShots(t,e),this.drawPlanes(t,e),this.drawParachutes(t),this.drawCrates(t),this.bystanders.frame(t,e,t.state.elapsedTime,this.eye,n=>this.tint(t,n),is);for(const n of t.state.smokeClouds??[]){if(Math.random()>e*9)continue;const[i,s]=[rt(n.x)+it(-.7,.7)*rt(n.radius),rt(n.y)+it(-.7,.7)*rt(n.radius)];this.fx.puff("puffw",this.v.set(i,this.land.height(i,s)+1.4,s),5,4,1.2,.4,.55)}}forget(){this.seen.clear(),this.houses.clear(),this.flights.clear()}drawUnit(t,e,n){const i=is(e),[s,a]=[rt(e.x),rt(e.y)];let o=this.seen.get(e.id);(!o||Math.hypot(o.x-s,o.z-a)>12)&&(o={id:e.id,unit:e,x:s,y:this.land.height(s,a),z:a,heading:-e.angle,up:this.land.slope(s,a,new b),speed:0,run:new b(it(0,5),it(0,5),0),turret:Be(-e.turretAngle+e.angle),barrel:0,kick:0,dust:0,model:i,man:i.startsWith("s_"),matrix:new Pt,frame:0,alt:0,dug:0},this.seen.set(e.id,o)),o.unit=e,o.frame=this.frameNo;const l=this.store.get(i);o.man?this.drawMen(t,e,o,l,s,a,n):this.drawVehicle(t,e,o,l,s,a,n)}drawMen(t,e,n,i,s,a,o){n.speed=Math.hypot(s-n.x,a-n.z),n.x=s,n.z=a,n.heading=-e.angle;const l=Math.hypot(e.vx,e.vy)>4,c=this.trenches.place(s,a,n.heading,l,0,this.stand),h=o>0?1-Math.exp(-o*5):0;if(n.alt+=(((c==null?void 0:c.z)??0)-n.alt)*h,n.y=this.land.height(s,a)-n.alt,!i)return;const u=e.defId==="rifleman",d=this.tint(t,e.team),p=this.land.closed(s,a)?0:1;for(const[g,[_,m]]of(u?Sc:wc).entries()){let f=this.pose(e,l,g,u,i),[M,w]=[s+_*p,a+m*p];const x=c&&this.trenches.place(s,a,n.heading,l,u?g*2-1:0,this.stand);x?(n.dug=Math.min(1,n.dug+o*1.8),[M,w]=[M+(x.x-M)*n.dug,w+(x.y-w)*n.dug],l||(f=/fire$/.test(f)&&In(i,"fire")?"fire":In(i,"aim")?"aim":"idle")):n.dug=0;const R=n.heading-(f==="idle"?g*.7:0);this.m.makeRotationY(R).scale(this.w.setScalar(Zs)).setPosition(M,this.land.height(M,w)-n.alt-(l?0:.02),w),this.crowd.man(i,f,this.m,d)}}pose(t,e,n,i,s){var u;if(e&&t.recoil<.25){const d=t.walkPhase/(p_*yc*Zs)+n*.5;return`run${Math.floor((d-Math.floor(d))*Js)%Js}`}const a=((u=cn[t.defId])==null?void 0:u.reloadTime)||1,o=Nt(t.cooldown/a,0,1),l=t.cooldown<=0;if((t.stillFor??0)>=1&&In(s,"prone"))return!l&&1-o<.3&&In(s,"pronefire")?"pronefire":"prone";if(l)return"idle";const h=1-(i&&n===0?o>.5?o-.5:o+.5:o)<.25;return i&&n===1&&In(s,"kneel")?h&&In(s,"kneelfire")?"kneelfire":"kneel":h&&In(s,"fire")?"fire":In(s,"aim")?"aim":"idle"}drawVehicle(t,e,n,i,s,a,o){const l=o>0?1-Math.exp(-o*16):0,c={x:n.x,z:n.z,heading:n.heading};if(n.x+=(s-n.x)*l,n.z+=(a-n.z)*l,n.heading+=Be(-e.angle-n.heading)*l,n.y=this.land.height(n.x,n.z),this.land.slope(n.x,n.z,this.v,2),n.up.lerp(this.v,o>0?1-Math.exp(-o*7):0).normalize(),o>0){const u=(n.x-c.x)*Math.cos(n.heading)-(n.z-c.z)*Math.sin(n.heading),d=Be(n.heading-c.heading);n.speed+=(u/o-n.speed)*(1-Math.exp(-o*9));const p=Ac(e),g=p?0:d*1.4;n.run.x=(n.run.x+(u-g)/Jn)%9e3,n.run.y=(n.run.y+(u+g)/Jn)%9e3;const _=p&&Math.abs(n.speed)>.5?Nt(d/o*2.6/n.speed,-.55,.55):0;n.run.z+=(_-n.run.z)*(1-Math.exp(-o*8));const m=Be(-e.turretAngle+e.angle);n.turret=I0(n.turret,m,Math.max(1.2,Math.abs(Be(m-n.turret))*10)*o);const f=e.defId==="m109_howitzer"||e.defId==="field_artillery_in"?.12+.55*(e.barrelElevation||0):.02;n.barrel+=(f-n.barrel)*(1-Math.exp(-o*6)),n.kick=Math.max(0,e.recoil||0),Math.abs(n.speed)>1.5&&(n.dust-=o)<0&&(n.dust=.26,this.v.set(n.x-Math.cos(n.heading)*3.2,n.y+.6,n.z+Math.sin(n.heading)*3.2),this.fx.puff("puffw",this.v,2.3,2.6,1.8,.5,.34))}if(this.place(n.matrix,n.x,n.y,n.z,n.heading,n.up,Jn),e.id===this.riding&&this.rattle>.02&&this.throwAbout(n.matrix,t.state.elapsedTime),!i||e.id===this.riding&&this.hideRidden)return;const h=1-e.hp/e.maxHp;this.crowd.put(i,n.matrix,Jn,{tint:this.tint(t,e.team),burnt:Math.max(0,h-.4)*.5,turret:n.turret,barrel:n.barrel,kick:n.kick*.36,run:n.run}),h>.5&&Math.random()<o*(h>.75?5:2)&&this.fx.puff("puffk",this.v.set(n.x,n.y+2.2,n.z),1.1,4,3,2,.4*h),h>.78&&Math.random()<o*4&&this.fx.film("fire",this.v.set(n.x+it(-.6,.6),n.y+2.3,n.z+it(-.6,.6)),it(1,1.8))}throwAbout(t,e){const n=this.rattle,i=new Pe(Math.sin(e*31)*.075*n,Math.sin(e*23+2)*.03*n,Math.sin(e*27+1)*.06*n);t.multiply(new Pt().makeRotationFromEuler(i).setPosition(Math.sin(e*29)*.1*n,Math.abs(Math.sin(e*19))*.2*n,0))}place(t,e,n,i,s,a,o){return this.q.setFromUnitVectors(bc,a),this.q2.setFromAxisAngle(bc,s),t.compose(this.w.set(e,n,i),this.q.multiply(this.q2),this.one.setScalar(o))}turretOf(t){var n;const e=(n=this.store.get(t.model))==null?void 0:n.shapes.find(i=>i.part==="turret");return e?this.m.makeRotationY(t.turret).setPosition(e.at).premultiply(t.matrix):null}showJeepGun(){const t=this.riding===null?null:this.seen.get(this.riding),e=(t==null?void 0:t.unit.defId)==="cobra_atgm_jeep"&&t.unit.hp>0&&t.matrix.elements[15]!==0?this.turretOf(t):null;this.jeepGun.visible=!!e,e&&this.jeepGun.matrix.copy(e),this.jeepGun.matrixWorldNeedsUpdate=!0}muzzle(t,e,n){const i=this.store.get(t.model);if(t.man||!i)return e.set(t.x+Math.cos(t.heading)*1.1,t.y+((t.unit.stillFor??0)>=1&&t.alt<.3?.5:1.45),t.z-Math.sin(t.heading)*1.1),n==null||n.set(Math.cos(t.heading),0,-Math.sin(t.heading)),e;const s=i.shapes.find(h=>h.part==="turret"),a=i.shapes.find(h=>h.part==="barrel"),o=a??s;if(!s||!o)return e.set(t.x,t.y+1.6,t.z);const l=x_(o);this.m.makeRotationY(t.turret).setPosition(s.at).premultiply(t.matrix);const c=a?this.m.multiply(new Pt().makeRotationZ(t.barrel).setPosition(a.at)):this.m;return e.copy(l).applyMatrix4(c),n==null||n.set(l.x-1,l.y,l.z).applyMatrix4(c).sub(e).negate().normalize(),e}noticeWrecks(t){var e,n,i;Vo.update(t.state);for(const s of[...Vo.list,...t.state.wrecks]){const a=this.hulks.get(s.id);if(a){a.last=this.frameNo,a.life=Math.max(Ec,s.life);continue}const o=s.maxLife-s.life<1;let l=null;for(const g of this.seen.values())!g.man&&g.unit.hp<=0&&Math.hypot(g.unit.x-s.x,g.unit.y-s.y)<2&&(l=g);const c=!!((e=s.kept)!=null&&e.general)&&t.canShareVision(t.getVisionTeam(),s.kept.team);if(!l&&!c&&!t.isPointInSight(s.x,s.y))continue;const[h,u]=[rt(s.x),rt(s.y)],d={seen:{x:h,z:u,heading:(l==null?void 0:l.heading)??-s.angle,model:(l==null?void 0:l.model)??this.guess(s),tint:l||s.kept?this.tint(t,(l==null?void 0:l.unit.team)??s.kept.team):new Yt(.3,.3,.25,0),turret:(l==null?void 0:l.turret)??.4},loose:null,last:this.frameNo,smoke:0,life:Math.max(Ec,s.life),general:!!((n=s.kept)!=null&&n.general),known:c,kept:!!s.kept};if(this.hulks.set(s.id,d),l&&this.seen.delete(l.id),!o)continue;const p=new b(h,this.land.height(h,u),u);this.fx.destroy(p,(g,_)=>this.ears.explosion(g,_)),this.fx.burn(p.setY(p.y+1.2),4.4,27),(i=this.store.get(d.seen.model))!=null&&i.shapes.some(g=>g.part==="barrel")&&(d.loose={y:0,v:it(12,16),turn:0,spin:it(2.5,5),out:0,side:Math.random()<.5?1:-1,rests:!1,trail:0})}}guess(t){if(t.kept&&rs[t.kept.defId])return rs[t.kept.defId];const e=Object.values(cn).find(n=>n.visualType===t.visualType&&rs[n.id]);return rs[(e==null?void 0:e.id)??"patton_m48"]}drawHulks(t,e){var n,i,s;for(const[a,o]of this.hulks){if(o.last!==this.frameNo){this.hulks.delete(a);continue}const{x:l,z:c,heading:h,model:u,tint:d,turret:p}=o.seen;if(!o.known&&!t.isPointInSight(l*oe,c*oe))continue;o.known=!0;const g=this.land.height(l,c);let _=null;const m=o.loose;if(m){if(!m.rests){m.v-=9.8*e,m.y+=m.v*e,m.turn+=m.spin*e,m.out+=e;const x=((i=(n=this.store.get(u))==null?void 0:n.shapes.find(T=>T.part==="turret"))==null?void 0:i.at.y)??1.4,R=m.out>1.35?.45-x:-.25;m.y<R?(m.rests=!0,m.y=R,this.fx.shake(this.v.set(l,g,c),1.1)):(m.trail-=e)<0&&m.out<2.4&&(m.trail=.05,this.fx.film("fire",this.v.set(l,g+1.6+m.y,c),1.7,.45),this.fx.puff("puffk",this.v,1.3,2.6,2.4,.8,.6))}const M=m.rests?new Pe(.35,1,.22):new Pe(m.turn,0,m.turn*.5);_=new Pt().makeTranslation(m.side*m.out*.9,m.y,m.out*1.5);const w=(s=this.store.get(u))==null?void 0:s.shapes.find(x=>x.part==="turret");if(w){const x=w.at;_.multiply(new Pt().makeTranslation(x.x,x.y,x.z)).multiply(new Pt().makeRotationFromEuler(M)).multiply(new Pt().makeTranslation(-x.x,-x.y,-x.z))}}const f=this.store.get(u);if(f&&this.crowd.put(f,this.place(this.m.clone(),l,g,c,h,this.land.slope(l,c,this.v,2),Jn),Jn,{tint:d,burnt:1,turret:p,barrel:-.06,loose:_}),(o.smoke-=e)<0&&o.life>5){const M=o.kept&&o.life<11;o.smoke=M?1.1:.5,this.fx.puff("puffk",this.v.set(l+it(-.6,.6),g+2.3,c+it(-.6,.6)),M?1.3:2.6,7,3.2,2.6,M?.3:.45)}}}noticeFallen(t){const e=t.state.elapsedTime;for(const n of this.seen.values()){if(n.frame===this.frameNo||(this.seen.delete(n.id),!n.man||n.unit.hp>0))continue;const i=ou(n.unit,t.state);if(i){const a={x:rt(i.x),z:rt(i.y)},o=Math.max(.5,Math.hypot(a.x-n.x,a.z-n.z)-rt(i.wide)*.2);this.visitors.push({x:n.x,z:n.z,heading:Math.atan2(-(a.z-n.z),a.x-n.x),model:n.model,tint:this.tint(t,n.unit.team),since:e,to:a,far:o});continue}const s=n.unit.defId==="rifleman"?Sc:wc;for(const[a,o]of s)this.fallen.push({x:n.x+a,z:n.z+o,heading:n.heading+it(-.6,.6),model:n.model,tint:this.tint(t,n.unit.team),since:e});this.fallen.length>90&&this.fallen.splice(0,this.fallen.length-90)}}takeFallen(t,e){const n=this.fallen.map(i=>Math.hypot(i.x-t,i.z-e)<1.6).lastIndexOf(!0);return n<0?null:this.fallen.splice(n,1)[0]}drawFallen(t){const e=t.state.elapsedTime;this.visitors=this.visitors.filter(n=>e>=n.since&&(e-n.since)*Tc<n.far);for(const n of this.visitors){const i=this.store.get(n.model),s=(e-n.since)*Tc,[a,o]=[n.x+Math.cos(n.heading)*s,n.z-Math.sin(n.heading)*s];this.m.makeRotationY(n.heading).scale(this.w.setScalar(Zs)).setPosition(a,this.land.height(a,o),o),i&&this.crowd.man(i,`run${Math.floor(s/(yc*Zs)*Js)%Js}`,this.m,n.tint)}this.fallen=this.fallen.filter(n=>e-n.since<_a&&e>=n.since);for(const n of this.fallen){const i=this.store.get(n.model);if(!i)continue;const s=e-n.since,a=this.land.height(n.x,n.z)-dn(s,_a-3,_a)*.6-this.trenches.depth(n.x,n.z);this.m.makeRotationY(n.heading).setPosition(n.x,a,n.z),this.crowd.man(i,s<.22?"fall0":"fall1",this.m,n.tint)}}drawBuildings(t,e){for(const i of t.state.buildings)this.showsBuilding(t,i)&&this.drawBuilding(t,i,e);for(const i of t.getRememberedBuildings()){const s=this.store.get(Qs(i));if(!s)continue;const a=this.buildingScale(i);this.crowd.put(s,this.standBuilding(this.m,i,a),a,{tint:this.tint(t,i.team),turret:-i.turretAngle},58,58)}for(const[i,s]of this.houses){if(s.frame===this.frameNo||(this.houses.delete(i),s.b.hp>0))continue;const a=new b().setFromMatrixPosition(s.at);this.rubble.push({model:s.model,at:s.at.clone(),scale:s.scale,tint:s.tint,p:a,wide:5*s.scale,since:t.state.elapsedTime,next:0}),this.fx.destroy(a,(o,l)=>this.ears.explosion(o,l))}const n=t.state.elapsedTime;this.rubble=this.rubble.filter(i=>n-i.since<va&&n>=i.since);for(const i of this.rubble){const s=n-i.since,a=this.store.get(i.model),o=dn(s,0,4.5)*.72+dn(s,va-4,va)*.4;if(a&&(this.m.copy(i.at).multiply(new Pt().makeRotationZ(dn(s,0,4)*.05)),this.m.elements[13]-=o*a.height*i.scale,this.crowd.put(a,this.m,i.scale,{tint:i.tint,burnt:.9},58,58)),s<3.6&&(i.next-=e)<0){i.next=.42;const l=this.v.set(i.p.x+it(-.8,.8)*i.wide,i.p.y+it(1,4),i.p.z+it(-.8,.8)*i.wide).clone();this.fx.film("blast",l,it(9,17)),this.fx.light(l,800),this.fx.scatter(l,12,9,!0),this.ears.explosion(l,1.8),this.fx.shake(l,1),Math.random()<.6&&this.fx.burn(l.setY(i.p.y+.6),it(2.6,4.2),it(9,14))}}}buildingScale(t){const e=Math.sqrt(t.tileW*t.tileH);return e*.533*(e===1?1.52:1)}standBuilding(t,e,n,i=0){const[s,a]=[rt(e.x),rt(e.y)],o=4*n,l=Math.max(this.land.height(s,a),this.land.height(s-o,a-o),this.land.height(s+o,a-o),this.land.height(s-o,a+o),this.land.height(s+o,a+o));return t.makeScale(n,n,n).setPosition(s,l+.02-i,a)}drawBuilding(t,e,n){const i=Qs(e),s=this.store.get(i);let a=this.houses.get(e.id);a||this.houses.set(e.id,a={b:e,model:i,at:new Pt,scale:1,tint:this.tint(t,e.team),frame:0,smoke:0,recoil:0}),a.frame=this.frameNo,a.b=e,a.model=i,a.tint=this.tint(t,e.team),a.scale=this.buildingScale(e);const o=e.underConstruction?Nt(e.constructionProgress??0,0,1):1;if(this.standBuilding(a.at,e,a.scale,s?(1-o)*s.height*a.scale*.94:0),!s)return;const l=1-e.hp/e.maxHp;this.crowd.put(s,a.at,a.scale,{tint:a.tint,burnt:e.underConstruction?0:Math.max(0,l-.25)*.55,turret:-e.turretAngle,kick:(e.recoil||0)*.3},58,58);const c=this.v.setFromMatrixPosition(a.at);if((a.smoke-=n)>0)return;a.smoke=.35;const h=4*a.scale;if(e.underConstruction||e.upgradingTo)this.fx.puff("puffw",c.set(c.x+it(-1,1)*h,this.land.height(c.x,c.z)+.8,c.z+it(-1,1)*h),2.4,2.4,1.6,.7,.4);else if(l>.35){const u=c.y+s.height*a.scale*.6,d=p=>this.w.set(c.x+Math.sin(e.id*7+p*2.4)*h*.6,u,c.z+Math.cos(e.id*5+p*3.1)*h*.6);this.fx.puff("puffk",d(0),2.2,6,3,2.4,.3+l*.3);for(let p=0;p<(l>.7?3:l>.5?1:0);p++)this.fx.film("fire",d(p),it(2,3.4),1.1)}}drawDerricks(t){for(const e of t.state.oilDerricks){if(!t.isFullVisionActive()&&t.state.map.fog[e.tileY*t.state.map.width+e.tileX]===0)continue;const n=this.store.get(this.derrickModel(e.owner===-1?null:e.faction))??this.store.get(this.derrickModel(null));n&&this.crowd.put(n,this.standBuilding(this.m,e,.8),.8,{tint:this.tint(t,e.owner)},58,58)}}takeEvents(t){for(const e of t.state.visualEvents)e.type==="crater"&&e.radius>=16&&t.isPointInSight(e.x,e.y)&&this.fx.scorch(rt(e.x),rt(e.y),rt(e.radius)*2)}drawShots(t,e){const{state:n}=t;for(const i of n.projectiles){let s=this.flights.get(i.id);if(!s){const l=t.isPointInSight(i.startX,i.startY)||t.isPointInSight(i.targetX,i.targetY);s=this.launch(t,i,l),this.flights.set(i.id,s)}s.frame=this.frameNo,s.p=i;const a=s.streak,o=Math.hypot(i.targetX-i.x,i.targetY-i.y);a.way=Math.max(a.way,Nt(1-o/Math.max(1,o+Math.hypot(i.x-i.startX,i.y-i.startY)),0,.995)),i.targetEntityId!==null&&i.damageType!=="artillery"&&this.target(t,i,a.to),s.heard&&i.damageType!=="bullet"&&i.damageType!=="shell"&&(s.smoke-=e)<0&&(s.smoke=.03,i.damageType!=="artillery"&&this.fx.puff("puffw",this.fx.pointOn(a,a.way,this.v),.7,1.4,2.4,.3,.5))}for(const[i,s]of this.flights)s.frame!==this.frameNo&&(this.flights.delete(i),s.streak.way=1,s.heard&&this.land_(t,s))}target(t,e,n){const[i,s]=[rt(e.targetX),rt(e.targetY)];let a=.1;if(e.targetPlaneId)a=38;else if(e.targetEntityId!==null){const o=this.seen.get(e.targetEntityId);a=o?o.man?o.alt>.3?1.5:1:1.5:t.state.buildings.some(l=>l.id===e.targetEntityId)?2.6:.1}return n.set(i,this.land.height(i,s)+a,s)}launch(t,e,n){var u;const i=e._shooterId,s=i!==void 0?this.seen.get(i)??null:null,a=new b;if(s){const d=this.w;if(this.muzzle(s,a,d),e.damageType==="bullet"&&!s.man){const p=Ac(s.unit)&&this.turretOf(s);p?a.copy(as).setX(as.x+.62).applyMatrix4(p):a.addScaledVector(d,-2.1).add(this.v.set(-d.z,0,d.x).multiplyScalar(.42))}}else{const[d,p]=[rt(e.startX),rt(e.startY)];a.set(d,this.land.height(d,p)+2.4,p)}const o=this.target(t,e,new b);e.damageType==="bullet"&&o.add(this.v.set(it(-.4,.4),it(-.4,.4),it(-.4,.4)));const l={from:a,to:o,way:0,kind:e.damageType==="bullet"?"bullet":"shell",own:t.canShareVision(t.getVisionTeam(),e.team),arc:e.damageType==="artillery"?a.distanceTo(o)*.24:a.distanceTo(o)*.012,after:0},c={p:e,streak:l,smoke:0,frame:this.frameNo,heard:n};if(!n)return c;this.fx.streaks.push(l);const h=s!==null&&s.id===this.riding;if(e.damageType==="bullet")this.fx.film("muzzle",a,h?.42:.9,.3),this.ears.rifle(a,h);else{const d=!(s!=null&&s.man);this.fx.film("muzzle",a,e.damageType==="atgm"&&d?2.6:d?5.4:2),this.fx.puff("puffw",a,d?2.4:1.4,2.2,2,.5,.5),this.fx.light(a,d?260:90),d&&e.damageType==="atgm"?this.ears.rocket(a,h):d?this.ears.cannon(a,h):this.ears.explosion(a,.7),this.fx.shake(a,d?.9:.3),d&&!h&&this.fx.puff("puffw",this.v.set(a.x,this.land.height(a.x,a.z)+.4,a.z),3,2,1.6,.4,.35)}return(u=this.onShot)==null||u.call(this,e,s,a),c}land_(t,e){var o,l;const{p:n,streak:i}=e,s=i.to;(o=this.onImpact)==null||o.call(this,n,s);const a=n.targetEntityId!==null&&!((l=this.seen.get(n.targetEntityId))!=null&&l.man)&&s.y-this.land.height(s.x,s.z)>.8;if(n.damageType==="bullet"){const c=Nt(s.distanceTo(this.eye)/55,.8,2.6);if(a){this.fx.film("hit",s,1.3*c,.35);for(let h=0;h<3;h++)this.fx.spark(s)}else this.fx.film("dust",this.v.set(s.x,s.y+.3*c,s.z),1.5*c,.55);return}n.targetPlaneId?(this.fx.film("blast",s,7),this.ears.explosion(s,.9)):a&&n.damageType!=="artillery"?(this.fx.strike(s,7),this.ears.explosion(s,1.3)):(this.fx.burst(s.setY(this.land.height(s.x,s.z)),n.damageType==="artillery"),this.ears.explosion(s,n.damageType==="artillery"?2:1.5)),this.fx.shake(s,n.damageType==="artillery"?1.4:.9)}planeHeight(t){const e=t.kind==="recon"?46:t.kind==="transport"?44:34;return t.kind==="falling"?Math.max(.5,e*dn(t.fallTime??0,0,2.4)):e}drawPlanes(t,e){let n=0;this.planeNear=null;for(const i of this.heights.keys())t.state.airstrikes.some(s=>s.id===i)||this.heights.delete(i);for(const i of t.state.airstrikes){if(!t.canShareVision(t.getVisionTeam(),i.team)&&!t.isPointInSight(i.x,i.y))continue;const s=i.kind==="recon"||i.shotDownAs==="recon"?"recon":i.kind==="transport"||i.shotDownAs==="paradrop"?"transport":"strike",a=Mc[Ni(i.faction)][s],o=this.store.get(a),[l,c]=[rt(i.x),rt(i.y)],h=i.kind==="falling",u=t.state.elapsedTime+i.id*1.7,d=g_[a],p=this.land.height(l,c),g=this.heights.get(i.id)??p,_=h?p:g+(p-g)*(1-Math.exp(-e*.5));this.heights.set(i.id,_);const m=_+this.planeHeight(i)+(d&&!h?Math.sin(u*.7)*.9:0),f=d?Math.sin(u*.5)*.09:0;if(o){const M=h?-.45:0;this.m.makeRotationY(-i.angle).multiply(new Pt().makeRotationZ(M)).multiply(new Pt().makeRotationX(h?(i.fallTime??0)*2.2:f)).setPosition(l,m,c),this.crowd.put(o,this.m,1,{tint:this.tint(t,i.team),burnt:h?.5:0},150,40);for(const[w,x,R]of(d==null?void 0:d.at)??[])for(const T of[R,-R]){if(n>=Rc)break;this.m2.makeRotationX(u*(h?5:17)+R).scale(this.w.setScalar(d.size)).setPosition(w,x,T).premultiply(this.m),this.propellers.setMatrixAt(n++,this.m2)}d&&(this.planeNear=Math.min(this.planeNear??1/0,this.eye.distanceTo(this.v.set(l,m,c))))}h&&Math.random()<e*30&&(this.fx.puff("puffk",this.v.set(l,m,c),3,5,2.6,.6,.6),this.fx.film("fire",this.v,4))}this.propellers.count=n,n&&(this.propellers.instanceMatrix.needsUpdate=!0)}drawParachutes(t){let e=0;for(const n of t.state.paradroppers){if(e>=40||!t.canShareVision(t.getVisionTeam(),n.team)&&!t.isPointInSight(n.x,n.y))continue;const[i,s]=[rt(n.x),rt(n.y)],a=this.land.height(i,s)+rt(n.altitude)*1.6,o=Math.sin(n.swayPhase)*.16;this.m.makeRotationZ(o).setPosition(i,a+3.4,s),this.chutes.setMatrixAt(e++,this.m);const l=this.store.get(is(n));this.m.makeRotationZ(o).setPosition(i,a,s),l&&this.crowd.man(l,"idle",this.m,this.tint(t,n.team))}this.chutes.count=e,e&&(this.chutes.instanceMatrix.needsUpdate=!0)}drawCrates(t){const e=t.state.crates;for(;this.crates.length<e.length;){const n=new fe(new Fe(1.5,1.1,1.1),new Le({color:new Lt("#8a6a3a")}));n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.crates.push(n)}for(const[n,i]of this.crates.entries()){const s=e[n];if(i.visible=!!s&&t.isPointInSight(s.x,s.y),!s)continue;const[a,o]=[rt(s.x),rt(s.y)];i.position.set(a,this.land.height(a,o)+.55,o),i.rotation.y=s.id}}nearestVehicle(t){let e=null;for(const n of this.seen.values()){if(n.man||n.id===this.riding)continue;const i=Math.hypot(n.x-t.x,n.z-t.z);i<90&&(!e||i<e.far)&&(e={far:i,speed:Math.abs(n.speed)})}return e}}const Cc=new WeakMap;function x_(r){let t=Cc.get(r);if(!t){r.geometry.computeBoundingBox();const{min:e,max:n}=r.geometry.boundingBox;t=new b(n.x,r.part==="barrel"?0:(e.y+n.y)*.6,0),Cc.set(r,t)}return t}const M_=new b(-.35,1.98,.42),Pc=5,y_=.015,xa=90,S_=60,w_=16,tr=600,E_=1.5,b_=6,T_=new b(-.2,1.555,-.36),Lc=new b(-.32,2.62,-.36),A_=new Yt(1,1,1,0),Dc=new b(0,1,0),R_=45,Ic=[{dots:1,shadow:2048,thrift:1},{dots:.85,shadow:1024,thrift:1},{dots:.72,shadow:1024,thrift:1.4},{dots:.6,shadow:1024,thrift:2}],Uc=330,C_=1.5,P_=2.2,Nc=30,Fc=3,L_=.25,be=r=>`<kbd>${r}</kbd>`,er="cobra_atgm_jeep",nr=(r,t)=>t?r.replace(/Fire the cannon/,"Fire a missile").replace(/cannon/g,"launcher").replace(/Cannon/g,"Launcher").replace(/^Tank$/,"Jeep"):r,D_=[["","Press car","car"],["","Tank","tank"],[`${be("↑")} ${be("↓")}`,"Drive forward and back","both"],[`${be("←")} ${be("→")}`,"Turn left and right","both"],["","(W A S D do the same)","both"],["Move the mouse","Move the cannon","tank"],[`Left click, ${be("Space")}`,"Fire the cannon","tank"],["Right click","Lock the cannon on an enemy, or let go","tank"],["Hold right click","Look around, the cannon stays","tank"],[be("F"),"Fire the machine gun (hold)","tank"],[be("X"),"Turn the cannon to the front","tank"],[be("Shift"),"Gun sight, closer view","tank"],["Drag the mouse","Look around","car"],[be("C"),"Camera: zoom in, follow a unit","car"],["","Command","both"],["Click your troops","Select them (Shift: add more)","car"],[`${be("1")} ${be("2")}`,"Select all tanks, all soldiers","both"],["Click the ground","Send them there","car"],["Click an enemy","Attack it","car"],[be("E"),"Send them where you aim","tank"],["","View","both"],[be("V"),"Inside or from behind","both"],["Mouse wheel","Zoom","both"],[be("H"),"Hide or show all buttons","both"],[be("F9"),"Pictures per second","both"],[`${be("Esc")} ${be("Esc")}`,"Back to the map","both"]];class F_{constructor(t){P(this,"root",null);P(this,"renderer");P(this,"scene");P(this,"cam");P(this,"sun");P(this,"land");P(this,"store");P(this,"crowd");P(this,"fx");P(this,"ears");P(this,"war");P(this,"car");P(this,"map");P(this,"cabin",null);P(this,"marks");P(this,"sim",null);P(this,"ready",!1);P(this,"ride",{kind:"car"});P(this,"seat","in");P(this,"yaw",0);P(this,"yawTo",0);P(this,"pitch",-.08);P(this,"pitchTo",-.08);P(this,"fov",66);P(this,"fovTo",66);P(this,"closeUp",!1);P(this,"keys",new Set);P(this,"pointer",{x:0,y:0,id:-1,moved:0,down:!1});P(this,"held",!1);P(this,"gun",{fire:!1,mg:!1});P(this,"driving",!1);P(this,"lastDrive","");P(this,"driveAt",0);P(this,"sight",{p:new b,target:null});P(this,"locked",null);P(this,"glance",null);P(this,"bumps",0);P(this,"filming",!1);P(this,"follows",null);P(this,"hull",0);P(this,"loose",!1);P(this,"cursor",null);P(this,"kick",0);P(this,"health",{id:-1,hp:0});P(this,"plates",[]);P(this,"backPlates",[]);P(this,"weather");P(this,"dip",0);P(this,"wasSpeed",0);P(this,"bars");P(this,"points");P(this,"shade",new Lt);P(this,"clear",new Map);P(this,"lostSince",0);P(this,"backs",new Map);P(this,"lastTime",0);P(this,"clock",0);P(this,"slowFor",0);P(this,"quickFor",0);P(this,"ratio",1);P(this,"fullRatio",1);P(this,"saving",0);P(this,"leastSaving",0);P(this,"triedFiner",!1);P(this,"noteUntil",0);P(this,"endedAt",0);P(this,"resting",!1);P(this,"glide",1);P(this,"leaving",!1);P(this,"byMap",!1);P(this,"from",{at:new b,turn:new je,fov:66,x:0,z:0});P(this,"fell",null);P(this,"escAt",-99);P(this,"lockTries",0);P(this,"showKeys",!0);P(this,"ray",new dh);P(this,"v",new b);P(this,"m",new Pt);P(this,"stop",new AbortController);P(this,"fps",60);P(this,"tellsFps",!1);P(this,"flags",[]);P(this,"plateArt",[!1,!0].map(t=>{const e=new ri(lu(6,t));return e.colorSpace=Me,e}));this.host=t}get isOpen(){return this.root!==null}get isReady(){return this.ready}get isAwake(){return this.ready&&!this.resting}get showsMap(){return this.byMap&&this.glide<.6}shows(t){return!this.root||this.sim===t}async open(t,e=null){this.sim=t;const n=document.createElement("div");n.id="view3d",n.innerHTML=`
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
      <div class="v-load"><h2>Going to the front</h2><p>Loading the battlefield in 3D</p><div class="v-meter"><i style="transform:scaleX(0)"></i></div></div>`,document.body.appendChild(n),this.root=n;const i=this.$(".v-picture");this.renderer=new C0({canvas:i,antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=zc,this.fullRatio=this.ratio=ir.light?1:Math.min(1.5,window.devicePixelRatio||1),this.marks=this.$(".v-marks").getContext("2d"),this.scene=new wd,this.cam=new Ye(66,1,.12,1700),this.sun=new Vd,this.weather=new z0(t.state.weather,this.scene,this.sun),this.scene.fog=new Eo(yr,this.weather.density),this.sun.shadow.mapSize.setScalar(ir.light?1024:2048),Object.assign(this.sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,near:10,far:330}),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.06,this.scene.add(this.sun,this.sun.target),this.store=new l_,this.crowd=new D0(this.scene),this.land=new W0(this.scene,this.store,t.state),this.fx=new $0(this.scene,this.land),this.ears=new Q0,this.war=new v_(t,this.scene,this.land,this.store,this.crowd,this.fx,this.ears),this.car=new c_(this.land);const s=new ge;s.setAttribute("position",new Kt([-10,12,0,0,-3,0,10,12,0,-7,10,.3,0,0,.3,7,10,.3],3)),s.setAttribute("color",new Kt([...Array(3).fill([.01,.015,.005]),...Array(3).fill([.33,.76,.045])].flat(),3)),this.bars=new He(new en(1,1),new Ke({fog:!1,toneMapped:!1}),tr),this.points=new He(s,new Ke({vertexColors:!0,fog:!1,toneMapped:!1,side:ze}),tr);for(const c of[this.bars,this.points])c.frustumCulled=!1,c.count=0,this.scene.add(c);this.map=new K0(this.$(".v-map")),this.listen(n,i),this.resize();const a=[this.fx.build(this.store),this.land.build(),...["press","cabin",...this.war.wanted(t)].map(c=>this.store.load(c))];let o=0;const l=n.querySelector(".v-load .v-meter i");await Promise.all(a.map(c=>c.then(()=>void(l.style.transform=`scaleX(${++o/a.length})`)))),this.root&&(this.fitCabin(),this.ready=!0,n.querySelector(".v-load").remove(),this.enter(e),this.loadRest(t))}resume(t){!this.ready||!this.resting||(this.resting=!1,this.root.hidden=!1,this.ears.wake(),this.war.forget(),this.resize(),this.enter(t))}enter(t){const e=this.sim;this.lastTime=e.state.elapsedTime,this.keys.clear(),this.glide=0,this.byMap=!0,this.leaving=!1,this.fell=null,this.escAt=-99,this.root.classList.remove("clean","drags","leaves"),this.ride={kind:"car"},this.sitInCar(),this.readVan(),this.car.settle();const n=t===null?null:e.state.units.find(i=>i.id===t);if(n&&(this.war.frame(e,0),this.canBoard(n)))return this.board(n);this.note(n?"You can only drive vehicles with a gun that turns. You sit in the press car.":"You sit in the press car. Nobody shoots at you here. Press C or the Camera button to film.",8e3),this.refresh()}leave(){var n;if(this.leaving)return;const{x:t,z:e}=((n=this.fell)==null?void 0:n.at)??this.ridden??this.car;this.leaving=!0,this.fell=null,this.leaveDriving(),this.freeMouse(),this.note(""),this.glide=1,this.byMap=!0,this.from.at.copy(this.cam.position),this.from.turn.copy(this.cam.quaternion),this.from.fov=this.cam.fov,this.from.x=t,this.from.z=e,this.host.left({x:t*oe,y:e*oe})}rest(){this.leaveUnit(),this.film(!1),this.note(""),this.ears.rest(),Ie.byHand=!1,this.resting=!0,this.root.hidden=!0,this.root.classList.remove("leaves")}readVan(){const{car:t}=this;t.x=rt(Ie.x),t.z=rt(Ie.y),t.heading=-Ie.angle,t.speed=rt(Ie.speed)}driveCar(t,e){const n=this.wheel();(n.gas||n.turn)&&Ie.halt();const i=this.ride.kind==="car"&&!Ie.underWay;if(Ie.byHand=i,!i){this.readVan(),this.car.roll(t);return}this.car.drive(n,t,e,this.war),Ie.x=this.car.x*oe,Ie.y=this.car.z*oe,Ie.angle=-this.car.heading,Ie.speed=this.car.speed*oe}async loadRest(t){for(const e of this.war.later(t)){if(!this.root)return;await this.store.load(e)}}step(t){this.frame(t)}fitCabin(){var n;const t=(n=this.store.get("cabin"))==null?void 0:n.shapes[0];if(!t)return;const{map:e}=t.material;this.cabin=new fe(t.geometry,new Ke({map:e,side:ze,fog:!1})),this.cabin.matrixAutoUpdate=!1,this.cabin.frustumCulled=!1,this.cabin.visible=!1,this.scene.add(this.cabin)}close(){var e,n,i,s,a,o;if(!this.root)return;const t=this.ready&&!this.resting?{x:this.cam.position.x*oe,y:this.cam.position.z*oe}:null;this.leaveUnit(),this.freeMouse(),Ie.byHand=!1,this.stop.abort(),(e=this.ears)==null||e.dispose(),(n=this.crowd)==null||n.dispose(),(i=this.store)==null||i.dispose(),(s=this.scene)==null||s.traverse(l=>{const c=l;if(c.isMesh){c.geometry.dispose();for(const h of[c.material].flat())h.dispose()}});for(const l of this.plateArt)l.dispose();(a=this.renderer)==null||a.dispose(),(o=this.renderer)==null||o.forceContextLoss(),this.root.remove(),this.root=null,this.ready=!1,this.sim=null,this.resting=!1,t&&this.host.left(t)}$(t){return this.root.querySelector(t)}resize(){if(!this.root)return;const[t,e]=[window.innerWidth,window.innerHeight];this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1);const n=Math.min(2,window.devicePixelRatio||1);this.marks.canvas.width=t*n,this.marks.canvas.height=e*n,this.marks.setTransform(n,0,0,n,0,0),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}frame(t){const{sim:e}=this;if(!this.root||!this.isAwake||!e)return;const n=Nt(e.state.elapsedTime-this.lastTime,0,.25);this.lastTime=e.state.elapsedTime,this.clock+=t;const i=n>0?1:0;this.pace(t),this.driveCar(t*i,e),!this.leaving&&this.ride.kind==="unit"&&!e.state.units.some(a=>a.id===this.ride.id&&a.hp>0)&&this.lostTank(),this.war.riding=this.ride.kind==="unit"?this.ride.id:null,this.feelHits(t),this.cam.updateMatrixWorld(),this.crowd.begin(this.cam,window.innerHeight*this.ratio),this.war.eye.setFromMatrixPosition(this.cam.matrixWorld),this.war.frame(e,n),this.land.frame(this.crowd,this.weather.density),this.drawCar(),this.crowd.end(),this.fx.frame(t,i,this.cam,this.clock,this.weather.density),this.moveCamera(t),this.aim(),this.steerUnit(),this.listenIn(t,i),this.lightUp();const s=this.ride.kind==="car"&&this.seat==="in"&&!this.fell&&this.glide>=1?2.4:0;this.weather.frame(t*i,this.cam,s)&&this.ears.thunder(),this.placePlates(e),this.drawBars(e),this.renderer.render(this.scene,this.cam),this.drawMarks(e),this.map.frame(e,this.war,this.cam,t),this.tellFacts(e),this.tellEdge(),this.noteUntil&&this.clock>this.noteUntil&&this.note(""),e.state.status!=="playing"&&(this.endedAt||(this.endedAt=this.clock),this.clock-this.endedAt>5&&this.leave()),this.leaving&&this.glide<=0&&this.rest()}feelHits(t){const{war:e,health:n}=this;e.rattle*=Math.exp(-t*1.9);const i=this.ridden;if(!i)return;const{id:s,hp:a,maxHp:o}=i.unit,l=n.id===s?n.hp-a:0;if(this.health={id:s,hp:a},l<o*y_)return;const c=a/l,h=c<=1?1:c<=2||a<o*.15?.75:.2;if(e.rattle=Math.max(e.rattle,h),h<.5)return;const u=new b(i.x,i.y+1.8,i.z);this.fx.scatter(u,14,7,!0);for(let d=0;d<8;d++)this.fx.spark(u);this.ears.explosion(u,1+h)}pace(t){this.fps+=(1/Math.max(t,.001)-this.fps)*.05;const e=this.glide>=1&&!this.leaving;this.slowFor=e&&this.fps<R_?this.slowFor+t:0,this.quickFor=e&&this.fps>57?this.quickFor+t:0,this.slowFor>2.5&&this.saving<Ic.length-1?(this.triedFiner&&(this.leastSaving=this.saving+1),this.save(this.saving+1)):this.quickFor>20&&this.saving>this.leastSaving&&(this.triedFiner=!0,this.save(this.saving-1))}save(t){var o;this.slowFor=this.quickFor=0,this.saving=t;const{dots:e,shadow:n,thrift:i}=Ic[t];this.ratio=this.fullRatio*e,this.crowd.thrift=i,this.resize();const s=Math.min(n,ir.light?1024:2048),a=this.sun.shadow;a.mapSize.x!==s&&(a.mapSize.setScalar(s),(o=a.map)==null||o.dispose(),a.map=null)}wheel(){if(this.fell)return{gas:0,turn:0};const t=(...e)=>e.some(n=>this.keys.has(n))?1:0;return{gas:t("w","arrowup")-t("s","arrowdown"),turn:t("a","arrowleft")-t("d","arrowright")}}carMatrix(){const{car:t}=this;return this.war.place(this.m,t.x,this.land.height(t.x,t.z),t.z,t.heading,t.up,1)}drawCar(){const t=this.ride.kind==="car"&&this.seat==="in"&&!this.fell,e=this.carMatrix();this.cabin&&(this.cabin.visible=t,this.cabin.matrix.copy(e),this.cabin.matrixWorldNeedsUpdate=!0);const n=this.store.get("press");n&&!t&&!(this.filming&&this.ride.kind==="car")&&this.crowd.put(n,e,1,{tint:A_,run:this.car.run},120,1)}get ridden(){return this.ride.kind==="unit"?this.war.seen.get(this.ride.id)??null:null}look(t,e){return new je().setFromEuler(new Pe(e,t-Math.PI/2,0,"YXZ"))}followCursor(t){if(!this.loose||!this.cursor||this.glance)return;const e=(i,s)=>Math.sign(i)*Math.max(0,Math.abs(i)-s)/(1-s),n=Nt(this.fov/62,.2,1);this.yawTo-=e(this.cursor.x/window.innerWidth*2-1,.3)*1.9*n*t,this.pitchTo=Nt(this.pitchTo-e(this.cursor.y/window.innerHeight*2-1,.6)*.6*n*t,-.6,.3)}filmIt(t){if(this.follows===null)return;const e=this.war.seen.get(this.follows);if(!e||e.unit.hp<=0){this.follows=null;return}const n=new b(e.x,e.y+(e.man?1:1.6),e.z).applyMatrix4(new Pt().copy(t).invert()).sub(Lc);this.yawTo=this.yaw+Be(Math.atan2(-n.z,n.x)-this.yaw),this.pitchTo=Math.atan2(n.y,Math.hypot(n.x,n.z))}film(t){t!==this.filming&&(this.filming=t,this.follows=null,t&&(this.seat="hatch"),this.fovTo=t?34:66,this.note(t?"Camera: turn the mouse wheel to zoom. Click a tank or soldier to follow it.":"",7e3),this.refresh())}moveCamera(t){var a,o;const{cam:e}=this,n=1-Math.exp(-t*16);this.yaw+=(this.yawTo-this.yaw)*n,this.pitch+=(this.pitchTo-this.pitch)*n,this.fov+=((this.closeUp?Math.min(20,this.fovTo):this.fovTo)-this.fov)*n,e.fov=this.fov;const i=this.ridden;let s=0;if(i){const l=Be(i.heading-this.hull);this.hull=i.heading,this.closeUp||(this.yaw+=l,this.yawTo+=l),this.followCursor(t);const c=this.v.set(i.x,i.y,i.z),h=this.look(this.yaw,this.pitch);if(s=Math.abs(i.speed),this.seat==="chase"&&!this.closeUp){const{back:u,high:d}=da(i.unit.defId);e.position.set(c.x-Math.cos(this.yaw)*u*Math.cos(this.pitch),c.y+d-Math.sin(this.pitch)*u,c.z+Math.sin(this.yaw)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7)}else if(i.unit.defId===er)e.position.copy(M_).applyMatrix4(i.matrix);else{const u=(o=(a=this.store.get(i.model))==null?void 0:a.shapes.find(p=>p.part==="turret"))==null?void 0:o.at,d=(u?u.y+1.62:3.1)*Jn;e.position.set(u?u.x:0,0,0).applyAxisAngle(Dc,i.heading).add(c).addScaledVector(i.up,d)}e.quaternion.copy(h)}else{const{car:l}=this,c=this.carMatrix();if(s=Math.abs(l.speed),this.filming&&this.filmIt(c),this.fell)this.watchItBurn(t);else if(this.seat==="chase"){const h=l.heading+this.yaw,u=8.5;e.position.set(l.x-Math.cos(h)*u*Math.cos(this.pitch),this.land.height(l.x,l.z)+3.4-Math.sin(this.pitch)*u,l.z+Math.sin(h)*u*Math.cos(this.pitch)),e.position.y=Math.max(e.position.y,this.land.height(e.position.x,e.position.z)+.7),e.quaternion.copy(this.look(h,this.pitch))}else e.position.copy(this.seat==="in"?T_:Lc).applyMatrix4(c),e.quaternion.setFromRotationMatrix(c).multiply(this.look(this.yaw,this.pitch))}if(this.kick*=Math.exp(-t*6),!matchMedia("(prefers-reduced-motion: reduce)").matches){const l=this.clock,c=i?da(i.unit.defId):cc,h=Nt(this.fov/62,.15,1),u=Nt(s/8,0,1.4),{hum:d}=c,p=u*c.bump,g=this.fx.jolt**2*.055;this.bumps+=t*(3+s*2.4)*c.beat;const _=t>0?Nt((s-this.wasSpeed)/t,-14,14):0;this.wasSpeed=s,this.dip+=(_*.0016*c.dip-this.dip)*(1-Math.exp(-t*5)),e.rotateX(this.dip*h),e.position.y+=Math.sin(l*61)*d*.6+(Math.sin(this.bumps)+.6*Math.sin(this.bumps*2.7+1))*p*1.6+Math.sin(l*37)*this.fx.jolt*.07,e.rotateZ((Math.sin(l*43)*(d*.5+g)+Math.sin(this.bumps*.8+2)*p*.5)*h),e.rotateX((Math.sin(l*53+1)*(d*.4+g)+Math.sin(this.bumps*1.3)*p*.45+this.kick*.045)*h),e.rotateY(Math.sin(l*47+3)*g*.8*h);const m=this.war.rattle;m>.02&&(e.position.x+=Math.sin(l*41)*.3*m,e.position.y+=Math.sin(l*34+1)*.36*m,e.position.z+=Math.sin(l*38+2)*.3*m,e.rotateZ(Math.sin(l*29)*.075*m*h),e.rotateX(Math.sin(l*36+1)*.045*m*h),e.rotateY(Math.sin(l*32+2)*.045*m*h))}this.glideCamera(t),e.near=this.seat==="in"&&!i?.05:.12,e.updateProjectionMatrix(),e.updateMatrixWorld()}glideCamera(t){this.leaving?this.glide=Math.max(0,this.glide-t/P_):this.glide<1&&(this.glide=Math.min(1,this.glide+t/C_));const{cam:e}=this;if(this.byMap)return this.glideToMap();if(this.glide>=1)return;const n=this.glide*this.glide*(3-2*this.glide),{x:i,z:s}=this.ridden??this.car,a=this.v.set(i,this.land.height(i,s)+62,s+50),o=new je().setFromEuler(new Pe(-Math.atan2(62,50),0,0));e.quaternion.copy(o.slerp(e.quaternion,n)),e.position.lerpVectors(a,e.position,n)}glideToMap(){const{cam:t,from:e}=this,n=this.root.style,i=this.scene.fog;if(this.glide>=1&&!this.leaving){this.byMap=!1,t.clearViewOffset(),n.opacity="",i.density=this.weather.density;return}const s=1-this.glide,a=s*s*(3-2*s);this.leaving||(e.at.copy(t.position),e.turn.copy(t.quaternion),e.fov=t.fov,{x:e.x,z:e.z}=this.ridden??this.car);const o=Nt((s-.6)/.4,0,1);if(this.root.classList.toggle("leaves",this.leaving||s>.4),n.opacity=String(1-o*o*(3-2*o)),i.density=this.weather.density*(1-a),matchMedia("(prefers-reduced-motion: reduce)").matches)return;const{x:l,z:c}=e,h=this.host.onScreen({x:l*oe,y:c*oe}),[u,d]=[window.innerWidth,window.innerHeight],p=d/(2*Math.tan(Nc*Math.PI/360)*h.perUnit*oe),g=Math.asin(cu),_=this.v.set(l,this.land.height(l,c),c),m=Math.max(1.5,p/Math.max(4,e.at.distanceTo(_)));_.y+=Math.sin(g)*p,_.z+=Math.cos(g)*p,t.position.lerpVectors(e.at,_,(m**a-1)/(m-1)),t.quaternion.slerpQuaternions(e.turn,new je().setFromEuler(new Pe(-g,0,0)),Math.min(1,a*1.25)),t.fov=e.fov+(Nc-e.fov)*a,t.setViewOffset(u,d,(u/2-h.x)*a,(d/2-h.y)*a,u,d)}lightUp(){const{cam:t,sun:e}=this;t.getWorldDirection(this.v);const n=Math.hypot(this.v.x,this.v.z)||1,i=Math.round((t.position.x+this.v.x/n*40)/6)*6,s=Math.round((t.position.z+this.v.z/n*40)/6)*6;e.target.position.set(i,this.land.height(i,s),s),e.position.copy(e.target.position).addScaledVector(Po,160)}listenIn(t,e){const n=this.ridden,{gas:i}=this.wheel();let s=0;for(const a of this.fx.fires)s+=a.size/(1+(a.far/7)**2);this.ears.frame({at:this.cam.position,turn:this.cam.quaternion,speed:n?n.speed:this.car.speed,gas:i!==0||!!n&&!this.driving&&Math.abs(n.speed)>1,feel:n?da(n.unit.defId):cc,plane:this.war.planeNear,rain:this.weather.rains,sirens:this.war.bystanders.sirens,cabin:!n&&this.seat==="in"&&!this.fell,turning:!!n&&Math.abs(Be(-n.unit.turretAngle-(n.turret+n.heading)))>.05,other:this.war.nearestVehicle(this.cam.position),fire:s,quiet:e===0||this.leaving&&this.glide<.45},t)}rayAt(t,e){return this.ray.setFromCamera(new Ut(t/window.innerWidth*2-1,1-e/window.innerHeight*2),this.cam),this.ray.ray}groundOn(t,e,n){const i=new b;let s=e;for(let a=e;a<n;a+=Math.max(.6,a*.02)){if(t.at(a,i),i.y<this.land.height(i.x,i.z)){let[o,l]=[s,a];for(let c=0;c<12;c++){const h=(o+l)/2;t.at(h,i),i.y<this.land.height(i.x,i.z)?l=h:o=h}return t.at(l,i)}s=a}return null}boxOf(t){const[e,n]=[rt(t.x),rt(t.y)];return{x:e,z:n,y:this.land.height(e,n),w:rt(t.tileW*14),d:rt(t.tileH*14),h:t.tileW>1?5.5:2.6}}hitBy(t,e,n,i=5){const s=this.sim,o={p:this.groundOn(t,i,e)??t.at(e,new b),target:null};let l=t.origin.distanceTo(o.p)+5;const c=new b;for(const h of this.war.seen.values()){if(h.id===this.war.riding||h.unit.hp<=0)continue;c.set(h.x,h.y+(h.man?.9:1.3),h.z);const u=this.v.subVectors(c,t.origin).dot(t.direction);u<i||u>l||Math.sqrt(t.distanceSqToPoint(c))>(h.man?.9:2.4)+u*n||(l=u,o.p.copy(c),o.target=h.unit)}for(const h of s.state.buildings){if(!s.isBuildingInSight(h))continue;const u=this.boxOf(h),d=Math.hypot(u.x-t.origin.x,u.z-t.origin.z);if(!(d>l+12)){for(let p=Math.max(i,d-9);p<d+9&&p<l;p+=.5)if(t.at(p,c),!(Math.abs(c.x-u.x)>u.w||Math.abs(c.z-u.z)>u.d||c.y>u.y+u.h||c.y<u.y-1)){l=p,o.p.copy(c),o.target=h;break}}}return o}aim(){var s;const t=this.ridden;if(!t)return;if(((s=this.locked)==null?void 0:s.kind)==="unit"&&!this.isInView(this.war.seen.get(this.locked.id)??t)||(this.lostSince=this.clock),this.locked&&(!this.canLock(this.locked)||this.clock-this.lostSince>E_)){const a=this.locked.hp<=0;this.locked=null,this.say(a?"Target destroyed. The mouse moves the cannon again.":"You lost sight of the target. The mouse moves the cannon again.",3e3)}if(this.locked){this.sight={p:this.middleOf(this.locked),target:this.locked};return}const n=this.glance;if(n){const a=t.heading+n.yaw;this.sight={p:new b(t.x+Math.cos(a)*n.far,t.y+n.up,t.z-Math.sin(a)*n.far),target:n.sight.target};return}const i=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2};this.sight=this.hitBy(this.rayAt(i.x,i.y),Uc,.004,this.seat==="chase"?15:5)}middleOf(t){const e=t.kind==="unit"?this.war.seen.get(t.id):null;if(e)return new b(e.x,e.y+(e.man?.9:1.3),e.z);const n=t.kind==="building"?this.boxOf(t):null;return n?new b(n.x,n.y+n.h/2,n.z):this.sight.p}canLock(t){const e=this.sim;return t.hp<=0||!e.canAttack(e.state.localPlayerId,t.team)?!1:t.kind==="building"?e.state.buildings.includes(t)&&e.isBuildingInSight(t):this.war.seen.has(t.id)}startGlance(){const t=this.ridden;if(!t)return;const{p:e}=this.sight;this.glance={since:this.clock,turned:0,yaw:Be(Math.atan2(-(e.z-t.z),e.x-t.x)-t.heading),pitch:this.pitchTo,far:Math.hypot(e.x-t.x,e.z-t.z),up:e.y-t.y,sight:this.sight}}endGlance(){const[t,e]=[this.glance,this.ridden];if(this.glance=null,!t||!e)return;if(this.clock-t.since>L_||t.turned>40){if(this.locked)return;this.yawTo=this.yaw+Be(e.heading+t.yaw-this.yaw),this.pitchTo=t.pitch;return}const n=this.loose&&this.cursor||{x:window.innerWidth/2,y:window.innerHeight/2},i=this.hitBy(this.rayAt(n.x,n.y),Uc,.02,this.seat==="chase"?15:5).target,s=i&&this.canLock(i)?i:null;!s&&!this.locked?this.say("Right click on an enemy to lock the cannon on it. Hold the right button to look around.",4e3):s?this.say("Locked. The cannon follows this enemy, and you can look around. Right click beside it to let go.",4500):this.say("The mouse moves the cannon again.",2500),this.locked=s}mine(t){return!this.host.watching()&&this.sim.canCommandUnit(this.sim.state.localPlayerId,t)&&t.hp>0}select(t,e){const{state:n}=this.sim,i=e&&t.every(a=>a.selected);if(!e){for(const a of n.units)a.selected=!1;for(const a of n.buildings)a.selected=!1}for(const a of t)a.selected=!i;this.refresh();const s=n.units.filter(a=>a.selected).length;s&&this.note(`${s} selected. ${this.ride.kind==="car"?"Click the ground to send them.":"Press E to send them where you aim."}`,3e3)}selected(){var t;return((t=this.sim)==null?void 0:t.state.units.filter(e=>e.selected&&this.mine(e)))??[]}selectAll(t){const e=this.war.riding;this.select(this.sim.state.units.filter(n=>{var i,s;return this.mine(n)&&n.id!==e&&!((i=cn[n.defId])!=null&&i.isHarvester)&&((s=cn[n.defId])==null?void 0:s.category)==="infantry"===t}),!1)}send(t){const e=this.selected();if(e.length===0)return;const n=this.sim,i=t.target&&n.canAttack(n.state.localPlayerId,t.target.team)?t.target:null;this.host.orderTo(t.p.x*oe,t.p.z*oe,(i==null?void 0:i.id)??null),this.flags.push({p:t.p.clone(),t:0,foe:!!i}),this.note(i?"Attacking":e.length===1?"On the way":`All ${e.length} are on the way`,1800)}click(t){const e=this.hitBy(this.rayAt(t.clientX,t.clientY),420,this.filming?.03:.012,this.ride.kind==="car"&&this.seat==="chase"?10:3),n=e.target;if(this.filming){this.follows=(n==null?void 0:n.kind)==="unit"?n.id:null,(n==null?void 0:n.kind)==="unit"&&this.note(`The camera follows the ${cn[n.defId].shortName}. Drag the mouse to let go.`,4e3);return}(n==null?void 0:n.kind)==="unit"&&this.mine(n)?this.select([n],t.shiftKey):this.selected().length&&this.send(e)}canBoard(t){var n,i;const e=cn[t.defId];return this.mine(t)&&t.team===this.sim.state.localPlayerId&&(e==null?void 0:e.category)==="vehicles"&&(t.defId===er?!!this.store.get("jeep"):!!((i=this.store.get(((n=this.war.seen.get(t.id))==null?void 0:n.model)??""))!=null&&i.shapes.some(s=>s.part==="barrel")))}boardable(){const t=this.selected().find(i=>this.canBoard(i));if(t)return t;let e=null,n=1/0;for(const i of this.sim.state.units){if(!this.canBoard(i)||cn[i.defId].visualType==="artillery")continue;const s=Math.hypot(rt(i.x)-this.cam.position.x,rt(i.y)-this.cam.position.z);s<n&&([e,n]=[i,s])}return e}board(t){var e;this.leaveUnit(),this.fell=null,this.film(!1),this.ride={kind:"unit",id:t.id},t.selected=!1,this.seat="chase",this.fovTo=66,this.cursor=null,this.hull=((e=this.war.seen.get(t.id))==null?void 0:e.heading)??-t.angle,this.yaw=this.yawTo=-t.turretAngle,this.pitch=this.pitchTo=-.05,this.driving=!0,this.lastDrive="",this.glide===1&&this.changeSeat(),this.lockTries=0,this.loose=!0,this.holdMouse(),this.say(`Arrow keys drive the ${cn[t.defId].shortName}. The mouse moves the cannon. Click or Space fires it, F fires the machine gun. Right click locks the cannon on an enemy.`,9e3),this.refresh()}changeSeat(){this.leaving||(this.glide=.35,this.byMap=!1)}leaveDriving(){this.driving&&this.ride.kind==="unit"&&this.sim&&this.host.command({type:"drive",team:this.sim.state.localPlayerId,unitId:this.ride.id,off:!0}),this.driving=!1}leaveUnit(){this.ride.kind!=="unit"||!this.sim||(this.leaveDriving(),this.gun={fire:!1,mg:!1},this.locked=this.glance=null,this.closeUp=!1)}toCar(){this.leaveUnit(),this.ride={kind:"car"},this.sitInCar(),this.freeMouse(),this.changeSeat(),this.refresh()}sitInCar(){this.filming=this.closeUp=!1,this.follows=null,this.seat="in",this.fov=this.fovTo=66,this.yaw=this.yawTo=0,this.pitch=this.pitchTo=-.08}lostTank(){var n,i;const t=this.ridden,{yaw:e}=this;if(this.driving=!1,this.toCar(),t&&!this.leaving){this.fell={at:new b(t.x,t.y,t.z),yaw:e,t:0},this.glide=1,this.war.rattle=1.3;const s=(i=(n=this.sim.state.wrecks.filter(o=>{var l;return(l=o.kept)==null?void 0:l.general}).pop())==null?void 0:n.kept)==null?void 0:i.paid,a=s?` Losing the General cost you $${s.toLocaleString("en-US")}.`:"";this.note(`Your ${t.unit.defId===er?"jeep":"tank"} was destroyed.${a} Its wreck stays here until the battle ends.`,Pc*1e3)}else this.backInCar()}backInCar(){this.fell=null,this.changeSeat(),this.note("You are back in the press car, where you left it.",5e3)}watchItBurn(t){const e=this.fell;e.t+=t;const n=e.yaw+e.t*.16,i=13+e.t*1.3,{cam:s}=this;s.position.set(e.at.x-Math.cos(n)*i,e.at.y+4.6+e.t*.35,e.at.z+Math.sin(n)*i),s.position.y=Math.max(s.position.y,this.land.height(s.position.x,s.position.z)+.9),s.up.copy(Dc),s.lookAt(e.at.x,e.at.y+2.6,e.at.z),e.t>Pc&&this.backInCar()}steerUnit(){const{ride:t,sim:e}=this;if(t.kind!=="unit"||!this.driving||!e||this.glide<1)return;const{gas:n,turn:i}=this.wheel(),{p:s,target:a}=this.sight,o={type:"drive",team:e.state.localPlayerId,unitId:t.id,gas:n,turn:-i,x:Math.round(s.x*oe),y:Math.round(s.z*oe),targetId:a&&e.canAttack(e.state.localPlayerId,a.team)?a.id:null,fire:this.gun.fire,mg:this.gun.mg},l=JSON.stringify(o),c=this.gun.fire;l===this.lastDrive||!c&&this.clock-this.driveAt<.05||(this.lastDrive=l,this.driveAt=this.clock,this.host.command(o),this.gun.fire=!1)}onScreen(t){return this.v.copy(t).project(this.cam),this.v.z<1?{x:(this.v.x+1)*window.innerWidth/2,y:(1-this.v.y)*window.innerHeight/2}:null}placePlates(t){let e=0;const n=(i,s,a,o)=>{var d;const l=this.cam.position.distanceTo(this.v.set(i,s,a));if(l>xa||this.root.classList.contains("clean"))return;const c=(d=this.plates)[e]??(d[e]=this.makePlate());e++;const h=c.material,u=this.plateArt[o?1:0];h.map!==u&&(h.map=u),h.opacity=Nt((xa-l)/(xa-S_),0,1),c.position.copy(this.v),c.quaternion.copy(this.cam.quaternion),c.visible=!0};for(const{general:i,known:s,seen:a}of this.war.hulks.values())i&&(s||t.isPointInSight(a.x*oe,a.z*oe))&&n(a.x,this.land.height(a.x,a.z)+4.6,a.z,!0);for(const i of this.war.seen.values())Go(i.unit)&&i.id!==this.war.riding&&n(i.x,i.y+4.8,i.z,!1);for(;e<this.plates.length;e++)this.plates[e].visible=!1;this.screwOnPlates()}screwOnPlates(){let t=0;for(const e of this.war.seen.values()){const n=!e.man&&Go(e.unit)&&!(e.id===this.war.riding&&this.war.hideRidden)&&this.store.get(e.model);if(!n||e.matrix.elements[15]===0)continue;let i=this.backs.get(e.model);i||this.backs.set(e.model,i=I_(n));let s=this.backPlates[t];s||(s=this.backPlates[t]=new fe(new en(1.05,.38).rotateY(-Math.PI/2),new Le({map:this.plateArt[0],emissive:"#ffffff",emissiveMap:this.plateArt[0],emissiveIntensity:.25,alphaTest:.5})),s.matrixAutoUpdate=!1,s.frustumCulled=!1,this.scene.add(s)),t++,s.matrix.copy(e.matrix).multiply(this.m.makeTranslation(i.x,i.y,i.z)),s.visible=!0}for(;t<this.backPlates.length;t++)this.backPlates[t].visible=!1}makePlate(){const t=new fe(new en(3.2,1.15),new Ke({map:this.plateArt[0],transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}));return t.renderOrder=5,this.scene.add(t),t}drawBars(t){let e=0,n=0;const i=t.getVisionTeam(),s=new b,{bars:a,points:o,cam:l}=this,c=2*Math.tan(l.fov*Math.PI/360)/window.innerHeight,[h,u]=[new b(1,0,0).applyQuaternion(l.quaternion),new b(0,1,0).applyQuaternion(l.quaternion)],d=l.getWorldDirection(new b);if(!this.root.classList.contains("clean"))for(const p of this.war.seen.values()){if(e>tr-2)break;const g=l.position.distanceTo(s.set(p.x,p.y+(p.man?2.3:3.6),p.z));if(p.id===this.war.riding||g>260)continue;const{unit:_}=p,m=t.canAttack(i,_.team);if(!_.selected&&g>=130||!_.selected&&!m&&_.hp>=_.maxHp)continue;const f=this.v.subVectors(s,l.position).dot(d);if(f<1||!this.isInView(p))continue;const M=c*f,w=Nt(900/g,14,p.man?34:64),x=Nt(_.hp/_.maxHp,0,1),R=(T,C,D,E,y,I)=>{this.m.compose(this.v.copy(s).addScaledVector(h,T*M).addScaledVector(u,C*M).addScaledVector(d,-I),l.quaternion,new b(D*M,E*M,1)),a.setMatrixAt(e,this.m),a.setColorAt(e++,this.shade.set(y))};R(0,0,w+2,5,"#0b0f16",0),R(-w*(1-x)/2,0,Math.max(.5,w*x),3,m?"#ff6a4d":x>.5?"#7fd66b":"#f2b33d",.02+f*.002),!(!_.selected||n>=tr)&&(this.m.compose(this.v.copy(s).addScaledVector(u,4*M),l.quaternion,new b(M,M,1)),o.setMatrixAt(n++,this.m))}a.count=e,o.count=n,a.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}isInView(t){let e=this.clear.get(t.id);return(!e||this.clock>e.until)&&(e={until:this.clock+.15+Math.random()*.1,clear:this.isClear(new b(t.x,t.y+(t.man?1.4:1.9),t.z))},this.clear.set(t.id,e)),e.clear}isClear(t){const e=this.cam.position,n=e.distanceTo(t),i=new _r(e.clone(),t.clone().sub(e).normalize());if(this.groundOn(i,1,n-1.5))return!1;const s=new Bn,a=new b;for(const o of this.sim.state.buildings){if(!this.sim.isBuildingInSight(o))continue;const l=this.boxOf(o);if(s.min.set(l.x-l.w*.8,l.y-1,l.z-l.d*.8),s.max.set(l.x+l.w*.8,l.y+l.h*.7,l.z+l.d*.8),!(s.containsPoint(e)||s.containsPoint(t))&&i.intersectBox(s,a)&&e.distanceTo(a)<n-1)return!1}return!0}drawMarks(t){const{marks:e}=this;if(e.clearRect(0,0,window.innerWidth,window.innerHeight),this.root.classList.contains("clean"))return;const n=new b;this.flags=this.flags.filter(i=>(i.t+=1/60)<1.6);for(const i of this.flags){e.strokeStyle=i.foe?"#ff5a3c":"#9be23c",e.lineWidth=3,e.globalAlpha=Nt(1.6-i.t,0,1),e.beginPath();const s=2.2+2*Math.exp(-i.t*4);for(let a=0;a<=24;a++){const[o,l]=[i.p.x+Math.cos(a/24*6.2832)*s,i.p.z+Math.sin(a/24*6.2832)*s],c=this.onScreen(n.set(o,this.land.height(o,l)+.15,l));c&&e.lineTo(c.x,c.y)}e.stroke(),e.globalAlpha=1}this.drawSight(t),this.filming&&(this.$(".v-finder span").textContent=`Camera  ${(Math.tan(.576)/Math.tan(this.fov*Math.PI/360)).toFixed(1)}x`)}drawSight(t){const e=this.ridden,[n,i]=[this.$(".v-aim"),this.$(".v-bore")],s=!!e&&!this.held&&!this.loose;if(n.hidden=i.hidden=!e||s,this.$(".v-free").hidden=!s||!!this.leaving,this.root.classList.toggle("free",s),this.$(".v-arms").hidden=this.$(".v-lie").hidden=!e,!e)return;const a=(u,d)=>{const p=this.onScreen(d);u.style.visibility=p?"":"hidden",p&&(u.style.left=`${p.x}px`,u.style.top=`${p.y}px`)};a(n,this.sight.p);const{unit:o}=e,l=new b,c=this.war.muzzle(e,new b,l);a(i,c.addScaledVector(l,c.distanceTo(this.sight.p))),n.classList.toggle("locked",!!this.locked),n.classList.toggle("wait",o.cooldown>0),n.classList.toggle("foe",!!this.sight.target&&t.canAttack(t.state.localPlayerId,this.sight.target.team));const h=cn[o.defId];this.$(".v-name").textContent=h.name,this.$(".v-gun").textContent=this.inJeep?"Missile":"Cannon",this.$(".v-health").textContent=`Armour ${Math.max(0,Math.round(o.hp/o.maxHp*100))}%`,this.$(".v-meter.armour i").style.transform=`scaleX(${Nt(o.hp/o.maxHp,0,1)})`,this.showLie(e),this.$(".v-meter.load i").style.transform=`scaleX(${Nt(1-o.cooldown/h.reloadTime,0,1)})`}showLie(t){const e=l=>Be(l)*180/Math.PI,n=Math.round(e(t.turret)),i=Math.abs(n)<=b_;this.$(".v-hull").setAttribute("transform",`rotate(${e(this.yaw-t.heading).toFixed(1)})`),this.$(".v-cannon").setAttribute("transform",`rotate(${e(this.yaw-t.heading-t.turret).toFixed(1)})`);const s=this.$(".v-lie");s.classList.toggle("straight",i);const a=nr(i?"Cannon points to the front":Math.abs(n)>150?"Cannon points to the back":`Cannon ${Math.abs(n)}° to the ${n>0?"left":"right"}`,this.inJeep),o=s.lastElementChild;o.textContent!==a&&(o.textContent=a)}aimAhead(){const t=this.ridden;t&&(this.locked=null,this.cursor=null,this.yawTo=this.yaw+Be(t.heading-this.yaw),this.pitchTo=-.05)}tellEdge(){const t=this.$(".v-edge"),e=this.ride.kind==="unit"?this.war.seen.get(this.ride.id):this.driving&&!Ie.underWay?this.car:null;let n="";if(e&&!this.leaving&&this.glide>=1){const{width:i,depth:s}=this.land,a=u=>u<w_?1:0,[o,l]=[a(e.x)-a(i-e.x),a(e.z)-a(s-e.z)],c=(Math.cos(e.heading)*o-Math.sin(e.heading)*l)/(Math.hypot(o,l)||1),h=Be(Math.atan2(l,o)+e.heading);(o||l)&&c<(t.hidden?-.2:.1)&&(n=!t.hidden&&Math.abs(h)>2.6?t.dataset.side:h>0?"right":"left")}t.hidden!==!n&&(t.hidden=!n),!(!n||t.dataset.side===n)&&(t.dataset.side=n,t.querySelector("span").textContent=n==="right"?"Turn right: D or →":"Turn left: A or ←")}tellFacts(t){const e=t.state.players[t.state.localPlayerId],n=Math.floor(t.state.elapsedTime),i=`$${Math.floor((e==null?void 0:e.credits)??0).toLocaleString("en-US")}   ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}${this.tellsFps?`   ${Math.round(this.fps)} pictures per second`:""}`,s=this.$(".v-facts");s.textContent!==i&&(s.textContent=i);const a=t.state.paused?"Go on":"Pause",o=this.$("[data-do=pause]");o.textContent!==a&&(o.textContent=a),Math.floor(this.clock*4)!==Math.floor((this.clock-.02)*4)&&this.refresh()}refresh(){if(!this.root||!this.sim)return;const t=this.ride.kind==="unit",e=this.inJeep,n=`${t}${e}`,s=D_.filter(([,,u])=>u==="both"||u===(t?"tank":"car")).map(([u,d])=>u||d.startsWith("(")?`<tr><th>${u}</th><td>${nr(d,e)}</td></tr>`:`<tr class="h"><th>${nr(d,e)}</th><td></td></tr>`).join(""),a=this.$(".v-keys tbody");a.dataset.for!==n&&(a.innerHTML=s,a.dataset.for=n),this.$(".v-keys").hidden=!this.showKeys||this.filming,this.$("[data-do=keys]").setAttribute("aria-pressed",String(this.showKeys));const o={in:"Stand up through the roof",hatch:"See it from behind",chase:e?"Take the seat":t?"Back to the hatch":"Sit inside again"}[this.seat];this.$("[data-do=seat]").textContent=o,this.$("[data-do=car]").hidden=!t;const l=this.$("[data-do=film]");l.hidden=t,l.textContent=this.filming?"Put the camera down":"Camera",l.setAttribute("aria-pressed",String(this.filming)),this.$(".v-finder").hidden=!this.filming;const c=this.$("[data-do=board]"),h=t?null:this.boardable();c.hidden=!h,h&&(c.textContent=`Drive ${cn[h.defId].shortName}`)}say(t,e){this.note(nr(t,this.inJeep),e)}get inJeep(){var t;return((t=this.ridden)==null?void 0:t.unit.defId)===er}note(t,e=0){const n=this.$(".v-note");n.textContent=t,n.hidden=!t,this.noteUntil=t?this.clock+e/1e3:0}holdMouse(){var t;if(!(this.held||!this.root))try{const e=this.$(".v-picture").requestPointerLock();(t=e==null?void 0:e.catch)==null||t.call(e,()=>{})}catch{}}freeMouse(){this.held&&document.exitPointerLock()}turnView(t,e){const n=.0032*Nt(this.fov/62,.12,1.2);this.yawTo-=t*n;const[i,s]=this.ride.kind==="unit"?[-.6,.3]:[-1.25,1.2];this.pitchTo=Nt(this.pitchTo-e*n,i,s)}escape(){const t=performance.now()/1e3-this.escAt;if(!(t<.12)){if(t<Fc||this.ride.kind==="unit"&&!this.held&&!this.loose)return this.leave();this.escAt=performance.now()/1e3,this.selected().length&&this.select([],!1),this.film(!1),this.ride.kind==="unit"?this.loose=!1:this.note("Press Esc again to go back to the map",Fc*1e3)}}nextSeat(){this.film(!1),this.ride.kind==="unit"?this.seat=this.seat==="chase"?"hatch":"chase":this.seat=this.seat==="in"?"hatch":this.seat==="hatch"?"chase":"in",this.refresh()}toggleClean(){const t=this.root.classList.toggle("clean");this.note(t?"Press H to bring the buttons back":"",2500)}act(t){if(t==="close")this.leave();else if(t==="keys")this.showKeys=!this.showKeys;else if(t==="pause")this.host.togglePause();else if(t==="tanks"||t==="men")this.selectAll(t==="men");else if(t==="hide")this.toggleClean();else if(t==="film")this.film(!this.filming);else if(t==="seat")this.nextSeat();else if(t==="car")this.toCar();else if(t==="board"){const e=this.boardable();e&&this.board(e)}this.refresh()}listen(t,e){const{signal:n}=this.stop,i=(s,a)=>window.addEventListener(s,o=>void(this.resting||a(o)),{signal:n,capture:!0});t.addEventListener("click",s=>{const a=s.target.closest("[data-do]");a&&(a.blur(),this.act(a.dataset.do))}),t.addEventListener("contextmenu",s=>s.preventDefault()),this.$(".v-map").addEventListener("pointerdown",s=>{const a=this.sim&&this.map.placeAt(s,this.sim);if(!a)return;const o=new b(rt(a.x),0,rt(a.y));o.y=this.land.height(o.x,o.z),this.selected().length?this.send({p:o,target:null}):this.ride.kind==="car"&&(Ie.send(a.x,a.y),this.note("The press car drives there. An arrow key gives you the wheel.",3500))}),e.addEventListener("pointerdown",s=>{if(!this.ready||this.leaving)return;const a=this.held||this.loose;if(this.ride.kind==="unit"&&!this.held&&(this.loose=!0,this.escAt=-9,this.lockTries++<3&&this.holdMouse()),this.ride.kind==="unit"){if(!a)return;s.button===0&&(this.gun.fire=!0),s.button===2&&this.startGlance();return}this.pointer={x:s.clientX,y:s.clientY,id:s.pointerId,moved:0,down:!0},e.setPointerCapture(s.pointerId)}),e.addEventListener("pointermove",s=>{var l,c;if(this.glance&&(this.glance.turned+=Math.hypot(s.movementX,s.movementY)),this.held){this.turnView(s.movementX,s.movementY);return}if(this.glance){this.turnView(s.clientX-(((l=this.cursor)==null?void 0:l.x)??s.clientX),s.clientY-(((c=this.cursor)==null?void 0:c.y)??s.clientY)),this.cursor={x:s.clientX,y:s.clientY};return}if(this.cursor={x:s.clientX,y:s.clientY},!this.pointer.down)return;const[a,o]=[s.clientX-this.pointer.x,s.clientY-this.pointer.y];this.pointer.moved+=Math.hypot(a,o),this.pointer.x=s.clientX,this.pointer.y=s.clientY,!(this.pointer.moved<5)&&(t.classList.add("drags"),this.follows=null,this.turnView(-a,-o))}),e.addEventListener("pointerleave",()=>this.cursor=null),i("pointerup",s=>{s.button===2&&this.endGlance(),this.pointer.down&&(this.pointer.down=!1,t.classList.remove("drags"),this.pointer.moved<5&&this.ready&&this.ride.kind==="car"&&this.click(s))}),e.addEventListener("wheel",s=>{s.preventDefault(),this.fovTo=Nt(this.fovTo*Math.exp(s.deltaY*.0012),8,80)},{passive:!1}),document.addEventListener("pointerlockchange",()=>{this.held=document.pointerLockElement===e,this.held&&(this.loose=!1,this.lockTries=0),this.held||(this.gun.mg=!1,this.glance=null,this.ride.kind==="unit"&&this.isAwake&&!this.leaving&&(this.escAt=performance.now()/1e3,this.note("")))},{signal:n}),i("blur",()=>{this.keys.clear(),this.glance=null}),i("resize",()=>this.resize()),i("keydown",s=>{if(s.stopImmediatePropagation(),s.ctrlKey||s.metaKey||s.altKey)return;const a=s.key.toLowerCase();/^(arrow|[ wasd]$)/.test(a)&&s.preventDefault(),this.keys.add(a),!(s.repeat||!this.ready)&&(a==="v"?this.nextSeat():a==="h"?this.toggleClean():a==="f9"?this.tellsFps=!this.tellsFps:a==="x"?this.aimAhead():a==="c"&&this.ride.kind==="car"?this.film(!this.filming):a==="m"?this.leave():a==="p"?this.host.togglePause():a==="1"||a==="2"?this.selectAll(a==="2"):a==="e"?this.send(this.ride.kind==="unit"?this.sight:this.hitBy(this.rayAt(window.innerWidth/2,window.innerHeight/2),420,.01)):a==="shift"&&this.ride.kind==="unit"?this.closeUp=!0:this.ride.kind==="unit"&&a===" "?this.gun.fire=!0:this.ride.kind==="unit"&&a==="f"?this.gun.mg=!0:a==="escape"&&this.escape())}),i("keyup",s=>{s.stopImmediatePropagation();const a=s.key.toLowerCase();this.keys.delete(a),a==="shift"&&(this.closeUp=!1),a==="f"&&(this.gun.mg=!1)})}}function I_(r){const t=r.shapes.filter(s=>s.part==="hull"&&s.detail===0).map(s=>new fe(s.geometry,new Ke({side:ze}))),e=new dh,n=new b(-r.radius*.8,1.15,0);let i=1/0;for(let s=.95;s<=1.5;s+=.05){const a=[];for(const c of[-.18,0,.18])for(const h of[-.5,-.25,0,.25,.5]){e.set(new b(-r.radius*2,s+c,h),new b(1,0,0));const u=e.intersectObjects(t,!1)[0];a.push(u?u.point.x:0)}const o=Math.min(...a),l=Math.max(...a)-o;l>=i-.02||(i=l,n.set(o-.03,s,0))}return n}export{F_ as View3D};
